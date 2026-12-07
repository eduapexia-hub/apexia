# Senior Session 106 — Excise Constable and Warder cycle audit

**Date:** 2026-12-01  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting branch tip (last verified Session 105 commit):** `feba892e17ed2411d36687edf396ae82e118fa02`  
**Scope:** First-party WBPRB/WB Police verification of the Excise Constable and Warder/Female Warder exam records.

## Executive findings

Both current records have a substantially supported selection sequence, but their generic content omits important cycle-specific identity, marks and qualifying/final-merit semantics. The official sources establish:
- Excise Constable (including Lady Excise Constable), Subordinate Excise Service, Finance Department, 2019.
- Warders/Female Warders, Department of Correctional Administration, 2023.

No canonical data was changed.

## 1. Excise Constable 2019

Official first-party applicant information:
https://wbpolice.gov.in/writereaddata/wbp/Information%20to%20applicanats%20Online%20for%20Excise%20Constable-2019.pdf

Official WBPRB recruitment archive:
https://prb.wb.gov.in/recruitments/651f1b18125e52cc

Verified selection sequence:

1. **Preliminary Written Test** — 100 marks, 100 MCQs, one hour; qualifying only, excluded from final merit. Bengali/Nepali language test 50 marks; General Awareness & Reasoning 50 marks. Negative marking: one-quarter of the allotted mark for each wrong answer.
2. **Physical Measurement Test (PMT)** — qualifying.
3. **Physical Efficiency Test (PET)** — qualifying. Male candidates: 1,600 m run within 6 min 30 sec; female candidates: 400 m run within 2 min.
4. **Final Written Test** — 90 marks, 90 MCQs, 1 hour 30 minutes. General Awareness & General Knowledge 30; English 30; Elementary Mathematics (Madhyamik standard) 20; Reasoning 10. One-quarter negative marking for each wrong answer.
5. **Interview** — 10 marks. Final merit based on Final Written Test + Interview.

The current `excise-constable` row's broad sequence and subject groupings are directionally consistent. Improve its representation to distinguish the preliminary language/general-awareness test from the final written test, identify PMT/PET as qualifying and preserve the final-merit denominator. It is not a generic prelims with English/Math: English and Mathematics belong to the Final Written Test, not the Preliminary Written Test.

## 2. Warder / Female Warder 2023

Official WBPRB Information to Applicants:
https://prb.wb.gov.in/uploads/recruitment/169095868831738.pdf

Verified:
- Exact cycle title: **Recruitment to the posts of Warders/Female Warders in the Department of Correctional Administration, Government of West Bengal — 2023**.
- Written examination: 90 marks, 90 MCQ questions, one hour.
- Subject distribution: General Awareness and General Knowledge 25; English 25; Elementary Mathematics (Madhyamik standard) 20; Reasoning 10; Computer Literacy 10.
- Negative marking: one-quarter of the allotted mark for each wrong answer.
- PMT and PET are qualifying; Warder PET is a 1,600 m run in 6 min 30 sec; Female Warder PET is a 400 m run in 1 min 50 sec.
- Interview: 10 marks; includes general awareness, suitability for public service and computer operation/application knowledge.
- Merit list is prepared on Written Test + Interview marks.

The current `jail-warder` row's subject list and broad sequence match this 2023 cycle, but the official title, 90-mark structure, negative marking, qualifying PMT/PET and 10-mark interview should be cycle-scoped.

## 3. Disposition and next steps

1. Preserve exact cycle identifiers and official post titles in the exam evidence layer.
2. Record Excise Preliminary and Final Written schemes separately; do not merge their subject allocations.
3. Record PMT/PET as qualifying and final merit as final written + interview for both cycles.
4. Keep the 2023 Warder/Female Warder record distinct from any earlier recruitment cycle.
5. Do not mutate canonical rows or source_url fields without exact owner approval and cycle-aware contract/consumer review.

## Verification and safety

- Inspected the official WBPRB-hosted Excise Constable 2019 applicant information and the official WBPRB recruitment archive.
- Inspected the official WBPRB-hosted Warder/Female Warder 2023 information to applicants.
- No canonical JSON/CSV, source_url, relation, application code, database/Supabase, secrets, Actions, billing, deployment, PR metadata or merge changed.
- No Termux/runtime test was run.
- F03 remains HIGH / OPEN overall; B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 remains blocked; B2F G-11 remains separate and deferred/open.
