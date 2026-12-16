import json
import re
from functools import wraps

from django.db import IntegrityError
from django.http import HttpResponse, JsonResponse
from django.views.decorators.http import require_GET, require_http_methods

from django.db import transaction

from . import apply_mail, exports, resume_render
from .models import Application, Conversation, CoverLetter, Job, Message, Resume
from .search import job_json, latest_resume_data, search_jobs
from .services import ago, completeness, date_label, day_label, salary_label

MAX_BODY = 100_000


def err(message, status=400):
    return JsonResponse({"error": message}, status=status)


def health(request):
    return JsonResponse({"status": "ok"})


def client_of(request):
    return request.headers.get("X-Client-Id", "").strip()[:64]


def needs_client(fn):
    """Requiring the custom header also forces a CORS preflight, so other websites can't post on a user's behalf."""
    @wraps(fn)
    def wrapper(request, *a, **k):
        request.client_id = client_of(request)
        if not request.client_id:
            return err("Missing X-Client-Id header.")
        return fn(request, *a, **k)
    return wrapper


def body_of(request, limit=MAX_BODY):
    if len(request.body) > limit:
        return None
    try:
        data = json.loads(request.body or b"{}")
    except ValueError:
        return None
    return data if isinstance(data, dict) else None


# ---- jobs (public; match score uses the caller's latest resume if they send X-Client-Id) ----
@require_GET
def jobs_search(request):
    salary = None
    if request.GET.get("salary_min"):
        try:
            salary = int(request.GET["salary_min"])
        except ValueError:
            return err("salary_min must be a number.")
    items, stats = search_jobs(request.GET.get("role", "").strip(), request.GET.get("location", "").strip(),
                               request.GET.get("mode", "").strip(), salary, latest_resume_data(client_of(request)), limit=20)
    return JsonResponse({"items": items, "stats": stats})


@require_GET
def job_detail(request, job_id):
    job = Job.objects.select_related("company").filter(id=job_id).first()
    if not job:
        return err("Job not found.", 404)
    c = job.company
    data = job_json(job, latest_resume_data(client_of(request)))
    data.update({"type": f"{job.job_type} · {job.get_work_mode_display()}", "about": job.about, "requirements": job.requirements,
                 "company": {"name": c.name, "industry": c.industry, "size": c.size, "location": c.location,
                             "rating": c.rating, "blurb": c.blurb, "openRoles": c.jobs.count()}})
    if job.source_url:
        data["sourceUrl"] = job.source_url
        data["applyUrl"] = job.apply_url or job.source_url
    return JsonResponse(data)


# ---- resumes ----
def resume_summary(r):
    return {"id": r.id, "name": r.title, "role": r.data.get("role", ""), "updated": ago(r.updated_at), "score": completeness(r.data)}


def resume_full(r):
    return {**r.data, "id": r.id, "title": r.title}


def save_resume(resume, payload):
    title = str(payload.get("title", "")).strip()[:120]
    if not title:
        return err("title is required.")
    resume.title = title
    resume.data = {k: v for k, v in payload.items() if k not in ("id", "title")}
    resume.save()
    return None


@needs_client
@require_http_methods(["GET", "POST"])
def resumes(request):
    if request.method == "GET":
        return JsonResponse([resume_summary(r) for r in Resume.objects.filter(client_id=request.client_id)], safe=False)
    payload = body_of(request)
    if payload is None:
        return err("Invalid JSON body.")
    resume = Resume(client_id=request.client_id)
    problem = save_resume(resume, payload)
    return problem or JsonResponse(resume_full(resume), status=201)


@needs_client
@require_http_methods(["GET", "PUT"])
def resume_detail(request, rid):
    resume = Resume.objects.filter(id=rid, client_id=request.client_id).first()
    if not resume:
        return err("Resume not found.", 404)
    if request.method == "PUT":
        payload = body_of(request)
        if payload is None:
            return err("Invalid JSON body.")
        problem = save_resume(resume, payload)
        if problem:
            return problem
    return JsonResponse(resume_full(resume))


CONTENT_TYPES = {"pdf": "application/pdf", "docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document"}


@require_GET
def resume_templates(request):
    return JsonResponse([{"id": k, "name": v["name"]} for k, v in resume_render.TEMPLATES.items()], safe=False)


@needs_client
@require_GET
def resume_export(request, rid):
    """GET /api/resumes/{id}/export?format=pdf|docx&template=classic|modern|compact (template affects the PDF; Word uses one ATS-safe layout)."""
    resume = Resume.objects.filter(id=rid, client_id=request.client_id).first()
    if not resume:
        return err("Resume not found.", 404)
    fmt, template = request.GET.get("format", "pdf").lower(), request.GET.get("template", "classic").lower()
    if fmt not in CONTENT_TYPES:
        return err("format must be pdf or docx.")
    if template not in resume_render.TEMPLATES:
        return err(f"Unknown template. Choose one of: {', '.join(resume_render.TEMPLATES)}.")
    try:
        blob = exports.export_resume(request.client_id, resume.title, resume.data, fmt, template)
    except exports.ExportThrottled as e:
        r = err(str(e), 429)
        r["Retry-After"] = str(e.retry_after)
        return r
    except exports.ExportBusy as e:
        return err(str(e), 503)
    except exports.ExportUnavailable as e:
        return err(str(e), 503)
    except exports.ExportError as e:
        return err(str(e), 502)
    slug = re.sub(r"[^a-z0-9]+", "-", resume.title.lower()).strip("-") or "resume"
    resp = HttpResponse(blob, content_type=CONTENT_TYPES[fmt])
    resp["Content-Disposition"] = f'attachment; filename="{slug}.{fmt}"'
    resp["Cache-Control"] = "private, no-store"
    return resp


# ---- applications ----
def application_json(a):
    return {"id": a.id, "title": a.job.title, "company": a.job.company.name,
            "status": a.get_status_display(), "date": date_label(a.created_at), **({"note": a.note} if a.note else {})}


@needs_client
@require_http_methods(["GET", "POST"])
def applications(request):
    if request.method == "GET":
        qs = Application.objects.filter(client_id=request.client_id).select_related("job__company")
        return JsonResponse([application_json(a) for a in qs], safe=False)
    payload = body_of(request)
    if payload is None:
        return err("Invalid JSON body.")
    job = Job.objects.select_related("company").filter(id=payload.get("jobId")).first() if isinstance(payload.get("jobId"), int) else None
    if not job:
        return err("Job not found.", 404)
    resume = None
    if payload.get("resumeId") is not None:
        resume = Resume.objects.filter(id=payload["resumeId"], client_id=request.client_id).first()
        if not resume:
            return err("Resume not found.", 404)
    if resume is None:
        resume = Resume.objects.filter(client_id=request.client_id).order_by("-updated_at").first()
    if resume is None:
        return err("Create a resume before applying.")
    letter = payload.get("coverLetter") or ""
    if not isinstance(letter, str) or len(letter) > 5000:
        return err("coverLetter must be text under 5000 characters.")
    if not letter.strip():  # a letter written earlier for this job (create_cover_letter) is attached automatically
        saved = CoverLetter.objects.filter(client_id=request.client_id, job=job).order_by("-created_at").first()
        letter = saved.text if saved else ""
    try:
        app, created = Application.objects.get_or_create(
            client_id=request.client_id, job=job, defaults={"resume": resume, "cover_letter": letter})
    except IntegrityError:
        created = False
    if not created:
        return err("You already applied to this job.", 409)
    apply_mail.dispatch(app)  # emails the employer when the job has an application email; otherwise stays Queued
    return JsonResponse(application_json(app), status=201)


# ---- conversations ----
@needs_client
@require_GET
def conversations(request):
    out = []
    for c in Conversation.objects.filter(client_id=request.client_id).prefetch_related("messages")[:50]:
        last = next((m for m in reversed(list(c.messages.all())) if m.role == "assistant"), None)
        out.append({"id": c.id, "title": c.title, "preview": (last.text[:80] if last else ""), "time": day_label(c.updated_at)})
    return JsonResponse(out, safe=False)


# ---- browser extension hand-off (PDF slides 7-8: the extension does the applying) ----
@needs_client
@require_GET
def extension_queue(request):
    """What the extension should apply to next: confirmed applications waiting in the queue, with the resume and cover letter."""
    qs = Application.objects.filter(client_id=request.client_id, status=Application.Status.QUEUED).select_related("job__company", "resume")[:25]
    return JsonResponse([{
        "id": a.id,
        "job": {"id": a.job.id, "title": a.job.title, "company": a.job.company.name, "location": a.job.location, "applyUrl": a.job.apply_url},
        "resume": {**a.resume.data, "title": a.resume.title} if a.resume else None,
        "coverLetter": a.cover_letter,
    } for a in qs], safe=False)


@needs_client
@require_http_methods(["POST"])
def extension_result(request, aid):
    """The extension reports how it went: {"status": "submitted" | "failed", "message": "..."}."""
    app = Application.objects.select_related("job__company").filter(id=aid, client_id=request.client_id).first()
    if not app:
        return err("Application not found.", 404)
    payload = body_of(request)
    if payload is None or payload.get("status") not in ("submitted", "failed"):
        return err('status must be "submitted" or "failed".')
    if app.status != Application.Status.QUEUED:
        return err("This application is not waiting in the queue.", 409)
    app.status, app.note = payload["status"], str(payload.get("message", ""))[:200]
    app.save()
    return JsonResponse(application_json(app))


@needs_client
@require_GET
def conversation_detail(request, cid):
    """A saved conversation with its messages and the result cards (jobs, resumes, ...) Zymm showed."""
    c = Conversation.objects.filter(id=cid, client_id=request.client_id).first()
    if not c:
        return err("Conversation not found.", 404)
    return JsonResponse({"id": c.id, "title": c.title, "messages": [
        {"role": m.role, "text": m.text, "results": m.tool_result or []} for m in c.messages.all()]})


# ---- chat sync: the frontend keeps every chat and task, and mirrors it here so it is saved in the database ----
EID = re.compile(r"^[A-Za-z0-9_-]{1,64}$")
MAX_SYNC_BODY, MAX_SYNC_MESSAGES, MAX_TEXT = 1_000_000, 500, 8000
EXTRAS = ("cards", "resumes", "agent", "edited")


def ms(dt):
    return int(dt.timestamp() * 1000)


def chat_json(c):
    return {"id": c.external_id or str(c.id), "title": c.title, "kind": c.kind, "status": c.status or None, "variant": c.variant,
            "suggestion": c.suggestion, "agent": c.agent, "sessionId": None, "createdAt": ms(c.created_at), "updatedAt": ms(c.updated_at),
            "messages": [{"id": m.external_id or str(m.id), "role": "bot" if m.role == "assistant" else "user", "text": m.text,
                          "createdAt": ms(m.created_at), **m.extras} for m in c.messages.all()]}


@needs_client
@require_GET
def sync_list(request):
    chats = Conversation.objects.filter(client_id=request.client_id, external_id__isnull=False).prefetch_related("messages")[:200]
    return JsonResponse([chat_json(c) for c in chats], safe=False)


@needs_client
@require_http_methods(["PUT", "DELETE"])
def sync_conversation(request, eid):
    if not EID.match(eid):
        return err("Bad conversation id.")
    if request.method == "DELETE":
        Conversation.objects.filter(client_id=request.client_id, external_id=eid).delete()
        return JsonResponse({"ok": True})
    p = body_of(request, MAX_SYNC_BODY)
    msgs = p.get("messages") if p else None
    if p is None or not isinstance(msgs, list) or len(msgs) > MAX_SYNC_MESSAGES:
        return err("Invalid conversation.")
    kind, variant, status = p.get("kind", "chat"), p.get("variant", "home"), p.get("status") or ""
    if kind not in ("chat", "task") or variant not in ("home", "topic", "orb") or status not in ("", "running", "done", "failed"):
        return err("Invalid conversation.")
    rows = []
    for m in msgs:
        if not isinstance(m, dict) or m.get("role") not in ("user", "bot") or not isinstance(m.get("text"), str) or not EID.match(str(m.get("id", ""))):
            return err("Invalid message.")
        rows.append((str(m["id"]), "assistant" if m["role"] == "bot" else "user", m["text"][:MAX_TEXT], {k: m[k] for k in EXTRAS if k in m}))
    with transaction.atomic():
        chat, _ = Conversation.objects.update_or_create(client_id=request.client_id, external_id=eid, defaults={
            "title": str(p.get("title") or "New chat")[:200], "kind": kind, "status": status, "variant": variant,
            "suggestion": bool(p.get("suggestion")), "agent": p.get("agent") if isinstance(p.get("agent"), dict) else None})
        chat.messages.all().delete()
        Message.objects.bulk_create([Message(conversation=chat, external_id=i, role=r, text=t, extras=x) for i, r, t, x in rows])
    return JsonResponse({"ok": True})
