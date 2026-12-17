# Senior Session 544 — WBMSC captured-reader hardening and exact-head CI

**Date:** 17 December 2026 (Asia/Kolkata)  
**Work ID:** `M5-R7-WBMSC-STRICT-READER-HARDENING-544`  
**Repository:** `eduapexia-hub/apexia`  
**Branch / PR:** `senior/m5-r10-current-head-reconciliation-2026-12-15` / PR #35 (OPEN / DRAFT / UNMERGED)  
**PR base:** PR #32 exact SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`  
**Code/test starting HEAD:** `45fafeb229abea6aebdc16f08d75f433048802be`  
**Final exact tested PR HEAD:** `45e21bbcbdaab034ca8a8bc336b3aa3eda4078f6`  
**Integrated Actions:** [run 50044910308](https://github.com/eduapexia-hub/apexia/actions/runs/50044910308)

## 1. Purpose and prior-state reconciliation

Session543's handover and Sessions528–542 were checked before implementation. Session528 had already added a pinned-capture WBMSC parser and source-bound tests to PR #35; Session541 added the independent raw-HTML parity extractor; Session542/543 recorded later O7 current-head CI. These items were reused, not repeated.

A separate implementation candidate remained on PR #36. A bounded comparison of the two reader implementations found material parser-contract differences:
- PR #35's original reader accepted any URL sharing the WBMSC origin, did not enforce an exact table/header shape, and admitted any same-origin attachment path.
- PR #36's separate candidate enforced exact route equality, a single exact `tender-tabl` table, the four expected headers, exactly one title-matching link per row and same-origin PDF attachments; it also tested the shared `family_reader.build_cards` publication gate.
- PR #35 had the stronger independent raw-source parity test from Session541 (all 68 rows compared to a separate test-side HTML extraction).

This session consolidated the stricter fail-closed parser constraints into the active PR #35 implementation while preserving and extending PR #35's independent raw-source parity test. PR #36 was not edited, rebased, retargeted, merged or closed.

## 2. Implementation

Changed only:
- `app/jobs/_watch/custom_wbmsc_reader.py`
- `app/jobs/_tests/m5/test_custom_wbmsc_reader.py`

The reader now:
1. Accepts only the exact pinned route `https://wbmsc.gov.in/recruitment-notice.php`; a different path, query-bearing URL or foreign origin is rejected before parsing.
2. Requires exactly one `table.tender-tabl` and the exact four-column header `SL NO / DESCRIPTION / RECRUITMENT NO / DATE`.
3. Requires four cells per data row, numeric serial, nonempty required text and exactly one title-matching attachment anchor.
4. Resolves the attachment URL but never fetches it; rejects foreign-origin attachments and same-origin non-PDF paths.
5. Requires the captured 68-row profile cardinality and serial sequence. Missing/malformed rows are recorded as errors and keep the entire reader result PARTIAL.
6. Converts the displayed English weekday/month date to ISO only when parsing and exact weekday round-trip agree. The displayed date remains source-page metadata; it is never mapped to an application start or closing date.
7. Observes possible pagination markup but never equates a pager marker with terminal-page evidence. This saved single page always remains PARTIAL / PAGINATION_TERMINAL_EVIDENCE_ABSENT; the parser is not registered as an admitted source profile.
8. Preserves source-field aliases required by the existing 68-row fixture and the row-specific source item key, including two distinct observations for serials 37 and 63 even though they share one PDF target.
9. Uses the real shared `family_reader.build_cards` gate in tests. Incomplete reader state must return `READER_STATE_NOT_COMPLETE` and no Stage 1 cards.

The pinned HTML capture is unchanged:
- Path: `docs/m5/evidence/custom_host_captures/run-45691273691/wbmsc-gov-in/route-01.html`
- SHA-256: `1315bfcbf6aa41ce740c9d241794c3ec6922f67fa95dcb0f4fadcd418f014449`

The profile remains a captured-reader candidate only. No family/authority/host mapping, reader registration, M5-FA-051 profile promotion, canonical assignment or source-data mutation was made.

## 3. Exact-head validation

The first hardening commit `badf04b83f89a9a0569129027db1c075ef705d1f` triggered run [50044786151](https://github.com/eduapexia-hub/apexia/actions/runs/50044786151). That attempt exposed one test expectation that still expected the previous parser's `UNRECOGNISED_LAYOUT` code instead of the stricter parser's `TARGET_TABLE_MISSING_OR_AMBIGUOUS`; the web job was cancelled when the corrective commit superseded the attempt. The test assertion was corrected. No parser rollback or acceptance waiver was made.

The final integrated run is [50044910308](https://github.com/eduapexia-hub/apexia/actions/runs/50044910308), pull_request event, exact tested head `45e21bbcbdaab034ca8a8bc336b3aa3eda4078f6`, **COMPLETED / SUCCESS — 6/6 jobs**:

| Integrated job | Result |
|---|---|
| M5 Python readers and offline contracts | PASS — **313 tests, 0 failures, 0 errors** |
| mail-lifecycle | PASS |
| clean-PostgreSQL-17-migration-contract | PASS — disposable PostgreSQL 17 contract only |
| web-regression | PASS — TypeScript, production build and repository/cross-package assertions |
| read-only-anonymous-Data-API | PASS — row-free probe only |
| B2G-7.3 network-disabled synthetic adapter tests | PASS |

The M5 Python log explicitly records the independent 68-row raw-HTML parity test, all 68 source/fixture rows, duplicate-target preservation, exact route/header, same-origin PDF, pagination fail-closed and unrecognised-layout tests as passing. The suite concludes `Ran 313 tests` / `OK`.

The compare from starting HEAD `45fafeb229abea6aebdc16f08d75f433048802be` to final tested HEAD is 2 commits ahead / 0 behind and changes exactly the two reader/test paths listed above. No application page, family dispatcher, reader registry, fixture, capture, workflow, database or production path changed beyond those two bounded files.

## 4. Source and acceptance boundaries

- Capture row parity remains 68/68 against the existing fixture and the independent raw-HTML extractor. This is source-bound regression evidence, not independent recruitment-family adjudication or proof the live source is current.
- Rows 37 and 63 still remain distinct source observations with the same PDF href. The PDF content was not fetched or inspected.
- Pagination completeness remains unproven; all visible items remain in a PARTIAL result, and Stage 1 output remains zero.
- M5-FA-051 remains `SOURCE_CAPTURED_REVIEW_PENDING`; profile remains NOT_ASSESSED / not admitted. This session does not prove a live operational reader, complete listing, vacancy status or P4 family/authority identity.
- O1 / CF-M5-11 remains PARTIAL / OPEN; O2 remains PARTIAL / OPEN; O3 remains PARTIAL / OPEN (the 139-row fixture is not an independent holdout); O4 remains limited to frozen P4 state/structural joins; O5 remains PARTIAL / BLOCKED; O6 / WP-M5.7 remains OPEN / NOT IMPLEMENTED; O7 automated exact-head CI is PASS, while manual/device/deployed/privacy QA remains NOT RUN / UNVERIFIED.
- CF-M5-07 G0 remains OPEN. The formal 13 family + 2 listing identities have not been recovered or adjudicated. Keep them distinct from Session517's 19 parser/family classifications, Session518's seven public-label comparisons, M5-FA-002/-013 listing-truncation candidates and M5-FA-023 / Conflict001.
- F9.3-007 / F9.3-011 remain OPEN; F9.3-010 remains the production DDL/ACL/RPC/migration HARD BLOCKER.
- B2G-8.3 remains OPEN / NOT SEALED. Session353 accepted only the safety-interlock / containment baseline with qualifications. The later PR #29 implementation is material progress, but remains unsigned-network-only with no production signing key or cache activation, no supported-device/browser offline/quota/rollback validation and no proven release-wide all-resource transaction.
- **B2-F G-11 remains DEFERRED / OPEN / NOT SEALED**, per standing owner instruction.
- **M5 NOT ACCEPTED. M6 CLOSED / NOT ELIGIBLE.** The owner remains the sole milestone reviewer under D-B2G-037.

## 5. Non-actions and next handoff

No live source request, raw capture, PDF fetch, Stage 1 publication, canonical authority/family/assignment change, reader/profile registration, database/schema/migration/ACL/RPC/production operation, secret/provider change, deployment, billing/paid operation or PR lifecycle action occurred. PR #35 remains OPEN/DRAFT/UNMERGED on the same PR #32 base. PR #36 remains OPEN/DRAFT/UNMERGED and mergeable=false; its recorded base is stale and it was left untouched. PR #37 remains an independent sibling.

Reuse this exact CI evidence for the current parser/test candidate; do not repeat the 68-row parity or this code run absent a concrete code/evidence change. Continue from the live M5 control centre, selecting the next bounded open acceptance gate. For CF-M5-07 continue the Session527 owner-delegated evidence assessment without inventing formal IDs or repeating Sessions523–526 recovery searches. Preserve every open/partial/blocked/deferred status.

**Disposition:** stricter WBMSC offline captured-reader contract committed; 313/313 M5 tests PASS; integrated Actions 6/6 PASS at exact SHA `45e21bbcbdaab034ca8a8bc336b3aa3eda4078f6`; WBMSC remains partial/unadmitted/zero Stage 1; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
