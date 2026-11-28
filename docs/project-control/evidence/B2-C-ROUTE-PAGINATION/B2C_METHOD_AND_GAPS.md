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
