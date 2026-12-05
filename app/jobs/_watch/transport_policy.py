"""Offline transport policy primitives for B2G-5.

This module validates policy inputs and captured response metadata only. It does not
open sockets, resolve DNS, follow redirects, or claim connection-time peer pinning.
A production transport must enforce these checks at the actual connection boundary.
"""
from dataclasses import dataclass
import ipaddress
from urllib.parse import urlsplit


class PolicyError(ValueError):
    """A requested destination or response violates source policy."""


@dataclass(frozen=True)
class SourcePolicy:
    source_id: str
    hostname: str
    path_prefixes: tuple[str, ...]
    allowed_mime_types: tuple[str, ...] = ("text/html", "application/json", "application/pdf")
    max_body_bytes: int = 2 * 1024 * 1024
    max_redirects: int = 3

    def __post_init__(self):
        host = self.hostname.lower().rstrip(".")
        if not self.source_id or not host or not self.path_prefixes:
            raise PolicyError("source policy requires source ID, hostname and path scope")
        if self.max_body_bytes <= 0 or self.max_redirects < 0:
            raise PolicyError("invalid response or redirect bound")
        object.__setattr__(self, "hostname", host)


def validate_destination(url: str, policy: SourcePolicy) -> str:
    """Return canonical URL only if HTTPS, exact-host and scoped-path policy passes."""
    if not isinstance(url, str) or not url or any(ord(c) < 32 for c in url):
        raise PolicyError("invalid URL input")
    try:
        parsed = urlsplit(url)
        port = parsed.port
    except ValueError as exc:
        raise PolicyError("invalid URL authority or port") from exc
    if parsed.scheme.lower() != "https":
        raise PolicyError("HTTPS required")
    if parsed.username is not None or parsed.password is not None:
        raise PolicyError("URL userinfo prohibited")
    if parsed.fragment:
        raise PolicyError("URL fragment prohibited")
    host = (parsed.hostname or "").lower().rstrip(".")
    if not host or host != policy.hostname:
        raise PolicyError("host not allowlisted")
    if port not in (None, 443):
        raise PolicyError("nonstandard port prohibited")
    try:
        ipaddress.ip_address(host)
    except ValueError:
        pass
    else:
        raise PolicyError("IP-literal destination prohibited")
    path = parsed.path or "/"
    if not any(path == prefix or path.startswith(prefix.rstrip("/") + "/")
               or (prefix.endswith("/") and path.startswith(prefix))
               for prefix in policy.path_prefixes):
        raise PolicyError("path outside source scope")
    return parsed.geturl()


def validate_resolved_addresses(addresses) -> tuple[str, ...]:
    """Reject empty DNS results and every non-global address; caller must pin peer."""
    normalized = []
    for raw in addresses:
        try:
            address = ipaddress.ip_address(str(raw))
        except ValueError as exc:
            raise PolicyError("invalid resolved IP address") from exc
        if not address.is_global:
            raise PolicyError("DNS result includes non-public address")
        normalized.append(address.compressed)
    if not normalized:
        raise PolicyError("DNS returned no addresses")
    return tuple(sorted(set(normalized)))


def validate_redirect_chain(requested_url: str, hops, policy: SourcePolicy) -> tuple[str, ...]:
    """Validate every redirect target; missing chain evidence must be handled upstream."""
    if len(hops) > policy.max_redirects:
        raise PolicyError("redirect limit exceeded")
    validated = [validate_destination(requested_url, policy)]
    for hop in hops:
        validated.append(validate_destination(hop, policy))
    return tuple(validated)


def validate_response(body: bytes, content_type: str, policy: SourcePolicy) -> bytes:
    """Validate already-captured bytes; production transport must cap reads while streaming."""
    if not isinstance(body, bytes):
        raise PolicyError("response body must be bytes")
    if len(body) > policy.max_body_bytes:
        raise PolicyError("response body exceeds byte limit")
    mime = (content_type or "").split(";", 1)[0].strip().lower()
    if mime not in {item.lower() for item in policy.allowed_mime_types}:
        raise PolicyError("response MIME type not allowlisted")
    return body
