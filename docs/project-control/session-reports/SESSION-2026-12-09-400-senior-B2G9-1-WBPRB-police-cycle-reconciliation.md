# Senior Session 400 — B2G-9.1 WBPRB police cycle reconciliation (2026-12-09)

## Scope
Read-only first-party source recheck for F07 edges #6 (Excise Constable), #44 (Constable) and #45 (Sub-Inspector) involving the West Bengal Police Recruitment Board (WBPRB). No canonical relations or database changes.

## Primary sources reopened

### 1. Excise Constable 2019
- WBPRB recruitment archive:
  https://prb.wb.gov.in/recruitments/651f1b18125e52cc
- Official applicant information:
  https://prb.wb.gov.in/uploads/recruitment/1655501651-1640166090_5b0537b908dec7663ee2.pdf
- Official preliminary-test schedule / later process notices:
  https://prb.wb.gov.in/uploads/recruitment/1655501998--1640165704_d19fa205a5a35d5dd1b6.pdf
- The archive identifies the exact 2019 Subordinate Excise Service cycle under Finance Department; applicant information is issued by WBPRB; later notices document preliminary, PMT/PET, final written and interview stages.
- Web evidence: turn900432view6 (official applicant information), turn900432view7 (archive and process history).

### 2. Constable recruitment 2024 — WBP and KP are separate cycles
- WBP Constables 2024 recruitment archive:
  https://prb.wb.gov.in/recruitments/12bf94a84e003c37
- WBP Constables 2024 applicant information:
  https://prb.wb.gov.in/uploads/recruitment/170963013450177.pdf
- West Bengal Police Gazette, 2024 Constable Rules:
  https://wbpolice.gov.in/writereaddata/wbp/Poli2024040007.pdf
- KP Constables/Lady Constables 2024 archive:
  https://prb.wb.gov.in/recruitments/6e50c07d61e0194f
- KP Constables/Lady Constables 2024 applicant information:
  https://prb.wb.gov.in/uploads/recruitment/170903484048472.pdf
- WBP Gazette rules distinguish the Board from the appropriate WBP Directorate recruitment/appointing authority: Constable recruitment is made by the Directorate's appropriate authority on Board recommendations; the Board administers the written examination and later selection stages (turn486788view1, lines 422–478, 557–570).
- WBP applicant information and official recruitment page identify the 2024 WBP Constable drive (turn900432view0, lines 0–8; turn900432view1, lines 16–39).
- KP applicant information identifies a separate Constable/Lady Constable 2024 drive. It prescribes preliminary screening, PMT, PET, final written examination and interview; PMT/PET are qualifying, preliminary marks do not enter final merit, and the final merit is final written + interview (turn846491view0, lines 4–7 and 227–314).
- KP archive separately identifies the 2024 drive (turn900432view3, lines 16–30).

### 3. Sub-Inspector recruitment — WBP 2024 and KP 2023 are separate
- WBP SI (Unarmed & Armed Branch) 2024 archive and applicant information:
  https://prb.wb.gov.in/recruitments/9b380303ea68fda3
  https://prb.wb.gov.in/uploads/recruitment/170973964879105.pdf
- West Bengal Police Gazette 2024 Combined Recruitment Rules:
  https://wbpolice.gov.in/writereaddata/wbp/Poli2024040007.pdf
- KP SI/Sub-Inspectress (UB), SI (AB) and Sergeant 2023 archive and applicant information:
  https://prb.wb.gov.in/recruitments/1ccd26097f52ee30
  https://wbpolice.gov.in/writereaddata/wbp/Information_applicants_KP23.pdf
- WBPRB WBP SI 2024 rules expressly define WBPRB as recruiting agency and assign it the preliminary examination, PMT/PET, final combined competitive examination and personality test; the appointing authority is AIG/SP/Commandant (turn486788view1, lines 114–132, 350).
- WBP SI applicant information identifies the WBP 2024 Unarmed and Armed Branch posts (turn900432view2, lines 0–7).
- KP SI 2023 applicant information names the distinct Kolkata Police cycle, separate post set and separate stages; it names the DCP 1st Battalion KAP as appointing authority (turn307454view0, lines 4–10, 202–227, 320–322). A subsequent revised notice added SI (Armed Branch) to the KP 2023 post scope (turn349218search23).
- WBPRB archives identify WBP SI 2024 and KP SI 2023 as distinct recruitment drives (turn158490search0, turn349218search2).

## Row-level findings

- **#6 Excise Constable:** WBPRB's 2019 Excise Constable cycle is an exact candidate cycle under the Finance Department's Subordinate Excise Service. WBPRB is the selection/examination process actor; Finance Department is the stated departmental context. This does not bind other Excise Constable years.
- **#44 Constable:** the generic family contains at least WBP Constable 2024 and KP Constable/Lady Constable 2024. WBP Constable 2024 uses one written exam followed by qualifying PMT/PET and interview; KP Constable 2024 uses preliminary screening, qualifying PMT/PET, a separate final written examination and interview. They cannot share one undifferentiated exam scheme.
- **#45 Sub-Inspector:** the generic family contains at least WBP SI 2024 and KP SI 2023. WBP SI 2024 is governed by 2024 Combined Recruitment Rules and explicitly names WBPRB as recruiting agency. KP SI 2023 has a separate Kolkata Police post set, rules, exam sequence and appointing authority. No shared SI cycle is inferred.

## CSV update
Appended four Session 400 columns to `docs/b2g/B2G-9.1_EXAM_AUTHORITY_EDGE_RECONCILIATION_BASELINE_SESSION394_2026-12-09.csv`:
- `session400_exact_police_cycle_candidates`
- `session400_first_party_locators`
- `session400_verified_role_and_scope`
- `session400_remaining_gap`

Edges #6, #44 and #45 now carry cycle-candidate and role-scope evidence. The other 56 rows are marked not reverified in Session 400. Prior Session 394–399 values are retained.

## Binding and safety decisions
- No canonical cycle IDs, authority identities or public relations were changed. The 2024/2023 candidates remain evidence annotations only.
- No inference that WBPRB is the appointing employer for all police posts. The Board's recruitment/recommendation and examination roles are separated from Directorate/Police appointing authority.
- No tests, Actions, DB/schema, app, deployment, billing, merge or PR closure.

## Next action
Continue the remaining municipal and education recruitment families. Prioritise WBMSC exact post/employer/advertisement splits, then SET/SLST and Upper Primary TET vs recruitment boundaries. B2G-9.1 remains IN PROGRESS.
