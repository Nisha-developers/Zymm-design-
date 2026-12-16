"""Real applications by email: the employer gets an introduction and the resume attached. Replies go to the applicant
(Reply-To), because the message is sent from Zymm's own address. Jobs without an application email stay "Queued" for the
browser extension. Email settings (SMTP) are environment variables, see docs/EMAIL_SETUP.md."""
import logging
import os
import re
from datetime import timedelta

from django.conf import settings
from django.core.mail import EmailMessage
from django.utils import timezone

from . import exports
from .models import Application
from .pdf_engine import ExportError

log = logging.getLogger(__name__)
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
MAX_PER_DAY = int(os.environ.get("MAX_APPLICATION_EMAILS_PER_DAY", "50"))


def _clean(value, n=200):
    return " ".join(str(value or "").split())[:n]  # no newlines: nothing the user typed can inject email headers


def intro_for(job, data, cover_letter=""):
    """The email body. Uses the saved cover letter if there is one; otherwise a short factual introduction from the resume."""
    if cover_letter.strip():
        return cover_letter.strip()[:4000]
    name, role, summary = _clean(data.get("fullName")), _clean(data.get("role")), _clean(data.get("summary"), 400)
    lines = [f"Hello {job.company.name} hiring team,", "",
             f"My name is {name}{f', a {role},' if role else ','} and I am writing to apply for the {job.title} position."]
    if summary:
        lines += ["", summary]
    lines += ["", f"My resume is attached. I would welcome the chance to talk about how I can contribute to {job.company.name}.",
              "", "Thank you for your time.", "", "Best regards,", name]
    contact = " | ".join(x for x in (_clean(data.get("email")), _clean(data.get("phone"))) if x)
    return "\n".join(lines + ([contact] if contact else []))


def send_application(app):
    """Returns ('sent' | 'queued' | 'failed', note). 'queued' = no email address for this job, so the extension handles it."""
    job, resume = app.job, app.resume
    if not EMAIL_RE.match(job.apply_email or ""):
        return "queued", ""
    if not resume:
        return "failed", "Create a resume first, then apply again."
    data = resume.data
    sender = _clean(data.get("email"))
    if not EMAIL_RE.match(sender):
        return "failed", "Your resume needs an email address so the employer can reply to you."
    since = timezone.now() - timedelta(days=1)
    if Application.objects.filter(client_id=app.client_id, status="submitted", created_at__gte=since).count() >= MAX_PER_DAY:
        return "failed", "Daily application limit reached. Try again tomorrow."
    name = _clean(data.get("fullName")) or "Applicant"
    slug = re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-") or "resume"
    try:
        try:
            blob, filename, mime = exports.export_resume(app.client_id, resume.title, data, "pdf"), f"{slug}-resume.pdf", "application/pdf"
        except ExportError:  # no PDF engine on this server: Word still works
            blob, filename = exports.export_resume(app.client_id, resume.title, data, "docx"), f"{slug}-resume.docx"
            mime = "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        message = EmailMessage(subject=_clean(f"Application: {job.title} - {name}"), body=intro_for(job, data, app.cover_letter),
                               from_email=settings.DEFAULT_FROM_EMAIL, to=[job.apply_email], reply_to=[sender])
        message.attach(filename, blob, mime)
        message.send(fail_silently=False)
    except ExportError:
        return "failed", "The resume could not be prepared. Please try again in a moment."
    except Exception:
        log.exception("application email failed (client %s, job %s)", app.client_id, job.id)
        return "failed", "The email could not be sent. Please try again."
    return "sent", ""


def dispatch(app):
    """Send (or leave queued) and record the outcome on the application."""
    outcome, note = send_application(app)
    if outcome == "sent":
        app.status, app.note = Application.Status.SUBMITTED, ""
    elif outcome == "failed":
        app.status, app.note = Application.Status.FAILED, note[:200]
    else:
        return app
    app.save(update_fields=["status", "note"])
    return app
