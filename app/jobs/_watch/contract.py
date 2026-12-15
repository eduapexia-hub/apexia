"""M5 shared contract — Stage 1 verbatim source card, Stage 2 additive enrichment, exactly six kinds.

Standard library only. Pure functions; no network, no storage, no scheduling.
Serializable: every record is a plain dict of JSON types (see to_json / from_json).

Stage 1 (source card): the publisher's exact title, description, date labels/values, the official
  listing URL and detail/attachment URLs, capture metadata and parser limitations. Built once and never
  altered. Its canonical SHA-256 (card_sha256) is stored on it.

Stage 2 (enrichment): normalised fields and a rule-based kind. Every enriched field carries a provenance
  reference (the Stage 1 field name it was derived from). Stage 2 never overwrites Stage 1. Stage 2
  refuses (raises CardError) when the Stage 1 card is missing, malformed, or its checksum no longer
  matches (i.e. it was altered after creation).

Kinds: exactly six, mapped one-to-one to internal snake_case constants. 'unclassified' is the safe
no-match outcome; it is NOT a seventh notice kind.

Out of scope here (directive §14 and §8): deduplication, lifecycle, correction or supersession logic,
memo-number parent linking, Supabase writes, and any scheduling.
"""
import copy
import hashlib
import json
import re

SCHEMA_VERSION = "m5-contract/1"

# Exactly six notice kinds. Mapping is one-to-one with the labels required by the directive.
KIND_LABELS = {
    "application": "Application",
    "cancellation": "Cancellation",
    "panel": "Panel",
    "result": "Result",
    "admit_card": "Admit card",
    "corrigendum": "Corrigendum",
}
UNCLASSIFIED = "unclassified"  # safe no-match outcome, not a notice kind

# Ordered rules. The first match wins; precedence is tested in test_classification_cases.
# Tender-type titles (tender, quotation, NIT, expression of interest) can never be Application,
# Result or Panel: see AGENT DECISION AD-M5-07 in docs/m5/M5_DECISIONS.md.
TENDER_RE = re.compile(r"\btenders?\b|\bquotations?\b|\bniq\b|\bnit\b|\be-?tenders?\b|\bexpressions?\s+of\s+interest\b", re.I)
RULES = [
    ("cancellation", r"\bcancel", "title contains 'cancel'"),
    ("corrigendum", r"corrigend|\baddendum|\bamendment\s+(?:to|of|in)\b|\bmodification\s+(?:to|of)\b",
     "title explicitly identifies a corrigendum, addendum, amendment or modification"),
    ("admit_card", r"admit\s*card|call\s*letter|hall\s*ticket", "title names an admit card or call letter"),
    ("result", r"\bresults?\b|merit\s*list|\bwaiting\s+list\b|\bselected\s+candidates?\b|\bfinally\s+selected\s+candidates?\b|\binterview\s+call\s+list\b|\bshort[\s-]*listed\s+candidates?\s+for\s+(?:written|computer|typing|interview)\b|\bcandidates?\s+who\s+passed\b|\bpassed\s+(?:the\s+)?(?:written|computer|typing)\b|\b(?:eligible|short[\s-]*listed)\s+candidates?\s+for\s+(?:written|computer|typing|interview)\b|\bcandidates?\s+called\s+for\s+(?:written|computer|typing|interview)\b|\bappointment\s+in\s+the\s+post\b",
     "title identifies a result, merit/waiting/selection/interview-call list, passed/eligible/shortlisted candidates or appointment outcome"),
    ("panel", r"\bpann?el\b(?!\s+doors?\b)", "title names a panel ('Panel Door' is a product, not a panel)"),
    ("application", r"advertis|recruitment|applications?\b.{0,120}\binvited|inviting\s+applications?|applications?\s+(?:form\s+)?for\b|application\s+form\b|employment\s+notice\s+for\b|\bwalk[\s-]*in[\s-]*interview\b|\bpost\s+on\s+contractual\s+basis\b|\bengagement\s+of\b|\bvacanc",
     "title identifies a recruitment advertisement/application invitation, walk-in interview or employment notice"),
]
# Bare category labels (site menu/section headings) are not notice titles and are never classified.
CATEGORY_ONLY = {"recruitment", "recruitments", "notice", "notices", "announcement", "announcements",
                 "advertisement", "advertisements", "circular notices", "career", "careers"}
TENDER_BLOCKED = {"result", "panel", "application"}


def classify_kind(title):
    """Return {'kind': <internal key or 'unclassified'>, 'rule': <matched rule text>}."""
    t = (title or "").lower()
    if re.sub(r"[^a-z ]", "", t).strip() in CATEGORY_ONLY:
        return {"kind": UNCLASSIFIED, "rule": "bare category label, not a notice title"}

    # Source-backed process/status titles below are not one of the six notice kinds.
    # Fail closed rather than treating every use of "vacancy" or "revised" as an Application
    # or Corrigendum. See AD-M5-17 and the Session489 frozen capture set.
    if re.search(r"\bfeedback\b.*\bvacancy\s+status\b|\bvacancy\s+status\b|\bvacancy\s+list\b", t):
        return {"kind": UNCLASSIFIED, "rule": "vacancy-status feedback/list, not a candidate-facing application notice"}
    if re.search(r"\brequisition\s+for\s+the\s+post\b", t):
        return {"kind": UNCLASSIFIED, "rule": "requisition notice, not an evidenced candidate-facing application"}
    if re.search(r"\binterview\s+schedule\b", t):
        return {"kind": UNCLASSIFIED, "rule": "interview schedule process update, outside the six notice kinds"}
    # Fail closed on source-backed process notices that mention recruitment/selection but do not
    # advertise a role or name a candidate call/result list. See Session490 WBMSC capture evidence.
    if re.search(r"\bnotice\s+regarding\s+recruitment\s+test\b", t):
        return {"kind": UNCLASSIFIED, "rule": "recruitment-test process notice, not a candidate-facing recruitment notice"}
    if re.search(r"\bselection\s+test\s+for\s+the\s+post\b", t) and not re.search(r"\bcall\s*letter\b", t):
        return {"kind": UNCLASSIFIED, "rule": "selection-test process notice without a candidate list or call letter"}
    if re.search(r"\bdate\s+extension\b|\bextension\s+of\s+date\b|\blast\s+date\b.{0,120}\bextended\b", t):
        return {"kind": UNCLASSIFIED, "rule": "date or application-window extension notice, not a notice kind"}
    if re.search(r"\binterviews?\s*/\s*document\s+verification\b", t):
        return {"kind": UNCLASSIFIED, "rule": "interview/document-verification process update"}
    if re.search(r"\bproceeding\s+of\s+the\s+meeting\s+of\s+the\s+selection\s+committee\b", t):
        return {"kind": UNCLASSIFIED, "rule": "selection-committee proceeding, not a candidate result"}
    if re.search(r"\bcomputer\s+test\s+and\s+interview\s+in\s+response\s+to\s+advertisement\b", t):
        return {"kind": UNCLASSIFIED, "rule": "combined test/interview process notice, not a notice kind"}
    if re.search(r"\bwarning\s+recruitment\b", t):
        return {"kind": UNCLASSIFIED, "rule": "generic recruitment warning, not a candidate-facing notice"}
    if re.search(r"\bwait[\s-]*listed\s+candidates?\b.{0,80}\bguideline\b", t):
        return {"kind": UNCLASSIFIED, "rule": "wait-listed-candidate guideline, not a result list"}
    tender = bool(TENDER_RE.search(t))
    for kind, pattern, why in RULES:
        if re.search(pattern, t):
            if tender and kind in TENDER_BLOCKED:
                continue  # tender-type titles are never Application/Result/Panel; keep looking
            return {"kind": kind, "rule": why + ("; tender-type title: Application/Result/Panel blocked" if tender else "")}
    if tender:
        return {"kind": UNCLASSIFIED, "rule": "tender or quotation title: not a recruitment notice kind"}
    return {"kind": UNCLASSIFIED, "rule": "no rule matched"}


def kind_label(internal_kind):
    """Map an internal kind to its exact public label; 'unclassified' maps to None (no label)."""
    return KIND_LABELS.get(internal_kind)


def canonical_json(obj):
    return json.dumps(obj, ensure_ascii=False, sort_keys=True, separators=(",", ":"))


def sha256_text(text):
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


class CardError(ValueError):
    """Stage 2 refuses: the Stage 1 card is missing, malformed, or its checksum does not match."""


STAGE1_REQUIRED = ("schema_version", "authority_slug", "host", "source_url", "title", "description",
                   "attachments", "capture", "card_sha256")


def _card_body(card):
    """The part of the card covered by card_sha256 (everything except the checksum itself)."""
    return {k: v for k, v in card.items() if k != "card_sha256"}


def build_stage1(item, *, authority_slug, host, source_url, listing_url, capture, origin):
    """Create a Stage 1 verbatim card from one reader item. Values are copied, never rewritten.

    `item` is a dict from reader_table (title, description, start_raw/start_date, end_raw/end_date,
    attachments with raw label and resolved url). Dates are kept as the raw label; the ISO value is
    recorded separately and only when the reader found it unambiguous.
    """
    if not isinstance(item, dict):
        raise CardError("item must be a dict")
    card = {
        "schema_version": SCHEMA_VERSION,
        "authority_slug": authority_slug,
        "origin": origin,
        "host": host,
        "source_url": source_url,
        "listing_url": listing_url,
        "title": item.get("title"),
        "title_source": item.get("title_source", "row-cell" if item.get("title") else "none"),
        "description": item.get("description"),
        "dates": {
            "start_label_raw": item.get("start_raw"),
            "start_iso_if_unambiguous": item.get("start_date"),
            "end_label_raw": item.get("end_raw"),
            "end_iso_if_unambiguous": item.get("end_date"),
        },
        "attachments": [
            {"url": a.get("url"), "label_raw": a.get("label", "")} for a in (item.get("attachments") or [])
        ],
        "capture": capture,
        "limitations": list(item.get("limitations", [])),
        # Preserve reader-native source data under the same Stage 1 checksum.
        # WordPress publication timestamps are not application start/end dates.
        "source_fields": copy.deepcopy(item.get("source_fields", {})),
    }
    card["card_sha256"] = sha256_text(canonical_json(_card_body(card)))
    return card


def verify_stage1(card):
    """Raise CardError unless the card is complete and its checksum matches the body."""
    if not isinstance(card, dict):
        raise CardError("stage1 card missing or not a dict")
    for key in STAGE1_REQUIRED:
        if key not in card:
            raise CardError(f"stage1 card missing field: {key}")
    if card["schema_version"] != SCHEMA_VERSION:
        raise CardError(f"stage1 schema mismatch: {card['schema_version']}")
    expect = sha256_text(canonical_json(_card_body(card)))
    if card["card_sha256"] != expect:
        raise CardError("stage1 card altered: card_sha256 does not match body")
    return True


def build_stage2(card):
    """Additive enrichment from a verified Stage 1 card. Never modifies `card`.

    Every enriched field records `derived_from` (the Stage 1 path it was read from). A null field
    means the evidence did not support a value; it is not guessed.
    """
    verify_stage1(card)
    before = copy.deepcopy(card)
    title = card.get("title")
    result = classify_kind(title)
    enrichment = {
        "schema_version": SCHEMA_VERSION,
        "stage1_card_sha256": card["card_sha256"],
        "kind": result["kind"],
        "kind_label": kind_label(result["kind"]),
        "kind_rule": result["rule"],
        "kind_derived_from": "title",
        "start_date_iso": card["dates"].get("start_iso_if_unambiguous"),
        "start_date_derived_from": "dates.start_iso_if_unambiguous",
        "end_date_iso": card["dates"].get("end_iso_if_unambiguous"),
        "end_date_derived_from": "dates.end_iso_if_unambiguous",
        "attachment_count": len(card["attachments"]),
    }
    assert card == before, "stage2 must not mutate stage1"
    return enrichment


def to_json(record):
    return canonical_json(record)


def from_json(text):
    return json.loads(text)
