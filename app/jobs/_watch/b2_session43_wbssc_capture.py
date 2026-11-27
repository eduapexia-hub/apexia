#!/usr/bin/env python3
"""Robots-first read-only capture of WBSSC recruitment landing page and selected notices."""
from __future__ import annotations
import argparse
import datetime as dt
import json
import pathlib
import urllib.parse
from wp_capture_probe import CaptureRunner, origin_key

ASSIGNMENT = {
    "id": "M5-FA-062",
    "slug": "westbengalssc-com",
    "host": "westbengalssc.com",
    "root_url": "https://www.westbengalssc.com/",
    "identity_warning": (
        "Register host is westbengalssc.com; observed first-party route host is "
        "www.westbengalssc.com. Preserve distinction; no canonical alias change. "
        "Old-site and helpdesk hosts are external and excluded."
    ),
    "routes": [
        {"id": "p4-recruitment-listing", "url": "https://www.westbengalssc.com/otr/recruitment/", "role": "P4_RECRUITMENT_LANDING_PAGE"},
        {"id": "revised-preliminary-list-ix-x", "url": "https://www.westbengalssc.com/otr/downloads/notice/Notice_RevisedPriliminaryList_IX-X_2ndSLSTAT2025_12_Oct_2026_merged.pdf", "role": "OFFICIAL_NOTICE_PDF"},
        {"id": "provisional-panel-waiting-list-xi-xii", "url": "https://www.westbengalssc.com/otr/downloads/notice/Notice_21.01.26.pdf", "role": "OFFICIAL_NOTICE_PDF"},
        {"id": "scribe-form-nts-2025", "url": "https://www.westbengalssc.com/otr/downloads/notice/Public%20Notice%20-%20Scribe%20Form%20-%201st%20SLST-NTS%202025%20Dated%20-%2017022026.pdf", "role": "OFFICIAL_NOTICE_PDF"},
    ],
}

def build_assignment():
    root_origin = origin_key(ASSIGNMENT["root_url"])
    if root_origin is None or root_origin[0] != "https":
        raise ValueError("WBSSC root must be HTTPS")
    assignment = dict(ASSIGNMENT)
    assignment["routes"] = [dict(x) for x in ASSIGNMENT["routes"]]
    for route in assignment["routes"]:
        parsed = urllib.parse.urlsplit(route["url"])
        if parsed.scheme.lower() != "https" or origin_key(route["url"]) != root_origin:
            raise ValueError("all WBSSC capture routes must remain on the robots-checked HTTPS origin")
        if parsed.username or parsed.password:
            raise ValueError("credentials in route URLs are prohibited")
    return assignment

def run(output_dir: pathlib.Path, runner_class=CaptureRunner):
    assignment = build_assignment()
    output_dir.mkdir(parents=True, exist_ok=True)
    runner = runner_class(output_dir)
    capture = runner.capture_host(assignment, probe_wordpress=False)
    doc = {
        "schema": "m5-b2-session43-wbssc-capture/1",
        "evidence_class": "DIRECT_PUBLIC_ROBOTS_FIRST_GET_CAPTURE",
        "created_at_utc": dt.datetime.now(dt.timezone.utc).isoformat(),
        "source_register": "M5-FA-062 / Session 31 route capture review",
        "assignment": assignment,
        "runner": "existing app/jobs/_watch/wp_capture_probe.py CaptureRunner",
        "tls_verification": "urllib_default_verification_enabled",
        "proxy_policy": "environment_proxies_disabled",
        "timeouts_seconds": 20,
        "max_body_bytes": 2 * 1024 * 1024,
        "minimum_interval_seconds_between_requests": 1.05,
        "retry_policy": "one_attempt_per_url_no_retry",
        "robots_policy": "robots.txt fetched first; 401/403 denied; unavailable/unknown fails closed; 404/410 treated as no published rules",
        "wordpress_api_probes": "DISABLED",
        "redirect_policy": "same_origin_only; cross_origin_redirect_blocked",
        "external_hosts_not_fetched": ["old.westbengalssc.com", "wbsschelpdesk.com"],
        "application_submission": "NOT_PERFORMED",
        "canonical_or_assignment_changes": "NONE",
        "capture": capture,
        "limitations": [
            "Selected notices are not a complete archive or pagination crawl.",
            "A fetched PDF is evidence of a notice document, not proof of a currently open vacancy.",
            "Old-site and helpdesk external hosts are deliberately excluded.",
            "No authentication, cookies, form submission, CAPTCHA, TLS bypass, proxy or retry.",
            "No WordPress API probes or application submissions.",
        ],
    }
    (output_dir / "manifest.json").write_text(json.dumps(doc, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    (output_dir / "README.md").write_text(
        "# B2 Session 43 — WBSSC robots-first route and notice capture\n\n"
        "- M5-FA-062; exact P4 recruitment route plus three selected first-party PDFs.\n"
        "- robots.txt fetched first; same-origin HTTPS GET only; no WordPress probes.\n"
        "- old.westbengalssc.com and wbsschelpdesk.com were not fetched.\n"
        "- No application submission, canonical/assignment change or reader acceptance.\n",
        encoding="utf-8")
    return doc

def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output-dir", required=True)
    args = parser.parse_args(argv)
    target = pathlib.Path(args.output_dir)
    if target.exists() and any(target.iterdir()):
        raise SystemExit("Refusing to overwrite non-empty evidence directory")
    doc = run(target)
    print(json.dumps({
        "assignment_id": doc["capture"].get("assignment_id"),
        "robots": doc["capture"].get("robots"),
        "routes": [{
            "route_id": x.get("route_id"), "state": x.get("state"),
            "http_status": x.get("http_status"), "body_sha256": x.get("body_sha256"),
            "body_length_bytes": x.get("body_length_bytes"),
            "body_capture_state": x.get("body_capture_state"), "final_url": x.get("final_url")
        } for x in doc["capture"].get("routes", [])],
        "external_hosts_not_fetched": doc["external_hosts_not_fetched"],
        "canonical_or_assignment_changes": doc["canonical_or_assignment_changes"],
    }, indent=2))

if __name__ == "__main__":
    main()
