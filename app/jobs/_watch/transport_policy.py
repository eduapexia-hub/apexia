"""Offline transport policy primitives for B2G-5.

This module validates policy inputs and captured response metadata only. It does not
open sockets, resolve DNS, follow redirects, or claim connection-time peer pinning.
A production transport must enforce these checks at the actual connection boundary.
"""
from dataclasses import dataclass
import ipaddress
import re
from urllib.parse import unquote, urlsplit, urlunsplit


class PolicyError(ValueError):
    """A requested destination or response violates source policy."""


def _canonical_hostname(raw: str) -> str:
    if not isinstance(raw, str) or not raw.strip():
        raise PolicyError("allowlisted hostname required")
    host = raw.strip().rstrip(".").lower()
    if any(ch in host for ch in "/\\?#@:%") or any(ord(ch) <= 32 for ch in host):
        raise PolicyError("hostname must not contain URL syntax, ports or whitespace")
    try:
        ipaddress.ip_address(host.strip("[]"))
    except ValueError:
        pass
    else:
        raise PolicyError("IP-literal allowlist entries are prohibited")
    try:
        host = host.encode("idna").decode("ascii")
    except UnicodeError as exc:
        raise PolicyError("invalid internationalized hostname") from exc
    labels = host.split(".")
    if (not host or len(host) > 253 or not any(ch.isalpha() for ch in host)
            or any(not label or len(label) > 63 or label.startswith("-") or label.endswith("-")
                   or not all(ch.isalnum() or ch == "-" for ch in label)
                   for label in labels)):
        raise PolicyError("invalid DNS hostname")
    return host


@dataclass(frozen=True)
class SourcePolicy:
    source_id: str
    hostname: str
    path_prefixes: tuple[str, ...]
    allowed_mime_types: tuple[str, ...] = ("text/html", "application/json", "application/pdf")
    max_body_bytes: int = 2 * 1024 * 1024
    max_redirects: int = 3

    def __post_init__(self):
        if not isinstance(self.source_id, str) or not self.source_id.strip():
            raise PolicyError("source policy requires a stable source ID")
        host = _canonical_hostname(self.hostname)
        if not isinstance(self.path_prefixes, (tuple, list)) or not self.path_prefixes:
            raise PolicyError("source policy requires path scope")
        prefixes = tuple(self.path_prefixes)
        for prefix in prefixes:
            if not isinstance(prefix, str) or not prefix.startswith("/") or "\\" in prefix:
                raise PolicyError("path prefixes must be absolute and traversal-free")
            decoded_prefix = prefix
            for _ in range(5):
                next_prefix = unquote(decoded_prefix)
                if next_prefix == decoded_prefix:
                    break
                decoded_prefix = next_prefix
            if ("\\" in decoded_prefix
                    or any(part in (".", "..") for part in decoded_prefix.split("/"))
                    or re.search(r"%[0-9a-f]{2}", decoded_prefix, re.IGNORECASE)):
                raise PolicyError("path prefixes must be absolute and traversal-free")
        if (isinstance(self.max_body_bytes, bool) or not isinstance(self.max_body_bytes, int)
                or self.max_body_bytes <= 0 or isinstance(self.max_redirects, bool)
                or not isinstance(self.max_redirects, int) or self.max_redirects < 0):
            raise PolicyError("invalid response or redirect bound")
        if not isinstance(self.allowed_mime_types, (tuple, list)) or not self.allowed_mime_types:
            raise PolicyError("at least one allowed MIME type is required")
        if any(not isinstance(m, str) or "/" not in m or any(ord(c) < 32 for c in m)
               for m in self.allowed_mime_types):
            raise PolicyError("invalid MIME allowlist")
        object.__setattr__(self, "source_id", self.source_id.strip())
        object.__setattr__(self, "hostname", host)
        object.__setattr__(self, "path_prefixes", prefixes)
        object.__setattr__(self, "allowed_mime_types",
                           tuple(m.lower().strip() for m in self.allowed_mime_types))


def validate_destination(url: str, policy: SourcePolicy) -> str:
    """Return canonical URL only if HTTPS, exact-host and traversal-free path scope passes."""
    if not isinstance(url, str) or not url or any(ord(c) <= 32 or ord(c) == 127 for c in url):
        raise PolicyError("invalid URL input")
    if "\\" in url:
        raise PolicyError("backslashes are prohibited in URLs")
    try:
        parsed = urlsplit(url)
        port = parsed.port
    except ValueError as exc:
        raise PolicyError("invalid URL authority or port") from exc
    if parsed.scheme.lower() != "https" or not parsed.netloc:
        raise PolicyError("absolute HTTPS URL required")
    if parsed.username is not None or parsed.password is not None:
        raise PolicyError("URL userinfo prohibited")
    if parsed.fragment:
        raise PolicyError("URL fragment prohibited")
    if "%" in parsed.netloc:
        raise PolicyError("percent-encoded authority prohibited")
    host = _canonical_hostname(parsed.hostname or "")
    if host != policy.hostname:
        raise PolicyError("host not allowlisted")
    if port not in (None, 443):
        raise PolicyError("nonstandard port prohibited")
    path = parsed.path or "/"
    # Decode repeatedly to catch double-/multi-encoded separators and dot segments.
    # A single unquote is insufficient when an upstream proxy/framework decodes again.
    decoded_path = path
    for _ in range(5):
        next_path = unquote(decoded_path)
        if next_path == decoded_path:
            break
        decoded_path = next_path
    if ("\\" in decoded_path
            or any(part in (".", "..") for part in decoded_path.split("/"))
            or re.search(r"%[0-9a-f]{2}", decoded_path, re.IGNORECASE)):
        raise PolicyError("encoded separator or path traversal prohibited")
    if not any(path == prefix or path.startswith(prefix.rstrip("/") + "/")
               or (prefix.endswith("/") and path.startswith(prefix))
               for prefix in policy.path_prefixes):
        raise PolicyError("path outside source scope")
    return urlunsplit(("https", host, path, parsed.query, ""))


def validate_resolved_addresses(addresses) -> tuple[str, ...]:
    """Reject empty DNS results and every non-global address; caller must pin peer."""
    if not isinstance(addresses, (list, tuple)) or not addresses:
        raise PolicyError("DNS answers must be a nonempty address list")
    normalized = []
    for raw in addresses:
        try:
            address = ipaddress.ip_address(str(raw))
        except ValueError as exc:
            raise PolicyError("invalid resolved IP address") from exc
        if not address.is_global:
            raise PolicyError("DNS result includes non-public address")
        normalized.append(address.compressed)
    return tuple(sorted(set(normalized)))


def validate_redirect_chain(requested_url: str, hops, policy: SourcePolicy) -> tuple[str, ...]:
    """Validate every redirect target; connection layer must independently enforce and pin."""
    if not isinstance(hops, (list, tuple)):
        raise PolicyError("redirect hops must be an ordered list")
    if len(hops) > policy.max_redirects:
        raise PolicyError("redirect limit exceeded")
    validated = [validate_destination(requested_url, policy)]
    seen = {validated[0]}
    for hop in hops:
        target = validate_destination(hop, policy)
        if target in seen:
            raise PolicyError("redirect loop detected")
        seen.add(target)
        validated.append(target)
    return tuple(validated)


def validate_response(body: bytes, content_type: str, policy: SourcePolicy) -> bytes:
    """Validate already-captured bytes; production transport must cap reads while streaming."""
    if not isinstance(body, bytes):
        raise PolicyError("response body must be bytes")
    if len(body) > policy.max_body_bytes:
        raise PolicyError("response body exceeds byte limit")
    if not isinstance(content_type, str) or any(ord(c) < 32 and c != "\t" for c in content_type):
        raise PolicyError("invalid response content type")
    mime = content_type.split(";", 1)[0].strip().lower()
    if mime not in set(policy.allowed_mime_types):
        raise PolicyError("response MIME type not allowlisted")
    return body
