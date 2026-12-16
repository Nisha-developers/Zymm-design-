"""The four HTTP endpoints named in the PDF (slide 22). The WebSocket is the streaming path; these are the plain-HTTP versions.
POST /api/assistant/session | /message | /transcribe | /speak   (header X-Client-Id required)"""
import io
import json
import wave

from django.http import JsonResponse, StreamingHttpResponse
from django.views.decorators.http import require_POST

from . import agent, llm, store, stt, tts
from .speaker import speakable

MAX_AUDIO_BYTES = 16000 * 2 * 60


def _client(request):
    return request.headers.get("X-Client-Id", "").strip()[:64]


def _err(message, status=400):
    return JsonResponse({"error": message}, status=status)


def _body(request):
    try:
        data = json.loads(request.body or b"{}")
    except ValueError:
        return {}
    return data if isinstance(data, dict) else {}


@require_POST
async def session(request):
    client = _client(request)
    if not client:
        return _err("Missing X-Client-Id header.")
    return JsonResponse({"sessionId": await store.create_conversation(client), "state": "idle", "status": None}, status=201)


@require_POST
async def message(request):
    client, body = _client(request), _body(request)
    if not client:
        print("[assistant.message] rejected request: missing X-Client-Id", flush=True)
        return _err("Missing X-Client-Id header.")
    text = str(body.get("text", "")).strip()[:2000]
    if not text:
        print("[assistant.message] rejected request: empty text", flush=True)
        return _err("text is required.")
    print(f"[assistant.message] received text_length={len(text)}", flush=True)
    stateless = isinstance(body.get("history"), list)  # the frontend keeps the chat and sends the recent turns itself
    sid = body.get("sessionId")
    if stateless:
        sid, history = None, agent.clean_history(body["history"])
        print(f"[assistant.message] using stateless history turns={len(history)}", flush=True)
    elif sid is None:
        sid, history = await store.create_conversation(client), []
        print(f"[assistant.message] created session id={sid}", flush=True)
    else:
        sid, history = await store.load_history(client, sid if isinstance(sid, int) else None)
        if sid is None:
            print("[assistant.message] rejected request: session not found", flush=True)
            return _err("Session not found.", 404)
        print(f"[assistant.message] loaded session id={sid} history_turns={len(history)}", flush=True)
    events = []

    async def emit(e):
        events.append(e)

    try:
        print(f"[assistant.message] starting agent session_id={sid}", flush=True)
        await agent.run(emit, text, agent.Session(client, history, sid, persist=not stateless), None)
    except llm.LlmError as e:
        print(f"[assistant.message] AI request failed session_id={sid}: {e}", flush=True)
        return JsonResponse({"sessionId": sid, "state": "error", "text": str(e), "audioUrl": None, "status": "error"}, status=503)
    reply = "".join(e["delta"] for e in events if e["type"] == "text.delta")
    results = [{"kind": e["kind"], "data": e["data"]} for e in events if e["type"] == "tool.result"]
    print(f"[assistant.message] completed session_id={sid} reply_length={len(reply)} tool_results={len(results)}", flush=True)
    # audioUrl stays null here: play the reply by POSTing it to /speak, or use the WebSocket for streamed audio.
    return JsonResponse({"sessionId": sid, "state": "speaking" if reply else "idle", "text": reply, "audioUrl": None, "status": None, "results": results})


@require_POST
async def transcribe(request):
    if not _client(request):
        return _err("Missing X-Client-Id header.")
    raw = request.body[: MAX_AUDIO_BYTES + 100_000]
    if raw[:4] == b"RIFF":  # WAV: must already be 16 kHz mono 16-bit
        try:
            with wave.open(io.BytesIO(raw)) as w:
                if (w.getnchannels(), w.getsampwidth(), w.getframerate()) != (1, 2, 16000):
                    return _err("Send a 16 kHz, mono, 16-bit WAV (or raw PCM16 at 16 kHz).")
                pcm = w.readframes(w.getnframes())
        except (wave.Error, EOFError):
            return _err("That WAV file could not be read.")
    else:  # raw PCM16LE mono 16 kHz, same as the WebSocket
        pcm = raw
    try:
        return JsonResponse({"text": await stt.transcribe(pcm[:MAX_AUDIO_BYTES])})
    except stt.SttError as e:
        return _err(str(e), 503)


@require_POST
async def speak(request):
    if not _client(request):
        return _err("Missing X-Client-Id header.")
    text = speakable(str(_body(request).get("text", "")))[:1000]
    if not text:
        return _err("text is required.")
    if tts.TTS_BACKEND == "off":
        return _err("Voice is switched off.", 503)
    frames = tts.stream(text)
    try:
        first = await anext(frames)  # fail with a clean 503 before any headers are sent
    except (tts.TtsError, StopAsyncIteration) as e:
        return _err(str(e) if isinstance(e, tts.TtsError) else "Kokoro returned no audio.", 503)

    async def body():
        yield first
        async for f in frames:
            yield f

    resp = StreamingHttpResponse(body(), content_type="audio/pcm")
    resp["X-Sample-Rate"], resp["X-Channels"], resp["X-Sample-Format"] = "24000", "1", "s16le"
    return resp
