#!/usr/bin/env python3
"""Robots-first, read-only first-party WBSETCL career and REC/2026/04 capture.

Evidence capture only. It does not submit applications, fetch the third-party
DigiAlm form, classify notices, accept a reader, or modify canonical data.
"""
from __future__ import annotations

import argparse
import datetime as dt
import json
import pathlib
import urllib.parse

from wp_capture_probe import CaptureRunner, origin_key

ASSIGNMENT = {
    "id": "M5-FA-055",
    "slug": "wbsetcl-in",
    "host": "wbsetcl.in",
    "root_url": "https://www.wbsetcl.in/",
    "identity_warning": (
        "Canonical register host is wbsetcl.in; the verified first-party Career page "
        "uses www.wbsetcl.in. Preserve this www/bare-host distinction; this capture "
        "does not authorize a canonical alias or host rewrite."
    ),
    "routes": [
        {
            "id": "career-listing",
            "url": "https://www.wbsetcl.in/career.php",
            "role": "FIRST_PARTY_CAREER_LISTING",
        },
        {
            "id": "rec-2026-04-notification",
            "url": "https://www.wbsetcl.in/career/REC_2026_04_Empl._Notification_2026_11_23.pdf",
            "role": "FIRST_PARTY_RECRUITMENT_NOTIFICATION",
        },
    ],
}

def build_assignment() -> dict:
    root_origin = origin_key(ASSIGNMENT["root_url"])
    if root_origin is None or root_origin[0] != "https":
        raise ValueError("WBSETCL root must be an absolute HTTPS origin")
    result = dict(ASSIGNMENT)
    result["routes"] = [dict(route) for route in ASSIGNMENT["routes"]]
    for route in result["routes"]:
        parsed = urllib.parse.urlsplit(route["url"])
        if parsed.scheme.lower() != "https" or origin_key(route["url"]) != root_origin:
            raise ValueError("all captured routes must be HTTPS and same-origin with robots root")
        if parsed.username is not None or parsed.password is not None:
            raise ValueError("credentials in route URLs are prohibited")
    return result

def run(output_dir: pathlib.Path, runner_class=CaptureRunner) -> dict:
    assignment = build_assignment()
    output_dir.mkdir(parents=True, exist_ok=True)
    runner = runner_class(output_dir)
    captured = runner.capture_host(assignment, probe_wordpress=False)
    routes = captured.get("routes", [])
    summary = {
        "schema": "m5-b2-session39-wbsetcl-capture/1",
        "evidence_class": "DIRECT_PUBLIC_ROBOTS_FIRST_GET_CAPTURE",
        "created_at_utc": dt.datetime.now(dt.timezone.utc).isoformat(),
        "source_register": "M5-FA-055 / Session 38 source recheck",
        "assignment": assignment,
        "runner": "existing app/jobs/_watch/wp_capture_probe.py CaptureRunner",
        "user_agent": "ApexiaM5SourceCapture/1.0 (+https://github.com/eduapexia-hub/apexia)",
        "tls_verification": "urllib_default_verification_enabled",
        "proxy_policy": "environment_proxies_disabled",
        "timeouts_seconds": 20,
        "max_body_bytes": 2 * 1024 * 1024,
        "minimum_interval_seconds_between_requests": 1.05,
        "retry_policy": "one_attempt_per_url_no_retry",
        "robots_policy": "robots.txt fetched first; 401/403 denied; unavailable/unknown fails closed; 404/410 treated as no published rules by existing runner",
        "wordpress_api_probes": "DISABLED",
        "redirect_policy": "same_origin_only; cross_origin_redirect_blocked",
        "third_party_application_portal": "NOT_FETCHED; external DigiAlm origin deliberately excluded",
        "canonical_or_assignment_changes": "NONE",
        "capture": captured,
        "limitations": [
            "A 200 response does not establish recruitment scope, completeness or reader acceptance.",
            "Robots denial, timeout, HTTP error or empty body is not evidence that the route is retired.",
            "Cross-origin redirects are blocked; no second-origin route is followed.",
            "No WordPress API, authentication, cookies, form submission, CAPTCHA, proxy, TLS bypass or retry.",
            "No application form submission, vacancy parsing, pagination crawl or canonical promotion.",
            "The 2 MiB response limit may truncate large bodies and is recorded by the runner.",
        ],
    }
    (output_dir / "manifest.json").write_text(
        json.dumps(summary, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    readme = [
        "# B2 Session 39 — WBSETCL first-party recruitment capture", "",
        "- Assignment: M5-FA-055 (WBSETCL).",
        "- Routes: career.php and first-party REC/2026/04 PDF.",
        "- Robots-first public GET; verified TLS; proxies disabled; same-origin redirects only.",
        "- No WordPress API probes; no third-party DigiAlm fetch; no form submission.",
        "- Capture is evidence only, not vacancy parser or reader acceptance.",
        "- Canonical and assignment data were not changed.", "",
        "Review manifest, robots response, route status, body hashes and truncation fields before adjudication.",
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
    print(json.dumps({
        "assignment_id": summary["capture"].get("assignment_id"),
        "robots_status": summary["capture"].get("robots", {}).get("http_status"),
        "robots_state": summary["capture"].get("robots", {}).get("state"),
        "routes": [{
            "route_id": route.get("route_id"),
            "state": route.get("state"),
            "http_status": route.get("http_status"),
            "body_sha256": route.get("body_sha256"),
            "body_capture_state": route.get("body_capture_state"),
            "final_url": route.get("final_url"),
        } for route in summary["capture"].get("routes", [])],
        "requests": summary["capture"].get("request_count"),
        "canonical_or_assignment_changes": summary["canonical_or_assignment_changes"],
    }, indent=2))

if __name__ == "__main__":
    main()
