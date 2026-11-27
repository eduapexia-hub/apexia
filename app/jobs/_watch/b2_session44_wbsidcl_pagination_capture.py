#!/usr/bin/env python3
"""Robots-first read-only capture of WBSIDCL notice-board pages 1–3."""
from __future__ import annotations
import argparse
import datetime as dt
import json
import pathlib
import urllib.parse
from wp_capture_probe import CaptureRunner, origin_key

ASSIGNMENT = {
    "id": "M5-FA-057",
    "slug": "wbsidcl-in",
    "host": "wbsidcl.in",
    "root_url": "https://www.wbsidcl.in/",
    "identity_warning": "Register host is wbsidcl.in; observed page host is www.wbsidcl.in. Preserve host distinction; no canonical alias change.",
    "routes": [
        {"id": "notice-board-page-1", "url": "https://www.wbsidcl.in/index.php/others/downloads/notice-circular", "role": "NOTICE_BOARD_PAGE_1"},
        {"id": "notice-board-page-2", "url": "https://www.wbsidcl.in/index.php/others/downloads/notice-circular?start=10", "role": "NOTICE_BOARD_PAGE_2"},
        {"id": "notice-board-page-3", "url": "https://www.wbsidcl.in/index.php/others/downloads/notice-circular?start=20", "role": "NOTICE_BOARD_PAGE_3"},
        {"id": "consultant-task-force-notice", "url": "https://www.wbsidcl.in/index.php/others/downloads/notice-circular/169-applications-are-hereby-invited-for-the-position-of-consultant-task-force-in-the-msme-t-department-government-of-west-bengal", "role": "RECRUITMENT_NOTICE_DETAIL"},
        {"id": "consultant-task-force-attachment", "url": "https://www.wbsidcl.in/attachments/article/169/MSMET%20Website.pdf", "role": "RECRUITMENT_NOTICE_ATTACHMENT"},
        {"id": "notice-corrigendum-2025", "url": "https://www.wbsidcl.in/index.php/others/downloads/notice-circular/150-corrigendum-on-02-03-2025", "role": "NOTICE_CORRIGENDUM_DETAIL"},
        {"id": "technical-advisor-electrical-notice", "url": "https://www.wbsidcl.in/index.php/others/downloads/notice-circular/112-technical-advisor-electrical", "role": "POTENTIAL_RECRUITMENT_DETAIL"},
        {"id": "technical-advisor-electrical-attachment", "url": "https://www.wbsidcl.in/attachments/article/112/Technical%20Advisor%20%28Electrical%29.pdf", "role": "RECRUITMENT_NOTICE_ATTACHMENT"},
        {"id": "notice-corrigendum-attachment", "url": "https://www.wbsidcl.in/attachments/article/150/Corrigendum%20dated%2002.04.25.pdf", "role": "CORRIGENDUM_ATTACHMENT"},
        {"id": "website-recruitment-page", "url": "https://www.wbsidcl.in/index.php/recruitment", "role": "DEDICATED_RECRUITMENT_PAGE"},
        {"id": "downloads-recruitment-category", "url": "https://www.wbsidcl.in/index.php/others/downloads/recruitment", "role": "RECRUITMENT_DOWNLOADS_CATEGORY"},
        {"id": "retired-officers-engagement-notice", "url": "https://www.wbsidcl.in/index.php/recruitment/421-sb2-4098b-26-27", "role": "RECRUITMENT_NOTICE_DETAIL"},
        {"id": "retired-officers-engagement-attachment", "url": "https://www.wbsidcl.in/attachments/article/421/WBSIDCL_Advertisement_Notice_F.pdf", "role": "RECRUITMENT_NOTICE_ATTACHMENT"},
    ],
}

def build_assignment():
    root_origin = origin_key(ASSIGNMENT["root_url"])
    if root_origin is None or root_origin[0] != "https":
        raise ValueError("WBSIDCL root must be HTTPS")
    assignment = dict(ASSIGNMENT)
    assignment["routes"] = [dict(x) for x in ASSIGNMENT["routes"]]
    for route in assignment["routes"]:
        parsed = urllib.parse.urlsplit(route["url"])
        if parsed.scheme.lower() != "https" or origin_key(route["url"]) != root_origin:
            raise ValueError("all pages must remain on the robots-checked HTTPS origin")
        if parsed.username or parsed.password:
            raise ValueError("credentials in route URLs are prohibited")
    return assignment

def run(output_dir: pathlib.Path, runner_class=CaptureRunner):
    assignment = build_assignment()
    output_dir.mkdir(parents=True, exist_ok=True)
    runner = runner_class(output_dir)
    capture = runner.capture_host(assignment, probe_wordpress=False)
    doc = {
        "schema": "m5-b2-session44-wbsidcl-pagination-capture/1",
        "evidence_class": "DIRECT_PUBLIC_ROBOTS_FIRST_GET_CAPTURE",
        "created_at_utc": dt.datetime.now(dt.timezone.utc).isoformat(),
        "source_register": "M5-FA-057 / Session 31 pagination gap",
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
        "application_submission": "NOT_PERFORMED",
        "canonical_or_assignment_changes": "NONE",
        "capture": capture,
        "limitations": [
            "Pages 1–3 are the pagination range observed in the captured page-1 HTML; this is not a future archive crawl.",
            "A complete page set does not establish that notices are recruitment; each item requires scope classification.",
            "No attachment download, application submission, authentication, cookies, CAPTCHA, TLS bypass, proxy or retry.",
        ],
    }
    (output_dir / "manifest.json").write_text(json.dumps(doc, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    (output_dir / "README.md").write_text(
        "# B2 Session 44 — WBSIDCL notice-board pagination capture\n\n"
        "- M5-FA-057; robots-first same-origin GET of pages 1, 2 and 3.\n"
        "- No WordPress API probes or external-origin navigation.\n"
        "- No attachment download or application submission.\n"
        "- No canonical or assignment change.\n",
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
            "body_length_bytes": x.get("body_length_bytes"), "body_capture_state": x.get("body_capture_state"),
            "final_url": x.get("final_url")
        } for x in doc["capture"].get("routes", [])],
        "canonical_or_assignment_changes": doc["canonical_or_assignment_changes"],
    }, indent=2))

if __name__ == "__main__":
    main()
