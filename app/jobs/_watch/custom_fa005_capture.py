#!/usr/bin/env python3
"""Robots-first public GET capture for the single reconstructed M5-FA-005 candidate."""
from __future__ import annotations
import argparse, datetime as dt, json, pathlib
from custom_host_capture_probe import validate_assignments
from wp_capture_probe import CaptureRunner

ASSIGNMENT = {
    "id": "M5-FA-005",
    "slug": "bmcwbgov-in",
    "host": "bmcwbgov.in",
    "root_url": "https://bmcwbgov.in/",
    "source_family_label_from_reconstructed_register": "custom-asp-jsp",
    "identity_warning": "P4-reconstructed host/family/route; CF-M5-07 remains open.",
    "routes": [{
        "id": "notice-p4",
        "url": "https://bmcwbgov.in/index.php/11-hot-news/52-notice",
        "role": "p4-listed-notice-route-candidate",
    }],
}

def run(output_dir: pathlib.Path) -> dict:
    validate_assignments([ASSIGNMENT])
    output_dir.mkdir(parents=True, exist_ok=True)
    runner = CaptureRunner(output_dir)
    result = runner.capture_host(ASSIGNMENT, probe_wordpress=False)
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
        "assignments": [result],
        "important": [
            "One P4-reconstructed candidate only; no authoritative family or canonical-route adjudication.",
            "Robots is fetched before the listed route; unavailable or disallowed robots results in a fail-closed skip.",
            "Only same-origin redirects are followed; cross-origin redirects are blocked.",
            "Bodies are exact bytes received before decoding and have SHA-256 values in the manifest.",
            "No authentication, cookies, form submission, WordPress API probe, proxy, TLS bypass or retry is used.",
            "Capture evidence alone does not verify a parser profile or permit public notice publication.",
        ],
    }
    (output_dir / "manifest.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    readme = [
        "# M5 single-host source capture — M5-FA-005", "",
        "Bidhannagar Municipal Corporation candidate from the reconstructed P4 register.",
        "Evidence only; this capture does not verify a reader profile or family assignment.",
        "Robots-first public GET only; same-origin redirects only; TLS verification enabled.",
        "No form submission, login, cookies, WordPress API probe, proxy, TLS bypass or retry.", "",
        "Assignments: 1", "HTTP requests: " + str(runner.requests),
    ]
    (output_dir / "README.md").write_text("\n".join(readme) + "\n", encoding="utf-8")
    return summary

def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output-dir", required=True)
    args = parser.parse_args(argv)
    destination = pathlib.Path(args.output_dir)
    if destination.exists() and any(destination.iterdir()):
        raise SystemExit("Refusing to overwrite a non-empty output directory: " + str(destination))
    summary = run(destination)
    a = summary["assignments"][0]
    print(json.dumps({
        "assignment_id": a.get("assignment_id"),
        "host": a.get("canonical_host_from_register"),
        "robots_state": a.get("robots", {}).get("state"),
        "route_states": [{"route_id": x.get("route_id"), "state": x.get("state"),
                          "status": x.get("http_status"), "sha256": x.get("body_sha256")}
                         for x in a.get("routes", [])],
        "requests_total": summary["requests_total"],
        "output_dir": str(destination),
    }, indent=2))

if __name__ == "__main__":
    main()
