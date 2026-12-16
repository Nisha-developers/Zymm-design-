from django.core.management import call_command
from django.test import TestCase
from unittest import mock

from . import live_jobs
from .models import Job
from .search import search_jobs


LIVE_JOB = {
    "slug": "software-engineer-public-co",
    "company_name": "Public Co",
    "title": "Software Engineer",
    "description": "<p>Build reliable software.</p>",
    "remote": True,
    "url": "https://www.arbeitnow.com/jobs/companies/public-co/software-engineer-public-co",
    "tags": ["Python", "Django"],
    "job_types": ["Full-time"],
    "location": "Worldwide",
    "created_at": "2026-11-01T10:00:00+00:00",
}


class LiveJobSearchTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        call_command("seed_jobs", verbosity=0)

    @mock.patch("assistant.search.live_jobs.fetch_jobs", return_value=([LIVE_JOB], {"name": "Arbeitnow", "status": "ok"}))
    def test_search_includes_attributed_live_listing_and_saves_detail(self, _fetch):
        items, stats = search_jobs("software engineer", location="remote", limit=20)
        item = next(result for result in items if result["company"] == "Public Co")

        self.assertEqual(item["source"], "Arbeitnow")
        self.assertEqual(item["sourceUrl"], LIVE_JOB["url"])
        self.assertEqual(item["applyUrl"], LIVE_JOB["url"])
        self.assertEqual(stats["sources"][0]["status"], "ok")

        job = Job.objects.get(source_url=LIVE_JOB["url"])
        self.assertEqual((job.source, job.work_mode, job.requirements), ("arbeitnow", "remote", ["Python", "Django"]))
        self.assertEqual(job.about, "Build reliable software.")

    @mock.patch("assistant.search.live_jobs.fetch_jobs", return_value=([LIVE_JOB], {"name": "Arbeitnow", "status": "ok"}))
    def test_salary_filter_excludes_listings_without_salary_data(self, _fetch):
        items, _ = search_jobs("software engineer", salary_min=100000, limit=20)
        self.assertFalse(any(item["source"] == "Arbeitnow" for item in items))

    def test_feed_fetch_is_cached_and_stops_when_page_is_short(self):
        live_jobs._cached_jobs = []
        live_jobs._cached_at = 0
        with mock.patch.object(live_jobs, "_fetch_page", return_value=[LIVE_JOB]) as fetch_page:
            rows, status = live_jobs.fetch_jobs()
            cached_rows, cached_status = live_jobs.fetch_jobs()

        self.assertEqual(rows, [LIVE_JOB])
        self.assertEqual(cached_rows, rows)
        self.assertEqual(status["status"], "ok")
        self.assertTrue(cached_status["cached"])
        fetch_page.assert_called_once_with(1)
