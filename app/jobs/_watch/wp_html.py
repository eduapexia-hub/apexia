"""M5 WordPress HTML fallback reader.

This module parses captured HTML only. It performs no network access, retries, URL
construction beyond resolving source-provided relative links, persistence or scheduling.
A page with an advertised next page is PARTIAL until a traversal layer reads that page.
"""
from html.parser import HTMLParser
from urllib.parse import urljoin, urlsplit
import re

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
    result["pagination_complete"] = bool(pagination_observed and not next_url and not off_origin_next and result["state"] in ("ITEMS", "EMPTY"))
    return result


def build_stage1_cards(result, *, authority_slug, host, capture, origin="corpus"):
    """Create shared Stage 1 cards only from a complete, explicitly terminal HTML listing."""
    if result.get("state") != "ITEMS" or not result.get("pagination_complete"):
        return []
    from contract import build_stage1
    cards = []
    for item in result.get("items", []):
        cards.append(build_stage1(item, authority_slug=authority_slug, host=host,
                                  source_url=item.get("source_url") or result.get("listing_url"),
                                  listing_url=result.get("listing_url"), capture=dict(capture), origin=origin))
    return cards
