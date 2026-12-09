# Senior Session 405 — B2G-9.1 Audit & Accounts recruitment and promotion-cycle separation (2026-12-09)

## Recovered state and scope
Continued the owner's instruction after Session 404. Verified the live branch and PR #28 before work. Re-read the master senior-agent operating prompt from Library, current project-control checkpoint, archive index, Session 404 report and the F07 crosswalk. Scope was a bounded first-party PSC evidence review of F07 edge #1 (`audit-accounts::psc-wb-gov-in`). This is append-only evidence reconciliation; no canonical identity, cycle or relation mutation.

## Repository checkpoint
- Repository: `eduapexia-hub/apexia`
- Branch: `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`
- Starting HEAD: `cc8b4154670ed2e38592505690d720780959ebfc`
- Session 405 crosswalk commit: `f4862a9eee9e20111293be292754dafe1ae04ecf`
- PR #28 remains OPEN / DRAFT / UNMERGED; no merge, retargeting or closure.
- The current F07 CSV blob before this session was `aeb5554d0652d47a7c9df51181d3ccaea58f8f14`.

## First-party evidence and findings

### 1. Open competitive recruitment — 2022 cycle
PSC's detailed Advertisement No. 13/2022 identifies the West Bengal Audit and Accounts Service Recruitment Examination, 2022. It states that PSC will hold the examination and recruitment will be made to posts in the West Bengal Audit and Accounts Service. The notice sets out preliminary, main and personality-test stages. Its service/cadre table names the Finance Department, Government of West Bengal; it does not make PSC the service employer. Official detailed advertisement:
https://psc.wb.gov.in/Download?param1=Cur_20221203122429_Advt13-2022.pdf&param2=advertisement

The matching official scheme and syllabus is separately published as Advertisement 13/2022:
https://psc.wb.gov.in/Download?param1=20221203125847_Scheme.pdf&param2=advertisement

### 2. Open competitive recruitment — 2023 cycle
PSC's 2025 annual calendar separately lists West Bengal Audit & Accounts Service Recruitment (Preliminary) Examination, 2023 under Advt. No. 18/2023, with the indicative-advertisement date recorded as 28-12-2023 and the preliminary examination scheduled for 29-06-2025. The same calendar lists the main examination for 17-22 August 2025. This is a separate annual open-recruitment cycle from 13/2022:
https://www.psc.wb.gov.in/Download?param1=An_20250116121053_WBPSC_Calender_2025_updated.pdf&param2=advertisement

The original detailed 18/2023 advertisement was not recovered during this pass; the annual calendar establishes the separate named cycle and scheduled stages, not its full eligibility or post detail.

### 3. Open competitive recruitment — 2024 cycle
PSC's Indicative Advertisement No. 10/2024, dated 07-12-2024, expressly announces the West Bengal Audit and Accounts Service Recruitment Examination, 2024 and states that the Commission will hold it for recruitment to posts in the service:
https://psc.wb.gov.in/Download?param1=An_20241207150313_IndicativeAdvertisementNo.10_2024.pdf&param2=advertisement

This is distinct from 2022 Advt. 13/2022 and 2023 Advt. 18/2023. The detailed 2024 advertisement, final post details and rules were not recovered in this session.

### 4. Limited departmental promotion examinations are not open recruitment
PSC's official departmental-examination index lists:
- Advt. 10/2022 — Limited Departmental Examination of eligible Government of West Bengal employees for promotion to posts in the West Bengal Audit and Accounts Service, 2022.
- Advt. 01/2025 — Limited Departmental Examination of eligible Government of West Bengal employees for promotion to posts in the West Bengal Audit and Accounts Service, 2024.

Index:
https://psc.wb.gov.in/departmental_exam.jsp

The detailed Advt. 01/2025 confirms it is for eligible serving Government employees with the required service and is a limited departmental examination held by PSC:
https://www.psc.wb.gov.in/Download?param1=Ad_20250224110457_Advertisement_2024.pdf&param2=advertisement

Therefore, the year in the examination title (2024) and the advertisement number/year (01/2025) must both be preserved. This promotion route is not the same population as open competitive recruitment under Advt. 10/2024.

### 5. Other officer examinations
PSC notices also list half-yearly departmental/professional examinations for serving Audit and Accounts Service officers. Those in-service professional examinations are distinct again from open recruitment and limited departmental promotion selection. They should not be silently folded into the public-facing open-recruitment family.

## F07 disposition and integrity
- Appended four Session 405 columns to the existing 59-edge F07 crosswalk.
- Annotated only relation/edge #1: `audit-accounts::psc-wb-gov-in`.
- The other 58 rows are explicitly marked `NOT_REVERIFIED_SESSION405`.
- The crosswalk remains 59 data rows and now has 60 columns. Structural verification during the update confirmed every row was emitted with the expanded header width.
- The exact-cycle-unbound count remains 37.
- Edge #1 remains `UNBOUND_TO_EXACT_CYCLE_OR_NOTICE`. The evidence demonstrates that the single family label spans several distinct recruitment and in-service examination processes; it does not justify selecting one canonical cycle or creating new cycle IDs.
- Existing Session 397 evidence for the 2021 open-recruitment cycle is retained as prior evidence, not rewritten or superseded.

## Decisions and remaining gaps
1. Keep the 2022 (13/2022), 2023 (18/2023), and 2024 (10/2024) open competitive recruitment cycles distinct.
2. Keep LDE 2022 (10/2022) and LDE for the 2024 service-year (01/2025) separate from open recruitment and from one another.
3. Keep half-yearly professional examinations for serving officers as a separate population.
4. Treat PSC as the evidenced examination/selection administrator. Finance Department is the named service department in the detailed 2022 advertisement; do not infer PSC is the employer or appointing authority.
5. Do not create cycle IDs, notice IDs or canonical graph joins from this family-level review.
6. Next evidence recovery: original detailed 18/2023 advertisement; detailed 10/2024 open-recruitment notice and rules; first-party detailed records for LDE 10/2022; applicable service/cadre recruitment and appointment rules; post-specific employer/appointing authority evidence.

## Files and non-actions
- Updated `docs/b2g/B2G-9.1_EXAM_AUTHORITY_EDGE_RECONCILIATION_BASELINE_SESSION394_2026-12-09.csv` with four append-only Session 405 columns and one evidence annotation.
- Added this session report.
- Project-control CURRENT_STATE, MASTER_ROADMAP, SESSION_LOG, EVIDENCE_INDEX, WORK_REGISTER and archive README are to be synchronized with this report and commit.
- No canonical JSON, authority/exam/post/cycle/notice IDs, public relationships, application code, database/schema, migrations, auth/RLS/secrets, live writes, tests, builds, GitHub Actions, runtime/browser/HTTP/device checks, deployment, billing, merge or PR closure were performed.
- No claim is made that any Actions or application tests passed.

## Status and next action
B2G-9.1 remains IN PROGRESS. PR #28 remains OPEN / DRAFT / UNMERGED. B2G-9.0 remains owner-accepted SEALED WITH QUALIFICATIONS under D-B2G-031; B2G-8 overall remains NOT SEALED; B2-F G-11 remains DEFERRED; M5 remains NOT ACCEPTED and M6 remains ineligible.

Next: continue with the remaining unreviewed F07 rows using exact first-party notices and rules, prioritising Forest Service and SAE only where their exact PSC records can be recovered. Preserve the 59-edge denominator, keep the 37 exact-cycle-unbound baseline unless a legitimate canonical binding is independently proven and approved, then proceed to the 380 authority-post and 145 exam-post relationship reviews.
