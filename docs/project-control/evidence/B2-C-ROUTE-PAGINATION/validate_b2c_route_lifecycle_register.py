#!/usr/bin/env python3
"""Validate B2-C's 44-row route, pagination and lifecycle evidence register.

This is an offline integrity check. It performs no network requests and makes
no route, identity, canonical, assignment or acceptance decision.
"""
from __future__ import annotations

import csv
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
EVIDENCE = ROOT / "docs/project-control/evidence/B2-IDENTITY-RECONCILIATION"
B2C = ROOT / "docs/project-control/evidence/B2-C-ROUTE-PAGINATION"
REGISTER = B2C / "B2C_ROUTE_PAGINATION_LIFECYCLE_REGISTER.csv"
OVERLAY = EVIDENCE / "B2_ROUTE_ADJUDICATION_CUMULATIVE_OVERLAY_SESSION49.csv"
BASELINE = EVIDENCE / "B2_ROW_LEVEL_ROUTE_ADJUDICATION_SESSION30.csv"
EXPECTED_ROWS = 44
EXPECTED_BASELINE_ONLY = 14
EXPECTED_TOOL_ERRORS = 13

REQUIRED = {
    "record_id", "authority_name", "canonical_host", "historical_entry_route",
    "p4_listing_route", "latest_evidence_sessions", "capture_run_ids",
    "robots_status", "latest_route_state", "latest_http_status",
    "pagination_state", "latest_disposition", "evidence_overlay_status",
    "b2c_route_class", "b2c_recheck_attempt", "b2c_recheck_observation",
    "b2c_route_request", "b2c_lifecycle_state", "b2c_pagination_state",
    "remaining_action", "canonical_or_assignment_change",
    "canonical_or_assignment_change_authorized",
}


def read_rows(path: Path) -> list[dict[str, str]]:
    with path.open("r", encoding="utf-8-sig", newline="") as handle:
        return list(csv.DictReader(handle))


def validate() -> dict:
    rows = read_rows(REGISTER)
    overlay = read_rows(OVERLAY)
    baseline = read_rows(BASELINE)
    failures: list[str] = []

    if len(rows) != EXPECTED_ROWS:
        failures.append(f"expected {EXPECTED_ROWS} B2-C rows; got {len(rows)}")
    if not rows:
        failures.append("B2-C register is empty")
        return {"result": "FAIL", "failures": failures}

    missing = REQUIRED - set(rows[0])
    if missing:
        failures.append("missing required columns: " + ", ".join(sorted(missing)))

    ids = [row.get("record_id", "").strip() for row in rows]
    if any(not value for value in ids) or len(set(ids)) != len(ids):
        failures.append("record IDs are blank or duplicated")

    overlay_ids = {row.get("record_id", "").strip() for row in overlay}
    baseline_ids = {row.get("record_id", "").strip() for row in baseline}
    if set(ids) != overlay_ids:
        failures.append("B2-C ID set differs from the 44-row Session49 overlay")
    if set(ids) != baseline_ids:
        failures.append("B2-C ID set differs from the immutable Session30 baseline")

    baseline_only = [row for row in rows if row.get("evidence_overlay_status") == "BASELINE_ONLY"]
    tool_errors = [row for row in rows if row.get("b2c_recheck_attempt") == "ROBOTS_PROBE_TOOL_ERROR"]
    if len(baseline_only) != EXPECTED_BASELINE_ONLY:
        failures.append(f"expected {EXPECTED_BASELINE_ONLY} baseline-only rows; got {len(baseline_only)}")
    if len(tool_errors) != EXPECTED_TOOL_ERRORS:
        failures.append(f"expected {EXPECTED_TOOL_ERRORS} tool-level robots errors; got {len(tool_errors)}")

    for row in rows:
        record_id = row.get("record_id", "")
        if row.get("b2c_route_request") != "NONE":
            failures.append(f"{record_id}: this session must not claim a route GET")
        if row.get("canonical_or_assignment_change") != "NONE":
            failures.append(f"{record_id}: canonical/assignment change is not NONE")
        if row.get("canonical_or_assignment_change_authorized") != "NO":
            failures.append(f"{record_id}: canonical/assignment change must remain unauthorized")
        if row.get("b2c_recheck_attempt") == "ROBOTS_PROBE_TOOL_ERROR":
            note = row.get("b2c_recheck_observation", "")
            if "no HTTP status or body" not in note:
                failures.append(f"{record_id}: tool error is being overstated as an origin result")
            if row.get("latest_http_status", ""):
                failures.append(f"{record_id}: tool-level error must not fabricate HTTP status")

    by_id = {row["record_id"]: row for row in rows}
    bankura = by_id.get("M5-FA-003", {})
    if bankura.get("b2c_pagination_state") != "OPEN_PAGINATION_DISCREPANCY":
        failures.append("Bankura pagination discrepancy is not preserved as OPEN")
    if "42_PAGES" not in bankura.get("pagination_state", "") or "204" not in bankura.get("robots_status", ""):
        failures.append("Bankura 42-page cached discrepancy / robots-204 evidence is missing")
    if "SKIPPED_ROBOTS_POLICY" not in bankura.get("latest_route_state", ""):
        failures.append("Bankura fail-closed route state is missing")

    alipurduar = by_id.get("M5-FA-001", {})
    if "204" not in alipurduar.get("robots_status", "") or "SKIPPED_ROBOTS_POLICY" not in alipurduar.get("latest_route_state", ""):
        failures.append("Alipurduar robots-204 fail-closed evidence is missing")

    wbsidcl = by_id.get("M5-FA-057", {})
    if wbsidcl.get("b2c_pagination_state") != "TERMINAL_WITHIN_CAPTURED_LISTING_ONLY":
        failures.append("WBSIDCL terminal state must remain limited to the captured listing")

    wbsetcl = by_id.get("M5-FA-055", {})
    if wbsetcl.get("b2c_pagination_state") != "INITIAL_HTML_ROWS_UI_UNTESTED":
        failures.append("WBSETCL UI-not-tested qualification is missing")

    wbssc = by_id.get("M5-FA-062", {})
    if wbssc.get("b2c_pagination_state") != "NO_CONTROL_OBSERVED_ARCHIVE_COMPLETENESS_UNKNOWN":
        failures.append("WBSSC archive-completeness limitation is missing")

    conflict = by_id.get("M5-FA-023", {})
    if conflict.get("b2c_route_class") != "IDENTITY_ROUTE_CONFLICT":
        failures.append("M5-FA-023 identity/route conflict hold is missing")
    if conflict.get("b2c_recheck_attempt") != "NOT_ATTEMPTED_IDENTITY_CONFLICT":
        failures.append("M5-FA-023 must not be re-requested before identity disposition")

    if failures:
        return {"result": "FAIL", "failures": failures}

    return {
        "result": "PASS",
        "rows": len(rows),
        "unique_ids": len(set(ids)),
        "baseline_only": len(baseline_only),
        "robots_probe_tool_errors": len(tool_errors),
        "prior_evidence_overlay_rows": len(rows) - len(baseline_only),
        "route_gets_claimed_this_session": 0,
        "canonical_or_assignment_changes": 0,
        "canonical_or_assignment_changes_authorized": 0,
        "limitations": [
            "offline structure/policy integrity only",
            "no current origin response or route GET was obtained in this session",
            "route correctness, pagination completeness and lifecycle closure remain open",
        ],
    }


def main() -> int:
    result = validate()
    print(json.dumps(result, indent=2))
    return 0 if result["result"] == "PASS" else 1


if __name__ == "__main__":
    raise SystemExit(main())
