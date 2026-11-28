#!/usr/bin/env python3
"""B2-D read-only audit of 54 non-corpus reviews and standalone B0 workbooks."""
from __future__ import annotations
import csv
import hashlib
import json
from collections import Counter
from urllib.parse import urlsplit
import posixpath
import re
import sys
from pathlib import Path
from zipfile import BadZipFile, ZipFile
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[4]
EVIDENCE = ROOT / "docs/project-control/evidence/B2-IDENTITY-RECONCILIATION"
RECOVERY = ROOT / "docs/project-control/evidence/research-recovery-20261124/01_B0_historical_recovery"
B2D_EVIDENCE = ROOT / "docs/project-control/evidence/B2-D-SOURCE-REVIEW"
REPORT = B2D_EVIDENCE / "B2D_SOURCE_REVIEW_AND_WORKBOOK_RECOVERY_AUDIT.md"
HISTORICAL_JSON_SHA256 = "14cafd6566535cfb0bb5aa563c4328b8c502407d9f79ed65ec4a0c7ac8ff3c27"
ORIGINAL_DISPUTE_ARTIFACTS = ("family_reconciliation.json", "adjudication_register.json", "db_watch_config.json", "host_profiles.json")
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


def audit_historical_214(root: Path = ROOT) -> dict[str, object]:
    recovery = root / "docs/project-control/evidence/research-recovery-20261124/01_B0_historical_recovery"
    json_path = recovery / "recovered_snapshot/apexia_synthesis/data/authorities.json"
    csv_path = recovery / "historical_214_parser_register.csv"
    current_path = root / "public/data/jobs/authorities.json"
    b2b_path = root / "docs/project-control/evidence/B2-B-IDENTITY-FAMILY/B2B_IDENTITY_EVIDENCE_REGISTER.csv"

    historical = json.loads(json_path.read_text(encoding="utf-8"))
    historical_rows = historical.get("authorities", [])
    derived_rows = read_csv(csv_path)
    current_rows = json.loads(current_path.read_text(encoding="utf-8"))
    current_corpus = [row for row in current_rows if row.get("origin") == "corpus"]
    b2b_rows = read_csv(b2b_path)
    b2b_historical = [row for row in b2b_rows if row.get("historical_214_present") == "YES"]

    if historical.get("count") != 214 or len(historical_rows) != 214 or len(derived_rows) != 214:
        raise ValueError("Historical 214 JSON/CSV population does not equal 214")
    historical_slugs = [row.get("slug", "") for row in historical_rows]
    historical_hosts = [row.get("host", "") for row in historical_rows]
    if len(set(historical_slugs)) != 214 or len(set(historical_hosts)) != 214:
        raise ValueError("Historical 214 register has duplicate or blank slug/host keys")
    derived_by_slug = {row["slug"]: row for row in derived_rows}
    if len(derived_by_slug) != 214:
        raise ValueError("Derived historical 214 CSV does not have 214 unique slugs")

    field_mismatches = []
    for row in historical_rows:
        derived = derived_by_slug.get(row["slug"])
        if not derived or any(
            derived.get(field, "") != str(row.get(field, ""))
            for field in ("host", "name", "parser")
        ):
            field_mismatches.append(row["slug"])
    if field_mismatches:
        raise ValueError(f"Historical JSON/CSV key-field mismatches: {field_mismatches[:10]}")

    current_by_slug = {row["slug"]: row for row in current_corpus}
    if len(current_corpus) != 214 or len(current_by_slug) != 214:
        raise ValueError("Current origin=corpus population is not 214 unique rows")
    if set(historical_slugs) != set(current_by_slug):
        raise ValueError("Historical 214 slugs do not exactly match current origin=corpus slugs")
    if set(historical_hosts) != {row.get("host", "") for row in current_corpus}:
        raise ValueError("Historical 214 hosts do not exactly match current origin=corpus hosts")

    b2b_by_slug = {row["canonical_slug"]: row for row in b2b_historical}
    if len(b2b_historical) != 214 or len(b2b_by_slug) != 214 or set(b2b_by_slug) != set(historical_slugs):
        raise ValueError("B2-B identity register does not contain the exact 214 historical slug cohort")
    host_matches = sum(row.get("historical_host_match") == "YES" for row in b2b_historical)
    name_matches = sum(row.get("historical_name_match") == "YES" for row in b2b_historical)
    url_matches = sum(row.get("historical_source_url_match") == "YES" for row in b2b_historical)
    identity_statuses = Counter(row.get("evidence_status", "") for row in b2b_historical)
    if (host_matches, name_matches, url_matches) != (214, 214, 214):
        raise ValueError("B2-B 214 historical host/name/source-URL matches are not 214/214")
    if identity_statuses != Counter({"UNVERIFIED": 214}):
        raise ValueError(f"Unexpected current legal-identity evidence statuses: {dict(identity_statuses)}")

    json_sha256 = hashlib.sha256(json_path.read_bytes()).hexdigest()
    if json_sha256 != HISTORICAL_JSON_SHA256:
        raise ValueError(f"Recovered historical JSON SHA-256 mismatch: {json_sha256}")
    parser_counts = Counter(row.get("parser", "") for row in historical_rows)
    expected_parser_counts = Counter({"custom": 101, "nic": 91, "s3waas": 22})
    if parser_counts != expected_parser_counts:
        raise ValueError(f"Unexpected historical parser distribution: {dict(parser_counts)}")

    missing_artifacts = {}
    for name in ORIGINAL_DISPUTE_ARTIFACTS:
        matches = [path.relative_to(root).as_posix() for path in recovery.rglob(name)]
        missing_artifacts[name] = matches
    if any(missing_artifacts.values()):
        raise ValueError(f"An original dispute artifact unexpectedly appeared in the recovered B0 package: {missing_artifacts}")

    return {
        "json_rows": len(historical_rows),
        "csv_rows": len(derived_rows),
        "unique_slugs": len(set(historical_slugs)),
        "unique_hosts": len(set(historical_hosts)),
        "json_csv_key_field_matches": 214,
        "current_corpus_rows": len(current_corpus),
        "current_corpus_slug_matches": 214,
        "current_corpus_host_matches": 214,
        "b2b_historical_rows": len(b2b_historical),
        "b2b_host_matches": host_matches,
        "b2b_name_matches": name_matches,
        "b2b_source_url_matches": url_matches,
        "b2b_current_identity_statuses": dict(identity_statuses),
        "parser_distribution": dict(parser_counts),
        "json_sha256": json_sha256,
        "missing_original_dispute_artifacts": missing_artifacts,
    }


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
    source_url_count = 0
    source_rows_with_url = 0
    source_rows_with_check_date = 0
    source_rows_with_primary_evidence = 0
    source_rows_with_next_action = 0
    source_rows_with_confidence = 0
    source_rows_with_no_change = 0
    source_hosts: set[str] = set()
    malformed_urls: list[str] = []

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
            raise ValueError(f"Missing coverage evidence-source reference for {row['canonical_slug']}")
        if row["canonical_name"] != source_row.get("name", "") or row["canonical_category"] != source_row.get("category", ""):
            variants.append({
                "canonical_slug": row["canonical_slug"],
                "canonical_name": row["canonical_name"],
                "source_review_name": source_row.get("name", ""),
                "canonical_category": row["canonical_category"],
                "source_review_category": source_row.get("category", ""),
                "source_review_slug": source_slug,
            })

        evidence_text = source_row.get("evidence_sources", "")
        urls = re.findall(r"https?://[^\s;]+", evidence_text)
        if urls:
            source_rows_with_url += 1
        else:
            raise ValueError(f"No direct HTTP(S) source URL in review row {source_slug}")
        source_url_count += len(urls)
        for raw_url in urls:
            parsed = urlsplit(raw_url.rstrip(".,);]"))
            if parsed.scheme not in ("http", "https") or not parsed.hostname:
                malformed_urls.append(f"{source_slug}: {raw_url}")
            else:
                source_hosts.add(parsed.hostname.lower())
        if re.search(r"checked\s+2026-11-28|web access\s+2026-11-28", evidence_text, re.IGNORECASE):
            source_rows_with_check_date += 1
        else:
            raise ValueError(f"Missing explicit 2026-11-28 check marker in review row {source_slug}")
        if source_row.get("primary_evidence", "").strip():
            source_rows_with_primary_evidence += 1
        if source_row.get("next_action", "").strip():
            source_rows_with_next_action += 1
        if source_row.get("confidence", "").strip():
            source_rows_with_confidence += 1
        if source_row.get("canonical_or_assignment_change", "").strip() == "NONE":
            source_rows_with_no_change += 1

    if malformed_urls:
        raise ValueError(f"Malformed evidence URLs: {malformed_urls[:10]}")
    if {row["source_review_slug"] for row in coverage} != set(source_rows):
        raise ValueError("The coverage rows do not map one-to-one to source-review rows")
    expected_quality = (54, 54, 54, 54, 54, 54)
    actual_quality = (
        source_rows_with_url,
        source_rows_with_check_date,
        source_rows_with_primary_evidence,
        source_rows_with_next_action,
        source_rows_with_confidence,
        source_rows_with_no_change,
    )
    if actual_quality != expected_quality:
        raise ValueError(f"Source-review evidence quality counts are incomplete: {actual_quality}")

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

    historical_214 = audit_historical_214(root)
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
        "source_review_url_references": source_url_count,
        "source_review_url_hosts": len(source_hosts),
        "source_review_rows_with_url": source_rows_with_url,
        "source_review_rows_with_check_date": source_rows_with_check_date,
        "source_review_rows_with_primary_evidence": source_rows_with_primary_evidence,
        "source_review_rows_with_next_action": source_rows_with_next_action,
        "source_review_rows_with_confidence": source_rows_with_confidence,
        "source_review_rows_with_no_change": source_rows_with_no_change,
        "malformed_source_urls": len(malformed_urls),
        "canonical_or_assignment_changes": 0,
        "empty_evidence_references": 0,
        "source_file_pointer_errors": 0,
        "display_or_category_variants": variants,
        "historical_214": historical_214,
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
    historical = source["historical_214"]
    lines = [
        "# B2-D — Source-review and historical evidence-integrity audit",
        "",
        "Scope: read-only audit of 54 non-corpus source reviews, the recovered historical 214 parser register, and four preserved standalone B0 workbooks.",
        "Execution time and exact candidate SHA are recorded by the linked GitHub Actions run and session report.",
        "",
        "## 1. 54-row non-corpus source-review reconciliation",
        "",
        f"- Canonical non-corpus population: {source['canonical_noncorpus_rows']}/54.",
        f"- Coverage register: {source['coverage_rows']}/54 unique canonical slugs.",
        f"- B0 reconciliation crosswalk: {source['reconciliation_rows']}/54 unique canonical slugs.",
        f"- Session row-level evidence: {source['source_review_rows']}/54 unique source-review slugs.",
        f"- Key joins: {source['exact_key_matches']} exact plus {source['explicit_key_mappings']} explicit Kalyani mapping.",
        f"- Source-review session counts: {source['source_session_counts']}.",
        f"- Source URL references: {source['source_review_url_references']} across {source['source_review_url_hosts']} distinct URL hosts.",
        f"- Rows with URL, explicit check date, primary evidence, next action and confidence: "
        f"{source['source_review_rows_with_url']}/54, {source['source_review_rows_with_check_date']}/54, "
        f"{source['source_review_rows_with_primary_evidence']}/54, {source['source_review_rows_with_next_action']}/54, "
        f"{source['source_review_rows_with_confidence']}/54.",
        f"- Malformed evidence URLs: {source['malformed_source_urls']}.",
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
        "The 54/54 result establishes source-review record coverage and provenance linkage only. It does not establish 54 standalone hosts, 54 complete recruitment feeds, 268 legal-identity adjudications, or route/pagination acceptance. The 183 URLs are references recorded by Sessions 31–37, not 183 new live checks in this B2-D run.",
        "",
        "## 2. Historical 214-authority parser register — recovered, but distinct",
        "",
        f"- Preserved historical JSON: {historical['json_rows']} rows; SHA-256 {historical['json_sha256']}.",
        f"- Derived review CSV: {historical['csv_rows']} rows; {historical['unique_slugs']} unique slugs; {historical['unique_hosts']} unique hosts.",
        f"- Historical JSON/CSV key-field agreement (slug, host, name, parser): {historical['json_csv_key_field_matches']}/214.",
        f"- Current origin=corpus cohort: {historical['current_corpus_rows']} rows; exact slug match {historical['current_corpus_slug_matches']}/214; exact host match {historical['current_corpus_host_matches']}/214.",
        f"- B2-B historical comparison: host/name/source-URL matches {historical['b2b_host_matches']}/214, {historical['b2b_name_matches']}/214, {historical['b2b_source_url_matches']}/214.",
        f"- B2-B current legal-identity evidence statuses: {historical['b2b_current_identity_statuses']}.",
        f"- Historical coarse parser distribution: {historical['parser_distribution']}.",
        "",
        "This is a recovered historical 214-authority register with coarse parser labels. It supersedes the older statement that no historical 214 register was available. It does not establish current legal identity, a detailed P4/M5 family crosswalk, a runnable reader, or a source universe. The current 268 authority corpus still has 214 origin=corpus plus 54 non-corpus records; the 145-host P4 readiness snapshot and 62-row M5 assignment reconstruction remain separate populations. No parser/family assignment or canonical data is changed by this audit.",
        "",
        "### Chronology and supersession of earlier recovery notes",
        "",
        "- The older Prior_Apexia B0 Recovery Bible (Recovery Ledger rows 2–3 and START HERE rows 3–4) and Prior_FullWebsiteJobEngine workbook (Read me row 3 and Reconciliation summary row 19) state that the historical 214 parser register was not recovered. Those statements predate the targeted B0_214_Parser_Recovery_Evidence workbook and are superseded only for the existence/provenance of the coarse 214 parser register.",
        "- The later B0_214 workbook's Read me rows 2–10 and Recovery disposition rows 2, 4–6, and 10 record the recovered 214 JSON, its reproduction hash, the 20-file source-corpus provenance and the exact current 214-host cohort. This B2-D run independently checked the JSON hash, 214 JSON/CSV key fields, exact current slug/host sets and B2-B continuity matches.",
        "- The older recovery ledger's row 4 remains current for the separate family_reconciliation.json, adjudication_register.json, db_watch_config.json and host_profiles.json artifacts: these remain absent. The 214 parser register is not those dispute/adjudication artifacts.",
        "- Senior disposition: the historical 214 parser-register recovery is accepted as a source-recovery fact with qualifications; the detailed P4/M5 family mapping and original 13+2 dispute adjudications remain open. The immutable audit dossier and historical records are not edited.",
        "",
        "### Original 13+2 dispute artifacts",
        "",
    ]
    for name, matches in historical["missing_original_dispute_artifacts"].items():
        lines.append(f"- {name}: " + ("FOUND at " + ", ".join(matches) if matches else "NOT FOUND in the preserved B0 recovery package"))
    lines += [
        "",
        "The B0 workbook recovery ledger identifies the four artifacts above as not found. The 443,860,271-byte original workspace archive was not copied into the evidence package because it also contained unrelated/private files; only selected hash-manifested files were extracted. The original 13 family and 2 listing dispute IDs, definitions, compared values and row-level decisions therefore remain unrecovered. The recovered 214 JSON/CSV and the 54 source reviews are not substitutes.",
        "",
        "## 3. Standalone B0 workbook scan",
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
    lines += ["", "### Recovery-ledger/disposition candidate rows", ""]
    if candidates:
        priority_candidates = [item for item in candidates if item.get("priority")]
        other_candidates = [item for item in candidates if not item.get("priority")]
        if priority_candidates:
            for item in priority_candidates:
                lines.append(
                    f"- {item['workbook']} / {item['sheet']} row {item['row']}: "
                    f"{item['text'].replace(chr(96), chr(39))}"
                )
        else:
            lines.append("- No priority recovery-ledger/disposition rows matched.")
        lines += ["", "### Other historical-dispute keyword candidates", ""]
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
        "## 4. Separate unresolved populations",
        "",
        "| Population | Denominator | Current disposition |",
        "|---|---:|---|",
        "| Historical authority/parser register | 214 | Recovered and key-field/hash checked; coarse historical parser labels only; current legal identity remains UNVERIFIED |",
        "| Non-corpus source reviews | 54 | 54/54 source-review coverage with qualifications; not legal-identity closure |",
        "| Original historical family disputes | 13 | BLOCKED; original row-level IDs/definitions/values/source pointers not recovered |",
        "| Original historical listing disputes | 2 | BLOCKED; original rows/URLs/values/source pointers not recovered |",
        "| Later parser/M5 family differences | 19 | Separate population; not a replacement for the original 13 |",
        "| Later route-literal differences | 44 | Separate population; not a replacement for the original 2 |",
        "| Canonical identity universe | 268 | R-003 NOT_ADJUDICATED; 54 source reviews and historical 214 register do not close the 268-wide gate |",
        "",
        "## 5. Current control boundaries",
        "",
        "- R-001 and R-002 remain BLOCKED; R-003 remains NOT_ADJUDICATED; R-005 remains SOURCE_REVIEW_COMPLETE_WITH_QUALIFICATIONS.",
        "- No canonical identity, host, source URL, alias, assignment, family, reader, route, database, security, deployment or production changes are made by this audit.",
        "- No exception, replacement methodology, B2 acceptance, G-02 pass, CF-M5-07 closure, B2-G audit, B2-H seal or M5 acceptance is implied.",
        "- Any replacement-scope methodology for the missing 13+2 source artifacts remains an explicit owner decision.",
        "",
        "## 6. Reproduction",
        "",
        "    python docs/project-control/evidence/B2-D-SOURCE-REVIEW/b2d_source_review_integrity.py",
        "    python docs/project-control/evidence/B2-D-SOURCE-REVIEW/test_b2d_source_review_integrity.py",
        "",
        "The workflow runs on the exact PR #10 head after synchronization. Its run URL and resulting commit SHA are recorded in the session report and validation receipt.",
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
        f"source_urls={source['source_review_url_references']}; historical_214={source['historical_214']['json_rows']}/214; "
        f"exact={source['exact_key_matches']}; mapped={source['explicit_key_mappings']}; "
        f"workbooks={len(workbooks)}; candidate_rows={len(candidates)}"
    )
    print(f"report={REPORT.relative_to(ROOT)}")
    print(f"report_sha256={hashlib.sha256(REPORT.read_bytes()).hexdigest()}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
