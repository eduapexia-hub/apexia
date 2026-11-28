"""M5 WordPress reader dispatcher: evidenced REST-first, verified HTML fallback.

No route discovery, HTTP client, retries, persistence, scheduling or writes happen here.
The caller supplies results of API-index/type discovery and a host-verified HTML profile.
A partial REST result is never merged with HTML; one reader wins the whole listing.
"""
from copy import deepcopy
from urllib.parse import urlsplit

from family_reader import build_cards
from wp_rest import read_collection, resolve_attachment_relations
from wp_html import discover_listing
from wp_profiles import get_verified_html_profile

HTML_PROFILE_KEYS = {"item_tag", "item_classes", "title_classes", "excerpt_classes", "empty_markers", "table_profile", "link_group_profile"}


def _same_origin(a, b):
    try:
        x, y = urlsplit(a), urlsplit(b)
        return (x.scheme.lower(), x.netloc.lower()) == (y.scheme.lower(), y.netloc.lower())
    except (TypeError, ValueError):
        return False


def _valid_http_url(value):
    try:
        p = urlsplit(value or "")
        if (p.scheme.lower() not in ("http", "https") or not p.hostname
                or p.username is not None or p.password is not None):
            return False
        p.port  # reject malformed ports before a fetcher receives this URL
        return True
    except (TypeError, ValueError):
        return False


def _out(state, listing_url, authority_slug, host):
    return {"schema": "m5-wordpress-dispatch/1", "state": state,
            "listing_url": listing_url, "authority_slug": authority_slug, "host": host,
            "selected_reader": None, "reason_code": None, "attempts": [],
            "stage1_cards": [], "stage2_records": [],
            "emitted_count": 0, "source_item_count": 0}


def _summary(result):
    if not isinstance(result, dict):
        return {"state": "INVALID_READER_RESULT", "stop_reason": None}
    return {"state": result.get("state"), "stop_reason": result.get("stop_reason"),
            "pagination_complete": result.get("pagination_complete"),
            "pages_read": result.get("pages_read"),
            "unique_items": result.get("unique_items", len(result.get("items", []))
                                       if isinstance(result.get("items"), list) else 0),
            "attachment_resolution_complete": result.get("attachment_resolution_complete"),
            "attachment_resolution_errors": deepcopy(result.get("attachment_resolution_errors", []))}


def _profile_html(profile):
    if not isinstance(profile, dict) or profile.get("profile_state") != "VERIFIED":
        return None, "HTML_PROFILE_NOT_VERIFIED"
    options = profile.get("reader_options", {})
    if not isinstance(options, dict) or set(options) - HTML_PROFILE_KEYS:
        return None, "HTML_PROFILE_OPTIONS_INVALID"
    for name in ("item_classes", "title_classes", "excerpt_classes", "empty_markers"):
        if name in options and not isinstance(options[name], (list, tuple, set)):
            return None, "HTML_PROFILE_OPTIONS_INVALID"
    if "item_tag" in options and not isinstance(options["item_tag"], str):
        return None, "HTML_PROFILE_OPTIONS_INVALID"
    if "table_profile" in options:
        table = options["table_profile"]
        if not isinstance(table, dict):
            return None, "HTML_PROFILE_OPTIONS_INVALID"
        aliases = table.get("header_aliases")
        if not isinstance(aliases, dict) or not isinstance(aliases.get("title"), (list, tuple)):
            return None, "HTML_PROFILE_OPTIONS_INVALID"
        if table.get("single_page_terminal") is True and not (
            isinstance(table.get("terminal_evidence"), str) and table["terminal_evidence"].strip()
        ):
            return None, "HTML_PROFILE_TERMINAL_EVIDENCE_MISSING"
        if "table_classes" in table and not isinstance(table["table_classes"], (list, tuple, set)):
            return None, "HTML_PROFILE_OPTIONS_INVALID"
        if "allowed_link_origins" in table:
            origins = table["allowed_link_origins"]
            if not isinstance(origins, (list, tuple, set)) or not all(isinstance(x, str) for x in origins):
                return None, "HTML_PROFILE_OPTIONS_INVALID"
    if "link_group_profile" in options:
        group = options["link_group_profile"]
        if not isinstance(group, dict):
            return None, "HTML_PROFILE_OPTIONS_INVALID"
        if not isinstance(group.get("container_tag"), str) or not group.get("container_tag"):
            return None, "HTML_PROFILE_OPTIONS_INVALID"
        if not isinstance(group.get("container_classes"), (list, tuple)) or not group["container_classes"]:
            return None, "HTML_PROFILE_OPTIONS_INVALID"
        if not isinstance(group.get("title_anchor_patterns"), (list, tuple)) or not group["title_anchor_patterns"]:
            return None, "HTML_PROFILE_OPTIONS_INVALID"
        if group.get("single_page_terminal") is True and not (
            isinstance(group.get("terminal_evidence"), str) and group["terminal_evidence"].strip()
        ):
            return None, "HTML_PROFILE_TERMINAL_EVIDENCE_MISSING"
    return deepcopy(options), None


def read_listing(listing_url, *, authority_slug, host,
                 rest_profile=None, fetch_rest=None, capture_rest=None,
                 html_profile=None, fetch_html=None, capture_html=None,
                 origin="corpus", max_pages=50):
    """Read a WordPress listing with one complete source adapter.

    REST is tried only when the API index and selected public type were discovered as READY.
    HTML fallback is used only with a VERIFIED per-host profile. Results are never merged.
    """
    out = _out("PARTIAL", listing_url, authority_slug, host)
    if html_profile is None:
        candidate_profile = get_verified_html_profile(host)
        candidate_evidence = (candidate_profile or {}).get("evidence", {})
        if candidate_profile and candidate_evidence.get("listing_url") == listing_url:
            html_profile = candidate_profile
    if not _valid_http_url(listing_url):
        out["reason_code"] = "INVALID_LISTING_URL"
        return out
    if not isinstance(authority_slug, str) or not authority_slug.strip():
        out["reason_code"] = "INVALID_AUTHORITY_SLUG"
        return out
    if not isinstance(host, str) or not host.strip():
        out["reason_code"] = "INVALID_HOST"
        return out

    rest_result = None
    rest_ready = (
        isinstance(rest_profile, dict)
        and rest_profile.get("api_index_state") == "READY"
        and rest_profile.get("types_state") == "READY"
        and isinstance(rest_profile.get("rest_base"), str)
        and bool(rest_profile.get("rest_base").strip())
        and _valid_http_url(rest_profile.get("api_root"))
        and _same_origin(rest_profile.get("api_root"), listing_url)
    )
    if rest_ready and callable(fetch_rest):
        if not isinstance(capture_rest, dict) or not capture_rest:
            out["attempts"].append({"reader": "wordpress-rest", "state": "SKIPPED",
                                    "reason_code": "REST_CAPTURE_MISSING"})
        else:
            try:
                rest_result = read_collection(
                    rest_profile["api_root"], rest_profile["rest_base"], fetch_rest,
                    listing_url=listing_url, max_pages=max_pages)
                if rest_result.get("attachment_resolution_complete") is False:
                    rest_result = resolve_attachment_relations(rest_result, fetch_rest)
            except Exception as exc:
                rest_result = {"state": "PARTIAL", "pagination_complete": False,
                               "items": [], "stop_reason": "READER_EXCEPTION",
                               "reason": type(exc).__name__}
            out["attempts"].append({"reader": "wordpress-rest", **_summary(rest_result)})
            if (rest_result.get("state") in ("ITEMS", "EMPTY")
                    and rest_result.get("pagination_complete") is True):
                adapted = build_cards(rest_result, authority_slug=authority_slug, host=host,
                                      capture=capture_rest, origin=origin,
                                      reader_family="wordpress-rest")
                if adapted["state"] in ("ITEMS", "EMPTY"):
                    out.update(state=adapted["state"], selected_reader="wordpress-rest",
                               reason_code="REST_COMPLETE", stage1_cards=adapted["stage1_cards"],
                               stage2_records=adapted["stage2_records"],
                               emitted_count=adapted["emitted_count"],
                               source_item_count=adapted["source_item_count"])
                    return out
                out["attempts"][-1]["publication_gate"] = adapted["reason_code"]
    else:
        reason = ("REST_PROFILE_NOT_EVIDENCED" if not rest_ready else "REST_FETCH_NOT_AVAILABLE")
        out["attempts"].append({"reader": "wordpress-rest", "state": "SKIPPED",
                                "reason_code": reason})

    html_options, html_error = _profile_html(html_profile)
    if html_error:
        out["reason_code"] = html_error
        out["attempts"].append({"reader": "wordpress-html", "state": "SKIPPED",
                                "reason_code": html_error})
        if rest_result is not None:
            out["reason_code"] = "REST_INCOMPLETE_AND_HTML_FALLBACK_UNAVAILABLE"
        return out
    if not callable(fetch_html):
        out["reason_code"] = "HTML_FETCH_NOT_AVAILABLE"
        out["attempts"].append({"reader": "wordpress-html", "state": "SKIPPED",
                                "reason_code": out["reason_code"]})
        return out
    if not isinstance(capture_html, dict) or not capture_html:
        out["reason_code"] = "HTML_CAPTURE_MISSING"
        out["attempts"].append({"reader": "wordpress-html", "state": "SKIPPED",
                                "reason_code": out["reason_code"]})
        return out

    try:
        html_result = discover_listing(listing_url, fetch_html, max_pages=max_pages, **html_options)
    except Exception as exc:
        html_result = {"state": "PARTIAL", "pagination_complete": False, "items": [],
                       "stop_reason": "READER_EXCEPTION", "reason": type(exc).__name__}
    out["attempts"].append({"reader": "wordpress-html", **_summary(html_result)})
    if html_result.get("state") in ("ITEMS", "EMPTY") and html_result.get("pagination_complete") is True:
        adapted = build_cards(html_result, authority_slug=authority_slug, host=host,
                              capture=capture_html, origin=origin, reader_family="wordpress-html")
        if adapted["state"] in ("ITEMS", "EMPTY"):
            out.update(state=adapted["state"], selected_reader="wordpress-html",
                       reason_code="HTML_FALLBACK_COMPLETE",
                       stage1_cards=adapted["stage1_cards"],
                       stage2_records=adapted["stage2_records"],
                       emitted_count=adapted["emitted_count"],
                       source_item_count=adapted["source_item_count"])
            return out
        out["reason_code"] = "HTML_PUBLICATION_GATE_REJECTED"
        return out

    out["reason_code"] = "NO_COMPLETE_WORDPRESS_READER"
    return out
