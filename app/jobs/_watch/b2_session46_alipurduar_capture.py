#!/usr/bin/env python3
"""Robots-first refresh of the Alipurduar district recruitment listing route."""
from __future__ import annotations

import argparse
import datetime as dt
import json
import os
import pathlib
import urllib.parse

from wp_capture_probe import CaptureRunner

ASSIGNMENT = {
    "id": "M5-FA-001",
    "slug": "alipurduar-gov-in",
    "host": "alipurduar.gov.in",
    "root_url": "https://alipurduar.gov.in/",
    "identity_warning": (
        "Canonical register host and P4 route host are both alipurduar.gov.in. "
        "This is a fresh route observation only; it does not independently establish "
        "legal identity, route ownership, recruitment completeness or reader acceptance."
    ),
    "routes": [{
        "id": "p4-recruitment-route",
        "url": "https://alipurduar.gov.in/notice_category/recruitment/",
        "role": "HISTORICAL_P4_RECRUITMENT_ROUTE_FRESH_RECHECK",
    }],
}

def build_assignment(route_url: str | None = None) -> dict:
    route = route_url or ASSIGNMENT["routes"][0]["url"]
    parsed = urllib.parse.urlsplit(route)
    if parsed.scheme != "https" or parsed.hostname != ASSIGNMENT["host"]:
        raise ValueError("Alipurduar route must remain HTTPS and same-host as the canonical register")
    if parsed.username is not None or parsed.password is not None:
        raise ValueError("credentials in route URL are prohibited")
    assignment = dict(ASSIGNMENT)
    assignment["routes"] = [dict(ASSIGNMENT["routes"][0], url=route)]
    return assignment

def run(output_dir: pathlib.Path, runner_class=CaptureRunner) -> dict:
    assignment = build_assignment()
    output_dir.mkdir(parents=True, exist_ok=True)
    runner = runner_class(output_dir)
    captured = runner.capture_host(assignment, probe_wordpress=False)
    captured.update({
        "authority_name": "Alipurduar district",
        "historical_entry_route": "https://alipurduar.gov.in/",
        "p4_listing_route_from_register": assignment["routes"][0]["url"],
        "prior_route_adjudication": "OFFICIAL_RECRUITMENT_ROUTE; EMPTY_STATE_IN_CACHED_SOURCE",
        "prior_qualification": "P4 sample count=5 conflicts with later empty cached page; empty snapshot is not negative evidence.",
        "capture_interpretation": (
            "Fresh response evidence only. Reconcile with the prior five-item P4 sample, "
            "notice rows, dates, pagination and terminal state. Do not infer that an empty "
            "response means the route is retired or that recruitment is absent."
        ),
    })
    summary = {
        "schema": "m5-b2-session46-alipurduar-route-capture/1",
        "evidence_class": "DIRECT_PUBLIC_ROBOTS_FIRST_GET_CAPTURE",
        "created_at_utc": dt.datetime.now(dt.timezone.utc).isoformat(),
        "github_run_id": os.environ.get("GITHUB_RUN_ID"),
        "source_register": "B2_ROW_LEVEL_ROUTE_ADJUDICATION_SESSION30.csv / M5-FA-001",
        "runner": "existing app/jobs/_watch/wp_capture_probe.py CaptureRunner",
        "tls_verification": "urllib_default_verification_enabled",
        "proxy_policy": "environment_proxies_disabled",
        "timeouts_seconds": 20,
        "max_body_bytes": 2 * 1024 * 1024,
        "retry_policy": "one_attempt_per_url_no_retry",
        "wordpress_api_probes": "DISABLED",
        "redirect_policy": "same_origin_only; cross_origin_redirect_blocked",
        "robots_policy": "robots.txt fetched first; 401/403 denied; unavailable/unknown fails closed; 404/410 treated as no published rules",
        "canonical_or_assignment_changes": "NONE",
        "requests_total": runner.requests,
        "assignments": [captured],
        "limitations": [
            "Capture is a fresh snapshot, not proof of historical archive completeness.",
            "A 200 response or empty page does not establish recruitment role, vacancy status or route completeness.",
            "A robots block, timeout or HTTP error is not evidence that the route is retired.",
            "No external-origin redirect, WordPress API probe, authentication, cookie, form submission, retry, proxy or TLS bypass is used.",
            "No notice parsing, classification, pagination traversal or canonical promotion is performed.",
        ],
    }
    (output_dir / "manifest.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    readme = [
        "# B2 Session 46 — Alipurduar recruitment route refresh", "",
        "- M5-FA-001; exact P4 route; robots-first same-origin HTTPS GET.",
        "- No WordPress API probes, external-origin navigation or application submission.",
        "- One attempt per URL; verified TLS; environment proxies disabled; 2 MiB body cap.",
        "- Capture result is evidence only; compare against the earlier P4 five-item sample.",
        "- No canonical or assignment change.", "",
        "Review manifest, robots response and route response before adjudication.",
    ]
    (output_dir / "README.md").write_text("\n".join(readme) + "\n", encoding="utf-8")
    return summary

def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output-dir", required=True)
    args = parser.parse_args(argv)
    destination = pathlib.Path(args.output_dir)
    if destination.exists() and any(destination.iterdir()):
        raise SystemExit("Refusing to overwrite non-empty evidence directory: " + str(destination))
    summary = run(destination)
    assignment = summary["assignments"][0]
    route = assignment["routes"][0]
    print(json.dumps({
        "assignment_id": assignment["assignment_id"],
        "robots_state": assignment["robots"].get("state"),
        "robots_status": assignment["robots"].get("http_status"),
        "route_state": route.get("state"),
        "route_status": route.get("http_status"),
        "route_body_sha256": route.get("body_sha256"),
        "requests_total": summary["requests_total"],
        "output_dir": str(destination),
    }, indent=2))

if __name__ == "__main__":
    main()
