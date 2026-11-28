#!/usr/bin/env python3
"""B2-D read-only audit of 54 non-corpus reviews and standalone B0 workbooks."""
from __future__ import annotations
import csv
import hashlib
import posixpath
import re
import sys
from pathlib import Path
from zipfile import BadZipFile, ZipFile
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
EVIDENCE = ROOT / "docs/project-control/evidence/B2-IDENTITY-RECONCILIATION"
RECOVERY = ROOT / "docs/project-control/evidence/research-recovery-20261124/01_B0_historical_recovery"
REPORT = EVIDENCE / "B2D_SOURCE_REVIEW_AND_WORKBOOK_RECOVERY_AUDIT.md"
SESSION_FILES = {
    31: "B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION31.csv",
    32: "B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION32.csv",
    33: "B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION33.csv",
    34: "B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION34.csv",
    35: "B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION35.csv",
    36: "B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION36.csv",
    37: "B2_ROW_LEVEL_NONCORPUS_IDENTITY_ADJUDICATION_SESSION37.csv",
}
EXPECTED_SESSION_COUNTS = {31: 14, 32: 6, 33: 6, 34: 6, 35: 6, 36: 6, 37: 10}
EXPECTED_WORKBOOKS = {
    "B0_214_Parser_Recovery_Evidence.xlsx",
    "B0_54_NonCorpus_Senior_Review.xlsx",
    "Prior_Apexia_B0_Recovery_and_Website_Evidence_Bible.xlsx",
    "Prior_FullWebsiteJobEngine_B0_reconciliation.xlsx",
}
CANDIDATE_RE = re.compile(
    r"(family_reconciliation|adjudication_register|db_watch_config|host_profiles|"
    r"revisionNote|AGENT_DECISION|13\s*famil(?:y|ies)|2\s*(?:listing|route)|"
    r"original\s+(?:family|listing)\s+disput|historical\s+dispute|"
    r"13\s+family\s+disputes|2\s+listing\s+disputes)",
    re.IGNORECASE,
)
PRIORITY_SHEET_RE = re.compile(
    r"(recovery ledger|recovery disposition|recovered bundle contents|population comparison|"
    r"historical vs m5 parser|counts and distributions|start here|read me|summary)",
    re.IGNORECASE,
)
MAX_CANDIDATES_PER_WORKBOOK = 300


def read_csv(path: Path) -> list[dict[str, str]]:
    with path.open("r", encoding="utf-8-sig", newline="") as handle:
        return list(csv.DictReader(handle))


def local_name(tag: str) -> str:
    return tag.rsplit("}", 1)[-1]


def read_xlsx_rows(path: Path) -> tuple[list[dict[str, object]], list[dict[str, str]]]:
    """Read worksheet cell values using only the Python standard library."""
    inventory: list[dict[str, object]] = []
    candidates: list[dict[str, str]] = []
    try:
        with ZipFile(path) as archive:
            names = set(archive.namelist())
            workbook = ET.fromstring(archive.read("xl/workbook.xml"))
            rel_root = ET.fromstring(archive.read("xl/_rels/workbook.xml.rels"))
            rels = {
                item.attrib["Id"]: item.attrib["Target"]
                for item in rel_root
                if "Id" in item.attrib and "Target" in item.attrib
            }
            shared: list[str] = []
            if "xl/sharedStrings.xml" in names:
                shared_root = ET.fromstring(archive.read("xl/sharedStrings.xml"))
                shared = [
                    "".join((node.text or "") for node in item.iter() if local_name(node.tag) == "t")
                    for item in shared_root
                ]
            for sheet in (node for node in workbook.iter() if local_name(node.tag) == "sheet"):
                rel_id = sheet.attrib.get(
                    "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id", ""
                )
                target = rels.get(rel_id)
                if not target:
                    continue
                member = target.lstrip("/")
                if not member.startswith("xl/"):
                    member = posixpath.normpath(posixpath.join("xl", member))
                if member not in names:
                    continue
                sheet_root = ET.fromstring(archive.read(member))
                rows = [node for node in sheet_root.iter() if local_name(node.tag) == "row"]
                sheet_name = sheet.attrib.get("name", member)
                inventory.append({"sheet": sheet_name, "rows": len(rows)})
                for row in rows:
                    values: list[str] = []
                    for cell in (node for node in row if local_name(node.tag) == "c"):
                        cell_type = cell.attrib.get("t")
                        value_node = next((node for node in cell if local_name(node.tag) == "v"), None)
                        value = (value_node.text or "") if value_node is not None else ""
                        if cell_type == "s":
                            try:
                                value = shared[int(value)]
                            except (ValueError, IndexError):
                                pass
                        elif cell_type == "inlineStr":
                            value = "".join(
                                (node.text or "") for node in cell.iter() if local_name(node.tag) == "t"
                            )
                        values.append(value)
                    joined = " | ".join(values)
                    priority = bool(PRIORITY_SHEET_RE.search(sheet_name))
                    if (CANDIDATE_RE.search(joined) or (priority and re.search(r"(family|listing|disput|13|2|recovery|not found|not recovered)", joined, re.IGNORECASE))) and len(candidates) < MAX_CANDIDATES_PER_WORKBOOK:
                        candidates.append({
                            "sheet": sheet_name,
                            "row": row.attrib.get("r", ""),
                            "priority": priority,
                            "text": joined[:700],
                        })
    except (BadZipFile, KeyError, ET.ParseError) as exc:
        raise ValueError(f"Could not inspect XLSX {path}: {type(exc).__name__}: {exc}") from exc
    return inventory, candidates


def audit_source_reviews(root: Path = ROOT) -> dict[str, object]:
    evidence = root / "docs/project-control/evidence/B2-IDENTITY-RECONCILIATION"
    coverage = read_csv(evidence / "B2_NONCORPUS_54_SOURCE_REVIEW_COVERAGE_SESSION48.csv")
    canonical = read_csv(evidence / "B2_CANONICAL_268_STRUCTURAL_AUDIT.csv")
    reconciliation = read_csv(evidence / "B2_NONCORPUS_54_RECONCILIATION.csv")
    residual_rows = {
        row["id"]: row
        for row in read_csv(evidence / "B2_RESIDUAL_UNCERTAINTY_AND_PROPOSED_EXCEPTION_REGISTER.csv")
    }
    key_map_rows = read_csv(evidence / "B2_SESSION35_NONCORPUS_IDENTITY_KEY_RECONCILIATION.csv")
    canonical_noncorpus = {row["slug"] for row in canonical if row["canonical_origin"] != "corpus"}
    coverage_slugs = [row["canonical_slug"] for row in coverage]
    reconciliation_slugs = [row["slug"] for row in reconciliation]
    source_rows: dict[str, dict[str, str]] = {}
    source_counts: dict[int, int] = {}
    for session, filename in SESSION_FILES.items():
        rows = read_csv(evidence / filename)
        source_counts[session] = len(rows)
        for row in rows:
            slug = row.get("slug", "")
            if not slug or slug in source_rows:
                raise ValueError(f"Missing or duplicate source-review slug in {filename}: {slug!r}")
            source_rows[slug] = row

    if len(coverage) != 54 or len(set(coverage_slugs)) != 54:
        raise ValueError(f"Expected 54 unique coverage rows; got {len(coverage)} / {len(set(coverage_slugs))}")
    if len(canonical_noncorpus) != 54 or set(coverage_slugs) != canonical_noncorpus:
        raise ValueError("Coverage rows do not exactly reconcile to the 54 non-corpus canonical rows")
    if len(reconciliation) != 54 or len(set(reconciliation_slugs)) != 54 or set(reconciliation_slugs) != canonical_noncorpus:
        raise ValueError("The B0 reconciliation does not exactly match the canonical non-corpus population")
    if len(source_rows) != 54 or source_counts != EXPECTED_SESSION_COUNTS:
        raise ValueError(f"Unexpected source-review rows/session distribution: {len(source_rows)} / {source_counts}")

    exact = [row for row in coverage if row["key_match"] == "EXACT"]
    mapped = [row for row in coverage if row["key_match"] != "EXACT"]
    if len(exact) != 53 or len(mapped) != 1:
        raise ValueError(f"Expected 53 exact keys plus one explicit mapping; got {len(exact)} + {len(mapped)}")
    key_map = key_map_rows[0] if len(key_map_rows) == 1 else {}
    special = mapped[0]
    if (
        special["canonical_slug"] != key_map.get("canonical_slug")
        or special["source_review_slug"] != key_map.get("session_slug")
        or special["key_match"] != "SESSION35_EXACT_NAME_CATEGORY_KEY_MAP"
        or key_map.get("canonical_or_assignment_change") != "NONE"
    ):
        raise ValueError("The Kalyani source-review key mapping does not match its explicit Session35 record")

    variants: list[dict[str, str]] = []
    for row in coverage:
        session = int(row["source_review_session"])
        expected_file = SESSION_FILES.get(session)
        if not expected_file or Path(row["source_review_file"]).name != expected_file:
            raise ValueError(f"Wrong source-review file pointer for {row['canonical_slug']}")
        if not (root / row["source_review_file"]).is_file():
            raise ValueError(f"Missing source-review file: {row['source_review_file']}")
        source_slug = row["source_review_slug"]
        if source_slug not in source_rows:
            raise ValueError(f"Coverage source-review slug not found: {source_slug}")
        source_row = source_rows[source_slug]
        if row["canonical_or_assignment_change"] != "NONE":
            raise ValueError(f"Unexpected canonical/assignment change for {row['canonical_slug']}")
        if not row["evidence_sources"].strip():
            raise ValueError(f"Missing evidence-source references for {row['canonical_slug']}")
        if row["canonical_name"] != source_row.get("name", "") or row["canonical_category"] != source_row.get("category", ""):
            variants.append({
                "canonical_slug": row["canonical_slug"],
                "canonical_name": row["canonical_name"],
                "source_review_name": source_row.get("name", ""),
                "canonical_category": row["canonical_category"],
                "source_review_category": source_row.get("category", ""),
                "source_review_slug": source_slug,
            })

    if {row["source_review_slug"] for row in coverage} != set(source_rows):
        raise ValueError("The coverage rows do not map one-to-one to source-review rows")

    required_statuses = {
        "R-001": "BLOCKED",
        "R-002": "BLOCKED",
        "R-003": "NOT_ADJUDICATED",
        "R-005": "SOURCE_REVIEW_COMPLETE_WITH_QUALIFICATIONS",
    }
    for residual_id, expected in required_statuses.items():
        actual = residual_rows.get(residual_id, {}).get("status")
        if actual != expected:
            raise ValueError(f"{residual_id} status changed unexpectedly: {actual!r}, expected {expected!r}")

    return {
        "coverage_rows": len(coverage),
        "canonical_noncorpus_rows": len(canonical_noncorpus),
        "reconciliation_rows": len(reconciliation),
        "source_review_rows": len(source_rows),
        "source_session_counts": source_counts,
        "exact_key_matches": len(exact),
        "explicit_key_mappings": len(mapped),
        "mapped_row": {
            "canonical_slug": special["canonical_slug"],
            "source_review_slug": special["source_review_slug"],
            "basis": special["key_match"],
        },
        "canonical_or_assignment_changes": 0,
        "empty_evidence_references": 0,
        "source_file_pointer_errors": 0,
        "display_or_category_variants": variants,
        "residual_statuses": required_statuses,
    }


def scan_standalone_workbooks(root: Path = ROOT) -> tuple[list[dict[str, object]], list[dict[str, str]]]:
    base = root / "docs/project-control/evidence/research-recovery-20261124"
    paths = sorted(base.rglob("*.xlsx"))
    by_name = {path.name: path for path in paths}
    missing = EXPECTED_WORKBOOKS - set(by_name)
    if missing:
        raise ValueError(f"Expected standalone B0 workbooks are missing: {sorted(missing)}")
    inventory: list[dict[str, object]] = []
    candidates: list[dict[str, str]] = []
    for name in sorted(EXPECTED_WORKBOOKS):
        path = by_name[name]
        sheets, hits = read_xlsx_rows(path)
        inventory.append({
            "name": name,
            "path": path.relative_to(root).as_posix(),
            "bytes": path.stat().st_size,
            "sha256": hashlib.sha256(path.read_bytes()).hexdigest(),
            "sheets": sheets,
            "candidate_rows": len(hits),
        })
        for hit in hits:
            candidates.append({"workbook": name, **hit})
    candidates.sort(key=lambda item: (not item.get("priority", False), item["workbook"] if "workbook" in item else "", item["sheet"], int(item["row"] or 0)))
    return inventory, candidates


def render_report(source: dict[str, object], workbooks: list[dict[str, object]], candidates: list[dict[str, str]]) -> str:
    lines = [
        "# B2-D — Source-review and historical-workbook evidence-integrity audit",
        "",
        "Scope: read-only audit of the 54 non-corpus source reviews and four preserved standalone B0 workbooks.",
        "Execution time and exact candidate SHA are recorded by the linked GitHub Actions run and session report.",
        "",
        "## 1. 54-row source-review reconciliation",
        "",
        f"- Canonical non-corpus population: {source['canonical_noncorpus_rows']}/54.",
        f"- Coverage register: {source['coverage_rows']}/54 unique canonical slugs.",
        f"- B0 reconciliation crosswalk: {source['reconciliation_rows']}/54 unique canonical slugs.",
        f"- Session row-level evidence: {source['source_review_rows']}/54 unique source-review slugs.",
        f"- Key joins: {source['exact_key_matches']} exact plus {source['explicit_key_mappings']} explicit Kalyani mapping.",
        f"- Source-review session counts: {source['source_session_counts']}.",
        f"- Canonical/assignment changes recorded: {source['canonical_or_assignment_changes']}.",
        f"- Missing evidence-source references: {source['empty_evidence_references']}.",
        f"- Source-file pointer errors: {source['source_file_pointer_errors']}.",
        "",
        "### Explicit row-key/display qualifications",
        "",
    ]
    variants = source["display_or_category_variants"]
    if variants:
        for row in variants:
            lines.append(
                f"- {row['canonical_slug']}: canonical name/category "
                f"{row['canonical_name']} / {row['canonical_category']}; session evidence row uses "
                f"{row['source_review_name']} / {row['source_review_category']} "
                f"(source key {row['source_review_slug']}). Preserve as an explicit display/taxonomy variation; "
                "do not rewrite prior session evidence."
            )
    else:
        lines.append("- No display/category variants detected.")
    lines += [
        "",
        "The 54/54 result establishes source-review record coverage and provenance linkage only. It does not establish 54 standalone hosts, 54 complete recruitment feeds, 268 legal-identity adjudications, or route/pagination acceptance.",
        "",
        "## 2. Standalone B0 workbook scan",
        "",
        "All four separately preserved XLSX files were opened and worksheet XML/cell values scanned read-only. The Session40 recursive ZIP scan is a separate prior result; these standalone workbook scans are not represented as new ZIP scans.",
        "",
    ]
    for workbook in workbooks:
        lines.append(
            f"- {workbook['path']}: {workbook['bytes']} bytes; SHA-256 {workbook['sha256']}; "
            f"{len(workbook['sheets'])} worksheets; candidate rows: {workbook['candidate_rows']}."
        )
        for sheet in workbook["sheets"]:
            lines.append(f"  - {sheet['sheet']}: {sheet['rows']} rows")
    lines += ["", "### Historical-dispute candidate rows", ""]
    if candidates:
        priority_candidates = [item for item in candidates if item.get("priority")]
        other_candidates = [item for item in candidates if not item.get("priority")]
        lines.append("Priority recovery-ledger/disposition rows:")
        if priority_candidates:
            for item in priority_candidates:
                lines.append(
                    f"- {item['workbook']} / {item['sheet']} row {item['row']}: "
                    f"{item['text'].replace(chr(96), chr(39))}"
                )
        else:
            lines.append("- No priority recovery-ledger/disposition rows matched.")
        lines += ["", "Other historical-dispute keyword candidates:"]
        for item in other_candidates[:80]:
            lines.append(
                f"- {item['workbook']} / {item['sheet']} row {item['row']}: "
                f"{item['text'].replace(chr(96), chr(39))}"
            )
        if len(other_candidates) > 80:
            lines.append(f"- Additional lower-priority candidates omitted from this report: {len(other_candidates) - 80}.")
    else:
        lines.append("- No worksheet rows matched the historical-dispute candidate patterns.")
    lines += [
        "",
        "Candidate keyword hits are discovery leads, not recovered original disputes. A recovered original row must preserve its original stable ID, dispute definition, both compared values, exact source pointer and recorded decision. Aggregate counts, current B2 reconstructions and later discrepancy registers are not substitutes.",
        "",
        "## 3. Separate unresolved populations",
        "",
        "| Population | Denominator | Current disposition |",
        "|---|---:|---|",
        "| Non-corpus source reviews | 54 | 54/54 review coverage with qualifications; not legal-identity closure |",
        "| Original historical family disputes | 13 | BLOCKED; original row-level IDs/definitions/values/source pointers not recovered |",
        "| Original historical listing disputes | 2 | BLOCKED; original rows/URLs/values/source pointers not recovered |",
        "| Later parser/M5 family differences | 19 | Separate population; not a replacement for the original 13 |",
        "| Later route-literal differences | 44 | Separate population; not a replacement for the original 2 |",
        "| Canonical identity universe | 268 | R-003 NOT_ADJUDICATED; 54 source reviews do not close the 268-wide gate |",
        "",
        "## 4. Current control boundaries",
        "",
        "- R-001 and R-002 remain BLOCKED; R-003 remains NOT_ADJUDICATED; R-005 remains SOURCE_REVIEW_COMPLETE_WITH_QUALIFICATIONS.",
        "- No canonical identity, host, source URL, alias, assignment, family, reader, route, database, security, deployment or production changes are made by this audit.",
        "- No exception, replacement methodology, B2 acceptance, G-02 pass, CF-M5-07 closure, B2-G audit, B2-H seal or M5 acceptance is implied.",
        "- Any replacement-scope methodology for the missing 13+2 source artifacts remains an explicit owner decision.",
        "",
        "## 5. Reproduction",
        "",
        "    python scripts/b2d_source_review_integrity.py",
        "    python -m unittest app.jobs._tests.m5.test_b2d_source_review_integrity -v",
        "",
        "The workflow runs on the exact PR #10 head after synchronization. Its run URL and resulting commit SHA are recorded in the session report and control centre.",
        "",
    ]
    return "\n".join(lines)


def main() -> int:
    try:
        source = audit_source_reviews()
        workbooks, candidates = scan_standalone_workbooks()
        REPORT.write_text(render_report(source, workbooks, candidates), encoding="utf-8")
    except Exception as exc:
        print(f"B2-D audit FAILED: {type(exc).__name__}: {exc}", file=sys.stderr)
        return 1
    print(
        "B2-D source review integrity PASS: "
        f"coverage={source['coverage_rows']}/54; source_rows={source['source_review_rows']}/54; "
        f"exact={source['exact_key_matches']}; mapped={source['explicit_key_mappings']}; "
        f"workbooks={len(workbooks)}; candidate_rows={len(candidates)}"
    )
    print(f"report={REPORT.relative_to(ROOT)}")
    print(f"report_sha256={hashlib.sha256(REPORT.read_bytes()).hexdigest()}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
