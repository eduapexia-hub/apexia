"""M5 WordPress HTML fallback reader.

This module parses captured HTML only. It performs no network access, retries, URL
construction beyond resolving source-provided relative links, persistence or scheduling.
A page with an advertised next page is PARTIAL until a traversal layer reads that page.
"""
from html.parser import HTMLParser
from urllib.parse import urljoin, urlsplit
import copy
import hashlib
import json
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
    # Normalize default ports and reject embedded credentials in either URL.
    left, right = origin_key_for_table(a), origin_key_for_table(b)
    return left is not None and left == right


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



def _table_header_key(value):
    """Normalise a visible table header for exact, configured alias matching."""
    return re.sub(r"[^a-z0-9]+", " ", _norm(value).lower()).strip()


def _table_cell_nodes(row):
    """Direct table cells only; tolerates malformed HTML nesting of later TR nodes."""
    return [child for child in row.children
            if isinstance(child, _Node) and child.tag in ("td", "th")]


def _strict_dmy(raw):
    raw = _norm(raw)
    match = re.fullmatch(r"(\d{2})/(\d{2})/(\d{4})", raw)
    if not match:
        return None
    import datetime
    day, month, year = (int(value) for value in match.groups())
    try:
        return datetime.date(year, month, day).isoformat()
    except ValueError:
        return None


def origin_key_for_table(value):
    try:
        parsed = urlsplit(value)
        scheme = parsed.scheme.lower()
        if scheme not in ("http", "https") or not parsed.hostname or parsed.username is not None or parsed.password is not None:
            return None
        port = parsed.port or (443 if scheme == "https" else 80)
        return (scheme, parsed.hostname.lower(), port)
    except (TypeError, ValueError):
        return None




def _read_link_group_listing(html_text, listing_url, profile, empty_markers):
    """Read a narrow, source-evidenced static notice link group from a captured page."""
    result = {
        "schema": SCHEMA, "listing_url": listing_url, "state": "UNRECOGNISED",
        "reason": "", "items": [], "row_errors": [], "duplicates": 0,
        "pagination_observed": False, "next_url": None, "pagination_complete": False,
    }
    container_tag = profile.get("container_tag")
    classes = set(profile.get("container_classes", []))
    patterns = profile.get("title_anchor_patterns")
    if (not isinstance(container_tag, str) or not container_tag or not classes
            or not all(isinstance(x, str) and x for x in classes)
            or not isinstance(patterns, (list, tuple)) or not patterns
            or not all(isinstance(x, str) and x for x in patterns)):
        result.update(state="PARTIAL", reason="invalid link-group profile")
        return result
    try:
        compiled = [re.compile(p, re.I) for p in patterns]
    except re.error:
        result.update(state="PARTIAL", reason="invalid title-anchor regular expression")
        return result

    allowed = set(profile.get("allowed_link_origins", []))
    if not all(isinstance(x, str) and origin_key_for_table(x) for x in allowed):
        result.update(state="PARTIAL", reason="invalid allowed_link_origins")
        return result

    parser = _TreeParser()
    parser.feed(html_text or "")
    parser.close()
    root = parser.root
    page_text = _norm(_text(root))
    next_url, pagination_observed = _next_page(root, listing_url)
    result["pagination_observed"] = pagination_observed
    result["next_url"] = next_url
    off_origin_next = bool(next_url and not _same_origin(next_url, listing_url))
    if off_origin_next:
        result["next_url"] = None

    containers = [
        node for node in _walk(root)
        if node.tag == container_tag and (_classes(node) & classes)
    ]
    if not containers:
        result.update(state="UNRECOGNISED", reason="no configured link-group container found")
        return result

    seen = set()
    for container_index, container in enumerate(containers, start=1):
        links = [node for node in _walk(container) if node.tag == "a"]
        matched = []
        for link in links:
            label = _norm(_text(link))
            if label and any(pattern.search(label) for pattern in compiled):
                matched.append((link, label))
        for item_index, (title_link, title) in enumerate(matched, start=1):
            attachment_urls = set()
            attachments = []
            rejected = []
            raw_links = []
            for link in links:
                href = (link.attrs.get("href") or "").strip()
                if not href:
                    continue
                url = urljoin(listing_url, href)
                label = _norm(_text(link))
                raw_links.append({"label": label, "href_raw": href, "resolved_url": url})
                origin = origin_key_for_table(url)
                base_origin = origin_key_for_table(listing_url)
                approved = origin == base_origin or origin in {
                    origin_key_for_table(x) for x in allowed
                }
                if not approved:
                    rejected.append(url)
                    continue
                if _is_file_url(url) or "download" in link.attrs:
                    if url not in attachment_urls:
                        attachment_urls.add(url)
                        attachments.append({
                            "url": url, "label": label, "source": "wordpress-link-group",
                        })

            if not attachments:
                result["row_errors"].append({
                    "container_index": container_index, "item_index": item_index,
                    "reason": "DESCRIPTIVE_LINK_GROUP_HAS_NO_APPROVED_ATTACHMENT",
                    "title": title,
                })
                continue

            item_text = _norm(_text(container))
            identity = item_text + "\n" + "\n".join(sorted(attachment_urls))
            source_item_key = "link-group:" + hashlib.sha256(identity.encode("utf-8")).hexdigest()
            if source_item_key in seen:
                result["duplicates"] += 1
                continue
            seen.add(source_item_key)

            limitations = [
                "captured page does not display a publication date or application closing date; neither was inferred",
                "presence in this historical Career page does not establish that recruitment is currently open",
            ]
            if rejected:
                limitations.append("off-origin links were not followed or attached")

            title_href = (title_link.attrs.get("href") or "").strip()
            result["items"].append({
                "source_item_key": source_item_key,
                "title": title,
                "title_source": "wordpress-link-group-anchor",
                "description": item_text,
                "start_raw": None, "start_date": None,
                "end_raw": None, "end_date": None,
                "source_url": listing_url, "listing_url": listing_url,
                "attachments": attachments,
                "source_fields": {
                    "wordpress_html_link_group": {
                        "container_tag": container.tag,
                        "container_attributes": dict(container.attrs),
                        "container_text": item_text,
                        "matched_title_link_href_raw": title_href,
                        "matched_title_link_url": urljoin(listing_url, title_href) if title_href else None,
                        "raw_links": raw_links,
                        "published_times": [],
                        "profile_id": profile.get("profile_id"),
                    }
                },
                "limitations": limitations,
            })

    if result["row_errors"]:
        result.update(state="PARTIAL", content_state="PARTIAL",
                      reason=f"{len(result['row_errors'])} link-group item(s) failed attachment validation")
    elif result["items"]:
        result.update(state="ITEMS", content_state="ITEMS",
                      reason=f"{len(result['items'])} source link-group item(s) read")
    elif any(_norm(marker).lower() in page_text.lower() for marker in empty_markers if marker):
        result.update(state="EMPTY", content_state="EMPTY",
                      reason="configured explicit empty-state marker found")
    else:
        result.update(state="UNRECOGNISED", content_state="UNRECOGNISED",
                      reason="no descriptive source link matched the profile")

    if off_origin_next:
        result.update(state="PARTIAL", reason="next-page link leaves the listing origin; foreign link not followed")
    elif next_url:
        result.update(state="PARTIAL", reason="next page advertised; traversal required")
    elif (not result["pagination_observed"] and profile.get("single_page_terminal") is True
          and isinstance(profile.get("terminal_evidence"), str)
          and profile["terminal_evidence"].strip()):
        result["pagination_observed"] = True
        result["pagination_method"] = "profile-verified-single-page"
    elif result["pagination_observed"]:
        result["pagination_method"] = "pagination-container"

    if result["state"] in ("ITEMS", "EMPTY") and not result["pagination_observed"]:
        result["reason"] += "; terminal pagination evidence absent"
    result["pagination_complete"] = bool(
        result["pagination_observed"] and not next_url and not off_origin_next
        and result["state"] in ("ITEMS", "EMPTY")
    )
    return result


def _read_table_listing(html_text, listing_url, profile, empty_markers):
    """Parse an evidence-backed WordPress table profile using literal header aliases."""
    result = {
        "schema": SCHEMA, "listing_url": listing_url, "state": "UNRECOGNISED",
        "reason": "", "items": [], "row_errors": [], "duplicates": 0,
        "pagination_observed": False, "next_url": None, "pagination_complete": False,
        "pagination_method": "unverified",
    }
    aliases = profile.get("header_aliases")
    if not isinstance(aliases, dict) or not isinstance(aliases.get("title"), (list, tuple)):
        result.update(state="PARTIAL", reason="table profile must map a title header")
        return result
    allowed_fields = {"title", "description", "published_date", "start_date",
                      "end_date", "attachment", "detail"}
    if set(aliases) - allowed_fields:
        result.update(state="PARTIAL", reason="table profile contains an unsupported field")
        return result
    alias_map = {}
    for field, values in aliases.items():
        if not isinstance(values, (list, tuple)) or not values or not all(isinstance(v, str) for v in values):
            result.update(state="PARTIAL", reason=f"invalid aliases for {field}")
            return result
        alias_map[field] = {_table_header_key(v) for v in values}

    parser = _TreeParser()
    parser.feed(html_text or "")
    parser.close()
    root = parser.root
    page_text = _norm(_text(root))
    next_url, pagination_observed = _next_page(root, listing_url)
    result["pagination_observed"] = pagination_observed
    result["next_url"] = next_url
    off_origin_next = bool(next_url and not _same_origin(next_url, listing_url))
    if off_origin_next:
        result["next_url"] = None

    required_fields = profile.get("required_fields", ["title"])
    if not isinstance(required_fields, (list, tuple)) or not all(field in aliases for field in required_fields):
        result.update(state="PARTIAL", reason="table profile required_fields are invalid")
        return result

    table_classes = set(profile.get("table_classes", []))
    approved_link_origins = set(profile.get("allowed_link_origins", []))
    if not all(isinstance(origin, str) and origin_key_for_table(origin) for origin in approved_link_origins):
        result.update(state="PARTIAL", reason="table profile allowed_link_origins contains an invalid origin")
        return result
    tables = [node for node in _walk(root) if node.tag == "table"]
    selected = None
    selected_header = None
    selected_map = None
    selected_rows = None
    header_row_index = None

    for table in tables:
        if table_classes and not (_classes(table) & table_classes):
            continue
        rows = [node for node in _walk(table) if node.tag == "tr"]
        for row_index, row in enumerate(rows):
            cells = _table_cell_nodes(row)
            if not cells:
                continue
            headers = [_norm(_text(cell)) for cell in cells]
            mapped = {}
            for cell_index, header in enumerate(headers):
                key = _table_header_key(header)
                for field, choices in alias_map.items():
                    if key in choices and field not in mapped:
                        mapped[field] = cell_index
            if all(field in mapped for field in required_fields):
                selected = table
                selected_header = headers
                selected_map = mapped
                selected_rows = rows
                header_row_index = row_index
                break
        if selected is not None:
            break

    if selected is None:
        if any(_norm(marker).lower() in page_text.lower() for marker in empty_markers if marker):
            result.update(state="EMPTY", reason="configured explicit empty-state marker found",
                          content_state="EMPTY")
            if (not pagination_observed and profile.get("single_page_terminal") is True
                    and profile.get("terminal_evidence")):
                result["pagination_observed"] = True
                result["pagination_method"] = "profile-verified-single-page"
            result["pagination_complete"] = bool(result["pagination_observed"] and not next_url and not off_origin_next)
        else:
            result.update(state="UNRECOGNISED",
                          reason="no table matched the configured header aliases and table classes",
                          content_state="UNRECOGNISED")
        if next_url or off_origin_next:
            result.update(state="PARTIAL", reason="next-page link requires traversal")
        return result

    table_rows = []
    for row_index, row in enumerate(selected_rows):
        if row_index <= header_row_index:
            continue
        cells = _table_cell_nodes(row)
        if cells:
            table_rows.append((row_index, cells))

    seen = set()
    for source_row_number, cells in table_rows:
        if len(cells) != len(selected_header):
            result["row_errors"].append({
                "row": source_row_number, "reason": "TABLE_CELL_COUNT_MISMATCH",
                "expected_cells": len(selected_header), "actual_cells": len(cells),
                "text": " | ".join(_norm(_text(cell)) for cell in cells)[:500],
            })
            continue

        def value(field):
            index = selected_map.get(field)
            return _norm(_text(cells[index])) if index is not None else ""

        title = value("title")
        if not title:
            result["row_errors"].append({
                "row": source_row_number, "reason": "TABLE_ROW_TITLE_MISSING",
                "text": " | ".join(_norm(_text(cell)) for cell in cells)[:500],
            })
            continue

        description = value("description")
        published_raw = value("published_date")
        start_raw = value("start_date") or None
        end_raw = value("end_date") or None
        start_iso = _strict_dmy(start_raw) if start_raw else None
        end_iso = _strict_dmy(end_raw) if end_raw else None
        limitations = []
        if start_raw and start_iso is None:
            limitations.append("start date retained verbatim; strict dd/mm/yyyy parse did not succeed")
        if end_raw and end_iso is None:
            limitations.append("end date retained verbatim; strict dd/mm/yyyy parse did not succeed")
        if start_iso and end_iso and start_iso > end_iso:
            start_iso = None
            end_iso = None
            limitations.append("start/end order conflicts in source; both raw labels retained and ISO values left null")

        attachments = []
        link_cells = []
        attachment_index = selected_map.get("attachment")
        detail_index = selected_map.get("detail")
        if attachment_index is not None:
            link_cells.append(cells[attachment_index])
        if detail_index is not None and detail_index != attachment_index:
            link_cells.append(cells[detail_index])

        source_url = listing_url
        seen_attachment_urls = set()
        rejected_links = []
        for cell in link_cells:
            for link in _walk(cell):
                if link.tag != "a":
                    continue
                href = (link.attrs.get("href") or "").strip()
                if not href:
                    if _norm(_text(link)):
                        limitations.append("source row contains a link label with an empty href")
                    continue
                absolute = urljoin(listing_url, href)
                link_origin = origin_key_for_table(absolute)
                listing_origin = origin_key_for_table(listing_url)
                approved = (link_origin == listing_origin or
                            link_origin in {origin_key_for_table(value) for value in approved_link_origins})
                if not approved:
                    rejected_links.append(absolute)
                    continue
                if _is_file_url(absolute) or "download" in link.attrs:
                    if absolute not in seen_attachment_urls:
                        seen_attachment_urls.add(absolute)
                        attachments.append({
                            "url": absolute, "label": _norm(_text(link)),
                            "source": "wordpress-table-link",
                        })
                elif source_url == listing_url:
                    source_url = absolute

        if rejected_links:
            limitations.append("off-origin row link(s) were not followed or attached")
        raw_values = {header: _norm(_text(cells[index]))
                      for index, header in enumerate(selected_header)}
        row_identity = json.dumps(raw_values, ensure_ascii=False, sort_keys=True,
                                  separators=(",", ":"))
        source_item_key = "table-row:" + hashlib.sha256(row_identity.encode("utf-8")).hexdigest()
        if source_item_key in seen:
            result["duplicates"] += 1
            continue
        seen.add(source_item_key)

        source_fields = {
            "wordpress_html_table": {
                "table_attributes": dict(selected.attrs),
                "header_cells": selected_header,
                "column_map": dict(selected_map),
                "source_row_index": source_row_number,
                "raw_cell_values": raw_values,
                "published_date_display_raw": published_raw or None,
                "allowed_link_origins": sorted(approved_link_origins),
                "table_profile_id": profile.get("profile_id"),
            }
        }
        result["items"].append({
            "source_item_key": source_item_key,
            "title": title,
            "title_source": "html-table:" + str(selected_map.get("title")),
            "description": description,
            "start_raw": start_raw,
            "start_date": start_iso,
            "end_raw": end_raw,
            "end_date": end_iso,
            "source_url": source_url,
            "listing_url": listing_url,
            "attachments": attachments,
            "source_fields": source_fields,
            "limitations": limitations,
        })

    if result["row_errors"]:
        result.update(state="PARTIAL", reason=f"{len(result['row_errors'])} table row(s) could not be read",
                      content_state="PARTIAL")
    elif result["items"]:
        result.update(state="ITEMS", reason=f"{len(result['items'])} table row(s) read",
                      content_state="ITEMS")
    elif profile.get("header_only_empty") is True:
        result.update(state="EMPTY", reason="configured header-only empty table",
                      content_state="EMPTY")
    elif any(_norm(marker).lower() in page_text.lower() for marker in empty_markers if marker):
        result.update(state="EMPTY", reason="configured explicit empty-state marker found",
                      content_state="EMPTY")
    else:
        result.update(state="UNRECOGNISED", reason="table found but contained no readable item rows",
                      content_state="UNRECOGNISED")

    if not result["pagination_observed"] and profile.get("single_page_terminal") is True:
        # This flag is only usable via a VERIFIED per-host profile. Its evidence path/hash
        # is recorded by the profile registry and is repeated in the terminal_evidence field.
        if isinstance(profile.get("terminal_evidence"), str) and profile["terminal_evidence"].strip():
            result["pagination_observed"] = True
            result["pagination_method"] = "profile-verified-single-page"
    elif result["pagination_observed"]:
        result["pagination_method"] = "pagination-container" if not next_url else "source-next-link"

    if off_origin_next:
        result.update(state="PARTIAL", reason="next-page link leaves the listing origin; foreign link not followed")
    elif next_url:
        result.update(state="PARTIAL", reason="next page advertised; traversal required")
    elif result["state"] in ("ITEMS", "EMPTY") and not result["pagination_observed"]:
        result["reason"] += "; terminal pagination evidence absent"

    result["pagination_complete"] = bool(
        result["pagination_observed"] and not next_url and not off_origin_next
        and result["state"] in ("ITEMS", "EMPTY")
    )
    return result


def read_listing(html_text, listing_url, *, item_tag="article", item_classes=(),
                 title_classes=(), excerpt_classes=(),
                 empty_markers=("no posts found", "no notices found", "no results found"),
                 table_profile=None, link_group_profile=None):
    """Parse one captured WordPress HTML page using an evidenced item profile.

    item_tag/item_classes, title_classes and excerpt_classes may be set per host after
    inspection of the actual HTML. Unknown page shapes never become EMPTY.
    """
    if table_profile is not None:
        if not isinstance(table_profile, dict):
            return {"schema": SCHEMA, "listing_url": listing_url, "state": "PARTIAL",
                    "reason": "table_profile must be an object", "items": [], "row_errors": [],
                    "duplicates": 0, "pagination_observed": False, "next_url": None,
                    "pagination_complete": False}
        return _read_table_listing(html_text, listing_url, table_profile, empty_markers)

    if link_group_profile is not None:
        if not isinstance(link_group_profile, dict):
            return {"schema": SCHEMA, "listing_url": listing_url, "state": "PARTIAL",
                    "reason": "link_group_profile must be an object", "items": [], "row_errors": [],
                    "duplicates": 0, "pagination_observed": False, "next_url": None,
                    "pagination_complete": False}
        return _read_link_group_listing(html_text, listing_url, link_group_profile, empty_markers)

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

    if origin_key_for_table(start_url) is None:
        stop_reason = "INVALID_START_URL"
    while stop_reason is None:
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
                          "items": 0, "capture": None, "reason": type(exc).__name__})
            stop_reason = "FETCH_ERROR"
            break
        chain = redirect_chain if isinstance(redirect_chain, (list, tuple)) else []
        cross_origin_hop = any(not _same_origin(hop, start_url) for hop in chain)
        if (final_url and not _same_origin(final_url, start_url)) or cross_origin_hop:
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
            source_item_key = item.get("source_item_key")
            key = (("source-item", source_item_key) if source_item_key else
                   ("source-url-title", item.get("source_url"), item.get("title")))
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
