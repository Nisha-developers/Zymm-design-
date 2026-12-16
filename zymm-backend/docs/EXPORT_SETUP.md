# Resume export (PDF and Word)

`GET /api/resumes/{id}/export?format=pdf|docx&template=classic|modern|compact`
Templates (`GET /api/resume-templates`) change the PDF's fonts and colours. Word files use one ATS-safe layout. All of them are a single column of real text with standard section names, because applicant-tracking systems read that best.

## PDF needs a browser on the server (nothing to pip install)
Zymm prints the resume with the Chrome, Edge or Chromium that is already installed, the way PDF slide 15 asks ("headless Chromium").
- Windows: Edge ships with Windows and Chrome is found automatically. Usually nothing to do.
- macOS: Chrome, Chromium or Edge in /Applications is found automatically.
- Linux / servers: install Chromium (for example `apt install chromium`) or Chrome.
- Not found, or in a custom place? Set `CHROME_PATH` to the program file.
- Running as root or inside Docker? Set `CHROME_NO_SANDBOX=1`.
Optional fallback: `pip install weasyprint` (needs Pango on the system) is used only if no browser is available.
Check it: if the browser is missing, the app shows "PDF export needs Google Chrome, Microsoft Edge or Chromium on the server."; Word export keeps working.

## Protection against overload (slide 15)
- Identical exports are cached on disk (`export_cache/`, newest 200 kept), so repeated clicks and auto-saves cost nothing.
- Fresh renders: at most 10 per client per minute (HTTP 429 with Retry-After), and at most 2 browser renders at once (HTTP 503 "busy").
- Settings: `EXPORT_CACHE_DIR`.
