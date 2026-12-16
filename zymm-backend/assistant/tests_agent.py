import json
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from unittest import mock

from channels.db import database_sync_to_async as db
from channels.testing import WebsocketCommunicator
from django.core.management import call_command
from django.test import SimpleTestCase, TransactionTestCase

from . import agent, llm, tools
from .consumers import AssistantConsumer
from .models import Application, Conversation, Job, Message, Resume


class FakeOpenRouter(BaseHTTPRequestHandler):
    """Streams scripted answers the way OpenRouter does (server-sent events, OpenAI format). Each request consumes the next script."""
    scripts, requests, headers_seen, status = [], [], [], 200

    def do_POST(self):
        FakeOpenRouter.requests.append(json.loads(self.rfile.read(int(self.headers["Content-Length"]))))
        FakeOpenRouter.headers_seen.append(dict(self.headers))
        if FakeOpenRouter.status != 200:
            self.send_response(FakeOpenRouter.status); self.end_headers(); self.wfile.write(b'{"error":{"code":%d}}' % FakeOpenRouter.status); return
        self.send_response(200); self.send_header("Content-Type", "text/event-stream"); self.end_headers()
        self.wfile.write(b": OPENROUTER PROCESSING\n\n")  # keep-alive comment, must be ignored
        for chunk in FakeOpenRouter.scripts.pop(0):
            self.wfile.write(b"data: " + json.dumps(chunk).encode() + b"\n\n")
        self.wfile.write(b"data: [DONE]\n\n")

    def log_message(self, *a):
        pass


say = lambda *toks: [{"choices": [{"delta": {"content": t}}]} for t in toks]


def call(tool, **args):
    """A tool call arriving in fragments, the way real streams deliver it."""
    raw = json.dumps(args)
    half = max(1, len(raw) // 2)
    frag = lambda s, **extra: {"choices": [{"delta": {"tool_calls": [{"index": 0, **extra, "function": {"arguments": s, **({"name": tool} if extra else {})}}]}}]}
    return [frag("", id="call_1", type="function"), frag(raw[:half]), frag(raw[half:])]


class AgentBase(TransactionTestCase):
    def setUp(self):
        call_command("seed_jobs", verbosity=0)
        live_patcher = mock.patch("assistant.live_jobs.fetch_jobs", return_value=([], {"name": "Arbeitnow", "status": "ok"}))
        live_patcher.start(); self.addCleanup(live_patcher.stop)
        FakeOpenRouter.scripts, FakeOpenRouter.requests, FakeOpenRouter.headers_seen, FakeOpenRouter.status = [], [], [], 200
        self.srv = ThreadingHTTPServer(("127.0.0.1", 0), FakeOpenRouter)
        threading.Thread(target=self.srv.serve_forever, daemon=True).start()
        for p in (mock.patch.object(llm, "OPENROUTER_URL", f"http://127.0.0.1:{self.srv.server_port}"),
                  mock.patch.dict("os.environ", {"OPENROUTER_API_KEY": "test-key"})):
            p.start(); self.addCleanup(p.stop)
        self.addCleanup(self.srv.shutdown)
        self.events, self.session = [], agent.Session("tester")

    async def emit(self, e):
        self.events.append(e)

    async def run_agent(self, text="find jobs"):
        await agent.run(self.emit, text, self.session)

    def reply(self):
        return "".join(e["delta"] for e in self.events if e["type"] == "text.delta")

    def results(self, kind):
        return [e["data"] for e in self.events if e["type"] == "tool.result" and e["kind"] == kind]


class AgentTests(AgentBase):
    async def test_search_then_spoken_answer(self):
        FakeOpenRouter.scripts = [call("search_jobs", role="software engineering", location="New York", salary_min="120000"), say("I found ", "five roles.")]
        await self.run_agent("find software jobs in New York over 120k")
        jobs = self.results("jobs")[0]
        self.assertTrue(0 < len(jobs["items"]) <= 5)
        self.assertEqual(self.reply(), "I found five roles.")
        order = [e.get("kind") or e.get("state") for e in self.events if e["type"] in ("tool.result", "state")]
        self.assertEqual(order, ["jobs", "speaking", "idle"])
        second = FakeOpenRouter.requests[1]["messages"][-1]
        self.assertEqual((second["role"], second["tool_call_id"]), ("tool", "call_1"))
        asked = FakeOpenRouter.requests[1]["messages"][-2]
        self.assertEqual(json.loads(asked["tool_calls"][0]["function"]["arguments"])["role"], "software engineering")  # fragments were reassembled
        first = FakeOpenRouter.requests[0]
        self.assertEqual((first["model"], first["stream"], first["reasoning"]), (llm.OPENROUTER_MODEL, True, {"enabled": False}))
        self.assertEqual(FakeOpenRouter.headers_seen[0]["Authorization"], "Bearer test-key")
        self.assertEqual(await db(Message.objects.count)(), 2)
        self.assertIn("search_jobs results", self.session.history[-1]["content"])

    async def test_follow_up_turn_gets_history(self):
        FakeOpenRouter.scripts = [say("Hello."), say("Again.")]
        await self.run_agent("hi"); await self.run_agent("and now?")
        sent = [m["content"] for m in FakeOpenRouter.requests[1]["messages"] if m["role"] == "user"]
        self.assertEqual(sent, ["hi", "and now?"])
        self.assertEqual(await db(Conversation.objects.count)(), 1)  # same conversation continues

    async def test_think_tags_never_reach_the_user(self):
        FakeOpenRouter.scripts = [say("<thi", "nk>secret plan</think>", "Hello there.")]
        await self.run_agent("hi")
        self.assertEqual(self.reply(), "Hello there.")

    async def test_unknown_tool_is_handled(self):
        FakeOpenRouter.scripts = [call("delete_everything"), say("Sorry.")]
        await self.run_agent()
        self.assertIn("Unknown tool", FakeOpenRouter.requests[1]["messages"][-1]["content"])
        self.assertEqual(self.reply(), "Sorry.")

    async def test_apply_only_proposes_never_applies(self):
        jid = (await db(Job.objects.first)()).id
        FakeOpenRouter.scripts = [call("apply_to_job", job_ids=[jid]), say("Please confirm on screen.")]
        await self.run_agent("apply to the first one")
        self.assertEqual(len(self.results("confirm_apply")[0]["jobs"]), 1)
        self.assertEqual(await db(Application.objects.count)(), 0)

    async def test_build_resume_needs_a_resume_then_saves_a_copy(self):
        FakeOpenRouter.scripts = [call("update_resume", target_role="Marketing", summary="x"), say("Create one first.")]
        await self.run_agent()
        self.assertIn("no resume", FakeOpenRouter.requests[1]["messages"][-1]["content"])
        await db(Resume.objects.create)(client_id="tester", title="CV", data={"role": "Dev", "summary": "old", "skills": ["SQL"]})
        FakeOpenRouter.scripts = [call("update_resume", target_role="Marketing", summary="New summary"), say("Saved.")]
        await self.run_agent()
        new = await db(Resume.objects.latest)("id")
        self.assertEqual((new.title, new.data["summary"], new.data["skills"]), ("Tailored: Marketing", "New summary", ["SQL"]))
        self.assertEqual(self.results("resume")[0][0]["name"], "Tailored: Marketing")

    async def test_get_company(self):
        FakeOpenRouter.scripts = [call("search_company", name="northwind"), say("ok"), call("search_company", name="nope"), say("none")]
        await self.run_agent(); await self.run_agent()
        self.assertEqual(self.results("company")[0]["name"], "Northwind Labs")
        self.assertIn("No company", FakeOpenRouter.requests[3]["messages"][-1]["content"])

    async def test_runaway_tool_loop_stops(self):
        FakeOpenRouter.scripts = [call("search_jobs", role="x")] * agent.MAX_STEPS
        await self.run_agent()
        self.assertEqual(len(FakeOpenRouter.requests), agent.MAX_STEPS)
        self.assertIn("ask me again", self.reply())

    async def test_ai_service_unreachable(self):
        self.srv.shutdown(); self.srv.server_close()
        with self.assertRaisesRegex(llm.LlmError, "Can't reach the AI service"):
            await self.run_agent()

    async def test_clear_messages_for_each_kind_of_ai_failure(self):
        for status, expected in ((401, "key is invalid"), (402, "out of credits"), (404, "was not found"), (429, "busy")):
            FakeOpenRouter.status = status
            with self.assertRaisesRegex(llm.LlmError, expected):
                await self.run_agent()

    async def test_missing_key_is_explained_before_any_request(self):
        with mock.patch.dict("os.environ", {"OPENROUTER_API_KEY": ""}):
            with self.assertRaisesRegex(llm.LlmError, "OPENROUTER_API_KEY"):
                await self.run_agent()
        self.assertEqual(FakeOpenRouter.requests, [])

    async def test_stateless_runs_do_not_save_conversations(self):
        FakeOpenRouter.scripts = [say("Hi.")]
        await agent.run(self.emit, "hello", agent.Session("tester", persist=False))
        self.assertEqual(await db(Conversation.objects.count)(), 0)

    def test_history_from_the_frontend_is_cleaned(self):
        cleaned = agent.clean_history([{"role": "user", "text": "hi"}, {"role": "bot", "text": "x"}, {"role": "assistant", "text": "yo"}, "junk", {"role": "user", "text": 5}])
        self.assertEqual(cleaned, [{"role": "user", "content": "hi"}, {"role": "assistant", "content": "yo"}])

class ConfirmApplyTests(AgentBase):
    async def test_confirm_records_applications_for_that_client_only(self):
        jid = (await db(Job.objects.first)()).id
        await db(Resume.objects.create)(client_id="tester", title="CV", data={"fullName": "Sam", "email": "sam@x.io"})
        comm = WebsocketCommunicator(AssistantConsumer.as_asgi(), "/ws/assistant/?client=tester")
        await comm.connect()
        for expect in ("1 is queued for your browser extension", "already applied"):
            await comm.send_json_to({"type": "apply.confirm", "jobIds": [jid]})
            events = []
            while not events or events[-1] != {"type": "state", "state": "idle"}:
                events.append(await comm.receive_json_from(timeout=5))
            self.assertIn(expect, "".join(e.get("delta", "") for e in events))
        self.assertEqual(await db(Application.objects.filter(client_id="tester").count)(), 1)
        await comm.disconnect()


class HelperTests(SimpleTestCase):
    def test_salary_coercion(self):
        self.assertEqual([tools._int(x) for x in ("$120k", "120,000", 90000, "abc")], [120000, 120000, 90000, None])

    def test_think_filter_across_chunks(self):
        f, out = llm.ThinkFilter(), ""
        for c in ("Hi <th", "ink>a</th", "ink> there <", "b>"):
            out += f.feed(c)
        self.assertEqual(out + f.flush(), "Hi  there <b>")


class SpeechInAgentTests(AgentBase):
    async def test_reply_is_spoken_and_idle_comes_after_the_last_audio(self):
        from . import speaker as speaker_mod, tts

        async def fake(text):
            yield b"\x01\x00" * 4
        FakeOpenRouter.scripts = [say("I found five roles. ", "Want the top three?")]
        with mock.patch.object(tts, "stream", fake):
            await agent.run(self.emit, "find jobs", self.session, speaker_mod.Speaker(self.emit))
        kinds = [e["type"] for e in self.events]
        self.assertEqual(kinds.count("audio.chunk"), 2)  # two sentences
        self.assertEqual(self.events[-1], {"type": "state", "state": "idle"})
        self.assertGreater(len(kinds) - 1 - kinds[::-1].index("audio.chunk"), -1)
        last_audio = max(i for i, e in enumerate(self.events) if e["type"] == "audio.chunk")
        self.assertLess(last_audio, len(self.events) - 1)
