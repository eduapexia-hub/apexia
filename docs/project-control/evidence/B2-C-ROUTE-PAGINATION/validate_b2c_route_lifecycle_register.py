#!/usr/bin/env python3
"""Validate B2-C's 44-row register and Session55 capture provenance offline.

No network requests are made. This verifies the saved capture manifest against
the register; it does not decide identity, recruitment lifecycle, pagination
completeness, canonical ownership, assignment, or milestone acceptance.
"""
from __future__ import annotations

import csv
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
EVIDENCE = ROOT / "docs/project-control/evidence/B2-IDENTITY-RECONCILIATION"
B2C = ROOT / "docs/project-control/evidence/B2-C-ROUTE-PAGINATION"
REGISTER = B2C / "B2C_ROUTE_PAGINATION_LIFECYCLE_REGISTER.csv"
OVERLAY = EVIDENCE / "B2_ROUTE_ADJUDICATION_CUMULATIVE_OVERLAY_SESSION49.csv"
BASELINE = EVIDENCE / "B2_ROW_LEVEL_ROUTE_ADJUDICATION_SESSION30.csv"
CAPTURE = B2C / "route-captures/session55/run-46148935082/manifest.json"
EXPECTED_ROWS = 44
EXPECTED_BASELINE_ONLY = 14
EXPECTED_CAPTURE_IDS = {
    "M5-FA-002", "M5-FA-005", "M5-FA-013", "M5-FA-021", "M5-FA-022",
    "M5-FA-032", "M5-FA-033", "M5-FA-034", "M5-FA-037", "M5-FA-038",
    "M5-FA-049", "M5-FA-050", "M5-FA-051",
}
EXPECTED_HELD_ID = "M5-FA-023"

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
        return {"result": "FAIL", "failures": failures + ["B2-C register is empty"]}

    missing = REQUIRED - set(rows[0])
    if missing:
        failures.append("missing required columns: " + ", ".join(sorted(missing)))

    ids = [row.get("record_id", "").strip() for row in rows]
    if any(not value for value in ids) or len(set(ids)) != len(ids):
        failures.append("record IDs are blank or duplicated")

    if set(ids) != {row.get("record_id", "").strip() for row in overlay}:
        failures.append("B2-C ID set differs from the 44-row Session49 overlay")
    if set(ids) != {row.get("record_id", "").strip() for row in baseline}:
        failures.append("B2-C ID set differs from the immutable Session30 baseline")

    by_id = {row["record_id"]: row for row in rows}
    baseline_only = [row for row in rows if row.get("evidence_overlay_status") == "BASELINE_ONLY"]
    if len(baseline_only) != EXPECTED_BASELINE_ONLY:
        failures.append(f"expected {EXPECTED_BASELINE_ONLY} baseline-only rows; got {len(baseline_only)}")

    # The immutable population is 44, of which 13 baseline-only rows received
    # a permitted Session55 attempt. M5-FA-023 remains held.
    captured_ids = {
        row_id for row_id, row in by_id.items()
        if row.get("b2c_recheck_attempt") == "ROBOTS_FIRST_CAPTURE"
    }
    if captured_ids != EXPECTED_CAPTURE_IDS:
        failures.append("Session55 capture-attempt ID set differs from the exact 13 eligible baseline-only IDs")
    if EXPECTED_HELD_ID in captured_ids:
        failures.append("M5-FA-023 identity/host conflict was improperly captured")

    try:
        manifest = json.loads(CAPTURE.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        manifest = {}
        failures.append(f"Session55 capture manifest cannot be read: {exc}")

    assignments = manifest.get("assignments", [])
    manifest_ids = {item.get("assignment_id") for item in assignments}
    if manifest.get("schema") != "m5-b2c-baseline-route-captures/1":
        failures.append("unexpected Session55 capture manifest schema")
    if manifest.get("candidate_count") != 13 or manifest_ids != EXPECTED_CAPTURE_IDS:
        failures.append("capture manifest does not contain the exact 13 eligible IDs")
    if manifest.get("requests_total") != 23:
        failures.append("expected 23 total robots + route requests in Session55 capture")
    if manifest.get("wordpress_api_probes") != "DISABLED":
        failures.append("WordPress API probes were not recorded as disabled")
    if manifest.get("canonical_or_assignment_changes") != "NONE":
        failures.append("capture manifest does not preserve no-change boundary")

    fetched_ids = set()
    skipped_ids = set()
    for item in assignments:
        record_id = item.get("assignment_id", "")
        row = by_id.get(record_id, {})
        routes = item.get("routes", [])
        if len(routes) != 1:
            failures.append(f"{record_id}: expected exactly one bounded route candidate")
            continue
        route = routes[0]
        state = route.get("state")
        if state == "FETCHED":
            fetched_ids.add(record_id)
            digest = route.get("body_sha256") or ""
            if route.get("http_status") != 200:
                failures.append(f"{record_id}: fetched route is not HTTP 200")
            if not re.fullmatch(r"[0-9a-f]{64}", digest):
                failures.append(f"{record_id}: fetched route lacks a valid SHA-256")
            if route.get("body_capture_state") != "COMPLETE" or not route.get("body_path"):
                failures.append(f"{record_id}: route body capture is incomplete or pathless")
            if row.get("latest_route_state") != "FETCHED" or row.get("latest_http_status") != "200":
                failures.append(f"{record_id}: register route state/status differs from manifest")
            if row.get("b2c_route_request") not in {
                "EXACT_P4_ROUTE_CANDIDATE", "HISTORICAL_ENTRY_ROOT_ONLY_NOT_P4"
            }:
                failures.append(f"{record_id}: register does not identify the exact route role")
            if digest not in row.get("b2c_recheck_observation", ""):
                failures.append(f"{record_id}: register observation omits the captured body hash")
        elif state == "SKIPPED_ROBOTS_POLICY":
            skipped_ids.add(record_id)
            if route.get("http_status") is not None:
                failures.append(f"{record_id}: skipped route must not have an HTTP status")
            if row.get("latest_route_state") != "SKIPPED_ROBOTS_POLICY" or row.get("latest_http_status"):
                failures.append(f"{record_id}: skipped route register state/status is inconsistent")
            if row.get("b2c_route_request") != "NONE_ROBOTS_BLOCKED":
                failures.append(f"{record_id}: blocked route request is not recorded as skipped")
        else:
            failures.append(f"{record_id}: unexpected route capture state {state!r}")

        if row.get("latest_evidence_sessions") != "55" or row.get("capture_run_ids") != "46148935082":
            failures.append(f"{record_id}: Session55/run provenance missing from register")
        if row.get("canonical_or_assignment_change") != "NONE":
            failures.append(f"{record_id}: canonical/assignment change is not NONE")
        if row.get("canonical_or_assignment_change_authorized") != "NO":
            failures.append(f"{record_id}: canonical/assignment change must remain unauthorized")

    if len(fetched_ids) != 10 or len(skipped_ids) != 3 or fetched_ids | skipped_ids != EXPECTED_CAPTURE_IDS:
        failures.append("expected exactly 10 route GETs and 3 robots-policy skips")

    for row in rows:
        record_id = row.get("record_id", "")
        if row.get("canonical_or_assignment_change") != "NONE":
            failures.append(f"{record_id}: canonical/assignment change is not NONE")
        if row.get("canonical_or_assignment_change_authorized") != "NO":
            failures.append(f"{record_id}: canonical/assignment change must remain unauthorized")

    # Previously adjudicated high-priority states must remain distinct.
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

    if by_id.get("M5-FA-057", {}).get("b2c_pagination_state") != "TERMINAL_WITHIN_CAPTURED_LISTING_ONLY":
        failures.append("WBSIDCL terminal state must remain limited to the captured listing")
    if by_id.get("M5-FA-055", {}).get("b2c_pagination_state") != "INITIAL_HTML_ROWS_UI_UNTESTED":
        failures.append("WBSETCL UI-not-tested qualification is missing")
    if by_id.get("M5-FA-062", {}).get("b2c_pagination_state") != "NO_CONTROL_OBSERVED_ARCHIVE_COMPLETENESS_UNKNOWN":
        failures.append("WBSSC archive-completeness limitation is missing")

    conflict = by_id.get(EXPECTED_HELD_ID, {})
    if conflict.get("b2c_route_class") != "IDENTITY_ROUTE_CONFLICT":
        failures.append("M5-FA-023 identity/route conflict hold is missing")
    if conflict.get("b2c_recheck_attempt") != "NOT_ATTEMPTED_IDENTITY_CONFLICT":
        failures.append("M5-FA-023 must not be re-requested before identity disposition")
    if conflict.get("b2c_route_request") != "NONE":
        failures.append("M5-FA-023 must remain without a route request")

    if failures:
        return {"result": "FAIL", "failures": failures}

    return {
        "result": "PASS",
        "rows": len(rows),
        "unique_ids": len(set(ids)),
        "baseline_only": len(baseline_only),
        "session55_capture_candidates": len(captured_ids),
        "session55_route_gets": len(fetched_ids),
        "session55_robots_policy_skips": len(skipped_ids),
        "session55_http_requests": manifest.get("requests_total"),
        "prior_evidence_overlay_rows": len(rows) - len(baseline_only),
        "route_gets_claimed_this_session": len(fetched_ids),
        "canonical_or_assignment_changes": 0,
        "canonical_or_assignment_changes_authorized": 0,
        "limitations": [
            "offline register/manifest/hash-reference integrity only; no new network requests",
            "single-page captures do not prove pagination completeness",
            "HTTP 200 does not prove route ownership, recruitment relevance or an open lifecycle",
            "M5-FA-023 remains held; three routes were skipped under robots/TLS/redirect policy",
            "the 1.30 MB WBMSC body is hash-recorded but not text-reviewed in this validation",
        ],
    }


def main() -> int:
    result = validate()
    print(json.dumps(result, indent=2))
    return 0 if result["result"] == "PASS" else 1


if __name__ == "__main__":
    raise SystemExit(main())
