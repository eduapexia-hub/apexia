# Senior Session 120 — court stenographer cycle audit
**Date:** 2026-12-01  
**Milestone:** M5 → B2 → B2G → B2G-1  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting SHA:** `65cc45375c569deec170c4a5f4b35163a228a83b` (branch compare: identical, 0 ahead / 0 behind)  
**PR #15:** Open; no merge or PR-state change.

## 1. Recovery
Read the Library operating prompt, archive index/latest report and current control files. Rechecked canonical `hc-steno`:
- Name: Stenographer (High Court & District Courts)
- Stages: Written Exam, Skill Test
- Subjects: English, GK, Shorthand Dictation, Computer Typing
- Authorities: `chc-formflix-org, calcuttahighcourt-gov-in`
- `source_url`: null
The row combines materially different employers and recruitment-cycle methods.

## 2. High Court at Calcutta — Appellate Side PA/Stenographer Grade-C, 2024
First-party Employment Notice No. 2026-RG, dated 22-02-2024:
https://www.calcuttahighcourt.gov.in/Notice-Files/recruiment-notice/10771
- 25 vacancies; Higher Secondary; shorthand 120 w.p.m., typewriting 30 w.p.m., basic computer application.
- Phase I: shorthand dictation at 120 w.p.m. for 5 minutes; handwritten transcription within 45 minutes.
- Phase II: further shorthand at 120 w.p.m.; direct computer transcription at 30 w.p.m.; 10 minutes immediately after dictation to verify outlines.
- The notice does not prescribe a general English/GK written paper or interview.
First-party notification No. 10774-R(R&M), dated 27-11-2024:
https://www.calcuttahighcourt.gov.in/Notice-Files/recruiment-notice/12813
confirms Phase-I Shorthand Test scheduled 01-12-2024 and full marks 600. It does not provide a sub-mark breakdown or Phase-II marks in this notice.

## 3. City Civil Court, Calcutta — English Stenographer Group-B, Employment Notification 01-2024
Issuer-authored notification dated 18-06-2024:
https://cdnbbsr.s3waas.gov.in/s3ec05882735cbdfd9f810814d17892ae5/uploads/2024/06/2024062176.pdf
- Two English Stenographer Group-B vacancies, distinct from Group-D posts in the same advertisement.
- Paper I General English: 100 marks, 100 MCQ, 90 minutes; qualifying paper, only candidates meeting authority-set qualifying marks progress.
- Paper II Dictation & Transcription: 400 marks; 6-minute dictation at 80 w.p.m., followed by handwritten transcription for 60 minutes.
- Paper III Typing: 100 marks; type from manuscript at at least 30 w.p.m. for 10 minutes.
- Candidates successful in Paper II and III are called for Personality Test and Computer Operation. Final panel is based on Paper II, Paper III, Personality Test and Computer Operation; the notice does not specify marks for the latter two.
This is a City Civil Court recruitment committee/employer cycle, not the High Court Appellate Side cycle.

## 4. Jhargram Judgeship — English Stenographer Grade-II and Grade-III, Notification 01/RC-24
Issuer-authored Employment Notification dated 22-11-2024:
https://cdnbbsr.s3waas.gov.in/s3ec05943aa0fcda4ee2901a7de9321663/uploads/2024/11/2024112224.pdf
- One Grade-II and two Grade-III vacancies.
- Grade-II: bachelor's degree, shorthand 100 w.p.m., typing 40 w.p.m.; Grade-III: Madhyamik, shorthand 80 w.p.m., typing 30 w.p.m.
- Paper I Dictation & Transcription: 200 marks; 5-minute dictation at grade-specific speed, handwritten transcription 45 minutes, with 10 minutes to verify outlines.
- Paper II Typing in Computer: 100 marks; Grade-II 40 w.p.m., Grade-III 30 w.p.m., 10 minutes plus 2 minutes practice.
- Personality Test: 30 marks. Final panel based on Paper I + Paper II + Personality Test.
Follow-up Employment Notification 03/RC-24, dated 11-09-2025:
https://cdnbbsr.s3waas.gov.in/s3ec05943aa0fcda4ee2901a7de9321663/uploads/2025/09/2025091221.pdf
confirms the examination date 02-11-2025 for both grades. The official Jhargram recruitment archive:
https://jhargram.dcourts.gov.in/notice-category/recruitments/
records later Paper-II typing schedules (Feb 2026), Personality Tests (June 2026) and final results (June 2026), corroborating that the cycle progressed through distinct stages.

## 5. F03 disposition (NOT APPLIED)
The current `hc-steno` generic Written Exam + Skill Test and English/GK/Shorthand/Computer Typing do not accurately describe all covered cycles:
- High Court Appellate Side 2024: two shorthand/stenography phases, no general written English/GK paper and no interview in the original notice.
- City Civil Court 2024: English MCQ qualifying paper + dictation/transcription + typing + Personality Test + Computer Operation.
- Jhargram 2024/25: dictation/transcription 200 + computer typing 100 + Personality Test 30; no generic English/GK paper evidenced.
Candidate disposition: split or model cycle-specific recruitment records by employer, grade, notification and phase; do not keep one shared scheme/subject array. Retain exact grade-specific shorthand/typing speeds. Do not apply canonical changes before owner approval and contract/consumer impact review.

## 6. F07 authority-role proposal (NOT APPLIED)
- High Court Appellate Side 2024: `calcuttahighcourt-gov-in` = employer/notice publisher and recruitment authority; application is paper submission to Registrar General, not evidence of a universal Formflix application route.
- City Civil Court 2024: `citycivilcourtcalcutta-dcourts-gov-in` = employer and recruitment committee; this authority exists in authorities.json but is absent from `hc-steno.authority_slugs`.
- Jhargram Judgeship 2024/25: District Judge-cum-Chairman, Staff Recruitment Committee is employer/recruiting authority; official site is `jhargram.dcourts.gov.in`. Current authority inventory has `jhargram-gov-in` (district administration) but no dedicated Jhargram District Court authority identity; do not mislabel the district-government entity as the court. Candidate new authority record requires separate evidence/approval.
- `chc-formflix-org` currently has roles `notices` only; do not infer it is the application portal for the paper-submission High Court cycle.
- The three cycles have distinct recruitment committees and notice/application routes. F07's blanket 59/59 `conducting` edge state cannot be assumed valid.

## 7. Actions / non-actions
- Added cycle-specific evidence and F03/F07 proposals only.
- No canonical JSON/CSV, authority edges, generated exports, code, DB/Supabase/schema, production, security/RLS, deployment, secrets, Actions, billing, paid resources, PR or base-branch changes.
- No runtime tests or owner Termux validation; no junior delegation.

## 8. Next actions
1. Continue F07 complete 59-edge role audit and propose employer/conducting/selection-committee/publisher/portal roles.
2. Complete remaining post provenance and WB-DA/notice/vacancy/department gaps.
3. Review MVI Technical 18/2024 and HRB Medical Officer/Homoeopathic MO/Physiotherapist cycle sources.
4. Reconcile data contract, consumers, rollback and exact-SHA Termux validation before any acceptance request.

## Honest status
B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED. F03 HIGH / OPEN. F07 HIGH / OPEN. B2G-2 BLOCKED. B2F G-11 DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED. PR #15 OPEN / DRAFT / UNMERGED. No canonical changes/runtime tests.
