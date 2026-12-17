# Senior Session 507 — WBMSC captured-listing structural and classifier-fixture parity review

**Date:** 16 December 2026  
**Role:** Senior developer / M5 R10 continuation  
**Work ID:** `M5-R7-WBMSC-CAPTURE-FIXTURE-PARITY-507`  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/m5-r10-current-head-reconciliation-2026-12-15`  
**Starting HEAD:** `38297e14871da536b706da467d2ada26e3da5c97`  
**PR #35:** OPEN / DRAFT / UNMERGED; stacked on PR #32 at `0dcd939d3db6d1c286cfcd75b111690963c330db`.

## 1. Purpose and frozen scope

Perform an offline structural review of the already-committed WBMSC source capture for assignment `M5-FA-051` and compare all 68 source rows against the existing 68 WBMSC rows in the 139-record classifier ground-truth fixture.

This work is limited to the exact repository capture and fixture already on the active branch. No external retrieval, source retry, attachment fetch, parser implementation, Stage 1 publication, canonical data edit, production operation or CI dispatch is included.

## 2. Evidence reviewed

- Listing capture: `docs/m5/evidence/custom_host_captures/run-45691273691/wbmsc-gov-in/route-01.html`
- Capture manifest: `docs/m5/evidence/custom_host_captures/run-45691273691/manifest.json`
- Robots response: `docs/m5/evidence/custom_host_captures/run-45691273691/wbmsc-gov-in/robots.html`
- Existing fixture: `app/jobs/_tests/m5/fixtures/m5_classifier_ground_truth_2026-12-12.csv`
- Existing regression: `app/jobs/_tests/m5/test_classifier_ground_truth.py`
- Register / disposition: `docs/m5/M5_FAMILY_ASSIGNMENTS.csv` and `docs/m5/evidence/custom_host_captures/M5_CUSTOM_HOST_DISPOSITIONS.json`

The listing body is pinned in the capture manifest by SHA-256 `1315bfcbf6aa41ce740c9d241794c3ec6922f67fa95dcb0f4fadcd418f014449` (30,474 bytes; capture timestamp `2026-11-25T20:04:08.097220+00:00`); its current Git blob SHA-1 is `43b9ebd917821a26622f9b91b080d4496b16915b`. The robots response was HTTP 404, body SHA-256 `9481fb71e4a1b696cfd9664a0603901949dd18d3634f808ce30f137668852d19`; the existing manifest records `ROBOTS_NOT_FOUND_NO_RULES`. This session reused those records and made no request to WBMSC.

## 3. Structural review results

The captured HTML contains one recruitment-notice table with the expected header fields (serial, description/link, recruitment number and date) and 68 numbered source rows, serials 1 through 68 without gaps. Each row has a non-empty title, recruitment reference, displayed date and relative PDF href.

- Source rows: **68**
- PDF hrefs: **68**
- Distinct PDF href targets: **67**
- Repeated target: `./recruitment/wbmsc-recruitment-6307.pdf`, present in source rows **37 and 63**.
- Displayed-date values: 63 unique values.
- Newest displayed date: **13 March 2026**.
- Earliest displayed date: **30 July 2014**.
- No form, select, script, recognised pager or next-page marker was observed in this saved page.

The duplicate attachment target is retained as an observed source fact. It does not justify dropping either listing row: the two rows remain separate source observations with different row serials and titles.

### Dated correction to the earlier date-range note

The earlier `M5_CUSTOM_HOST_DISPOSITIONS.json` note states the displayed date span as `2014-08-06 through 2026-03-13`. Direct inspection of source row 68 shows **Wednesday, 30 July 2014**. The corrected observed span is therefore **30 July 2014 through 13 March 2026**. This is recorded as a dated QA correction here; the earlier capture/disposition artifact is not silently rewritten.

## 4. Existing classifier-fixture parity

The 68 WBMSC rows in `m5_classifier_ground_truth_2026-12-12.csv` were compared with the 68 rows in the captured HTML by serial number, exact title text, recruitment reference, displayed date and attachment href.

**Result: 68/68 rows matched across all five fields; zero mismatches.** Every fixture row has the same full source-capture SHA-256 and complete serial/date/recruitment/href provenance. This is a source meta-check performed during this session; no new repository test was added and no automated result is claimed for this comparison.

The current fixture's provisional manual-label counts for WBMSC are:

| Existing fixture label | Rows |
|---|---:|
| Application | 30 |
| Result | 13 |
| Unclassified | 13 |
| Admit card | 9 |
| Corrigendum | 2 |
| Cancellation | 1 |
| **Total** | **68** |

These are the existing title-level fixture labels, not a new independent accuracy study, per-class performance claim or proof of live listing status.

## 5. Reader and publication disposition

Although no pager markup was observed, absence of pagination controls in one captured response is **not positive terminal-page evidence**. The current shared publication contract requires explicit completion evidence. Consequently:

- `M5-FA-051` remains `SOURCE_CAPTURED_REVIEW_PENDING`.
- Profile remains null / `NOT_ASSESSED`; no reader profile is promoted.
- Pagination remains `NOT_ASSESSED` (no controls observed; terminal completeness unproven).
- **Zero Stage 1 cards** are authorised by this review.
- All 68 PDF attachments remain unfetched and uninspected.
- Displayed table dates remain source-page metadata only; do not reinterpret them as application opening/closing dates or current vacancy status.
- The P4 family label `custom-asp-jsp` and authority/family crosswalk remain reconstructed under CF-M5-07.

## 6. Existing automated evidence and limitations

GitHub Actions run [49541201476](https://github.com/eduapexia-hub/apexia/actions/runs/49541201476) contains a dedicated **M5 Python readers and offline contracts** job (job ID `152530557715`) which succeeded at code candidate `640263b809f94c42f9eb5bc0ee4c9afd8a9abb9f`. Its raw job log reports **294 tests, 0 failures, 0 errors**, completed in 0.452 seconds. The overall integrated workflow run was nevertheless **FAILED** because the separate read-only anonymous Data API job failed; this is not a claim that the whole workflow passed.

GitHub compare shows 44 commits ahead / 0 behind from that test candidate to application/workflow candidate `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`; the changed paths do not include the M5 reader modules, M5 tests or the classifier fixture. The current Session507 branch head is a further 39 commits ahead / 0 behind from `ca8ba7...`, documentation/control-only. These comparisons support reuse of the recorded M5 test-job result for unchanged M5 code/fixture paths; no current-session CI run or new 68-row automated test is claimed.

## 7. Acceptance truth and non-actions

**SOURCE REVIEWED / SOURCE META-CHECK COMPLETE WITH QUALIFICATIONS.** This is not reader verification, pagination proof, PDF content review, vacancy verification, deployed verification, CF-M5-07 closure, R7 acceptance or M5 acceptance.

No changes were made to `M5_FAMILY_ASSIGNMENTS.csv`, `M5_ASSIGNMENT_OVERLAYS.json`, canonical authority data, reader code, application code or source captures. No PDF was fetched; no network acquisition or retry was made; no Actions workflow was dispatched; no database, SQL, ACL, migration, production, deployment, credential, billing, merge or PR lifecycle operation occurred.

M5 remains NOT ACCEPTED; M6 remains CLOSED / NOT ELIGIBLE. R7 / CF-M5-12 remains PARTIAL / OPEN; B2 / CF-M5-07 remains OPEN; the current WBMSC reader profile remains NOT ASSESSED.

## 8. Next action

Treat the capture as a source-backed structural/fixture baseline. A separate bounded implementation task may add a pure offline WBMSC parser and fixture tests, but it must preserve all 68 source rows, retain the duplicate PDF target on both source rows, expose pagination completeness as unproven, and emit zero Stage 1 cards unless a future capture supplies positive terminal-page evidence and all other publication gates pass. Do not fetch attachments or retry the source without an exact approved acquisition scope.
