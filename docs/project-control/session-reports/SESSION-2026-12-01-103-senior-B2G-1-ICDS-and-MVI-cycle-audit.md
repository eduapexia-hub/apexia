# Senior Session 103 — ICDS and MVI cycle audit

**Date:** 2026-12-01  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting HEAD:** `1dd930954f4eb5cc5e811ecaf16668fffa3df332`  
**Scope:** First-party source audit of the generic ICDS Supervisor and Motor Vehicles Inspector exam records.

## Executive findings

The generic `icds-supervisor` row conflates two materially different 2019 selection routes. The generic `mvi` row conflates Non-Technical and Technical post/cycle identities for which the available first-party scheme evidence is not interchangeable. Both require cycle-scoped records; no canonical mutation is authorized or applied.

## 1. ICDS Supervisor — two distinct 2019 routes

### A. Direct recruitment — Advertisement 8/2019

The PSC's official 2019 archive identifies a detailed advertisement, scheme and syllabus for recruitment to Supervisor (Female only), ICDS under the Women & Child Development and Social Welfare Department, Advertisement 8/2019. The official scheme identifies a direct competitive selection sequence:
- Preliminary examination: 100 marks, qualifying only; preliminary marks are excluded from final merit.
- Main examination: 400 marks.
- Viva Voce: 50 marks.
- Final merit is based on Main + Viva Voce.

The official PSC notice records that the examination was scheduled for 11-08-2019. Official sources:
- https://psc.wb.gov.in/2019.jsp
- https://psc.wb.gov.in/Download?param1=syl_20190905130058_2707006_2019.pdf&param2=advertisement

### B. Departmental promotion selection — Notification 1128-SW/O/3E-16/15 dated 15-02-2019

The official PSC syllabus index separately lists “Scheme and Syllabus for recruitment to the post of Supervisor (Female only) of I.C.D.S. 2019 on Promotion by Selection from AWWs/Case Workers”, uploaded 05-03-2020. The linked official scheme states:
- Part I written examination: 400 marks, descriptive.
- Four papers, each 100 marks and 90 minutes: English; one language (Bengali/Hindi/Urdu/Nepali/Santali); General Studies & Current Affairs; Arithmetic.
- Part II Viva Voce: 50 marks.
- Final merit based on written + viva marks.

The official PSC announcements separately identify the AWW/CW examination under Notification 1128-SW/O/3E-16/15, dated 15-02-2019, including a separate qualified-candidate list and viva-voce schedule. Official sources:
- https://psc.wb.gov.in/syllabus.jsp
- https://psc.wb.gov.in/Download?param1=20200305164230_ICDS-AWW-CW.pdf&param2=advertisement
- https://psc.wb.gov.in/notification_announcement.jsp

**Disposition:** Do not represent both routes as one generic Prelims → Mains → Interview cycle. The direct 8/2019 competitive route has a qualifying preliminary; the AWW/CW promotion route has a 400-mark descriptive written examination and viva, without that preliminary stage. Keep eligibility/population and source identity distinct. Current generic row's broad subjects partly resemble the AWW/CW papers, but the direct-route preliminary/mains subject structure and promotion route must not be merged.

## 2. Motor Vehicles Inspector — Technical vs Non-Technical

The official PSC syllabus index contains the written-test scheme for Motor Vehicles Inspector (Non-Technical), Advertisement 32/2019, uploaded 06-03-2020. This is a specific Non-Technical cycle and cannot substantiate the Technical examination.

The official PSC indicative Advertisement 18/2024 identifies direct recruitment to Motor Vehicle Inspector (Technical) in the Transport Department. The official PSC archive separately identifies the Non-Technical 17/2024 indicative notice. The current syllabus index inspected during this audit lists the Non-Technical 32/2019 scheme but does not list a Technical 18/2024 scheme. This is a bounded index observation, not proof that no Technical scheme exists.

Official sources:
- https://psc.wb.gov.in/syllabus.jsp
- https://psc.wb.gov.in/Download?param1=An_20241231185107_18_24_Indicative-MVI%28Tech%29.pdf&param2=advertisement
- https://psc.wb.gov.in/notification_announcement.jsp
- https://psc.wb.gov.in/Download?param1=An_20250116121053_WBPSC_Calender_2025_updated.pdf&param2=advertisement

**Disposition:** Do not infer Technical 18/2024 stages or syllabus from Non-Technical 32/2019 or 17/2024. Preserve cycle, post-type and scheme identity separately. Technical eligibility, detailed scheme, stages and syllabus remain unverified pending the actual primary notice/scheme.

## 3. Required follow-up

1. Add a cycle dimension or separate cycle records for ICDS direct 8/2019 and AWW/CW promotion selection (Notification 1128-SW/O/3E-16/15).
2. Separate MVI Non-Technical 32/2019 and 17/2024 from MVI Technical 18/2024; attach only matching cycle-specific sources.
3. Keep subject/stage values unverified where the exact cycle-specific primary source is not recovered.
4. Review consumer impact and compatibility before proposing canonical changes; obtain explicit owner approval for exact diffs.

## Verification and safety

- Inspected first-party PSC archive, syllabus index, ICDS scheme PDF, 2019 notice and current indicative MVI Technical advertisement.
- No canonical JSON/CSV, source_url, application code, database, Supabase, secrets, Actions, billing, deployment, PR metadata or merge changed.
- No Termux/runtime test was run.
- F03 remains HIGH / OPEN; B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 remains blocked. B2F G-11 remains separate and deferred/open.
