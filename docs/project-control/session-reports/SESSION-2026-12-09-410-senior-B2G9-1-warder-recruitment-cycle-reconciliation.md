# Senior Session 410 — B2G-9.1 Warder recruitment cycle reconciliation (2026-12-09)

## Scope and checkpoint
Continued approved B2G-9.1 evidence work on `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`. Focus: F07 edge #27 (`jail-warder` → `prb-wb-gov-in`), distinguish the 2019 and 2023 Warder/Female Warder drives, and verify WBPRB's role against the Department of Correctional Administration/Directorate of Correctional Services. Evidence annotations only.

## First-party sources
1. WBPRB official recruitment page for “Recruitment to the posts of Warders/Female Warders in the Department of Correctional Administration, Government of West Bengal - 2023”:
   https://prb.wb.gov.in/recruitments/cc1e1084b87b1143
   - Identifies the 2023 recruitment as a WBPRB recruitment drive and links issuer-authored information for applicants.
2. WBPRB issuer-authored 2023 Information to Applicants:
   https://prb.wb.gov.in/uploads/recruitment/169095868831738.pdf
   - Lines 0–8 identify WBPRB and the 2023 Warder/Female Warder posts in the Department of Correctional Administration.
   - Lines 199–239 specify written examination, PMT/PET and interview; WBPRB prepares the merit list.
   - Lines 254–256 defer the appointing authority to Schedule-I of the West Bengal Services (Classification, Control & Appeal) Rules, 1971; exact appointing authority is not resolved by this notice.
3. WBPRB issuer-authored notice WBPRB/NOTICE-19/2020 [CONS.-19 & JW-19]:
   https://prb.wb.gov.in/uploads/recruitment/1655498863--1640249541_ff2c9a998b97e5d30b50.pdf
   - Lines 5–10 expressly identify a separate 2019 Warder/Female Warder recruitment under the Directorate of Correctional Services, Government of West Bengal, and WBPRB's 2020 final-phase interview schedule.

## Finding
- The 2019 and 2023 Warder/Female Warder recruitments are distinct cycles, not one continuing advertisement.
- WBPRB is the selection/conducting body for the evidenced 2023 drive and is administering the 2019 interview stage shown in the 2020 notice.
- The employing department/service context is Correctional Administration / Directorate of Correctional Services as named in the respective notices. WBPRB must not be represented as the employer.
- The 2023 notice leaves the appointing authority to the statutory Schedule-I; no unsupported appointing-authority edge is proposed.
- No canonical cycle IDs or relation values are changed; the composite exam-family edge remains unbound to a specific canonical cycle.

## Ledger and integrity
- Appended four Session 410 evidence columns to the F07 ledger.
- Annotated edge #27 only; other 58 rows are marked not reverified in Session 410.
- Ledger remains 59 data rows, now 80 columns; prior values and cycle-binding states preserved.
- Latest ledger blob SHA: `e2eacb050606cdd849aba746887d825b63588c6c`.

## Non-actions
No app/source code, canonical JSON, DB/schema, migrations, tests, Actions, builds, runtime checks, deployment, billing, merge or PR closure. No independent review.

## Next action
Continue F07 review for the remaining unresolved rows and distinguish exact cycles, recruiting body, employer and appointing authority. Keep all unsupported joins blocked. After F07, reconcile the 380 authority-post and 145 exam-post relations, then inspect notice-vacancy lineage and produce deterministic integrity assertions and a consolidated B2G-9.1 exit report.
