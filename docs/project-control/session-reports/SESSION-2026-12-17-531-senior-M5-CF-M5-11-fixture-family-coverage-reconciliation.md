# Senior Session531 — CF-M5-11 fixture-family coverage reconciliation

**Date:** 17 December 2026  
**Repository:** `eduapexia-hub/apexia`  
**Branch / PR:** `senior/m5-r10-current-head-reconciliation-2026-12-15` / PR #35  
**Starting HEAD:** `2ff71372e7f3b83d45b8743081a0fe1c430ed887`  
**PR state at start:** OPEN / DRAFT / UNMERGED  
**PR base:** PR #32 exact SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`  
**Work ID:** `M5-R7-CF-M5-11-FIXTURE-FAMILY-COVERAGE-RECONCILIATION-531`  
**Disposition:** HISTORICAL CF-M5-11 SUMMARY CORRECTED; EVIDENCE IS BROADER THAN RECORDED BUT FAMILY COVERAGE REMAINS PARTIAL / OPEN; O1 NOT PASSED.

## 1. Purpose and frozen scope

The existing CF-M5-11 row still said there were only two S3WaaS fixtures and no WordPress, custom or NIC fixtures. That was stale against current committed M5 evidence. This session reconciled the existing fixture/capture/readers/tests and P4-derived family-disposition records, then corrected the evidence description in the carry-forward register, M5 baseline, and fixture README.

Scope was repository-only and offline. No source acquisition, web fetch, external request, new capture, parser/test/fixture modification, test execution, CI dispatch, canonical family/authority/assignment update, production/database operation or PR lifecycle change occurred. Current exact baseline/SHAs were re-fetched before editing. The project manual and Session530 checkpoint were reused; no full semantic, authority, route or classifier audit was reopened.

## 2. Denominator and authority caveat

The current `docs/m5/M5_FAMILY_ASSIGNMENTS.csv` has 62 rows (blob SHA `2aaeb9702e14429ed59f6ecdbd9350867e99b9f7`) with the P4-derived labels:

| P4-derived family label | Rows |
|---|---:|
| s3waas | 25 |
| wordpress | 7 |
| custom-asp-jsp | 14 |
| custom-html | 14 |
| nic-portal | 2 |
| **Total** | **62** |

These are reconstructed labels from the P4-derived overlay, not final owner-approved family/identity decisions. CF-M5-07 remains OPEN, including its formal 13 family + 2 listing scope. Do not promote this denominator into a canonical family adjudication or merge it with the separate 19 parser/family and seven public-label comparison sets.

## 3. Reconciled source fixtures and reader evidence

### S3WaaS

The fixture README records two hosts: Alipurduar EMPTY, Bankura ITEMS (four notices), and a Bankura page-2 EMPTY capture. The second page has no pagination block while Bankura page 1 declares 42 pages; the mismatch remains unresolved and is not a terminal-pagination proof.

### WordPress

The four committed source-bound HTML fallback profiles/fixtures are:

- SCERTWB: `wordpress/scertwb_notifications_2026-11-25.html`; fixture content hash pinned as `59bce112631c4df63441009352fc7f5eb987e773f91a0d4a88fbb449efa98ba8`.
- WBTIDCL: `wordpress/wbtidcl_careers_2026-11-25.html`; normalized fixture-copy hash `0443fdfd66f63850b98ea4c2af269cf829be02f884ffe2f304d50bf14cf5e2a9`; original response hash remains separately in the capture manifest.
- WBSWC: `wordpress/wbswc_job_opportunities_2026-11-25.html`; Git blob `f36352e6d3fb76473c888a7e46aa24e4e85ac77f`.
- Calcutta Tramways: `wordpress/calcuttatramways_career_2026-11-25.html`; Git blob `0b510e02f50e83149d87c45ac3ffaf901184c511`; one historical descriptive link group with two PDFs and no displayed publication/closing date.

The profile register is `app/jobs/_watch/wp_profiles.py` (blob SHA `8989a91c040ad89de092a2421ca54be64da4bf60`); source-bound fixture tests are in `app/jobs/_tests/m5/test_wp_html.py` (blob SHA `a5efa18e4fa5457b0a2ce309146b2aa1af01d289`). `M5_WORDPRESS_DISPOSITIONS.json` (blob SHA `5e8c39527785f2b15ad83e55f8cff33dd2b3a6fd`) records all seven P4-labelled host outcomes: four VERIFIED_HTML_PROFILE, one ROBOTS_UNAVAILABLE, one P4_ROUTE_CONTENT_SCOPE_MISMATCH and one DOCUMENT_ARCHIVE_NOT_RECRUITMENT_FEED. The latter three are host dispositions, not reader passes. The profiles are HTML fallback profiles; do not overstate them as seven WordPress API readers or a resolved family crosswalk.

### Custom ASP/JSP

- WBCSC M5-FA-038: reader `custom_wbcsc_reader.py` (blob `1cf44e2d2020fc3ac99057399de8d69ab95efad0`) and test `test_custom_wbcsc_reader.py` (blob `20684f42105b520d37726080dde8549d027a33f2`) are bound to the saved NoticeBoard capture and manifest `run-45569485098`. Fifteen page-one rows are parsed. Enabled Next/Last ASP.NET DataPager postback controls mean the source result remains PARTIAL, pagination_complete=false and Stage 1 cards zero.
- WBMSC M5-FA-051: reader `custom_wbmsc_reader.py` (blob `e4783a9fbbe1c4da98c32ec39d06ed49272dfd2f`) and test `test_custom_wbmsc_reader.py` (blob `001e3637840cbdecd7d22f94e9ea8454d1d6192f`) are bound to `run-45691273691` capture/manifest; raw body SHA-256 `1315bfcbf6aa41ce740c9d241794c3ec6922f67fa95dcb0f4fadcd418f014449`. Sixty-eight source rows are retained, including two rows sharing one PDF href. Terminal pagination remains unproven, the result is PARTIAL and Stage 1 cards are zero. The 68 PDF hrefs are metadata only and were not fetched.

The custom disposition ledger (blob SHA `82f8827a7f0bc165fbc1feb0f3240300df6ea791`) also records M5-FA-005 as a civic/property-tax route mismatch; M5-FA-033 (SHG) as a historical-only 2015–2020 recruitment archive; M5-FA-034 as blocked by a cross-origin robots redirect; and the remaining custom dispositions as NOT_ASSESSED or source-captured review states. No custom-ASP/JSP source capture establishes a complete reader/publication profile.

### Custom HTML and NIC

The only custom-HTML candidate capture in the disposition ledger is SHG M5-FA-033. Its visible employment records are historical (2015–2020); it has no verified current recruitment-feed reader. Thirteen other custom-HTML-labelled assignment rows remain NOT_ASSESSED.

Both NIC-portal-labelled rows remain NOT_ASSESSED. The current M5 tree contains no NIC source capture, source fixture, NIC reader or NIC-specific reader test. No attempt was made to retrieve these sources.

## 4. O1 and CF-M5-11 disposition

CF-M5-11's old statement that there were no WordPress or custom fixtures is corrected. The new evidence does **not** close the carry-forward item:

- S3WaaS has real ITEMS and EMPTY pages, but only two hosts and a Bankura pagination discrepancy.
- WordPress has four verified source-bound HTML fallback profiles; the three remaining labelled hosts have explicit non-profile dispositions. Existing EMPTY/UNRECOGNISED tests use synthetic fixtures rather than a real captured WordPress EMPTY listing.
- WBCSC and WBMSC have source-bound offline parser tests, but their real captures remain PARTIAL and emit no Stage 1 cards.
- Custom HTML lacks a verified reader; the only capture is historical-only.
- NIC has no capture/reader evidence.

**CF-M5-11 remains PARTIAL / OPEN. O1 remains PARTIAL / NOT PASSED.** Owner-approved O1 requires real source-state evidence for every family reader's claimed ITEMS/EMPTY states and UNRECOGNISED behavior. This bounded inventory is not a pass, reader-family adjudication, or M5 acceptance.

## 5. Changes made

Documentation/control-only updates:

1. `docs/m5/M5_CARRY_FORWARD.md`: replaced the stale CF-M5-11 evidence/limitation row; kept the M5-blocking state OPEN.
2. `docs/m5/M5_BASELINE.md`: corrected WP-M5.3/5.4/5.5 status from the stale "Planned" labels to precise PARTIAL / NOT STARTED outcomes, then added this dated coverage addendum.
3. `app/jobs/_tests/m5/fixtures/README.md`: added a family-level source-coverage cross-reference and explicit limits for partial custom readers, historical custom-HTML and absent NIC evidence.
4. Project-control current state, README, session log, work register, evidence index, acceptance gates, blocker register and session-report index.
5. Canonical `ApexJobMasterGPT.md` advanced from v3.11 to v3.12 with this continuation checkpoint.

No application code, reader, test, fixture file, source capture, canonical data, authority, family assignment, workflow, database, migration, secret, deployment or PR relationship changed. No tests/CI were run or claimed.

## 6. Existing exact-SHA evidence reused

Session529 integrated Actions run [49879783744](https://github.com/eduapexia-hub/apexia/actions/runs/49879783744) remains SUCCESS 6/6 on exact application/workflow SHA `b1e1123b0dc7b398027d8ebe99f1a14052d45c80`, including the 304-test M5 Python job. Session531 changed only documentation/control files; it did not rerun or relabel this result as a test of a new application SHA.

## 7. Other gates and handoff

- CF-M5-07 / G0 remains OPEN; exact formal 13 family + 2 listing issue identities have not been recovered. No placeholder or candidate was promoted; no row adjudication was made.
- CF-M5-12 / O3 remains PARTIAL / OPEN; the 139-row classifier corpus is fixed-sample regression, not independent accuracy evidence.
- CF-M5-11 / O1 remains PARTIAL / OPEN.
- CF-M5-15 / O5 remains PARTIAL / blocked pending read-only production schema/migration provenance and an approved Stage 1/2 contract; F9.3-010 remains a HARD BLOCKER for production DDL/ACL/RPC/migrations.
- O6 / WP-M5.7 remains OPEN / NOT IMPLEMENTED; B2G-8.3 remains OPEN / NOT SEALED; B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.
- F9.3-007 and F9.3-011 remain OPEN.
- PR #35 remains OPEN / DRAFT / UNMERGED, based on PR #32's unchanged exact SHA. No stack operation occurred.
- **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**

**Next action:** continue the ordered M5 gate review from the current control register. Do not rerun the Session531 fixture audit, the Session530 holdout inventory, the WBMSC parser, or the exhausted CF-M5-07 searches unless a new source/input or concrete regression trigger appears. Resume CF-M5-07 only from the missing provenance-bearing 13+2 source register or a separately recorded exact owner-approved 15-row list. Otherwise take the next independently evidenced M5 residual and preserve all open gates.

**Publication:** documentation/control-only commit from starting HEAD `2ff71372e7f3b83d45b8743081a0fe1c430ed887`; fetch back and record the exact publication head before handoff.
