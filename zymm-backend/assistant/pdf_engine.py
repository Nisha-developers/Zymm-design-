"""HTML -> PDF on the server (PDF slide 15: "headless Chromium or optimized PDF rendering engines").
Primary: the Chrome / Edge / Chromium already installed on the machine, driven through its command line (no extra Python packages).
Fallback: WeasyPrint if it happens to be installed."""
import os
import shutil
import subprocess
import tempfile
from pathlib import Path

TIMEOUT = 45
NAMES = ["google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "chrome", "msedge", "microsoft-edge"]
KNOWN_PATHS = [
    r"C:\Program Files\Google\Chrome\Application\chrome.exe", r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe", r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
]


class ExportError(Exception):
    """Something the user should see (message is safe to show)."""


class ExportUnavailable(ExportError):
    """No PDF engine on this server."""


def find_chrome():
    explicit = os.environ.get("CHROME_PATH", "").strip()
    if explicit:  # an explicit setting must be right; we don't silently guess around it
        return explicit if Path(explicit).exists() else None
    for name in NAMES:
        found = shutil.which(name)
        if found:
            return found
    return next((p for p in KNOWN_PATHS if Path(p).exists()), None)


def _chrome_pdf(chrome, html):
    with tempfile.TemporaryDirectory(prefix="zymm-pdf-") as tmp:
        tmp = Path(tmp)
        src, out = tmp / "resume.html", tmp / "resume.pdf"
        src.write_text(html, encoding="utf-8")
        # Both header-removal flag names: Chrome ignores switches it doesn't know, and the name changed between versions.
        args = [chrome, "--headless", "--disable-gpu", "--no-pdf-header-footer", "--print-to-pdf-no-header",
                f"--user-data-dir={tmp / 'profile'}", f"--print-to-pdf={out}"]
        if os.environ.get("CHROME_NO_SANDBOX") == "1":  # needed when running as root / inside Docker
            args.append("--no-sandbox")
        args.append(src.as_uri())
        try:
            subprocess.run(args, capture_output=True, timeout=TIMEOUT, check=False)
        except subprocess.TimeoutExpired as e:
            raise ExportError("PDF rendering took too long. Please try again.") from e
        except OSError as e:
            raise ExportUnavailable("The browser used for PDF export could not be started.") from e
        if not out.exists() or out.stat().st_size < 100:
            raise ExportError("The browser did not produce a PDF.")
        return out.read_bytes()


def _weasy_pdf(html):
    try:
        import weasyprint
        return weasyprint.HTML(string=html).write_pdf()
    except Exception:  # not installed, or its system libraries are missing
        return None


def html_to_pdf(html):
    chrome, problem = find_chrome(), None
    if chrome:
        try:
            return _chrome_pdf(chrome, html)
        except ExportError as e:
            problem = e
    pdf = _weasy_pdf(html)
    if pdf:
        return pdf
    if problem:
        raise problem
    raise ExportUnavailable("PDF export needs Google Chrome, Microsoft Edge or Chromium on the server. "
                            "Install one, or set CHROME_PATH to its program file.")
