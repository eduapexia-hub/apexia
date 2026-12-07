# Senior Session 112 — WBMSC municipal SAE 2023 scheme audit
**Date:** 2026-12-01  
**Milestone:** M5 → B2 → B2G → B2G-1  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting SHA:** `c38e5b20cb46c6e625efc644d764bb3ac85e0b0e`  
**PR #15:** Open / draft / unmerged at start; no merge.

## Evidence recovered
Inspected a three-advertisement WBMSC issuer-authored PDF copy dated 18-03-2023, containing Advertisement Nos. 01, 02 and 05 of 2023 for KMC Sub-Assistant Engineer (Civil), (Electrical) and (Mechanical), respectively. The copy is hosted by a third-party mirror, but the notice pages identify WBMSC, include official address/site/email/phone, and show Secretary signature/stamp. First-party original URL remains unverified.

### Advertisement 01/2023 — SAE Civil, KMC
- 67 vacancies.
- Written OMR: 200 marks; 100 MCQs × 2; −1 per incorrect answer; English; 2 hours.
- Personality Test: 40 marks.
- Final merit: written + personality (240 total).
- Syllabus: AICTE-approved Diploma Level Examination course content in Civil Engineering.
- Candidate shortlist: 4× vacancies for original-document verification subject to qualifying marks (UR 45%, OBC-A/B 40%, SC/ST/PwD 35%); after verification, eligible 3× vacancies called for Personality Test.

### Advertisement 02/2023 — SAE Electrical, KMC
- 10 vacancies.
- Same 200-mark / 100-MCQ / 2-hour / −1 written structure and 40-mark Personality Test.
- Syllabus: AICTE-approved Diploma Level Examination course content in Electrical Engineering.

### Advertisement 05/2023 — SAE Mechanical, KMC
- 10 vacancies.
- Same 200-mark / 100-MCQ / 2-hour / −1 written structure and 40-mark Personality Test.
- Syllabus: AICTE-approved Diploma Level Examination course content in Mechanical Engineering.

Source copy: https://blogmedia.testbook.com/blog/wp-content/uploads/2023/04/wbmsc-recruitment-8de961a0.pdf. Relevant lines/pages in retrieved PDF include Civil scheme lines 37–55, Electrical 135–152 and Mechanical 225–242.

## Canonical comparison
Current `municipal-sae` row says generic Written Exam + Interview and subjects “Core Engineering Discipline, General Knowledge.” The 2023 issuer-authored notices specify Personality Test (not a generic interview label) and branch-specific diploma-level technical syllabus; no GK component is prescribed. The existing generic row is materially under-specified and includes unsupported GK for these cycles. Current `wbmsc-services` umbrella may retain an engineering family summary but must not replace branch/cycle-specific exam records.

## Proposal only / non-actions
- Propose distinct Civil/Electrical/Mechanical cycle records or equivalent cycle-aware representation; preserve common marks/stages but branch-specific syllabus and vacancies.
- Do not silently change canonical row, source_url, stages or subjects.
- Third-party hosting prevents canonical source_url assignment until first-party original is recovered.
- No canonical JSON/CSV, exports, code, database, schema, production, security/RLS, deployment, billing, Actions, secrets or PR merge.
- No runtime tests or owner Termux validation.

## Next work
Continue remaining WBMSC families (municipal-JA, municipal-FSO, Mazdoor/Paribesh Bandhu, other services), then complete all remaining F03 exam rows and F07 authority-edge review. Resolve first-party source URLs and schema/consumer implications before canonical patch. Final exact-SHA Termux validation remains pending.

## Honest status
B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED. F03 HIGH / OPEN. B2G-2 BLOCKED. B2F G-11 DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED. PR #15 open/unmerged.
