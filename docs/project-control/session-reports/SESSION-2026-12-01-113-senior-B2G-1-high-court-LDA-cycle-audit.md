# Senior Session 113 — High Court / district judiciary LDA cycle audit
**Date:** 2026-12-01  
**Milestone:** M5 → B2 → B2G → B2G-1  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting SHA:** `a6e5626b06053c581c34c06a2cbea0ac6edf5d31`  
**PR #15:** Open / draft / unmerged at start; no merge.

## 1. Calcutta High Court LDA — Notification 6785-RG (01-08-2024)
Recovered the original first-party High Court notification from the official calcuttahighcourt.gov.in domain. It covers 291 Lower Division Assistant posts on Appellate Side and Original Side establishments, with 245 Appellate Side and 46 Original Side posts.

Official scheme:
- **Phase I Preliminary Screening Test:** OMR, 100 marks, 100 questions, 90 minutes; Arithmetic, General Knowledge and Computer Proficiency, General Intelligence, English; −1 per wrong answer; English only. Phase-I marks are not carried forward; 50% qualifying threshold; up to 10× vacancies shortlisted for Phase II.
- **Phase II Competitive Written Test:** 300 marks, 3 hours; Arithmetic 100, English essay and précis 100, General Knowledge 100. 40% required in each subject and 50% aggregate.
- **Phase III Viva-Voce:** 100 marks. Final merit uses Phase-II written + viva-voce; Phase-I is screening only.
- Official follow-up Notification 8310-R(R&M) confirms Phase-I date/time as 29-09-2024, 12:00–13:30, OMR/MCQ.
- Official provisional answer key (8941-R(R&M), 22-10-2024) confirms the Phase-I examination was held 29-09-2024.
- Official Notification 306-R(R&M), 15-01-2025 records final Phase-I answer key and results for 31,874 candidates. Official Notification 422-R(R&M), 18-01-2025 lists 2,947 candidates eligible for Phase-II.

Primary sources:
- Notification 6785-RG: https://www.calcuttahighcourt.gov.in/Notice-Files/recruiment-notice/11994
- Notification 8310-R(R&M): https://www.calcuttahighcourt.gov.in/Notice-Files/recruiment-notice/12338
- Provisional answer key: https://www.calcuttahighcourt.gov.in/Notice-Files/recruiment-notice/12578
- Phase-II eligibility list: https://www.calcuttahighcourt.gov.in/Notice-Files/recruiment-notice/13237

## 2. City Civil Court, Calcutta — Employment Notification 02-2025
Inspected a 16-page official City Civil Court recruitment notification (hosted on official Government S3/WaaS infrastructure) dated 27-01-2025, covering LDA/Lower Division Assistant (Group-C) and Summon Bailiff (Group-C). This is district judiciary recruitment, not the High Court 2024 LDA cycle.

- LDA: Phase I preliminary MCQ 100 marks, 90 minutes, English, General Knowledge & Current Affairs, Arithmetic; −0.5 per wrong answer.
- LDA Phase II: conventional descriptive English 50 (letter/paragraph/translation) and Bengali or Hindi 50 (letter/translation/report), one hour, Madhyamik standard.
- Qualifying candidates may be called for Personality Test 30 and Computer Proficiency Test 20 (OS Ubuntu); final panel based on Phase-II papers + personality + computer proficiency.
- Summon Bailiff: separate 100-mark, 100-question MCQ written test in Arithmetic, English and GK/Current Affairs, 90 minutes, −0.5 per wrong answer; qualifying candidates called for Personality Test 30; final panel based on written + personality.
- Vacancies in this notification: 12 existing LDA posts and 1 existing + 1 expected Summon Bailiff post.

Official source: https://cdnbbsr.s3waas.gov.in/s3ec056915849303a3fe93657587cb9c46/uploads/2025/01/2025012984.pdf

## 3. City Civil Court, Calcutta — Employment Notification 01-2024 (limited confirmation)
Official notice dated 21-09-2024 confirms separate recruitment examination dates for Stenographer (28-09-2024) and Group-D (29-09-2024) under the City Civil Court Judgeship. This notice confirms separate post-specific examination events, but not the detailed stages/marks/syllabus. Do not infer the scheme from High Court LDA or City Civil 2025 LDA.
Official source: https://www.calcuttahighcourt.gov.in/Notice-Files/district-recruiment-notice/12397

## 4. Canonical implications (proposal only)
Current inventory rows:
- `hc-ldc`: generic “LDC / Typist (High Court & District Courts)” with written + typing; English, Language, Arithmetic, GK, Computer Typing.
- `hc-clerical`: generic clerical and Group D family with a single written→typing/skill→interview template.
- `hc-groupd`: generic Group D/Process Server written + interview.
These generic rows conflate High Court Appellate/Original Side recruitment and separate District Judiciary/Judgeship recruitments. The 2024 High Court LDA scheme has screening + 300-mark written + viva; no typing test. The City Civil Court 2025 LDA has two written phases, then personality + computer proficiency; not a generic typing test. Summon Bailiff has its own written + personality structure. The City Civil 2024 Stenographer/Group-D notice confirms separate examinations but not their detailed scheme.

Candidate proposal: split or cycle-key these examples while retaining any umbrella family as a non-scheme index only, subject to contract/consumer review. No canonical edits applied.

## 5. Actions / non-actions
- Added official first-party High Court LDA 2024 evidence and official City Civil Court 2025 LDA/Summon Bailiff scheme evidence.
- No canonical JSON/CSV, generated exports, application code, database/schema, production, security/RLS, deployment, billing, Actions, secrets, PR merge or base-branch writes.
- No runtime tests or owner Termux validation.

## 6. Next work
Continue F03 against remaining unreviewed rows (notably WSSC Group C/D, HRB, power utility JE/OE and remaining High Court/district judiciary cycles). Continue F07 authority-role edges and source/provenance coverage, then acceptance gates. Do not treat source recovery for one High Court cycle as closure of all High Court/district judiciary records.

## Honest status
B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED. F03 HIGH / OPEN. B2G-2 BLOCKED. B2F G-11 DEFERRED / OPEN / NOT SEALED. M5 NOT ACCEPTED. PR #15 open/unmerged.
