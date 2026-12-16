"""Offline WBMSC reader for the pinned 25-Nov-2026 recruitment table."""
from datetime import datetime
from html.parser import HTMLParser
import hashlib
import re
from urllib.parse import urljoin, urlsplit

SCHEMA = "m5-custom-wbmsc-table/1"
PROFILE_ID = "WBMSC-RECRUITMENT-NOTICE-TABLE-2026-11-25"
LISTING_URL = "https://wbmsc.gov.in/recruitment-notice.php"
HOST = "wbmsc.gov.in"
EVIDENCE_PATH = "docs/m5/evidence/custom_host_captures/run-45691273691/wbmsc-gov-in/route-01.html"
CAPTURE_SHA256 = "1315bfcbf6aa41ce740c9d241794c3ec6922f67fa95dcb0f4fadcd418f014449"
FIXTURE_PATH = "app/jobs/_tests/m5/fixtures/m5_classifier_ground_truth_2026-12-12.csv"

def _clean(value):
    return re.sub(r"\s+", " ", value or "").strip()

def _origin(url):
    try:
        parsed = urlsplit(url)
        scheme = parsed.scheme.lower()
        if scheme not in ("http", "https") or not parsed.hostname or parsed.username is not None or parsed.password is not None:
            return None
        return scheme, parsed.hostname.lower(), parsed.port or (443 if scheme == "https" else 80)
    except (TypeError, ValueError):
        return None

def _date_iso_if_unambiguous(raw):
    value = _clean(raw)
    try:
        parsed = datetime.strptime(value, "%A, %B %d, %Y").date()
    except (TypeError, ValueError):
        return None
    return parsed.isoformat() if parsed.strftime("%A, %B %d, %Y") == value else None

class _WBMSCTableParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.table_depth = 0
        self.rows = []
        self.row = None
        self.cell = None
        self.anchor = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        tag = tag.lower()
        if tag == "table":
            if self.table_depth:
                self.table_depth += 1
            elif "tender-tabl" in (attrs.get("class") or "").split():
                self.table_depth = 1
            return
        if not self.table_depth:
            return
        if tag == "tr" and self.table_depth == 1 and self.row is None:
            self.row = []
        elif tag in ("td", "th") and self.row is not None and self.cell is None:
            self.cell = {"parts": [], "anchors": []}
        elif tag == "a" and self.cell is not None:
            self.anchor = {"href": attrs.get("href"), "parts": []}

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        self.handle_endtag(tag)

    def handle_data(self, data):
        if self.cell is not None:
            self.cell["parts"].append(data)
        if self.anchor is not None:
            self.anchor["parts"].append(data)

    def handle_endtag(self, tag):
        tag = tag.lower()
        if tag == "a" and self.anchor is not None:
            self.anchor["text"] = _clean("".join(self.anchor["parts"]))
            if self.cell is not None:
                self.cell["anchors"].append(self.anchor)
            self.anchor = None
        elif tag in ("td", "th") and self.cell is not None:
            self.cell["text"] = _clean("".join(self.cell["parts"]))
            if self.row is not None:
                self.row.append(self.cell)
            self.cell = None
        elif tag == "tr" and self.row is not None:
            self.rows.append(self.row)
            self.row = None
        elif tag == "table" and self.table_depth:
            self.table_depth -= 1

def read_listing(html_text, listing_url=LISTING_URL):
    result = {
        "schema": SCHEMA, "profile_id": PROFILE_ID, "listing_url": listing_url,
        "state": "UNRECOGNISED", "reason": "", "items": [], "row_errors": [],
        "pagination_observed": False, "pagination_complete": False, "pages_read": 1,
        "stop_reason": "UNRECOGNISED_LAYOUT",
        "pagination": {"method": None, "terminal_evidence": False},
    }
    if _origin(listing_url) != _origin(LISTING_URL):
        result.update(state="PARTIAL", reason="listing URL is not the captured WBMSC origin",
                      stop_reason="LISTING_ORIGIN_MISMATCH")
        return result
    parser = _WBMSCTableParser()
    parser.feed(html_text or "")
    parser.close()
    if not parser.rows:
        result["reason"] = "configured tender-tabl recruitment table not found"
        return result

    source_rows = []
    for row_index, cells in enumerate(parser.rows, start=1):
        texts = [cell.get("text", "") for cell in cells]
        if texts and texts[0].upper() in ("SL NO", "SL. NO", "SERIAL NO"):
            continue
        if not any(texts):
            continue
        if len(cells) != 4:
            result["row_errors"].append({"source_row_index": row_index,
                "reason": "EXPECTED_FOUR_TABLE_CELLS", "cell_count": len(cells)})
            continue
        serial_raw = texts[0]
        anchors = cells[1].get("anchors", [])
        if not re.fullmatch(r"\d+", serial_raw):
            result["row_errors"].append({"source_row_index": row_index,
                "reason": "INVALID_SERIAL", "serial_text_raw": serial_raw})
            continue
        if len(anchors) != 1 or not anchors[0].get("text") or not anchors[0].get("href"):
            result["row_errors"].append({"source_row_index": row_index,
                "reason": "INCOMPLETE_OR_AMBIGUOUS_NOTICE_LINK", "anchor_count": len(anchors)})
            continue
        title, href_raw = anchors[0]["text"], anchors[0]["href"].strip()
        attachment_url = urljoin(listing_url, href_raw)
        if _origin(attachment_url) != _origin(listing_url):
            result["row_errors"].append({"source_row_index": row_index,
                "reason": "OFF_ORIGIN_ATTACHMENT_REJECTED", "title": title, "href_raw": href_raw})
            continue
        recruitment_raw, display_date_raw = texts[2], texts[3]
        identity = "\n".join((serial_raw, title, recruitment_raw, display_date_raw, href_raw))
        source_key = "wbmsc-table:" + hashlib.sha256(identity.encode("utf-8")).hexdigest()
        source_rows.append({
            "source_item_key": source_key, "title": title, "description": None,
            "start_raw": None, "start_date": None, "end_raw": None, "end_date": None,
            "source_url": listing_url, "listing_url": listing_url,
            "attachments": [{"url": attachment_url, "label": title}],
            "limitations": [
                "description is not exposed as a separate table field",
                "displayed date is source-page metadata, not an application start or closing date",
                "saved capture contains no positive terminal-pagination evidence",
                "PDF attachments were not fetched or inspected",
            ],
            "source_fields": {"wbmsc_recruitment_table": {
                "serial_text_raw": serial_raw, "recruitment_number_raw": recruitment_raw,
                "display_date_raw": display_date_raw,
                "display_date_iso_if_unambiguous": _date_iso_if_unambiguous(display_date_raw),
                "attachment_href_raw": href_raw,
            }},
        })

    serials = [int(item["source_fields"]["wbmsc_recruitment_table"]["serial_text_raw"])
               for item in source_rows]
    if len(source_rows) != 68:
        result["row_errors"].append({"reason": "CAPTURED_PROFILE_ROW_COUNT_MISMATCH",
                                     "expected": 68, "observed": len(source_rows)})
    if serials != list(range(1, 69)):
        result["row_errors"].append({"reason": "SOURCE_SERIAL_SEQUENCE_NOT_CONTIGUOUS",
                                     "serials_observed": serials})
    result["items"] = source_rows
    result["pagination"] = {"method": None, "terminal_evidence": False,
        "reason": "no pagination control or positive terminal-page marker observed in saved capture"}
    result["stop_reason"] = "ROW_PARSE_ERRORS" if result["row_errors"] else "PAGINATION_NOT_PROVEN"
    result["reason"] = ("one or more source rows failed strict parsing" if result["row_errors"]
                        else f"{len(source_rows)} source rows parsed; terminal completeness unproven")
    result["state"] = "PARTIAL"
    return result

def build_stage1_cards(result, *, authority_slug, host, origin, capture):
    """Fail closed: this captured profile has no positive terminal-page evidence."""
    return []
