# Senior Session 100 — PSC exam-cycle evidence recheck

**Date:** 2026-12-01  
**Repository:** `eduapexia-hub/apexia`  
**Branch reviewed:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting GitHub HEAD:** `e2d1bf4fdcf3d0937880fe69d4c7d3e54a787611`  
**PR #15:** live metadata verified OPEN / DRAFT / UNMERGED; head SHA `e2d1bf4fdcf3d0937880fe69d4c7d3e54a787611`.  
**Scope:** Read-only source review of selected PSC-linked exam records, focused on cycle-specific syllabus and stage changes.

## Executive disposition

F03 remains HIGH / OPEN. This session closes no whole-exam or B2G-1 acceptance gate. It establishes additional primary-source evidence that the undated `exams.json` rows are not safe to treat as timeless exam definitions: several current rows combine or omit materially different advertisement cycles. No canonical data, relations, CSVs, application code, database or Supabase content was changed.

## Evidence findings

### 1. Clerkship — 2023 cycle

PSC Advertisement 13/2023 states recruitment to LDA/LDC and similar posts in Secretariat, Directorates, district and regional offices. It specifies Part-I objective, Part-II conventional written; computer-operation and typing ability are assessed only after qualification in both parts. The official scheme defines Part-I English/General Studies/Arithmetic and Part-II English plus one regional-language paper. The current row is directionally consistent but remains undated and carries duplicated/variant text. Record cycle `13/2023` before any normalization.

Official source: https://psc.wb.gov.in/Download?param1=An_20231204154303_Clerkship.pdf&param2=advertisement

### 2. Food SI — 2022 cycle / Advt. 04/2023

PSC's detailed advertisement identifies the Sub-Inspector, Subordinate Food & Supplies Service, Grade-III, 2022 cycle. It specifies one objective written paper of 100 marks (General Studies 50, Arithmetic 50), followed by Personality Test 20. The current row's core stages and subject categories are supported; its undated umbrella form should retain this cycle identity.

Official source: https://psc.wb.gov.in/Download?param1=An_20230822152428_Advt4-2023SIfood.pdf&param2=advertisement

### 3. Judicial Service — 2023 and 2024 are distinct syllabus cycles

The 2023 scheme uses IPC, CrPC and the Indian Evidence Act in the relevant law papers. The 2024 scheme explicitly substitutes Bharatiya Nyaya Sanhita (BNS), Bharatiya Nagarik Suraksha Sanhita (BNSS) and Bharatiya Sakshya Adhiniyam (BSA), effective for the 2024 examination. The existing generic row contains the older code names and cannot safely describe both cycles without a cycle key.

Official sources:
- 2023 scheme: https://psc.wb.gov.in/Download?param1=20250813164156_SS_WBJS_2023.pdf&param2=advertisement
- 2024 scheme: https://psc.wb.gov.in/Download?param1=20250813164846_SS_WBJS_2024.pdf&param2=advertisement
- 2024 detailed advertisement / scheme note: https://psc.wb.gov.in/Download?param1=An_20250813164604_Advt_WBJS_2024.pdf&param2=advertisement

### 4. WBCS — 2024 and 2025 scheme transition

The official 2024 scheme has a single 200-mark General Studies preliminary paper; the main examination has six compulsory papers plus two optional papers for Group A/B candidates. The revised scheme expressly applies from WBCS Examination 2025: two 200-mark preliminary papers, with GS Paper-II qualifying at 33%, and a materially changed main-paper structure. The current generic `wbcs` row combines group variants and old/new subject strings. It requires cycle-aware representation; do not overwrite the 2024 scheme with the 2025 scheme.

Official sources:
- 2024 scheme: https://psc.wb.gov.in/Download?param1=20251114121739_SCHEME_SYLLABUS-2024_Final.pdf&param2=advertisement
- 2025 scheme: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement

### 5. Audit & Accounts — recruitment vs limited departmental examination

The official 2022 scheme (Advt. 13/2022) is a general West Bengal Audit and Accounts Service Recruitment Examination, with preliminary and main examination plus Personality Test. PSC's 2024 open-recruitment indicative notice is Advt. 10/2024; it says detailed eligibility/scheme information would follow. Separately, the detailed notice titled Audit and Accounts Service Recruitment Examination, 2024 is **Advertisement 01/2025** for a **Limited Departmental Examination** restricted to eligible government employees with at least eight years' qualifying service. These are different entry routes. The existing generic `audit-accounts` row's detailed subjects align with the 2022 open recruitment scheme, not the limited departmental route; the detailed 2024 open-recruitment scheme was not established in this search.

Official sources:
- 2022 scheme: https://psc.wb.gov.in/Download?param1=20221203125847_Scheme.pdf&param2=advertisement
- 2024 open-recruitment indicative ad 10/2024: https://psc.wb.gov.in/Download?param1=An_20241207150313_IndicativeAdvertisementNo.10_2024.pdf&param2=advertisement
- 2024 limited departmental exam, Advt. 01/2025: https://psc.wb.gov.in/Download?param1=Ad_20250224110457_Advertisement_2024.pdf&param2=advertisement

### 6. Fire Operator — stage evidence stronger than subject evidence

PSC's 2019 announcement for Advt. 15/2018 states that written-examination qualifiers must undergo Physical Measurement first and may proceed to Endurance Test only if they meet the notified standard. PSC interview schedules for the same advertisement establish a subsequent interview stage. This supports the sequence Written → PMT → Endurance → Interview. The current row's subject claims (English, General Studies, Arithmetic) were not independently verified in this session and remain unverified.

Official sources:
- PMT/Endurance instruction: https://psc.wb.gov.in/Download?param1=An_20190916102600_2712489.pdf&param2=advertisement
- Interview schedule: https://psc.wb.gov.in/Download?param1=20201217143343_interviewschedule1stphase15-2018.pdf&param2=advertisement

### 7. MVI Technical — bounded official-source recheck

PSC Indicative Advertisement 18/2024 identifies direct recruitment to Motor Vehicle Inspector (Technical) in the Transport Department. The 2025 PSC calendar separately lists MVI Non-Technical Advt. 17/2024 and MVI Technical Advt. 18/2024, with different scheduled screening dates (09-11-2025 and 16-11-2025 respectively). The retrieved official syllabus index lists the older MVI Non-Technical Advt. 32/2019 scheme but did not surface a detailed Technical 18/2024 scheme. This is a bounded search result, not proof that no detailed notice exists. Do not infer Technical eligibility, subjects or stages.

Official sources:
- Technical indicative ad: https://psc.wb.gov.in/Download?param1=An_20241231185107_18_24_Indicative-MVI%28Tech%29.pdf&param2=advertisement
- Non-Technical indicative ad: https://psc.wb.gov.in/Download?param1=An_20241227154903_Ind17-2024.pdf&param2=advertisement
- 2025 calendar: https://psc.wb.gov.in/Download?param1=An_20250116121053_WBPSC_Calender_2025_updated.pdf&param2=advertisement
- PSC syllabus index: https://psc.wb.gov.in/syllabus.jsp

## Required disposition

1. Preserve each source and finding against its exact advertisement/cycle.
2. Do not patch generic exam rows, merge cycle subjects, or add source_url values until the cycle-aware contract and exact owner-approved diff exist.
3. Continue F03 review across all 35 exams; this session covers selected PSC-linked records only.
4. Keep the MVI Technical detailed scheme and Audit & Accounts 2024 open-recruitment detailed scheme explicitly unverified.
5. Keep Fire Operator subject coverage unverified despite the stage sequence evidence.
6. Keep F03 HIGH / OPEN and B2G-1 IN PROGRESS / NOT ACCEPTED / NOT SEALED.

## Verification and safety

- GitHub branch HEAD and PR #15 metadata were inspected read-only.
- No Termux command or runtime test was run; no test is claimed against this SHA.
- No canonical JSON/CSV, generated output, application code, database, Supabase, secrets, Actions, billing, deployment, PR metadata, merge or production action occurred.
- This is a documentation/evidence-only session. No owner action is required for the research recorded here.
