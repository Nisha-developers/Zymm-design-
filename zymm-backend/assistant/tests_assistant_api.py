import json
import threading
from http.server import ThreadingHTTPServer
from unittest import mock

from channels.db import database_sync_to_async as db
from django.test import AsyncClient

from . import stt, tts
from .models import Conversation
from .tests_agent import AgentBase, FakeOpenRouter, call, say
from .tests_stt import FakeWhisper
from .tests_tts import PCM, FakeKokoro

H = {"headers": {"X-Client-Id": "c1"}}


def wav(rate=16000, channels=1):
    import io, wave
    buf = io.BytesIO()
    with wave.open(buf, "wb") as w:
        w.setnchannels(channels); w.setsampwidth(2); w.setframerate(rate); w.writeframes(b"\x01\x00" * 16000)
    return buf.getvalue()


class AssistantHttpTests(AgentBase):
    def setUp(self):
        super().setUp()
        self.c = AsyncClient()

    async def post(self, path, data=None, raw=None, ctype="application/json", **kw):
        body = raw if raw is not None else json.dumps(data or {})
        return await self.c.post(path, body, content_type=ctype, **kw)

    async def test_session_then_message_flow_and_history_carries_over(self):
        s = await self.post("/api/assistant/session", **H)
        sid = s.json()["sessionId"]
        self.assertEqual((s.status_code, s.json()["state"]), (201, "idle"))
        FakeOpenRouter.scripts = [call("search_jobs", role="software"), say("I found some roles."), say("Sure, here is more.")]
        r = (await self.post("/api/assistant/message", {"sessionId": sid, "text": "find software jobs"}, **H)).json()
        self.assertEqual((r["state"], r["text"], r["audioUrl"], r["status"]), ("speaking", "I found some roles.", None, None))
        self.assertEqual(r["results"][0]["kind"], "jobs")
        await self.post("/api/assistant/message", {"sessionId": sid, "text": "tell me more"}, **H)
        last = FakeOpenRouter.requests[-1]["messages"]
        self.assertTrue(any("find software jobs" == m["content"] for m in last))
        self.assertTrue(any("search_jobs results: id=" in m["content"] for m in last if m["role"] == "assistant"))  # ids survive between calls
        self.assertEqual(await db(Conversation.objects.count)(), 1)

    async def test_message_without_session_starts_one_and_rejects_bad_input(self):
        FakeOpenRouter.scripts = [say("Hello.")]
        r = (await self.post("/api/assistant/message", {"text": "hi"}, **H)).json()
        self.assertTrue(r["sessionId"])
        self.assertEqual((await self.post("/api/assistant/message", {"text": " "}, **H)).status_code, 400)
        self.assertEqual((await self.post("/api/assistant/message", {"sessionId": 99999, "text": "hi"}, **H)).status_code, 404)
        self.assertEqual((await self.post("/api/assistant/message", {"text": "hi"})).status_code, 400)  # no X-Client-Id
        self.assertEqual((await self.c.get("/api/assistant/message", **H)).status_code, 405)

    async def test_message_when_the_ai_service_is_down_is_a_clean_503(self):
        self.srv.shutdown(); self.srv.server_close()
        r = await self.post("/api/assistant/message", {"text": "hi"}, **H)
        self.assertEqual((r.status_code, r.json()["state"]), (503, "error"))

    async def test_transcribe_accepts_wav_and_raw_pcm(self):
        FakeWhisper.seen.clear(); FakeWhisper.reply = {"text": " find me jobs"}
        srv = ThreadingHTTPServer(("127.0.0.1", 0), FakeWhisper)
        threading.Thread(target=srv.serve_forever, daemon=True).start(); self.addCleanup(srv.shutdown)
        with mock.patch.object(stt, "WHISPER_URL", f"http://127.0.0.1:{srv.server_port}"):
            a = await self.post("/api/assistant/transcribe", raw=wav(), ctype="audio/wav", **H)
            b = await self.post("/api/assistant/transcribe", raw=b"\x01\x00" * 16000, ctype="application/octet-stream", **H)
            bad = await self.post("/api/assistant/transcribe", raw=wav(rate=44100), ctype="audio/wav", **H)
        self.assertEqual((a.json()["text"], b.json()["text"]), ("find me jobs", "find me jobs"))
        self.assertEqual(bad.status_code, 400)

    async def test_transcribe_when_whisper_is_down_is_503(self):
        with mock.patch.object(stt, "WHISPER_URL", "http://127.0.0.1:9"):
            r = await self.post("/api/assistant/transcribe", raw=b"\x01\x00" * 16000, ctype="application/octet-stream", **H)
        self.assertEqual(r.status_code, 503)

    async def test_speak_streams_pcm_audio_with_format_headers(self):
        srv = ThreadingHTTPServer(("127.0.0.1", 0), FakeKokoro)
        threading.Thread(target=srv.serve_forever, daemon=True).start(); self.addCleanup(srv.shutdown)
        with mock.patch.object(tts, "KOKORO_URL", f"http://127.0.0.1:{srv.server_port}"):
            r = await self.post("/api/assistant/speak", {"text": "**Hello** there."}, **H)
            audio = b"".join([c async for c in r.streaming_content])
        self.assertEqual((r.status_code, r["Content-Type"], r["X-Sample-Rate"]), (200, "audio/pcm", "24000"))
        self.assertEqual(audio, PCM)

    async def test_speak_errors(self):
        self.assertEqual((await self.post("/api/assistant/speak", {"text": ""}, **H)).status_code, 400)
        with mock.patch.object(tts, "KOKORO_URL", "http://127.0.0.1:9"):
            self.assertEqual((await self.post("/api/assistant/speak", {"text": "hi"}, **H)).status_code, 503)
