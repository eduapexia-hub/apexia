# Senior Session 415 — B2G-9.1 WBPRB Excise and police service cycle separation (2026-12-09)

## Scope
Reverify F07 edges #6 (Excise Constable), #44 (Constable), and #45 (Sub-Inspector) against the West Bengal Police Recruitment Board's own mandate and exact recruitment-drive index. Distinguish WBPRB from the employing service/department and separate West Bengal Police from Kolkata Police cycles.

## First-party evidence
1. WBPRB About page: https://prb.wb.gov.in/about-us
   - The Board states it initially received responsibility for Constable and SI/Lady SI recruitment in West Bengal Police, and later received responsibility for Constable/Lady Constable, SI/Sub-Inspectress and Sergeant recruitment in Kolkata Police, plus recruitment for other uniformed services including Department of Excise.
   - Web evidence: turn795798view0, lines 19–22.
2. Current WBPRB recruitment index: https://prb.wb.gov.in/recruitments
   - Lists distinct drives for WBP Constables 2024, WBP SI (Unarmed & Armed Branch) 2024, Kolkata Police Constables/Lady Constables 2024, and Kolkata Police SI/Sub-Inspectress (UB), SI (AB) and Sergeant 2023.
   - Web evidence: turn795798view1, lines 16–45.
3. WBPRB WBP Constable 2024 drive: https://prb.wb.gov.in/recruitments/12bf94a84e003c37
   - The official detail page is headed "Recruitment to the post of Constables in West Bengal Police - 2024" and lists its own notices/results.
   - Web evidence: turn795798view3, lines 16–20, 28–51.
4. WBPRB Excise Constable 2019 drive: https://prb.wb.gov.in/recruitments/651f1b18125e52cc
   - The official detail page labels the post as Excise Constable (including Lady Excise Constable) in the Subordinate Excise Service under Finance Department, Government of West Bengal, 2019; its timeline runs from the 2019 application notice through 2022 revised final merit-list actions.
   - Web evidence: turn795798view5, lines 16–20 and 21–59.
5. Issuer-authored Excise Constable 2019 notice: https://prb.wb.gov.in/uploads/recruitment/1655501651-1640166115_5bf563506a7b83ec266d.pdf
   - The notice explicitly identifies the Subordinate Excise Service under Finance Department and says the selection process is by WBPRB.
   - Web evidence: turn795798view6, lines 5–13 and 36–43.

## Findings
- F07 #6 (`excise-constable` → `prb-wb-gov-in`): exact 2019 Excise Constable (including Lady Excise Constable) recruitment drive is verified. WBPRB is the selection/recruitment board; the advertised service is Subordinate Excise Service under the Finance Department. Do not model WBPRB as the appointing employer.
- F07 #44 (`prb-constable` → `prb-wb-gov-in`): the Board's mandate is verified, but the umbrella family spans at least two distinct streams: WBP Constables 2024 and Kolkata Police Constables/Lady Constables 2024. Keep those separate.
- F07 #45 (`prb-si` → `prb-wb-gov-in`): the Board's mandate is verified, but the umbrella family spans at least WBP SI (Unarmed & Armed Branch) 2024 and Kolkata Police SI/Sub-Inspectress (UB), SI (AB) and Sergeant 2023. Keep service and post-family boundaries distinct.
- The recruitment index is an issuer-maintained list of separately named drives; it does not justify collapsing different services or years into one exam/cycle.
- No cycle IDs, alias identities, appointing-employer identities, canonical authority relations or graph edges were created/changed.

## Ledger update and integrity
Appended four Session 415 columns to F07 and annotated only edges #6, #44 and #45:
- `session415_source_status`
- `session415_first_party_locators`
- `session415_verified_board_and_cycle_scope`
- `session415_remaining_gap`

Ledger commit: `8affd5983f5fe5261955008869b7ed87994581f4`. The ledger retains 59 data rows and all earlier evidence. Other 56 rows are explicitly marked not reverified in Session 415. All three annotated edges remain unbound to one canonical cycle.

## Non-actions and next work
No canonical JSON, database/schema, application code, test/Action, build/runtime, deployment, secrets, billing, PR merge or closure changed. No live external application/test activity was performed.

Next: continue remaining F07 municipal, power-sector, Primary TET and SAE evidence gaps, then review the 380 authority-post and 145 exam-post relation inventories and notice-vacancy lineage. B2G-9.1 remains IN PROGRESS; PR #28 remains draft/unmerged. The qualified B2G-9.0 seal remains untouched.
