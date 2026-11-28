"""Shared M5 family-reader publication gate.

Reader modules extract evidence; this module alone turns complete reader results into
Stage 1 cards and Stage 2 additive records. No network, persistence, scheduling or writes.
"""
from copy import deepcopy
from urllib.parse import urlsplit


def _absolute_http_url(value):
    if not isinstance(value, str) or not value.strip():
        return False
    try:
        parsed = urlsplit(value.strip())
        if (parsed.scheme.lower() not in ("http", "https") or not parsed.hostname
                or parsed.username is not None or parsed.password is not None):
            return False
        parsed.port  # reject malformed ports before a fetcher receives this URL
        return True
    except ValueError:
        return False


def _result(state, reader_family, listing_url, source_count=0):
    return {"schema": "m5-family-reader/1", "state": state,
            "reader_family": reader_family, "listing_url": listing_url,
            "source_item_count": source_count, "emitted_count": 0,
            "rejected_count": 0, "rejected_items": [],
            "stage1_cards": [], "stage2_records": [],
            "reason_code": None}


def _effective_capture(result, capture):
    """Merge response-level page and media manifests into the Stage 1 capture record."""
    combined = deepcopy(capture)
    manifests = list(combined.get("page_captures", [])) if isinstance(combined.get("page_captures"), list) else []
    items = result.get("items", []) if isinstance(result.get("items"), list) else []
    pages = result.get("pages", []) if isinstance(result.get("pages"), list) else []
    for page in pages:
        if isinstance(page, dict) and isinstance(page.get("capture"), dict):
            manifests.append(deepcopy(page["capture"]))
    for item in items:
        fields = item.get("source_fields") if isinstance(item, dict) else None
        media = fields.get("wordpress_media_resolution", []) if isinstance(fields, dict) else []
        for relation in media if isinstance(media, list) else []:
            relation_pages = relation.get("pages", []) if isinstance(relation, dict) else []
            for page in relation_pages if isinstance(relation_pages, list) else []:
                if isinstance(page, dict) and isinstance(page.get("capture"), dict):
                    manifests.append(deepcopy(page["capture"]))
    unique, seen = [], set()
    for record in manifests:
        key = (record.get("requested_url"), record.get("body_sha256"), record.get("http_status"))
        if key not in seen:
            seen.add(key)
            unique.append(record)
    if unique:
        combined["page_captures"] = unique
    return combined


def build_cards(result, *, authority_slug, host, capture, origin="corpus",
                reader_family="unknown"):
    """Build cards atomically from one complete, source-proven reader result.

    A single invalid item rejects the entire publication batch. The extracted reader items
    remain available to the caller separately for diagnosis; this function never emits a
    misleading partial subset of Stage 1 cards.
    """
    if not isinstance(result, dict):
        out = _result("PARTIAL", reader_family, None)
        out["reason_code"] = "INVALID_READER_RESULT"
        return out

    listing_url = result.get("listing_url")
    items = result.get("items")
    source_count = len(items) if isinstance(items, list) else 0
    out = _result("PARTIAL", reader_family, listing_url, source_count)

    if result.get("state") not in ("ITEMS", "EMPTY"):
        out["reason_code"] = "READER_STATE_NOT_COMPLETE"
        return out
    if result.get("pagination_complete") is not True:
        out["reason_code"] = "PAGINATION_NOT_COMPLETE"
        return out
    if any(isinstance(item, dict) and item.get("attachment_relations") for item in (result.get("items") or [])):
        if result.get("attachment_resolution_complete") is not True:
            out["reason_code"] = "ATTACHMENT_RELATIONS_NOT_RESOLVED"
            return out
    if not _absolute_http_url(listing_url):
        out["reason_code"] = "INVALID_LISTING_URL"
        return out
    if not isinstance(authority_slug, str) or not authority_slug.strip():
        out["reason_code"] = "INVALID_AUTHORITY_SLUG"
        return out
    if not isinstance(host, str) or not host.strip():
        out["reason_code"] = "INVALID_HOST"
        return out
    if not isinstance(capture, dict) or not capture:
        out["reason_code"] = "MISSING_CAPTURE_PROVENANCE"
        return out
    if not isinstance(origin, str) or not origin.strip():
        out["reason_code"] = "INVALID_ORIGIN"
        return out
    if not isinstance(items, list):
        out["reason_code"] = "ITEMS_NOT_A_LIST"
        return out
    if result.get("state") == "EMPTY":
        if items:
            out["reason_code"] = "EMPTY_STATE_HAS_ITEMS"
            return out
        out.update(state="EMPTY", reason_code="COMPLETE_EMPTY_LISTING")
        return out
    if not items:
        out["reason_code"] = "ITEMS_STATE_HAS_NO_ITEMS"
        return out

    from contract import build_stage1, build_stage2, verify_stage1, CardError

    effective_capture = _effective_capture(result, capture)
    cards, enrichments, rejected = [], [], []
    for index, item in enumerate(items):
        if not isinstance(item, dict):
            rejected.append({"index": index, "reason_code": "ITEM_NOT_AN_OBJECT"})
            continue
        if not isinstance(item.get("title"), str):
            rejected.append({"index": index, "reason_code": "TITLE_NOT_SOURCE_TEXT"})
            continue
        source_url = item.get("source_url") or listing_url
        if not _absolute_http_url(source_url):
            rejected.append({"index": index, "reason_code": "INVALID_SOURCE_URL"})
            continue
        attachments = item.get("attachments", [])
        if not isinstance(attachments, list):
            rejected.append({"index": index, "reason_code": "ATTACHMENTS_NOT_A_LIST"})
            continue
        malformed_attachment = False
        for attachment_index, attachment in enumerate(attachments):
            if not isinstance(attachment, dict) or not _absolute_http_url(attachment.get("url")):
                rejected.append({"index": index, "attachment_index": attachment_index,
                                 "reason_code": "INVALID_ATTACHMENT_URL"})
                malformed_attachment = True
        if malformed_attachment:
            continue
        source_fields = item.get("source_fields", {})
        if not isinstance(source_fields, dict):
            rejected.append({"index": index, "reason_code": "SOURCE_FIELDS_NOT_AN_OBJECT"})
            continue
        try:
            item_capture = deepcopy(effective_capture)
            if isinstance(item.get("source_page_capture"), dict):
                item_capture["item_page_capture"] = deepcopy(item["source_page_capture"])
            card = build_stage1(
                deepcopy(item), authority_slug=authority_slug.strip(), host=host.strip(),
                source_url=source_url, listing_url=listing_url,
                capture=item_capture, origin=origin.strip())
            verify_stage1(card)
            enrichment = build_stage2(card)
            cards.append(card)
            enrichments.append(enrichment)
        except (CardError, TypeError, ValueError, KeyError) as exc:
            rejected.append({"index": index, "reason_code": "STAGE1_BUILD_FAILED",
                             "error_type": type(exc).__name__})

    if rejected:
        out.update(rejected_count=len(rejected), rejected_items=rejected,
                   reason_code="ATOMIC_BATCH_REJECTED")
        return out

    out.update(state="ITEMS", emitted_count=len(cards), stage1_cards=cards,
               stage2_records=enrichments, reason_code="COMPLETE_BATCH_EMITTED")
    return out
