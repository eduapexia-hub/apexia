# Senior Session 102 — SLST and SET cycle audit

**Date:** 2026-12-01  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting HEAD:** `24f15e7ee7ce4db6ca18cd8aae09c33543810ab8`  
**Scope:** First-party evidence review of `slst` and `set` records in the 35-row exam inventory.

## Executive findings

The current generic SLST row does not accurately represent the 2nd SLST (Assistant Teacher) 2025 process. The current generic SET row broadly captures two papers, but its entity type should be understood as an eligibility test for Assistant Professor, not a direct recruitment examination. Both findings are cycle-aware documentation only; no canonical record or source URL was changed.

## 1. SLST — 2nd SLST (Assistant Teacher) 2025

The official WBSSC recruitment page identifies the 2nd SLST (AT), 2025 as recruitment to Assistant Teacher posts in government-aided/sponsored secondary and higher-secondary schools, specifically classes IX-X and XI-XII. It lists a four-part selection process:
1. OMR-based written test;
2. evaluation of educational qualifications and prior teaching experience;
3. oral interview;
4. lecture demonstration.

The official FAQ states the written test is 60 compulsory MCQs, one mark each, 90 minutes, with no negative marking. For both IX-X and XI-XII, the published merit allocation is 60 written + 10 academic qualification + 10 prior teaching experience + 10 oral interview + 10 lecture demonstration (100 total). Official page: https://www.westbengalssc.com/otr/recruitment/ .

The Kolkata Gazette's West Bengal School Service Commission (Selection for Appointment to the Posts of Assistant Teachers for Upper Primary Level of Classes [except Work Education and Physical Education], Classes IX-X and Classes XI-XII) Rules, 2025, notification 764-SE/S/10M-03/2025 dated 29-05-2025 supersedes the 2019 Rules. Rules 2(k)-(l) and 11 define the interview list/merit process and OMR written test, credential verification, oral interview and merit-list stages. Schedule II (pages 11-12) confirms:
- IX-X and XI-XII: written 60, academic qualification 10, prior teaching experience 10, oral interview 10, lecture demonstration 10.
- Upper Primary is a distinct route under the same Rules, with TET weightage 40, written 25, oral interview 15, lecture demonstration 5, experience 5, academic score 10.

Official Gazette PDF: https://www.westbengalssc.com/otr/downloads/notice/RULES_2025_FOR_APPOINTMENT_29_May_2025.pdf .

**Disposition:** Existing `slst` stages `PT, Subject Paper, Interview` and subjects `PT: GK/current affairs/English/arithmetic; Mains: subject expertise/pedagogy` are not a reliable description of the 2nd SLST (AT) 2025 cycle. The official FAQ says the detailed subject syllabus/equivalence was to be published separately; do not infer a common subject paper or carry the older generic PT/Mains labels into the 2025 cycle. Preserve any 2016/2019 cycle separately; 2025 Rules supersede the 2019 Rules for the new selection framework. Do not change canonical row pending exact cycle-model and owner approval.

## 2. SET — 27th State Eligibility Test (Advt. 27/SET, 2025)

The official WBCSC advertisement identifies the 27th SET as an eligibility test for the post of Assistant Professor in West Bengal, conducted in 33 subjects. It expressly states that eligibility depends on aggregate performance in both papers and is limited to eligibility for Assistant Professor in West Bengal (subject to applicable recruitment rules). It is not itself an appointment/recruitment selection process.

The official scheme is two objective papers:
- Paper I: 50 compulsory questions, 100 marks, one hour; general teaching/research aptitude, reasoning, comprehension, divergent thinking and general awareness.
- Paper II: 100 compulsory questions, 200 marks, two hours; selected subject, covering the full subject syllabus.

Official WBCSC 27th SET Advertisement No. 27/SET PDF: https://www.wbcsconline.in/UploadDocument/Exam/Notice/100011/27th%20SET%20ADVT%2030072025.pdf .

**Disposition:** Current row's two-paper structure and broad Paper I/Paper II subject description are directionally consistent. Improve the entity semantics in the future contract to distinguish an eligibility test/certification from direct recruitment examinations; do not imply that SET itself appoints Assistant Professors. The exact current cycle is 27th SET / Advt. 27/SET (2025), not a timeless generic cycle.

## 3. Required data-model follow-up

1. Add cycle/advertisement identity to the SLST and SET records or split cycle records where the model requires.
2. SLST 2025 must carry separate post/class-level scopes and the exact 2025 selection/merit scheme; the upper-primary route under the Rules is not the same as the IX-X/XI-XII 2nd SLST (AT) 2025 advertisement.
3. Keep subject-specific syllabus unverified unless the corresponding official syllabus is retrieved; do not invent subjects.
4. Represent SET as an eligibility test for Assistant Professor, not a direct hiring examination.
5. No canonical JSON, relation, source_url, CSV, code or database changes without the approved cycle-aware contract and exact owner-approved diff.

## Verification and safety

- Official WBSSC recruitment FAQ and 2025 Rules Gazette were inspected.
- Official WBCSC 27th SET Advertisement No. 27/SET was inspected.
- No canonical data, app code, database, Supabase, secrets, Actions, billing, deployment, PR metadata or merge changed.
- No Termux command or runtime test was run.
- F03 remains HIGH / OPEN; B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 remains blocked. B2F G-11 remains separate and deferred/open.


## Repository-routing correction

During the final WORK_REGISTER update, the GitHub file-update call omitted its branch argument and briefly created the feature-branch copy of `WORK_REGISTER.csv` on the repository default branch `main`. This was detected immediately. The accidental file addition was fully reversed by deletion commit `61ed1cda078a942ee586802a542f4a5adc4b24df`; a subsequent read of `main` returned 404 for that path, confirming the file is absent again. The intended Session 102 WORK_REGISTER update was then committed explicitly to the B2G-1 feature branch at `8358d9b6df6e02ca046790848b59eeb8afeff0d0`. No lasting WORK_REGISTER content change remains on `main`; no merge, deployment, canonical data change or production operation occurred.
