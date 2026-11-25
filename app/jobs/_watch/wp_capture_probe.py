#!/usr/bin/env python3
"""M5 WordPress host capture probe.

Public GET only. No credentials, no form submission, no retries, no TLS bypass,
no proxy, no robots bypass. This records route evidence; it does not publish,
classify, or certify a reader profile.
"""
from __future__ import annotations

import argparse
import datetime as dt
import hashlib
import json
import pathlib
import time
import urllib.error
import urllib.parse
import urllib.robotparser
import urllib.request

USER_AGENT = "ApexiaM5SourceCapture/1.0 (+https://github.com/eduapexia-hub/apexia)"
TIMEOUT_SECONDS = 20
MAX_BODY_BYTES = 2 * 1024 * 1024
MIN_REQUEST_INTERVAL_SECONDS = 1.05
SAFE_HEADER_NAMES = {
    "content-type", "content-length", "date", "etag", "last-modified",
    "link", "x-wp-total", "x-wp-totalpages", "cache-control", "expires",
    "location", "vary", "accept-ranges",
}

ASSIGNMENTS = [
    {
        "id": "M5-FA-002",
        "slug": "anagrasarkalyan-gov-in",
        "host": "anagrasarkalyan.gov.in",
        "root_url": "https://anagrasarkalyan.gov.in/",
        "identity_warning": "P4 listing token was truncated; /all_notice is a separately researched official archive lead, not a recovered P4 URL.",
        "routes": [
            {"id": "notice-archive", "url": "https://anagrasarkalyan.gov.in/all_notice", "role": "researched-listing-lead"},
        ],
    },
    {
        "id": "M5-FA-006",
        "slug": "calcuttatramways-com",
        "host": "calcuttatramways.com",
        "root_url": "https://www.calcuttatramways.com/",
        "identity_warning": "P4 route uses the www hostname; preserve redirect/canonical evidence rather than silently normalising.",
        "routes": [
            {"id": "career", "url": "https://www.calcuttatramways.com/career/", "role": "p4-listing-lead"},
            {"id": "notice", "url": "https://www.calcuttatramways.com/notice/", "role": "career-page-linked-notice-lead"},
        ],
    },
    {
        "id": "M5-FA-032",
        "slug": "scertwb-org",
        "host": "scertwb.org",
        "root_url": "https://scertwb.org/",
        "identity_warning": "P4 notifications route; indexed table includes procurement notices and quotations as well as general memoranda.",
        "routes": [
            {"id": "notifications", "url": "https://scertwb.org/notifications/", "role": "p4-listing-lead"},
            {"id": "recruitment-rules", "url": "https://scertwb.org/recruitment-rules/", "role": "menu-linked-recruitment-rules-reference"},
        ],
    },
    {
        "id": "M5-FA-037",
        "slug": "warehousingwb-com",
        "host": "warehousingwb.com",
        "root_url": "https://warehousingwb.com/",
        "identity_warning": "Notice, tenders and job opportunities are distinct source categories and must not be merged.",
        "routes": [
            {"id": "notice", "url": "https://warehousingwb.com/notice/", "role": "p4-listing-lead"},
            {"id": "tenders", "url": "https://warehousingwb.com/tenders/", "role": "separate-category-lead"},
            {"id": "job-opportunities", "url": "https://warehousingwb.com/documents/job-opportunities/", "role": "recruitment-listing-lead"},
            {"id": "vacancy-p4", "url": "https://warehousingwb.com/vacancy/", "role": "canonical-p4-listing-lead"},
        ],
    },
    {
        "id": "M5-FA-041",
        "slug": "wbgdrb-in",
        "host": "wbgdrb.in",
        "root_url": "https://www.wbgdrb.in/",
        "identity_warning": "P4 listing URL and research use the www hostname while the canonical register hostname is bare. The indexed root has unrelated recruitment content; identity and content integrity must be reviewed before parsing or publication.",
        "routes": [
            {"id": "about-identity", "url": "https://www.wbgdrb.in/about", "role": "identity-reference-only"},
            {"id": "p4-route", "url": "https://www.wbgdrb.in/rrb-ntpc-graduate-recruitment/", "role": "p4-listing-lead-unverified"},
            {"id": "career-category", "url": "https://www.wbgdrb.in/category/career/", "role": "about-page-menu-linked-category-lead-unverified"},
        ],
    },
    {
        "id": "M5-FA-049",
        "slug": "wbllroa-in",
        "host": "wbllroa.in",
        "root_url": "https://wbllroa.in/",
        "identity_warning": "Association document listings; do not infer publication dates from filenames or memo numbers.",
        "routes": [
            {"id": "notifications-plural", "url": "https://wbllroa.in/notifications/", "role": "researched-listing-lead"},
            {"id": "notification-singular", "url": "https://wbllroa.in/notification/", "role": "directive-route-lead"},
            {"id": "compendium", "url": "https://wbllroa.in/compendium-on-govt-orders-notifications-2/", "role": "p4-listing-lead"},
        ],
    },
    {
        "id": "M5-FA-060",
        "slug": "wbtidcl-com",
        "host": "wbtidcl.com",
        "root_url": "https://wbtidcl.com/",
        "identity_warning": "P4 careers route; direct rendered-page retrieval previously had a decoding issue in the research interface.",
        "routes": [
            {"id": "careers", "url": "https://wbtidcl.com/careers/", "role": "p4-listing-lead"},
        ],
    },
]


def origin_key(value: str | None):
    if not isinstance(value, str) or not value.strip():
        return None
    try:
        parsed = urllib.parse.urlsplit(value.strip())
        scheme = parsed.scheme.lower()
        if scheme not in ("http", "https") or not parsed.hostname:
            return None
        if parsed.username is not None or parsed.password is not None:
            return None
        port = parsed.port
        if port is None:
            port = 443 if scheme == "https" else 80
        return scheme, parsed.hostname.lower(), port
    except (TypeError, ValueError):
        return None


def same_origin(left: str, right: str) -> bool:
    return origin_key(left) is not None and origin_key(left) == origin_key(right)


def safe_headers(headers) -> dict[str, str]:
    result = {}
    for name, value in headers.items():
        key = str(name).lower()
        if key in SAFE_HEADER_NAMES:
            result[key] = str(value)
    return result


def robots_decision(status: int | None, body: bytes | None, robots_url: str,
                    target_url: str) -> tuple[bool | None, str, float | None]:
    """Return (allowed, reason, crawl_delay). Unknown robots states fail closed."""
    if status in (404, 410):
        return True, "ROBOTS_NOT_FOUND_NO_RULES", None
    if status in (401, 403):
        return False, "ROBOTS_HTTP_DENIED", None
    if status != 200 or not isinstance(body, bytes):
        return None, "ROBOTS_UNAVAILABLE", None
    parser = urllib.robotparser.RobotFileParser()
    parser.set_url(robots_url)
    parser.parse(body.decode("utf-8", errors="replace").splitlines())
    try:
        delay = parser.crawl_delay(USER_AGENT)
        return bool(parser.can_fetch(USER_AGENT, target_url)), "ROBOTS_RULE_CHECKED", delay
    except Exception:
        return None, "ROBOTS_PARSE_OR_CHECK_ERROR", None


def advertises_wp_types(api_index) -> bool:
    if not isinstance(api_index, dict):
        return False
    routes = api_index.get("routes")
    if isinstance(routes, dict) and "/wp/v2/types" in routes:
        return True
    namespaces = api_index.get("namespaces")
    return isinstance(namespaces, list) and "wp/v2" in namespaces


def summarize_wp_types(data) -> dict:
    """Summarise entries returned by public /wp/v2/types?context=view.

    The WordPress view-context payload commonly omits public/show_in_rest booleans.
    The returned records are therefore described as types exposed by this endpoint,
    not independently re-labelled with flags the response did not contain.
    """
    if not isinstance(data, dict):
        return {"parse_state": "MALFORMED_TYPES_OBJECT", "types": []}
    result = []
    for slug, item in sorted(data.items()):
        if not isinstance(item, dict):
            continue
        rest_namespace = item.get("rest_namespace")
        rest_base = item.get("rest_base")
        if rest_namespace != "wp/v2" or not isinstance(rest_base, str) or not rest_base.strip():
            continue
        links = item.get("_links") if isinstance(item.get("_links"), dict) else {}
        item_links = links.get("wp:items") if isinstance(links.get("wp:items"), list) else []
        href = item_links[0].get("href") if item_links and isinstance(item_links[0], dict) else None
        result.append({
            "slug": str(slug),
            "label": item.get("name"),
            "rest_base": rest_base,
            "rest_namespace": rest_namespace,
            "hierarchical": bool(item.get("hierarchical", False)),
            "has_archive": bool(item.get("has_archive", False)),
            "items_route_from_response": href,
            "exposure_basis": "returned_by_unauthenticated_wp_v2_types_view_endpoint",
        })
    return {
        "parse_state": "PARSED",
        "types_returned": len(result),
        "types": result,
        "interpretation": (
            "These are type records returned by the public view-context endpoint. "
            "This is not proof that any type is a recruitment-notice feed."
        ),
    }


def safe_error_detail(exc) -> str:
    """Bound and sanitise network error text; never include request headers/secrets."""
    reason = getattr(exc, "reason", None)
    value = reason if reason is not None else exc
    text = str(value)
    text = " ".join("".join(ch if ch >= " " else " " for ch in text).split())
    return text[:300]


class SameOriginRedirectHandler(urllib.request.HTTPRedirectHandler):
    def __init__(self):
        super().__init__()
        self.chain = []
        self.cross_origin_blocked = False

    def redirect_request(self, req, fp, code, msg, headers, newurl):
        self.chain.append({"status": code, "from": req.full_url, "to": newurl})
        if not same_origin(req.full_url, newurl):
            self.cross_origin_blocked = True
            return None
        return super().redirect_request(req, fp, code, msg, headers, newurl)


class CaptureRunner:
    def __init__(self, output_dir: pathlib.Path):
        self.output_dir = output_dir
        self.output_dir.mkdir(parents=True, exist_ok=True)
        self._last_request = 0.0
        self.requests = 0
        self._current_host_delay = MIN_REQUEST_INTERVAL_SECONDS

    def _pace(self):
        now = time.monotonic()
        delay = max(MIN_REQUEST_INTERVAL_SECONDS, self._current_host_delay)
        wait = delay - (now - self._last_request)
        if self._last_request and wait > 0:
            time.sleep(wait)
        self._last_request = time.monotonic()

    def request(self, url: str) -> dict:
        if origin_key(url) is None:
            return {"requested_url": url, "state": "INVALID_URL", "http_status": None}
        self._pace()
        self.requests += 1
        handler = SameOriginRedirectHandler()
        # Disable environment proxies deliberately. TLS verification remains urllib's
        # default verified SSL context; no custom context or certificate bypass exists.
        opener = urllib.request.build_opener(
            urllib.request.ProxyHandler({}),
            handler,
        )
        req = urllib.request.Request(
            url,
            method="GET",
            headers={"User-Agent": USER_AGENT, "Accept": "text/html,application/json;q=0.9,*/*;q=0.1"},
        )
        status = None
        headers = {}
        body = None
        final_url = None
        error_name = None
        try:
            with opener.open(req, timeout=TIMEOUT_SECONDS) as response:
                status = response.getcode()
                headers = safe_headers(response.headers)
                final_url = response.geturl()
                body = response.read(MAX_BODY_BYTES + 1)
        except urllib.error.HTTPError as exc:
            status = exc.code
            headers = safe_headers(exc.headers or {})
            final_url = exc.geturl()
            try:
                body = exc.read(MAX_BODY_BYTES + 1)
            except Exception:
                body = None
        except Exception as exc:
            error_name = type(exc).__name__
            error_detail = safe_error_detail(exc)
        if "error_detail" not in locals():
            error_detail = None

        if handler.cross_origin_blocked:
            state = "CROSS_ORIGIN_REDIRECT_BLOCKED"
        elif error_name:
            state = "FETCH_ERROR"
        elif status == 200:
            state = "FETCHED"
        else:
            state = "HTTP_ERROR"

        body_path = None
        body_sha256 = None
        body_length = None
        body_capture_state = "NONE"
        if isinstance(body, bytes):
            if len(body) > MAX_BODY_BYTES:
                body_capture_state = "TOO_LARGE_NOT_SAVED"
            else:
                body_capture_state = "COMPLETE"
                body_length = len(body)
                body_sha256 = hashlib.sha256(body).hexdigest()
                content_type = headers.get("content-type", "").lower()
                if "json" in content_type:
                    extension = ".json"
                elif "html" in content_type or "text/" in content_type:
                    extension = ".html"
                else:
                    extension = ".bin"
                name = "response-" + str(self.requests).zfill(3) + extension
                (self.output_dir / name).write_bytes(body)
                body_path = name

        return {
            "requested_url": url,
            "http_status": status,
            "state": state,
            "error_type": error_name,
            "error_detail": error_detail,
            "final_url": final_url,
            "redirect_chain": handler.chain,
            "safe_response_headers": headers,
            "body_path": body_path,
            "body_capture_state": body_capture_state,
            "body_length_bytes": body_length,
            "body_sha256": body_sha256,
            "captured_at_utc": dt.datetime.now(dt.timezone.utc).isoformat(),
            "tls_verification": "urllib-default-verification-enabled",
            "proxy_policy": "environment-proxies-disabled",
            "attempts": 1,
        }

    def _move_body_to_host(self, record: dict, host_dir: pathlib.Path,
                           host_slug: str, prefix: str) -> None:
        if not record.get("body_path"):
            return
        source = self.output_dir / record["body_path"]
        if not source.is_file():
            record["body_capture_state"] = "BODY_FILE_MISSING"
            record["body_path"] = None
            return
        suffix = source.suffix
        destination = host_dir / (prefix + suffix)
        source.replace(destination)
        record["body_path"] = str(pathlib.Path(host_slug) / destination.name)

    def capture_host(self, assignment: dict, *, probe_wordpress: bool = True) -> dict:
        host_dir = self.output_dir / assignment["slug"]
        host_dir.mkdir(parents=True, exist_ok=True)
        host_origin = assignment["root_url"]
        robots_url = urllib.parse.urljoin(host_origin, "/robots.txt")
        robots = self.request(robots_url)
        robots_body = None
        if robots.get("body_path"):
            source = self.output_dir / robots["body_path"]
            if source.is_file():
                robots_body = source.read_bytes()
            self._move_body_to_host(robots, host_dir, assignment["slug"], "robots")

        host_result = {
            "assignment_id": assignment["id"],
            "slug": assignment["slug"],
            "canonical_host_from_register": assignment["host"],
            "root_url": assignment["root_url"],
            "identity_warning": assignment["identity_warning"],
            "robots": robots,
            "robots_crawl_delay_seconds": None,
            "routes": [],
            "wordpress_api_index": None,
            "wordpress_rest_types": None,
        }

        if robots.get("http_status") == 200 and robots_body is not None:
            parsed_robots = urllib.robotparser.RobotFileParser()
            parsed_robots.set_url(robots_url)
            parsed_robots.parse(robots_body.decode("utf-8", errors="replace").splitlines())
            delay = parsed_robots.crawl_delay(USER_AGENT)
            host_result["robots_crawl_delay_seconds"] = delay
            if isinstance(delay, (int, float)) and delay >= 0:
                self._current_host_delay = max(MIN_REQUEST_INTERVAL_SECONDS, float(delay))
            else:
                self._current_host_delay = MIN_REQUEST_INTERVAL_SECONDS
        else:
            self._current_host_delay = MIN_REQUEST_INTERVAL_SECONDS

        for route_index, route in enumerate(assignment["routes"], start=1):
            allowed, why, delay = robots_decision(
                robots.get("http_status"), robots_body, robots_url, route["url"])
            if isinstance(delay, (int, float)) and delay >= 0:
                self._current_host_delay = max(MIN_REQUEST_INTERVAL_SECONDS, float(delay))
            if allowed is not True:
                host_result["routes"].append({
                    "route_id": route["id"], "url": route["url"], "role": route["role"],
                    "state": "SKIPPED_ROBOTS_POLICY", "robots_decision": why,
                })
                continue
            record = self.request(route["url"])
            self._move_body_to_host(record, host_dir, assignment["slug"],
                                    "route-" + str(route_index).zfill(2))
            record.update({"route_id": route["id"], "role": route["role"],
                           "robots_decision": why})
            host_result["routes"].append(record)

        if probe_wordpress:
            api_index_url = urllib.parse.urljoin(host_origin, "/wp-json/")
            api_allowed, api_robots_reason, api_delay = robots_decision(
                robots.get("http_status"), robots_body, robots_url, api_index_url)
            if isinstance(api_delay, (int, float)) and api_delay >= 0:
                self._current_host_delay = max(MIN_REQUEST_INTERVAL_SECONDS, float(api_delay))
            if api_allowed is True:
                api_index = self.request(api_index_url)
                self._move_body_to_host(api_index, host_dir, assignment["slug"], "wp-api-index")
                api_index["robots_decision"] = api_robots_reason
                host_result["wordpress_api_index"] = api_index

                api_document = None
                if api_index.get("state") == "FETCHED" and api_index.get("body_capture_state") == "COMPLETE":
                    try:
                        api_document = json.loads((host_dir / pathlib.Path(api_index["body_path"]).name).read_text(encoding="utf-8"))
                    except Exception:
                        api_index["json_parse_state"] = "MALFORMED_JSON"

                if advertises_wp_types(api_document):
                    types_url = urllib.parse.urljoin(api_index_url, "wp/v2/types?context=view")
                    type_allowed, type_robots_reason, type_delay = robots_decision(
                        robots.get("http_status"), robots_body, robots_url, types_url)
                    if isinstance(type_delay, (int, float)) and type_delay >= 0:
                        self._current_host_delay = max(MIN_REQUEST_INTERVAL_SECONDS, float(type_delay))
                    if type_allowed is True:
                        types_record = self.request(types_url)
                        self._move_body_to_host(types_record, host_dir, assignment["slug"], "wp-public-types")
                        types_record["robots_decision"] = type_robots_reason
                        summary = []
                        if types_record.get("state") == "FETCHED" and types_record.get("body_capture_state") == "COMPLETE":
                            try:
                                raw_types = json.loads((host_dir / pathlib.Path(types_record["body_path"]).name).read_text(encoding="utf-8"))
                                if isinstance(raw_types, dict):
                                    summary = summarize_wp_types(raw_types)["types"]
                            except Exception:
                                types_record["json_parse_state"] = "MALFORMED_JSON"
                        type_summary = summarize_wp_types(raw_types) if isinstance(raw_types if 'raw_types' in locals() else None, dict) else {
                            "parse_state": "NOT_PARSED", "types_returned": 0, "types": [],
                            "interpretation": "The response could not be parsed as a type object."
                        }
                        host_result["wordpress_rest_types"] = {
                            "capture": types_record,
                            **type_summary,
                        }
                    else:
                        host_result["wordpress_public_types"] = {
                            "state": "SKIPPED_ROBOTS_POLICY",
                            "robots_decision": type_robots_reason,
                            "requested_url": types_url,
                        }
                else:
                    host_result["wordpress_public_types"] = {
                        "state": "NOT_ADVERTISED_BY_API_INDEX",
                        "api_index_capture": api_index.get("body_path"),
                    }
            else:
                host_result["wordpress_api_index"] = {
                    "state": "SKIPPED_ROBOTS_POLICY",
                    "robots_decision": api_robots_reason,
                    "requested_url": api_index_url,
                }

        return host_result


def run(output_dir: pathlib.Path) -> dict:
    output_dir.mkdir(parents=True, exist_ok=True)
    runner = CaptureRunner(output_dir)
    results = []
    for assignment in ASSIGNMENTS:
        results.append(runner.capture_host(assignment))
    summary = {
        "schema": "m5-wordpress-host-captures/1",
        "evidence_class": "DIRECT_PUBLIC_GET_CAPTURE",
        "created_at_utc": dt.datetime.now(dt.timezone.utc).isoformat(),
        "runner": "Python standard library urllib",
        "user_agent": USER_AGENT,
        "tls_verification": "enabled_default_context",
        "proxy_policy": "environment_proxies_disabled",
        "timeouts_seconds": TIMEOUT_SECONDS,
        "max_body_bytes": MAX_BODY_BYTES,
        "min_interval_seconds_between_requests": MIN_REQUEST_INTERVAL_SECONDS,
        "retry_policy": "one_attempt_per_url_no_retry",
        "requests_total": runner.requests,
        "assignments": results,
        "important": [
            "Captures are source evidence only; they do not make a reader profile VERIFIED.",
            "Every body file is the exact bytes received from urllib before decoding.",
            "Bodies larger than the configured limit are not saved and are marked TOO_LARGE_NOT_SAVED.",
            "No authentication, cookies, form submission, proxy, TLS bypass or cross-origin redirect following is used.",
            "A WordPress types endpoint is requested only when /wp-json/ advertises /wp/v2/types or the wp/v2 namespace.",
            "An unreadable or disallowed robots policy causes the affected route to be skipped, not probed.",
        ],
    }
    (output_dir / "manifest.json").write_text(
        json.dumps(summary, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    readme = [
        "# M5 WordPress host source captures",
        "",
        "Direct public GET captures made by the M5 standard-library probe.",
        "These are evidence inputs, not approved parser profiles or public notice content.",
        "Review every manifest route state, robots decision, response status, capture hash and identity warning before using any file as a fixture.",
        "No login, cookies, form submissions, CAPTCHA, TLS bypass, proxy, retry or off-origin redirect following was used.",
        "",
        "Assignments captured: " + str(len(results)),
        "HTTP requests made: " + str(runner.requests),
        "",
    ]
    (output_dir / "README.md").write_text("\n".join(readme), encoding="utf-8")
    return summary


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output-dir", required=True, help="Evidence output directory inside the repository")
    args = parser.parse_args(argv)
    destination = pathlib.Path(args.output_dir)
    if destination.exists() and any(destination.iterdir()):
        raise SystemExit("Refusing to overwrite a non-empty output directory: " + str(destination))
    summary = run(destination)
    output = {
        "schema": summary["schema"],
        "requests_total": summary["requests_total"],
        "assignments": len(summary["assignments"]),
        "output_dir": str(destination),
        "robots_skipped": sum(
            1 for a in summary["assignments"]
            if a["robots"].get("state") not in ("FETCHED", "HTTP_ERROR")
        ),
        "api_index_states": {
            a["slug"]: (a["wordpress_api_index"] or {}).get("state")
            for a in summary["assignments"]
        },
    }
    print(json.dumps(output, indent=2))


if __name__ == "__main__":
    main()
