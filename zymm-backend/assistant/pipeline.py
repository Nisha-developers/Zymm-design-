"""One conversation turn: transcribe (B3, whisper.cpp) -> think (Qwen3 via OpenRouter) -> speak (B5, Kokoro: coming)."""
import asyncio
import logging
import time

from . import agent, llm, stt, tools, tts
from .speaker import Speaker

log = logging.getLogger(__name__)
WORD_DELAY = 0.12  # seconds between words in the stub reply (tests set this to 0)

STUB_JOBS = [
    {"id": 1, "title": "Software Engineer", "company": "Google", "location": "New York, NY", "salary": "$140k–$180k", "match": 94},
    {"id": 2, "title": "Full Stack Developer", "company": "Stripe", "location": "New York, NY", "salary": "$130k–$170k", "match": 91},
]


async def _stub_reply(emit):  # LLM_BACKEND=stub: lets the app run without Ollama
    data = {"items": STUB_JOBS, "stats": {"matches": 2, "remote": 0, "hybrid": 0, "range": "$130k–$180k"}}
    await emit({"type": "state", "state": "speaking"})
    await emit({"type": "tool.result", "kind": "jobs", "data": data})
    for i, word in enumerate("This is a sample reply because the language model is switched off.".split(" ")):
        await emit({"type": "text.delta", "delta": (" " if i else "") + word})
        await asyncio.sleep(WORD_DELAY)
    await emit({"type": "state", "state": "idle"})


async def run_turn(emit, text, audio, session):
    if text is None and not audio:
        return await emit({"type": "error", "message": "I didn't hear anything. Please try again."})
    await emit({"type": "state", "state": "processing"})
    if text is None:
        started = time.monotonic()
        try:
            print(f"[voice] final transcription backend={stt.STT_BACKEND} url={stt.WHISPER_URL} audio_bytes={len(audio)}", flush=True)
            text = await stt.transcribe(audio)
            print(f"[voice] final transcript duration={len(audio) / 32000:.1f}s elapsed={time.monotonic() - started:.2f}s text={text!r}", flush=True)
        except stt.SttError as e:
            return await emit({"type": "error", "message": str(e)})
        if not text:
            return await emit({"type": "error", "message": "I didn't catch that. Please try again."})
    await emit({"type": "transcript.final", "text": text})
    if llm.LLM_BACKEND == "stub":
        return await _stub_reply(emit)
    try:
        await agent.run(emit, text, session, Speaker(emit) if tts.TTS_BACKEND != "off" else None)
    except llm.LlmError as e:
        await emit({"type": "error", "message": str(e)})


async def run_apply(emit, job_ids, session, resume_id=None):
    """The user tapped Confirm. Only here do applications get created: emailed to the employer, or queued for the extension."""
    await emit({"type": "state", "state": "processing"})
    made, skipped, problem = await tools.apply_confirmed(session.client_id, job_ids, resume_id)
    if made:
        await emit({"type": "tool.result", "kind": "applications", "data": made})
    count = lambda status: sum(1 for m in made if m["status"] == status)
    parts = []
    if count("Submitted"):
        parts.append(f"I emailed your resume and an introduction for {count('Submitted')} job{'s' if count('Submitted') != 1 else ''}.")
    if count("Queued"):
        parts.append(f"{count('Queued')} {'are' if count('Queued') != 1 else 'is'} queued for your browser extension.")
    if count("Failed"):
        parts.append(f"{count('Failed')} could not be sent: {next(m.get('note') for m in made if m['status'] == 'Failed') or 'please try again'}")
    msg = problem or " ".join(parts) or ("You've already applied to those jobs." if skipped else "I couldn't find those jobs.")
    await emit({"type": "state", "state": "speaking"})
    await emit({"type": "text.delta", "delta": " " + msg})
    if tts.TTS_BACKEND != "off":
        speaker = Speaker(emit)
        speaker.feed(msg)
        await speaker.finish()
    await emit({"type": "state", "state": "idle"})
