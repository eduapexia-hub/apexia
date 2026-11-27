#!/usr/bin/env python3
"""Read-only B2 scan of preserved B0 workbooks and ZIP evidence."""
from __future__ import annotations
import argparse, hashlib, io, re
from pathlib import Path
from zipfile import ZipFile, BadZipFile
from xml.etree import ElementTree as ET

BASE = Path("docs/project-control/evidence/research-recovery-20261124")
TEXT_EXT = {".md", ".csv", ".json", ".txt", ".html", ".htm", ".xml", ".py", ".yml", ".yaml", ".sql"}
PATTERNS = [
    re.compile(r"13\s*(?:family|famil(?:y|ies))", re.I),
    re.compile(r"2\s*(?:listing|route|routes)", re.I),
    re.compile(r"CF-M5-07", re.I),
    re.compile(r"(?:family|listing)\s+disput", re.I),
    re.compile(r"disput(?:e|ed|es|ing)", re.I),
]
MAX_TEXT = 2_000_000
MAX_HITS = 160

def sha256(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()

def local(tag: str) -> str:
    return tag.rsplit("}", 1)[-1]

def xlsx_summary(data: bytes, label: str):
    out = []
    try:
        with ZipFile(io.BytesIO(data)) as z:
            names = set(z.namelist())
            wb = ET.fromstring(z.read("xl/workbook.xml"))
            relroot = ET.fromstring(z.read("xl/_rels/workbook.xml.rels"))
            rels = {r.attrib["Id"]: r.attrib["Target"] for r in relroot if "Id" in r.attrib}
            shared = []
            if "xl/sharedStrings.xml" in names:
                root = ET.fromstring(z.read("xl/sharedStrings.xml"))
                for si in root:
                    shared.append("".join((t.text or "") for t in si.iter() if local(t.tag) == "t"))
            for sh in (x for x in wb.iter() if local(x.tag) == "sheet"):
                rid = sh.attrib.get("{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id", "")
                target = rels.get(rid)
                if not target:
                    continue
                target = target.lstrip("/")
                member = target if target.startswith("xl/") else "xl/" + target
                if member not in names:
                    continue
                root = ET.fromstring(z.read(member))
                rows = []
                for row in (x for x in root.iter() if local(x.tag) == "row"):
                    vals = []
                    for cell in (x for x in row if local(x.tag) == "c"):
                        typ = cell.attrib.get("t")
                        v = next((x.text or "" for x in cell if local(x.tag) == "v"), "")
                        if typ == "s":
                            try: v = shared[int(v)]
                            except (ValueError, IndexError): pass
                        elif typ == "inlineStr":
                            v = "".join((x.text or "") for x in cell.iter() if local(x.tag) == "t")
                        vals.append(v)
                    rows.append(vals)
                out.append((sh.attrib.get("name", member), len(rows), rows))
    except Exception as exc:
        return [f"ERROR parsing {label}: {type(exc).__name__}: {exc}"]
    return out

def scan_zip_bytes(data: bytes, label: str, depth: int, hits: list, archives: list, sheets: list, members: list):
    if depth > 3:
        return
    try:
        with ZipFile(io.BytesIO(data)) as z:
            infos = z.infolist()
            archives.append((label, len(infos), len(data), sha256(data)))
            for info in infos:
                name = info.filename
                lower = name.lower()
                if re.search(r'(family_reconciliation|adjudication_register|host_profiles|db_watch_config|crosswalk_v2|cf-m5-07|wave_state)', lower):
                    members.append((label, name, info.file_size))
                if info.is_dir():
                    continue
                if lower.endswith(".zip") and info.file_size <= 20_000_000 and depth < 3:
                    scan_zip_bytes(z.read(info), f"{label}!/{name}", depth + 1, hits, archives, sheets, members)
                    continue
                if lower.endswith(".xlsx") and info.file_size <= 10_000_000:
                    for sh in xlsx_summary(z.read(info), f"{label}!/{name}"):
                        if isinstance(sh, str):
                            sheets.append(sh)
                        else:
                            sheets.append((f"{label}!/{name}", sh[0], sh[1]))
                            for ri, row in enumerate(sh[2], 1):
                                line = " | ".join(row)
                                if any(p.search(line) for p in PATTERNS) and len(hits) < MAX_HITS:
                                    hits.append((f"{label}!/{name}::{sh[0]} row {ri}", line[:420]))
                    continue
                if Path(name).suffix.lower() in TEXT_EXT and info.file_size <= MAX_TEXT:
                    raw = z.read(info)
                    text = raw.decode("utf-8-sig", "replace")
                    for li, line in enumerate(text.splitlines(), 1):
                        if any(p.search(line) for p in PATTERNS) and len(hits) < MAX_HITS:
                            hits.append((f"{label}!/{name}:{li}", line.strip()[:420]))
    except BadZipFile as exc:
        archives.append((label, -1, len(data), sha256(data), f"BAD ZIP: {exc}"))
    except Exception as exc:
        archives.append((label, -1, len(data), sha256(data), f"ERROR: {type(exc).__name__}: {exc}"))

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--output", default="docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/B2_SESSION31_B0_BINARY_RECOVERY_SCAN.md")
    args = ap.parse_args()
    workbooks = sorted(BASE.rglob("*.xlsx"))
    zipfiles = sorted(BASE.rglob("*.zip"))
    workbook_results, all_hits, archives, members = [], [], [], []
    for path in workbooks:
        data = path.read_bytes()
        shs = xlsx_summary(data, str(path))
        workbook_results.append((path, len(data), sha256(data), shs))
        for sh in shs:
            if isinstance(sh, str):
                continue
            name, count, rows = sh
            for ri, row in enumerate(rows, 1):
                line = " | ".join(row)
                if any(p.search(line) for p in PATTERNS) and len(all_hits) < MAX_HITS:
                    all_hits.append((f"{path}::{name} row {ri}", line[:420]))
    for path in zipfiles:
        scan_zip_bytes(path.read_bytes(), str(path), 0, all_hits, archives, [], members)
    lines = [
        "# B2 Session 31 — B0 binary recovery scan", "",
        "- Date: 2026-11-28 (Asia/Kolkata)",
        "- Branch: senior/m5-b2-identity-reconciliation-2026-11-27",
        "- Method: read-only Python standard-library ZIP/XML scan; source archives are not modified.",
        "- Search terms: original 13-family / 2-listing dispute references, CF-M5-07, family/listing dispute wording.", "",
        "## Excel workbooks", ""
    ]
    for path, size, digest, shs in workbook_results:
        lines += [f"### {path}", f"- Bytes: {size}; SHA-256: {digest}"]
        if shs and isinstance(shs[0], str):
            lines.append(f"- Parser note: {shs[0]}")
        else:
            lines.append(f"- Worksheets: {len(shs)}")
            for name, count, rows in shs:
                lines.append(f"  - {name} — {count} rows including header")
        lines.append("")
    lines += ["## ZIP archives", ""]
    for item in archives:
        label, count, size, digest, *err = item
        suffix = f"; {err[0]}" if err else ""
        lines.append(f"- {label} — entries: {count}; bytes: {size}; SHA-256: {digest}{suffix}")
    lines += ["", "## Archive members matching original CF-M5-07 artifact names", ""]
    if members:
        for archive, member, size in members:
            lines.append(f"- {archive}!/{member} — {size} bytes")
    else:
        lines.append("- No archive members matched the historical reconciliation/adjudication artifact names.")
    lines += ["", "## Matching source lines / workbook rows", ""]
    if all_hits:
        for where, line in all_hits:
            lines.append(f"- {where}: {line}")
    else:
        lines.append("- No matching lines were found in the scanned workbook/archive text.")
    lines += [
        "", "## Senior interpretation and limits", "",
        "- A matching phrase is a search lead, not proof that an original dispute row was recovered. Original row ID, old/new values, source pointer and original decision must be present together before a dispute can be marked recovered.",
        "- Later session reports and reconstructed registers are not treated as the original 13+2 source.",
        "- This scan does not authorize a replacement mapping, canonical edits, family promotion, route promotion or owner-decision substitution.",
        "- If no original row-level 13+2 source is present in the scan output, retain R-001/R-002 as blocked and request the missing original source/archive from the owner.",
        "- No external website was fetched; no route or robots-compliance claim is made by this scan.", "",
        "Disposition: historical 13-family + 2-listing row-level source remains unaccepted unless the scan yields original, independently attributable rows. B2 remains IN_PROGRESS / NOT ACCEPTED; B3 not started; M6 closed.", ""
    ]
    out = Path(args.output)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text("\n".join(lines), encoding="utf-8")
    print(f"workbooks={len(workbooks)} zipfiles={len(zipfiles)} nested_archives={len(archives)} hits={len(all_hits)} output={out}")
    print(f"output_sha256={sha256(out.read_bytes())}")

if __name__ == "__main__":
    main()
