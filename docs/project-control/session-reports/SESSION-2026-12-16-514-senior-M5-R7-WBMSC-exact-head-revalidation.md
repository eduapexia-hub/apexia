# Apexia Jobs — Senior Session 514

Date: 16 December 2026
Task: M5 R7 — WBMSC offline parser exact-head CI revalidation
Work ID: M5-R7-WBMSC-EXACT-HEAD-REVALIDATION-514
Repository: eduapexia-hub/apexia

## Continuity and stack
PR #36 branch senior/m5-wbmsc-capture-reader-2026-12-16; exact head tested 7a0b4e6f2735ff30001c13c84355a13d3dc70be9; base PR #35 f5a6f6798116539b9b554a17dbf44d255c71cc95. PR #36 remains OPEN / DRAFT / UNMERGED. No merge, close, retarget, rebase, ready transition or deployment. PR #35 and PR #32 were not modified.

Compared earlier parser candidate 7ed5fb0c06d5dc2c8ca1b48381fb037acbf57d46 with current head 7a0b4e6f2735ff30001c13c84355a13d3dc70be9: two commits ahead, all changed paths were documentation/report/control only. No parser source or test code changed between those candidates.

## Exact-head integrated validation
[GitHub Actions run #365](https://github.com/eduapexia-hub/apexia/actions/runs/49657762892) tested exact current PR #36 head 7a0b4e6f2735ff30001c13c84355a13d3dc70be9: SUCCESS, 6/6 jobs.
- M5 Python readers and offline contracts
- mail-lifecycle
- web-regression
- B2G-7.3 network-disabled synthetic adapter tests
- clean PostgreSQL 17 migration contract
- read-only anonymous Data API

M5 Python suite: 304 tests, 0 failures. WBMSC parser-specific test module: 10 passing cases covering pinned capture SHA-256, exact route/table recognition, 68 visible rows and 68/68 fixture parity, duplicate PDF href preservation for serials 37/63, dates as metadata only, zero Stage 1 when terminal evidence is absent, and rejection of wrong route, off-origin/non-PDF links, missing cells and changed headers.

## Parser/source disposition remains unchanged
Parser reads only docs/m5/evidence/custom_host_captures/run-45691273691/wbmsc-gov-in/route-01.html, pinned SHA-256 1315bfcbf6aa41ce740c9d241794c3ec6922f67fa95dcb0f4fadcd418f014449. No network or PDF fetch.

The saved capture has no positive terminal-pagination evidence. Result remains PARTIAL; pagination_complete=false; stop reason PAGINATION_TERMINAL_EVIDENCE_ABSENT. Shared family_reader publication gate returns READER_STATE_NOT_COMPLETE and zero Stage 1 cards. Parser remains unregistered and undispatched.

M5-FA-051 remains SOURCE_CAPTURED_REVIEW_PENDING; profile NULL / NOT_ASSESSED; source-to-family/authority identity reconciliation remains open under CF-M5-07. All 68 PDF attachments remain unfetched. This does not establish a complete WBMSC reader or an O1 pass.

## Non-actions
No source request, PDF fetch, family/profile registration, authority/host assignment, overlay, canonical data, database, schema, Auth/RLS, secret, runtime, production, cache or deployment change.

## M5 truth and next action
R7 / CF-M5-12 remains PARTIAL / OPEN. B2 / CF-M5-07 remains OPEN. O1 and O2 remain PARTIAL overall; O6 remains OPEN / NOT IMPLEMENTED. M5 remains NOT ACCEPTED; M6 remains CLOSED / NOT ELIGIBLE.

Next: continue evidence-backed host-to-family and authority identity reconciliation; keep the WBMSC parser unregistered until source-family identity and positive pagination terminality are independently established.
