import csv
import json
import tempfile
from pathlib import Path
from unittest import mock

from channels.db import database_sync_to_async as db
from channels.testing import WebsocketCommunicator
from django.core.management import call_command
from django.core.management.base import CommandError
from django.test import AsyncClient, TestCase

from . import llm
from .consumers import AssistantConsumer
from .models import Conversation, Job
from .tests_agent import AgentBase, FakeOpenRouter, say

A, B = {"HTTP_X_CLIENT_ID": "a"}, {"HTTP_X_CLIENT_ID": "b"}
CHAT = {"title": "Find marketing jobs", "kind": "chat", "status": None, "variant": "home", "suggestion": False, "agent": {"intent": "job_search", "asking": "location"},
        "messages": [{"id": "m1", "role": "user", "text": "Find me marketing jobs", "createdAt": 1},
                     {"id": "m2", "role": "bot", "text": "Where?", "createdAt": 2, "agent": {"asking": "location"}, "edited": False,
                      "cards": [{"id": "7", "title": "X"}], "resumes": [{"id": "srv-1", "title": "My CV"}]}]}


class ChatSyncTests(TestCase):
    def put(self, eid="chat-1", data=None, who=A):
        return self.client.put(f"/api/sync/conversations/{eid}", json.dumps(data or CHAT), content_type="application/json", **who)

    def test_a_chat_is_saved_and_comes_back_exactly_as_the_frontend_sent_it(self):
        self.assertEqual(self.put().status_code, 200)
        (chat,) = self.client.get("/api/sync/conversations", **A).json()
        self.assertEqual((chat["id"], chat["title"], chat["kind"], chat["variant"], chat["agent"]["asking"]), ("chat-1", "Find marketing jobs", "chat", "home", "location"))
        user, bot = chat["messages"]
        self.assertEqual((user["id"], user["role"], bot["role"], bot["cards"][0]["id"], bot["resumes"][0]["title"]), ("m1", "user", "bot", "7", "My CV"))

    def test_saving_again_replaces_the_messages_instead_of_duplicating_them(self):
        self.put(); self.put(data={**CHAT, "title": "Renamed", "messages": CHAT["messages"][:1]})
        (chat,) = self.client.get("/api/sync/conversations", **A).json()
        self.assertEqual((chat["title"], len(chat["messages"])), ("Renamed", 1))
        self.assertEqual(Conversation.objects.count(), 1)

    def test_tasks_keep_their_status_so_actionable_and_recent_survive_a_reload(self):
        self.put("task-1", {**CHAT, "kind": "task", "status": "running"})
        self.assertEqual(self.client.get("/api/sync/conversations", **A).json()[0]["status"], "running")
        self.put("task-1", {**CHAT, "kind": "task", "status": "done"})
        self.assertEqual(self.client.get("/api/sync/conversations", **A).json()[0]["status"], "done")

    def test_chats_are_private_per_client(self):
        self.put()
        self.assertEqual(self.client.get("/api/sync/conversations", **B).json(), [])
        self.put(data={**CHAT, "title": "Hijack"}, who=B)           # same id, different client: a separate chat
        self.assertEqual(self.client.get("/api/sync/conversations", **A).json()[0]["title"], "Find marketing jobs")
        self.assertEqual(self.client.delete("/api/sync/conversations/chat-1", **B).status_code, 200)
        self.assertEqual(len(self.client.get("/api/sync/conversations", **A).json()), 1)  # b deleted only b's copy

    def test_delete_removes_a_chat(self):
        self.put(); self.client.delete("/api/sync/conversations/chat-1", **A)
        self.assertEqual(self.client.get("/api/sync/conversations", **A).json(), [])

    def test_bad_input_is_rejected(self):
        self.assertEqual(self.put(data={**CHAT, "kind": "weird"}).status_code, 400)
        self.assertEqual(self.put(data={**CHAT, "variant": "x"}).status_code, 400)
        self.assertEqual(self.put(data={**CHAT, "status": "stuck"}).status_code, 400)
        self.assertEqual(self.put(data={**CHAT, "messages": "no"}).status_code, 400)
        self.assertEqual(self.put(data={**CHAT, "messages": [{"id": "x", "role": "system", "text": "hi"}]}).status_code, 400)
        self.assertEqual(self.put(data={**CHAT, "messages": [{"id": "bad id!", "role": "user", "text": "hi"}]}).status_code, 400)
        self.assertEqual(self.put(data={**CHAT, "messages": [{"id": f"m{i}", "role": "user", "text": "x"} for i in range(501)]}).status_code, 400)
        self.assertEqual(self.put("bad id!").status_code, 400)
        self.assertEqual(self.client.get("/api/sync/conversations").status_code, 400)  # no X-Client-Id
        self.assertEqual(Conversation.objects.count(), 0)

    def test_synced_chats_also_show_in_the_conversation_list(self):
        self.put()
        (item,) = self.client.get("/api/conversations", **A).json()
        self.assertEqual((item["title"], item["preview"]), ("Find marketing jobs", "Where?"))


class StatelessAssistantTests(AgentBase):
    async def test_http_message_with_history_uses_it_and_saves_nothing(self):
        FakeOpenRouter.scripts = [say("Sure.")]
        r = await AsyncClient().post("/api/assistant/message", json.dumps({"text": "and in Boston?", "history": [
            {"role": "user", "text": "find marketing jobs"}, {"role": "bot", "text": "ignored"}, {"role": "assistant", "text": "Where?"}]}),
            content_type="application/json", headers={"X-Client-Id": "c1"})
        self.assertEqual((r.status_code, r.json()["text"], r.json()["sessionId"]), (200, "Sure.", None))
        sent = [(m["role"], m["content"]) for m in FakeOpenRouter.requests[0]["messages"][1:]]
        self.assertEqual(sent, [("user", "find marketing jobs"), ("assistant", "Where?"), ("user", "and in Boston?")])
        self.assertEqual(await db(Conversation.objects.count)(), 0)

    async def test_websocket_turn_brings_its_own_history_and_saves_nothing(self):
        FakeOpenRouter.scripts = [say("Ok.")]
        comm = WebsocketCommunicator(AssistantConsumer.as_asgi(), "/ws/assistant/?client=c1")
        await comm.connect()
        await comm.send_json_to({"type": "text.message", "text": "continue", "history": [{"role": "user", "text": "earlier question"}]})
        while (await comm.receive_json_from(timeout=5)) != {"type": "state", "state": "idle"}:
            pass
        self.assertEqual(FakeOpenRouter.requests[0]["messages"][1], {"role": "user", "content": "earlier question"})
        self.assertEqual(await db(Conversation.objects.count)(), 0)
        await comm.disconnect()

    async def test_check_llm_reports_a_working_key(self):
        from io import StringIO
        FakeOpenRouter.scripts = [say("OK")]
        out = StringIO()
        await db(call_command)("check_llm", stdout=out)
        self.assertIn("answered: 'OK'", out.getvalue())


class ImportJobsTests(TestCase):
    def load(self, rows, suffix=".csv"):
        f = Path(tempfile.mkdtemp()) / f"jobs{suffix}"
        if suffix == ".csv":
            with f.open("w", newline="") as h:
                w = csv.DictWriter(h, fieldnames=list(rows[0])); w.writeheader(); w.writerows(rows)
        else:
            f.write_text(json.dumps(rows))
        call_command("import_jobs", str(f), verbosity=0)

    def test_imports_real_jobs_with_their_application_emails(self):
        self.load([{"company": "Real Co", "title": "Growth Marketer", "location": "New York, NY", "work_mode": "hybrid", "salary_min": "$90,000", "salary_max": "120000",
                    "about": "Lead growth.", "requirements": "SEO; Email; Analytics", "apply_email": "jobs@realco.com"}])
        job = Job.objects.get(title="Growth Marketer")
        self.assertEqual((job.company.name, job.apply_email, job.salary_min, job.requirements, job.work_mode), ("Real Co", "jobs@realco.com", 90000, ["SEO", "Email", "Analytics"], "hybrid"))

    def test_importing_twice_updates_instead_of_duplicating_and_bad_rows_are_skipped(self):
        row = {"company": "Real Co", "title": "Designer", "location": "Boston", "apply_email": "a@real.co"}
        self.load([row, {**row, "title": "Bad", "apply_email": "not-an-email"}, {**row, "title": ""}])
        self.load([{**row, "location": "Austin"}])
        self.assertEqual(Job.objects.filter(title="Designer").count(), 1)
        self.assertEqual(Job.objects.get(title="Designer").location, "Austin")
        self.assertFalse(Job.objects.filter(title="Bad").exists())

    def test_json_files_work_and_missing_files_are_explained(self):
        self.load([{"company": "J Co", "title": "Analyst", "location": "Remote", "requirements": ["SQL"]}], ".json")
        self.assertEqual(Job.objects.get(title="Analyst").requirements, ["SQL"])
        with self.assertRaisesRegex(CommandError, "File not found"):
            call_command("import_jobs", "/nope/jobs.csv")


class DotenvTests(TestCase):
    def test_env_file_fills_in_settings_but_never_overrides_the_real_environment(self):
        import os
        from zymm_backend.settings import _load_dotenv
        f = Path(tempfile.mkdtemp()) / ".env"
        f.write_text('# comment\nZ_TEST_KEY=abc123\nZ_TEST_QUOTED="hello world"\nZ_TEST_EMPTY=\nZ_TEST_SET=from-file\n')
        with mock.patch.dict(os.environ, {"Z_TEST_SET": "from-real-env"}):
            _load_dotenv(f)
            self.assertEqual((os.environ["Z_TEST_KEY"], os.environ["Z_TEST_QUOTED"], os.environ["Z_TEST_SET"]), ("abc123", "hello world", "from-real-env"))
            self.assertNotIn("Z_TEST_EMPTY", os.environ)
            for k in ("Z_TEST_KEY", "Z_TEST_QUOTED"):
                os.environ.pop(k, None)
        _load_dotenv(Path("/nope/.env"))  # a missing file is fine
