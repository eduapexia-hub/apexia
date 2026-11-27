# 06 — Pagination and Discovery Audit

## 1. Core rule

A successful first-page fetch is not proof of a complete listing. Pagination evidence must identify the mechanism, pages actually traversed, stop condition, duplicate handling, errors and any declared-page-count discrepancy.

## 2. S3WaaS-style table discovery

**Implementation:** app/jobs/_watch/discovery.py.

The module:
- Extracts next links only from a recognised pagination block.
- Recognises next marker text and rel=next.
- Resolves the source-provided link against the current page.
- Rejects cross-host next links.
- Tracks previously seen URLs to detect loops.
- Enforces a maximum page bound (default 50, hard maximum 200).
- Records FETCH_ERROR for fetch exceptions or non-200 status.
- De-duplicates items across pages.
- Records a site's declared total as a claim, not as an instruction to invent URLs.
- Reports a discrepancy when the site's own next-link chain ends before the declared page count.

The fetch function is injected. The module itself does not perform network calls.

### Bankura case

| Evidence | Observation |
|---|---|
| Page 1 fixture | Displays “Page - 1 of 42” |
| Page 2 fixture | Empty listing; no next link |
| Reader behaviour | Follows source-provided next link; does not construct page 3–42 |
| Resulting claim | Two pages of source evidence at most; 42-page completeness is not proven |
| Status | Discrepancy unresolved |

This is an important negative result. The correct outcome is not to fabricate page URLs from the page count. Keep the listing completeness claim qualified until the discrepancy is explained or the source provides a verifiable terminal sequence.

### Alipurduar case

P4 readiness lists five sample items, but the captured Alipurduar fixture contains no matching table/items. The evidence does not establish whether the page changed, the P4 sample came from another route/time, or the capture represents an empty state. The source should remain unresolved until an item-bearing capture or a dated EMPTY-only determination is obtained.

## 3. WordPress REST pagination

**Implementation:** app/jobs/_watch/wp_rest.py.

The reader supports REST API root discovery using an advertised api.w.org relation, with a provisional /wp-json/ probe where no relation is found. It inspects the API index, parses collection responses and uses response pagination metadata/Link relations. The test suite includes:
- Multi-page collection and attachments.
- rel=next traversal.
- Missing pagination metadata as PARTIAL.
- Total-pages without next-link as PARTIAL.
- Cross-origin next-link rejection.
- Duplicate ID counting.
- Error and malformed response handling.
- Media relation pagination and unresolved media failure.

These are fixture/offline tests. They do not establish that every assigned WordPress host exposes a usable recruitment collection.

## 4. WordPress HTML pagination

**Implementation:** app/jobs/_watch/wp_html.py.

The HTML reader identifies source-provided next links and records pagination state. A page advertising a next page remains PARTIAL until a traversal layer has read the subsequent page(s). Profiles may define a terminal condition only where terminal evidence is recorded. The tests include table profiles without terminal evidence remaining incomplete and external attachment hosts being rejected.

Four WordPress HTML profiles have captured source evidence, but source-profile verification and pagination completeness remain separate statuses.

## 5. ASP.NET / WBCSC pagination

**Implementation:** app/jobs/_watch/custom_wbcsc_reader.py.

The captured page uses ASP.NET ListView controls and a DataPager. The parser reads 15 visible records from page 1. It detects:
- Enabled Next and Last controls.
- Visible page buttons 2, 3 and 4.
- Method: asp-net-datapager-form-postback.
- Stop reason: ASP_NET_FORM_POSTBACK_REQUIRED.
- pagination_complete=false.
- Stage 1 cards emitted: 0.

The reader does not submit the ASP.NET form, ViewState or event-validation payload. The current capture workflow uses public GET and does not prove the required postback sequence. The correct status is PARTIAL, not complete.

## 6. Pagination states and evidence language

Use these distinct statuses:
- DETECTED — a pagination control or metadata was observed.
- ATTEMPTED — the reader requested a subsequent page.
- TRAVERSED — the subsequent page was fetched and parsed.
- TERMINAL_EVIDENCE — the source provided a defensible end condition.
- COMPLETE — all pages in the source-defined sequence were traversed, with no unresolved gaps.
- PARTIAL — a known page, next link, declared total or error prevents completeness.
- UNVERIFIED — there is insufficient evidence to classify the state.

Do not infer COMPLETE from a 200 response, a first page, a missing next link when declared metadata conflicts, or a test that uses only synthetic pages.

## 7. Additional failure modes to test

| Case | Required safe result |
|---|---|
| Next link loops to prior page | LOOP; no infinite traversal |
| Next link leaves host | CROSS_HOST; do not follow |
| Page fetch fails | FETCH_ERROR; preserve earlier evidence, mark partial |
| Max page bound reached with next link | BOUND; partial |
| Empty intermediate page with next link | Continue only if source contract supports it |
| Duplicate page or repeated records | Count duplicates; preserve stable identity evidence |
| Declared total disagrees with traversed pages | Report discrepancy; do not synthesize URLs |
| ASP.NET event validation required | PARTIAL unless safe postback implemented |
| Pagination controls hidden behind JS | UNVERIFIED/BROWSER_REQUIRED unless supported rendering method is approved |
| Pagination metadata missing | PARTIAL where terminal completeness cannot be established |

## 8. Acceptance criteria

For every source claiming complete pagination:
1. Capture the first page and every subsequent page.
2. Preserve exact URL, status, timestamp and body checksum per page.
3. Record the source-defined next/terminal control.
4. Verify same-origin policy and redirect behaviour.
5. Record page sequence and duplicate counts.
6. Explain any declared page-count discrepancy.
7. Run offline regression tests from the captured pages.
8. Keep the source PARTIAL if any required page cannot be obtained.

## 9. Conclusion

The pagination code has meaningful safety properties, but source-level completeness is not established for the assigned population. Bankura and WBCSC are explicit examples where first-page success must not be confused with complete listing traversal.
