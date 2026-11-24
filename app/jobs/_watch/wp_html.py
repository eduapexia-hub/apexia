"""M5 WordPress HTML fallback reader.

This module parses captured HTML only. It performs no network access, retries, URL
construction beyond resolving source-provided relative links, persistence or scheduling.
A page with an advertised next page is PARTIAL until a traversal layer reads that page.
"""
from html.parser import HTMLParser
from urllib.parse import urljoin, urlsplit
import copy
import re
from source_capture import build_capture_record, unpack_fetch_response

SCHEMA = "m5-wordpress-html/1"
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link",
        "meta", "param", "source", "track", "wbr"}
FILE_EXT = (".pdf", ".doc", ".docx", ".xls", ".xlsx", ".ppt", ".pptx",
            ".odt", ".ods", ".csv", ".zip", ".rtf")
NEXT_TEXT = {"next", "next »", "next ›", "»", "›"}
TITLE_TAGS = {"h1", "h2", "h3", "h4", "h5", "h6"}
DEFAULT_TITLE_CLASSES = {"entry-title", "wp-block-post-title"}
DEFAULT_EXCERPT_CLASSES = {"entry-summary", "wp-block-post-excerpt", "excerpt"}


class _Node:
    __slots__ = ("tag", "attrs", "children", "parent")

    def __init__(self, tag, attrs=None, parent=None):
        self.tag = tag
        self.attrs = dict(attrs or {})
        self.children = []
        self.parent = parent


class _TreeParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = _Node("document")
        self.stack = [self.root]

    def handle_starttag(self, tag, attrs):
        parent = self.stack[-1]
        node = _Node(tag.lower(), attrs, parent)
        parent.children.append(node)
        if tag.lower() not in VOID:
            self.stack.append(node)

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag.lower() not in VOID:
            self.handle_endtag(tag)

    def handle_endtag(self, tag):
        target = tag.lower()
        for i in range(len(self.stack) - 1, 0, -1):
            if self.stack[i].tag == target:
                del self.stack[i:]
                return

    def handle_data(self, data):
        self.stack[-1].children.append(data)


def _walk(node):
    for child in node.children:
        if isinstance(child, _Node):
            yield child
            yield from _walk(child)


def _text(node):
    if isinstance(node, str):
        return node
    return "".join(_text(c) for c in node.children)


def _norm(value):
    return re.sub(r"\s+", " ", value or "").strip()


def _classes(node):
    return set((node.attrs.get("class") or "").split())


def _same_origin(a, b):
    x, y = urlsplit(a), urlsplit(b)
    return (x.scheme.lower(), x.netloc.lower()) == (y.scheme.lower(), y.netloc.lower())


def _is_file_url(url):
    path = urlsplit(url).path.lower()
    return path.endswith(FILE_EXT) or "/wp-content/uploads/" in path


def _candidate_nodes(root, item_tag, item_classes):
    candidates = []
    for node in _walk(root):
        if (item_tag and node.tag == item_tag) or (_classes(node) & item_classes):
            candidates.append(node)
    selected = []
    candidate_ids = {id(n) for n in candidates}
    for node in candidates:
        parent = node.parent
        nested = False
        while parent is not None:
            if id(parent) in candidate_ids:
                nested = True
                break
            parent = parent.parent
        if not nested:
            selected.append(node)
    return selected


def _next_page(root, listing_url):
    """Return (next_url, pagination_observed) using only visible source markup."""
    nodes = list(_walk(root))
    for node in nodes:
        if node.tag != "a":
            continue
        rels = set((node.attrs.get("rel") or "").lower().split())
        if "next" in rels and node.attrs.get("href"):
            return urljoin(listing_url, node.attrs["href"]), True
    for nav in nodes:
        if nav.tag not in ("nav", "div", "ul"):
            continue
        classes = {c.lower() for c in _classes(nav)}
        aria = (nav.attrs.get("aria-label") or "").lower()
        if not ("pagination" in aria or classes & {"pagination", "pegination"}):
            continue
        for link in _walk(nav):
            if link.tag != "a" or not link.attrs.get("href"):
                continue
            if _norm(_text(link)).lower() in NEXT_TEXT:
                return urljoin(listing_url, link.attrs["href"]), True
        return None, True
    return None, False


def _first(nodes):
    return nodes[0] if nodes else None


def read_listing(html_text, listing_url, *, item_tag="article", item_classes=(),
                 title_classes=(), excerpt_classes=(),
                 empty_markers=("no posts found", "no notices found", "no results found")):
    """Parse one captured WordPress HTML page using an evidenced item profile.

    item_tag/item_classes, title_classes and excerpt_classes may be set per host after
    inspection of the actual HTML. Unknown page shapes never become EMPTY.
    """
    parser = _TreeParser()
    parser.feed(html_text or "")
    parser.close()
    root = parser.root
    title_classes = set(title_classes) | DEFAULT_TITLE_CLASSES
    excerpt_classes = set(excerpt_classes) | DEFAULT_EXCERPT_CLASSES
    candidates = _candidate_nodes(root, item_tag, set(item_classes))
    page_text = _norm(_text(root))
    result = {"schema": SCHEMA, "listing_url": listing_url, "state": "UNRECOGNISED",
              "reason": "", "items": [], "row_errors": [], "duplicates": 0,
              "pagination_observed": False, "next_url": None, "pagination_complete": False}
    next_url, pagination_observed = _next_page(root, listing_url)
    result["pagination_observed"] = pagination_observed
    if next_url:
        result["next_url"] = next_url
    off_origin_next = bool(next_url and not _same_origin(next_url, listing_url))
    if off_origin_next:
        # Preserve the current page's readable items, but never follow the foreign URL.
        result["next_url"] = None

    seen = set()
    for index, node in enumerate(candidates, start=1):
        descendants = list(_walk(node))
        headings = [n for n in descendants if n.tag in TITLE_TAGS]
        preferred = [n for n in headings if _classes(n) & title_classes]
        heading = _first(preferred or headings)
        title = _norm(_text(heading)) if heading else ""
        if not title:
            result["row_errors"].append({"item": index, "reason": "article/card has no readable heading"})
            continue

        title_anchors = [n for n in _walk(heading) if n.tag == "a"] if heading else []
        links = [n for n in descendants if n.tag == "a"]
        detail_node = _first(title_anchors)
        if detail_node is None:
            detail_node = next((n for n in links if n.attrs.get("href") and
                                not _is_file_url(urljoin(listing_url, n.attrs["href"])) and
                                _same_origin(urljoin(listing_url, n.attrs["href"]), listing_url)), None)
        detail_url = urljoin(listing_url, detail_node.attrs["href"]) if detail_node and detail_node.attrs.get("href") else listing_url
        if not _same_origin(detail_url, listing_url):
            detail_url = listing_url

        excerpt_nodes = [n for n in descendants if _classes(n) & excerpt_classes]
        para_nodes = [n for n in descendants if n.tag == "p"]
        excerpt_node = _first(excerpt_nodes or para_nodes)
        description = _norm(_text(excerpt_node)) if excerpt_node else ""

        times = [n for n in descendants if n.tag == "time"]
        published = []
        for n in times:
            published.append({"display_text": _norm(_text(n)), "datetime_raw": n.attrs.get("datetime")})

        attachments, attachment_seen = [], set()
        for link in links:
            href = (link.attrs.get("href") or "").strip()
            if not href:
                continue
            absolute = urljoin(listing_url, href)
            if not _is_file_url(absolute) and "download" not in link.attrs:
                continue
            if absolute in attachment_seen:
                continue
            attachment_seen.add(absolute)
            attachments.append({"url": absolute, "label": _norm(_text(link)), "source": "article-link"})

        key = (detail_url, title)
        if key in seen:
            result["duplicates"] += 1
            continue
        seen.add(key)
        result["items"].append({
            "title": title, "title_source": "html:" + (heading.tag if heading else "unknown"),
            "description": description, "start_raw": None, "start_date": None,
            "end_raw": None, "end_date": None, "source_url": detail_url,
            "listing_url": listing_url, "attachments": attachments,
            "source_fields": {"wordpress_html": {
                "item_tag": node.tag, "item_attributes": dict(node.attrs),
                "title_tag": heading.tag if heading else None,
                "title_attributes": dict(heading.attrs) if heading else {},
                "published_times": published, "item_text": _norm(_text(node))
            }},
            "limitations": ["publication time is retained as source metadata, not treated as an application date"]
        })

    if result["row_errors"]:
        content_state = "PARTIAL"
    elif result["items"]:
        content_state = "ITEMS"
    elif any(_norm(marker).lower() in page_text.lower() for marker in empty_markers if marker):
        content_state = "EMPTY"
    else:
        content_state = "UNRECOGNISED"

    if off_origin_next:
        result.update(state="PARTIAL", reason="next-page link leaves the listing origin; foreign link not followed")
    elif next_url:
        result.update(state="PARTIAL", reason="next page advertised; traversal required")
    elif result["row_errors"]:
        # Keep successfully extracted items for diagnosis, but never call the page complete
        # while any configured item container could not yield a title.
        result.update(state="PARTIAL",
                      reason=f"{len(result['row_errors'])} item container(s) were titleless")
    elif result["items"]:
        result.update(state="ITEMS", reason=f"{len(result['items'])} item(s) read")
    elif any(_norm(marker).lower() in page_text.lower() for marker in empty_markers if marker):
        result.update(state="EMPTY", reason="configured explicit empty-state marker found")
    else:
        result.update(state="UNRECOGNISED", reason="no configured item containers or explicit empty-state marker")
    # An evidenced pagination container with no next link is the only terminal-page signal
    # accepted by this one-page reader. Without it, Stage 1 publication remains blocked.
    result["content_state"] = content_state
    result["pagination_complete"] = bool(pagination_observed and not next_url and not off_origin_next and result["state"] in ("ITEMS", "EMPTY"))
    return result



def discover_listing(start_url, fetch, *, max_pages=50, **profile):
    """Traverse a source-provided same-origin next-link chain for one HTML listing.

    fetch(url) -> (http_status, html_text). A fetch failure is recorded once and never retried.
    A chain is complete only when pagination evidence was observed and the terminal page
    contains no next link. Unknown layouts, titleless items, loops and bounds stay PARTIAL.
    """
    max_pages = max(1, min(int(max_pages), 200))
    current = start_url
    seen_urls, seen_items = set(), set()
    pages, items, row_errors = [], [], []
    duplicates = 0
    chain_evidence = False
    saw_next_relation = False
    partial_page_seen = False
    stop_reason = None

    while True:
        if current in seen_urls:
            stop_reason = "PAGINATION_LOOP"
            break
        if len(pages) >= max_pages:
            stop_reason = "PAGE_BOUND_REACHED"
            break
        if not _same_origin(current, start_url):
            stop_reason = "CROSS_ORIGIN_NEXT_LINK"
            break
        seen_urls.add(current)
        try:
            status, headers, body, final_url, redirect_chain = unpack_fetch_response(fetch(current))
            capture = build_capture_record(current, status, headers, body,
                                           final_url=final_url, redirect_chain=redirect_chain)
            if isinstance(body, bytes):
                content_type = str((headers or {}).get("content-type", (headers or {}).get("Content-Type", "")))
                charset = re.search(r"charset\s*=\s*['\"]?([A-Za-z0-9._-]+)", content_type, re.I)
                encoding = charset.group(1) if charset else "utf-8"
                try:
                    html_text = body.decode(encoding)
                except (LookupError, UnicodeDecodeError):
                    html_text = body.decode("utf-8", errors="replace")
                    capture["body_decode_fallback"] = "utf-8-replacement"
            elif isinstance(body, str):
                html_text = body
            else:
                raise TypeError("HTML fetch body must be str or bytes")
        except Exception as exc:
            pages.append({"url": current, "http_status": None, "state": "FETCH_ERROR",
                          "items": 0, "capture": None, "reason": f"{type(exc).__name__}: {exc}"})
            stop_reason = "FETCH_ERROR"
            break
        if final_url and not _same_origin(final_url, start_url):
            pages.append({"url": current, "http_status": status, "state": "REDIRECTED_CROSS_ORIGIN",
                          "items": 0, "capture": capture})
            stop_reason = "REDIRECTED_CROSS_ORIGIN"
            break
        if status != 200:
            pages.append({"url": current, "http_status": status, "state": "HTTP_ERROR",
                          "items": 0, "capture": capture, "reason": f"HTTP {status}"})
            stop_reason = "HTTP_ERROR"
            break
        page = read_listing(html_text, current, **profile)
        next_url = page.get("next_url")
        if page.get("pagination_observed"):
            chain_evidence = True
        if page.get("content_state") not in ("ITEMS", "EMPTY"):
            partial_page_seen = True
        if next_url:
            saw_next_relation = True
        if page.get("row_errors"):
            partial_page_seen = True
            for error in page["row_errors"]:
                row_errors.append({"page_url": current, **error})
        for item in page.get("items", []):
            key = (item.get("source_url"), item.get("title"))
            if key in seen_items:
                duplicates += 1
            else:
                seen_items.add(key)
                item["source_page_capture"] = copy.deepcopy(capture)
                items.append(item)
        pages.append({"url": current, "http_status": status, "state": page.get("state"),
                      "items": len(page.get("items", [])), "next_url": next_url,
                      "pagination_observed": page.get("pagination_observed", False),
                      "capture": capture, "reason": page.get("reason", "")})

        reason = page.get("reason", "")
        if "leaves the listing origin" in reason:
            stop_reason = "CROSS_ORIGIN_NEXT_LINK"
            break
        if next_url:
            if not _same_origin(next_url, start_url):
                stop_reason = "CROSS_ORIGIN_NEXT_LINK"
                break
            if next_url in seen_urls:
                stop_reason = "PAGINATION_LOOP"
                break
            if len(pages) >= max_pages:
                stop_reason = "PAGE_BOUND_REACHED"
                break
            current = next_url
            continue
        if page.get("state") == "UNRECOGNISED":
            stop_reason = "UNRECOGNISED_PAGE"
            break
        if page.get("state") == "PARTIAL":
            partial_page_seen = True
            stop_reason = "PAGE_PARTIAL"
            break
        if page.get("state") not in ("ITEMS", "EMPTY"):
            stop_reason = "INVALID_PAGE_STATE"
            break
        # A first/only page without a pagination control is not assumed to be the whole listing.
        # After a same-origin next-link chain has begun, absence of another next link is terminal.
        if chain_evidence and (page.get("pagination_observed") or len(pages) > 1 or not next_url):
            stop_reason = "PAGINATION_EVIDENCE_EXHAUSTED"
        else:
            stop_reason = "PAGINATION_NOT_EXPOSED"
            partial_page_seen = True
        break

    complete = stop_reason == "PAGINATION_EVIDENCE_EXHAUSTED" and not partial_page_seen
    state = ("ITEMS" if items else "EMPTY") if complete else "PARTIAL"
    if complete and not items and not any(p["state"] == "EMPTY" for p in pages):
        complete, state, stop_reason = False, "PARTIAL", "EMPTY_NOT_CONFIRMED"
    return {"schema": SCHEMA, "listing_url": start_url, "state": state,
            "pages": pages, "pages_read": len(pages), "items": items,
            "unique_items": len(items), "duplicates": duplicates, "row_errors": row_errors,
            "pagination_method": "source-next-link-chain" if saw_next_relation
                                 else "pagination-container" if chain_evidence else "unverified",
            "stop_reason": stop_reason, "pagination_complete": complete}



def build_stage1_cards(result, *, authority_slug, host, capture, origin="corpus"):
    """Compatibility wrapper around the common M5 family-reader publication gate."""
    from family_reader import build_cards
    return build_cards(result, authority_slug=authority_slug, host=host,
                       capture=capture, origin=origin, reader_family="wordpress-html")["stage1_cards"]
