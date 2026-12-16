"""Export orchestration (PDF slide 15): cache identical exports, throttle renders, limit how many run at once.
Auto-saves and repeated clicks therefore can't pile up browser processes or memory."""
import hashlib
import json
import os
import threading
import time
from collections import defaultdict, deque
from pathlib import Path

from django.conf import settings

from . import docx_writer, pdf_engine, resume_render
from .pdf_engine import ExportError, ExportUnavailable  # noqa: F401  (re-exported for the views)

CACHE_DIR = Path(os.environ.get("EXPORT_CACHE_DIR", settings.BASE_DIR / "export_cache"))
MAX_CACHE_FILES = 200
RATE_LIMIT, RATE_WINDOW = 10, 60     # fresh renders per client per minute (cache hits are free)
SLOT_WAIT = 20                       # seconds to wait for a free render slot
_slots = threading.BoundedSemaphore(2)  # at most two browser renders at the same time
_hits, _lock = defaultdict(deque), threading.Lock()


class ExportBusy(ExportError):
    pass


class ExportThrottled(ExportError):
    def __init__(self, retry_after):
        super().__init__("Too many exports. Please wait a moment.")
        self.retry_after = retry_after


def _key(title, data, fmt, template):
    raw = json.dumps([title, data, fmt, template if fmt == "pdf" else "-"], sort_keys=True, default=str)
    return hashlib.sha256(raw.encode()).hexdigest()


def _cache_path(key, fmt):
    return CACHE_DIR / f"{key}.{fmt}"


def _cache_put(key, fmt, blob):
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    tmp = _cache_path(key, fmt).with_suffix(f".{fmt}.tmp")
    tmp.write_bytes(blob)
    os.replace(tmp, _cache_path(key, fmt))  # atomic: readers never see half a file
    files = sorted((p for p in CACHE_DIR.iterdir() if p.suffix in (".pdf", ".docx")), key=lambda p: p.stat().st_mtime)
    for old in files[: max(0, len(files) - MAX_CACHE_FILES)]:
        old.unlink(missing_ok=True)


def _throttle(client_id):
    with _lock:
        now, q = time.monotonic(), _hits[client_id]
        while q and now - q[0] > RATE_WINDOW:
            q.popleft()
        if len(q) >= RATE_LIMIT:
            raise ExportThrottled(int(RATE_WINDOW - (now - q[0])) + 1 if q else RATE_WINDOW)
        q.append(now)
        if len(_hits) > 5000:  # forget clients with no recent activity
            for k in [k for k, v in _hits.items() if not v]:
                del _hits[k]


def export_resume(client_id, title, data, fmt, template="classic"):
    key = _key(title, data, fmt, template)
    path = _cache_path(key, fmt)
    if path.exists():
        return path.read_bytes()
    _throttle(client_id)
    if fmt == "docx":
        blob = docx_writer.build_docx(data)
    else:
        if not _slots.acquire(timeout=SLOT_WAIT):
            raise ExportBusy("Many exports are running right now. Please try again in a moment.")
        try:
            blob = pdf_engine.html_to_pdf(resume_render.render_html(title, data, template))
        finally:
            _slots.release()
    _cache_put(key, fmt, blob)
    return blob
