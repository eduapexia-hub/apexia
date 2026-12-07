# Senior Session 116 — WBHRB recruitment cycle audit
**Date:** 2026-12-01  
**Milestone:** M5 → B2 → B2G → B2G-1  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting SHA:** `b21b5c583ef2f7b20d90ed3bef19aee08347616b`  
**PR #15:** Open / draft / unmerged at start; no merge.

## 1. Staff Nurse Grade-II (GNM) — Advertisement R/Staff Nurses, Gr. II/GNM/7/2025 (07-08-2025)
Inspected issuer-authored 9-page advertisement copy and subsequent WBHRB notice copies:
- Initial advertised marking pattern: academic marks 75 + relevant healthcare experience 10 + interview 15; no written marks in the initial distribution.
- The advertisement expressly reserves the Board's option to conduct Written Examination/CBT at a later stage for shortlisting or preparation of the overall performance list, and says the marks distribution may change if such test is held.
- Subsequent WBHRB Memo 26 (06-01-2026) confirms CBT on 31-12-2025 and 01-01-2026, with multiple shifts.
- Memo 179 (30-01-2026) confirms candidate scorecards contain raw marks out of 100, pro-rated raw marks out of 85, normalized marks, and minimum marks of last shortlisted candidate for interview.
- Memo 278 (16-02-2026) confirms interview shortlist based on the CBT results.
- Bengali/Nepali spoken/written ability is assessed by dictation on interview day; failure disqualifies candidate from interview evaluation.
- Thus this is not simply a “written exam if applications high” generic stage. This specific cycle actually held a CBT and converted marks to an 85-point scale; interview remains 15 points as per scorecard/initial distribution adjustment. Exact final scorecard/notice source should be recovered from the official HRB archive; current copies are third-party hosted.

Sources:
- 2025 advertisement copy: https://examfinder.in/wp-content/uploads/2025/08/download-wbhrb-5018-staff-nurse-grade-ii-gnm-recruitment-2025-notification.pdf
- 2026 CBT answer-key notice copy: https://www.scribd.com/document/983516896/notice-695cc3e3ba413-1
- 2026 scorecard notice Memo 179: https://cdn.testbook.com/1769841346977-notice_697cc3e9844bb.pdf/1769841349.pdf
- 2026 scorecard access extension Memo 278: https://www.scribd.com/document/1005944080/notice-6992bf38772f5

## 2. Pharmacist Grade III — Advertisement R/Pharmacist Grade III/10/2023 (24-03-2023)
Inspected issuer-authored 8-page advertisement copy:
- Selection is direct recruitment, initially merit-based; no written marks in the base marking scheme.
- Academic marks 75: HS Science 60; B.Pharm 15 or D.Pharm 13 (with essential qualification rules); experience as A-category Pharmacist up to 10; interview 15.
- If a large number of applications are received, Board may hold a preliminary examination for shortlisting.
- Notice later says shortlisting may be based on academic scores, written test (if later decided), or both; marks distribution may change if a written test is held.
- This is cycle-specific and differs from the Staff Nurse 2025 cycle, where CBT was subsequently held.

Source copy: https://pharmastuff.org.in/wp-content/uploads/2023/03/WPHRB-Pharmacist-Grade-III-recruitment-Notification.pdf. It is an issuer-authored notice hosted by a third party; official HRB archive is the target for first-party retrieval.

## 3. Canonical implications
Current `hrb-services` combines Staff Nurse Grade II, Medical Officer, Pharmacist, Homoeopathic Medical Officer and Physiotherapist under one generic stage: Written Exam (if applications are high) → Interview / Document Verification, with generic subjects “relevant Medical, Nursing, or Pharmacy degrees/diplomas + GK”.
Evidence shows materially different cycle rules: Staff Nurse GNM 2025 began with academic/experience/interview marks but later held CBT (85-point normalized score) + interview shortlist; Pharmacist Grade III 2023 uses academic 75 + experience 10 + interview 15 with only a conditional preliminary exam for shortlisting. No universal GK paper is evidenced. Medical Officer, Homoeopathic MO and Physiotherapist still require separate cycle-specific source reviews. Keep all as separate cycle records or a non-scheme family index; do not merge scheme fields.

## 4. Actions / non-actions
- Added documentation-only findings and cycle-specific patch proposal.
- No canonical JSON/CSV, exports, code, database/schema, production, security/RLS, deployment, billing, Actions, secrets, PR merge or base-branch changes.
- No runtime tests or owner Termux validation.

## 5. Next work
Continue remaining HRB cycle families and retrieve original official archive documents; then finish remaining F03 zero-review rows, F07 authority roles, source/provenance and contract/consumer acceptance. No B2G-2 until B2G-1 accepted.

## Honest status
B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED. F03 HIGH / OPEN. F07 HIGH / OPEN. B2G-2 BLOCKED. B2F G-11 DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED. PR #15 open/unmerged.
