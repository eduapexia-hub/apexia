"""Offline-testable WordPress REST reader. Network I/O is injected by the caller.
No retries, persistence, scheduling, URL guessing or publication occur here.
"""
import copy
import html
import json
import re
from urllib.parse import urljoin, urlsplit
from source_capture import build_capture_record, unpack_fetch_response

SCHEMA = "m5-wordpress-reader/1"
LINK_RE = re.compile(r'<([^>]+)>\s*;\s*rel\s*=\s*"?([^;\\"]+)"?', re.I)
ATTR_RE = re.compile(r"([\w:-]+)\s*=\s*(?:\"([^\"]*)\"|'([^']*)'|([^\s>]+))")
ANCHOR_RE = re.compile(r"<a\b([^>]*)>(.*?)</a\s*>", re.I | re.S)
TAG_RE = re.compile(r"<[^>]*>")
FILE_EXT = (".pdf", ".doc", ".docx", ".xls", ".xlsx", ".ppt", ".pptx", ".odt", ".ods", ".csv", ".zip", ".rtf")


def _headers(h):
    return {str(k).lower(): str(v) for k, v in (h or {}).items()}


def _text(s):
    return re.sub(r"\s+", " ", html.unescape(TAG_RE.sub(" ", s or ""))).strip()


def _attrs(s):
    out = {}
    for m in ATTR_RE.finditer(s or ""):
        out[m.group(1).lower()] = next((v for v in m.groups()[1:] if v is not None), "")
    return out


def _links(value):
    result = {}
    for m in LINK_RE.finditer(value or ""):
        for rel in m.group(2).lower().split():
            result[rel] = m.group(1).strip()
    return result


def discover_rest_root(home_url, headers=None, homepage_html=""):
    """Use the advertised api.w.org relation; otherwise return a PROVISIONAL /wp-json/ probe."""
    p = urlsplit(home_url or "")
    if p.scheme not in ("http", "https") or not p.netloc:
        return {"state": "INVALID_HOME_URL", "url": None}
    link = _links(_headers(headers).get("link", ""))
    target = link.get("https://api.w.org/") or link.get("api.w.org")
    evidence = "http-link-api-relation"
    if not target:
        for m in re.finditer(r"<link\b([^>]*)>", homepage_html or "", re.I):
            a = _attrs(m.group(1))
            if "https://api.w.org/" in a.get("rel", "").lower().split() and a.get("href"):
                target, evidence = a["href"], "html-link-api-relation"
                break
    if target:
        url = urljoin(home_url, html.unescape(target))
        if urlsplit(url).netloc.lower() == p.netloc.lower():
            return {"state": "FOUND", "url": url.rstrip("/") + "/", "evidence": evidence}
    return {"state": "PROVISIONAL", "url": urljoin(home_url, "/wp-json/"), "evidence": "default-path-probe-only"}


def _decode(status, body):
    if status != 200:
        state = {401: "REST_RESTRICTED", 403: "REST_RESTRICTED", 404: "REST_NOT_FOUND", 429: "RATE_LIMITED"}.get(status, "HTTP_ERROR")
        return None, state, f"HTTP {status}"
    try:
        return json.loads(body), None, None
    except (TypeError, ValueError) as exc:
        return None, "MALFORMED_JSON", type(exc).__name__


def inspect_api_root(api_root, fetch):
    """Read the WordPress API index and return namespaces/routes evidence."""
    url = api_root.rstrip("/") + "/"
    try:
        status, headers, body = fetch(url)
    except Exception as exc:
        return {"state": "FETCH_ERROR", "url": url, "reason": f"{type(exc).__name__}: {exc}"}
    data, error, reason = _decode(status, body)
    if error:
        return {"state": error, "url": url, "http_status": status, "reason": reason, "headers": _headers(headers)}
    if not isinstance(data, dict) or not isinstance(data.get("namespaces"), list):
        return {"state": "MALFORMED_API_INDEX", "url": url, "reason": "missing namespaces array"}
    routes = data.get("routes") if isinstance(data.get("routes"), dict) else {}
    return {"state": "READY", "url": url, "namespaces": sorted(map(str, data["namespaces"])),
            "route_count": len(routes), "routes": sorted(map(str, routes)), "headers": _headers(headers)}


def discover_public_types(api_root, fetch):
    """Discover public WP v2 content types and their actual REST base paths.

    A type without rest_base or explicitly marked viewable=false is excluded.
    """
    url = api_root.rstrip("/") + "/wp/v2/types?context=view"
    try:
        status, headers, body = fetch(url)
    except Exception as exc:
        return {"state": "FETCH_ERROR", "url": url, "types": [], "reason": f"{type(exc).__name__}: {exc}"}
    data, error, reason = _decode(status, body)
    if error:
        return {"state": error, "url": url, "http_status": status, "types": [], "reason": reason, "headers": _headers(headers)}
    if not isinstance(data, dict):
        return {"state": "MALFORMED_TYPES", "url": url, "types": [], "reason": "expected object keyed by type slug"}
    types = []
    for slug, item in sorted(data.items()):
        if not isinstance(item, dict) or item.get("viewable") is False:
            continue
        base = item.get("rest_base")
        if not isinstance(base, str) or not base.strip():
            continue
        tax = item.get("taxonomies")
        types.append({"slug": str(slug), "name": _text(str(item.get("name", ""))),
                      "rest_base": base.strip("/"), "hierarchical": bool(item.get("hierarchical", False)),
                      "taxonomies": list(tax) if isinstance(tax, list) else []})
    return {"state": "READY" if types else "NO_PUBLIC_TYPES", "url": url, "types": types, "headers": _headers(headers)}


def _same_origin(url, base):
    a, b = urlsplit(url), urlsplit(base)
    return (a.scheme.lower(), a.netloc.lower()) == (b.scheme.lower(), b.netloc.lower())


def _attachments(post, api_root):
    """Extract actual file links embedded in the rendered post body only."""
    found, seen = [], set()
    content = post.get("content") if isinstance(post.get("content"), dict) else {}
    for m in ANCHOR_RE.finditer(content.get("rendered", "") or ""):
        href = _attrs(m.group(1)).get("href", "").strip()
        if not href:
            continue
        url = urljoin(api_root, html.unescape(href))
        path = urlsplit(url).path.lower()
        if _absolute_http_url(url) and (path.endswith(FILE_EXT) or "/wp-content/uploads/" in path) and url not in seen:
            seen.add(url)
            found.append({"url": url, "label": _text(m.group(2)), "source": "content-link"})
    return found


def _attachment_relations(post, api_root):
    """Retain exact wp:attachment relation endpoints separately from downloadable files."""
    links = post.get("_links") if isinstance(post.get("_links"), dict) else {}
    rel = links.get("wp:attachment", [])
    relations, seen = [], set()
    values = [rel] if isinstance(rel, dict) else rel if isinstance(rel, list) else []
    for item in values:
        if isinstance(item, dict) and item.get("href"):
            url = urljoin(api_root, str(item["href"]))
            if url not in seen:
                seen.add(url)
                relations.append({"url": url, "rel": "wp:attachment"})
    return relations


def _absolute_http_url(value):
    try:
        parsed = urlsplit(value or "")
        return parsed.scheme.lower() in ("http", "https") and bool(parsed.hostname)
    except (TypeError, ValueError):
        return False


def _resolve_one_media_relation(relation_url, api_root, fetch, *, max_pages=100):
    """Resolve one exact WordPress media relation, retaining every page outcome."""
    pages, records, seen_urls = [], [], set()
    current = relation_url
    expected_pages = None
    saw_next = False
    for _ in range(max(1, min(int(max_pages), 200))):
        if current in seen_urls:
            return {"state": "PARTIAL", "reason_code": "MEDIA_PAGINATION_LOOP",
                    "relation_url": relation_url, "pages": pages, "records": records}
        if not _same_origin(current, api_root):
            return {"state": "PARTIAL", "reason_code": "MEDIA_RELATION_CROSS_ORIGIN",
                    "relation_url": relation_url, "pages": pages, "records": records}
        seen_urls.add(current)
        try:
            status, headers, body, final_url, redirect_chain = unpack_fetch_response(fetch(current))
            headers = _headers(headers)
            capture = build_capture_record(current, status, headers, body,
                                           final_url=final_url, redirect_chain=redirect_chain)
        except Exception as exc:
            pages.append({"url": current, "http_status": None, "state": "FETCH_ERROR",
                          "capture": None, "reason": type(exc).__name__})
            return {"state": "PARTIAL", "reason_code": "MEDIA_RELATION_FETCH_ERROR",
                    "relation_url": relation_url, "pages": pages, "records": records}
        if final_url and not _same_origin(final_url, api_root):
            pages.append({"url": current, "http_status": status, "state": "REDIRECTED_CROSS_ORIGIN",
                          "capture": capture})
            return {"state": "PARTIAL", "reason_code": "MEDIA_FINAL_URL_CROSS_ORIGIN",
                    "relation_url": relation_url, "pages": pages, "records": records}
        data, error, reason = _decode(status, body)
        if error:
            pages.append({"url": current, "http_status": status, "state": error,
                          "reason": reason, "capture": capture})
            return {"state": "PARTIAL", "reason_code": "MEDIA_RELATION_HTTP_OR_JSON_ERROR",
                    "relation_url": relation_url, "pages": pages, "records": records}
        # A singular media route may return an object missing source_url. Keep that as
        # a malformed media record, rather than collapsing it into an untyped response.
        is_single = isinstance(data, dict)
        if is_single:
            batch = [data]
        elif isinstance(data, list):
            batch = data
        else:
            pages.append({"url": current, "http_status": status, "state": "MALFORMED_MEDIA_RESPONSE",
                          "capture": capture})
            return {"state": "PARTIAL", "reason_code": "MALFORMED_MEDIA_RESPONSE",
                    "relation_url": relation_url, "pages": pages, "records": records}
        malformed = 0
        for raw in batch:
            if not isinstance(raw, dict) or not _absolute_http_url(raw.get("source_url")):
                malformed += 1
                continue
            records.append(raw)
        pages.append({"url": current, "http_status": status,
                      "state": "ITEMS" if batch else "EMPTY", "records": len(batch),
                      "valid_records": len(batch) - malformed,
                      "x_wp_totalpages": headers.get("x-wp-totalpages"), "capture": capture})
        if malformed:
            return {"state": "PARTIAL", "reason_code": "MEDIA_RECORD_MISSING_SOURCE_URL",
                    "relation_url": relation_url, "pages": pages, "records": records}
        if is_single:
            return {"state": "RESOLVED", "reason_code": "MEDIA_OBJECT_RESOLVED",
                    "relation_url": relation_url, "pages": pages, "records": records}
        if not batch:
            return {"state": "RESOLVED", "reason_code": "MEDIA_RELATION_EMPTY",
                    "relation_url": relation_url, "pages": pages, "records": records}
        next_url = _links(headers.get("link", "")).get("next")
        if next_url:
            saw_next = True
            current = urljoin(current, next_url)
            continue
        raw_total_pages = headers.get("x-wp-totalpages")
        if raw_total_pages is not None:
            try:
                expected_pages = int(raw_total_pages)
            except ValueError:
                return {"state": "PARTIAL", "reason_code": "MEDIA_TOTAL_PAGES_INVALID",
                        "relation_url": relation_url, "pages": pages, "records": records}
            match = re.search(r"[?&]page=(\d+)", current)
            page_num = int(match.group(1)) if match else len(pages)
            if expected_pages < 0 or page_num < expected_pages:
                return {"state": "PARTIAL", "reason_code": "MEDIA_PAGINATION_INCOMPLETE",
                        "relation_url": relation_url, "pages": pages, "records": records}
            if page_num > expected_pages:
                return {"state": "PARTIAL", "reason_code": "MEDIA_PAGE_EXCEEDS_TOTAL",
                        "relation_url": relation_url, "pages": pages, "records": records}
            return {"state": "RESOLVED", "reason_code": "MEDIA_TOTAL_PAGES_REACHED",
                    "relation_url": relation_url, "pages": pages, "records": records}
        if saw_next:
            return {"state": "RESOLVED", "reason_code": "MEDIA_REL_NEXT_CHAIN_EXHAUSTED",
                    "relation_url": relation_url, "pages": pages, "records": records}
        return {"state": "PARTIAL", "reason_code": "MEDIA_PAGINATION_UNVERIFIED",
                "relation_url": relation_url, "pages": pages, "records": records}
    return {"state": "PARTIAL", "reason_code": "MEDIA_PAGE_BOUND_REACHED",
            "relation_url": relation_url, "pages": pages, "records": records}


def resolve_attachment_relations(result, fetch, *, max_pages=100):
    """Resolve source-advertised WordPress media relations into actual source_url files.

    Returns a deep copy of the result. Relation APIs are never exposed as downloadable
    attachments. Any unresolved relation keeps the reader result PARTIAL.
    """
    resolved = copy.deepcopy(result)
    if not isinstance(resolved, dict) or not isinstance(resolved.get("items"), list):
        return {"state": "PARTIAL", "pagination_complete": False, "items": [],
                "stop_reason": "INVALID_READER_RESULT",
                "attachment_resolution_complete": False}
    api_root = resolved.get("api_root")
    errors, cache, duplicate_files = [], {}, 0
    all_complete = True
    for item_index, item in enumerate(resolved["items"]):
        if not isinstance(item, dict):
            errors.append({"item_index": item_index, "reason_code": "INVALID_POST_ITEM"})
            all_complete = False
            continue
        relations = item.get("attachment_relations", [])
        relation_results = []
        urls = {a.get("url") for a in item.get("attachments", [])
                if isinstance(a, dict) and isinstance(a.get("url"), str)}
        if not isinstance(relations, list):
            relations = []
            all_complete = False
            errors.append({"item_index": item_index, "reason_code": "MEDIA_RELATIONS_NOT_A_LIST"})
        for relation in relations:
            if not isinstance(relation, dict) or not _absolute_http_url(relation.get("url")):
                resolution = {"state": "PARTIAL", "reason_code": "INVALID_MEDIA_RELATION"}
            elif not _same_origin(relation["url"], api_root):
                resolution = {"state": "PARTIAL", "reason_code": "MEDIA_RELATION_CROSS_ORIGIN",
                              "relation_url": relation["url"], "pages": [], "records": []}
            elif relation["url"] in cache:
                resolution = copy.deepcopy(cache[relation["url"]])
            else:
                resolution = _resolve_one_media_relation(relation["url"], api_root, fetch,
                                                         max_pages=max_pages)
                cache[relation["url"]] = copy.deepcopy(resolution)
            # Preserve the raw media responses as source evidence, not only the derived URLs.
            relation_results.append(copy.deepcopy(resolution))
            if resolution.get("state") != "RESOLVED":
                all_complete = False
                errors.append({"item_index": item_index,
                               "relation_url": resolution.get("relation_url"),
                               "reason_code": resolution.get("reason_code")})
            for media in resolution.get("records", []):
                url = media["source_url"]
                if url in urls:
                    duplicate_files += 1
                    continue
                urls.add(url)
                title = media.get("title") if isinstance(media.get("title"), dict) else {}
                item.setdefault("attachments", []).append({
                    "url": url, "label": _text(str(title.get("rendered", ""))),
                    "source": "wp-media-source-url", "media_id": media.get("id")})
        fields = item.setdefault("source_fields", {})
        if isinstance(fields, dict):
            fields["wordpress_media_resolution"] = relation_results
    resolved["attachment_resolution_complete"] = all_complete
    resolved["attachment_resolution_errors"] = errors
    resolved["attachment_resolution_duplicates"] = duplicate_files
    if not all_complete and resolved.get("state") == "ITEMS":
        resolved["state"] = "PARTIAL"
        resolved["stop_reason"] = "ATTACHMENT_RELATION_UNRESOLVED"
    return resolved

def _post(post, api_root, listing_url, rest_base, page_capture=None):
    title = post.get("title") if isinstance(post.get("title"), dict) else {}
    excerpt = post.get("excerpt") if isinstance(post.get("excerpt"), dict) else {}
    content = post.get("content") if isinstance(post.get("content"), dict) else {}
    guid = post.get("guid") if isinstance(post.get("guid"), dict) else {}
    return {"id": post.get("id"), "type": str(post.get("type") or rest_base), "slug": post.get("slug"),
            "title": _text(str(title.get("rendered", ""))), "title_html": title.get("rendered"),
            "description": _text(str(excerpt.get("rendered", ""))), "description_html": excerpt.get("rendered"),
            "content_html": content.get("rendered"), "date_raw": post.get("date"),
            "date_gmt_raw": post.get("date_gmt"), "modified_raw": post.get("modified"),
            "title_source": "wp-json:title.rendered",
            "source_url": str(post.get("link") or guid.get("rendered") or ""),
            "listing_url": listing_url, "attachments": _attachments(post, api_root),
            "attachment_relations": _attachment_relations(post, api_root), "_source_id": post.get("id"),
            "source_page_capture": copy.deepcopy(page_capture),
            # Retain the original JSON record. date/date_gmt are publication timestamps,
            # not notice application dates.
            "source_fields": {"wordpress_post": post}}


def read_collection(api_root, rest_base, fetch, *, listing_url=None, per_page=100, max_pages=100):
    """Follow only exact rel=next links. Missing or conflicting pagination evidence stays PARTIAL."""
    per_page, max_pages = max(1, min(int(per_page), 100)), max(1, int(max_pages))
    endpoint = api_root.rstrip("/") + "/wp/v2/" + str(rest_base).strip("/")
    first = endpoint + f"?per_page={per_page}&page=1"
    current, listing_url = first, listing_url or api_root
    seen_urls, seen_ids, pages, items = set(), set(), [], []
    duplicates, expected_pages, total_items, stop, state = 0, None, None, None, "ITEMS"
    saw_next_link = False
    while True:
        if current in seen_urls:
            stop, state = "PAGINATION_LOOP", "PARTIAL"; break
        if len(pages) >= max_pages:
            stop, state = "PAGE_BOUND_REACHED", "PARTIAL"; break
        if not _same_origin(current, api_root):
            stop, state = "CROSS_ORIGIN_NEXT_LINK", "PARTIAL"; break
        seen_urls.add(current)
        try:
            status, headers, body, final_url, redirect_chain = unpack_fetch_response(fetch(current))
            headers = _headers(headers)
            capture = build_capture_record(current, status, headers, body,
                                           final_url=final_url, redirect_chain=redirect_chain)
        except Exception as exc:
            pages.append({"url": current, "http_status": None, "state": "FETCH_ERROR", "items": 0,
                          "capture": None, "reason": f"{type(exc).__name__}: {exc}"})
            stop, state = "FETCH_ERROR", "PARTIAL"; break
        if final_url and not _same_origin(final_url, api_root):
            pages.append({"url": current, "http_status": status, "state": "REDIRECTED_CROSS_ORIGIN",
                          "items": 0, "capture": capture})
            stop, state = "REDIRECTED_CROSS_ORIGIN", "PARTIAL"; break
        data, error, reason = _decode(status, body)
        if error:
            pages.append({"url": current, "http_status": status, "state": error, "items": 0,
                          "reason": reason, "capture": capture})
            stop, state = error, "PARTIAL"; break
        if not isinstance(data, list):
            pages.append({"url": current, "http_status": status, "state": "MALFORMED_COLLECTION",
                          "items": 0, "capture": capture})
            stop, state = "MALFORMED_COLLECTION", "PARTIAL"; break
        match = re.search(r"[?&]page=(\d+)", current)
        page_num = int(match.group(1)) if match else len(pages) + 1
        raw_pages, raw_total = headers.get("x-wp-totalpages"), headers.get("x-wp-total")
        if raw_pages is not None:
            try:
                n = int(raw_pages)
                if n < 0: raise ValueError
                if expected_pages is None: expected_pages = n
                elif expected_pages != n: stop, state = "TOTAL_PAGES_CHANGED", "PARTIAL"
            except ValueError:
                stop, state = "INVALID_TOTAL_PAGES_HEADER", "PARTIAL"
        if raw_total is not None:
            try:
                n = int(raw_total)
                if n < 0: raise ValueError
                if total_items is None: total_items = n
                elif total_items != n: stop, state = "TOTAL_ITEMS_CHANGED", "PARTIAL"
            except ValueError:
                stop, state = "INVALID_TOTAL_HEADER", "PARTIAL"
        next_url = _links(headers.get("link", "")).get("next")
        if next_url:
            saw_next_link = True
        pages.append({"url": current, "http_status": status, "state": "ITEMS" if data else "EMPTY",
                      "items": len(data), "x_wp_total": raw_total, "x_wp_totalpages": raw_pages,
                      "link_next": next_url, "capture": capture})
        for raw in data:
            if not isinstance(raw, dict):
                stop, state = "NON_OBJECT_POST", "PARTIAL"; continue
            item = _post(raw, api_root, listing_url, rest_base, page_capture=capture)
            ident = item.get("id")
            key = ("id", ident) if ident is not None else ("item", item.get("source_url"), item.get("title"), item.get("date_raw"))
            if key in seen_ids: duplicates += 1
            else: seen_ids.add(key); items.append(item)
        if next_url:
            next_url = urljoin(current, next_url)
            if not _same_origin(next_url, api_root):
                stop, state = "CROSS_ORIGIN_NEXT_LINK", "PARTIAL"; break
            current = next_url; continue
        if expected_pages is not None:
            if page_num < expected_pages: stop, state = "TOTAL_PAGES_WITHOUT_NEXT_LINK", "PARTIAL"
            elif page_num > expected_pages: stop, state = "PAGE_EXCEEDS_TOTAL_PAGES", "PARTIAL"
            else: stop = "TOTAL_PAGES_REACHED"
        elif saw_next_link:
            # A complete same-origin rel=next chain is pagination evidence even when
            # the server omits X-WP-TotalPages and X-WP-Total.
            stop = "REL_NEXT_CHAIN_EXHAUSTED"
        elif not data:
            stop, state = "EMPTY_COLLECTION", "EMPTY" if state != "PARTIAL" else state
        else:
            stop, state = "PAGINATION_HEADERS_MISSING", "PARTIAL"
        break
    if state != "PARTIAL" and not items: state = "EMPTY"
    return {"schema": SCHEMA, "state": state, "api_root": api_root, "rest_base": str(rest_base),
            "listing_url": listing_url, "pages": pages, "pages_read": len(pages),
            "expected_pages": expected_pages, "total_items_reported": total_items, "items": items,
            "unique_items": len(items), "duplicates": duplicates, "stop_reason": stop,
            "pagination_method": ("x-wp-totalpages+rel-next" if expected_pages is not None and saw_next_link
                                 else "x-wp-totalpages" if expected_pages is not None
                                 else "rel-next-chain" if saw_next_link
                                 else "empty-response" if not items and state == "EMPTY" else "unverified"),
            "pagination_complete": state in ("ITEMS", "EMPTY") and stop in
                                   ("TOTAL_PAGES_REACHED", "REL_NEXT_CHAIN_EXHAUSTED", "EMPTY_COLLECTION"),
            "attachment_resolution_complete": not any(item.get("attachment_relations") for item in items),
            "attachment_resolution_errors": [], "attachment_resolution_duplicates": 0}


def build_stage1_cards(result, *, authority_slug, host, capture, origin="corpus"):
    """Compatibility wrapper around the common M5 family-reader publication gate."""
    from family_reader import build_cards
    return build_cards(result, authority_slug=authority_slug, host=host,
                       capture=capture, origin=origin, reader_family="wordpress-rest")["stage1_cards"]
