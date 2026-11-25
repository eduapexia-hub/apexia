# Custom-host capture audit — M5-FA-005

- Capture workflow run: **45579037204**
- Branch evidence commit: `1824ce00c7e8da56cc15a6bb2240f8f6ebdb6bff`
- Capture date: 2026-11-25 UTC
- Assignment: Bidhannagar Municipal Corporation (`bmcwbgov.in`)
- Candidate route from reconstructed P4 register: `https://bmcwbgov.in/index.php/11-hot-news/52-notice`

## Capture result

| Request | Result | SHA-256 |
|---|---|---|
| `/robots.txt` | HTTP 404; capture policy records `ROBOTS_NOT_FOUND_NO_RULES` | `80c3fe2ae1062abf56456f52518bd670f9ec3917b7f85e152b347ac6b6faf880` |
| P4 notice route | HTTP 200; 49,757-byte body captured | `d22e7efaf961ecc91a53057ebfbfd1cd5d1d27e1388bd8ac331b7adf6a6351a7` |

The run made two requests. TLS verification remained enabled; environment proxies were disabled; redirects were limited to same-origin; there was no login, form submission, cookie, WordPress API probe, retry or attachment download.

## Content assessment

The response title is **“Notice - Bidhannagar Municipal Corporation”**, but the captured route is a single municipal/civic notice article. Its prominent material concerns Property Tax for FY 2026-27, citizen payment instructions, municipal services and bye-law/service documents. No recruitment/vacancy listing items or pagination controls were observed.

**Disposition for this exact P4 route: `P4_ROUTE_CONTENT_SCOPE_MISMATCH`.** It must not be registered as an effective recruitment listing, used to create a parser, or converted into Stage 1 vacancy cards.

The captured page's global navigation contains a separate link labelled **“Notice”** at `/index.php/important-links/notice`. This is recorded only as an unverified source-derived route lead; it was not requested or captured in this milestone. It must not be treated as a verified recruitment feed.

## Closure

- No parser or profile created.
- No Stage 1 cards emitted.
- P4 family and authority mapping remains reconstructed; CF-M5-07 remains open.
- Assignment register keeps the raw P4 route in `p4_listing_url_raw` while leaving effective `listing_url` blank.
