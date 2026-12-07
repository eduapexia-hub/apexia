# Senior Session 105 — Primary TET eligibility semantics review

**Date:** 2026-12-01  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting branch tip (last verified Session 104 commit):** `73535d346f1a0ab73aec06f5e1e83cfdc9c8b18d`  
**Scope:** First-party WBBPE and WBSSC review of the Primary TET row and the composite Upper Primary TET / SLST row.

## Executive findings

- **Primary TET:** WBBPE's official TET-2022 guide expressly identifies it as a Classes I–V eligibility test. It has one 150-question/150-mark MCQ paper, 150 minutes, no negative marking. Passing TET does not itself confer a right to recruitment/employment. The current row's appended interview/viva and aptitude stages therefore conflate an eligibility test with subsequent teacher recruitment/selection.
- **Upper Primary TET:** The current row combines an eligibility test with SLST recruitment and incorrectly extends its post scope to secondary IX-X and higher-secondary XI-XII. Official WBSSC material identifies the 1st SLST (AT), 2016 Upper Primary recruitment stream separately, with TET weightage, academic marks and Personality Test in the merit score. The 2025 WBSSC process separately covers Upper Primary, IX-X and XI-XII routes under its rules. The row requires cycle-aware separation; do not treat TET as the SLST recruitment examination.

## 1. WBBPE Primary TET 2022 — official evidence

Official WBBPE Information and Guidelines for TET-2022:
https://wbbpe.wb.gov.in/file/InformationandGuidelineforTET-2022_K_26102022.pdf

The guide states:
- Title and scope: Teacher Eligibility Test-2022, Classes I-V (Primary), conducted by West Bengal Board of Primary Education.
- One MCQ test with 150 questions / 150 marks, 150 minutes, bilingual Bengali/English, no negative marking.
- Child Development and Pedagogy: 30; Language I: 30; Language II (English): 30; Mathematics: 30; Environmental Studies: 30.
- 60% qualifying threshold (55% for the specified categories in the guide).
- TET-2022 qualification does not confer a right to recruitment/employment; it is only one eligibility criterion for appointment.
- The guide states lifetime validity for the TET-2022 qualifying certificate.

WBBPE's official notice page records the TET-2022 notification and the information/guidelines, and its event page confirms that TET-2022 was conducted for Classes I-V:
- https://wbbpe.wb.gov.in/notice.html
- https://wbbpe.wb.gov.in/pages/event_details.html

**Disposition:** Model Primary TET as an eligibility examination/certification route, not as a recruitment process with interview/viva or aptitude-test stages. Appointment/recruitment is a separate process and should be represented separately if required. Do not use generic interview or aptitude stages as part of the TET itself.

## 2. Upper Primary row — TET and SLST are not interchangeable

The current `upper-primary-tet` row states “Written Exam -> Interview”, lists both TET and SLST subject-specific exams in the same subjects field, and includes Upper Primary (V-VIII), Secondary (IX-X) and Higher Secondary (XI-XII) posts.

Official WBSSC evidence:
- The official 1st SLST (AT), 2016 Upper Primary e-marksheet/waiting-panel document records TET weightage, academic marks and Personality Test marks separately. Its scoring weights show MP 10, HS 10, Bachelor degree 20, professional qualification 10, TET weightage 40 and Personality Test 10, total 100. This is evidence of a recruitment merit process using TET as one weighted input, not evidence that TET itself is an interview-based recruitment exam.
  https://old.westbengalssc.com/sscorg/wbssc/download/notice/WAITING_PANEL_SLST1_UPLEVEL_EMARKSHEET__26_September_2024.pdf
- WBSSC's current official recruitment page identifies 2nd SLST (AT), 2025 and explicitly states the 2025 selection process and scoring for Upper Primary, IX-X and XI-XII under separate rule-defined categories. It lists OMR written test, educational qualification/prior teaching experience, oral interview and lecture demonstration for the 2025 AT process. The page also states that the syllabus must be consulted for the specific subject/class level.
  https://www.westbengalssc.com/otr/recruitment/
- The Session 102 audit already records that Upper Primary route in the 2025 Rules is distinct from IX-X/XI-XII cycle scope. This session does not replace or expand that evidence.

**Disposition:** Separate eligibility-test identity from SLST recruitment cycle(s). Do not assign secondary/higher-secondary posts to an Upper Primary TET record. Keep the precise cycle and rule basis explicit. The exact complete historical Upper Primary TET syllabus/cycle source is not fully resolved in this session; do not invent a unified “Upper Primary TET + SLST” cycle.

## 3. Required model correction proposal

1. Retain a Primary TET eligibility-test entity for Classes I-V with exact TET-2022 scheme evidence; remove interview/viva and aptitude stages from the TET examination itself.
2. Separate Upper Primary eligibility test (if the project intends to model a distinct TET cycle) from 1st SLST (AT) 2016 and 2nd SLST (AT) 2025 recruitment processes.
3. Remove IX-X and XI-XII post coverage from an Upper Primary TET entity; map those posts only to the relevant SLST recruitment cycle.
4. Add assessment_type/route semantics or use distinct stable cycle records only after the versioned contract and consumer compatibility review.
5. No canonical data changes without explicit owner approval of the exact JSON/relationship diff.

## Verification and safety

- Read official WBBPE TET-2022 guide, WBBPE official notice/event pages, WBSSC official recruitment page, and WBSSC official 1st SLST (AT) 2016 Upper Primary merit evidence.
- No canonical JSON/CSV, source_url, relation, application code, DB/Supabase, secrets, Actions, billing, deployment, PR metadata or merge changed.
- No Termux/runtime test was run.
- F03 remains HIGH / OPEN overall; B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 remains blocked; B2F G-11 remains separate and deferred/open.
