import json

from django.core.management import call_command
from django.test import TestCase

from .models import Application, Job, Resume

A, B = {"HTTP_X_CLIENT_ID": "a"}, {"HTTP_X_CLIENT_ID": "b"}


class ExtensionTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        call_command("seed_jobs", verbosity=0)

    def setUp(self):
        jobs = list(Job.objects.all()[:3])
        r = Resume.objects.create(client_id="a", title="CV", data={"fullName": "Sam"})
        self.q = Application.objects.create(client_id="a", job=jobs[0], resume=r, cover_letter="Hi")
        self.done = Application.objects.create(client_id="a", job=jobs[1], status="submitted")
        self.other = Application.objects.create(client_id="b", job=jobs[0])

    def result(self, aid, payload, who=A):
        return self.client.post(f"/api/extension/applications/{aid}/result", json.dumps(payload), content_type="application/json", **who)

    def test_queue_lists_only_my_queued_applications_with_everything_needed_to_apply(self):
        q = self.client.get("/api/extension/queue", **A).json()
        self.assertEqual([x["id"] for x in q], [self.q.id])
        self.assertEqual((q[0]["coverLetter"], q[0]["resume"]["fullName"]), ("Hi", "Sam"))
        self.assertEqual(set(q[0]["job"]), {"id", "title", "company", "location", "applyUrl"})
        self.assertEqual(self.client.get("/api/extension/queue").status_code, 400)

    def test_extension_reports_success_and_failure(self):
        self.assertEqual(self.result(self.q.id, {"status": "submitted"}).json()["status"], "Submitted")
        self.assertEqual(self.client.get("/api/extension/queue", **A).json(), [])
        self.other.refresh_from_db()
        r = self.result(self.other.id, {"status": "failed", "message": "Login required"}, B).json()
        self.assertEqual((r["status"], r["note"]), ("Failed", "Login required"))

    def test_rejects_bad_status_double_reports_and_other_peoples_applications(self):
        self.assertEqual(self.result(self.q.id, {"status": "interview"}).status_code, 400)
        self.assertEqual(self.result(self.done.id, {"status": "submitted"}).status_code, 409)
        self.assertEqual(self.result(self.other.id, {"status": "submitted"}).status_code, 404)  # not mine
