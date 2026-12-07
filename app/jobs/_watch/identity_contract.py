"""Offline B2G-5 identity/provenance primitives; no network, storage or scheduling.

Identity quality is explicit: URL/key identities are stronger than title/date fallback.
These identifiers are observation keys, not proof of legal/business notice identity.
"""
from dataclasses import dataclass
from enum import Enum
from hashlib import sha256
import ipaddress
import json
from urllib.parse import urlsplit, urlunsplit


class IdentityError(ValueError):
    """Required identity/provenance input is absent or malformed."""


class PollState(str, Enum):
    COMPLETE_ITEMS = "COMPLETE_ITEMS"
    COMPLETE_EMPTY = "COMPLETE_EMPTY"
    PARTIAL = "PARTIAL"
    BLOCKED_ROBOTS = "BLOCKED_ROBOTS"
    BLOCKED_POLICY = "BLOCKED_POLICY"
    FETCH_ERROR = "FETCH_ERROR"
    RATE_LIMITED = "RATE_LIMITED"
    UNRECOGNISED = "UNRECOGNISED"
    MALFORMED = "MALFORMED"


COMPLETE = {PollState.COMPLETE_ITEMS, PollState.COMPLETE_EMPTY}


@dataclass(frozen=True)
class IdentityResult:
    value: str
    method: str
    confidence: str


def _canonical_host(host: str) -> str:
    """Normalize a hostname/IP literal without accepting URL paths, credentials or ports."""
    if not isinstance(host, str) or not host.strip():
        raise IdentityError("official host required")
    raw = host.strip()
    if any(ch in raw for ch in "/?#@") or "://" in raw:
        raise IdentityError("official host must be a hostname or IP literal only")
    # urlsplit treats bare IPv6 colons as a port delimiter; recognize IP literals first.
    try:
        address = ipaddress.ip_address(raw.strip("[]"))
        return f"[{address.compressed}]" if address.version == 6 else address.compressed
    except ValueError:
        pass
    try:
        parsed = urlsplit("//" + raw)
        hostname = parsed.hostname
        if parsed.port is not None:
            raise IdentityError("official host must not include a port")
    except ValueError as exc:
        raise IdentityError("malformed official host") from exc
    if not hostname or parsed.path or parsed.query or parsed.fragment or parsed.username is not None:
        raise IdentityError("malformed official host")
    hostname = hostname.rstrip(".").lower()
    try:
        ascii_host = hostname.encode("idna").decode("ascii")
    except UnicodeError as exc:
        raise IdentityError("invalid internationalized hostname") from exc
    labels = ascii_host.split(".")
    if (not ascii_host or len(ascii_host) > 253
            or any(not label or len(label) > 63
                   or label.startswith("-") or label.endswith("-")
                   or not all(ch.isalnum() or ch == "-" for ch in label)
                   for label in labels)):
        raise IdentityError("invalid DNS hostname")
    return ascii_host


def canonical_source_url(url: str) -> str:
    """Conservative URL canonicalization; preserve path/query semantics and original separately."""
    if not isinstance(url, str) or not url.strip():
        raise IdentityError("source URL required")
    try:
        p = urlsplit(url.strip())
        port = p.port
    except ValueError as exc:
        raise IdentityError("malformed URL authority/port") from exc
    scheme = p.scheme.lower()
    if scheme not in ("http", "https") or not p.hostname:
        raise IdentityError("absolute HTTP(S) URL required")
    if p.username is not None or p.password is not None:
        raise IdentityError("userinfo is prohibited in source identity URL")
    host = _canonical_host(p.hostname)
    if port is not None and not ((scheme == "http" and port == 80)
                                 or (scheme == "https" and port == 443)):
        authority = f"{host}:{port}" if not host.startswith("[") else f"{host}:{port}"
    else:
        authority = host
    path = p.path or "/"
    # Fragment is client-side and excluded from fetch identity; query ordering/content retained.
    return urlunsplit((scheme, authority, path, p.query, ""))


def _stable_hash(kind: str, payload: dict) -> str:
    encoded = json.dumps({"kind": kind, "payload": payload}, sort_keys=True,
                         separators=(",", ":"), ensure_ascii=False).encode("utf-8")
    return sha256(encoded).hexdigest()


def source_identity(source_key: str, official_host: str) -> IdentityResult:
    """Require a controlled registry key; host is descriptive and cannot alone collapse sources."""
    if not isinstance(source_key, str) or not source_key.strip():
        raise IdentityError("stable source registry key required")
    host = _canonical_host(official_host)
    return IdentityResult("src_" + _stable_hash("source", {
        "registry_key": source_key.strip(), "host": host
    }), "registry-key+host", "registry")


def item_identity(source_id: str, *, detail_url: str | None = None,
                  listing_url: str | None = None, source_item_key: str | None = None,
                  title: str | None = None, date_label: str | None = None) -> IdentityResult:
    """Choose a deterministic key and disclose fallback confidence; never hide weak identity."""
    if not isinstance(source_id, str) or not source_id.strip():
        raise IdentityError("source identity required")
    if detail_url is not None and (not isinstance(detail_url, str) or not detail_url.strip()):
        raise IdentityError("detail URL must be a nonempty string")
    if detail_url:
        return IdentityResult("item_" + _stable_hash("detail-url", {
            "source_id": source_id.strip(), "detail_url": canonical_source_url(detail_url)
        }), "source+detail-url", "strong")
    if listing_url is not None and (not isinstance(listing_url, str) or not listing_url.strip()):
        raise IdentityError("listing URL must be a nonempty string")
    if source_item_key is not None and (not isinstance(source_item_key, str) or not source_item_key.strip()):
        raise IdentityError("source item key must be a nonempty string")
    if listing_url and source_item_key:
        return IdentityResult("item_" + _stable_hash("listing-key", {
            "source_id": source_id.strip(), "listing_url": canonical_source_url(listing_url),
            "source_item_key": source_item_key.strip()
        }), "source+listing-url+item-key", "strong")
    if title is not None and not isinstance(title, str):
        raise IdentityError("title fallback must be a string")
    if title and title.strip():
        if date_label is not None and not isinstance(date_label, str):
            raise IdentityError("date label must be a string")
        return IdentityResult("item_" + _stable_hash("title-date-fallback", {
            "source_id": source_id.strip(), "title": " ".join(title.split()),
            "date_label": (date_label or "").strip()
        }), "source+normalized-title+date-label", "provisional")
    raise IdentityError("detail URL, listing item key, or nonempty title fallback required")


def revision_hash(card: dict) -> str:
    """Hash a JSON-compatible observation card; excludes no fields, so caller chooses payload."""
    if not isinstance(card, dict):
        raise IdentityError("card must be a JSON object")
    try:
        body = json.dumps(card, sort_keys=True, separators=(",", ":"),
                          ensure_ascii=False, allow_nan=False).encode("utf-8")
    except (TypeError, ValueError) as exc:
        raise IdentityError("card must contain finite JSON values only") from exc
    return sha256(body).hexdigest()


def capture_identity(source_id: str, requested_url: str, captured_at: str,
                     response_hash: str) -> str:
    """Unique capture-observation key; capture timestamp and response digest are required."""
    if not all(isinstance(v, str) and v.strip()
               for v in (source_id, requested_url, captured_at, response_hash)):
        raise IdentityError("capture identity requires source, URL, timestamp and response hash")
    if len(response_hash) != 64 or any(ch not in "0123456789abcdef" for ch in response_hash):
        raise IdentityError("capture response hash must be canonical lowercase SHA-256")
    return "cap_" + _stable_hash("capture", {
        "source_id": source_id.strip(), "requested_url": canonical_source_url(requested_url),
        "captured_at": captured_at.strip(), "response_hash": response_hash.strip()
    })


def poll_state_from_family_reader(result: dict) -> PollState:
    """Map only verified M5 family-reader terminal states into poll completeness."""
    if not isinstance(result, dict):
        return PollState.MALFORMED
    state = result.get("state")
    if state == "ITEMS":
        cards = result.get("stage1_cards")
        enrichments = result.get("stage2_records")
        count = result.get("emitted_count")
        if (result.get("reason_code") != "COMPLETE_BATCH_EMITTED"
                or not isinstance(cards, list) or not isinstance(enrichments, list)
                or isinstance(count, bool) or not isinstance(count, int)
                or count <= 0 or count != len(cards) or count != len(enrichments)):
            return PollState.MALFORMED
        try:
            return validate_poll(PollState.COMPLETE_ITEMS, count)
        except IdentityError:
            return PollState.MALFORMED
    if state == "EMPTY":
        empty_count = result.get("emitted_count")
        if (result.get("reason_code") != "COMPLETE_EMPTY_LISTING"
                or isinstance(empty_count, bool) or not isinstance(empty_count, int)
                or empty_count != 0
                or result.get("stage1_cards") != []
                or result.get("stage2_records") != []):
            return PollState.MALFORMED
        return PollState.COMPLETE_EMPTY
    if state in ("PARTIAL", "BLOCKED_ROBOTS", "BLOCKED_POLICY", "FETCH_ERROR", "RATE_LIMITED"):
        return PollState.PARTIAL if state == "PARTIAL" else PollState(state)
    return PollState.MALFORMED


def capture_identity_from_record(source_id: str, capture_record: dict) -> str:
    """Derive the stable capture key from the existing M5 source_capture record shape."""
    if not isinstance(capture_record, dict):
        raise IdentityError("capture record must be an object")
    requested_url = capture_record.get("requested_url")
    captured_at = capture_record.get("captured_at")
    response_hash = capture_record.get("body_sha256")
    if (not isinstance(response_hash, str) or len(response_hash) != 64
            or any(ch not in "0123456789abcdef" for ch in response_hash)):
        raise IdentityError("capture record must contain a lowercase SHA-256 body digest")
    return capture_identity(source_id, requested_url, captured_at, response_hash)


def validate_poll(state: PollState | str, item_count: int) -> PollState:
    """Enforce explicit poll completeness; caller must not map errors/partial to empty."""
    try:
        value = PollState(state)
    except (ValueError, TypeError) as exc:
        raise IdentityError("unknown poll state") from exc
    if isinstance(item_count, bool) or not isinstance(item_count, int) or item_count < 0:
        raise IdentityError("item count must be a nonnegative integer")
    if value == PollState.COMPLETE_ITEMS and item_count == 0:
        raise IdentityError("COMPLETE_ITEMS requires one or more validated items")
    if value == PollState.COMPLETE_EMPTY and item_count != 0:
        raise IdentityError("COMPLETE_EMPTY requires zero validated items")
    if value not in COMPLETE and item_count:
        raise IdentityError("incomplete/blocked poll must not expose a publishable item set")
    return value
