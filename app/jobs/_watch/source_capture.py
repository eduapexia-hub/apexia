"""Standard-library source response capture metadata for M5 readers.

The helper hashes the body representation supplied by the injected fetcher. For bytes this
is the exact supplied byte sequence; for str this is the UTF-8 encoding of decoded text and
is labelled accordingly. It never stores authorization/cookie headers.
"""
from datetime import datetime, timezone
from hashlib import sha256

SCHEMA = "m5-source-capture/1"
SAFE_HEADERS = {
    "content-type", "content-length", "content-encoding", "etag", "last-modified",
    "cache-control", "date", "link", "x-wp-total", "x-wp-totalpages", "retry-after",
}


def _normalise_headers(headers):
    safe = {}
    for key, value in (headers or {}).items():
        name = str(key).strip().lower()
        if name in SAFE_HEADERS:
            safe[name] = str(value)[:4096]
    return safe


def _timestamp(value):
    if value is None:
        return datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z"), "runner-clock"
    if isinstance(value, datetime):
        if value.tzinfo is None:
            value = value.replace(tzinfo=timezone.utc)
        return value.astimezone(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z"), "caller-supplied"
    return str(value), "caller-supplied"


def build_capture_record(requested_url, status, headers, body, *,
                         captured_at=None, final_url=None, redirect_chain=None):
    """Return a compact hash/provenance record without retaining response body or secrets."""
    if isinstance(body, bytes):
        body_bytes, encoding = body, "bytes"
    elif isinstance(body, (bytearray, memoryview)):
        body_bytes, encoding = bytes(body), "bytes"
    elif isinstance(body, str):
        body_bytes, encoding = body.encode("utf-8"), "utf-8-encoded-text"
    elif body is None:
        body_bytes, encoding = b"", "empty"
    else:
        body_bytes, encoding = None, "unsupported"

    stamp, clock_source = _timestamp(captured_at)
    chain = [str(item) for item in (redirect_chain or []) if isinstance(item, str)]
    record = {
        "schema": SCHEMA,
        "requested_url": str(requested_url) if requested_url is not None else None,
        "final_url": str(final_url) if isinstance(final_url, str) and final_url else None,
        "redirect_chain": chain,
        "http_status": int(status) if isinstance(status, int) else None,
        "headers": _normalise_headers(headers),
        "body_length_bytes": len(body_bytes) if body_bytes is not None else None,
        "body_sha256": sha256(body_bytes).hexdigest() if body_bytes is not None else None,
        "body_encoding": encoding,
        "captured_at": stamp,
        "capture_clock": clock_source,
    }
    return record


def unpack_fetch_response(response):
    """Normalize injected fetcher tuples to status, headers, body, final_url, redirect_chain.

    Supported shapes are (status, body), (status, headers, body),
    (status, headers, body, final_url), and the same with a fifth redirect-chain field.
    """
    if not isinstance(response, tuple):
        raise TypeError("fetcher must return a tuple")
    if len(response) == 2:
        status, body = response
        return status, {}, body, None, []
    if len(response) == 3:
        status, headers, body = response
        return status, headers or {}, body, None, []
    if len(response) == 4:
        status, headers, body, final_url = response
        return status, headers or {}, body, final_url, []
    if len(response) == 5:
        status, headers, body, final_url, redirect_chain = response
        return status, headers or {}, body, final_url, redirect_chain or []
    raise ValueError("fetcher tuple must contain 2, 3, 4 or 5 values")
