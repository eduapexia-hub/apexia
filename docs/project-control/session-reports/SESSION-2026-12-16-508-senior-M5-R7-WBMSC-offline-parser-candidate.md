# Senior Session 508 — WBMSC offline parser candidate and regression validation

**Date:** 16 December 2026  
**Role:** Senior developer / M5 R10 continuation  
**Work ID:** `M5-R7-WBMSC-OFFLINE-PARSER-CANDIDATE-508`  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/m5-wbmsc-capture-reader-2026-12-16`  
**Starting HEAD:** `f5a6f6798116539b9b554a17dbf44d255c71cc95` (Session507 PR #35 head)  
**Tested code HEAD:** `7ed5fb0c06d5dc2c8ca1b48381fb037acbf57d46`  
**PR #36:** OPEN / DRAFT / UNMERGED, based on PR #35 exact head `f5a6f6798116539b9b554a17dbf44d255c71cc95`.

## 1. Purpose and bounded scope

Create a source-specific offline parser candidate for the already-captured WBMSC recruitment listing (`M5-FA-051`) and test its source-row mapping and safe publication boundary against the archived capture and existing fixture.

The work is limited to two code/test files. It does not admit the reader into source dispatch, change authority/family/assignment mappings, publish data, fetch attachments or access the source network.

## 2. Implementation

Added:
- `app/jobs/_watch/custom_wbmsc_reader.py`
- `app/jobs/_tests/m5/test_custom_wbmsc_reader.py`

The parser binds to the exact captured listing URL `https://wbmsc.gov.in/recruitment-notice.php`, the exact `tender-tabl` table class, and the four observed columns (serial, description, recruitment reference and displayed date). It is pinned to listing capture SHA-256 `1315bfcbf6aa41ce740c9d241794c3ec6922f67fa95dcb0f4fadcd418f014449`.

Each visible source row retains its serial, title, recruitment reference, page-displayed date and relative attachment href. The attachment URL is resolved only for provenance; it must remain same-origin and end in `.pdf`. No PDF is retrieved. Source-page dates are retained as metadata and do not populate application start/end fields.

Repeated PDF targets remain on both source observations. The duplicate target on source rows 37 and 63 is retained twice; source item keys remain distinct because row identity is included.

## 3. Publication boundary

The archived capture has no positive terminal-pagination evidence. The parser therefore returns `PARTIAL`, sets `pagination_complete=false`, and uses stop reason `PAGINATION_TERMINAL_EVIDENCE_ABSENT`, even when all 68 visible rows parse correctly.

The tests call the existing shared `family_reader.build_cards` gate, which returns `READER_STATE_NOT_COMPLETE` and zero Stage 1 cards. The parser is **not registered as an admitted source profile** and is not added to the dispatcher or canonical assignment overlays.

## 4. Test evidence

The ten new tests cover pinned capture hash, exact route/table recognition, all-68-row fixture parity, duplicate PDF target preservation, date-as-metadata handling, missing terminal evidence, shared publication-gate blocking, wrong-route rejection, off-origin PDF rejection, malformed row handling and unknown table-header rejection.

GitHub Actions run [49657096014](https://github.com/eduapexia-hub/apexia/actions/runs/49657096014), exact candidate `7ed5fb0c06d5dc2c8ca1b48381fb037acbf57d46`, completed **SUCCESS, 6/6 jobs**:

| Job | Result |
|---|---|
| M5 Python readers and offline contracts | SUCCESS — job 152945463443; **304 tests, 0 failures, 0 errors** |
| Read-only anonymous Data API | SUCCESS |
| Clean PostgreSQL 17 migration contract | SUCCESS |
| B2G-7.3 network-disabled synthetic adapter tests | SUCCESS |
| Mail lifecycle | SUCCESS |
| Web regression | SUCCESS |

The M5 suite increased from the earlier 294-test baseline to 304 tests after the ten WBMSC tests. The evidence is tied to the exact candidate SHA above. The final test run was triggered by the PR; no manual workflow dispatch was made.

## 5. Acceptance and non-actions

**CODE CANDIDATE IMPLEMENTED / M5 PYTHON TESTS PASS / INTEGRATED REGRESSION PASS.** This does not complete R7, CF-M5-12, CF-M5-07, source reader acceptance or M5.

`M5-FA-051` remains `SOURCE_CAPTURED_REVIEW_PENDING`; profile NULL / NOT_ASSESSED; pagination terminality unproven; zero Stage 1 cards. The identity and P4 family crosswalk remain reconstructed. All 68 PDF attachments remain unfetched.

No changes to `M5_FAMILY_ASSIGNMENTS.csv`, `M5_ASSIGNMENT_OVERLAYS.json`, authority data, existing reader dispatch, production database, SQL/DDL/migrations, RLS/ACL, secrets, deployment, paid resources, canonical data or external source systems. No merge, close, retarget, rebase or ready-for-review action.

M5 remains NOT ACCEPTED; M6 remains CLOSED / NOT ELIGIBLE.

## 6. Next action

Keep the WBMSC parser unregistered. Continue the remaining B2 family/authority adjudications and only revisit WBMSC pagination when positive terminal-page evidence is available from an approved source capture. Preserve the zero-Stage-1 rule until both source-family and completeness gates pass.

---

## Session 514 exact-head revalidation addendum

[Actions run #365](https://github.com/eduapexia-hub/apexia/actions/runs/49657762892) tested current PR #36 head 7a0b4e6f2735ff30001c13c84355a13d3dc70be9: SUCCESS 6/6. M5 Python 304/304, including 10/10 WBMSC parser-specific cases. The two intervening commits since the earlier test changed documentation/report/control files only. Parser remains PARTIAL / unregistered / zero Stage 1 because the capture lacks positive terminal-pagination evidence. M5-FA-051 remains NOT_ASSESSED; all 68 PDFs unfetched. No source, assignment, canonical, database, cache or deployment changes.
