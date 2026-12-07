# Senior Session 273 — existing syllabus evidence inventory and cycle-denominator audit

**Date:** 2026-12-06  
**Disposition:** REPOSITORY-ONLY INVENTORY COMPLETE WITH QUALIFICATIONS — B2G-7.0 ENTRY GATE NOT MET  
**Repository:** eduapexia-hub/apexia  
**Branch:** senior/b2g-1-data-foundation-2026-12-01  
**Starting live PR head:** 43cf80fec93750105789f8c53b81d9e428139592  
**PR:** #15 OPEN / DRAFT / UNMERGED  
**Prior handover:** Session 272

## 1. Task and authority

Continue Session 272's next action: inventory cycle-specific syllabus/scheme evidence already held in the repository, assess its provenance and scope, and establish what remains necessary before a defensible cycle/stage/paper/subject/topic denominator can be frozen.

This is repository-only documentary work. Owner authorization to continue B2G-7 readiness does not authorize external source acquisition, browser/network retrieval, Actions, runtime, Worker/Cron, host admission, account access, DB/schema/write, secrets, deployment, billing, paid resources or canonical data mutation.

## 2. Repository and control records recovered

- Read Library `ApexJobMasterGPT.md` v2.0 in full.
- Read Session 272, archive README, current state, roadmap, blockers, evidence index, session log, work register and acceptance gates.
- Verified canonical repository and branch through live PR #15 metadata. PR remains OPEN / DRAFT / UNMERGED; verified head at session start: `43cf80fec93750105789f8c53b81d9e428139592`.
- Re-fetched Session 272 candidate inventory, reconciliation report, 35-family crosswalk and `public/data/jobs/exams.json`.
- Re-fetched `docs/f1/syllabus_completeness.csv`, `docs/m2b/SYLLABUS_TOPICS_CHECK.md`, B5 starter report and relevant Session 95 / 100–120 / 132 / 136 / 196 evidence records.
- Inspected recursive Git tree at the verified PR head (4,395 paths; tree not truncated) and relevant `docs/m3/notices/` contents.

## 3. Candidate/family reconciliation results

Session 272 inventory was parsed independently in the tool runtime:

- 69 candidate rows; 69 unique stable IDs; 12 columns.
- Exact candidate-type counts: 46 `recruitment`, 3 `indicative_recruitment`, 1 `limited_departmental`, 1 `promotion_selection`, 3 `selection_framework`, 2 `recruitment_family_lead`, 3 `eligibility_test`, 1 `statutory_framework`, 1 `related_ad_lineage`, 1 `recruitment_lead`, 1 `draft_excluded` and 6 `unresolved_family_lead`.
- Among the 46 `candidate_type=recruitment` rows: 30 `verified` bounded claims and 16 `review_required`; none is an accepted full-cycle syllabus record by virtue of that label.
- Family-level register classification: 21 families have at least one verified recruitment candidate; 9 families have only review-required recruitment evidence; 3 families have only unresolved/unverified recruitment leads; 2 families are represented only by eligibility-test candidates.
- All 35 family slugs have a candidate/lead row, but this does not establish full family-cycle coverage or a frozen denominator.
- Exact source-locator repeats were checked. They frequently represent family portals, frameworks or a single combined notice covering multiple branch-specific advertisements; URL equality alone is not a deduplication rule.

The Session 272 crosswalk's “bounded verified cycle claim” label must not be interpreted as a recruitment-only count: the inventory also contains eligibility and promotion routes. Preserve route type as a first-class denominator dimension.

## 4. Material evidence defect identified

**B4C-006 WBCS 2025 points to a cancelled scheme PDF.**

The candidate row currently points to PSC's April 2025 two-paper scheme PDF and marks the bounded candidate verified. Session 132 records the subsequent primary-source sequence: PSC Notice 1 cancels that PDF; Gazette Notification 695 and PSC Notice 2 govern WBCS Examination 2025. Therefore:

- Preserve B4C-006 as historical evidence of a published-but-cancelled scheme.
- Do not treat the April 2025 PDF as the active WBCS 2025 scheme.
- Add a separate append-only candidate adjudication/supersession overlay in the next step.
- Use Gazette 695 plus PSC Notice 2 as the governing source chain for the active 2025 scheme.

No historical candidate CSV or canonical record was silently rewritten in this session.

A second source-field issue: B4C-016's source locator is the detailed Miscellaneous Services 13/2024 advertisement; the inspected two-page syllabus PDF is a separate source recorded in Session 95. Recruitment notice and syllabus/scheme locator must be separate fields in the next evidence ledger.

## 5. Existing syllabus evidence inventory

Created `docs/b2g/B2G-7.0_EXISTING_SYLLABUS_EVIDENCE_INVENTORY_2026-12-06.md`.

The inventory separates:

1. **Actual source bytes/extracted text retained:** WBCSC 27th SET 2025 official PDF + extracted text; WBSSC 2025 selection Rules Gazette PDF + extracted text. SET is an eligibility test, not direct recruitment; WBSSC Rules are a selection framework, not cycle-specific subject/topic syllabus.
2. **Historical first-party inspection records:** PSC Miscellaneous Services 13/2024 (full two-page scheme transcribed in Session 95), Forest Service 2018 (full four-page PSC-hosted scheme, Session 104), Fire Operator 15/2018 (PSC-hosted written syllabus, Session 108), and selected PSC/WBPRB/WBSSC/utility/court cycles documented in Sessions 100–120, 132, 136 and 196. Most raw PDFs are not retained in the repository; their historical report evidence is not equivalent to current source-byte custody.
3. **Provenance-qualified third-party issuer copies:** municipal FSO, municipal SAE, WBHRB and several other WBMSC/court notices. Keep review-required until official-host originals or an approved provenance disposition exists.
4. **Frameworks and deferred-syllabus notices:** Panchayat DLSC, co-operative rules, WBSSC Rules 2025, NKDA 09/2025, FSO 2018 lineage, Mazdoor 2020/2025 and Junior Assistant 2022. Do not invent syllabus topics where the issuer says “to be notified later” or no syllabus is present.
5. **Excluded academic/editorial material:** the B5 21-row academic curriculum starter, editorial `public/data/syllabus-intelligence-blueprint-v1.json`, syllabus-engine/learning corpus and earlier M2B corpus check. None is a verified recruitment-cycle syllabus absent exact mapping and approval.

## 6. Denominator and readiness disposition

- `exams.json`: 35 family rows; 35/35 family `source_url` null at Session 272 snapshot.
- `docs/f1/syllabus_completeness.csv`: 35 rows; zero topic corpus entries; all topic states MISSING.
- `exam_cycles[]` and `exam_cycle_authority[]`: empty under Session 150 contract.
- 59 legacy authority links remain compatibility-only.
- The 21 B5 academic curriculum leads have no verified recruitment-cycle mapping.

**B4/R4 remains PARTIAL. B5/R5 remains OPEN. B2G-7.0 ENTRY GATE NOT MET.** The cycle/stage/paper/subject/topic denominator is not frozen. No detailed B2G-7 submilestone plan is authored until candidate adjudication, source-to-cycle mapping and denominator/exclusion review are complete.

## 7. Exact next work

1. Publish a separate append-only B4C candidate adjudication overlay correcting B4C-006 WBCS 2025 supersession and distinguishing recruitment-ad URL from syllabus-scheme URL.
2. Reconcile all 69 candidates into route populations: direct recruitment, eligibility test, promotion, limited departmental, framework, indicative, draft, lineage and unresolved.
3. Adjudicate the 16 review-required recruitment candidates and 9 unverified leads without elevating third-party copies.
4. Map each accepted cycle to exact employer, post, grade/class/branch/district, recruiting/conducting authority, advertisement, scheme, corrigenda and result.
5. Inventory additional in-repository cycle-specific source records beyond Sessions 100–120, then freeze explicit inclusions/exclusions and denominators.
6. Derive stage/paper/component/subject/topic only from source-supported cycle documents; mark unpublished/inaccessible/superseded/unknown explicitly.
7. Author the detailed B2G-7 plan and acceptance gates only after this denominator is reviewable.
8. Seek separate owner approval before any external source acquisition.

## 8. Verification and safety

- Inventory CSV parsing and family/type/status calculations were performed in the connected tool runtime; no local repository checkout, app runtime or test suite was run.
- Recursive Git tree inspection completed without truncation.
- No source URL was fetched, no PDF downloaded, no source bytes re-hashed, no Actions/workflow dispatched, no runtime, DB/schema/write, canonical data mutation, secret access, deployment, billing or paid resource used.
- No junior task was assigned; no independent senior reviewer was available.
- No B2F G-11 work was resumed; separate M6 remains CLOSED / NOT ELIGIBLE.

## 9. End-of-session repository checkpoint

Initial verified PR head: `43cf80fec93750105789f8c53b81d9e428139592`. Documentation-only changes are to be published on the same development branch. Final commit and PR head must be fetched and recorded after publication; no merge or deployment is requested.


## 10. Publication verification addendum

The following GitHub repository writes succeeded on the development branch:

- Existing evidence inventory: `4990ddbd1832fbfa661655b5ef3cc2ac048d37bc`.
- Session 273 report initial publication: `259d34dbadfcf58eb83b877e2bb996f86666dced`.
- CURRENT_STATE: `2671db9798c29e804d83678c2e0480e2180ccb5c`.
- MASTER_ROADMAP: `eb8a4219b5407480fb31f2849213c0a54eaad36a`.
- BLOCKERS: `741b1b2998ad9387676dce6a85c7095e95ade7b3`.
- EVIDENCE_INDEX: `52523ccd52a4b42c6af69afec832a3b3dce204be`.
- SESSION_LOG: `8ff69a889689219433953c07296a054d4e90a854`.
- ACCEPTANCE_GATES: `c3ac0e07824c855a38d30ba43c10f94d22dfa6c0`.
- Project-control README: `0343d28af25697783345a379d3b74956eb5090bd2`.
- Session archive README index: `df0bcc57a1a4d747276a9cda174160f346c68e16`.
- WORK_REGISTER: `d70d2c119c9ea0c24ad1f9544c55b47eb0c46efa`.

After those writes, PR #15 was re-fetched: OPEN / DRAFT / UNMERGED; head branch `senior/b2g-1-data-foundation-2026-12-01`; verified pre-final-report head `d70d2c119c9ea0c24ad1f9544c55b47eb0c46efa`; base remains `senior/b2g-0-blueprint-reconciliation-2026-12-01`. The inventory, session report, control-centre updates, archive index and work-register entry were re-fetched from the branch and confirmed visible. This final report publication is documentation-only; its returned commit is the ending session commit and must be confirmed as the final PR head after the write.

No merge, deployment, Actions run, external retrieval, runtime, DB/schema/write, canonical data change, secrets, billing or paid resource occurred. No independent senior review was available. No B2F G-11 work was resumed; M5 remains NOT ACCEPTED and separate M6 CLOSED / NOT ELIGIBLE.


## 11. Candidate source adjudication overlay

Published `docs/b2g/B2G-7.0_CANDIDATE_SOURCE_ADJUDICATION_OVERLAY_2026-12-06.csv` with nine grouped, append-only adjudications. It:

- Marks the April 2025 WBCS two-paper PDF in B4C-006 as superseded/cancelled, retaining the cycle identity and pointing to Gazette Notification 695 + PSC Notice 2 as the governing chain.
- Separates B4C-016's detailed recruitment advertisement locator from the separately inspected official syllabus PDF.
- Records that B4C-044/045/046 are three branch-specific KMC SAE advertisements bundled in one PDF, not one duplicate cycle.
- Classifies shared WBSSC, P&RD, Co-operative, WBMSC and court portals as shared discovery locators, not unique cycle documents or grounds for merging distinct routes.

Overlay publication commit: `8b30271bc2a221daf22f95a0bba46084eb86ca44`. The 69-row base CSV and canonical data were not modified. This overlay resolves known source-locator/lineage ambiguities only; it does not complete all candidate adjudications or freeze the denominator.
