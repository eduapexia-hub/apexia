#!/usr/bin/env python3
"""Robots-first, read-only GET captures for the 28 B2 P4 route candidates.

This is evidence capture only. It does not classify notices, accept a reader,
promote a canonical route, or modify canonical data.
"""
from __future__ import annotations
import argparse
import csv
import datetime as dt
import json
import pathlib
import urllib.parse

from wp_capture_probe import CaptureRunner

DEFAULT_INPUT = pathlib.Path(
    "docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/"
    "B2_ROW_LEVEL_ROUTE_ADJUDICATION_SESSION30.csv"
)
EXPECTED_CANDIDATES = 28
OPEN_STATE = "OPEN_P4_ROUTE_CANDIDATE_NOT_FETCHED"

def load_candidates(path: pathlib.Path) -> list[dict]:
    with path.open("r", encoding="utf-8-sig", newline="") as handle:
        rows = list(csv.DictReader(handle))
    selected = [row for row in rows if row.get("route_adjudication") == OPEN_STATE]
    ids = [row.get("record_id", "").strip() for row in selected]
    if len(selected) != EXPECTED_CANDIDATES:
        raise ValueError(f"expected {EXPECTED_CANDIDATES} open P4 candidates; found {len(selected)}")
    if any(not value for value in ids) or len(set(ids)) != len(ids):
        raise ValueError("candidate record IDs must be non-empty and unique")
    return selected

def build_assignment(row: dict) -> dict:
    route_url = (row.get("p4_listing_route") or "").strip()
    parsed = urllib.parse.urlsplit(route_url)
    if parsed.scheme.lower() != "https" or not parsed.hostname:
        raise ValueError(f"{row.get('record_id')}: candidate URL must be an absolute HTTPS URL")
    if parsed.username is not None or parsed.password is not None:
        raise ValueError(f"{row.get('record_id')}: credentials in route URL are prohibited")
    route_host = parsed.hostname.lower()
    route_origin = urllib.parse.urlunsplit((parsed.scheme.lower(), parsed.netloc, "/", "", ""))
    canonical_host = (row.get("host") or "").strip().lower()
    if not canonical_host:
        raise ValueError(f"{row.get('record_id')}: canonical host is missing")
    warning = (
        "Exact P4 candidate URL only; route-origin robots policy is checked before GET. "
        f"Canonical register host={canonical_host}; actual route host={route_host}. "
        "Any host mismatch remains an identity/alias question. This capture does not prove "
        "recruitment scope, parser family, reader acceptance or canonical-route authority."
    )
    return {
        "id": row["record_id"],
        "slug": row["slug"],
        "host": canonical_host,
        "root_url": route_origin,
        "identity_warning": warning,
        "routes": [{
            "id": "p4-route-candidate",
            "url": route_url,
            "role": "P4_LISTING_CANDIDATE_UNVERIFIED",
        }],
    }

def run(input_path: pathlib.Path, output_dir: pathlib.Path, runner_class=CaptureRunner) -> dict:
    rows = load_candidates(input_path)
    assignments = [build_assignment(row) for row in rows]
    output_dir.mkdir(parents=True, exist_ok=True)
    runner = runner_class(output_dir)
    results = []
    for row, assignment in zip(rows, assignments):
        result = runner.capture_host(assignment, probe_wordpress=False)
        parsed = urllib.parse.urlsplit(assignment["routes"][0]["url"])
        result.update({
            "authority_name": row.get("authority_name"),
            "canonical_host_from_register": row.get("host"),
            "route_host": parsed.hostname,
            "historical_entry_route": row.get("historical_entry_route"),
            "p4_listing_route_from_register": row.get("p4_listing_route"),
            "prior_adjudication": row.get("route_adjudication"),
            "prior_identity_disposition": row.get("identity_disposition"),
            "capture_interpretation": (
                "Response evidence only. Recruitment relevance, official ownership, route "
                "completeness, family and reader acceptance require separate senior review."
            ),
        })
        results.append(result)
    summary = {
        "schema": "m5-b2-p4-route-captures/1",
        "evidence_class": "DIRECT_PUBLIC_ROBOTS_FIRST_GET_CAPTURE",
        "created_at_utc": dt.datetime.now(dt.timezone.utc).isoformat(),
        "source_register": str(input_path),
        "source_candidate_state": OPEN_STATE,
        "candidate_count": len(rows),
        "requests_total": runner.requests,
        "runner": "existing app/jobs/_watch/wp_capture_probe.py CaptureRunner",
        "user_agent": "ApexiaM5SourceCapture/1.0 (+https://github.com/eduapexia-hub/apexia)",
        "tls_verification": "urllib_default_verification_enabled",
        "proxy_policy": "environment_proxies_disabled",
        "timeouts_seconds": 20,
        "max_body_bytes": 2 * 1024 * 1024,
        "minimum_interval_seconds_between_requests": 1.05,
        "retry_policy": "one_attempt_per_url_no_retry",
        "wordpress_api_probes": "DISABLED",
        "redirect_policy": "same_origin_only; cross_origin_redirect_blocked",
        "robots_policy": "robots.txt fetched first; 401/403 denied; unavailable/unknown fails closed; 404/410 treated as no published rules by existing runner",
        "canonical_or_assignment_changes": "NONE",
        "assignments": results,
        "limitations": [
            "P4 route labels are historical reconstructed candidates, not current official route proof.",
            "A 200 response does not establish recruitment content or authority ownership.",
            "A robots block, timeout, HTTP error or empty body is not evidence that the route is retired.",
            "Cross-origin redirects are blocked and recorded; no second-origin route is followed.",
            "No WordPress REST/API, authentication, cookies, form submission, CAPTCHA, proxy, TLS bypass or retry.",
            "No notice parsing, classification, pagination crawl or canonical promotion is performed.",
        ],
    }
    (output_dir / "manifest.json").write_text(
        json.dumps(summary, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    readme = [
        "# B2 P4 candidate route captures", "",
        f"- Candidates: {len(rows)}",
        f"- HTTP requests: {runner.requests}",
        "- Exact P4 route only; robots-first; public GET; verified TLS; proxies disabled.",
        "- Same-origin redirects only; one attempt; no WordPress API probing.",
        "- Capture results are evidence, not route/family/reader acceptance.",
        "- Canonical and assignment data were not changed.", "",
        "Review the manifest and each saved response/robots body before any adjudication."
    ]
    (output_dir / "README.md").write_text("\n".join(readme) + "\n", encoding="utf-8")
    return summary

def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", type=pathlib.Path, default=DEFAULT_INPUT)
    parser.add_argument("--output-dir", required=True)
    args = parser.parse_args(argv)
    destination = pathlib.Path(args.output_dir)
    if destination.exists() and any(destination.iterdir()):
        raise SystemExit("Refusing to overwrite non-empty evidence directory: " + str(destination))
    summary = run(args.input, destination)
    print(json.dumps({
        "candidate_count": summary["candidate_count"],
        "requests_total": summary["requests_total"],
        "output_dir": str(destination),
        "results": [{
            "id": item["assignment_id"],
            "canonical_host": item["canonical_host_from_register"],
            "route_host": item["route_host"],
            "robots_state": item["robots"].get("state"),
            "route_state": item["routes"][0].get("state"),
            "http_status": item["routes"][0].get("http_status"),
            "body_sha256": item["routes"][0].get("body_sha256"),
        } for item in summary["assignments"]],
    }, indent=2))

if __name__ == "__main__":
    main()
