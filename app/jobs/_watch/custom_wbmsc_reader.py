"""Offline WBMSC listing-table parser candidate.

This module parses only the pinned public GET capture. It performs no network access,
PDF retrieval, form submission, persistence, scheduling or Stage 1 publication.
The saved route contains no positive terminal-pagination evidence, so the result is
always PARTIAL until a future source capture supports an explicit completeness rule.
The parser is not registered as an admitted source profile.
"""
from datetime import datetime
from html.parser import HTMLParser
import hashlib
import re
from urllib.parse import urljoin, urlsplit

PARSER_ID = "WBMSC-RECRUITMENT-TABLE-CAPTURE-CANDIDATE-2026-11-25"
SCHEMA = "m5-wbmsc-recruitment-table/1"
LISTING_URL = "https://wbmsc.gov.in/recruitment-notice.php"
HOST = "wbmsc.gov.in"
PROFILE_ID = "WBMSC-RECRUITMENT-NOTICE-TABLE-2026-11-25"
FIXTURE_PATH = "app/jobs/_tests/m5/fixtures/m5_classifier_ground_truth_2026-12-12.csv"
EVIDENCE_PATH = (
    "docs/m5/evidence/custom_host_captures/run-45691273691/"
    "wbmsc-gov-in/route-01.html"
)
CAPTURE_SHA256 = (
    "1315bfcbf6aa41ce740c9d241794c3ec6922f67fa95dcb0f4fadcd418f014449"
)
_TABLE_CLASS = "tender-tabl"
_EXPECTED_HEADERS = ("SL NO", "DESCRIPTION", "RECRUITMENT NO", "DATE")
_VOID = {
    "area", "base", "br", "col", "embed", "hr", "img", "input", "link",
    "meta", "param", "source", "track", "wbr",
}
_PAGINATION_MARKER = re.compile(
    r"""(?:\brel\s*=\s*["']next["']|"""
    r"""(?:id|class)\s*=\s*["'][^"']*(?:pagination|pager|page-nav)[^"']*|"""
    r"""<input\b[^>]*(?:name|value)\s*=\s*["'][^"']*(?:next|last)[^"']*["'])""",
    re.IGNORECASE,
)


def _clean(value):
    return re.sub(r"\s+", " ", value or "").strip()


def _origin(url):
    try:
        parsed = urlsplit(url)
        scheme = parsed.scheme.lower()
        if scheme not in ("http", "https") or not parsed.hostname:
            return None
        if parsed.username is not None or parsed.password is not None:
            return None
        port = parsed.port or (443 if scheme == "https" else 80)
        return scheme, parsed.hostname.lower(), port
    except (TypeError, ValueError):
        return None


def _display_date_iso(raw):
    """Return ISO only for an exact English weekday/month display date."""
    value = _clean(raw)
    try:
        parsed = datetime.strptime(value, "%A, %B %d, %Y").date()
    except (TypeError, ValueError):
        return None
    return parsed.isoformat() if parsed.strftime("%A, %B %d, %Y") == value else None


class _ListingParser(HTMLParser):
    """Extract rows only from the exact source table class; no generic table guessing."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.tables = []
        self.target_table_count = 0
        self.active_rows = None
        self.table_depth = 0
        self.current_row = None
        self.current_cell = None
        self.current_link = None

    def _finish_row(self):
        if self.active_rows is not None and self.current_row is not None:
            self.active_rows.append(self.current_row)
        self.current_row = None
        self.current_cell = None
        self.current_link = None

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        if tag.lower() == "table":
            classes = (attributes.get("class") or "").split()
            if self.active_rows is None:
                if _TABLE_CLASS in classes:
                    self.target_table_count += 1
                    self.active_rows = []
                    self.table_depth = 1
            else:
                self.table_depth += 1
            return

        if self.active_rows is None or self.table_depth != 1:
            return

        if tag.lower() == "tr":
            self._finish_row()
            self.current_row = []
        elif tag.lower() in ("td", "th") and self.current_row is not None:
            self.current_cell = {"text": [], "links": []}
            self.current_row.append(self.current_cell)
        elif tag.lower() == "a" and self.current_cell is not None:
            self.current_link = {
                "href": attributes.get("href"),
                "text": [],
            }
            self.current_cell["links"].append(self.current_link)

    def handle_endtag(self, tag):
        target = tag.lower()
        if target == "a":
            self.current_link = None
        elif target in ("td", "th"):
            self.current_cell = None
        elif target == "tr":
            self._finish_row()
        elif target == "table" and self.active_rows is not None:
            self.table_depth -= 1
            if self.table_depth <= 0:
                self._finish_row()
                self.tables.append(self.active_rows)
                self.active_rows = None
                self.table_depth = 0

    def handle_data(self, data):
        if self.active_rows is None or self.table_depth != 1:
            return
        if self.current_cell is not None:
            self.current_cell["text"].append(data)
        if self.current_link is not None:
            self.current_link["text"].append(data)

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag.lower() not in _VOID:
            self.handle_endtag(tag)


def read_listing(html_text, listing_url=LISTING_URL):
    """Parse captured source rows, but never infer that one page is a complete listing."""
    result = {
        "schema": SCHEMA,
        "parser_id": PARSER_ID,
        "profile_id": PROFILE_ID,
        "listing_url": listing_url,
        "state": "UNRECOGNISED",
        "reason": "",
        "items": [],
        "row_errors": [],
        "pagination_observed": False,
        "pagination_complete": False,
        "pages_read": 1,
        "stop_reason": "UNRECOGNISED_LAYOUT",
        "pagination": {
            "method": None,
            "observed": False,
            "complete": False,
            "terminal_evidence": False,
        },
    }

    if listing_url != LISTING_URL or _origin(listing_url) != _origin(LISTING_URL):
        result.update(
            state="PARTIAL",
            reason="listing URL does not match the pinned WBMSC route",
            stop_reason="LISTING_URL_MISMATCH",
        )
        return result

    if not isinstance(html_text, str) or not html_text:
        result["reason"] = "captured HTML text is required"
        return result

    parser = _ListingParser()
    parser.feed(html_text)
    parser.close()

    if parser.target_table_count != 1 or len(parser.tables) != 1:
        result["reason"] = "expected exactly one table with the configured tender-tabl class"
        result["stop_reason"] = "TARGET_TABLE_MISSING_OR_AMBIGUOUS"
        return result

    rows = parser.tables[0]
    if not rows:
        result["reason"] = "configured listing table is empty"
        return result

    headers = tuple(
        _clean("".join(cell["text"])).upper() for cell in rows[0]
    )
    if headers != _EXPECTED_HEADERS:
        result["reason"] = (
            "configured listing table header does not match the pinned four-column contract"
        )
        result["stop_reason"] = "TABLE_HEADER_MISMATCH"
        return result

    data_rows = rows[1:]
    observed_serials = []

    for row_index, cells in enumerate(data_rows, start=1):
        if len(cells) != 4:
            result["row_errors"].append({
                "row_index": row_index,
                "reason": "SOURCE_ROW_CELL_COUNT_MISMATCH",
                "cell_count": len(cells),
            })
            continue

        serial_raw = _clean("".join(cells[0]["text"]))
        title_cell = _clean("".join(cells[1]["text"]))
        recruitment_raw = _clean("".join(cells[2]["text"]))
        display_date_raw = _clean("".join(cells[3]["text"]))
        links = cells[1]["links"]

        if serial_raw.isdigit():
            observed_serials.append(int(serial_raw))

        if not serial_raw.isdigit() or not title_cell or not recruitment_raw or not display_date_raw:
            result["row_errors"].append({
                "row_index": row_index,
                "reason": "SOURCE_ROW_REQUIRED_TEXT_MISSING",
                "serial_raw": serial_raw,
            })
            continue
        if len(links) != 1:
            result["row_errors"].append({
                "row_index": row_index,
                "reason": "SOURCE_ROW_EXPECTED_EXACTLY_ONE_ATTACHMENT_LINK",
                "link_count": len(links),
            })
            continue

        href_raw = (links[0].get("href") or "").strip()
        title = _clean("".join(links[0].get("text") or []))
        if not href_raw or not title or title != title_cell:
            result["row_errors"].append({
                "row_index": row_index,
                "reason": "SOURCE_ROW_TITLE_OR_ATTACHMENT_MISMATCH",
            })
            continue

        attachment_url = urljoin(listing_url, href_raw)
        parsed_attachment = urlsplit(attachment_url)
        if (_origin(attachment_url) != _origin(listing_url)
                or not parsed_attachment.path.lower().endswith(".pdf")):
            result["row_errors"].append({
                "row_index": row_index,
                "reason": "ATTACHMENT_NOT_SAME_ORIGIN_PDF",
                "href_raw": href_raw,
            })
            continue

        identity = "\n".join((
            serial_raw, title, recruitment_raw, display_date_raw, href_raw,
        ))
        item_key = "wbmsc-row:" + hashlib.sha256(identity.encode("utf-8")).hexdigest()
        result["items"].append({
            "source_item_key": item_key,
            "title": title,
            "title_source": "tender-tabl description anchor",
            "description": None,
            "start_raw": None,
            "start_date": None,
            "end_raw": None,
            "end_date": None,
            "source_url": listing_url,
            "listing_url": listing_url,
            "attachments": [{"url": attachment_url, "label": title}],
            "limitations": [
                "the displayed date is source-page metadata, not an application opening or closing date",
                "the linked PDF is metadata only and has not been fetched or inspected",
                "one saved HTML page does not prove listing completeness or terminal pagination",
            ],
            "source_fields": {
                "wbmsc_recruitment_table": {
                    "source_serial_raw": serial_raw,
                    "serial_text_raw": serial_raw,
                    "recruitment_reference_raw": recruitment_raw,
                    "recruitment_number_raw": recruitment_raw,
                    "display_date_raw": display_date_raw,
                    "display_date_iso_if_unambiguous": _display_date_iso(display_date_raw),
                    "attachment_href_raw": href_raw,
                }
            },
        })

    expected_serials = list(range(1, 69))
    if len(data_rows) != 68 or len(result["items"]) != 68:
        result["row_errors"].append({
            "reason": "CAPTURED_PROFILE_ROW_COUNT_MISMATCH",
            "expected": 68,
            "observed_source_rows": len(data_rows),
            "observed_parsed_items": len(result["items"]),
        })
    if observed_serials != expected_serials:
        result["row_errors"].append({
            "reason": "SOURCE_SERIAL_SEQUENCE_NOT_CONTIGUOUS",
            "expected_serials": expected_serials,
            "observed_serials": observed_serials,
        })

    pagination_observed = bool(_PAGINATION_MARKER.search(html_text))
    result["pagination_observed"] = pagination_observed
    result["pagination"] = {
        "method": None,
        "observed": pagination_observed,
        "complete": False,
        "terminal_evidence": False,
    }
    result["state"] = "PARTIAL"
    result["pagination_complete"] = False
    if result["row_errors"]:
        result["stop_reason"] = "ROW_PARSE_ERRORS"
        result["reason"] = "one or more rows failed the strict source-table contract"
    else:
        result["stop_reason"] = "PAGINATION_TERMINAL_EVIDENCE_ABSENT"
        result["reason"] = (
            "all visible source rows were parsed, but this capture contains no positive "
            "terminal-page evidence; publication completeness remains unverified"
        )
    return result
