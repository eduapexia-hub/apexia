#!/usr/bin/env python3
"""Robots-first, read-only capture of B2-C baseline-only route candidates.

Only exact URLs already present in the B2-C register are used. When the P4
route is blank, the exact historical entry URL may be captured as a root-only
lead and is never relabelled as a recovered P4 route. M5-FA-023 is excluded
until its identity/host conflict is separately resolved.
"""
from __future__ import annotations

import argparse
import csv
import datetime as dt
import json
import pathlib
import urllib.parse

from wp_capture_probe import CaptureRunner, origin_key

ROOT = pathlib.Path(__file__).resolve().parents[3]
DEFAULT_INPUT = ROOT / "docs/project-control/evidence/B2-C-ROUTE-PAGINATION/B2C_ROUTE_PAGINATION_LIFECYCLE_REGISTER.csv"
EXPECTED_IDS = {
    "M5-FA-002", "M5-FA-005", "M5-FA-013", "M5-FA-021", "M5-FA-022",
    "M5-FA-032", "M5-FA-033", "M5-FA-034", "M5-FA-037", "M5-FA-038",
    "M5-FA-049", "M5-FA-050", "M5-FA-051",
}
HELD_IDS = {"M5-FA-023"}
OVERLAY = ROOT / "docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/B2_ROUTE_ADJUDICATION_CUMULATIVE_OVERLAY_SESSION49.csv"


def read_register(path: pathlib.Path) -> list[dict[str, str]]:
    with path.open("r", encoding="utf-8-sig", newline="") as handle:
        return list(csv.DictReader(handle))


def build_assignment(row: dict[str, str], slug: str) -> dict:
    record_id = row.get("record_id", "").strip()
    if record_id in HELD_IDS:
        raise ValueError(f"{record_id}: identity/host conflict hold; capture prohibited")
    p4_url = (row.get("p4_listing_route") or "").strip()
    historical_url = (row.get("historical_entry_route") or "").strip()
    if p4_url:
        route_url = p4_url
        role = "EXACT_P4_ROUTE_CANDIDATE"
        p4_exact = True
    else:
        route_url = historical_url
        role = "HISTORICAL_ENTRY_ROOT_ONLY_NOT_P4"
        p4_exact = False
    parsed = urllib.parse.urlsplit(route_url)
    if origin_key(route_url) is None or not parsed.hostname:
        raise ValueError(f"{record_id}: exact source URL is missing or invalid")
    if parsed.username is not None or parsed.password is not None:
        raise ValueError(f"{record_id}: credentials in URL are prohibited")
    origin = urllib.parse.urlunsplit((parsed.scheme.lower(), parsed.netloc, "/", "", ""))
    canonical_host = (row.get("canonical_host") or "").strip().lower()
    if not canonical_host:
        raise ValueError(f"{record_id}: canonical host is missing")
    if not slug.strip():
        raise ValueError(f"{record_id}: canonical slug is missing from the Session49 overlay")
    warning = (
        f"Canonical register host={canonical_host}; captured URL host={parsed.hostname.lower()}. "
        "No host/alias merge or route promotion is implied. "
        + ("P4 URL is exact register value." if p4_exact else
           "P4 URL is blank; this is only the exact historical entry root, not a reconstructed P4 route.")
    )
    return {
        "id": record_id,
        "slug": slug,
        "host": canonical_host,
        "root_url": origin,
        "identity_warning": warning,
        "capture_role": role,
        "p4_route_exact": p4_exact,
        "routes": [{"id": "b2c-exact-route", "url": route_url, "role": role}],
    }


def load_assignments(path: pathlib.Path) -> list[tuple[dict, dict]]:
    rows = read_register(path)
    overlay = read_register(OVERLAY)
    slug_by_id = {row.get("record_id", "").strip(): row.get("slug", "").strip() for row in overlay}
    selected = [
        row for row in rows
        if row.get("evidence_overlay_status") == "BASELINE_ONLY"
        and row.get("record_id") not in HELD_IDS
    ]
    ids = [row.get("record_id", "").strip() for row in selected]
    if len(ids) != len(EXPECTED_IDS) or set(ids) != EXPECTED_IDS:
        raise ValueError(
            f"expected exact baseline-only candidate IDs {sorted(EXPECTED_IDS)}; got {sorted(ids)}"
        )
    result = []
    for row in selected:
        assignment = build_assignment(row, slug_by_id.get(row.get("record_id", "").strip(), ""))
        result.append((row, assignment))
    return result


def run(input_path: pathlib.Path, output_dir: pathlib.Path, runner_class=CaptureRunner) -> dict:
    selected = load_assignments(input_path)
    output_dir.mkdir(parents=True, exist_ok=True)
    runner = runner_class(output_dir)
    results = []
    for row, assignment in selected:
        capture = runner.capture_host(assignment, probe_wordpress=False)
        capture.update({
            "authority_name": row.get("authority_name"),
            "canonical_host_from_b2c_register": row.get("canonical_host"),
            "historical_entry_route_from_register": row.get("historical_entry_route"),
            "p4_listing_route_from_register": row.get("p4_listing_route"),
            "capture_role": assignment["capture_role"],
            "p4_route_exact": assignment["p4_route_exact"],
            "source_register": str(input_path),
            "interpretation": (
                "Robots-first public GET evidence only. No identity, recruitment, lifecycle, "
                "pagination, parser, reader, canonical or assignment acceptance is implied."
            ),
        })
        results.append(capture)

    summary = {
        "schema": "m5-b2c-baseline-route-captures/1",
        "evidence_class": "DIRECT_PUBLIC_ROBOTS_FIRST_GET_CAPTURE",
        "created_at_utc": dt.datetime.now(dt.timezone.utc).isoformat(),
        "source_register": str(input_path),
        "slug_source_register": str(OVERLAY),
        "candidate_count": len(selected),
        "held_identity_conflict_ids": sorted(HELD_IDS),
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
        "robots_policy": "robots.txt fetched first; 401/403 denied; unknown/unavailable fails closed; 404/410 treated as no published rules by the existing runner",
        "route_url_policy": "exact P4 URL where present; otherwise exact historical entry root only; no URL reconstruction",
        "canonical_or_assignment_changes": "NONE",
        "assignments": results,
        "limitations": [
            "Only 13 baseline-only rows are captured; M5-FA-023 is held for identity/host adjudication.",
            "A historical entry root used as a fallback is not a recovered P4 listing route.",
            "A 200 response does not establish recruitment relevance, authority ownership or lifecycle.",
            "A robots block, timeout, HTTP error or empty body is not evidence that a route is absent or retired.",
            "Cross-origin redirects are blocked; no alternate origin is followed.",
            "No WordPress API, authentication, cookies, forms, CAPTCHA, proxy, TLS bypass or retry.",
            "No notice parsing, pagination crawl, canonical promotion or reader acceptance is performed.",
        ],
    }
    (output_dir / "manifest.json").write_text(
        json.dumps(summary, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    readme = [
        "# B2-C baseline-only route captures", "",
        f"- Baseline-only candidates: {len(selected)}",
        f"- HTTP requests: {runner.requests}",
        "- Robots-first public GET; verified TLS; environment proxies disabled.",
        "- One attempt per URL; same-origin redirects only; WordPress API disabled.",
        "- Exact P4 URL where present; otherwise exact historical entry root only.",
        "- M5-FA-023 excluded due unresolved identity/host conflict.",
        "- Capture results are evidence only; no route/lifecycle/pagination acceptance.",
        "- Canonical and assignment data were not changed.", "",
        "Review manifest, robots response, redirect chain and each saved body before adjudication.",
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
            "robots_state": item["robots"].get("state"),
            "robots_http_status": item["robots"].get("http_status"),
            "route_states": [{
                "route_id": route.get("route_id"),
                "state": route.get("state"),
                "http_status": route.get("http_status"),
                "body_sha256": route.get("body_sha256"),
            } for route in item["routes"]],
        } for item in summary["assignments"]],
    }, indent=2))


if __name__ == "__main__":
    main()
