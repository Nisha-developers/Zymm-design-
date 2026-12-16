import json
import smtplib
from unittest import mock

from django.conf import settings
from django.core import mail
from django.core.management import call_command
from django.test import TestCase

from . import apply_mail, pdf_engine
from .models import Application, CoverLetter, Job, Resume
from .tests_export import CacheDirMixin

CV = {"fullName": "Sam Lee", "role": "Marketing Manager", "email": "sam@example.com", "phone": "+1 555 0100",
      "summary": "Grew organic traffic by 40 percent.", "skills": ["SEO"], "experience": [], "education": []}
A = {"HTTP_X_CLIENT_ID": "a"}


class EmailApplicationTests(CacheDirMixin, TestCase):
    @classmethod
    def setUpTestData(cls):
        call_command("seed_jobs", verbosity=0)

    def setUp(self):
        super().setUp()
        self.job = Job.objects.select_related("company").first()
        self.job.apply_email = "careers@acme.example"
        self.job.save()
        self.resume = Resume.objects.create(client_id="a", title="My CV", data=dict(CV))
        p = mock.patch.object(pdf_engine, "html_to_pdf", return_value=b"%PDF-test-resume")
        p.start(); self.addCleanup(p.stop)

    def apply(self, **extra):
        return self.client.post("/api/applications", json.dumps({"jobId": self.job.id, **extra}), content_type="application/json", **A)

    def test_applying_emails_the_employer_the_resume_and_an_introduction(self):
        r = self.apply()
        self.assertEqual((r.status_code, r.json()["status"]), (201, "Submitted"))
        self.assertEqual(len(mail.outbox), 1)
        m = mail.outbox[0]
        self.assertEqual((m.to, m.reply_to, m.from_email), (["careers@acme.example"], ["sam@example.com"], settings.DEFAULT_FROM_EMAIL))
        self.assertIn(self.job.title, m.subject)
        self.assertIn("Sam Lee", m.subject)
        for expected in (self.job.company.name, "Sam Lee", "Marketing Manager", "Grew organic traffic", "My resume is attached", "sam@example.com"):
            self.assertIn(expected, m.body)
        (name, content, mime), = m.attachments
        self.assertEqual((name, content, mime), ("sam-lee-resume.pdf", b"%PDF-test-resume", "application/pdf"))

    def test_a_saved_cover_letter_is_used_as_the_introduction(self):
        CoverLetter.objects.create(client_id="a", job=self.job, resume=self.resume, text="Dear team, I love your product.")
        self.apply()
        self.assertEqual(mail.outbox[0].body, "Dear team, I love your product.")

    def test_a_word_resume_is_attached_when_the_server_has_no_pdf_engine(self):
        pdf_engine.html_to_pdf.side_effect = pdf_engine.ExportUnavailable("no browser")
        self.assertEqual(self.apply().json()["status"], "Submitted")
        (name, content, mime), = mail.outbox[0].attachments
        self.assertTrue(name.endswith(".docx") and content.startswith(b"PK") and "wordprocessingml" in mime)

    def test_jobs_without_an_email_wait_in_the_queue_for_the_extension(self):
        Job.objects.filter(id=self.job.id).update(apply_email="")
        self.assertEqual(self.apply().json()["status"], "Queued")
        self.assertEqual(mail.outbox, [])

    def test_a_resume_without_an_email_cannot_be_sent_and_says_why(self):
        self.resume.data = {**CV, "email": ""}; self.resume.save()
        r = self.apply().json()
        self.assertEqual(r["status"], "Failed")
        self.assertIn("email address", r["note"])
        self.assertEqual(mail.outbox, [])

    def test_no_resume_at_all_is_refused_before_anything_is_created(self):
        Resume.objects.all().delete()
        self.assertEqual(self.apply().status_code, 400)
        self.assertEqual(Application.objects.count(), 0)

    def test_a_mail_server_failure_is_recorded_without_leaking_details(self):
        with mock.patch("django.core.mail.EmailMessage.send", side_effect=smtplib.SMTPAuthenticationError(535, b"secret-password-rejected")), \
             self.assertLogs("assistant.apply_mail", "ERROR") as logs:  # the details are kept in the server log for the developer
            r = self.apply().json()
        self.assertIn("secret-password-rejected", "".join(logs.output))
        self.assertEqual(r["status"], "Failed")
        self.assertNotIn("secret", json.dumps(r))
        self.assertIn("could not be sent", r["note"])

    def test_text_typed_into_the_resume_cannot_inject_email_headers(self):
        self.resume.data = {**CV, "fullName": "Sam\nBcc: evil@x.io"}; self.resume.save()
        self.apply()
        m = mail.outbox[0]
        self.assertNotIn("\n", m.subject)
        self.assertEqual(m.bcc, [])

    def test_daily_limit_protects_against_runaway_sending(self):
        other = Job.objects.exclude(id=self.job.id).first()
        other.apply_email = "jobs@other.example"; other.save()
        with mock.patch.object(apply_mail, "MAX_PER_DAY", 1):
            self.assertEqual(self.apply().json()["status"], "Submitted")
            second = self.client.post("/api/applications", json.dumps({"jobId": other.id}), content_type="application/json", **A).json()
        self.assertEqual(second["status"], "Failed")
        self.assertIn("Daily", second["note"])

    def test_intro_never_invents_facts(self):
        text = apply_mail.intro_for(self.job, {"fullName": "Sam Lee"}, "")
        self.assertNotIn("years of experience", text)
        self.assertIn("Sam Lee", text)
