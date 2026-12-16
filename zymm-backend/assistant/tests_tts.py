import json
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from unittest import IsolatedAsyncioTestCase, mock

from channels.testing import WebsocketCommunicator

from . import pipeline, speaker as speaker_mod, tts
from .consumers import AssistantConsumer

PCM = bytes(range(256)) * 5  # 1280 bytes of "audio"


class FakeKokoro(BaseHTTPRequestHandler):
    """Mimics Kokoro-FastAPI: POST /v1/audio/speech -> streamed raw PCM, written in awkward odd-sized pieces."""
    bodies = []

    def do_POST(self):
        FakeKokoro.bodies.append((self.path, json.loads(self.rfile.read(int(self.headers["Content-Length"])))))
        self.send_response(200); self.send_header("Content-Type", "audio/pcm"); self.end_headers()
        for i in range(0, len(PCM), 7):
            self.wfile.write(PCM[i:i + 7]); self.wfile.flush()

    def log_message(self, *a):
        pass


class TtsClientTests(IsolatedAsyncioTestCase):
    def setUp(self):
        FakeKokoro.bodies.clear()
        self.srv = ThreadingHTTPServer(("127.0.0.1", 0), FakeKokoro)
        threading.Thread(target=self.srv.serve_forever, daemon=True).start()
        p = mock.patch.object(tts, "KOKORO_URL", f"http://127.0.0.1:{self.srv.server_port}")
        p.start(); self.addCleanup(p.stop); self.addCleanup(self.srv.shutdown)

    async def test_streams_even_sized_pcm_frames_without_losing_bytes(self):
        frames = [f async for f in tts.stream("Hello there.")]
        self.assertTrue(frames and all(len(f) % 2 == 0 for f in frames))
        self.assertEqual(b"".join(frames), PCM)
        path, body = FakeKokoro.bodies[0]
        self.assertEqual((path, body["response_format"], body["input"], body["model"]), ("/v1/audio/speech", "pcm", "Hello there.", "kokoro"))

    async def test_not_running_is_a_clear_error(self):
        self.srv.shutdown(); self.srv.server_close()
        with self.assertRaisesRegex(tts.TtsError, "Kokoro isn't running"):
            [f async for f in tts.stream("hi")]


class SpeakerTests(IsolatedAsyncioTestCase):
    async def run_speaker(self, pieces, stream):
        events = []
        async def emit(e): events.append(e)
        with mock.patch.object(tts, "stream", stream):
            sp = speaker_mod.Speaker(emit)
            for p in pieces:
                sp.feed(p)
            await sp.finish()
        return events

    async def test_speaks_sentence_by_sentence_and_merges_tiny_fragments(self):
        said = []
        async def fake(text):
            said.append(text); yield b"\x00\x01"
        events = await self.run_speaker(["Hello there. How are ", "you? Ok. Fine", " thanks."], fake)
        self.assertEqual(said, ["Hello there.", "How are you?", "Ok. Fine thanks."])
        self.assertEqual(len([e for e in events if e["type"] == "audio.chunk"]), 3)

    async def test_markdown_and_links_are_not_spoken(self):
        said = []
        async def fake(text):
            said.append(text); yield b"\x00\x00"
        await self.run_speaker(["**Great** news! See https://x.io/a now."], fake)
        self.assertEqual(said, ["Great news! See now."])

    async def test_kokoro_down_does_not_break_the_reply(self):
        calls = []
        async def broken(text):
            calls.append(text); raise tts.TtsError("down"); yield b""
        events = await self.run_speaker(["First sentence here. Second sentence here."], broken)
        self.assertEqual(events, [])
        self.assertEqual(len(calls), 1)  # gave up after the first failure instead of retrying every sentence


class BinaryFrameTests(IsolatedAsyncioTestCase):
    async def test_audio_chunk_goes_out_as_a_binary_websocket_frame(self):
        async def fake_turn(emit, text, audio, session):
            await emit({"type": "audio.chunk", "data": b"\x01\x00\x02\x00"})
            await emit({"type": "state", "state": "idle"})
        with mock.patch.object(pipeline, "run_turn", fake_turn):
            comm = WebsocketCommunicator(AssistantConsumer.as_asgi(), "/ws/assistant/?client=t")
            await comm.connect()
            await comm.send_json_to({"type": "text.message", "text": "hi"})
            first = await comm.receive_output(timeout=5)
            self.assertEqual(first["bytes"], b"\x01\x00\x02\x00")
            self.assertEqual(json.loads((await comm.receive_output(timeout=5))["text"]), {"type": "state", "state": "idle"})
            await comm.disconnect()
