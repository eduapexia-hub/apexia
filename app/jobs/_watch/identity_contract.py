"""Offline B2G-5 identity/provenance primitives; no network, storage or scheduling.

Identity quality is explicit: URL/key identities are stronger than title/date fallback.
These identifiers are observation keys, not proof of legal/business notice identity.
"""
from dataclasses import dataclass
from enum import Enum
from hashlib import sha256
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


def canonical_source_url(url: str) -> str:
    """Conservative URL canonicalization; preserve path/query semantics and original separately."""
    if not isinstance(url, str) or not url.strip():
        raise IdentityError("source URL required")
    try:
        p = urlsplit(url.strip())
        port = p.port
    except ValueError as exc:
        raise IdentityError("malformed URL authority/port") from exc
    if p.scheme.lower() not in ("http", "https") or not p.hostname:
        raise IdentityError("absolute HTTP(S) URL required")
    if p.username is not None or p.password is not None:
        raise IdentityError("userinfo is prohibited in source identity URL")
    host = p.hostname.lower().rstrip(".")
    if not host:
        raise IdentityError("hostname required")
    if port and not ((p.scheme.lower() == "http" and port == 80)
                      or (p.scheme.lower() == "https" and port == 443)):
        authority = f"{host}:{port}"
    else:
        authority = host
    path = p.path or "/"
    # Fragment is client-side and excluded from fetch identity; query ordering/content retained.
    return urlunsplit((p.scheme.lower(), authority, path, p.query, ""))


def _stable_hash(kind: str, payload: dict) -> str:
    encoded = json.dumps({"kind": kind, "payload": payload}, sort_keys=True,
                         separators=(",", ":"), ensure_ascii=False).encode("utf-8")
    return sha256(encoded).hexdigest()


def source_identity(source_key: str, official_host: str) -> IdentityResult:
    """Require a controlled registry key; host is descriptive and cannot alone collapse sources."""
    if not isinstance(source_key, str) or not source_key.strip():
        raise IdentityError("stable source registry key required")
    if not isinstance(official_host, str) or not official_host.strip():
        raise IdentityError("official host required")
    return IdentityResult("src_" + _stable_hash("source", {
        "registry_key": source_key.strip(), "host": official_host.lower().rstrip(".")
    }), "registry-key+host", "registry")


def item_identity(source_id: str, *, detail_url: str | None = None,
                  listing_url: str | None = None, source_item_key: str | None = None,
                  title: str | None = None, date_label: str | None = None) -> IdentityResult:
    """Choose a deterministic key and disclose fallback confidence; never hide weak identity."""
    if not source_id:
        raise IdentityError("source identity required")
    if detail_url:
        return IdentityResult("item_" + _stable_hash("detail-url", {
            "source_id": source_id, "detail_url": canonical_source_url(detail_url)
        }), "source+detail-url", "strong")
    if listing_url and source_item_key:
        return IdentityResult("item_" + _stable_hash("listing-key", {
            "source_id": source_id, "listing_url": canonical_source_url(listing_url),
            "source_item_key": source_item_key.strip()
        }), "source+listing-url+item-key", "strong")
    if title and title.strip():
        return IdentityResult("item_" + _stable_hash("title-date-fallback", {
            "source_id": source_id, "title": " ".join(title.split()),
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
    return "cap_" + _stable_hash("capture", {
        "source_id": source_id, "requested_url": canonical_source_url(requested_url),
        "captured_at": captured_at.strip(), "response_hash": response_hash
    })


def validate_poll(state: PollState | str, item_count: int) -> PollState:
    """Enforce explicit poll completeness; caller must not map errors/partial to empty."""
    try:
        value = PollState(state)
    except ValueError as exc:
        raise IdentityError("unknown poll state") from exc
    if not isinstance(item_count, int) or item_count < 0:
        raise IdentityError("item count must be a nonnegative integer")
    if value == PollState.COMPLETE_ITEMS and item_count == 0:
        raise IdentityError("COMPLETE_ITEMS requires one or more validated items")
    if value == PollState.COMPLETE_EMPTY and item_count != 0:
        raise IdentityError("COMPLETE_EMPTY requires zero validated items")
    if value not in COMPLETE and item_count:
        raise IdentityError("incomplete/blocked poll must not expose a publishable item set")
    return value
