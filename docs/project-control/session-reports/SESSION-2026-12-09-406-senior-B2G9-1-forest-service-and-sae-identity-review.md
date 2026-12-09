# Senior Session 406 — B2G-9.1 Forest Service and SAE identity review (2026-12-09)

## Instruction and recovered context
Continued the owner's instruction to proceed with the next B2G-9.1 work after Session 405. Read the Library master prompt `ApexJobMasterGPT.md`, verified the active branch, PR #28 and HEAD, and reviewed the Session 405 checkpoint, F07 crosswalk and the exact unresolved rows #11 and #48. Work was bounded to first-party PSC evidence recovery and append-only evidence annotation. No canonical IDs or relations were changed.

## Repository checkpoint
- Repository: `eduapexia-hub/apexia`
- Branch: `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`
- Starting HEAD: `8dfe544feb74ad66c10d56d8b24078cfaaee2df0`
- Session 406 crosswalk commit: `814cb4a8fddcb97462f3d26aefc5eb114ab809fc`
- PR #28: OPEN / DRAFT / UNMERGED; no merge, retargeting or closure.
- B2G-9.1 remains IN PROGRESS.

## Investigation and evidence (checked 2026-12-09)

### F07 edge #11 — Forest Service / PSC

**Exact recovered cycle:** West Bengal Forest Service and West Bengal Sub-ordinate Forest Service Examination, 2018, Advertisement No. 14/2018.

1. PSC-issued detailed advertisement (issuer-authored PDF hosted on the Commission's legacy application domain):
   https://pscwbapplication.in/pdf18/ad-Recruit-WB-FOREST-SERVICE%26WB-SUB-ORDINATE-FOREST-SERVICE-EXAM18.pdf
   The advertisement states PSC will hold the combined 2018 examination for recruitment to posts in WBFS and WBSFS. It specifies preliminary, main written and personality-test stages. It separately describes WBFS and WBSFS service/cadre, pay scales and vacancy totals (10 WBFS; 172 WBSFS). It cites Forests Department notifications 1229-For and 1230-For, both dated 12-03-2008.

2. PSC-issued indicative advertisement:
   https://pscwbapplication.in/pdf18/WB-FOREST-SERVICE%26WB-SUB-ORDINATE-FOREST-SERVICE-EXAM18.pdf
   This independently names the 2018 combined examination and Advt. 14/2018.

3. Current PSC official recommendation index:
   https://psc.wb.gov.in/recommendation.jsp
   It lists candidates recommended for appointment in WBFS and WBSFS based on the 2018 examination under Advt. 14/2018 (entry dated 02-07-2020).

4. Current PSC host personality-test schedule:
   https://psc.wb.gov.in/Download?param1=20191212101332_2728026.pdf&param2=advertisement
   This is explicitly for the WBFS and WBSFS Examination 2018, Advt. 14/2018.

**Role/scope finding:** PSC is the conducting/examination and recommendation body. The recruited services and Forests Department are the service/employment context. WBFS and WBSFS are distinct services, even though the 2018 notice combines them in one examination. The advertisement cites Forests Department service notifications, but this session did not independently retrieve and review those rules or fully establish the appointing-authority chain.

**Limit:** The detailed advertisement is on the Commission's legacy application host rather than the current `psc.wb.gov.in` domain; it is issuer-authored and corroborated by current PSC recommendation and schedule records. The evidence proves the 2018 cycle only, not later cycles or current vacancy status.

### F07 edge #48 — `sae-psc` identity mismatch check

The first-party PSC record recovered under the engineering-recruitment search was **Junior Engineers (Civil/Mechanical/Electrical) Recruitment Examination, 2022, Advertisement No. 09/2022**, not a Sub-Assistant Engineer examination.

1. Detailed PSC advertisement:
   https://psc.wb.gov.in/Download?param1=Cur_20221115120312_Advertisement_PDF_compressed.pdf&param2=advertisement
   It states PSC will hold a combined competitive examination for Junior Engineer posts in the West Bengal Sub-ordinate Service of Engineers (Civil/Mechanical/Electrical), under various Government departments, directorates, offices and establishments.

2. PSC indicative Advertisement 09/2022:
   https://psc.wb.gov.in/Download?param1=An_20221105110212_indicative_9-22_compressed.pdf&param2=advertisement

3. PSC postponement announcement dated 18-04-2023:
   https://www.psc.wb.gov.in/Download?param1=An_20230419164906_ANJRENG.pdf&param2=advertisement

4. PSC announcement dated 13-06-2024:
   https://psc.wb.gov.in/Download?param1=An_20240613163038_ANJE.pdf&param2=advertisement

**Role/scope finding:** PSC is conducting body for the specifically named JE 2022 cycle. The notice covers various departments/directorates and establishments, so there is no single employer in this examination-level statement.

**Critical non-equivalence:** JE 2022 is not proof of a Sub-Assistant Engineer cycle. No first-party PSC notice unambiguously identifying an SAE cycle matching `sae-psc` was recovered in this pass. Preserve the distinction; do not relabel the SAE row as JE or bind it to Advt. 09/2022. The search may be incomplete and does not prove that no SAE cycle exists.

## F07 changes and integrity
- Added four append-only columns: `session406_source_status`, `session406_first_party_locators`, `session406_verified_role_and_cycle_scope`, `session406_remaining_gap`.
- Annotated exactly two rows: #11 Forest Service and #48 SAE.
- The other 57 rows are explicitly `NOT_REVERIFIED_SESSION406`.
- F07 remains 59 data rows; 64 columns; zero malformed row widths.
- Exact-cycle-unbound count remains 37. Both #11 and #48 remain unbound at family level: #11 because only 2018 evidence was recovered and later-cycle/current role gaps remain; #48 because no exact SAE notice was recovered and the JE 2022 candidate is not equivalent.
- No cycle IDs, notice IDs, authority IDs, exam IDs, employer joins or canonical graph relationships were created or altered.

## Repository updates and non-actions
- Updated `docs/b2g/B2G-9.1_EXAM_AUTHORITY_EDGE_RECONCILIATION_BASELINE_SESSION394_2026-12-09.csv`.
- This report is the separate session archive record.
- Control-centre CURRENT_STATE, MASTER_ROADMAP, SESSION_LOG, EVIDENCE_INDEX, WORK_REGISTER and archive README are to be synchronized with Session 406 and indexed.
- No application code, canonical JSON/data, database/schema/migrations, auth/RLS/secrets, live writes, tests, builds, Actions, runtime/browser/HTTP/device checks, deployment, billing, merge or PR closure occurred. No tests are claimed to have passed.

## Next action
Continue through remaining F07 unbound edges using official source evidence. Priority after this pass: distinguish the exact PSC JE 2022 family from any genuine SAE record (do not force-bind); then investigate other remaining cycle-unbound PSC/MSCWB/High Court edges and the authority-host identity questions. Recover full first-party cycle notices/rules before any canonical binding. After the F07 examination-authority edge pass, proceed to the 380 authority-post and 145 exam-post relationship inventories. Keep B2G-9.1 IN PROGRESS; no milestone acceptance is implied.
