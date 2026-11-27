#!/usr/bin/env python3
"""Read-only deep scan of preserved B0 binary archives for historical 13+2 dispute evidence."""
from __future__ import annotations
import hashlib, io, re
from pathlib import Path
from zipfile import ZipFile, BadZipFile
from xml.etree import ElementTree as ET

BASE = Path("docs/project-control/evidence/research-recovery-20261124")
OUT = Path("docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/B2_SESSION40_HISTORICAL_DEEP_SCAN.md")
EXTRA_ARCHIVES = [Path("docs/project-control/evidence/research-recovery-20261124.zip")]
TEXT_EXT = {".md", ".csv", ".json", ".txt", ".html", ".htm", ".xml", ".py", ".yml", ".yaml", ".sql"}
PATH_RE = re.compile(r"(family|listing|reconcil|adjudicat|watch|m5|handoff|revision|decision|wave_state)", re.I)
LINE_RE = re.compile(
    r"(revisionNote|AGENT_DECISION|family_reconciliation|adjudication_register|db_watch_config|host_profiles|"
    r"13\s*famil(?:y|ies)|2\s*(?:listing|route)|"
    r"(?:family|parser).{0,50}(?:disput|decision|expected|actual|old|new)|"
    r"(?:disput|decision).{0,50}(?:family|parser|listing|route)|"
    r"(?:P4|DB).{0,40}(?:listing|route|url)|(?:listing|route|url).{0,40}(?:P4|DB))", re.I
)
MAX_HITS = 800
MAX_FILE_BYTES = 5_000_000

def local(tag):
    return tag.rsplit("}", 1)[-1]

def xlsx_rows(data):
    with ZipFile(io.BytesIO(data)) as z:
        names=set(z.namelist())
        wb=ET.fromstring(z.read("xl/workbook.xml"))
        relroot=ET.fromstring(z.read("xl/_rels/workbook.xml.rels"))
        rels={r.attrib["Id"]:r.attrib["Target"] for r in relroot if "Id" in r.attrib}
        shared=[]
        if "xl/sharedStrings.xml" in names:
            root=ET.fromstring(z.read("xl/sharedStrings.xml"))
            shared=["".join((t.text or "") for t in si.iter() if local(t.tag)=="t") for si in root]
        for sh in (x for x in wb.iter() if local(x.tag)=="sheet"):
            rid=sh.attrib.get("{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id","")
            target=rels.get(rid)
            if not target: continue
            member=target.lstrip("/")
            if not member.startswith("xl/"): member="xl/"+member
            if member not in names: continue
            root=ET.fromstring(z.read(member))
            for ri,row in enumerate((x for x in root.iter() if local(x.tag)=="row"),1):
                vals=[]
                for cell in (x for x in row if local(x.tag)=="c"):
                    typ=cell.attrib.get("t")
                    v=next((x.text or "" for x in cell if local(x.tag)=="v"),"")
                    if typ=="s":
                        try: v=shared[int(v)]
                        except (ValueError,IndexError): pass
                    elif typ=="inlineStr":
                        v="".join((x.text or "") for x in cell.iter() if local(x.tag)=="t")
                    vals.append(v)
                yield sh.attrib.get("name",member),ri," | ".join(vals)

def main():
    hits=[]; contexts=[]; members=[]; archives=[]; errors=[]
    def scan(data,label,depth=0):
        if depth>4: return
        try:
            with ZipFile(io.BytesIO(data)) as z:
                infos=z.infolist()
                archives.append((label,len(infos),len(data),hashlib.sha256(data).hexdigest()))
                for info in infos:
                    name=info.filename
                    if info.is_dir(): continue
                    full=f"{label}!/{name}"
                    if PATH_RE.search(name):
                        members.append((full,info.file_size))
                    if info.file_size>MAX_FILE_BYTES: continue
                    raw=z.read(info)
                    if name.lower().endswith(".zip"):
                        scan(raw,full,depth+1)
                    elif name.lower().endswith(".xlsx"):
                        try:
                            for sheet,row,line in xlsx_rows(raw):
                                if LINE_RE.search(line) and len(hits)<MAX_HITS:
                                    hits.append((f"{full}::{sheet} row {row}",line[:900]))
                        except Exception as exc: errors.append(f"{full}: XLSX parse {type(exc).__name__}: {exc}")
                    elif Path(name).suffix.lower() in TEXT_EXT:
                        text=raw.decode("utf-8-sig","replace")
                        text_lines=text.splitlines()
                        for li,line in enumerate(text_lines,1):
                            if LINE_RE.search(line) and len(hits)<MAX_HITS:
                                hits.append((f"{full}:{li}",line.strip()[:900]))
                                if re.search(r"(HANDOFF|WAVE_STATE|RECOVERY)", name, re.I) and re.search(r"(revisionNote|AGENT_DECISION|family_reconciliation|adjudication_register|db_watch_config|host_profiles|13\\s*famil|2\\s*(?:listing|route))", line, re.I):
                                    lo=max(1,li-8); hi=min(len(text_lines),li+8)
                                    contexts.append((f"{full}:{lo}-{hi}", "\n".join(f"{n}: {text_lines[n-1].strip()[:900]}" for n in range(lo,hi+1))))
        except BadZipFile as exc: errors.append(f"{label}: BAD ZIP: {exc}")
        except Exception as exc: errors.append(f"{label}: {type(exc).__name__}: {exc}")
    archive_paths = sorted(BASE.rglob("*.zip")) + [p for p in EXTRA_ARCHIVES if p.exists()]
    for p in archive_paths:
        scan(p.read_bytes(),str(p))
    lines=[
        "# B2 Session 40 — Expanded repository-wide historical 13+2 archive search","",
        "- Method: read-only recursive ZIP scan (depth limit 4), UTF-8 text/JSON/Markdown/XML/CSV/YAML/SQL/Python and XLSX worksheet extraction.",
        "- Search includes original artifact names, revisionNote, AGENT_DECISION, family/parser decision language and P4-vs-DB listing/route references.",
        "- No source archive is modified; all original bytes are hashed in the archive inventory.","",
        "## Archive inventory","",
        "- Repository-wide tree audit found four ZIP files. The three archives under the scan BASE were included in Sessions 31/33; the sibling archive `docs/project-control/evidence/research-recovery-20261124.zip` was outside BASE and is added in Session 40.",""
    ]
    for label,count,size,digest in archives:
        lines.append(f"- {label} — {count} entries; {size} bytes; SHA-256 {digest}")
    lines += ["","## Candidate artifact/member paths",""]
    lines += [f"- {p} — {n} bytes" for p,n in members] if members else ["- No matching member paths."]
    lines += ["","## Matching row/line evidence",""]
    lines += [f"- {where}: {line}" for where,line in hits] if hits else ["- No matching lines."]
    lines += ["","## Critical context windows",""]
    if contexts:
        for where,block in contexts:
            lines += [f"### {where}","",block,""]
    else:
        lines += ["- No context windows matched."]
    lines += ["","## Scan errors",""]
    lines += [f"- {e}" for e in errors] if errors else ["- None."]
    lines += [
        "","## Adjudication boundary","",
        "- A candidate line or filename is not an original dispute record. Recovery requires the original row identity, dispute definition, both compared values, source pointer and recorded decision to be attributable to the same row.",
        "- Aggregate WAVE_STATE counts and later reconstructed B2 registers remain separate from the original 13-family and 2-listing populations.",
        "- Do not infer IDs, map the 13 family disputes to the separate 19 taxonomy differences, or map the 2 listing disputes to the separate 44 route deltas.",
        "- This scan is discovery only; it authorizes no canonical, assignment, route, reader, database or production change.","",
        f"Scan totals: {len(archives)} archive layers; {len(members)} path leads; {len(hits)} matching lines (cap {MAX_HITS}); {len(errors)} errors.",""
    ]
    OUT.parent.mkdir(parents=True,exist_ok=True)
    OUT.write_text("\n".join(lines),encoding="utf-8")
    print(f"archives={len(archives)} path_leads={len(members)} hits={len(hits)} contexts={len(contexts)} errors={len(errors)}")
    print(f"output_sha256={hashlib.sha256(OUT.read_bytes()).hexdigest()}")

if __name__=="__main__": main()
