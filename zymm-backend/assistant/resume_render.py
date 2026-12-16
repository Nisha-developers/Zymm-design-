"""Resume -> ATS-friendly HTML (PDF slide 15). One column, real text, standard section names, common fonts, no tables or images,
so applicant-tracking systems can read it. Templates only change typography and colour, never the structure."""
import html

TEMPLATES = {
    "classic": {"name": "Classic", "font": '"Times New Roman", Times, serif', "size": "11", "accent": "#111111", "margin": "0.65in", "head": "border"},
    "modern": {"name": "Modern", "font": "Arial, Helvetica, sans-serif", "size": "10.5", "accent": "#0b6b3a", "margin": "0.6in", "head": "color"},
    "compact": {"name": "Compact", "font": "Arial, Helvetica, sans-serif", "size": "9.5", "accent": "#222222", "margin": "0.5in", "head": "border"},
}

CSS = """
@page { size: Letter; margin: %MARGIN%; }
html, body { margin: 0; padding: 0; }
body { font-family: %FONT%; font-size: %SIZE%pt; line-height: 1.4; color: #111; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
h1 { font-size: 2.1em; margin: 0 0 2px; color: %ACCENT%; }
.role { margin: 0 0 4px; font-size: 1.1em; }
.contact { margin: 0 0 8px; color: #333; }
h2 { font-size: 1em; text-transform: uppercase; letter-spacing: .08em; margin: 14px 0 6px; color: %ACCENT%; %HEADING% page-break-after: avoid; }
.job { margin: 0 0 8px; page-break-inside: avoid; }
.row { display: flex; justify-content: space-between; margin: 0; font-weight: bold; }
.dates { font-weight: normal; white-space: nowrap; }
ul { margin: 3px 0 0 18px; padding: 0; }
li { margin: 0 0 2px; }
p { margin: 0 0 4px; }
"""


def _e(value, limit=200):
    return html.escape(str(value or "").strip()[:limit], quote=True)


def _items(value, cap):
    return [x for x in (value if isinstance(value, list) else []) if isinstance(x, dict)][:cap]


def _bullets(text):
    return [line.strip(" \t•-*") for line in str(text or "").splitlines() if line.strip()][:20]


def render_html(title, data, template="classic"):
    t = TEMPLATES.get(template, TEMPLATES["classic"])
    d = data if isinstance(data, dict) else {}
    css = (CSS.replace("%FONT%", t["font"]).replace("%SIZE%", t["size"]).replace("%ACCENT%", t["accent"]).replace("%MARGIN%", t["margin"])
           .replace("%HEADING%", "border-bottom: 1px solid #999; padding-bottom: 2px;" if t["head"] == "border" else ""))
    contact = " | ".join(_e(d.get(k)) for k in ("email", "phone", "location") if str(d.get(k) or "").strip())
    out = [f'<!doctype html><html lang="en"><head><meta charset="utf-8"><title>{_e(title, 120) or "Resume"}</title><style>{css}</style></head><body><main>',
           f"<h1>{_e(d.get('fullName')) or 'Your Name'}</h1>"]
    if str(d.get("role") or "").strip():
        out.append(f'<p class="role">{_e(d.get("role"))}</p>')
    if contact:
        out.append(f'<p class="contact">{contact}</p>')
    if str(d.get("summary") or "").strip():
        out.append(f"<h2>Summary</h2><p>{_e(d.get('summary'), 1500)}</p>")
    jobs = _items(d.get("experience"), 30)
    if jobs:
        out.append("<h2>Experience</h2>")
        for j in jobs:
            head = ", ".join(x for x in (_e(j.get("role")), _e(j.get("company"))) if x)
            lis = "".join(f"<li>{_e(b, 300)}</li>" for b in _bullets(j.get("bullets")))
            out.append(f'<div class="job"><p class="row"><span>{head}</span><span class="dates">{_e(j.get("dates"))}</span></p>{f"<ul>{lis}</ul>" if lis else ""}</div>')
    schools = _items(d.get("education"), 15)
    if schools:
        out.append("<h2>Education</h2>")
        for s in schools:
            head = ", ".join(x for x in (_e(s.get("degree")), _e(s.get("school"))) if x)
            out.append(f'<p class="row"><span>{head}</span><span class="dates">{_e(s.get("dates"))}</span></p>')
    skills = [_e(s, 60) for s in (d.get("skills") if isinstance(d.get("skills"), list) else [])[:60] if str(s).strip()]
    if skills:
        out.append(f"<h2>Skills</h2><p>{', '.join(skills)}</p>")
    out.append("</main></body></html>")
    return "".join(out)
