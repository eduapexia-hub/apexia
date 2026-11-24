"""Offline-testable WordPress REST reader. Network I/O is injected by the caller.
No retries, persistence, scheduling, URL guessing or publication occur here.
"""
import html
import json
import re
from urllib.parse import urljoin, urlsplit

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
    found, seen = [], set()
    content = post.get("content") if isinstance(post.get("content"), dict) else {}
    for m in ANCHOR_RE.finditer(content.get("rendered", "") or ""):
        href = _attrs(m.group(1)).get("href", "").strip()
        if not href:
            continue
        url = urljoin(api_root, html.unescape(href))
        path = urlsplit(url).path.lower()
        if (path.endswith(FILE_EXT) or "/wp-content/uploads/" in path) and url not in seen:
            seen.add(url)
            found.append({"url": url, "label": _text(m.group(2)), "source": "content-link"})
    links = post.get("_links") if isinstance(post.get("_links"), dict) else {}
    rel = links.get("wp:attachment", [])
    for item in ([rel] if isinstance(rel, dict) else rel if isinstance(rel, list) else []):
        if isinstance(item, dict) and item.get("href"):
            url = urljoin(api_root, str(item["href"]))
            if url not in seen:
                seen.add(url)
                found.append({"url": url, "label": "WordPress attachment relation", "source": "wp:attachment"})
    return found


def _post(post, api_root, listing_url, rest_base):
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
            "listing_url": listing_url, "attachments": _attachments(post, api_root), "_source_id": post.get("id"),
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
            status, headers, body = fetch(current)
        except Exception as exc:
            pages.append({"url": current, "http_status": None, "state": "FETCH_ERROR", "items": 0,
                          "reason": f"{type(exc).__name__}: {exc}"})
            stop, state = "FETCH_ERROR", "PARTIAL"; break
        headers = _headers(headers)
        data, error, reason = _decode(status, body)
        if error:
            pages.append({"url": current, "http_status": status, "state": error, "items": 0, "reason": reason})
            stop, state = error, "PARTIAL"; break
        if not isinstance(data, list):
            pages.append({"url": current, "http_status": status, "state": "MALFORMED_COLLECTION", "items": 0})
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
                      "items": len(data), "x_wp_total": raw_total, "x_wp_totalpages": raw_pages, "link_next": next_url})
        for raw in data:
            if not isinstance(raw, dict):
                stop, state = "NON_OBJECT_POST", "PARTIAL"; continue
            item = _post(raw, api_root, listing_url, rest_base)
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
                                   ("TOTAL_PAGES_REACHED", "REL_NEXT_CHAIN_EXHAUSTED", "EMPTY_COLLECTION")}


def build_stage1_cards(result, *, authority_slug, host, capture, origin="corpus"):
    """Adapt eligible reader results into the shared immutable M5 Stage 1 contract."""
    if result.get("state") not in ("ITEMS", "EMPTY"):
        return []
    from contract import build_stage1
    cards = []
    for item in result.get("items", []):
        cards.append(build_stage1(item, authority_slug=authority_slug, host=host,
                                  source_url=item.get("source_url") or result.get("listing_url"),
                                  listing_url=result.get("listing_url"), capture=dict(capture), origin=origin))
    return cards
