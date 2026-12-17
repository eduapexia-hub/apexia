# Senior Session 530 — M5 O3 / CF-M5-12 existing-capture holdout scope review

**Date:** 17 December 2026  
**Repository:** `eduapexia-hub/apexia`  
**Branch / PR:** `senior/m5-r10-current-head-reconciliation-2026-12-15` / PR #35  
**Starting HEAD:** `c877aeec3727c4c1e7924b64d46c3bddd1c8fca4`  
**PR state at start:** OPEN / DRAFT / UNMERGED  
**PR base:** PR #32 exact SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`  
**Work ID:** `M5-R7-CLASSIFIER-HOLDOUT-SCOPE-REVIEW-530`  
**Disposition:** EXISTING CAPTURE INVENTORY COMPLETE FOR THE BOUNDED CANDIDATES REVIEWED; NO DEFENSIBLE INDEPENDENT HOLDOUT FOUND; O3 / CF-M5-12 REMAINS PARTIAL / OPEN.

## 1. Purpose and boundary

Session529 directed the next senior to continue CF-M5-07 under the Session527 evidence-reconstruction delegation, and to take another independent M5 gate only if the formal-scope work was blocked. The original CF-M5-07 source-bearing 13-family + 2-listing register and exact formal identities remain unavailable after the documented recovery work. This session therefore performed a bounded offline scope review of the next independent candidate gate, O3 / R7 / CF-M5-12.

This was a repository-only assessment of already committed capture files, fixtures, source-disposition records and classifier code. No web retrieval, source acquisition, external probe, network access, attachment/PDF fetch, new manual labels, classifier-rule tuning, application/test/fixture/workflow edit, CI dispatch, canonical assignment change or production/database action occurred.

## 2. Current classifier sample and exact scope

The current repository fixture `app/jobs/_tests/m5/fixtures/m5_classifier_ground_truth_2026-12-12.csv` has **139 rows across seven hosts**, rather than the original 71-row Session489 snapshot. Its current blob SHA is `a400a12a1470f942ce10c6d523678757e1caad0e`.

| Captured host | Rows |
|---|---:|
| bankura.gov.in | 4 |
| warehousingwb.com | 26 |
| wbtidcl.com | 4 |
| scertwb.org | 8 |
| wbcsc.org.in | 15 |
| shg.wbscl.in | 14 |
| wbmsc.gov.in | 68 |
| **Total** | **139** |

The current source-bound test `app/jobs/_tests/m5/test_classifier_ground_truth.py` (blob SHA `e8de1949ad7df979a74de647f8d7332bec300cb6`) asserts 139 unique rows, the seven-host coverage and these fixed sample label totals: Application 54, Cancellation 3, Corrigendum 4, Panel 2, Admit card 9, Result 28 and Unclassified 39. The classifier contract `app/jobs/_watch/contract.py` is blob SHA `64e9695fc91efbb36269e90930e556b5fb38a000`.

The WBMSC subset contributes the nine real admit-card/call-letter examples (out of 68 WBMSC rows). Those rows were added to the fixture and were used in the later classifier rule work (the contract contains the source-backed WBMSC process exceptions). They are therefore **not an independent holdout**. The current 139/139 fixed-fixture assertion is regression agreement against the current frozen labels; it is not representative accuracy, an independent holdout result, inter-rater agreement or a per-class population metric. The family labels remain `RECONSTRUCTED_CF_M5_07_OPEN`; the dataset does not resolve family or assignment identity.

The old Session489 report's 71-row / zero-real-admit-card statement was accurate for that dated snapshot. The current fixture now has 139 rows and nine WBMSC admit-card labels; this new state does not retroactively change the historical Session489 report and does not upgrade O3.

## 3. Existing capture inventory and candidate dispositions

The committed tree contains 114 route-HTML capture files across the custom-host and WordPress capture folders. Much of the apparently unused material is repeated capture history of routes already represented in the frozen set, or robots/page companions rather than independent recruitment evidence. The registered candidate dispositions inspected in this review do not provide a new broad independent sample:

- `calcuttatramways.com` (M5-FA-006) has one historical career-link group and two related PDFs, without displayed publication/closing dates. It is too small and historical to establish representative classifier performance.
- `wbgdrb.in` (M5-FA-041) captures an About page, an unrelated RRB NTPC article at the P4 route, and a mixed third-party career category. It is not an eligible Board recruitment feed.
- `wbllroa.in` (M5-FA-049) is a government-order/document archive, not a verified recruitment feed.
- `bmcwbgov.in` (M5-FA-005) is a civic/property-tax/municipal-notice page; the P4 route is a content-scope mismatch.
- `anagrasarkalyan.gov.in` (M5-FA-002) has no route body because robots retrieval timed out in the recorded attempts; no bypass is appropriate.
- WBCSC, SHG and WBMSC captures are already represented in the 139-row fixture. WBCSC pagination remains partial; SHG rows are historical; WBMSC pagination remains unproven and its PDF links remain metadata only.
- Existing verified WordPress profiles at warehousingwb.com, wbtidcl.com and scertwb.org are already represented in the fixture. Repeated runs of those captures do not create an independent holdout.

The review did not re-open exhausted source/issue/archive searches and did not treat an unrelated page, blocked route, historic archive, duplicate snapshot or single link group as fresh ground truth.

## 4. O3 / CF-M5-12 disposition

**O3 remains PARTIAL / OPEN.** Rule/explanation/fallback implementation and fixed-sample automated regression evidence exist. A representative independently adjudicated real-notice corpus, defensible holdout, broader positive-class coverage, per-class precision/recall and inter-rater evidence remain absent. The 139-row count and current 139-row fixed-fixture test must not be described as 139 independent validation cases.

No safe next O3 implementation action is supported by the already committed source corpus. Progress requires separately authorised new source evidence and/or an independently adjudicated holdout with pinned capture provenance; do not tune against the holdout after it is frozen. Any later collection must respect the existing source-access and owner approval boundaries.

## 5. Other M5 gates retained

- CF-M5-07 / G0 remains OPEN. The exact formal 13 family + 2 listing identities and original source-bearing register remain unrecovered. Session527's delegation remains proposal/reconstruction authority only. Session522's 15 proposal-local placeholders remain placeholders; no formal IDs, old/proposed values or row adjudications were added. Keep the 13+2 distinct from Session517's 19 parser/family comparisons, Session518's seven label differences, M5-FA-002/-013 candidates and M5-FA-023 / Conflict001.
- Session529 exact-candidate integrated Actions run [49879783744](https://github.com/eduapexia-hub/apexia/actions/runs/49879783744), attempt 2, remains valid for tested code SHA `b1e1123b0dc7b398027d8ebe99f1a14052d45c80`: SUCCESS, 6/6 jobs, including M5 Python compile and 304 tests. Current PR #35 is five commits ahead / zero behind that tested code candidate, and the intervening compare is documentation/control-only. This session made no code/test/fixture/workflow change and did not rerun CI.
- B2G-8.3 remains OPEN / NOT SEALED. PR #37's current implementation candidate is an unsigned review-only resource/lineage inventory with zero resources admitted; trust-root, integrity, release-generation, numeric network/device budgets, atomic update/recovery/quota/rollback and actual browser/Android lifecycle gates remain open. No cache resource was admitted or enabled.
- O6 / WP-M5.7 remains OPEN / NOT IMPLEMENTED. Browser/archive host scope remains unresolved; the 16 NEEDS-BROWSER and 46 NO-ANSWER-HERE dispositions remain explicit, and WP-M5.6 / CF-M5-15 plus the F9.3-010 production-persistence hard blocker remain dependencies.
- F9.3-007 and F9.3-011 remain OPEN. F9.3-010 remains a HARD BLOCKER for production DDL/ACL/RPC/migrations pending authoritative schema/migration provenance and required owner disposition.
- B2-F G-11 remains DEFERRED / OPEN / NOT SEALED. D-B2G-037 sole-owner-review policy remains in force; no independent reviewer is claimed.

## 6. Actions and non-actions

This session updates only project-control documentation and this report. It does not change the classifier, 139-row fixture, readers, source captures, canonical authorities/assignments, sidecar intake, application data, test suite, workflow, database/schema/migration/ACL/RLS/Auth, secrets, deployment, external sources, billing, or PR stack. No test/build/Actions run was initiated.

## 7. Handoff

Continue M5 without repeating this bounded capture inventory or the completed CF-M5-07 archive/issue searches. Resume CF-M5-07 only when the original source-bearing register/Git object bundle with provenance, or a separately recorded exact owner-approved list of the 15 formal rows (13 family, two listing), becomes available. Until then, keep G0 OPEN and all sidecar entries non-adjudicative.

For O3, do not claim accuracy from the fixed sample. A new independent holdout needs separately authorised source evidence, pinned before classification and independently adjudicated; no candidate in the reviewed committed captures meets that standard. Continue to preserve O1/O2/O4/O5/O6/O7 and R0–R9/B2G open gates as recorded. **M5 remains NOT ACCEPTED; M6 remains CLOSED / NOT ELIGIBLE.**

**Publication:** documentation/control-only commit created from starting HEAD `c877aeec3727c4c1e7924b64d46c3bddd1c8fca4`; re-fetch the branch ref and report at the end of this session for the exact publication head.
