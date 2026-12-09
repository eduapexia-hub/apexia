# Senior Session 404 — B2G-9.1 PSC Clerkship cycle separation (2026-12-09)

## Recovered state and scope
Continued the owner's development instruction from Session 403. Re-read the latest 59-edge F07 crosswalk and Session 403 report, then focused the next evidence review on the Public Service Commission Clerkship family (F07 edge #3). This is a bounded source-reconciliation pass, not a canonical data mutation.

## Repository checkpoint
- Repository: `eduapexia-hub/apexia`
- Branch: `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`
- Starting HEAD: `f1e4fe1d553ee86da9c1e52d875e34097800fe43`
- PR #28 remains open/draft/unmerged; no merge or retargeting.
- Session 404 crosswalk commit: `1360bf8c4a10c69db40b8dfa32c531e949aec779`.

## First-party evidence and findings

### Clerkship is a multi-cycle family, not one annual event
1. The official Public Service Commission, West Bengal notification/announcement index lists an **Indicative Announcement regarding Clerkship Examination, 2024 (Advt. No. 12/2024)** uploaded 23-12-2024: `https://psc.wb.gov.in/notification_announcement.jsp`.
2. A separate official detailed advertisement identifies **Clerkship Examination, 2023 (Advertisement No. 13/2023)**. It states that PSC will hold the examination and recruitment will be made to LDA/LDC and similar posts in Secretariat, Directorates, District Offices and regional offices under the rule-making power of the Government of West Bengal: `https://psc.wb.gov.in/Download?param1=An_20231204154303_Clerkship.pdf&param2=advertisement`.
3. The official indicative advertisement for Clerkship Examination 2023 is also separately published as Advt. 13/2023: `https://psc.wb.gov.in/Download?param1=An_20231013153904_INDICATIVECLERKSHIP.pdf&param2=advertisement`.
4. The 2023 detailed advertisement confirms PSC's examination and selection role, while the eventual employing institutions are distributed across Secretariat, Directorates, District Offices and regional offices. It does not make PSC the employer, nor does it establish the detailed post list for the 2024 cycle.
5. Advt. 12/2024 and Advt. 13/2023 are distinct cycle identifiers. Do not conflate them because they share the Clerkship family label.

## F07 disposition
- Appended four Session 404 columns to the existing crosswalk; total 56 columns, 59 data rows.
- Annotated only edge #3 `clerkship::psc-wb-gov-in`.
- Other 58 rows explicitly marked `NOT_REVERIFIED_SESSION404`.
- Edge #3 remains `UNBOUND_TO_EXACT_CYCLE_OR_NOTICE` at the broad-family relationship level. The row now records separate cycle candidates and role scope; no cycle ID, notice ID, employer join, canonical relationship or authority identity was created.
- Edge #4 legacy PSC domain remains a duplicate/alias row, not a second authority.
- CSV integrity: 59 data rows, 56 columns, zero malformed row widths.

## Remaining gap
The first-party official index confirms the 2024 indicative announcement and Advt. 12/2024, but the 2024 detailed advertisement, full post list, rules, corrigenda and subsequent notices were not recovered from a first-party PDF in this session. The 2023 detailed advertisement is evidence for the 2023 cycle only and is not substituted for 2024.

## Files and controls
- Updated: `docs/b2g/B2G-9.1_EXAM_AUTHORITY_EDGE_RECONCILIATION_BASELINE_SESSION394_2026-12-09.csv`
- Added: this Session 404 report.
- Project-control CURRENT_STATE, MASTER_ROADMAP, SESSION_LOG, EVIDENCE_INDEX, WORK_REGISTER and archive README updated in the control-sync commits.
- PR #28 description updated with Session 404.
- No canonical JSON/IDs/relations, application code, DB/schema, migrations, auth/RLS/secrets, tests/Actions/build/runtime/browser/HTTP/device checks, deployment, billing or merge.
- No local Git working-tree status was available through the connector.

## Status and next work
B2G-9.1 remains IN PROGRESS. PR #28 remains OPEN/DRAFT/UNMERGED. Continue with other unreviewed PSC family rows (audit accounts, Fire Operator, Food SI, Forest Service, SAE, etc.) and the unresolved authority/employer boundaries; then move through the remaining F07 rows before the 380 authority-post and 145 exam-post reconciliations. Preserve the 59-row denominator and do not infer cycle joins from family names or index entries alone.

## Additional Session 404 review — Food Sub-Inspector family (F07 edge #9)

A further first-party PSC source review covered the Food SI row:
1. PSC's official result/recommendation record is headed "Competitive Examination for Recruitment to the post of Sub-Inspector in the Subordinate Food & Supplies Service, Grade-III, under Food & Supplies Department, Govt. of West Bengal, 2018 (Advertisement No. 26/2018)": `https://psc.wb.gov.in/Download?param1=20210305114504_MeritList_26-2018.pdf&param2=advertisement`.
2. PSC's official annual report 2020-21 records the examination date as 27-01-2019 for Advt. 26/2018: `https://psc.wb.gov.in/Download?param1=202412091642_AR20-21.pdf&param2=annual_report`.
3. This supports PSC involvement for that exact 2018 advertisement and identifies the Food & Supplies Department/service context. PSC published the result/recommendation; PSC is not the employer.
4. The original detailed advertisement and recruitment rules were not recovered in this pass. Result/recommendation evidence does not by itself prove every original stage or appointing authority. Keep the broad Food SI family unbound and do not extrapolate the 2018 cycle to other cycles.

The CSV now annotates edges #3 and #9. It remains 59 rows / 56 columns; two rows annotated and 57 explicitly not reverified this session; zero malformed widths. The latest CSV commit is `00d651fb2b889ccf0d56c3f1064a5fb8f1640e52`. The earlier commit `1360bf8c4a10c69db40b8dfa32c531e949aec779` introduced the four Session 404 columns.
