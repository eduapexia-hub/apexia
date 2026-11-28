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
    if _origin_key(home_url) is None:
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
        if _same_origin(url, home_url):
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
    if _origin_key(api_root) is None:
        return {"state": "INVALID_API_ROOT", "url": None, "reason": "API root must be absolute HTTP(S) without credentials"}
    url = api_root.rstrip("/") + "/"
    try:
        status, headers, body = fetch(url)
    except Exception as exc:
        return {"state": "FETCH_ERROR", "url": url, "reason": type(exc).__name__}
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
    if _origin_key(api_root) is None:
        return {"state": "INVALID_API_ROOT", "url": None, "types": [],
                "reason": "API root must be absolute HTTP(S) without credentials"}
    url = api_root.rstrip("/") + "/wp/v2/types?context=view"
    try:
        status, headers, body = fetch(url)
    except Exception as exc:
        return {"state": "FETCH_ERROR", "url": url, "types": [], "reason": type(exc).__name__}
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


def _origin_key(value):
    """Canonical HTTP origin; reject malformed URLs and embedded credentials."""
    if not isinstance(value, str) or not value.strip():
        return None
    try:
        parsed = urlsplit(value.strip())
        scheme = parsed.scheme.lower()
        if scheme not in ("http", "https") or not parsed.hostname:
            return None
        if parsed.username is not None or parsed.password is not None:
            return None
        port = parsed.port
        if port is None:
            port = 443 if scheme == "https" else 80
        return (scheme, parsed.hostname.lower(), port)
    except (TypeError, ValueError):
        return None


def _same_origin(url, base):
    """Compare normalized scheme/host/effective-port and reject credential URLs."""
    left, right = _origin_key(url), _origin_key(base)
    return left is not None and left == right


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
    """True only for an absolute HTTP(S) URL without embedded user credentials."""
    return _origin_key(value) is not None


def _resolve_one_media_relation(relation_url, api_root, fetch, *, max_pages=100):
    """Resolve one exact WordPress media relation, retaining every page outcome.

    Completeness requires a consistent X-WP-TotalPages value or an exhausted
    same-origin rel=next chain. Earlier total headers remain binding when a later
    response omits them. Empty pages do not terminate a chain while next evidence exists.
    """
    pages, records, seen_urls = [], [], set()
    current = relation_url
    expected_pages = None
    expected_total = None
    saw_next = False

    if not _absolute_http_url(api_root):
        return {"state": "PARTIAL", "reason_code": "INVALID_API_ROOT",
                "relation_url": relation_url, "pages": pages, "records": records}
    try:
        page_limit = max(1, min(int(max_pages), 200))
    except (TypeError, ValueError, OverflowError):
        return {"state": "PARTIAL", "reason_code": "INVALID_MEDIA_PAGE_BOUND",
                "relation_url": relation_url, "pages": pages, "records": records}

    def partial(reason_code):
        return {"state": "PARTIAL", "reason_code": reason_code,
                "relation_url": relation_url, "pages": pages, "records": records}

    for page_index in range(page_limit):
        if current in seen_urls:
            return partial("MEDIA_PAGINATION_LOOP")
        if not _same_origin(current, api_root):
            return partial("MEDIA_RELATION_CROSS_ORIGIN")

        match = re.search(r"[?&]page=([^&]*)", current)
        if match:
            try:
                page_num = int(match.group(1))
                if page_num < 1:
                    return partial("MEDIA_PAGE_NUMBER_INVALID")
            except (TypeError, ValueError):
                return partial("MEDIA_PAGE_NUMBER_INVALID")
        else:
            page_num = page_index + 1

        seen_urls.add(current)
        try:
            status, headers, body, final_url, redirect_chain = unpack_fetch_response(fetch(current))
            headers = _headers(headers)
            capture = build_capture_record(current, status, headers, body,
                                           final_url=final_url, redirect_chain=redirect_chain)
        except Exception as exc:
            pages.append({"url": current, "http_status": None, "state": "FETCH_ERROR",
                          "capture": None, "reason": type(exc).__name__})
            return partial("MEDIA_RELATION_FETCH_ERROR")

        # Reject any cross-origin redirect hop, even if the fetcher later returns
        # to the original origin. The body is not parsed as a trusted response.
        chain = redirect_chain if isinstance(redirect_chain, (list, tuple)) else []
        cross_origin_hop = any(not _same_origin(hop, api_root) for hop in chain)
        if (final_url and not _same_origin(final_url, api_root)) or cross_origin_hop:
            pages.append({"url": current, "http_status": status,
                          "state": "REDIRECTED_CROSS_ORIGIN", "capture": capture})
            return partial("MEDIA_REDIRECT_CROSS_ORIGIN")

        data, error, reason = _decode(status, body)
        if error:
            pages.append({"url": current, "http_status": status, "state": error,
                          "reason": reason, "capture": capture})
            return partial("MEDIA_RELATION_HTTP_OR_JSON_ERROR")

        # A singular /media/{id} route returns one object rather than a collection.
        is_single = isinstance(data, dict)
        if is_single:
            batch = [data]
        elif isinstance(data, list):
            batch = data
        else:
            pages.append({"url": current, "http_status": status,
                          "state": "MALFORMED_MEDIA_RESPONSE", "capture": capture})
            return partial("MALFORMED_MEDIA_RESPONSE")

        malformed = 0
        for raw in batch:
            if not isinstance(raw, dict) or not _absolute_http_url(raw.get("source_url")):
                malformed += 1
            else:
                records.append(raw)

        raw_pages = headers.get("x-wp-totalpages")
        raw_total = headers.get("x-wp-total")

        if raw_pages is not None:
            try:
                page_total = int(raw_pages)
                if page_total < 0:
                    raise ValueError
            except (TypeError, ValueError):
                pages.append({"url": current, "http_status": status,
                              "state": "INVALID_TOTAL_PAGES", "records": len(batch),
                              "capture": capture})
                return partial("MEDIA_TOTAL_PAGES_INVALID")
            if expected_pages is not None and page_total != expected_pages:
                pages.append({"url": current, "http_status": status,
                              "state": "TOTAL_PAGES_CHANGED", "records": len(batch),
                              "capture": capture})
                return partial("MEDIA_TOTAL_PAGES_CHANGED")
            expected_pages = page_total

        if raw_total is not None:
            try:
                item_total = int(raw_total)
                if item_total < 0:
                    raise ValueError
            except (TypeError, ValueError):
                pages.append({"url": current, "http_status": status,
                              "state": "INVALID_TOTAL", "records": len(batch),
                              "capture": capture})
                return partial("MEDIA_TOTAL_INVALID")
            if expected_total is not None and item_total != expected_total:
                pages.append({"url": current, "http_status": status,
                              "state": "TOTAL_CHANGED", "records": len(batch),
                              "capture": capture})
                return partial("MEDIA_TOTAL_CHANGED")
            expected_total = item_total

        pages.append({"url": current, "http_status": status,
                      "state": "ITEMS" if batch else "EMPTY", "page_number": page_num,
                      "records": len(batch), "valid_records": len(batch) - malformed,
                      "x_wp_total": raw_total, "x_wp_totalpages": raw_pages,
                      "capture": capture})

        if malformed:
            return partial("MEDIA_RECORD_MISSING_SOURCE_URL")

        if is_single:
            return {"state": "RESOLVED", "reason_code": "MEDIA_OBJECT_RESOLVED",
                    "relation_url": relation_url, "pages": pages, "records": records}

        next_raw = _links(headers.get("link", "")).get("next")
        if next_raw:
            next_url = urljoin(current, next_raw)
            if not _same_origin(next_url, api_root):
                return partial("MEDIA_RELATION_CROSS_ORIGIN_NEXT")
            if expected_pages is not None and page_num >= expected_pages:
                return partial("MEDIA_NEXT_AFTER_TOTAL_PAGES")
            next_match = re.search(r"[?&]page=([^&]*)", next_url)
            if next_match:
                try:
                    next_page_num = int(next_match.group(1))
                except (TypeError, ValueError):
                    return partial("MEDIA_NEXT_PAGE_NUMBER_INVALID")
                if next_page_num < 1:
                    return partial("MEDIA_NEXT_PAGE_NUMBER_INVALID")
                if expected_pages is not None and next_page_num > expected_pages:
                    return partial("MEDIA_PAGE_EXCEEDS_TOTAL")
            saw_next = True
            current = next_url
            continue

        if expected_pages is not None:
            if expected_pages == 0:
                if batch or records:
                    return partial("MEDIA_ITEMS_WITH_ZERO_TOTAL_PAGES")
                if expected_total not in (None, 0):
                    return partial("MEDIA_TOTAL_ITEMS_MISMATCH")
                return {"state": "RESOLVED", "reason_code": "MEDIA_RELATION_EMPTY",
                        "relation_url": relation_url, "pages": pages, "records": records}
            if page_num < expected_pages:
                return partial("MEDIA_PAGINATION_INCOMPLETE")
            if page_num > expected_pages:
                return partial("MEDIA_PAGE_EXCEEDS_TOTAL")
            if expected_total is not None and len(records) != expected_total:
                return partial("MEDIA_TOTAL_ITEMS_MISMATCH")
            return {"state": "RESOLVED",
                    "reason_code": "MEDIA_TOTAL_PAGES_REACHED" if records else "MEDIA_RELATION_EMPTY",
                    "relation_url": relation_url, "pages": pages, "records": records}

        if expected_total is not None and len(records) != expected_total:
            return partial("MEDIA_TOTAL_ITEMS_MISMATCH")
        if saw_next:
            return {"state": "RESOLVED", "reason_code": "MEDIA_REL_NEXT_CHAIN_EXHAUSTED",
                    "relation_url": relation_url, "pages": pages, "records": records}
        if not batch:
            return {"state": "RESOLVED", "reason_code": "MEDIA_RELATION_EMPTY",
                    "relation_url": relation_url, "pages": pages, "records": records}
        return partial("MEDIA_PAGINATION_UNVERIFIED")

    return partial("MEDIA_PAGE_BOUND_REACHED")


def resolve_attachment_relations(result, fetch, *, max_pages=100):
    """Resolve source-advertised WordPress media relations into actual source_url files.

    Returns a deep copy of the result. Relation APIs are never exposed as downloadable
    attachments. Any unresolved relation keeps the reader result PARTIAL.
    """
    if not isinstance(result, dict) or not isinstance(result.get("items"), list):
        return {"state": "PARTIAL", "pagination_complete": False, "items": [],
                "stop_reason": "INVALID_READER_RESULT",
                "attachment_resolution_complete": False,
                "attachment_resolution_errors": [{"reason_code": "INVALID_READER_RESULT"}]}

    resolved = copy.deepcopy(result)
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
        attachments = item.get("attachments", [])
        attachments_valid = isinstance(attachments, list)
        if not attachments_valid:
            errors.append({"item_index": item_index, "reason_code": "ATTACHMENTS_NOT_A_LIST"})
            all_complete = False
            attachments = []

        if not isinstance(relations, list):
            errors.append({"item_index": item_index, "reason_code": "MEDIA_RELATIONS_NOT_A_LIST"})
            all_complete = False
            relations = []

        urls = {a.get("url") for a in attachments
                if isinstance(a, dict) and isinstance(a.get("url"), str)}

        for relation in relations:
            relation_url = relation.get("url") if isinstance(relation, dict) else None
            if not _absolute_http_url(relation_url):
                resolution = {"state": "PARTIAL", "reason_code": "INVALID_MEDIA_RELATION",
                              "relation_url": relation_url, "pages": [], "records": []}
            elif not _absolute_http_url(api_root):
                resolution = {"state": "PARTIAL", "reason_code": "INVALID_API_ROOT",
                              "relation_url": relation_url, "pages": [], "records": []}
            elif not _same_origin(relation_url, api_root):
                resolution = {"state": "PARTIAL", "reason_code": "MEDIA_RELATION_CROSS_ORIGIN",
                              "relation_url": relation_url, "pages": [], "records": []}
            elif relation_url in cache:
                resolution = copy.deepcopy(cache[relation_url])
            else:
                resolution = _resolve_one_media_relation(relation_url, api_root, fetch,
                                                         max_pages=max_pages)
                cache[relation_url] = copy.deepcopy(resolution)

            relation_results.append(copy.deepcopy(resolution))
            if resolution.get("state") != "RESOLVED":
                all_complete = False
                errors.append({"item_index": item_index,
                               "relation_url": resolution.get("relation_url"),
                               "reason_code": resolution.get("reason_code")})

            for media in resolution.get("records", []):
                if not isinstance(media, dict) or not _absolute_http_url(media.get("source_url")):
                    all_complete = False
                    errors.append({"item_index": item_index, "relation_url": relation_url,
                                   "reason_code": "MEDIA_RECORD_SOURCE_URL_INVALID"})
                    continue
                url = media["source_url"]
                if url in urls:
                    duplicate_files += 1
                    continue
                urls.add(url)
                if attachments_valid:
                    title = media.get("title") if isinstance(media.get("title"), dict) else {}
                    attachments.append({"url": url, "label": _text(str(title.get("rendered", ""))),
                                        "source": "wp-media-source-url", "media_id": media.get("id")})

        fields = item.get("source_fields")
        if isinstance(fields, dict):
            fields["wordpress_media_resolution"] = relation_results
        elif relations:
            all_complete = False
            errors.append({"item_index": item_index, "reason_code": "SOURCE_FIELDS_NOT_AN_OBJECT"})

    resolved["attachment_resolution_complete"] = all_complete
    resolved["attachment_resolution_errors"] = errors
    resolved["attachment_resolution_duplicates"] = duplicate_files
    if not all_complete and resolved.get("state") in ("ITEMS", "EMPTY"):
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
    per_page = max(1, min(int(per_page), 100))
    max_pages = max(1, min(int(max_pages), 200))
    if _origin_key(api_root) is None:
        raise ValueError("api_root must be absolute HTTP(S) without credentials")
    base = rest_base.strip("/") if isinstance(rest_base, str) else ""
    if not re.fullmatch(r"[A-Za-z0-9_-]+(?:/[A-Za-z0-9_-]+)*", base):
        raise ValueError("rest_base must contain only safe path segments")
    endpoint = api_root.rstrip("/") + "/wp/v2/" + base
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
                          "capture": None, "reason": type(exc).__name__})
            stop, state = "FETCH_ERROR", "PARTIAL"; break
        chain = redirect_chain if isinstance(redirect_chain, (list, tuple)) else []
        cross_origin_hop = any(not _same_origin(hop, api_root) for hop in chain)
        if (final_url and not _same_origin(final_url, api_root)) or cross_origin_hop:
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
