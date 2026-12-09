# Senior Session 412 — B2G-9.1 Motor Vehicles Inspector cycle separation (2026-12-09)

## Scope
Continued owner-approved B2G-9.1 evidence reconciliation. Reviewed F07 edge #38 (`mvi` → `psc-wb-gov-in`) to distinguish technical/non-technical MVI recruitments and delayed court-compliance recommendations from new cycles. Evidence-only update.

## First-party PSC evidence
1. Advt 21/2018 non-technical MVI recommendation in compliance with High Court order:
   https://psc.wb.gov.in/Download?param1=20240823203924_MVI.pdf&param2=advertisement
   - Explicitly identifies MVI (Non-Technical), Transport Department, Advt 21/2018; 2024 recommendation is in compliance with court order.
2. Further recommendation for Advt 21/2018:
   https://psc.wb.gov.in/Download?param1=20240718205853_No410.pdf&param2=advertisement
   - Again names the same 2018 advertisement; later recommendation is a lifecycle/court-compliance event, not a new recruitment cycle.
3. Advt 32/2019 MVI (Non-Technical) scheme/syllabus:
   https://psc.wb.gov.in/Download?param1=20200306164417_MVI-Syllabus.pdf&param2=advertisement
   - Names the MVI (Non-Technical) post under Transport Department and PSC-conducted selection stages.
4. Indicative Advt 17/2024:
   https://psc.wb.gov.in/Download?param1=An_20241227154903_Ind17-2024.pdf&param2=advertisement
   - Identifies direct recruitment to MVI (Non-Technical) under Transport Department.
5. Indicative Advt 18/2024:
   https://psc.wb.gov.in/Download?param1=An_20241231185107_18_24_Indicative-MVI%28Tech%29.pdf&param2=advertisement
   - Identifies direct recruitment to MVI (Technical) under Transport Department.

## Finding
- PSC evidence distinguishes at least four exact MVI recruitment notices: Non-Technical 21/2018, Non-Technical 32/2019, Non-Technical 17/2024, and Technical 18/2024.
- Technical and Non-Technical posts are not interchangeable and should not be collapsed to one cycle.
- The 2023/2024 recommendations for Advt 21/2018 are downstream lifecycle/recommendation actions under the 2018 notice, not new cycles.
- PSC is the conducting/selection commission; Transport Department is the named department. No claim is made that PSC is the employer or appointing authority.
- F07 family edge remains unbound to one exact cycle. No canonical RecruitmentEvent or relation IDs created.

## Ledger and integrity
- Appended four Session 412 evidence columns to F07 ledger.
- Annotated edge #38 only; other 58 rows marked not reverified this session.
- Ledger remains 59 rows / 88 columns; prior data and cycle-binding states preserved.
- Latest ledger blob SHA: `e009c746d8b771c61777bfe056a6952dd02e22bc`.

## Non-actions
No application code, canonical JSON, DB/schema, migrations, tests, Actions, builds, runtime checks, deployment, billing, merge or PR closure. No independent review.

## Next
Continue F07 remaining board/municipal/police/primary-TET/power-sector/SAE edges. Preserve exact cycle boundaries and unresolved employer/appointing authority. Then complete 380 authority-post and 145 exam-post relationship inventories, notice-vacancy lineage and deterministic exit checks.
