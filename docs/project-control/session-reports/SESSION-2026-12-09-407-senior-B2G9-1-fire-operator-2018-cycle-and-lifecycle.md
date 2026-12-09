# Senior Session 407 — B2G-9.1 Fire Operator 2018 cycle and recommendation lifecycle (2026-12-09)

## Instruction and recovered context
Continued the owner's instruction to advance the next B2G-9.1 work. Read the Library operating prompt and recovered the active branch, Session 406 report/checkpoint, F07 crosswalk and Fire Operator edge #7. Bounded task: verify exact PSC recruitment notice and distinguish later recommendation/court-compliance/non-joining actions from new recruitment cycles. Append-only evidence annotation only.

## Repository checkpoint
- Repository: `eduapexia-hub/apexia`
- Branch: `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`
- Starting HEAD: `caae95b1b46eb7fcaf75ca41438eb921d4f8a7fa`
- Session 407 crosswalk commit: `794d7cb151b663c9f3c8e8ed10b5a0dbc9a2bafb`
- PR #28 remains OPEN / DRAFT / UNMERGED.
- B2G-9.1 remains IN PROGRESS.

## First-party PSC evidence checked 2026-12-09

### Exact cycle — Fire Operator, Advertisement 15/2018
1. PSC issuer-authored detailed advertisement on the Commission's legacy application host:
   https://pscwbapplication.in/pdf18/ADVT-FIRE-OPERATOR.pdf
   It invites applications for permanent Fire Operator posts in West Bengal Fire Services under the Department of Fire & Emergency Services, Government of West Bengal. It specifies direct recruitment and the Commission-run selection stages: written examination, physical measurement test, endurance test and personality test. The detailed notice states 1,452 posts.
2. Current PSC-hosted recommendation list dated 11-02-2021:
   https://www.psc.wb.gov.in/Download?param1=20210211182044_FireOperator_15-2018.pdf&param2=advertisement
   It is explicitly for 1,452 permanent Fire Operator posts under Advt. 15/2018.
3. PSC-hosted provisional merit list dated 03-03-2023:
   https://www.psc.wb.gov.in/Download?param1=An_20230303182450_FIREUpload.pdf&param2=advertisement
   It identifies the same Fire Operator recruitment and Advt. 15/2018, published in compliance with the Calcutta High Court order dated 23-12-2022 in WPST 44 of 2022 with IA CAN 1 of 2022.
4. PSC announcement dated 06-04-2023:
   https://www.psc.wb.gov.in/Download?param1=An_20230406174019_Fireobjection.pdf&param2=advertisement
   It records candidate objections/applications considered by the selection committee pursuant to the court order, for the same Advt. 15/2018.
5. PSC official recommendation index:
   https://psc.wb.gov.in/recommendation.jsp
   It lists 2021, 2024 and subsequent recommendations under the same Advt. 15/2018, including non-joining vacancies.
6. PSC official notification/announcement index:
   https://psc.wb.gov.in/notification_announcement.jsp
   It lists recommendations dated 04-03-2024 for 167 non-joining vacancies and 19-04-2024 for 9 non-joining ex-serviceman vacancies, each expressly linked to Advt. 15/2018.

## Verified role and cycle interpretation
- PSC is the conducting and selection/recommendation body.
- The recruiting post is Fire Operator in West Bengal Fire Services under the Department of Fire & Emergency Services, Government of West Bengal. Do not label PSC as the employing department.
- Advertisement 15/2018 is the exact recruitment cycle recovered.
- The 2023 provisional/final merit, objection adjudication and 2024 non-joining-vacancy recommendations are later lifecycle/continuation actions against the same advertisement. They are not separate new Fire Operator recruitment cycles.
- The original detailed notice is on the Commission's legacy application domain; current PSC-hosted result/recommendation/announcement records corroborate its identity and continuing lifecycle.

## F07 disposition and integrity
- Appended four Session 407 columns: `session407_source_status`, `session407_first_party_locators`, `session407_verified_role_and_cycle_scope`, `session407_remaining_gap`.
- Annotated only edge #7 (`fire-operator::psc-wb-gov-in`).
- The other 58 edges are explicitly `NOT_REVERIFIED_SESSION407`.
- F07 remains 59 rows / 68 columns, all rows conform to the header width; exact-cycle-unbound count remains 37.
- Edge #7 remains family-level/cycle-unbound in the canonical binding field: this session supplies strong 2018 candidate-cycle evidence but does not create canonical cycle IDs or graph joins. Keep the verified candidate notice evidence in the appended evidence fields only.
- No canonical IDs, exam/authority/post/cycle/notice graph edges, or existing relationships were created, removed or rewritten.

## Remaining gaps
- Retrieve/review the full Forest/Fire service rules and appointing-authority chain if this edge requires those distinctions beyond the explicit advertisement wording.
- Do not treat later non-joining vacancy recommendations as a fresh recruitment cycle.
- Confirm whether any later independent Fire Operator advertisement exists before making any claim that 2018 is the only/most recent cycle.
- Keep employer and appointing authority distinct where evidence does not name them separately.

## Files and non-actions
- Updated `docs/b2g/B2G-9.1_EXAM_AUTHORITY_EDGE_RECONCILIATION_BASELINE_SESSION394_2026-12-09.csv`.
- Added this report; archive README, CURRENT_STATE, MASTER_ROADMAP, SESSION_LOG, EVIDENCE_INDEX, WORK_REGISTER and PR #28 description are to be synchronized.
- No application code, canonical JSON/data, database/schema/migrations, auth/RLS/secrets, live writes, tests, builds, Actions, runtime/browser/HTTP/device checks, deployment, billing, merge or PR closure. No tests are claimed as passing.

## Next action
Continue with remaining F07 cycle-unbound edges. Prioritise PSC ICDS Supervisor and Miscellaneous Services or the High Court portal/authority identity rows, with exact official notices and rules. Preserve the 59-edge denominator, keep family-level cycle bindings unbound unless exact evidence and approved canonical work justify a change, then proceed to 380 authority-post and 145 exam-post relationship inventories.
