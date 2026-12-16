"""Public live job feed integration (Arbeitnow)."""
import html
from html.parser import HTMLParser
import json
import re
import threading
import time
import urllib.error
import urllib.request

API_URL = "https://www.arbeitnow.com/api/job-board-api"
SOURCE_NAME = "Arbeitnow"
CACHE_SECONDS = 15 * 60
PAGE_COUNT = 2
TIMEOUT = 8

_lock = threading.Lock()
_cached_jobs = []
_cached_at = 0.0


class _TextExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []

    def handle_data(self, data):
        text = data.strip()
        if text:
            self.parts.append(text)


def _plain_text(value):
    parser = _TextExtractor()
    parser.feed(str(value or ""))
    return re.sub(r"\s+", " ", html.unescape(" ".join(parser.parts))).strip()


def _fetch_page(page):
    req = urllib.request.Request(
        f"{API_URL}?page={page}",
        headers={"Accept": "application/json", "User-Agent": "ZymmJobSearch/1.0"},
    )
    try:
        with urllib.request.urlopen(req, timeout=TIMEOUT) as response:
            payload = json.loads(response.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        raise RuntimeError(f"{SOURCE_NAME} returned HTTP {exc.code}.") from exc
    except (urllib.error.URLError, TimeoutError, OSError) as exc:
        raise RuntimeError(f"Could not connect to {SOURCE_NAME}: {exc}.") from exc
    except (UnicodeDecodeError, json.JSONDecodeError) as exc:
        raise RuntimeError(f"{SOURCE_NAME} returned invalid JSON.") from exc

    rows = payload.get("data") if isinstance(payload, dict) else None
    if not isinstance(rows, list):
        raise RuntimeError(f"{SOURCE_NAME} returned an unexpected response.")
    return rows


def fetch_jobs():
    """Return cached public listings and an explicit provider status."""
    global _cached_at, _cached_jobs
    now = time.monotonic()
    if _cached_jobs and now - _cached_at < CACHE_SECONDS:
        return _cached_jobs, {"name": SOURCE_NAME, "status": "ok", "cached": True}

    with _lock:
        now = time.monotonic()
        if _cached_jobs and now - _cached_at < CACHE_SECONDS:
            return _cached_jobs, {"name": SOURCE_NAME, "status": "ok", "cached": True}

        rows = []
        errors = []
        for page in range(1, PAGE_COUNT + 1):
            try:
                page_rows = _fetch_page(page)
            except RuntimeError as exc:
                errors.append(str(exc))
                break
            rows.extend(row for row in page_rows if isinstance(row, dict))
            if len(page_rows) < 300:
                break

        if errors and not rows:
            if _cached_jobs:
                return _cached_jobs, {
                    "name": SOURCE_NAME,
                    "status": "stale",
                    "error": errors[0],
                }
            return [], {"name": SOURCE_NAME, "status": "unavailable", "error": errors[0]}

        _cached_jobs = rows
        _cached_at = time.monotonic()
        status = {"name": SOURCE_NAME, "status": "ok", "cached": False}
        if errors:
            status.update({"status": "partial", "error": errors[0]})
        return _cached_jobs, status


def matches(row, role="", location="", mode="", salary_min=None):
    title = str(row.get("title") or "")
    description = _plain_text(row.get("description"))
    tags = row.get("tags") if isinstance(row.get("tags"), list) else []
    text = " ".join((title, str(row.get("company_name") or ""), description, " ".join(map(str, tags)))).casefold()
    terms = [term.casefold() for term in re.findall(r"[A-Za-z0-9+#]+", role) if len(term) >= 3]
    if any(term not in text for term in terms):
        return False

    place = str(row.get("location") or "")
    remote = bool(row.get("remote"))
    if location:
        if location.casefold() == "remote":
            if not remote:
                return False
        elif location.casefold() not in place.casefold() and not (remote and location.casefold() in text):
            return False
    if mode and mode != ("remote" if remote else "onsite"):
        return False
    if salary_min:
        # This public feed does not supply structured salary data, so don't imply it meets a salary floor.
        return False
    return bool(title and row.get("company_name") and row.get("url"))


def normalized(row):
    tags = row.get("tags") if isinstance(row.get("tags"), list) else []
    return {
        "title": str(row.get("title") or "")[:160],
        "company": str(row.get("company_name") or "")[:120],
        "location": str(row.get("location") or ("Remote" if row.get("remote") else "Not specified"))[:120],
        "work_mode": "remote" if row.get("remote") else "onsite",
        "job_type": ", ".join(str(item) for item in (row.get("job_types") or [])[:3])[:40] or "Not specified",
        "about": _plain_text(row.get("description"))[:12000],
        "requirements": [str(tag)[:120] for tag in tags[:30]],
        "url": str(row["url"])[:500],
    }
