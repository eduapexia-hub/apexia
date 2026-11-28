#!/usr/bin/env python3
"""Read-only B2 CSV integrity audit. Run from any checkout; files are beside this script."""
from collections import Counter
import csv
import json
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent
FILES = {
    "B2_CANONICAL_268_STRUCTURAL_AUDIT.csv": (268, "slug"),
    "B2_P4_145_HOST_RECONCILIATION.csv": (145, "p4_host"),
    "B2_P4_62_ASSIGNMENT_CROSSWALK.csv": (62, "assignment_id"),
    "B2_INDEPENDENT_214_HISTORICAL_VALIDATION.csv": (214, "slug"),
    "B2_INDEPENDENT_54_NONCORPUS_AUDIT.csv": (54, "slug"),
    "B2_INDEPENDENT_62_ASSIGNMENT_AUDIT.csv": (62, "assignment_id"),
    "B2_INDEPENDENT_44_ROUTE_DIFF_RECHECK.csv": (44, "discrepancy_id"),
    "B2_INDEPENDENT_268_B1_CANDIDATE_CROSSWALK.csv": (268, "authority_slug"),
    "B2_UNRESOLVED_186_PRIMARY_CANDIDATES.csv": (186, "candidate_id"),
    "B2_5_MULTIMATCH_CANDIDATE_DISPOSITIONS.csv": (5, "candidate_id"),
    "B2_24_ALIAS_HOST_REVIEW.csv": (24, "group_id"),
    "B2_HOSTLESS_50_RECONCILIATION.csv": (50, "slug"),
    "B2_HOSTLESS_28_UNIVERSITY_HOST_MAP.csv": (28, "canonical_slug"),
    "B2_SHARED_MUNICIPAL_ROUTE_22.csv": (22, "canonical_slug"),
    "B2_UNIVERSITY_RECRUITMENT_ROUTE_REGISTER.csv": (28, "slug"),
    "B2_DISCREPANCY_REGISTER.csv": (70, "discrepancy_id"),
    "B2_PUBLIC_LABEL_ADJUDICATION.csv": (7, "slug"),
    "B2_CONFLICT_REGISTER_INDEPENDENT.csv": (20, "conflict_id"),
    "B2_INDEPENDENT_145_P4_HOST_RECHECK.csv": (145, "p4_host"),
    "B2_NONCORPUS_54_RECONCILIATION.csv": (54, "slug"),
}
failures = []
loaded = {}

def load(name):
    expected, key = FILES[name]
    with (ROOT / name).open(newline="", encoding="utf-8-sig") as fh:
        rows = list(csv.reader(fh))
    if not rows:
        failures.append(f"{name}: empty file")
        loaded[name] = ([], [])
        return [], []
    header, data = rows[0], [r for r in rows[1:] if any(c.strip() for c in r)]
    if len(data) != expected:
        failures.append(f"{name}: expected {expected} rows, got {len(data)}")
    bad_width = [n for n, r in enumerate(data, start=2) if len(r) != len(header)]
    if bad_width:
        failures.append(f"{name}: inconsistent row widths at {bad_width[:10]}")
    if key not in header:
        failures.append(f"{name}: key column {key!r} missing")
        keys = []
    else:
        keys = [r[header.index(key)] if len(r) > header.index(key) else "" for r in data]
        blank = [n for n, k in enumerate(keys, start=2) if not k.strip()]
        duplicates = [k for k, count in Counter(keys).items() if count > 1]
        if blank:
            failures.append(f"{name}: blank keys at {blank[:10]}")
        if duplicates:
            failures.append(f"{name}: duplicate keys {duplicates[:10]}")
    loaded[name] = (header, data)
    return header, data

for name in FILES:
    load(name)

def rows(name):
    header, data = loaded[name]
    return [dict(zip(header, row)) for row in data if len(row) == len(header)]

def count_yes(name, field):
    return sum(r.get(field, "").strip().upper() == "YES" for r in rows(name))

def check(name, actual, expected):
    if actual != expected:
        failures.append(f"{name}: expected {expected!r}, got {actual!r}")

historic = "B2_INDEPENDENT_214_HISTORICAL_VALIDATION.csv"
check("historical host", count_yes(historic, "host_match"), 214)
check("historical name", count_yes(historic, "name_match"), 214)
check("historical normalized URL", count_yes(historic, "entry_url_match_normalized"), 214)
check("historical status", count_yes(historic, "status_match"), 214)
check("historical public label", count_yes(historic, "public_label_match"), 207)
check("P4 host recheck", count_yes("B2_INDEPENDENT_145_P4_HOST_RECHECK.csv", "host_match"), 145)
assignment = "B2_INDEPENDENT_62_ASSIGNMENT_AUDIT.csv"
check("assignment slug", count_yes(assignment, "slug_match"), 62)
check("assignment host", count_yes(assignment, "host_match"), 62)
check("assignment name", count_yes(assignment, "name_match"), 62)
check("route register", count_yes("B2_INDEPENDENT_44_ROUTE_DIFF_RECHECK.csv", "register_match"), 44)

def distribution(name, field):
    return dict(Counter(r.get(field, "") for r in rows(name)))

check("discrepancy categories", distribution("B2_DISCREPANCY_REGISTER.csv", "category"),
       {"PARSER_TAXONOMY_DIFFERENCE": 19, "LISTING_ROUTE_LITERAL_DIFFERENCE": 44, "PUBLIC_LABEL_DIFFERENCE": 7})
check("route statuses", distribution("B2_INDEPENDENT_44_ROUTE_DIFF_RECHECK.csv", "independent_status"),
       {"NORMALIZED_DIFFERENT": 36, "NORMALIZED_EQUIVALENT": 1, "NO_CURRENT_ROUTE": 7})
hostless = rows("B2_HOSTLESS_50_RECONCILIATION.csv")
partition = {
    "university": sum(bool(r.get("university_directory_host_candidate", "").strip()) for r in hostless),
    "b1": sum(bool(r.get("b1_candidate_ids", "").strip()) for r in hostless),
    "neither": sum(not r.get("university_directory_host_candidate", "").strip() and not r.get("b1_candidate_ids", "").strip() for r in hostless),
}
check("hostless partition", partition, {"university": 28, "b1": 20, "neither": 2})
check("alias confidence", distribution("B2_24_ALIAS_HOST_REVIEW.csv", "b2_confidence"),
       {"HIGH": 19, "MEDIUM": 4, "LOW": 1})
check("public label evidence", distribution("B2_PUBLIC_LABEL_ADJUDICATION.csv", "evidence_status"),
       {"VERIFIED": 4, "PARTIALLY_VERIFIED": 2, "UNVERIFIED": 1})

summary = {"csv_files": len(FILES), "data_rows": sum(len(loaded[n][1]) for n in FILES),
            "failures": failures, "result": "PASS" if not failures else "FAIL"}
print(json.dumps(summary, indent=2))
sys.exit(1 if failures else 0)
