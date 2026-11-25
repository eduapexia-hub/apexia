#!/usr/bin/env python3
"""Capture a small set of reconstructed custom-HTML/ASP-JSP listing candidates.

Public GET only. The shared capture runner checks robots.txt first, follows only same-origin
redirects, verifies TLS, disables environment proxies, makes one attempt and caps saved bodies.
This script deliberately does not request /wp-json or any API endpoint. It collects evidence only;
it does not verify the host-family crosswalk or publish a reader profile.
"""
from __future__ import annotations

import argparse
import datetime as dt
import json
import pathlib
import urllib.parse

from wp_capture_probe import CaptureRunner, origin_key, same_origin

ASSIGNMENTS = [
    {
        "id": "M5-FA-038", "slug": "wbcsc-org-in", "host": "wbcsc.org.in",
        "root_url": "https://wbcsc.org.in/",
        "source_family_label_from_reconstructed_register": "custom-asp-jsp",
        "identity_warning": "P4-reconstructed host/family/route; CF-M5-07 remains open.",
        "routes": [{"id": "notice-board-p4",
                    "url": "https://wbcsc.org.in/wbcsc/NoticeBoard.aspx",
                    "role": "p4-listed-notice-board-candidate"}],
    },
    {
        "id": "M5-FA-033", "slug": "shg-wbscl-in", "host": "shg.wbscl.in",
        "root_url": "https://shg.wbscl.in/",
        "source_family_label_from_reconstructed_register": "custom-html",
        "identity_warning": "P4-reconstructed host/family/route; CF-M5-07 remains open.",
        "routes": [{"id": "recruitments-p4",
                    "url": "https://shg.wbscl.in/home/recruitments",
                    "role": "p4-listed-recruitment-route-candidate"}],
    },
    {
        "id": "M5-FA-034", "slug": "siligurismc-in", "host": "siligurismc.in",
        "root_url": "https://siligurismc.in/",
        "source_family_label_from_reconstructed_register": "custom-asp-jsp",
        "identity_warning": "P4-reconstructed host/family/route; CF-M5-07 remains open.",
        "routes": [{"id": "recruitments-p4",
                    "url": "https://siligurismc.in/recruitments.php",
                    "role": "p4-listed-recruitment-route-candidate"}],
    },
    {
        "id": "M5-FA-051", "slug": "wbmsc-gov-in", "host": "wbmsc.gov.in",
        "root_url": "https://wbmsc.gov.in/",
        "source_family_label_from_reconstructed_register": "custom-asp-jsp",
        "identity_warning": "P4-reconstructed host/family/route; CF-M5-07 remains open.",
        "routes": [{"id": "recruitment-notice-p4",
                    "url": "https://wbmsc.gov.in/recruitment-notice.php",
                    "role": "p4-listed-recruitment-route-candidate"}],
    },
]


def validate_assignments(assignments=None):
    """Reject ambiguous/off-origin config before any network request."""
    entries = ASSIGNMENTS if assignments is None else assignments
    if not isinstance(entries, list) or not entries:
        raise ValueError("custom assignment list must be non-empty")
    ids, slugs, hosts = set(), set(), set()
    for assignment in entries:
        if not isinstance(assignment, dict):
            raise ValueError("assignment must be an object")
        required = ("id", "slug", "host", "root_url", "routes")
        if any(not isinstance(assignment.get(key), str) or not assignment[key].strip()
               for key in required[:-1]):
            raise ValueError("assignment identity fields must be non-empty strings")
        if assignment["id"] in ids or assignment["slug"] in slugs or assignment["host"].lower() in hosts:
            raise ValueError("duplicate assignment id, slug or host")
        ids.add(assignment["id"])
        slugs.add(assignment["slug"])
        hosts.add(assignment["host"].lower())
        root = assignment["root_url"]
        root_origin = origin_key(root)
        parsed_root = urllib.parse.urlsplit(root)
        if root_origin is None or parsed_root.hostname is None:
            raise ValueError("invalid root URL")
        if parsed_root.hostname.lower() != assignment["host"].lower():
            raise ValueError("root URL host differs from register host")
        if parsed_root.path not in ("", "/") or parsed_root.query or parsed_root.fragment:
            raise ValueError("root_url must be an origin root")
        routes = assignment["routes"]
        if not isinstance(routes, list) or not routes:
            raise ValueError("assignment must define at least one route")
        route_ids = set()
        for route in routes:
            if not isinstance(route, dict):
                raise ValueError("route must be an object")
            if not all(isinstance(route.get(key), str) and route[key].strip()
                       for key in ("id", "url", "role")):
                raise ValueError("route id, URL and role must be non-empty strings")
            if route["id"] in route_ids:
                raise ValueError("duplicate route id")
            route_ids.add(route["id"])
            if not same_origin(route["url"], root):
                raise ValueError("route is not same-origin with the declared root")
            route_host = urllib.parse.urlsplit(route["url"]).hostname
            if not route_host or route_host.lower() != assignment["host"].lower():
                raise ValueError("route hostname differs from register host")
    return entries


def run(output_dir: pathlib.Path) -> dict:
    assignments = validate_assignments()
    output_dir.mkdir(parents=True, exist_ok=True)
    runner = CaptureRunner(output_dir)
    results = [
        runner.capture_host(assignment, probe_wordpress=False)
        for assignment in assignments
    ]
    summary = {
        "schema": "m5-custom-host-source-captures/1",
        "evidence_class": "DIRECT_PUBLIC_GET_CAPTURE",
        "created_at_utc": dt.datetime.now(dt.timezone.utc).isoformat(),
        "runner": "CaptureRunner / Python standard library urllib",
        "user_agent": "ApexiaM5SourceCapture/1.0 (+https://github.com/eduapexia-hub/apexia)",
        "tls_verification": "enabled_default_context",
        "proxy_policy": "environment_proxies_disabled",
        "timeouts_seconds": 20,
        "max_body_bytes": 2 * 1024 * 1024,
        "minimum_interval_seconds_between_requests": 1.05,
        "retry_policy": "one_attempt_per_url_no_retry",
        "wordpress_api_probes": "DISABLED",
        "requests_total": runner.requests,
        "assignments": results,
        "important": [
            "This is a capture of a P4-reconstructed candidate, not a final family/canonical-route adjudication.",
            "Robots is fetched before the listed route; unavailable or disallowed robots results in a fail-closed skip.",
            "Only same-origin redirects are followed; cross-origin redirects are blocked.",
            "Bodies are the exact bytes received before decoding and have SHA-256 values in the manifest.",
            "No authentication, cookies, form submission, WordPress API probe, proxy, TLS bypass or retry is used.",
            "Capture evidence alone does not verify a parser profile or permit public notice publication.",
        ],
    }
    (output_dir / "manifest.json").write_text(
        json.dumps(summary, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    readme = [
        "# M5 custom-host source capture",
        "",
        "A small batch of public listing candidates from the reconstructed P4 register.",
        "Evidence only: this does not adjudicate the 62-host family/canonical-route crosswalk.",
        "Review robots decision, route status, identity warning and exact response SHA-256 before making a fixture.",
        "No WordPress API, login, cookies, forms, CAPTCHA, proxy, TLS bypass, off-origin redirects or retries.",
        "",
        "Assignments: " + str(len(results)),
        "HTTP requests: " + str(runner.requests),
    ]
    (output_dir / "README.md").write_text("\n".join(readme) + "\n", encoding="utf-8")
    return summary


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output-dir", required=True,
                        help="Evidence output directory inside the repository")
    args = parser.parse_args(argv)
    destination = pathlib.Path(args.output_dir)
    if destination.exists() and any(destination.iterdir()):
        raise SystemExit("Refusing to overwrite a non-empty output directory: " + str(destination))
    summary = run(destination)
    print(json.dumps({
        "schema": summary["schema"],
        "requests_total": summary["requests_total"],
        "assignments": len(summary["assignments"]),
        "host_results": [
            {
                "assignment_id": assignment.get("assignment_id"),
                "host": assignment.get("host"),
                "robots_state": assignment.get("robots", {}).get("state"),
                "route_states": [
                    {"route_id": route.get("route_id"), "state": route.get("state"),
                     "status": route.get("http_status"), "sha256": route.get("body_sha256")}
                    for route in assignment.get("routes", [])
                ],
            }
            for assignment in summary["assignments"]
        ],
        "output_dir": str(destination),
    }, indent=2))


if __name__ == "__main__":
    main()
