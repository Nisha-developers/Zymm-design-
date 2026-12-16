"""Zymm tool system (PDF slides 29-31). Qwen3 never touches the database directly: it calls these, scoped to one client.
Each result goes two places: compact JSON back to the model, and `tool.result` cards to the UI.
Safety rules: apply_to_job NEVER applies (the user confirms on screen); update_resume saves a COPY unless told to overwrite."""
import re
from dataclasses import dataclass, field

from channels.db import database_sync_to_async as db
from django.utils import timezone

from . import apply_mail
from .models import Application, Company, CoverLetter, Job, Resume, SavedJob
from .search import job_json, latest_resume_data, search_jobs
from .services import WORD, ago, completeness, date_label, match_score, salary_label

MAX_JOBS = 5
NO_RESUME = "The user has no resume yet. Ask them to create one in the resume builder first."
STATUS_ALIASES = {"pending": ["queued", "submitted", "in_review"], "queued": ["queued"], "submitted": ["submitted"], "in review": ["in_review"],
                  "in_review": ["in_review"], "interview": ["interview"], "rejected": ["rejected"], "failed": ["failed"]}


@dataclass
class Outcome:
    model: dict                                  # what Qwen3 sees
    ui: list = field(default_factory=list)       # [(kind, data)] -> tool.result events
    note: str = ""                               # one line kept in chat history so follow-ups ("the first one") work


S = lambda d: {"type": "string", "description": d}
I = lambda d: {"type": "integer", "description": d}


def _fn(name, desc, props=None, required=()):
    return {"type": "function", "function": {"name": name, "description": desc,
            "parameters": {"type": "object", "properties": props or {}, "required": list(required)}}}


SCHEMAS = [
    _fn("search_jobs", "Search Zymm's job database. Use for any request to find, list or compare jobs.", {
        "role": S("Job title or field, e.g. 'software engineer', 'marketing'"), "location": S("City or 'remote', e.g. 'New York'"),
        "salary_min": I("Minimum yearly salary in US dollars, e.g. 120000"), "mode": {"type": "string", "enum": ["remote", "hybrid", "onsite"]}}),
    _fn("get_job", "Get the full details of one job by id.", {"job_id": I("Job id from search results")}, ["job_id"]),
    _fn("analyze_job", "Compare one job with the user's resume: matched skills and gaps.",
        {"job_id": I("Job id"), "resume_id": I("Optional; latest resume by default")}, ["job_id"]),
    _fn("search_company", "Look up a company by name: industry, size, rating, open roles.", {"name": S("Company name")}, ["name"]),
    _fn("get_resume", "Get one of the user's resumes (the latest by default).", {"resume_id": I("Optional resume id")}),
    _fn("create_resume", "Create a NEW resume from details the user told you. Ask for anything missing first. Use ONLY what the user said; never invent anything.", {
        "title": S("Short name for the resume, e.g. 'Resume for Marketing Manager'"), "full_name": S("Full name"), "email": S("Email address"),
        "phone": S("Phone number"), "role": S("Target job title"), "location": S("City"), "summary": S("2-3 sentence summary from the user's own words"),
        "skills": {"type": "array", "items": {"type": "string"}},
        "experience": {"type": "array", "items": {"type": "object", "properties": {"role": S("Job title"), "company": S("Company"), "dates": S("Dates"), "bullets": S("Achievements, one per line")}}},
        "education": {"type": "array", "items": {"type": "object", "properties": {"school": S("School"), "degree": S("Degree"), "dates": S("Dates")}}}},
        ["full_name", "email"]),
    _fn("update_resume", "Tailor a resume to a role. Saves a tailored COPY unless overwrite is true with a resume_id. Use only facts already in the resume.", {
        "target_role": S("Role to tailor for"), "summary": S("New 2-3 sentence summary written ONLY from facts in the resume"),
        "resume_id": I("Optional resume id"), "overwrite": {"type": "boolean"}}),
    _fn("create_cover_letter", "Write and save a cover letter for a job. First call WITHOUT text to get the facts; then call again with the finished letter in text.", {
        "job_id": I("Job id"), "text": S("The finished cover letter"), "resume_id": I("Optional resume id")}, ["job_id"]),
    _fn("get_applications", "List the user's applications. status: pending (no response yet), queued, submitted, in review, interview, rejected, failed.", {"status": S("Optional filter")}),
    _fn("get_application_status", "Status of one application, by application_id or company name.", {"application_id": I("Application id"), "company": S("Company name")}),
    _fn("apply_to_job", "Propose applying to jobs. This does NOT submit anything: the user confirms on screen first.",
        {"job_ids": {"type": "array", "items": {"type": "integer"}, "description": "Ids from search results"}}, ["job_ids"]),
    _fn("save_job", "Save a job to the user's saved list.", {"job_id": I("Job id")}, ["job_id"]),
    _fn("remove_job", "Remove a job from the user's saved list.", {"job_id": I("Job id")}, ["job_id"]),
]


def _int(v):
    try:
        s = str(v).strip().lower().replace(",", "").replace("$", "")
        return int(float(s[:-1]) * 1000) if s.endswith("k") else int(float(s))
    except ValueError:
        return None


def _text(v, n):
    return re.sub(r"\s+", " ", str(v or "")).strip()[:n]


def _resume_for(client_id, rid):
    qs = Resume.objects.filter(client_id=client_id)
    return qs.filter(id=rid).first() if rid else qs.order_by("-updated_at").first()


def _job_for(a):
    jid = _int(a.get("job_id"))
    return Job.objects.select_related("company").filter(id=jid).first() if jid else None


def _card(r):
    return {"id": r.id, "name": r.title, "role": r.data.get("role", ""), "updated": ago(r.updated_at), "score": completeness(r.data)}


def _app_card(a):
    return {"id": a.id, "title": a.job.title, "company": a.job.company.name, "status": a.get_status_display(), "date": date_label(a.created_at)}


NOT_FOUND = Outcome({"error": "No job with that id. Search for jobs first."})


@db
def _search(client_id, a):
    items, stats = search_jobs(_text(a.get("role"), 100), _text(a.get("location"), 100), _text(a.get("mode"), 10).lower(),
                               _int(a.get("salary_min")), latest_resume_data(client_id), limit=MAX_JOBS)
    note = "search_jobs results: " + "; ".join(f"id={i['id']} {i['title']} at {i['company']}" for i in items) if items else ""
    return Outcome({"stats": stats, "jobs": items}, [("jobs", {"items": items, "stats": stats})], note)


@db
def _get_job(a):
    job = _job_for(a)
    if not job:
        return NOT_FOUND
    return Outcome({"id": job.id, "title": job.title, "company": job.company.name, "location": job.location,
                    "salary": salary_label(job.salary_min, job.salary_max), "type": f"{job.job_type}, {job.get_work_mode_display()}",
                    "about": job.about, "requirements": job.requirements})


@db
def _analyze(client_id, a):
    job = _job_for(a)
    if not job:
        return NOT_FOUND
    resume = _resume_for(client_id, _int(a.get("resume_id")))
    if not resume:
        return Outcome({"error": NO_RESUME})
    d = resume.data
    skills = [str(s) for s in d.get("skills", [])]
    job_words = set(WORD.findall(f"{job.title} {job.about} {' '.join(job.requirements)}".lower()))
    matched = [s for s in skills if any(t[:5] == w[:5] for t in WORD.findall(s.lower()) for w in job_words)]
    have = set(WORD.findall(" ".join([d.get("role", ""), d.get("summary", ""), *skills]).lower()))
    gaps = [r for r in job.requirements if not any(t[:5] == w[:5] for t in WORD.findall(r.lower()) if len(t) > 3 for w in have)]
    return Outcome({"job": f"{job.title} at {job.company.name}", "match_percent": match_score(job, d), "matched_skills": matched,
                    "requirements_not_evidenced_in_resume": gaps, "salary": salary_label(job.salary_min, job.salary_max)})


@db
def _company(a):
    name = _text(a.get("name"), 100)
    c = Company.objects.filter(name__icontains=name).first() if name else None
    if not c:
        return Outcome({"error": "No company with that name in the database."})
    data = {"name": c.name, "industry": c.industry, "size": c.size, "location": c.location, "rating": c.rating, "blurb": c.blurb, "openRoles": c.jobs.count()}
    return Outcome(data, [("company", data)], f"company shown: {c.name}")


@db
def _get_resume(client_id, a):
    r = _resume_for(client_id, _int(a.get("resume_id")))
    if not r:
        return Outcome({"error": NO_RESUME})
    return Outcome({"id": r.id, "title": r.title, **r.data}, [("resume", [_card(r)])], f"resume shown: {r.title} (id={r.id})")


@db
def _create_resume(client_id, a):
    name, email = _text(a.get("full_name"), 120), _text(a.get("email"), 160)
    if not name or "@" not in email:
        return Outcome({"error": "Ask the user for their full name and a valid email address before creating the resume."})
    rows = lambda key, fields, cap: [{**{f: _text(x.get(f), 300 if f == "bullets" else 120) for f in fields}, "id": i + 1}
                                     for i, x in enumerate(a.get(key) if isinstance(a.get(key), list) else [])
                                     if isinstance(x, dict)][:cap]
    data = {"fullName": name, "email": email, "phone": _text(a.get("phone"), 40), "role": _text(a.get("role"), 80), "location": _text(a.get("location"), 80),
            "summary": _text(a.get("summary"), 600), "skills": [_text(s, 40) for s in (a.get("skills") if isinstance(a.get("skills"), list) else [])[:40] if _text(s, 40)],
            "experience": rows("experience", ("role", "company", "dates", "bullets"), 15), "education": rows("education", ("school", "degree", "dates"), 8)}
    title = _text(a.get("title"), 120) or f"Resume for {data['role'] or name}"
    r = Resume.objects.create(client_id=client_id, title=title, data=data)
    return Outcome({"saved": _card(r), "next": "Tell the user the resume is ready and can be downloaded or used to apply."},
                   [("resume", [_card(r)])], f"resume created: {r.title} (id={r.id})")


@db
def _update_resume(client_id, a):
    rid = _int(a.get("resume_id"))
    base = _resume_for(client_id, rid)
    if not base:
        return Outcome({"error": NO_RESUME})
    role, summary = _text(a.get("target_role"), 80), _text(a.get("summary"), 600)
    if not (role or summary):
        return Outcome({"error": "Nothing to change: give target_role and/or summary."})
    data = {**base.data, **({"role": role} if role else {}), **({"summary": summary} if summary else {})}
    if rid and str(a.get("overwrite")).lower() == "true":
        base.data = data
        base.save()
        target = base
    else:
        target = Resume.objects.create(client_id=client_id, title=f"Tailored: {role or base.title}"[:120], data=data)
    return Outcome({"saved": _card(target), "copy": target.id != base.id}, [("resume", [_card(target)])], f"resume saved: {target.title} (id={target.id})")


@db
def _cover_letter(client_id, a):
    job = _job_for(a)
    if not job:
        return NOT_FOUND
    resume = _resume_for(client_id, _int(a.get("resume_id")))
    text = str(a.get("text") or "").strip()[:3000]
    if not text:
        d = resume.data if resume else {}
        facts = {"job": {"title": job.title, "company": job.company.name, "requirements": job.requirements},
                 "candidate": {k: d.get(k) for k in ("fullName", "role", "summary", "skills")} | {"experience": d.get("experience", [])[:3]} if resume else None}
        return Outcome({"draft_inputs": facts, "instruction": "Write a short three-paragraph cover letter using ONLY these facts, then call create_cover_letter again with job_id and the finished letter in text."})
    CoverLetter.objects.create(client_id=client_id, job=job, resume=resume, text=text)
    return Outcome({"saved": True, "job": f"{job.title} at {job.company.name}", "info": "It will be attached automatically when the user applies."},
                   note=f"cover letter saved for job id={job.id}")


@db
def _applications(client_id, a):
    qs = Application.objects.filter(client_id=client_id).select_related("job__company")
    s = _text(a.get("status"), 20).lower()
    if s in STATUS_ALIASES:
        qs = qs.filter(status__in=STATUS_ALIASES[s])
    elif s:
        return Outcome({"error": f"Unknown status '{s}'. Use pending, queued, submitted, in review, interview, rejected or failed."})
    apps = list(qs[:20])
    model = {"count": qs.count(), "applications": [{"company": x.job.company.name, "position": x.job.title,
                                                    "date_applied": date_label(x.created_at), "status": x.get_status_display()} for x in apps]}
    return Outcome(model, [("applications", [_app_card(x) for x in apps[:10]])] if apps else [])


@db
def _app_status(client_id, a):
    qs = Application.objects.filter(client_id=client_id).select_related("job__company")
    aid, company = _int(a.get("application_id")), _text(a.get("company"), 100)
    if aid:
        qs = qs.filter(id=aid)
    elif company:
        qs = qs.filter(job__company__name__icontains=company)
    else:
        return Outcome({"error": "Give an application_id or a company name."})
    app = qs.first()
    if not app:
        return Outcome({"error": "No matching application."})
    return Outcome({"company": app.job.company.name, "position": app.job.title, "status": app.get_status_display(),
                    "date_applied": date_label(app.created_at), "days_since_applied": (timezone.now() - app.created_at).days},
                   [("applications", [_app_card(app)])])


@db
def _propose(client_id, a):
    ids = [i for i in (_int(x) for x in (a.get("job_ids") or [])[:10]) if i]
    jobs = list(Job.objects.select_related("company").filter(id__in=ids))
    if not jobs:
        return Outcome({"error": "None of those job ids exist. Search for jobs first."})
    items = [job_json(j) for j in jobs]
    return Outcome({"status": "waiting_for_user_confirmation", "jobs": [f"{i['title']} at {i['company']}" for i in items],
                    "instruction": "Nothing has been sent. Ask the user to confirm on screen. Never say it was submitted."},
                   [("confirm_apply", {"jobs": items})], "proposed applying to: " + ", ".join(str(i["id"]) for i in items))


@db
def _save(client_id, a, remove):
    job = _job_for(a)
    if not job:
        return NOT_FOUND
    label = f"{job.title} at {job.company.name}"
    if remove:
        return Outcome({"removed": SavedJob.objects.filter(client_id=client_id, job=job).delete()[0] > 0, "job": label})
    SavedJob.objects.get_or_create(client_id=client_id, job=job)
    return Outcome({"saved": True, "job": label}, note=f"saved job id={job.id}")


async def run_tool(name, args, client_id):
    a = args if isinstance(args, dict) else {}
    table = {"search_jobs": lambda: _search(client_id, a), "get_job": lambda: _get_job(a), "analyze_job": lambda: _analyze(client_id, a),
             "search_company": lambda: _company(a), "get_resume": lambda: _get_resume(client_id, a),
             "create_resume": lambda: _create_resume(client_id, a), "update_resume": lambda: _update_resume(client_id, a), "create_cover_letter": lambda: _cover_letter(client_id, a),
             "get_applications": lambda: _applications(client_id, a), "get_application_status": lambda: _app_status(client_id, a),
             "apply_to_job": lambda: _propose(client_id, a), "save_job": lambda: _save(client_id, a, False), "remove_job": lambda: _save(client_id, a, True)}
    if name not in table:
        return Outcome({"error": f"Unknown tool '{name}'. Available: {', '.join(table)}."})
    return await table[name]()


@db
def apply_confirmed(client_id, job_ids, resume_id=None):
    """Called only after the user taps Confirm. Emails the employer the resume and an introduction when the job has an
    application email; otherwise the application waits in the queue for the browser extension.
    Returns (application_cards, already_applied, problem) where problem is None or a sentence for the user."""
    qs = Resume.objects.filter(client_id=client_id)
    resume = qs.filter(id=resume_id).first() if resume_id else qs.order_by("-updated_at").first()
    if not resume:
        return [], 0, "You need a resume before I can apply. Ask me to create one and I will."
    jobs = list(Job.objects.select_related("company").filter(id__in=job_ids[:10]))
    done = set(Application.objects.filter(client_id=client_id, job__in=jobs).values_list("job_id", flat=True))
    made = []
    for job in (j for j in jobs if j.id not in done):
        letter = CoverLetter.objects.filter(client_id=client_id, job=job).order_by("-created_at").first()
        app = Application.objects.create(client_id=client_id, job=job, resume=resume, cover_letter=letter.text if letter else "")
        apply_mail.dispatch(app)
        made.append(_app_card(app))
    return made, len(jobs) - len(made), None
