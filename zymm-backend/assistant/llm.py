"""Qwen3-8B through OpenRouter's OpenAI-compatible /chat/completions (streaming). Standard library only; the blocking
read runs in a thread. The API key comes from the OPENROUTER_API_KEY environment variable and is never sent to the browser."""
import asyncio
import json
import os
import threading
import urllib.error
import urllib.request

OPENROUTER_URL = os.environ.get("OPENROUTER_URL", "https://openrouter.ai/api/v1")
OPENROUTER_MODEL = os.environ.get("OPENROUTER_MODEL", "qwen/qwen3-8b:free")
LLM_BACKEND = os.environ.get("LLM_BACKEND", "openrouter")  # "stub" = canned sample reply, for working without an AI key
TIMEOUT = 90  # seconds to wait for the next chunk
_opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))  # never route through a system proxy


class LlmError(Exception):
    """A problem the user should see (message is safe to show)."""


def _key():
    return os.environ.get("OPENROUTER_API_KEY", "").strip()


def _friendly(code, message=""):
    code = str(code)
    if code == "401":
        return "The AI key is invalid. Check OPENROUTER_API_KEY in the backend settings."
    if code == "402":
        return "The AI account is out of credits. Add credits on OpenRouter or use a free model."
    if code == "404":
        return f"The AI model {OPENROUTER_MODEL} was not found. Check OPENROUTER_MODEL (for example qwen/qwen3-8b)."
    if code == "429":
        return "The AI service is busy right now (rate limit). Please try again in a moment."
    return "The AI service had a problem. Please try again."


class ThinkFilter:
    """Removes <think>...</think> even when a tag is split across streamed chunks (safety net: reasoning is also switched off)."""
    OPEN, CLOSE = "<think>", "</think>"

    def __init__(self):
        self.inside, self.buf = False, ""

    def feed(self, s):
        self.buf += s
        out = ""
        while True:
            if self.inside:
                i = self.buf.find(self.CLOSE)
                if i < 0:
                    self.buf = self.buf[-(len(self.CLOSE) - 1):]
                    return out
                self.buf, self.inside = self.buf[i + len(self.CLOSE):], False
            else:
                i = self.buf.find(self.OPEN)
                if i < 0:
                    keep = next((k for k in range(min(len(self.buf), len(self.OPEN) - 1), 0, -1) if self.OPEN.startswith(self.buf[-k:])), 0)
                    out += self.buf[: len(self.buf) - keep]
                    self.buf = self.buf[len(self.buf) - keep:]
                    return out
                out += self.buf[:i]
                self.buf, self.inside = self.buf[i + len(self.OPEN):], True

    def flush(self):
        out, self.buf = ("" if self.inside else self.buf), ""
        return out


def _read_stream(messages, tools, stop):
    key = _key()
    if not key:
        raise LlmError("The AI key isn't set. Add OPENROUTER_API_KEY to the backend settings.")
    payload = {"model": OPENROUTER_MODEL, "messages": messages, "tools": tools, "stream": True, "temperature": 0.3}
    if os.environ.get("OPENROUTER_REASONING", "off") == "off":
        payload["reasoning"] = {"enabled": False}  # faster answers; this is a voice assistant
    req = urllib.request.Request(
        OPENROUTER_URL.rstrip("/") + "/chat/completions", data=json.dumps(payload).encode(),
        headers={"Content-Type": "application/json", "Authorization": f"Bearer {key}", "X-Title": "Zymm",
                 "HTTP-Referer": os.environ.get("OPENROUTER_REFERER", "http://localhost")})
    calls = {}  # tool calls arrive in fragments: index -> {id, name, args}
    try:
        with _opener.open(req, timeout=TIMEOUT) as r:
            for raw in r:
                if stop.is_set():
                    return
                line = raw.decode("utf-8", "replace").strip()
                if not line.startswith("data:"):  # blank lines and ": OPENROUTER PROCESSING" keep-alives
                    continue
                data = line[5:].strip()
                if data == "[DONE]":
                    break
                obj = json.loads(data)
                if obj.get("error"):
                    error = obj["error"] or {}
                    print(f"[assistant.llm] OpenRouter stream error code={error.get('code')} model={OPENROUTER_MODEL}", flush=True)
                    raise LlmError(_friendly(error.get("code"), error.get("message", "")))
                for choice in obj.get("choices") or []:
                    delta = choice.get("delta") or {}
                    if delta.get("content"):
                        yield {"content": delta["content"]}
                    for tc in delta.get("tool_calls") or []:
                        slot = calls.setdefault(tc.get("index", 0), {"id": "", "name": "", "args": ""})
                        slot["id"] = tc.get("id") or slot["id"]
                        fn = tc.get("function") or {}
                        slot["name"] = slot["name"] or fn.get("name", "")
                        slot["args"] += fn.get("arguments") or ""
        out = []
        for i in sorted(calls):
            c = calls[i]
            try:
                args = json.loads(c["args"]) if c["args"].strip() else {}
            except ValueError:
                args = {}
            if c["name"]:
                out.append({"id": c["id"] or f"call_{i}", "name": c["name"], "arguments": args if isinstance(args, dict) else {}})
        if out:
            yield {"tool_calls": out}
    except urllib.error.HTTPError as e:
        print(f"[assistant.llm] OpenRouter HTTP error status={e.code} model={OPENROUTER_MODEL}", flush=True)
        raise LlmError(_friendly(e.code)) from e
    except (urllib.error.URLError, OSError) as e:
        print(f"[assistant.llm] OpenRouter connection error: {e}", flush=True)
        raise LlmError("Can't reach the AI service. Check the internet connection and try again.") from e
    except ValueError as e:
        print(f"[assistant.llm] OpenRouter response parse error: {e}", flush=True)
        raise LlmError("The AI service returned an unreadable answer.") from e


async def chat(messages, tools):
    """Async generator of {'content': str} and {'tool_calls': [{'id','name','arguments'}]} events."""
    loop, q, stop = asyncio.get_running_loop(), asyncio.Queue(), threading.Event()

    def put(x):
        try: loop.call_soon_threadsafe(q.put_nowait, x)
        except RuntimeError: stop.set()  # event loop already closed

    def worker():
        try:
            for item in _read_stream(messages, tools, stop):
                put(item)
            put(None)
        except Exception as e:  # LlmError or anything unexpected; surfaced in the consumer below
            put(e)

    loop.run_in_executor(None, worker)
    try:
        while (item := await q.get()) is not None:
            if isinstance(item, Exception):
                raise item if isinstance(item, LlmError) else LlmError("The AI service failed unexpectedly.")
            yield item
    finally:
        stop.set()  # interrupt / disconnect stops reading, so the model stops generating


async def ping():
    """One tiny real request (used by `check_llm`). Returns the model's reply text."""
    text = ""
    async for ev in chat([{"role": "user", "content": "Reply with the single word OK."}], []):
        text += ev.get("content", "")
    return text.strip()
