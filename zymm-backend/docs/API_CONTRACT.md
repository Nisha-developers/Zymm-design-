
## B6 + B7 additions (PDF slides 22, 29-31, 7-8)
HTTP endpoints (header X-Client-Id required): the plain-HTTP versions of the WebSocket flow.
- `POST /api/assistant/session` -> 201 `{sessionId, state:"idle", status:null}`
- `POST /api/assistant/message` `{sessionId?, text}` -> `{sessionId, state, text, audioUrl:null, status:null, results:[{kind,data}]}` (503 `{state:"error"}` if the model is down)
- `POST /api/assistant/transcribe` body = 16 kHz mono 16-bit WAV, or raw PCM16 -> `{text}`
- `POST /api/assistant/speak` `{text}` -> streamed raw PCM (`audio/pcm`, headers X-Sample-Rate 24000, X-Channels 1, X-Sample-Format s16le)

Tools Qwen3 can call (names from PDF slide 29, plus get_job from slide 31): search_jobs, get_job, analyze_job, search_company, get_resume,
update_resume (saves a COPY unless overwrite), create_cover_letter (two steps: facts, then text), get_applications (status "pending" = queued, submitted or in review),
get_application_status, apply_to_job (only proposes), save_job, remove_job.

Applying: `apply_to_job` -> `tool.result kind:"confirm_apply" {jobs}` -> user taps Confirm -> client sends `{type:"apply.confirm", jobIds}` ->
applications are created with status "Queued" (statuses: Queued, Submitted, Failed, In review, Interview, Rejected).

Browser extension hand-off (PROPOSED contract, to be matched with the extension that already exists):
- `GET /api/extension/queue` -> `[{id, job:{id,title,company,location,applyUrl}, resume:{...}|null, coverLetter}]`
- `POST /api/extension/applications/{id}/result` `{status:"submitted"|"failed", message?}` -> the updated application (409 if not queued)

- `GET /api/conversations/{id}` -> `{id, title, messages:[{role, text, results:[{kind, data}]}]}` (the saved chat shown from My Activity)

## B9: resume export
- `GET /api/resumes/{id}/export?format=pdf|docx&template=classic|modern|compact` -> the file (`Content-Disposition: attachment`). Errors: 400 bad format/template, 404, 429 (+Retry-After), 503 no PDF engine or busy, 502 render failed. All errors are `{error: "..."}`.
- `GET /api/resume-templates` -> `[{id, name}]`

## Live job search
- `GET /api/jobs/search` and the assistant `search_jobs` tool search local listings plus Arbeitnow's public job feed.
- Search results identify `source`; live items also include `sourceUrl` and `applyUrl` pointing to the Arbeitnow listing. `stats.sources` reports provider availability.
- The public feed is cached for 15 minutes, includes up to 600 newest listings per refresh, and is weighted toward Europe and remote roles; it does not represent every job worldwide. It has no structured salary field, so live listings are omitted when `salary_min` is requested.

## Current behaviour (OpenRouter + email + saved chats)
- AI: Qwen3-8B through OpenRouter (`OPENROUTER_API_KEY`, `OPENROUTER_MODEL`). 13 tools: search_jobs, get_job, analyze_job, search_company, get_resume,
  create_resume, update_resume, create_cover_letter, get_applications, get_application_status, apply_to_job, save_job, remove_job.
- `POST /api/assistant/message` `{text, sessionId?}` keeps the chat in the database. Send `history:[{role:"user"|"assistant"|"bot", text}]` instead
  to run statelessly (nothing saved; the WebSocket accepts the same `history` on `text.message` / `audio.start`).
- `POST /api/applications` `{jobId, resumeId?, coverLetter?}` needs a resume (400 otherwise). Jobs with `apply_email` are emailed with the resume and
  an introduction (status Submitted, or Failed with a `note`); others stay Queued for the extension. A cover letter saved for the job is used automatically.
- Chat sync (the frontend mirrors its chats and tasks here): `GET /api/sync/conversations`, `PUT /api/sync/conversations/{id}` (full chat,
  messages replaced), `DELETE /api/sync/conversations/{id}`. Chat fields: title, kind (chat|task), status (running|done|failed), variant (home|topic|orb),
  suggestion, agent, messages[{id, role user|bot, text, cards?, resumes?, agent?, edited?}].
