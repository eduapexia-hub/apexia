# M5 WordPress host route research — 25 November 2026

**Evidence class: WEB RESEARCH LEADS ONLY.**  
**Not a source capture. Not a raw HTTP transcript. Not a verified parser profile.**  
**Status of the seven M5 WordPress assignments remains RECONSTRUCTED_PROFILE_OPEN / UNRESOLVED until the M5 runner performs a direct GET, records the response, computes SHA-256, tests pagination and adds an offline fixture.**

This note records research performed while resuming the WordPress attachment resolver task. It is deliberately not used as proof of a successful WordPress REST endpoint. The web research tool did not provide raw response bytes, reliable response headers or a reproducible final redirect chain for the WordPress API endpoints. Direct attempts to open the six /wp-json/ roots through that research interface were not accessible; that is a limitation of the research interface, not evidence that the actual origin rejects REST.

## 1. Anagraha — Backward Classes Welfare Department

- Corpus host: anagrasarkalyan.gov.in.
- Strong official page lead: https://anagrasarkalyan.gov.in/all_notice
- The page identifies itself as “Backward Classes Welfare Department — Government of West Bengal” and has a visible “Notice Archive” heading. It contains current-period entries as well as historical notices, forms and orders.
- The truncated P4 URL must remain rejected. Do not reconstruct it from the truncated token.
- Do not treat an old side-menu partial or homepage result as the listing.
- Need direct capture of /all_notice, item link resolution, any pagination mechanism, and /wp-json/ discovery. The web rendering did not establish that this endpoint is WordPress or that it paginates.
- Research URLs: https://anagrasarkalyan.gov.in/all_notice and https://anagrasarkalyan.gov.in/

## 2. Calcutta Tramways — CTC / West Bengal Transport Corporation

- Corpus host: calcuttatramways.com.
- P4 career route lead: https://www.calcuttatramways.com/career/
- The current site header identifies West Bengal Transport Corporation Limited (erstwhile Calcutta Tramways Company) as a Government of West Bengal undertaking. Its Career page shows a recruitment notice for 220 contractual bus drivers and a linked application-format DOC.
- The page is a source listing candidate, but the currently indexed page may be stale. Capture the actual live HTML and the linked DOC metadata; do not infer a current open application window from the fact that the page exists.
- Need direct /wp-json/ and public-type inspection; no API capability is established by this note.
- Research URLs: https://www.calcuttatramways.com/career/ and https://www.calcuttatramways.com/

## 3. SCERT West Bengal

- Corpus host: scertwb.org.
- P4 route lead: https://scertwb.org/notifications/
- The public page is headed “Notice” and its visible table columns are “Sl No”, “Date Published”, “Subject” and “Link”. The indexed result shows eight entries, including a 2025 Tender Notice, a 2024 Notice Inviting Quotation and older memoranda/quotations.
- The page appears to be a useful actual listing layout. Do not classify procurement tenders or quotations as recruitment Applications merely because they appear in this listing.
- Need direct raw HTML capture, pagination/terminal-state proof, exact link and date handling, and /wp-json/ inspection.
- Research URLs: https://scertwb.org/notifications/ and https://scertwb.org/

## 4. West Bengal State Warehousing Corporation — WBSWC

- Corpus host: warehousingwb.com.
- Three separate official navigation targets were located:
  - Notice: https://warehousingwb.com/notice/
  - Tenders: https://warehousingwb.com/tenders/
  - Job Opportunities: https://warehousingwb.com/documents/job-opportunities/
- The Notice page uses visible columns “Notice Date”, “Summary” and “Details”. It mixes tenders, work orders, routine notices and a few recruitment-related items. It must not be treated as a recruitment-only feed.
- The separate Job Opportunities page uses “Jobs”, “Summary” and “Details” and contains recruitment notices, recruitment-test updates, selected-candidate lists and waiting lists. This is the stronger recruitment listing target.
- The Tenders page is a distinct target. A research fetch timed out; no absence/empty claim is justified.
- The page text showed a publisher-rendered “You do not have access to this post” message above the tables. Capture and record this exact page state; do not confuse it with HTTP access denial or infer a login requirement without response evidence.
- Need direct response captures, all detail links/attachments, pagination proof, REST endpoint/type inspection and separate target IDs for the three page categories.
- Research URLs: the three routes above.

## 5. West Bengal Group-D Recruitment Board — WBGDRB

- Corpus host in P4: wbgdrb.in.
- A current page at https://www.wbgdrb.in/about identifies the West Bengal Group-D Recruitment Board and reproduces its constitution/function/address details.
- However, the indexed homepage currently contains unrelated recruitment articles for other state bodies (for example APSSB, OPSC and NICL) rather than clearly attributable WBGDRB notices. This is a source-content identity warning. Do not ingest those articles as WBGDRB notices and do not use the homepage as a verified listing.
- Do not silently replace the corpus host with a lookalike or another portal. The web search also surfaced wbgdrbportal.org and wbgdrb.org; neither is a substitute for the corpus hostname without an official, source-supported linkage.
- Keep the authority/corpus identity intact, but keep its reader route/profile OPEN until a direct capture demonstrates the source identity and the actual notice/archive page. Do not publish SEO-like third-party recruitment content as official WBGDRB information.
- Need direct capture of /about and the genuine notice/archive navigation on the canonical host, followed by direct REST/type inspection if available.
- Research URLs: https://www.wbgdrb.in/about and https://www.wbgdrb.in/

## 6. West Bengal Land & Land Reforms Officers’ Association — WBLLROA

- Corpus host: wbllroa.in.
- The P4 route lead was a compendium page, and additional public listing pages were located:
  - Notifications: https://wbllroa.in/notifications/
  - Compendium on Government Orders & Notifications: https://wbllroa.in/compendium-on-govt-orders-notifications-2/
  - Service Matter: https://wbllroa.in/service-matter/
  - Orders & Circulars: https://wbllroa.in/orders-circulars/
- The visible pages list linked documents and titles. Some documents are years old. The visible listing text does not reliably provide an item publication date; preserve null unless a date is explicitly displayed in the captured source page or source document metadata.
- Do not assume a document's memo number, filename or PDF content date is its publication date.
- Need direct capture/hash of the listing pages, per-row detail/attachment links, and REST/type discovery. Determine which of these routes are within the canonical authority's M5 listing scope before assigning separate targets.
- Research URLs: four routes above.

## 7. West Bengal Transport Infrastructure Development Corporation — WBTIDCL

- Corpus host: wbtidcl.com.
- P4 route lead: https://wbtidcl.com/careers/
- The indexed page has a Careers listing with visible columns “Subject”, “Details”, “Download PDF”, “Start Date” and “End Date”. It shows a 2026 walk-in interview item and older document-verification notifications.
- The research interface could not decode the page reliably on direct open. The search-rendered table is a route/layout lead only, not a capture or verified parser profile.
- Preserve exact displayed start/end dates. Do not normalise inconsistent or ambiguous date rows by assumption.
- Need direct response capture, attachment metadata, pagination evidence and REST/type inspection.
- Research URL: https://wbtidcl.com/careers/

---

## Mandatory next actions before any of these rows can become VERIFIED

For each of the seven assignments:

1. Reconcile the exact row against the P4 source and the canonical authority record. Keep the register's RECONSTRUCTED status visible until original identity/provenance is recovered.
2. Directly request the official listing route from the M5 runner with TLS verification enabled. Save the exact response body and safe response metadata. Record requested URL, final URL only if supplied by the client, HTTP status, content type/charset, byte length, SHA-256 and UTC capture time.
3. Inspect /wp-json/ and public /wp/v2/types or the advertised namespace. Use only public, unauthenticated GETs. Identify the actual public rest_base; never assume it is posts.
4. If REST is disabled, incomplete, malformed or not appropriate, build an HTML profile from the captured page structure. Mark it VERIFIED only after fixture-driven tests prove the real title, date, detail link, every attachment, relative URL handling and pagination.
5. Store exact fixtures with README provenance and hashes. Label synthetic fixtures as synthetic; never mix them with official captures.
6. Test the shared dispatcher and Stage 1/Stage 2 contract for both REST and HTML outputs. A partial REST path may fall back to a VERIFIED HTML profile, but records from separate partial readers must never be merged.
7. Update the assignment register and coverage matrix with the real capture/profile references and per-source counts. Do not change the fixed family totals to conceal disagreement.

### Explicit evidence limitation

The facts above were researched through rendered search/open results on 25 November 2026. They do not include raw HTTP bytes, reproducible headers, origin status codes for the /wp-json/ endpoints, or file hashes. This note is a discovery aid only. It cannot satisfy M5's source-capture, profile, pagination or fixture acceptance requirements.
