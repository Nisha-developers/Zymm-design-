import csv
import json
import re
from pathlib import Path

from django.core.management.base import BaseCommand, CommandError

from assistant.models import Company, Job

EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


class Command(BaseCommand):
    help = "Load real jobs from a CSV or JSON file. Columns: company,title,location,work_mode,salary_min,salary_max,about,requirements,apply_email,apply_url,job_type"

    def add_arguments(self, parser):
        parser.add_argument("path")

    def handle(self, *args, **opts):
        path = Path(opts["path"])
        if not path.exists():
            raise CommandError(f"File not found: {path}")
        rows = json.loads(path.read_text(encoding="utf-8")) if path.suffix == ".json" else list(csv.DictReader(path.open(encoding="utf-8-sig")))
        made = updated = 0
        skipped = []
        num = lambda v: int(str(v).replace(",", "").replace("$", "")) if str(v or "").strip() else None
        for n, r in enumerate(rows, 1):
            company, title = str(r.get("company", "")).strip(), str(r.get("title", "")).strip()
            email = str(r.get("apply_email", "")).strip()
            if not company or not title or (email and not EMAIL_RE.match(email)):
                skipped.append(n)
                continue
            reqs = r.get("requirements") or []
            reqs = [x.strip() for x in reqs.split(";") if x.strip()] if isinstance(reqs, str) else list(reqs)
            mode = str(r.get("work_mode", "onsite")).lower()
            co, _ = Company.objects.get_or_create(name=company)
            _, new = Job.objects.update_or_create(company=co, title=title, defaults={
                "location": str(r.get("location", "")).strip() or "Remote", "work_mode": mode if mode in dict(Job.Mode.choices) else "onsite",
                "job_type": str(r.get("job_type", "")).strip() or "Full-time", "salary_min": num(r.get("salary_min")), "salary_max": num(r.get("salary_max")),
                "about": str(r.get("about", "")).strip(), "requirements": reqs, "apply_email": email, "apply_url": str(r.get("apply_url", "")).strip()})
            made, updated = made + new, updated + (not new)
        self.stdout.write(self.style.SUCCESS(f"Imported {made} new and updated {updated} jobs."))
        if skipped:
            self.stdout.write(f"Skipped rows (missing company/title or bad email): {', '.join(map(str, skipped))}")
