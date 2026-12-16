"""Job search shared by the REST endpoint and the Qwen3 tool, so both always agree."""
import re
from django.db.models import Q
from . import live_jobs
from .models import Company, Job, Resume
from .services import match_score, salary_label


def latest_resume_data(client_id):
    r = Resume.objects.filter(client_id=client_id).order_by("-updated_at").first() if client_id else None
    return r.data if r else None


def job_json(job, resume_data=None, query=""):
    data = {"id": job.id, "title": job.title, "company": job.company.name, "location": job.location,
            "salary": salary_label(job.salary_min, job.salary_max), "match": match_score(job, resume_data, query),
            "source": live_jobs.SOURCE_NAME if job.source == "arbeitnow" else "Local database"}
    if job.source_url:
        data["sourceUrl"] = job.source_url
        data["applyUrl"] = job.apply_url or job.source_url
    return data


def search_jobs(role="", location="", mode="", salary_min=None, resume_data=None, limit=20):
    qs = Job.objects.filter(source="local").select_related("company")
    for word in re.findall(r"[A-Za-z0-9+#]+", role):
        if len(word) >= 3:  # crude stemming ("engineering" -> "engineer")
            stem = word[: max(4, len(word) - 3)]
            qs = qs.filter(Q(title__icontains=stem) | Q(about__icontains=stem) | Q(company__name__icontains=stem))
    if location.lower() == "remote":
        mode = "remote"
    elif location:
        qs = qs.filter(location__icontains=location)
    if mode in dict(Job.Mode.choices):
        qs = qs.filter(work_mode=mode)
    if salary_min:
        qs = qs.filter(salary_max__gte=salary_min)

    local_jobs = list(qs[:200])
    live_rows, source_status = live_jobs.fetch_jobs()
    matched_rows = [row for row in live_rows if live_jobs.matches(row, role, location, mode, salary_min)]
    live_urls = []
    for row in matched_rows:
        item = live_jobs.normalized(row)
        company, _ = Company.objects.get_or_create(name=item["company"])
        job = Job.objects.filter(source_url=item["url"]).first()
        if job is None:
            job = Job.objects.filter(company=company, title=item["title"]).first()
        if job is None:
            job = Job(company=company, title=item["title"])
        job.company = company
        job.title = item["title"]
        job.location = item["location"]
        job.work_mode = item["work_mode"]
        job.job_type = item["job_type"]
        job.about = item["about"]
        job.requirements = item["requirements"]
        job.apply_url = item["url"]
        job.source = "arbeitnow"
        job.source_url = item["url"]
        job.save()
        live_urls.append(item["url"])

    live_matches = list(
        Job.objects.filter(source="arbeitnow", source_url__in=live_urls).select_related("company")
    )
    jobs = local_jobs + live_matches
    items = [job_json(j, resume_data, role) for j in jobs]
    items.sort(key=lambda i: -(i["match"] or 0))
    lo = min((j.salary_min for j in jobs if j.salary_min), default=None)
    hi = max((j.salary_max for j in jobs if j.salary_max), default=None)
    stats = {"matches": len(jobs), "remote": sum(j.work_mode == "remote" for j in jobs),
             "hybrid": sum(j.work_mode == "hybrid" for j in jobs), "range": salary_label(lo, hi),
             "sources": [source_status]}
    return items[:limit], stats
