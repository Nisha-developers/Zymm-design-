"""Text-to-speech through Kokoro-82M (Kokoro-FastAPI server, OpenAI-style /v1/audio/speech).
Streams raw PCM16 mono 24 kHz, the exact format the browser player expects (see docs/API_CONTRACT.md)."""
import asyncio
import json
import os
import threading
import urllib.error
import urllib.request

KOKORO_URL = os.environ.get("KOKORO_URL", "http://127.0.0.1:8880")
KOKORO_VOICE = os.environ.get("KOKORO_VOICE", "af_bella")
TTS_BACKEND = os.environ.get("TTS_BACKEND", "kokoro")  # "off" = text only, no voice
TIMEOUT = 60
CHUNK = 4096
_opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))  # never route localhost through a system proxy


class TtsError(Exception):
    """Voice synthesis failed (message is safe to log/show)."""


def _read(text, stop):
    body = json.dumps({"model": "kokoro", "input": text, "voice": KOKORO_VOICE, "response_format": "pcm",
                       "speed": 1.0, "stream": True}).encode()
    req = urllib.request.Request(KOKORO_URL.rstrip("/") + "/v1/audio/speech", data=body, headers={"Content-Type": "application/json"})
    carry = b""
    try:
        with _opener.open(req, timeout=TIMEOUT) as r:
            while not stop.is_set():
                data = r.read(CHUNK)
                if not data:
                    break
                data = carry + data
                carry = data[-1:] if len(data) % 2 else b""   # a 16-bit sample must never be split across frames
                data = data[: len(data) - len(carry)]
                if data:
                    yield data
    except urllib.error.HTTPError as e:
        raise TtsError(f"Kokoro answered {e.code}.") from e
    except (urllib.error.URLError, OSError) as e:
        raise TtsError("Kokoro isn't running. Start the Kokoro server to hear Zymm speak.") from e


async def stream(text):
    """Async generator of PCM byte frames (even length) for one piece of text."""
    loop, q, stop = asyncio.get_running_loop(), asyncio.Queue(), threading.Event()

    def put(x):
        try: loop.call_soon_threadsafe(q.put_nowait, x)
        except RuntimeError: stop.set()

    def worker():
        try:
            for frame in _read(text, stop):
                put(frame)
            put(None)
        except Exception as e:
            put(e)

    loop.run_in_executor(None, worker)
    try:
        while (item := await q.get()) is not None:
            if isinstance(item, Exception):
                raise item if isinstance(item, TtsError) else TtsError("Voice synthesis failed unexpectedly.")
            yield item
    finally:
        stop.set()  # interrupt / disconnect: stop reading so Kokoro stops generating
