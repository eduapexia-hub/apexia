# B2G-1 F03 — six PSC-linked exam records: bounded disposition (Session 136)

**Date:** 2026-12-01
**Scope:** sae-psc, mvi, icds-supervisor, kps, misc-services, forest-service.
**Decision rule:** one final evidence-based disposition per record; no repeated broad searches. No canonical JSON/CSV or generated output changed.

## Final disposition matrix

| Existing slug | Disposition | Supported facts | Do not carry forward |
|---|---|---|---|
| sae-psc | Identity correction proposal — high confidence | Actually Junior Engineers (Civil/Mechanical/Electrical), Advt. 09/2022. Official PSC scheme: 200-mark, 2-hour objective engineering paper (100×2), branch-specific; interview 100; final merit combines both. | Generic GK/English; “Sub-Assistant Engineer” as the cycle identity; do not merge other JE/AE advertisements. |
| mvi | Split required — high confidence for separation; technical details unknown | MVI Technical 18/2024 and Non-Technical 17/2024 are separate. First-party 18/2024 indicative ad confirms direct recruitment in Transport Department. Calendar 16-11-2025 slot is tentative only. | Do not combine cycles or reuse MVI Non-Technical 32/2019 scheme for Technical 18/2024. Keep unsupported fields null. |
| icds-supervisor | Cycle-specific correction proposal — high confidence | Advt. 08/2019 is ICDS Supervisor (Female only). Preliminary 100 MCQ/100 marks; conventional written 400; viva 50; final merit written + viva. | Do not conflate direct recruitment with AWW/CW promotion route. Official detailed ad says syllabus announcement would follow; current subject strings are not verified. |
| kps | Authority/identity correction proposal — high confidence | KPS 2016 originated under WBSSC Advt. 04/WBSSC/2016. Written 150: Part I 120 MCQ with negative marking; Part II 30-mark English précis; interview 15. WBAT judgment records PSC took charge after WBSSC repeal. | Do not call it a PSC-origin advertisement or use generic Agriculture Science syllabus. Model WBSSC origin and PSC continuation/succession accurately. |
| misc-services | Separate cycle required — high confidence | Advt. 13/2024 is a defined cycle with 19 named post categories plus subsequently notified posts. Official scheme: prelim 200 (100 MCQ; GS 150 + Arithmetic 50; 90m); final written 450 in three conventional papers; PT 100. | Do not use this as a universal scheme/post list for all historical Miscellaneous Services cycles. |
| forest-service | Service-track split required — high confidence | WBFS and WBSFS 2018 share prelim 200 MCQ/2.5h; Main has three compulsory 100-mark papers; WBFS takes two optional subjects, WBSFS one; each optional subject has two 100-mark papers; PT 200 WBFS / 100 WBSFS. | Do not collapse both service tracks into one identical scheme or infer post labels from service titles. |

## Source register

1. Junior Engineers 09/2022 official PSC scheme: https://psc.wb.gov.in/Download?param1=20221205164746_09_2022SYBwithAdden.pdf&param2=advertisement ; PSC syllabus index: https://psc.wb.gov.in/syllabus.jsp
2. MVI Technical 18/2024 official indicative ad: https://psc.wb.gov.in/Download?param1=An_20241231185107_18_24_Indicative-MVI%28Tech%29.pdf&param2=advertisement ; official 2025 calendar (tentative): https://psc.wb.gov.in/Download?param1=An_20250116121053_WBPSC_Calender_2025_updated.pdf&param2=advertisement ; Non-Technical 17/2024 indicative: https://psc.wb.gov.in/Download?param1=An_20241227154903_Ind17-2024.pdf&param2=advertisement
3. ICDS Supervisor 08/2019 official detailed advertisement: https://psc.wb.gov.in/Download?param1=Ad_20190904171139_8-2019.pdf&param2=advertisement
4. KPS 2016 WB Administrative Tribunal judgment, O.A. 536/2018: https://wbat.wb.gov.in/judgement/OA-536%20%20of%202018_070918%20JUDGMENT.pdf ; original advertisement copy (secondary mirror): https://www.jobslab.in/wp-content/uploads/2016/02/wbssc-KPS16_detailed_adv.pdf
5. Miscellaneous Services 13/2024 official detailed ad: https://psc.wb.gov.in/Download?param1=Ad_20260425125928_Detailed_Advt_13_2024.pdf&param2=advertisement ; official scheme: https://psc.wb.gov.in/Download?param1=20260425210212_SCHEME_SYLLABUS_13_2024.pdf&param2=advertisement
6. WBFS/WBSFS 2018 PSC-hosted scheme: https://pscwbapplication.in/pdf18/SCHEME-SYLLABUS-WBFS-WBSFS.pdf

## One bounded owner manual check — MVI Technical 18/2024 only

This is the only materially unresolved source item in these six. Please check the four official PSC indexes below for a detailed advertisement, corrigendum, actual test notice/answer key, scheme/syllabus or result explicitly naming MVI (Technical), Advt. 18/2024:
- Advertisement archive: https://psc.wb.gov.in/advertisement.jsp
- Notification/announcement archive: https://psc.wb.gov.in/notification_announcement.jsp
- Syllabus index: https://psc.wb.gov.in/syllabus.jsp
- Results index: https://psc.wb.gov.in/results.jsp

If found, send the exact notice title/date and link or paste the relevant text. If none appears, simply report: “no 18/2024 Technical item found in those four indexes.” No unrelated notices need inspection.

**Default if none is found:** keep Technical 18/2024 as a separate, evidence-limited cycle with unsupported scheme fields null. This does not block B2G-1 indefinitely and does not justify borrowing another cycle’s scheme.

## Closure / anti-loop rule

This six-record research pass is bounded. Five records have defensible cycle/identity dispositions; MVI Technical has a safe null-preserving disposition and one optional owner check. Do not reopen these six for broad repeated searches. Reopen only if new first-party evidence or a specific contradiction is supplied. Canonical edits remain proposals requiring an exact before/after diff and owner approval. F03 overall remains open for remaining exam and source-coverage work; this subtask is not a B2G-1 seal.