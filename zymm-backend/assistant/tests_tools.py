from channels.db import database_sync_to_async as db
from django.core.management import call_command
from django.test import TransactionTestCase
from unittest import mock

from . import tools
from .models import Application, CoverLetter, Job, Resume, SavedJob

CV = {"fullName": "Sam Lee", "role": "Software Engineer", "summary": "Builds web apps.", "skills": ["React", "SQL"],
      "experience": [{"role": "Dev", "company": "X", "bullets": "Built things"}]}


class ToolTests(TransactionTestCase):
    def setUp(self):
        call_command("seed_jobs", verbosity=0)
        patcher = mock.patch("assistant.live_jobs.fetch_jobs", return_value=([], {"name": "Arbeitnow", "status": "ok"}))
        patcher.start()
        self.addCleanup(patcher.stop)

    async def run_tool(self, name, who="c1", **args):
        return await tools.run_tool(name, args, who)

    async def make_resume(self, who="c1", title="CV", data=CV):
        return await db(Resume.objects.create)(client_id=who, title=title, data=dict(data))

    async def first_job(self):
        return await db(Job.objects.first)()

    def test_there_are_thirteen_tools_named_as_in_the_pdf_plus_create_resume(self):
        names = {s["function"]["name"] for s in tools.SCHEMAS}
        self.assertEqual(names, {"search_jobs", "get_job", "analyze_job", "search_company", "get_resume", "create_resume", "update_resume", "create_cover_letter",
                                 "get_applications", "get_application_status", "apply_to_job", "save_job", "remove_job"})

    async def test_get_resume_is_private_to_the_client(self):
        mine, theirs = await self.make_resume("c1", "Mine"), await self.make_resume("c2", "Theirs")
        self.assertEqual((await self.run_tool("get_resume")).model["title"], "Mine")
        self.assertIn("error", (await self.run_tool("get_resume", resume_id=theirs.id)).model)
        self.assertEqual((await self.run_tool("get_resume", who="nobody")).model["error"], tools.NO_RESUME)

    async def test_update_resume_saves_a_copy_unless_overwrite(self):
        base = await self.make_resume()
        out = await self.run_tool("update_resume", target_role="Marketing", summary="New summary")
        self.assertTrue(out.model["copy"])
        self.assertEqual(await db(Resume.objects.count)(), 2)
        self.assertEqual((await db(Resume.objects.get)(id=base.id)).data["summary"], "Builds web apps.")  # original untouched
        await self.run_tool("update_resume", resume_id=base.id, summary="Edited", overwrite=True)
        self.assertEqual((await db(Resume.objects.get)(id=base.id)).data["summary"], "Edited")
        self.assertEqual(await db(Resume.objects.count)(), 2)
        self.assertIn("error", (await self.run_tool("update_resume")).model)

    async def test_cover_letter_two_phases_and_it_is_attached_when_queued(self):
        await self.make_resume()
        job = await self.first_job()
        facts = await self.run_tool("create_cover_letter", job_id=job.id)
        self.assertIn("draft_inputs", facts.model)
        saved = await self.run_tool("create_cover_letter", job_id=job.id, text="Dear team, hire me.")
        self.assertTrue(saved.model["saved"])
        made, skipped, problem = await tools.apply_confirmed("c1", [job.id])
        self.assertEqual((len(made), skipped, problem, made[0]["status"]), (1, 0, None, "Queued"))  # seeded jobs have no email: waits for the extension
        self.assertEqual((await db(Application.objects.get)()).cover_letter, "Dear team, hire me.")
        self.assertEqual(await db(CoverLetter.objects.count)(), 1)

    async def test_apply_confirmed_skips_jobs_already_applied_to(self):
        job = await self.first_job()
        await self.make_resume()
        await tools.apply_confirmed("c1", [job.id])
        made, skipped, problem = await tools.apply_confirmed("c1", [job.id])
        self.assertEqual((made, skipped, problem), ([], 1, None))

    async def test_applying_without_a_resume_is_refused_with_a_clear_reason(self):
        job = await self.first_job()
        made, skipped, problem = await tools.apply_confirmed("c1", [job.id])
        self.assertEqual((made, skipped), ([], 0))
        self.assertIn("need a resume", problem)
        self.assertEqual(await db(Application.objects.count)(), 0)

    async def test_create_resume_saves_exactly_what_the_user_said(self):
        out = await self.run_tool("create_resume", full_name="Sam Lee", email="sam@x.io", phone="+1 555", role="Marketing Manager",
                                  skills=["SEO", "Email", ""], experience=[{"role": "Marketer", "company": "Acme", "dates": "2020-2024", "bullets": "Grew traffic 40%"}, "junk"])
        r = await db(Resume.objects.get)(client_id="c1")
        self.assertEqual((r.title, r.data["fullName"], r.data["skills"], len(r.data["experience"])), ("Resume for Marketing Manager", "Sam Lee", ["SEO", "Email"], 1))
        self.assertEqual(r.data["experience"][0]["bullets"], "Grew traffic 40%")
        self.assertEqual(out.ui[0][0], "resume")
        self.assertEqual(r.data["education"], [])  # nothing invented

    async def test_create_resume_asks_for_missing_basics_instead_of_guessing(self):
        for args in ({}, {"full_name": "Sam"}, {"full_name": "Sam", "email": "not-an-email"}):
            self.assertIn("error", (await self.run_tool("create_resume", **args)).model)
        self.assertEqual(await db(Resume.objects.count)(), 0)

    async def test_pending_means_queued_or_submitted_or_in_review_never_finished_ones(self):
        jobs = await db(list)(Job.objects.all()[:4])
        for job, status in zip(jobs, ["queued", "submitted", "interview", "rejected"]):
            await db(Application.objects.create)(client_id="c1", job=job, status=status)
        pending = (await self.run_tool("get_applications", status="pending")).model
        self.assertEqual(pending["count"], 2)
        self.assertEqual(set(pending["applications"][0]), {"company", "position", "date_applied", "status"})
        self.assertEqual((await self.run_tool("get_applications", status="rejected")).model["count"], 1)
        self.assertEqual((await self.run_tool("get_applications", who="c2")).model["count"], 0)
        self.assertIn("error", (await self.run_tool("get_applications", status="bogus")).model)

    async def test_application_status_by_company(self):
        job = await db(Job.objects.select_related("company").first)()
        await db(Application.objects.create)(client_id="c1", job=job, status="interview")
        out = await self.run_tool("get_application_status", company=job.company.name[:5])
        self.assertEqual(out.model["status"], "Interview")
        self.assertIn("error", (await self.run_tool("get_application_status")).model)

    async def test_get_job_and_analyze_job(self):
        await self.make_resume()
        job = await db(Job.objects.filter(title="Software Engineer").first)()
        detail = (await self.run_tool("get_job", job_id=job.id)).model
        self.assertIn("requirements", detail)
        analysis = (await self.run_tool("analyze_job", job_id=job.id)).model
        self.assertIn("React", analysis["matched_skills"])
        self.assertTrue(analysis["requirements_not_evidenced_in_resume"])
        self.assertIn("error", (await self.run_tool("get_job", job_id=99999)).model)
        self.assertIn("error", (await self.run_tool("analyze_job", job_id=job.id, who="nobody")).model)

    async def test_save_and_remove_job_are_idempotent(self):
        job = await self.first_job()
        await self.run_tool("save_job", job_id=job.id); await self.run_tool("save_job", job_id=job.id)
        self.assertEqual(await db(SavedJob.objects.count)(), 1)
        self.assertTrue((await self.run_tool("remove_job", job_id=job.id)).model["removed"])
        self.assertFalse((await self.run_tool("remove_job", job_id=job.id)).model["removed"])

    async def test_apply_to_job_only_proposes(self):
        job = await self.first_job()
        out = await self.run_tool("apply_to_job", job_ids=[job.id])
        self.assertEqual(out.ui[0][0], "confirm_apply")
        self.assertEqual(await db(Application.objects.count)(), 0)
