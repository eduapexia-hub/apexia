# Senior Session 94 — B2G-1 F16 and Miscellaneous Services source recovery

**Date:** 2026-12-01  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting HEAD:** `3c8fda6ca28c84cf83bba3a3a429ff1cf68694dd`  
**Role:** Sole senior project controller / developer

## Work performed

1. Re-read `ApexJobMasterGPT.md` from the Library and current project-control/acceptance records. Reaffirmed evidence-first, explicit-denominator, exact-SHA and no-unapproved-canonical-mutation rules.
2. Rechecked the live branch and canonical data inventories:
   - 35 exam rows; 35/35 `source_url=null`.
   - 59 `exam_authority` edges across the 35 exam rows; 59/59 still have role `conducting`.
   - 348 post rows; 348/348 `source_url=null`.
   - 321/348 posts historically traced and 27/348 untraced; the external-source ledger remains 12 VERIFIED, 8 REVIEW_REQUIRED, 1 CANDIDATE_ONLY, 6 without external source records.
   - Relations snapshot has 7 vacancies, 7 notices, 7 notice_vacancy joins, 0 vacancy_post joins, and 238 post_department rows withheld from public output.
3. Opened the official Purulia Memo 990 notice page. Identified and followed its separate “CORRIGENDUM ORDER” link. Recovered exact official attachment URL `https://cdn.s3waas.gov.in/s343ec517d68b6edd3015b3edc9a11367b/uploads/2026/11/17945590181881.pdf`. The PDF host timed out twice; no bytes were inspected. The secondary BAMS→BHMS correction claim remains unverified.
4. Opened PSC's official syllabus index. It lists the Miscellaneous Services Recruitment Examination 2024 (Advt. 13/2024) scheme/syllabus uploaded 25-04-2026 and exposes exact PDF URL `https://psc.wb.gov.in/Download?param1=20260425210212_SCHEME_SYLLABUS_13_2024.pdf&param2=advertisement`. The PDF itself timed out on link-follow; its syllabus contents remain uninspected.
5. Checked the visible PSC syllabus index for MVI Technical 18/2024. The inspected index does not list that cycle; this is only an index-coverage observation, not proof no detailed syllabus exists elsewhere.
6. Added Session 94 evidence note and updated project-control records, F16 disposition and F03 semantic review. No canonical rows, code, generated output, DB or production resources changed.

## Evidence and source outcomes

- **F16:** exact official corrigendum URL recovered; attachment bytes unavailable. Remains PARTIALLY RESOLVED / OPEN.
- **F03 Miscellaneous 13/2024:** official syllabus index and exact PDF URL recovered; PDF content unavailable. This narrows the evidence gap but does not close syllabus verification.
- **F03 MVI Technical 18/2024:** detailed ad/syllabus still not found; Technical and Non-Technical cycles must remain separate.
- **F07:** 59/59 roles still `conducting`; role/cycle contract and exact owner-approved edge diff still open.
- **F15/runtime:** no Termux runtime was executed in this session. Final candidate-SHA verification remains outstanding.
- Other outstanding gates remain: source_url coverage for 35 exams/348 posts, 13 WB-DA evidence_url values, six co-operative posts with no external source, eight identity/scope review rows and one candidate-only row, vacancy/post edges, two unreadable attachments, department endpoint reconciliation, contract/consumer compatibility, trust/evidence and rollback.

## Files added/updated

- Added `docs/b2g/B2G-1_F16_AND_MISC_SERVICES_SOURCE_RECOVERY_SESSION94_2026-12-01.md`.
- Added this Session 94 report.
- Updated `CURRENT_STATE.md`, `SESSION_LOG.md`, `BLOCKERS.md`, `EVIDENCE_INDEX.md`, `B2G-1_ACCEPTANCE_PLAN.md`, F16 disposition, exam semantic review, session-report archive README and B2G-1 work-register row.

## Safety / non-changes

No canonical JSON/CSV, relations, posts, notices, vacancies, authorities, application code, generated output, database, Supabase, production, secrets, GitHub Actions, billing, deployment, PR merge, or base-branch changes. No junior delegation. No paid resource use.

**B2G-1 status: IN PROGRESS / NOT ACCEPTED / NOT SEALED.**  
**B2G-2: BLOCKED.**  
**B2F G-11: DEFERRED / OPEN / NOT SEALED.**

## Next actions

1. Retrieve and inspect the official Purulia corrigendum PDF; only then disposition F16.
2. Retrieve and inspect the PSC Miscellaneous 13/2024 syllabus PDF.
3. Continue primary-source coverage across all 35 exams and 348 posts, resolving each explicit gap or recording a justified exception.
4. Close F07 with a reviewed cycle-aware contract and exact relation dispositions; no broad role rewrite.
5. Resolve vacancy/post and department relationships; keep departments withheld until reconciled.
6. Review data contract, public compatibility, trust/evidence projection and rollback.
7. Run owner-pinned Termux syntax, fixtures, six-download parity, exporter --check and full validator against the exact final candidate SHA; reconcile every warning before acceptance.
