# Zymm backend (Django)

The server behind the Zymm voice assistant and job-search app. It talks to Qwen3-8B through OpenRouter, listens with Whisper (whisper.cpp),
speaks with Kokoro, saves chats and tasks in a database, creates resumes (PDF and Word), and sends real applications to employers by email.
No login: each browser is identified by an anonymous id (`X-Client-Id`).

## Quick start
```
python -m venv venv
venv\Scripts\activate            (macOS/Linux: source venv/bin/activate)
pip install -r requirements.txt
copy .env.example .env           (macOS/Linux: cp .env.example .env)   then put your OpenRouter key in .env
python manage.py migrate
python manage.py seed_jobs       (sample jobs; add --with-email to give them test application addresses)
python manage.py runserver       -> http://localhost:8000/api/health
```
Frontend: set `VITE_USE_MOCK=false` (it falls back to mock data by itself if this server is down).

## Setup guides (docs/)
| File | What it covers |
|---|---|
| OPENROUTER_SETUP.md | AI key and model (`check_llm`) |
| EMAIL_SETUP.md | Real applications by email (`check_email`), test mode |
| WHISPER_SETUP.md | Speech-to-text server (`check_whisper`) |
| KOKORO_SETUP.md | Voice server (`check_kokoro`) |
| EXPORT_SETUP.md | PDF/Word resume export (needs Chrome or Edge for PDF) |
| API_CONTRACT.md | Every endpoint and WebSocket message |

## Commands
`seed_jobs` · `import_jobs file.csv` (your real jobs, see `sample_jobs.csv`) · `check_llm` · `check_email you@x.com` · `check_whisper` · `check_kokoro` · `python manage.py test`

## What it does
- **Live job search:** searches Arbeitnow's public, no-key feed alongside locally stored listings. Live results include source links; the feed is updated hourly and has limited coverage (primarily Europe and remote roles), so it is not a complete worldwide jobs index. Searches are cached for 15 minutes.
- **Chat brain:** 13 tools (search jobs, job details, analyze job, company lookup, get/create/update resume, cover letter, applications and their status, apply, save/remove job).
  It asks for missing details before searching, and never applies without the user's confirmation.
- **Applications:** confirmed applications are emailed to the job's `apply_email` with the resume attached and an introduction (Reply-To = the applicant).
  Jobs without an email are queued for the browser extension (`/api/extension/queue`). Needs a resume first.
- **Saved chats:** `POST /api/assistant/message` saves each chat; the sync API (`/api/sync/conversations`) stores whole chats and tasks (status running/done/failed).
- **Resumes:** create/edit/list; export `GET /api/resumes/{id}/export?format=pdf|docx&template=classic|modern|compact`.
- **Voice:** WebSocket `/ws/assistant/` (microphone audio in, transcript + text + spoken audio out); HTTP `session`, `message`, `transcribe`, `speak`.

## Tests
`python manage.py test` runs 120 tests. They use fake servers for OpenRouter, Whisper and Kokoro, and Django's in-memory mailbox, so they need no keys and send no email.

## Limits to know about
- Live listings come from Arbeitnow's public feed (up to 600 newest listings fetched per refresh); salary data is not provided, so live listings are excluded when a minimum salary filter is applied. A provider outage is reported in the search response.
- Not yet tried against the real OpenRouter, a real mail server, real Whisper/Kokoro or a real Chrome (all covered by fake-server tests).
- `qwen/qwen3-8b:free` is rate-limited by OpenRouter; use `qwen/qwen3-8b` if it is busy or unavailable.
- Production needs `DJANGO_DEBUG=0`, `DJANGO_SECRET_KEY`, `DJANGO_ALLOWED_HOSTS`, `CORS_ORIGINS` and HTTPS.
