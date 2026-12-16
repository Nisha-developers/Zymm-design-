"""Resume -> .docx with the standard library only (a .docx is a zip of XML). Single column, real Word styles
(Title, Heading 1) so ATS and Word's navigation pane can read the structure. No tables, no images."""
import io
import zipfile
from xml.sax.saxutils import escape

NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"'
HEAD = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
TAB_POS = 10224  # right edge of the text area (Letter, 0.7in side margins)

CONTENT_TYPES = HEAD + ('<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
    '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
    '<Default Extension="xml" ContentType="application/xml"/>'
    '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>'
    '<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>')
ROOT_RELS = HEAD + ('<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>')
DOC_RELS = HEAD + ('<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>')
STYLES = HEAD + (f'<w:styles {NS}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/>'
    '<w:sz w:val="21"/><w:szCs w:val="21"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="0" w:line="264" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>'
    '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>'
    '<w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/>'
    '<w:pPr><w:spacing w:after="40"/></w:pPr><w:rPr><w:b/><w:sz w:val="40"/><w:szCs w:val="40"/></w:rPr></w:style>'
    '<w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/>'
    '<w:pPr><w:keepNext/><w:pBdr><w:bottom w:val="single" w:sz="6" w:space="1" w:color="999999"/></w:pBdr><w:spacing w:before="220" w:after="80"/><w:outlineLvl w:val="0"/></w:pPr>'
    '<w:rPr><w:b/><w:caps/><w:color w:val="333333"/><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr></w:style></w:styles>')


def _run(text="", *, bold=False, tab=False):
    pr = "<w:rPr><w:b/></w:rPr>" if bold else ""
    return f"<w:r>{pr}<w:tab/></w:r>" if tab else f'<w:r>{pr}<w:t xml:space="preserve">{escape(str(text))}</w:t></w:r>'


def _p(*runs, style=None, keep_next=False, tabs=False, after=None, left=None, hanging=None):
    ppr = (f'<w:pStyle w:val="{style}"/>' if style else "") + ("<w:keepNext/>" if keep_next else "")
    ppr += f'<w:tabs><w:tab w:val="right" w:pos="{TAB_POS}"/></w:tabs>' if tabs else ""
    ppr += f'<w:spacing w:after="{after}"/>' if after is not None else ""
    ppr += f'<w:ind w:left="{left}" w:hanging="{hanging}"/>' if left is not None else ""
    return f"<w:p><w:pPr>{ppr}</w:pPr>{''.join(runs)}</w:p>"


def _s(v, n=300):
    return " ".join(str(v or "").split())[:n]


def build_docx(data):
    d = data if isinstance(data, dict) else {}
    lst = lambda k, cap: [x for x in (d.get(k) if isinstance(d.get(k), list) else []) if isinstance(x, dict)][:cap]
    body = [_p(_run(_s(d.get("fullName"), 120) or "Your Name"), style="Title")]
    if _s(d.get("role")):
        body.append(_p(_run(_s(d.get("role"), 120)), after=20))
    contact = " | ".join(_s(d.get(k), 120) for k in ("email", "phone", "location") if _s(d.get(k)))
    if contact:
        body.append(_p(_run(contact), after=60))
    if _s(d.get("summary"), 1500):
        body += [_p(_run("Summary"), style="Heading1"), _p(_run(_s(d.get("summary"), 1500)))]
    if lst("experience", 30):
        body.append(_p(_run("Experience"), style="Heading1"))
        for j in lst("experience", 30):
            head = ", ".join(x for x in (_s(j.get("role")), _s(j.get("company"))) if x)
            body.append(_p(_run(head, bold=True), _run(tab=True), _run(_s(j.get("dates"))), keep_next=True, tabs=True, after=20))
            for line in str(j.get("bullets") or "").splitlines()[:20]:
                if line.strip(" \t•-*"):
                    body.append(_p(_run("•  " + _s(line.strip(" \t•-*"))), left=360, hanging=220, after=20))
    if lst("education", 15):
        body.append(_p(_run("Education"), style="Heading1"))
        for s in lst("education", 15):
            head = ", ".join(x for x in (_s(s.get("degree")), _s(s.get("school"))) if x)
            body.append(_p(_run(head, bold=True), _run(tab=True), _run(_s(s.get("dates"))), tabs=True, after=20))
    skills = [_s(x, 60) for x in (d.get("skills") if isinstance(d.get("skills"), list) else [])[:60] if _s(x)]
    if skills:
        body += [_p(_run("Skills"), style="Heading1"), _p(_run(", ".join(skills)))]
    sect = '<w:sectPr><w:pgSz w:w="12240" w:h="15840"/><w:pgMar w:top="864" w:right="1008" w:bottom="864" w:left="1008" w:header="720" w:footer="720" w:gutter="0"/></w:sectPr>'
    document = HEAD + f"<w:document {NS}><w:body>{''.join(body)}{sect}</w:body></w:document>"
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("[Content_Types].xml", CONTENT_TYPES)
        z.writestr("_rels/.rels", ROOT_RELS)
        z.writestr("word/_rels/document.xml.rels", DOC_RELS)
        z.writestr("word/document.xml", document)
        z.writestr("word/styles.xml", STYLES)
    return buf.getvalue()
