#!/usr/bin/env python3
"""Deterministic, read-only integrity audit for B2 evidence CSVs.

Run from any directory:
    python3 docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/validate_b2_csv_integrity.py

This checks file shape, expected row counts, declared primary-key uniqueness and
reconciliation/status counts. It does not adjudicate legal identity or mutate data.
"""
from __future__ import annotations

import csv
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
EXPECTED = {
    "B2_CANONICAL_268_STRUCTURAL_AUDIT.csv": (268, "slug"),
    "B2_INDEPENDENT_214_HISTORICAL_VALIDATION.csv": (214, "slug"),
    "B2_INDEPENDENT_54_NONCORPUS_AUDIT.csv": (54, "slug"),
    "B2_INDEPENDENT_145_P4_HOST_RECHECK.csv": (145, "p4_host"),
    "B2_INDEPENDENT_62_ASSIGNMENT_AUDIT.csv": (62, "assignment_id"),
    "B2_INDEPENDENT_44_ROUTE_DIFF_RECHECK.csv": (44, "discrepancy_id"),
    "B2_INDEPENDENT_268_B1_CANDIDATE_CROSSWALK.csv": (268, "authority_slug"),
    "B2_DISCREPANCY_REGISTER.csv": (70, "discrepancy_id"),
    "B2_HOSTLESS_50_RECONCILIATION.csv": (50, "slug"),
    "B2_24_ALIAS_HOST_REVIEW.csv": (24, "group_id"),
    "B2_5_MULTIMATCH_CANDIDATE_DISPOSITIONS.csv": (5, "candidate_id"),
}

def read_csv(path: Path):
    with path.open("r", encoding="utf-8-sig", newline="") as stream:
        reader = csv.DictReader(stream)
        header = reader.fieldnames or []
        rows = list(reader)
        malformed = [n for n, row in enumerate(rows, start=2)
                    if None in row or any(value is None for value in row.values())]
        return header, rows, malformed

def count(rows, field, value):
    return sum(row.get(field, "") == value for row in rows)

def run():
    results, failures = {}, []
    datasets = {}
    for filename, (expected_rows, key) in EXPECTED.items():
        path = ROOT / filename
        if not path.is_file():
            failures.append(f"MISSING FILE: {filename}")
            continue
        header, rows, malformed = read_csv(path)
        values = [row.get(key, "") for row in rows]
        blank_keys = sum(not value.strip() for value in values)
        duplicates = len(values) - len(set(values))
        record = {
            "rows": len(rows), "expected_rows": expected_rows,
            "columns": len(header), "key": key,
            "unique_keys": len(set(values)), "blank_keys": blank_keys,
            "duplicate_keys": duplicates, "malformed_rows": malformed,
        }
        results[filename] = record
        datasets[filename] = rows
        if len(rows) != expected_rows:
            failures.append(f"{filename}: expected {expected_rows} rows, got {len(rows)}")
        if blank_keys or duplicates or malformed:
            failures.append(f"{filename}: blank/duplicate key or malformed row: {record}")

    def get(name):
        return datasets.get(name, [])

    historical = get("B2_INDEPENDENT_214_HISTORICAL_VALIDATION.csv")
    p4 = get("B2_INDEPENDENT_145_P4_HOST_RECHECK.csv")
    assignments = get("B2_INDEPENDENT_62_ASSIGNMENT_AUDIT.csv")
    route = get("B2_INDEPENDENT_44_ROUTE_DIFF_RECHECK.csv")
    discrepancies = get("B2_DISCREPANCY_REGISTER.csv")
    hostless = get("B2_HOSTLESS_50_RECONCILIATION.csv")
    crosswalk = get("B2_INDEPENDENT_268_B1_CANDIDATE_CROSSWALK.csv")

    comparisons = {
        "historic_host_match": count(historical, "host_match", "YES"),
        "historic_name_match": count(historical, "name_match", "YES"),
        "historic_url_normalized_match": count(historical, "entry_url_match_normalized", "YES"),
        "historic_status_match": count(historical, "status_match", "YES"),
        "historic_public_label_match": count(historical, "public_label_match", "YES"),
        "p4_host_match": count(p4, "host_match", "YES"),
        "assignment_slug_match": count(assignments, "slug_match", "YES"),
        "assignment_host_match": count(assignments, "host_match", "YES"),
        "assignment_name_match": count(assignments, "name_match", "YES"),
        "route_register_match": count(route, "register_match", "YES"),
    }
    expected_comparisons = {
        "historic_host_match": 214, "historic_name_match": 214,
        "historic_url_normalized_match": 214, "historic_status_match": 214,
        "historic_public_label_match": 207, "p4_host_match": 145,
        "assignment_slug_match": 62, "assignment_host_match": 62,
        "assignment_name_match": 62, "route_register_match": 44,
    }
    for field, expected in expected_comparisons.items():
        if comparisons.get(field) != expected:
            failures.append(f"{field}: expected {expected}, got {comparisons.get(field)}")

    discrepancy_counts = {}
    for row in discrepancies:
        category = row.get("category", "")
        discrepancy_counts[category] = discrepancy_counts.get(category, 0) + 1
    expected_discrepancies = {
        "PARSER_TAXONOMY_DIFFERENCE": 19,
        "LISTING_ROUTE_LITERAL_DIFFERENCE": 44,
        "PUBLIC_LABEL_DIFFERENCE": 7,
    }
    if discrepancy_counts != expected_discrepancies:
        failures.append(f"discrepancy category totals differ: {discrepancy_counts}")

    route_counts = {}
    for row in route:
        state = row.get("independent_status", "")
        route_counts[state] = route_counts.get(state, 0) + 1
    expected_route_counts = {
        "NORMALIZED_DIFFERENT": 36, "NORMALIZED_EQUIVALENT": 1,
        "NO_CURRENT_ROUTE": 7,
    }
    if route_counts != expected_route_counts:
        failures.append(f"route status counts differ: {route_counts}")

    hostless_partition = {
        "university_candidates": sum(bool(row.get("university_directory_host_candidate", "").strip()) for row in hostless),
        "b1_candidate_links": sum(bool(row.get("b1_candidate_ids", "").strip()) for row in hostless),
        "neither": sum(not row.get("university_directory_host_candidate", "").strip()
                        and not row.get("b1_candidate_ids", "").strip() for row in hostless),
    }
    if hostless_partition != {"university_candidates": 28, "b1_candidate_links": 20, "neither": 2}:
        failures.append(f"hostless partition differs: {hostless_partition}")

    summary = {"file_checks": results, "field_comparisons": comparisons,
                "discrepancy_counts": discrepancy_counts, "route_status_counts": route_counts,
                "hostless_partition": hostless_partition, "failures": failures,
                "result": "FAIL" if failures else "PASS"}
    print(json.dumps(summary, indent=2, ensure_ascii=False))
    return 1 if failures else 0

if __name__ == "__main__":
    sys.exit(run())
