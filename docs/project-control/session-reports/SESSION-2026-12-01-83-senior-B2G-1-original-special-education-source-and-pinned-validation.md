# Senior Session 83 — original special-education source and pinned validation

**Date:** 2026-12-01  
**Role:** Senior / sole developer  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**PR:** #15 — OPEN / DRAFT / UNMERGED  
**Starting context:** Session 82 special-education source adjudication  
**Scope:** Recover the original WBSSC special-education recruitment notice, refine the source ledger/triage, and pin the enhanced offline validation overlay.

## 1. Protocol and recovered state

Read the `ApexjobmasterGPT.md` project protocol from the user's Library, Session 82 report, session archive index, current state, blockers, work register, B2G-1 acceptance plan/runbook and PR #15. Continued as the sole senior; no junior assignments.

B2G-1 remains IN PROGRESS / NOT ACCEPTED. B2G-2 remains blocked. B2F G-11 remains DEFERRED / OPEN / NOT SEALED; B2F/M5 remain unaccepted.

## 2. Original WBSSC special-education notice recovered

Retrieved the original first-party West Bengal Central School Service Commission notification:
- **Memo:** 1702/7002/CSSC/ESTT/2025
- **Date:** 09-09-2025
- **Title:** Teacher Eligibility Test, 2025 and 1st SLST, 2025 for Recruitment of Special Education Teachers in Government Aided/Sponsored Schools.
- **Scope:** Special Education Teacher for Upper Primary, Secondary and Higher Secondary levels; the advertisement describes the post as Classes V-X or V-XII.
- **Selection:** OMR-based TET, interview and lecture demonstration.
- **Official PDF:** https://old.westbengalssc.com/sscorg/wbssc/download/notice/Advertisement%20Notification%20for%20Special%20Education%20Teacher%20Sec%2008.08.25.pdf

Separately, the official WBBPE notice index records direct recruitment of Special Education Teachers in Primary Schools under the West Bengal Primary School Special Education Recruitment Rules, 2025, including a 15-09-2025 recruitment notification and later TET/selection notices: https://wbbpe.wb.gov.in/pages/notice.aspx

This resolves Session 82's missing-original-notice evidence. It does **not** establish that the existing generic `special-education-teacher-school` row is one canonical post identity: the WBBPE primary stream and WBCSSC Upper Primary/Secondary/Higher Secondary stream are separate recruiting processes. The row remains REVIEW_REQUIRED until the owner approves a split/canonical identity decision.

## 3. Source ledger and triage updates

Updated `B2G-1_POST_EXTERNAL_SOURCE_AUDIT_2026-12-01.csv` to use the original WBSSC PDF and exact memo/date for the special-education review row. Updated:
- `B2G-1_POST_REMAINDER_TRIAGE_2026-12-01.md` with the original memo, level scope and separate WBBPE primary stream.
- `B2G-1_SOURCE_LINEAGE_AUDIT_2026-12-01.md` with the original first-party source details.

Ledger counts remain:
- **12 VERIFIED**
- **8 REVIEW_REQUIRED**
- **1 CANDIDATE_ONLY**
- **6/27 internal-untraced posts with no external source record** (six co-operative roles).

Internal trace count remains 321/348 traced and 27/348 untraced. All 348 public `posts.json.source_url` fields remain null.

## 4. Owner-review proposals retained

The following are review artifacts only; none has been applied:
- 12-row exact `posts.json.source_url` proposal: `B2G-1_POST_SOURCE_URL_PATCH_PROPOSAL_2026-12-01.md/.csv`.
- Six PSC exam content/cycle proposal: `B2G-1_EXAM_CONTENT_PATCH_PROPOSAL_2026-12-01.md`.
- High-risk authority-role proposal: `B2G-1_AUTHORITY_ROLE_PATCH_PROPOSAL_2026-12-01.md`.

They require explicit owner approval and the relevant source_url/cycle/role contract decisions before canonical data changes.

## 5. Pinned Termux validation overlay

The enhanced validator and guarded static exporter are pinned to candidate commit:
`9e98809a854d0c9755f5518e7c3b01c9fa2c14ee`

The four-file overlay blob SHAs at the pin:
- `app/jobs/_gen/static-csv.mjs`: `fc368607b4a66c220451d201847507f924ae9fc3`
- `app/jobs/_tests/assert-b2g1-data-foundation.mjs`: `c1a259e3f4dcd5845702114f1d9ab4cd5c5b5db8`
- `docs/b2g/evidence/wbda-udma-source-2026-12-01.json`: `85b55e8896bbab718e9945231d12a61d1d9e1b0a`
- `docs/b2g/B2G-1_POST_EXTERNAL_SOURCE_AUDIT_2026-12-01.csv`: `4d404e3fe2210737d2ef4927def085132b221d91`

The pinned commit is used by `B2G-1_SESSION80_TERMUX_HANDOVER.md` (now titled Session 83). Owner-run syntax checks, static CSV `--check`, fixtures-only validator and full enhanced validator are still pending. Session 79's PASS (14 checks, 4 warnings, 0 failures) applies only to the previous validator version.

## 6. Safety and non-actions

No canonical `posts.json`, `exams.json`, `relations.json`, `authorities.json`, generated CSV, database/Supabase/production, schema, secrets, Actions, billing, paid resource, deployment or merge operation was performed. No source_url, post identity, exam cycle, authority edge or vacancy relationship was invented or applied. PR #15 remains draft/open/unmerged.

## 7. Next actions

1. Owner-run the pinned four-file Termux handover and return the full output plus all five exit codes.
2. Obtain exact first-party notices for the six co-operative posts; resolve eight REVIEW_REQUIRED identity/scope rows and the one WBPDCL CANDIDATE_ONLY lead.
3. Obtain owner approval for the exact 12-row post source_url proposal and source_url contract semantics.
4. Obtain owner approval for the six PSC exam content/cycle proposal and authority-role vocabulary/edge proposal.
5. Continue department/post_department reconciliation, vacancy attachment resolution, F16 notice-state semantics, F15 exporter verification, consumer compatibility, trust/evidence and rollback gates.

**Disposition:** B2G-1 remains IN PROGRESS / NOT ACCEPTED. B2G-2 must not start until all B2G-1 acceptance gates are satisfied and a formal acceptance decision is recorded.

Post-documentation verification: branch head advanced to `b3b666b22ccf3f5b4435d2ad30721bf1e43c0452`. The four overlay file blob SHAs were re-fetched at both pinned commit `9e98809a854d0c9755f5518e7c3b01c9fa2c14ee` and this latest branch head; all four were identical. The pinned overlay remains reproducible.
