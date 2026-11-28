"""Source-specific, offline candidate reader for WBSETCL's career table.

Pure HTML parser. It never fetches routes or follows links. The listing date is
kept as a publication date and is never reused as an application deadline.
"""
from __future__ import annotations

import datetime as dt
import re
from html.parser import HTMLParser
from urllib.parse import urljoin

NOTICE_RE = re.compile(r"Employment\s+Notification\s*:\s*([A-Z0-9/._-]+)", re.I)
DATE_RE = re.compile(r"Dated\s*:\s*(\d{2}\.\d{2}\.\d{4})", re.I)

def _norm(value: str) -> str:
    return re.sub(r"\s+", " ", value or "").strip()

def _iso_date(raw: str) -> str | None:
    try:
        return dt.datetime.strptime(raw, "%d.%m.%Y").date().isoformat()
    except (TypeError, ValueError):
        return None

class _CareerTableParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.in_target = False
        self.target_depth = 0
        self.current = None
        self.capture_event = False
        self.capture_title = False
        self.current_link = None
        self.rows = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "table":
            if not self.in_target and attrs.get("id") == "example":
                self.in_target = True
                self.target_depth = 1
            elif self.in_target:
                self.target_depth += 1
            return
        if not self.in_target or self.target_depth != 1:
            return
        if tag == "tr":
            self.current = {"event_parts": [], "title_parts": [], "links": []}
        elif self.current is not None and tag == "p":
            classes = (attrs.get("class") or "").split()
            if "event" in classes:
                self.capture_event = True
        elif self.current is not None and tag == "b":
            self.capture_title = True
        elif self.current is not None and tag == "a":
            self.current_link = {"href": attrs.get("href") or "", "label_parts": []}

    def handle_endtag(self, tag):
        if tag == "a" and self.current_link is not None:
            self.current["links"].append(self.current_link)
            self.current_link = None
        elif tag == "p":
            self.capture_event = False
        elif tag == "b":
            self.capture_title = False
        elif tag == "tr" and self.current is not None:
            self.rows.append(self.current)
            self.current = None
        elif tag == "table" and self.in_target:
            self.target_depth -= 1
            if self.target_depth == 0:
                self.in_target = False

    def handle_data(self, data):
        if self.current is None:
            return
        if self.capture_event:
            self.current["event_parts"].append(data)
        if self.capture_title:
            self.current["title_parts"].append(data)
        if self.current_link is not None:
            self.current_link["label_parts"].append(data)

def read_listing(html: str, listing_url: str) -> dict:
    """Parse the captured WBSETCL table into conservative, source-grounded rows."""
    parser = _CareerTableParser()
    parser.feed(html or "")
    parser.close()
    result = {
        "listing_url": listing_url,
        "state": "UNRECOGNISED",
        "reason": "",
        "items": [],
        "row_errors": [],
        "row_warnings": [],
        "pagination_state": "UNVERIFIED",
        "pagination_evidence": {},
    }
    if not parser.rows:
        result["reason"] = "table#example with direct notice rows was not found"
        return result

    for index, row in enumerate(parser.rows, start=1):
        event = _norm("".join(row["event_parts"]))
        title = _norm("".join(row["title_parts"]))
        if not event and not title and not row["links"]:
            continue
        notice_match = NOTICE_RE.search(event)
        date_match = DATE_RE.search(event)
        raw_date = date_match.group(1) if date_match else None
        published_date = _iso_date(raw_date) if raw_date else None

        attachments = []
        for link in row["links"]:
            href = (link.get("href") or "").strip()
            label = _norm("".join(link.get("label_parts", [])))
            if not href:
                continue
            resolved = urljoin(listing_url, href)
            label_lower = label.lower()
            if "apply online" in label_lower:
                role = "APPLICATION_PORTAL"
            elif "detailed notification" in label_lower:
                role = "DETAILED_NOTIFICATION"
            else:
                role = "SUPPORTING_DOCUMENT"
            attachments.append({"label": label, "url": resolved, "role": role})

        detail = next((x["url"] for x in attachments if x["role"] == "DETAILED_NOTIFICATION"), None)
        application = next((x["url"] for x in attachments if x["role"] == "APPLICATION_PORTAL"), None)
        recruitment_text = event + " " + title
        notice_type = "RECRUITMENT" if re.search(r"recruit|employment|engagement|advertisement\s+for\s+post|appointment", recruitment_text, re.I) else "UNCLASSIFIED"

        item = {
            "notice_reference": notice_match.group(1) if notice_match else None,
            "event_text": event,
            "title": title,
            "notice_type": notice_type,
            "published_date_raw": raw_date,
            "published_date": published_date,
            "detail_notification_url": detail,
            "application_url": application,
            "attachments": attachments,
            "application_window": None,
            "application_window_state": "NOT_PARSED_FROM_LISTING",
            "source_url": listing_url,
        }
        if not notice_match:
            result["row_warnings"].append({"row": index, "warning": "notice row has no standard Employment Notification reference; preserve title and links without inventing an ID"})
        if not title:
            result["row_errors"].append({"row": index, "error": "missing notice title"})
        if raw_date and published_date is None:
            result["row_errors"].append({"row": index, "error": "invalid publication date", "raw_date": raw_date})
        result["items"].append(item)

    init_match = re.search(r"new\s+DataTable\(\s*['\"]#example['\"]\s*,\s*\{(?P<config>.*?)\}\s*\)", html or "", re.I | re.S)
    config = init_match.group("config") if init_match else ""
    ajax_configured = bool(re.search(r"\bajax\s*:", config, re.I))
    server_side_configured = bool(re.search(r"\bserverSide\s*:\s*true", config, re.I))
    version_match = re.search(r"cdn\.datatables\.net/([0-9.]+)/css/dataTables\.dataTables\.css", html or "", re.I)
    result["pagination_evidence"] = {
        "data_table_initialized_for_example": bool(init_match),
        "data_table_version": version_match.group(1) if version_match else None,
        "ajax_configured_for_example": ajax_configured,
        "server_side_configured_for_example": server_side_configured,
        "all_items_present_in_initial_html": len(result["items"]),
        "ui_interaction_performed": False,
    }
    if init_match and not ajax_configured and not server_side_configured and result["items"]:
        result["pagination_state"] = "CLIENT_SIDE_DATATABLE; ALL_ROWS_IN_INITIAL_HTML; AJAX_AND_SERVER_SIDE_NOT_OBSERVED; UI_NOT_INTERACTED"
    result["notice_reference_count"] = sum(bool(x["notice_reference"]) for x in result["items"])
    result["unreferenced_notice_count"] = sum(not bool(x["notice_reference"]) for x in result["items"])
    result["state"] = "ITEMS" if result["items"] else "UNRECOGNISED"
    result["reason"] = f"{len(result['items'])} notice row(s) read; {len(result['row_errors'])} row error(s); {len(result['row_warnings'])} row warning(s)"
    return result
