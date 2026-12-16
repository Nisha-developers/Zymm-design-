import io
import tempfile
import threading
import zipfile
from pathlib import Path
from unittest import SkipTest, TestCase as UnitCase, mock
from xml.etree import ElementTree as ET

from django.test import TestCase

from . import docx_writer, exports, pdf_engine, resume_render
from .models import Resume

CV = {"fullName": "Sam Lee", "role": "Software Engineer", "email": "sam@example.com", "phone": "+1 555 0100", "location": "New York, NY",
      "summary": "Full-stack engineer with four years of experience building React and Django products.",
      "experience": [{"role": "Engineer", "company": "Acme <Inc>", "dates": "2022 – Present", "bullets": "Built a dashboard\n• Cut load time by 40%"}],
      "education": [{"school": "State University", "degree": "B.Sc. Computer Science", "dates": "2018 – 2022"}],
      "skills": ["React", "Django", "SQL"]}
W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"


class CacheDirMixin:
    def setUp(self):
        super().setUp()
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        for p in (mock.patch.object(exports, "CACHE_DIR", Path(tmp.name)), mock.patch.object(exports, "_hits", exports.defaultdict(exports.deque))):
            p.start(); self.addCleanup(p.stop)
        self.cache = Path(tmp.name)


class RenderTests(UnitCase):
    def test_all_templates_use_the_same_ats_friendly_structure(self):
        for name in resume_render.TEMPLATES:
            h = resume_render.render_html("CV", CV, name)
            for heading in ("<h2>Summary</h2>", "<h2>Experience</h2>", "<h2>Education</h2>", "<h2>Skills</h2>"):
                self.assertIn(heading, h)
            for banned in ("<table", "<img", "<script"):
                self.assertNotIn(banned, h)
            self.assertIn("Sam Lee", h)
            self.assertIn("React, Django, SQL", h)

    def test_user_text_is_escaped_and_bullet_markers_are_cleaned(self):
        h = resume_render.render_html("<b>t</b>", {**CV, "fullName": "<script>alert(1)</script>"}, "classic")
        self.assertNotIn("<script>alert", h)
        self.assertIn("&lt;script&gt;", h)
        self.assertIn("Acme &lt;Inc&gt;", h)
        self.assertIn("<li>Cut load time by 40%</li>", h)

    def test_survives_empty_and_malformed_data(self):
        for bad in ({}, None, {"experience": "nope", "skills": None, "education": [1, "x"]}):
            self.assertIn("<h1>Your Name</h1>", resume_render.render_html("CV", bad))
            docx_writer.build_docx(bad)


class DocxTests(UnitCase):
    def parts(self, data=CV):
        z = zipfile.ZipFile(io.BytesIO(docx_writer.build_docx(data)))
        return z, {n: ET.fromstring(z.read(n)) for n in z.namelist()}

    def test_is_a_valid_package_with_readable_text(self):
        z, parts = self.parts()
        self.assertEqual(z.namelist()[0], "[Content_Types].xml")
        text = "".join(parts["word/document.xml"].itertext())
        for expected in ("Sam Lee", "Software Engineer", "sam@example.com | +1 555 0100", "Experience", "Acme <Inc>", "Cut load time by 40%", "React, Django, SQL"):
            self.assertIn(expected, text)
        styles = {s.get(W + "styleId") for s in parts["word/styles.xml"].iter(W + "style")}
        self.assertTrue({"Title", "Heading1"} <= styles)

    def test_dangerous_characters_cannot_break_the_xml(self):
        _, parts = self.parts({**CV, "fullName": "</w:t><w:evil/>&"})
        self.assertEqual(len(list(parts["word/document.xml"].iter(W + "evil"))), 0)

    def test_opens_in_a_real_word_processor_library_if_available(self):
        try:
            import docx
        except ImportError:
            raise SkipTest("python-docx not installed")
        d = docx.Document(io.BytesIO(docx_writer.build_docx(CV)))
        self.assertEqual(d.paragraphs[0].text, "Sam Lee")
        self.assertIn("Heading 1", {p.style.name for p in d.paragraphs})


class PdfEngineTests(CacheDirMixin, UnitCase):
    def fake_run(self, seen):
        def run(args, **kw):
            seen["args"], seen["kw"] = args, kw
            out = next(a.split("=", 1)[1] for a in args if a.startswith("--print-to-pdf="))
            seen["html"] = Path(args[-1].replace("file://", "").replace("file:", "")).read_text(encoding="utf-8") if not args[-1].startswith("file:///C:") else ""
            Path(out).write_bytes(b"%PDF-1.4 " + b"x" * 200)
        return run

    def test_drives_headless_chrome_with_the_documented_flags(self):
        seen = {}
        with mock.patch.object(pdf_engine, "find_chrome", return_value="/usr/bin/chromium"), \
             mock.patch.object(pdf_engine.subprocess, "run", side_effect=self.fake_run(seen)):
            pdf = pdf_engine.html_to_pdf("<h1>Sam Lee</h1>")
        args = seen["args"]
        self.assertTrue(pdf.startswith(b"%PDF"))
        self.assertEqual(args[0], "/usr/bin/chromium")
        for flag in ("--headless", "--no-pdf-header-footer", "--print-to-pdf-no-header"):
            self.assertIn(flag, args)
        self.assertTrue(any(a.startswith("--user-data-dir=") for a in args))
        self.assertTrue(args[-1].startswith("file:"))
        self.assertNotIn("--no-sandbox", args)
        self.assertEqual(seen["kw"]["timeout"], pdf_engine.TIMEOUT)
        self.assertIn("Sam Lee", seen["html"])

    def test_no_sandbox_only_when_asked(self):
        seen = {}
        with mock.patch.dict("os.environ", {"CHROME_NO_SANDBOX": "1"}), mock.patch.object(pdf_engine, "find_chrome", return_value="chrome"), \
             mock.patch.object(pdf_engine.subprocess, "run", side_effect=self.fake_run(seen)):
            pdf_engine.html_to_pdf("<p>x</p>")
        self.assertIn("--no-sandbox", seen["args"])

    def test_find_chrome_honours_an_explicit_path_and_never_guesses_around_it(self):
        with tempfile.NamedTemporaryFile() as f, mock.patch.dict("os.environ", {"CHROME_PATH": f.name}):
            self.assertEqual(pdf_engine.find_chrome(), f.name)
        with mock.patch.dict("os.environ", {"CHROME_PATH": "/nope/chrome"}), mock.patch.object(pdf_engine.shutil, "which", return_value="/usr/bin/chromium"):
            self.assertIsNone(pdf_engine.find_chrome())
        with mock.patch.dict("os.environ", {"CHROME_PATH": ""}), mock.patch.object(pdf_engine.shutil, "which", side_effect=lambda n: "/x/chromium" if n == "chromium" else None):
            self.assertEqual(pdf_engine.find_chrome(), "/x/chromium")

    def test_falls_back_when_chrome_fails_and_explains_when_nothing_is_available(self):
        with mock.patch.object(pdf_engine, "find_chrome", return_value="chrome"), mock.patch.object(pdf_engine, "_chrome_pdf", side_effect=pdf_engine.ExportError("boom")), \
             mock.patch.object(pdf_engine, "_weasy_pdf", return_value=b"%PDF-weasy"):
            self.assertEqual(pdf_engine.html_to_pdf("<p/>"), b"%PDF-weasy")
        with mock.patch.object(pdf_engine, "find_chrome", return_value=None), mock.patch.object(pdf_engine, "_weasy_pdf", return_value=None):
            with self.assertRaisesRegex(pdf_engine.ExportUnavailable, "Chrome, Microsoft Edge or Chromium"):
                pdf_engine.html_to_pdf("<p/>")
        with mock.patch.object(pdf_engine, "find_chrome", return_value="chrome"), mock.patch.object(pdf_engine, "_chrome_pdf", side_effect=pdf_engine.ExportError("took too long")), \
             mock.patch.object(pdf_engine, "_weasy_pdf", return_value=None):
            with self.assertRaisesRegex(pdf_engine.ExportError, "took too long"):
                pdf_engine.html_to_pdf("<p/>")

    def test_a_pdf_a_robot_can_read(self):
        try:
            import pypdf, weasyprint  # noqa: F401
        except Exception:
            raise SkipTest("weasyprint/pypdf not installed")
        with mock.patch.object(pdf_engine, "find_chrome", return_value=None):
            pdf = pdf_engine.html_to_pdf(resume_render.render_html("CV", CV, "modern"))
        text = pypdf.PdfReader(io.BytesIO(pdf)).pages[0].extract_text()
        for expected in ("Sam Lee", "EXPERIENCE", "Cut load time by 40%", "React, Django, SQL"):
            self.assertIn(expected, text)
        self.assertNotIn("file://", text)  # no browser header/footer stamps


class ExportsTests(CacheDirMixin, UnitCase):
    def setUp(self):
        super().setUp()
        self.renders = []
        def fake(html):
            self.renders.append(html); return b"%PDF-" + str(len(self.renders)).encode()
        p = mock.patch.object(pdf_engine, "html_to_pdf", side_effect=fake)
        p.start(); self.addCleanup(p.stop)

    def test_identical_exports_are_cached_and_changes_are_not_served_stale(self):
        a = exports.export_resume("c1", "CV", CV, "pdf")
        self.assertEqual(exports.export_resume("c1", "CV", CV, "pdf"), a)
        self.assertEqual(len(self.renders), 1)
        exports.export_resume("c1", "CV", {**CV, "summary": "Changed."}, "pdf")
        exports.export_resume("c1", "CV", CV, "pdf", "modern")
        self.assertEqual(len(self.renders), 3)

    def test_cache_is_pruned(self):
        with mock.patch.object(exports, "MAX_CACHE_FILES", 2), mock.patch.object(exports, "RATE_LIMIT", 99):
            for i in range(5):
                exports.export_resume("c1", "CV", {**CV, "summary": f"v{i}"}, "pdf")
        self.assertLessEqual(len(list(self.cache.glob("*.pdf"))), 2)

    def test_fresh_renders_are_throttled_per_client_but_cache_hits_are_free(self):
        with mock.patch.object(exports, "RATE_LIMIT", 2):
            exports.export_resume("c1", "CV", {**CV, "summary": "a"}, "pdf")
            exports.export_resume("c1", "CV", {**CV, "summary": "b"}, "pdf")
            for _ in range(5):  # same content: served from cache, not counted
                exports.export_resume("c1", "CV", {**CV, "summary": "a"}, "pdf")
            with self.assertRaises(exports.ExportThrottled) as cm:
                exports.export_resume("c1", "CV", {**CV, "summary": "c"}, "pdf")
            self.assertGreater(cm.exception.retry_after, 0)
            exports.export_resume("c2", "CV", {**CV, "summary": "c"}, "pdf")  # another client is unaffected

    def test_busy_when_all_render_slots_are_taken(self):
        slots = threading.BoundedSemaphore(1)
        slots.acquire()
        with mock.patch.object(exports, "_slots", slots), mock.patch.object(exports, "SLOT_WAIT", 0.05):
            with self.assertRaises(exports.ExportBusy):
                exports.export_resume("c1", "CV", CV, "pdf")

    def test_a_failed_render_releases_its_slot_and_is_not_cached(self):
        pdf_engine.html_to_pdf.side_effect = pdf_engine.ExportError("boom")
        slots = threading.BoundedSemaphore(1)
        with mock.patch.object(exports, "_slots", slots):
            with self.assertRaises(pdf_engine.ExportError):
                exports.export_resume("c1", "CV", CV, "pdf")
            self.assertTrue(slots.acquire(blocking=False))
        self.assertEqual(list(self.cache.glob("*")), [])

    def test_word_files_ignore_the_template_so_they_share_one_cache_entry(self):
        a = exports.export_resume("c1", "CV", CV, "docx", "classic")
        self.assertEqual(exports.export_resume("c1", "CV", CV, "docx", "modern"), a)
        self.assertEqual(len(list(self.cache.glob("*.docx"))), 1)


class ExportEndpointTests(CacheDirMixin, TestCase):
    def setUp(self):
        super().setUp()
        self.r = Resume.objects.create(client_id="a", title="My CV #1", data=CV)
        p = mock.patch.object(pdf_engine, "html_to_pdf", return_value=b"%PDF-endpoint")
        p.start(); self.addCleanup(p.stop)

    def get(self, q="", who="a", rid=None):
        return self.client.get(f"/api/resumes/{rid or self.r.id}/export{q}", HTTP_X_CLIENT_ID=who) if who else self.client.get(f"/api/resumes/{self.r.id}/export{q}")

    def test_pdf_download(self):
        r = self.get("?format=pdf&template=modern")
        self.assertEqual((r.status_code, r["Content-Type"], r.content), (200, "application/pdf", b"%PDF-endpoint"))
        self.assertEqual(r["Content-Disposition"], 'attachment; filename="my-cv-1.pdf"')
        self.assertEqual(r["Cache-Control"], "private, no-store")

    def test_docx_download_is_a_zip_and_pdf_is_the_default_format(self):
        r = self.get("?format=docx")
        self.assertEqual(r["Content-Type"], "application/vnd.openxmlformats-officedocument.wordprocessingml.document")
        self.assertTrue(r.content.startswith(b"PK"))
        self.assertEqual(self.get().status_code, 200)

    def test_bad_requests(self):
        self.assertEqual(self.get("?format=rtf").status_code, 400)
        self.assertIn("modern", self.get("?template=fancy").json()["error"])
        self.assertEqual(self.get(who=None).status_code, 400)

    def test_other_peoples_resumes_are_not_exportable(self):
        self.assertEqual(self.get(who="b").status_code, 404)
        self.assertEqual(self.get(rid=99999).status_code, 404)

    def test_no_pdf_engine_is_a_clear_503(self):
        pdf_engine.html_to_pdf.side_effect = pdf_engine.ExportUnavailable("PDF export needs Google Chrome")
        r = self.get("?format=pdf")
        self.assertEqual((r.status_code, r.json()["error"]), (503, "PDF export needs Google Chrome"))
        self.assertEqual(self.get("?format=docx").status_code, 200)  # Word still works

    def test_throttled_exports_get_429_with_retry_after(self):
        with mock.patch.object(exports, "RATE_LIMIT", 0):
            r = self.get("?format=pdf")
        self.assertEqual(r.status_code, 429)
        self.assertGreater(int(r["Retry-After"]), 0)

    def test_template_list(self):
        self.assertEqual([t["id"] for t in self.client.get("/api/resume-templates").json()], ["classic", "modern", "compact"])
