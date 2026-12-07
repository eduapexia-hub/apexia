

## 10. Follow-on family crosswalk

After publishing the candidate register, fetched the current `public/data/jobs/exams.json` and generated `docs/b2g/B2G-7.0_FAMILY_TO_CYCLE_CANDIDATE_CROSSWALK_2026-12-06.csv`. It contains all 35 exact family slugs and links each to one or more B4C candidate IDs. Repository-level result: 35/35 families have at least one candidate/lead row in this historical set; 24 have at least one bounded verified cycle claim, 9 are review-required-only, and 2 have unresolved-family-lead-only dispositions. These categories are crosswalk classifications, not completeness or official cycle counts. A family can have a verified example while still containing other undiscovered or unverified cycles. Family-level `source_url` remains null for all 35 in the fetched snapshot.

The crosswalk is derived from repository records only; no new sources were fetched. It does not resolve the denominator blocker. Next: adjudicate per-family candidate sufficiency and lineage, identify additional cycles absent from Sessions 100–120, then inventory already-held syllabus evidence and derive stage/paper coverage.
# Senior Session 272 — B4/R4 cycle-candidate consolidation for B2G-7.0

**Date:** 2026-12-06  
**Disposition:** DOCUMENTARY INVENTORY CREATED — B2G-7.0 ENTRY GATE STILL NOT MET  
**Repository:** eduapexia-hub/apexia (private)  
**Branch:** senior/b2g-1-data-foundation-2026-12-01  
**Starting live PR head:** `3f99e32f755085fa9a4e82586f1ae98b9674c019`  
**PR:** #15 OPEN / DRAFT / UNMERGED  
**Prior handover:** Session 271

## 1. Task and authority

Continue Session 271's exact next action: consolidate B4/R4 cycle-specific evidence from Sessions 100–120 into a deduplicated candidate inventory. Owner approval authorizes this offline documentary reconciliation only. It does not authorize external source acquisition, browser/network retrieval, Actions, runtime, Worker/Cron, host admission, account access, DB/schema/write, secrets, deployment, billing, paid resources or canonical data mutation.

## 2. Repository evidence reviewed

- Complete Library `ApexJobMasterGPT.md` v2.0.
- Session 271 handover and B2G-7.0 readiness report.
- Project-control README, CURRENT_STATE, MASTER_ROADMAP, WORK_REGISTER, ACCEPTANCE_GATES, SESSION_LOG and session archive index.
- B4/R4 and B5/R5 work-register entries.
- `public/data/jobs/exams.json` (35 family records; 35/35 family-level source_url null).
- `docs/f1/syllabus_completeness.csv` (35 rows; topic count 0/MISSING in the current family-level register).
- Session 150 additive cycle contract: `exam_cycles[]` and `exam_cycle_authority[]` are empty; all 59 legacy authority edges remain compatibility-only/unverified.
- Full reports for Sessions 100–120, with Session 95 cited for Miscellaneous Services 13/2024.

## 3. Work completed

Created a 69-row candidate register with stable IDs B4C-001…B4C-069 and a companion synthesis report. The rows preserve exact family association, candidate type, employer/post scope, reported recruiting/conducting body, source locator, evidence grade, verification status, bounded scheme finding, unresolved gap and originating session(s).

Register structure validation performed in the tool runtime:
- 69 data rows;
- 69 unique candidate IDs;
- 12 columns on every row;
- evidence-grade and verification-status values checked against the allowed enums;
- RFC4180 quoting/CRLF serialization generated.
This is a structural generation check, not a local parser/test run and not source verification.

Disposition counts: 34 `verified` bounded claims, 26 `review_required`, 9 `unverified`. The 69 rows deliberately include frameworks, lineage, draft-only and unresolved leads; the count is **not** the cycle denominator. Third-party-hosted issuer-authored documents remain secondary leads/review-required. Draft WBMSC Advt. 14/2025 is excluded; Rules/orders are framework-only; eligibility and promotion routes remain separately typed.

## 4. Important reconciliation findings

- PSC cycle distinctions include Judicial Service 2023/2024, WBCS 2024/2025, Audit & Accounts open vs limited departmental, MVI Technical vs Non-Technical, and Fire Operator/Forest/JE/Food SI/Clerkship.
- WBP and Kolkata Police constable 2024 schemes differ; WBP SI 2024 and KP SI/Inspectress/Sergeant 2023 are separate.
- SLST IX-X, XI-XII and Upper Primary framework must not be collapsed; Primary TET and SET are eligibility tests, not appointments.
- ICDS direct recruitment and AWW/CW promotion selection are different route populations.
- Municipal FSO, Mazdoor, Paribesh Bandhu, Junior Assistant and SAE notices require separate advertisement/employer/post identities; the FSO 12/2018–21/2018 lineage is not automatically two independent cycles.
- WBMSC NKDA/Changrabandha notices and WBSEDCL/WBSETCL cycles require post/employer-specific decomposition.
- High Court, City Civil Court and Jhargram Judgeship recruitment are distinct; generic court-family records are not valid single-cycle schemes.
- Co-operative and Panchayat frameworks do not establish one common exam cycle or syllabus.
- HRB Staff Nurse and Pharmacist evidence is cycle-specific but third-party-hosted; other medical families remain unresolved.

## 5. Deliverables

1. `docs/b2g/B2G-7.0_CYCLE_CANDIDATE_INVENTORY_SESSIONS100-120_2026-12-06.csv`
2. `docs/b2g/B2G-7.0_CYCLE_CANDIDATE_RECONCILIATION_SESSIONS100-120_2026-12-06.md`
3. This Session 272 report.

## 6. Status and next action

B4/R4 remains PARTIAL. The inventory is a reconciliation aid, not a frozen denominator. B5/R5 remains OPEN. Do not begin syllabus content acquisition or claim coverage.

Next senior: crosswalk all 69 rows to the 35 exam-family records, resolve duplicates/lineage, identify zero-evidence families and separate cycle vs framework vs route populations; then inventory already-held cycle-specific syllabus evidence and construct the source-backed stage/paper denominator. Only after that should the detailed B2G-7 plan be authored. Separate owner approval is required before external source acquisition.

## 7. Governing state

- B2G-5: OWNER-ACCEPTED / SEALED WITH QUALIFICATIONS (offline-only).
- B2G-6: documentary strategy owner-approved with qualifications; not runtime-ready.
- B2G-7.0: IN PROGRESS / ENTRY GATE NOT MET.
- B2F G-11: DEFERRED / OPEN / NOT SEALED.
- M5: NOT ACCEPTED.
- Separate M6: CLOSED / NOT ELIGIBLE.
- PR #15: OPEN / DRAFT / UNMERGED.
- No source acquisition, runtime, Actions, DB, secrets, deployment, billing, paid resources or canonical data mutation.

## 8. Session closeout publication addendum

Publication SHAs and final live PR head are to be appended after GitHub confirms each write. No local working-tree status is claimed; this session used connected GitHub repository operations only.


## 9. Publication verification

The following GitHub commits were confirmed from successful repository writes on the session branch:
- Candidate CSV: `1b58f2b428b5a8a904fb9e84ad25a606d8752e08`
- Reconciliation report: `fdf7a2347fab6df498005d2d419f8ca2223b4300`
- Session report initial publication: `561e078278a22b5d12b403a8f1560e5209a41e10`
- Control-centre sync commits: `6890b23b3dc12902ec7d440f6ff4e7496a75cecb`, `f62b8701d3164110bfea1b14dc2bad84ada4fa74`, `cc173cf1090b736ac3a1cb2b679e8a54b3fe5d42`, `c74da5496bfaa1f3d0ec573ea1c1d9e16e30e275`, `380e0572f811f83bf253ccb5e4be643d93ce281e`, `58f0d04c0520ece07578df2f97643ca1000d682a`, `04cd123ba4a30e2fd7d7f19690fcdf5287d0bde8`, `2f93d361eeab22279bde9aa43b92c40ba6427c74`, `a6c5a55e4568c4a11b607dcceb1535608cb38558`.

The final fetched CSV blob is `a930e19297bed18e3f0f00793241df70b8e9ed17`. A second-pass CSV parser check returned 69 rows, 12 columns per row, 69 unique IDs, zero structural/enum errors (34 verified, 26 review_required, 9 unverified). This remains a format/structure check only; no local application tests or external evidence revalidation occurred.

PR #15 was re-fetched after the control-centre updates: OPEN / DRAFT / UNMERGED, branch `senior/b2g-1-data-foundation-2026-12-01`, head immediately before this report closeout `a6c5a55e4568c4a11b607dcceb1535608cb38558`. The following update is the final session publication commit; no merge, deployment or production action was taken.


## 11. Final publication addendum

Follow-on crosswalk commit: `4952a690b517d81bb0cb12502b2d562885221f5b` (35 family rows; blob `cf4933ac9e8ca7a934cb06a5e54b00704ac155ad`). Follow-on project-control commits: report crosswalk addendum `e630cf78fce2e4e53f08aff26c6402f3f514d083`, Evidence Index `84ef545c3cce860fe70fee194f662bb904ed0dc9`, README `ac3f33210c6bdb9cf038dfb72a96f44166d140eb`.

PR #15 was re-fetched after these writes and remained OPEN / DRAFT / UNMERGED on `senior/b2g-1-data-foundation-2026-12-01`; head immediately before this final report publication was `ac3f33210c6bdb9cf038dfb72a96f44166d140eb`. The next commit publishes this final addendum. No merge, deployment or production change occurred.
