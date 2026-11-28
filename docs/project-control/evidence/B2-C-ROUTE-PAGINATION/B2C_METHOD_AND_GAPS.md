# B2-C — Route, pagination and lifecycle reconciliation

**Date:** 2026-11-28 (Asia/Kolkata)  
**Repository:** `eduapexia-hub/apexia`  
**Active branch:** `senior/m5-b2-identity-reconciliation-2026-11-27`  
**Integration:** existing PR #10 only  
**Starting PR head:** `0cea28bf3172f67db3b870051d17b7e6a3fd1a56`  
**Dependencies:** B2-A and B2-B accepted with qualifications; B2 remains unaccepted.

## Purpose and boundary

B2-C reconciles the 44 route-literal discrepancy records, their retrieval evidence, pagination/terminal-state evidence and recruitment lifecycle. It follows the B2-A–H map. This first B2-C implementation establishes a 44-row working register and repeatable offline integrity checks. It does **not** claim the 44 route decisions are closed.

The register preserves the Session 49 cumulative overlay fields and adds explicit B2-C classifications, recheck-attempt status, lifecycle state, pagination state and the next action. The Session 30 baseline and Session 49 overlay remain unchanged.

No canonical authority, host, alias, source URL, assignment, route, parser, reader, application, database, security, deployment or production data was changed. All 44 rows retain `canonical_or_assignment_change=NONE` and authorization `NO`.

## Population accounting

| Measure | Count | Interpretation |
|---|---:|---|
| Route discrepancy baseline | 44 | Distinct M5-FA route rows; not a legal-identity denominator |
| Session 49 evidence overlay | 30 | 30 rows have post-baseline row-level evidence links |
| Session 30 baseline only | 14 | No later row-level overlay in the source register |
| Session 31 capture subset | 28 | 9 route bodies fetched; 19 skipped under robots policy |
| Later robots skips | 2 | Alipurduar and Bankura; both robots checks returned HTTP 204 |
| Robots skips across those runs | 21 | 19 + 2; not 21 negative route findings |
| Current B2-C external recheck | 13 attempted robots URLs | The web access tool returned “URL not accessible” for each; no HTTP status/body was returned |
| Identity-conflict exception | 1 | M5-FA-023 was not re-requested because B2-B preserves a high-priority identity/host conflict |

The 13 failed tool-level robots opens are recorded as execution limitations, **not** as origin HTTP results or source evidence. No target route GET followed those tool errors. M5-FA-023 was deliberately not included in those attempts.

## Current route and lifecycle interpretation

- A route URL difference is not automatically an identity defect or a recruitment route.
- A route response of HTTP 200 proves only that a response was captured; it does not prove recruitment relevance, official ownership, an open vacancy or archive completeness.
- Robots HTTP 204, HTTP 403, timeout, tool-level access failure, empty body and skipped requests are not evidence that a route is absent, retired or empty.
- The Alipurduar and Bankura route requests remain fail-closed after robots HTTP 204.
- Bankura remains an explicit pagination discrepancy: cached page 1 contains four items and says “Page 1 of 42”; cached page 2 explicitly says no notice matches and has no pagination controls. The live robots check returned 204, so neither route was re-fetched. Do not crawl 42 pages or infer terminal pagination.
- WBSIDCL's 28 items over three captured notice-board pages (10/10/8) and page-3 terminal state establish termination only within that captured listing, not the completeness of the historical archive. Its mixed notice board and dedicated recruitment route remain distinct.
- WBSETCL's 18 rows were present in initial HTML with client-side DataTables; UI interaction/terminal state was not tested. The recorded M5 family assignment remains unchanged.
- WBSSC's recruitment landing page has 73 links and no pagination/AJAX control observed in captured HTML. Archive completeness is not established; teacher and non-teacher exam cycles remain distinct.
- SUDA, WBTDCC and other mixed-notice routes require item-level issuer, notice type, date, cancellation/expiry and application-window checks before any lifecycle claim.
- M5-FA-023 remains identity/host/route-conflicted. The B2-B evidence supports the mismatch; canonical and assignment correction remain separately owner-approval gated.

## Recheck attempt and limitation

This session attempted to open robots.txt for 13 baseline-only origins: anagrasarkalyan.gov.in, bmcwbgov.in, dpl.net.in, kolkatacollectorate.wb.gov.in, meels.wb.gov.in, scertwb.org, shg.wbscl.in, siligurismc.in, warehousingwb.com, wbcsc.org.in, wbllroa.in, wbminorityaffairs.in and wbmsc.gov.in. Each returned a tool-level “URL is not accessible” error. This does not establish HTTP 204/403/404, robots contents or policy. No route was requested after these failures.

The B2-C register records the 13 attempts explicitly and preserves the 14th baseline-only row, M5-FA-023, as not attempted due to the identity conflict. No routes were fabricated or normalized to alternate hosts/schemes.

## Validation design

The offline validator checks:
- exact 44-row population and exact ID-set equality with both Session 30 and Session 49;
- unique/non-empty record IDs and required columns;
- 14 baseline-only rows and 13 recorded tool-level robots failures;
- no route GET claimed for this session;
- no canonical/assignment changes or authorization;
- Bankura and Alipurduar robots-204 fail-closed states;
- WBSIDCL terminal-within-captured-listing qualification;
- WBSETCL UI-not-tested and WBSSC archive-incomplete qualifications;
- M5-FA-023 identity-conflict hold.

These are structural and policy-integrity checks only. They do not validate live origin responses, route correctness, recruitment content, pagination completeness or application behavior.

## Next work

1. Continue only through the repository's robots-first capture runner or an independently evidenced official route. If robots policy is unknown/denied or the capture tool cannot establish a response, fail closed and preserve the reason.
2. Prioritize the 14 baseline-only rows, excluding M5-FA-023 until its identity/host conflict is separately resolved. Do not request a P4 route when its exact URL is blank or truncated.
3. For every permitted route capture, preserve request URL, robots response, redirect chain, final URL, HTTP status, response bytes/hash, capture time, page/notice rows and pagination/terminal evidence.
4. Review recruitment lifecycle item-by-item: issuer/employer, notice type, publication/effective date, application start/end, corrigenda, results, cancellation and expiry. Do not infer an open vacancy from an old or mixed notice.
5. Keep 44 route discrepancies separate from 19 family differences and the original two listing disputes. Keep the 13 original family disputes separate from all of them.
6. Keep R-011 and CF-M5-07 open until evidence is reviewed and the required senior/owner decisions are recorded.

## Disposition

**B2-C: IN PROGRESS.** The 44-row working register and offline integrity checks are established; route closure, current external source verification, pagination completeness and lifecycle adjudication remain incomplete. B2 overall remains IN_PROGRESS / NOT ACCEPTED; G-02 remains FAIL; CF-M5-07 remains OPEN; M5 remains NOT ACCEPTED; B3 remains NOT STARTED / NOT READY; M6 remains CLOSED.


---

## Session 55 live-capture reconciliation addendum — 2026-11-28

This addendum supersedes the initial-kickoff statements above that no route GET had occurred. The earlier 13 web-tool robots.txt opens did fail at the tool layer with no origin status/body; a separate, repository-controlled capture workflow was then implemented and completed.

### Exact capture result

- Workflow: [B2-C robots-first baseline-only route capture — run 46148935082](https://github.com/eduapexia-hub/apexia/actions/runs/46148935082).
- Capture manifest: `route-captures/session55/run-46148935082/manifest.json`.
- Candidate population: 13 baseline-only rows; M5-FA-023 excluded because its identity/host conflict remains held.
- HTTP requests: 23 total (13 robots checks + 10 permitted route GETs).
- Route outcomes: 10 exact-source URL GETs returned HTTP 200 with complete saved response bodies and SHA-256 hashes; 3 routes were skipped fail-closed.
- Skips: M5-FA-013 — robots fetch TLS certificate verification failure; M5-FA-021 — robots HTTP 204; M5-FA-034 — robots request redirected cross-origin (HTTP 301), so no alternate origin was followed.
- Robots HTTP 404 for M5-FA-005, M5-FA-038 and M5-FA-051 was handled by the existing runner's explicit “no published robots rules” policy; it is not a route 404. Each subsequent route GET returned HTTP 200.
- No WordPress API probes, credentials, cookies, authentication, proxy, TLS bypass, CAPTCHA, retries, cross-origin follow, robots bypass, or canonical/assignment edits.
- The 13 candidate outcomes, route role, URL, body path, byte count and SHA-256 are reconciled into the 44-row register. All 44 rows still retain canonical/assignment change NONE and authorization NO.

### First-party content observations from the saved HTML

| Record | Capture role | Directly observed content | B2-C disposition / remaining qualification |
|---|---|---|---|
| M5-FA-002 | Historical root only; not P4 | Backward Classes Welfare Department homepage; mixed “What's New” notices include recruitment-related Railway OBC certificate guidance, not a dedicated recruitment listing | Keep root lead distinct from P4; follow only individually verified official notice links |
| M5-FA-005 | Historical root only; not P4 | Bidhannagar Municipal Corporation homepage dominated by civic services/property-tax information; no recruitment listing observed | P4 scope mismatch retained; separate Notice link not captured |
| M5-FA-013 | Historical root only; not P4 | No route request; TLS verification failed on robots fetch | Fail-closed; no TLS bypass |
| M5-FA-021 | Exact P4 notices candidate | No route request; robots HTTP 204 | Fail-closed; route content remains unknown |
| M5-FA-022 | Exact P4 advertisements route | Advertisements include scholarships, essay competition, EOI, tenders and events | Mixed notice board, not recruitment-only; item-level filtering and pagination remain open |
| M5-FA-032 | Exact P4 notifications route | Visible list includes tenders/quotations and older notices; recruitment-only feed not proven | Mixed notifications; inspect linked items and pagination |
| M5-FA-033 | Historical root only; not P4 | WBSCL homepage exposes a distinct “Recruitment Notice” link, but its destination was not requested | Recruitment-relevant lead only; resolve and capture the exact link separately |
| M5-FA-034 | Historical route candidate | Robots request returned HTTP 301 to a different origin; redirect blocked | Fail-closed pending authority-controlled redirect/host evidence |
| M5-FA-037 | Exact P4 Job Opportunities route | Recruitment-related historical notices, including 2025 contractual Superintendent selected/waiting lists; page also contains “You do not have access to this post” | Recruitment-relevant candidate; linked documents, access limitation, dates and current cycle remain to be reviewed |
| M5-FA-038 | Exact P4 NoticeBoard.aspx | 15 visible notices; includes 2026 requisition notices for Assistant Professor and related posts | Recruitment-relevant candidate; one captured page is not terminal proof; ASP.NET postback/pagination and each notice lifecycle remain open |
| M5-FA-049 | Historical root only; not P4 | Land & Land Reforms Officers’ Association site with officer materials, acts, gradation lists and document archive | Reference/document archive, not a recruitment feed |
| M5-FA-050 | Exact P4 HTTP URL, scheme preserved | Department homepage with grievance landing, schemes and generic announcements; exact P4 literal is HTTP while historical root is HTTPS | No scheme normalization or host promotion; route ownership, exact notices route and recruitment content remain open |
| M5-FA-051 | Historical root only; not P4 | HTTP 200, 1,303,524-byte response saved with SHA-256; GitHub text retrieval could not expose this oversized blob for content review | Capture metadata/hash verified; body content, pagination and lifecycle deliberately remain unclassified pending supported local review |

The saved HTML was text-reviewed for nine of the ten successful GETs. The M5-FA-051 response is preserved with a complete body hash/byte count but was not text-reviewed because the GitHub text-fetch interface could not expose the 1.30 MB blob. No conclusion is drawn from its size or status alone.

### Pagination and lifecycle state

The ten successful responses are single-route/single-response captures. They do not establish terminal pagination, complete historical archives or current open application windows. The register therefore explicitly records `NOT_TESTED_SINGLE_CAPTURE` for those rows; the three blocked candidates retain `NOT_TESTED_ROBOTS_POLICY`. M5-FA-038's 15 visible rows and M5-FA-037's historical recruitment results are not treated as terminal or current. M5-FA-023 remains unrequested. Prior qualified states for Alipurduar, Bankura, WBSETCL, WBSIDCL and WBSSC remain unchanged.

### Validation

The capture workflow [46148935082](https://github.com/eduapexia-hub/apexia/actions/runs/46148935082) completed PASS: configuration tests, 13-candidate capture, register integrity validation and evidence commit all succeeded. The validator and focused test suite have since been expanded to reconcile the manifest against the register, assert the exact 13 IDs, 10 GETs, 3 fail-closed skips, 23 requests, body hashes, held M5-FA-023 and unchanged canonical/assignment boundary. A separate exact-HEAD validation run is required after those updates; the capture workflow PASS alone is not the final B2-C seal.

### Senior disposition

**B2-C: COMPLETE WITH QUALIFICATIONS as a bounded evidence/reconciliation deliverable, subject to final exact-HEAD regression PASS.** All 44 rows now have a source-backed disposition or explicit blocker/unknown state; the 13 previously baseline-only eligible candidates have recorded capture outcomes; provenance and hashes are linked; pagination/lifecycle uncertainty is explicit rather than silently inferred. This does not close every underlying route, archive, pagination or recruitment-cycle question.

Remaining route-level work is handed forward explicitly: three robots/TLS/redirect blocks; M5-FA-023 identity hold; M5-FA-051 oversized body review; exact recruitment destination for M5-FA-033; item-level filtering and lifecycle for mixed feeds; ASP.NET pagination for M5-FA-038; and page/pagination/lifecycle proof for all single captures. These are recorded as open row-level actions and must not be mistaken for accepted route/reader/production decisions.

B2-C completion does not accept B2, close G-02 or CF-M5-07, authorise canonical/assignment/reader/application/DB/security/deployment changes, or waive B2-G/B2-H. B2-D may begin as a separate bounded work package on the same active branch/PR #10 after the exact-HEAD B2-C regression is green.
