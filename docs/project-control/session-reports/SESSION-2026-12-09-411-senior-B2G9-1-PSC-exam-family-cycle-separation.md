# Senior Session 411 — B2G-9.1 PSC exam-family cycle separation (2026-12-09)

## Scope
Continued owner-approved B2G-9.1 work on the existing branch. Reviewed four PSC-linked F07 edges: #1 Audit & Accounts, #3 Clerkship, #28 Judicial Service, #55 WBCS. Purpose: distinguish exam-family identity from exact recruitment-cycle and employing-service scope. Evidence annotations only.

## First-party PSC sources and findings

### F07 #1 — West Bengal Audit and Accounts Service
- PSC detailed Advertisement 17/2020: https://psc.wb.gov.in/Download?param1=Cur_20201209114222_ADVT172020schemesyllabus.pdf&param2=advertisement
  - Identifies the 2020 Audit and Accounts Service Recruitment Examination, West Bengal Audit and Accounts Service cadre, Finance Department, and PSC selection stages.
- PSC notice for 2019 examination, Advt 28/2019: https://psc.wb.gov.in/Download?param1=An_20200122174110_2735246.pdf&param2=advertisement
- PSC indicative 2024 notice, Advt 10/2024: https://psc.wb.gov.in/Download?param1=An_20241207150313_IndicativeAdvertisementNo.10_2024.pdf&param2=advertisement
- PSC announcement index separately identifies the 2023 examination as Advt 18/2023.
- Finding: 2019, 2020, 2023 and 2024 are distinct examination cycles. PSC is conducting/selection body; Finance Department/service is the cadre/employer context. Do not model PSC as employer or bind family to one cycle.

### F07 #3 — Clerkship
- PSC result notice for Clerkship Examination 2019, Advt 05/2019: https://psc.wb.gov.in/Download?param1=20210930183411_5-2019.pdf&param2=advertisement
- PSC 2022 announcement describes remaining results and separate Secretariat, Directorate and Regional cadres: https://psc.wb.gov.in/Download?param1=An_20220525165823_clerkship.pdf&param2=advertisement
- PSC 2023 Part-I announcement, Advt 13/2023: https://psc.wb.gov.in/Download?param1=An_20241026141833_Announcement.pdf&param2=advertisement
- PSC 2023 Part-II announcement, Advt 13/2023: https://www.psc.wb.gov.in/Download?param1=An_20251104115312_Clerkship_13_23.pdf&param2=advertisement
- Finding: Clerkship 2019 and 2023 are separate examination cycles. PSC is conducting/selection body; cadre/employer contexts are multiple and not one employer. Detailed cadre-wise requisitions remain to be mapped.

### F07 #28 — West Bengal Judicial Service
- PSC indicative Advertisement 19/2022: https://psc.wb.gov.in/Download?param1=An_20221230114718_Indicative.pdf&param2=advertisement
  - Names Civil Judge (Junior Division) in West Bengal Judicial Service.
- PSC detailed Advertisement 9/2024: https://psc.wb.gov.in/Download?param1=An_20250813164604_Advt_WBJS_2024.pdf&param2=advertisement
  - Issued in continuation of indicative notice 9/2024; PSC holds the 2024 examination through preliminary, final written and personality-test stages. The 54 vacancies are reported by the Judicial Department.
- Finding: 2022 and 2024 are separate cycles. PSC is conducting body; Judicial Department/West Bengal Judicial Service is the service/post context. Do not infer appointment authority beyond reviewed evidence.

### F07 #55 — WBCS
- PSC indicative Advertisement 01/2023: https://psc.wb.gov.in/Download?param1=An_20230222163540_INDICATIVEADVERTISEMENT_2023.pdf&param2=advertisement
  - States recruitment to WBCS Executive cadre and certain other services/posts.
- PSC detailed Advertisement 08/2024: https://psc.wb.gov.in/Download?param1=Ad_20251114122448_Advertisement_2024_Final.pdf&param2=advertisement
  - Separate WBCS (Executive) etc. Examination 2024.
- Finding: 2023 and 2024 are distinct cycles; the exam family is multi-service/post and does not imply one employer. PSC is conducting body; exact department/cadre assignment remains post-specific.

## Ledger changes and integrity
- Appended four Session 411 evidence columns to the F07 CSV.
- Annotated edges #1, #3, #28 and #55; remaining 55 rows explicitly marked not reverified in this session.
- Ledger remains 59 data rows, now 84 columns, with uniform row width.
- Existing cycle-binding statuses and IDs were preserved. No canonical RecruitmentEvent, employer, authority or relationship IDs were created.
- Latest ledger blob SHA: `68912f3b5f10d90ced6e9c7775121856f5437c4b`.

## Non-actions
No app/source code, canonical JSON, DB/schema, migrations, tests, Actions, builds, runtime checks, deployment, billing, merge or PR closure. No independent review.

## Next work
Continue remaining F07 edges, especially board/employer boundaries, municipal recruitment, police recruitment cycles, WBHRB identity conflict, Primary TET alternate host, power-sector contradictions, and SAE/MVI scope. Once F07 is complete, reconcile 380 authority-post and 145 exam-post relations, then notice-vacancy lineage and deterministic exit checks. Keep B2G-9.1 IN PROGRESS.
