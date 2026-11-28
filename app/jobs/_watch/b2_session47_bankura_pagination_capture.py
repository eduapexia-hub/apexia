#!/usr/bin/env python3
"""Robots-first refresh of Bankura recruitment page 1 and the known page-2 discrepancy."""
from __future__ import annotations

import argparse
import datetime as dt
import hashlib
import json
import os
import pathlib
import re
import sys
import urllib.parse

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from wp_capture_probe import CaptureRunner
from reader_table import read_listing

ROOT = pathlib.Path(__file__).resolve().parents[3]
FIXTURES = ROOT / "app/jobs/_tests/m5/fixtures"
ASSIGNMENT = {
    "id": "M5-FA-003",
    "slug": "bankura-gov-in",
    "host": "bankura.gov.in",
    "root_url": "https://bankura.gov.in/",
    "identity_warning": (
        "The canonical host and both exact P4-derived page URLs are same-origin. "
        "The prior page-1 fixture declares 42 pages, while the cached page-2 fixture "
        "has no recognisable table, explicit empty-state message or pagination controls. "
        "Do not infer completeness or retirement."
    ),
    "routes": [
        {"id": "p4-recruitment-page-1", "url": "https://bankura.gov.in/notice_category/recruitment/", "role": "P4_RECRUITMENT_LISTING_PAGE_1"},
        {"id": "p4-recruitment-page-2", "url": "https://bankura.gov.in/notice_category/recruitment/page/2/", "role": "KNOWN_PAGINATION_DISCREPANCY_PAGE_2"},
    ],
}

def build_assignment(route_urls=None) -> dict:
    routes = route_urls or [r["url"] for r in ASSIGNMENT["routes"]]
    if len(routes) != 2:
        raise ValueError("exactly the known page-1 and page-2 routes are allowed")
    for route in routes:
        parsed = urllib.parse.urlsplit(route)
        if parsed.scheme != "https" or parsed.hostname != ASSIGNMENT["host"]:
            raise ValueError("Bankura capture routes must remain HTTPS and same-host")
        if parsed.username is not None or parsed.password is not None:
            raise ValueError("credentials in route URL are prohibited")
    assignment = dict(ASSIGNMENT)
    assignment["routes"] = [
        dict(ASSIGNMENT["routes"][i], url=routes[i]) for i in range(2)
    ]
    return assignment

def fixture_observation(name: str, url: str) -> dict:
    path = FIXTURES / name
    body = path.read_bytes()
    text = body.decode("utf-8", errors="replace")
    parsed = read_listing(text, url)
    count_match = re.search(r'<li class="count">([^<]+)</li>', text, flags=re.I)
    page_links = re.findall(r'<div class="pegination"[^>]*>[\s\S]*?</div>', text, flags=re.I)
    hrefs = re.findall(r'href="([^"]+)"', page_links[0], flags=re.I) if page_links else []
    return {
        "fixture": str(path.relative_to(ROOT)),
        "sha256": hashlib.sha256(body).hexdigest(),
        "bytes": len(body),
        "reader_state": parsed["state"],
        "reader_reason": parsed["reason"],
        "reader_items": len(parsed["items"]),
        "reader_row_errors": len(parsed["row_errors"]),
        "page_label": count_match.group(1).strip() if count_match else None,
        "pagination_control_present": bool(page_links),
        "pagination_hrefs": hrefs,
        "interpretation": "cached fixture only; not a fresh live capture",
    }

def run(output_dir: pathlib.Path, runner_class=CaptureRunner) -> dict:
    assignment = build_assignment()
    output_dir.mkdir(parents=True, exist_ok=True)
    runner = runner_class(output_dir)
    captured = runner.capture_host(assignment, probe_wordpress=False)
    for route in captured["routes"]:
        body_path = route.get("body_path")
        if route.get("body_capture_state") == "COMPLETE" and body_path:
            path = output_dir / body_path
            html = path.read_text(encoding="utf-8", errors="replace")
            parsed = read_listing(html, route["url"])
            count_match = re.search(r'<li class="count">([^<]+)</li>', html, flags=re.I)
            page_links = re.findall(r'<div class="pegination"[^>]*>[\s\S]*?</div>', html, flags=re.I)
            hrefs = re.findall(r'href="([^"]+)"', page_links[0], flags=re.I) if page_links else []
            route["reader_observation"] = {
                "state": parsed["state"],
                "items": len(parsed["items"]),
                "row_errors": len(parsed["row_errors"]),
                "page_label": count_match.group(1).strip() if count_match else None,
                "pagination_control_present": bool(page_links),
                "pagination_hrefs": hrefs,
                "interpretation": "one captured page only; no full pagination completeness claim",
            }
        else:
            route["reader_observation"] = {"state": "NOT_AVAILABLE", "reason": "route not fetched or body not saved"}

    summary = {
        "schema": "m5-b2-session47-bankura-page1-page2-capture/1",
        "evidence_class": "DIRECT_PUBLIC_ROBOTS_FIRST_GET_CAPTURE",
        "created_at_utc": dt.datetime.now(dt.timezone.utc).isoformat(),
        "github_run_id": os.environ.get("GITHUB_RUN_ID"),
        "source_register": "B2_ROW_LEVEL_ROUTE_ADJUDICATION_SESSION30.csv / M5-FA-003",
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
        "cached_fixture_observations": [
            fixture_observation("s3waas_bankura_recruitment.html", assignment["routes"][0]["url"]),
            fixture_observation("s3waas_bankura_recruitment_page2.html", assignment["routes"][1]["url"]),
        ],
        "assignments": [captured],
        "limitations": [
            "Only page 1 and the known page-2 URL are requested; no crawl of all 42 declared pages.",
            "A page-1 42-page label is not proof that all 42 pages exist or are reachable.",
            "An unrecognised/empty-looking page 2 is not accepted as an explicit empty state.",
            "No external-origin attachments or CDN links are fetched.",
            "No WordPress API, authentication, cookies, form submission, retry, proxy or TLS bypass.",
            "No canonical promotion or production reader acceptance is performed.",
        ],
    }
    (output_dir / "manifest.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    readme = [
        "# B2 Session 47 — Bankura page-1/page-2 pagination discrepancy", "",
        "- M5-FA-003; exact page 1 and known page 2 routes only; robots-first same-origin HTTPS GET.",
        "- The cached page-1 fixture declares Page 1 of 42 and links page 2; cached page 2 is EMPTY by header-only table, with no explicit empty message or pagination controls.",
        "- No 42-page crawl, external attachment/CDN fetch, WordPress API probe or application submission.",
        "- Capture is evidence only; no pagination-completeness claim or canonical/assignment change.", "",
        "Review robots response, both route outcomes, reader observations and hashes before adjudication.",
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
    a = summary["assignments"][0]
    print(json.dumps({
        "assignment_id": a["assignment_id"],
        "robots_state": a["robots"].get("state"),
        "robots_status": a["robots"].get("http_status"),
        "routes": [{
            "url": x.get("url"), "state": x.get("state"),
            "http_status": x.get("http_status"),
            "body_sha256": x.get("body_sha256"),
            "reader_observation": x.get("reader_observation"),
        } for x in a["routes"]],
        "requests_total": summary["requests_total"],
        "output_dir": str(destination),
    }, indent=2))

if __name__ == "__main__":
    main()
