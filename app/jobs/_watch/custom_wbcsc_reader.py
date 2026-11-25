"""WBCSC ASP.NET NoticeBoard reader — source-specific HTML parsing only.

The observed ListView markup is paired by its ASP.NET control ID suffix, not by table columns.
It reads one captured page; the live source exposes ASP.NET DataPager form-postback controls.
This module performs no network requests or form submissions and emits no Stage 1 cards while
pagination is incomplete.
"""
from datetime import date
from html.parser import HTMLParser
import hashlib
import re
from urllib.parse import urljoin, urlsplit

from contract import build_stage1

SCHEMA = "m5-custom-wbcsc-listview/1"
PROFILE_ID = "WBCSC-NOTICEBOARD-ASPNET-LISTVIEW-2026-11-25"
LISTING_URL = "https://wbcsc.org.in/wbcsc/NoticeBoard.aspx"
HOST = "wbcsc.org.in"
EVIDENCE_PATH = (
    "docs/m5/evidence/custom_host_captures/run-45569485098/"
    "wbcsc-org-in/route-01.html"
)
CAPTURE_SHA256 = "8d2b0d9de0d6a0f24cc40b294053157e0386568b1febfc096d7d5121f7e36f26"

_CONTROL = re.compile(
    r"^ContentPlaceHolder1_ListViewProductsN_(LabelId|LabelName|HyperLink1)_(\d+)$"
)
_VOID = {
    "area", "base", "br", "col", "embed", "hr", "img", "input", "link",
    "meta", "param", "source", "track", "wbr",
}


def _clean(value):
    return re.sub(r"\s+", " ", value or "").strip()


def _date_dmy(raw):
    """Parse only exact dd/mm/yyyy labels; retain malformed source text with null ISO."""
    match = re.fullmatch(r"(\d{2})/(\d{2})/(\d{4})", _clean(raw))
    if not match:
        return None
    try:
        day, month, year = (int(v) for v in match.groups())
        return date(year, month, day).isoformat()
    except ValueError:
        return None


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


class _WBCSCParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.records = {}
        self.active = []
        self.pager_seen = False
        self.pager_text = []
        self.pager_stack = []
        self.pager_controls = []

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        element_id = attributes.get("id", "")
        control = _CONTROL.fullmatch(element_id)
        if control:
            field, index = control.groups()
            index = int(index)
            self.records.setdefault(index, {})
            self.active.append({
                "tag": tag.lower(), "index": index, "field": field,
                "parts": [], "href": attributes.get("href"),
            })

        if element_id == "pager" or "DataPagerProducts" in element_id:
            self.pager_seen = True
        if self.pager_stack and tag.lower() not in _VOID:
            self.pager_stack.append(tag.lower())
        if "DataPagerProducts" in element_id and tag.lower() not in _VOID:
            self.pager_stack.append(tag.lower())

        name = attributes.get("name", "")
        if tag.lower() == "input" and "DataPagerProducts" in name:
            self.pager_controls.append({
                "name": name,
                "value": _clean(attributes.get("value", "")),
                "disabled": "disabled" in attributes,
            })

    def handle_startendtag(self, tag, attrs):
        # Void controls are recorded by handle_starttag and do not affect pager depth.
        self.handle_starttag(tag, attrs)
        if tag.lower() not in _VOID:
            self.handle_endtag(tag)

    def handle_data(self, data):
        for element in self.active:
            element["parts"].append(data)
        if self.pager_stack:
            self.pager_text.append(data)

    def handle_endtag(self, tag):
        target = tag.lower()
        for position in range(len(self.active) - 1, -1, -1):
            element = self.active[position]
            if element["tag"] == target:
                self.active.pop(position)
                record = self.records[element["index"]]
                field = element["field"]
                if field in record:
                    record["_duplicate_" + field] = True
                else:
                    record[field] = _clean("".join(element["parts"]))
                if field == "HyperLink1":
                    record["href_raw"] = element["href"]
                break
        for position in range(len(self.pager_stack) - 1, -1, -1):
            if self.pager_stack[position] == target:
                del self.pager_stack[position:]
                break


def read_listing(html_text, listing_url=LISTING_URL):
    """Parse one captured WBCSC ListView page; never mark a paginated first page complete."""
    result = {
        "schema": SCHEMA, "profile_id": PROFILE_ID, "listing_url": listing_url,
        "state": "UNRECOGNISED", "reason": "", "items": [], "row_errors": [],
        "pagination_observed": False, "pagination_complete": False,
        "pages_read": 1, "stop_reason": "UNRECOGNISED_LAYOUT",
        "pagination": {
            "method": None, "current_page_text": "", "page_button_values": [],
            "next_available": False, "last_available": False, "controls": [],
        },
    }
    if _origin(listing_url) != _origin(LISTING_URL):
        result.update(state="PARTIAL", reason="listing URL is not the captured WBCSC origin",
                      stop_reason="LISTING_ORIGIN_MISMATCH")
        return result

    parser = _WBCSCParser()
    parser.feed(html_text or "")
    parser.close()
    if not parser.records:
        result["reason"] = "no configured WBCSC ListView control IDs found"
        return result

    observed_indices = sorted(parser.records)
    if observed_indices != list(range(max(observed_indices) + 1)):
        result["row_errors"].append({
            "reason": "LISTVIEW_INDEX_SEQUENCE_HAS_GAPS",
            "indices_observed": observed_indices,
        })

    for index in observed_indices:
        row = parser.records[index]
        missing = [field for field in ("LabelId", "LabelName", "HyperLink1", "href_raw")
                   if not row.get(field)]
        duplicate = [field for field in ("LabelId", "LabelName", "HyperLink1")
                     if row.get("_duplicate_" + field)]
        if missing or duplicate:
            result["row_errors"].append({
                "source_index": index, "reason": "INCOMPLETE_OR_DUPLICATE_LISTVIEW_ROW",
                "missing_fields": missing, "duplicate_fields": duplicate,
            })
            continue

        href_raw = row["href_raw"].strip()
        attachment_url = urljoin(listing_url, href_raw)
        if _origin(attachment_url) != _origin(listing_url):
            result["row_errors"].append({
                "source_index": index, "reason": "OFF_ORIGIN_ATTACHMENT_REJECTED",
                "title": row["HyperLink1"], "href_raw": href_raw,
            })
            continue

        date_raw = row["LabelName"]
        date_iso = _date_dmy(date_raw)
        title = row["HyperLink1"]
        serial_raw = row["LabelId"]
        identity = "\n".join((serial_raw, date_raw, title, attachment_url))
        key = "wbcsc-listview:" + hashlib.sha256(identity.encode("utf-8")).hexdigest()
        result["items"].append({
            "source_item_key": key, "title": title,
            "title_source": "ContentPlaceHolder1_ListViewProductsN_HyperLink1",
            "description": None, "start_raw": None, "start_date": None,
            "end_raw": None, "end_date": None,
            "source_url": listing_url, "listing_url": listing_url,
            "attachments": [{"url": attachment_url, "label": title}],
            "limitations": [
                "source page exposes no description; description is left null",
                "displayed date is a source-page date label, not an application start or closing date",
                "the ASP.NET DataPager advertises further pages; this first-page record is not publication-complete",
            ],
            "source_fields": {
                "wbcsc_listview": {
                    "source_index": index, "serial_text_raw": serial_raw,
                    "display_date_raw": date_raw,
                    "display_date_iso_if_unambiguous": date_iso,
                    "attachment_href_raw": href_raw,
                }
            },
        })

    controls = parser.pager_controls
    next_available = any(c["value"].lower() == "next" and not c["disabled"] for c in controls)
    last_available = any(c["value"].lower() == "last" and not c["disabled"] for c in controls)
    page_buttons = [c["value"] for c in controls if c["value"].isdigit()]
    result["pagination"] = {
        "method": "asp-net-datapager-form-postback" if parser.pager_seen else None,
        "current_page_text": _clean("".join(parser.pager_text)),
        "page_button_values": page_buttons,
        "next_available": next_available, "last_available": last_available,
        "controls": controls,
    }
    result["pagination_observed"] = parser.pager_seen
    result["pagination_complete"] = bool(
        parser.pager_seen and not next_available and not last_available
    )
    if next_available or last_available:
        result["stop_reason"] = "ASP_NET_FORM_POSTBACK_REQUIRED"
        result["reason"] = (
            "DataPager exposes enabled Next/Last submit controls; the capture reader does not "
            "submit ASP.NET postback forms"
        )
    elif not parser.pager_seen:
        result["stop_reason"] = "PAGINATION_NOT_EXPOSED"
        result["reason"] = "no visible terminal pagination evidence was captured"
    elif result["row_errors"]:
        result["stop_reason"] = "ROW_PARSE_ERRORS"
        result["reason"] = "one or more ListView items failed strict parsing"
    else:
        result["stop_reason"] = "PAGER_TERMINAL"
        result["reason"] = "DataPager present with no enabled Next/Last controls"

    if result["row_errors"] or not result["pagination_complete"]:
        result["state"] = "PARTIAL"
    elif result["items"]:
        result["state"] = "ITEMS"
    else:
        result["state"] = "EMPTY"
    return result


def build_stage1_cards(result, *, authority_slug, host, origin, capture):
    """Create immutable Stage 1 only for a fully parsed, terminally paginated listing."""
    if (not isinstance(result, dict) or result.get("state") != "ITEMS"
            or result.get("pagination_complete") is not True or result.get("row_errors")):
        return []
    return [
        build_stage1(
            item, authority_slug=authority_slug, host=host, origin=origin,
            source_url=item["source_url"], listing_url=item["listing_url"], capture=capture,
        )
        for item in result["items"]
    ]
