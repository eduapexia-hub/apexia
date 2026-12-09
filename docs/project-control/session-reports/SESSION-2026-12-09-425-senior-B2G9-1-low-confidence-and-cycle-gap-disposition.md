# Senior Session 425 — low-confidence closure and F07 cycle-gap disposition (2026-12-09)

## Bootstrap and continuity verification

- Read `ApexJobMasterGPT.md` v2.0 from the Library and followed its senior operating loop, project-control and archive requirements.
- Read `docs/project-control/session-reports/README.md`, latest Sessions 424/425, current control records, `DECISIONS.md` and the owner decision D-B2G-031. Confirmed B2G-9.0 is owner-accepted with qualifications and B2G-9.1 is the released next sub-milestone.
- Read `JUNIOR_TASKS.md`. J-SOURCE-003 is READY but has no junior identity/assignee; it is a separate B1 discovery task, not a B2G-9.1 dependency. No junior work was started or accepted in this session.
- Verified repository `eduapexia-hub/apexia`, active branch and PR #28 OPEN/DRAFT/UNMERGED. No unexplained local working-tree changes were available through the GitHub connector; all work was committed through the isolated senior branch.
- Consolidated duplicate Session 425 checkpoint blocks in project-control records and the session archive index, preserving the prior session history.

## Context and authorization boundary

Continued B2G-9.1 from Session 424 on the existing branch. Owner approval to continue development was in force. Reviewed the owner-approved B2G-7.3 identity/provenance contract, B2G-1 Data Contract v1 and Session 150 F07 cycle-authority contract.

Important boundary:
- The Session 150 additive F07 contract defines `exam_cycles[]` and `exam_cycle_authority[]` fields/roles and allows exact-evidence rows only through a reviewed row-level diff.
- The later B2G-7.3 and B2G-7-to-9 blueprint explicitly prohibit canonical data/schema/role/identity mutations without a separate reviewed change plan and owner approval. Session 425 therefore prepared candidate dispositions only; it did not populate cycle arrays or alter canonical edges.
- No PR merge, database/schema/auth/RLS/secrets change, deployment, billing or paid service.

## 1. Completed review of the remaining LOW-confidence semantic rows

The original semantic audit contains 147 LOW-confidence rows. Session 424 reviewed 86; Session 425 reviewed the remaining 61. Result: **147/147 now have an explicit source review/disposition**. This is coverage of review, not acceptance of all 147.

The original lexical-only exam-post set contains 95 rows. After Session 425, **95/95 have a source review/disposition**. Some remain partial or unresolved; lexical matching was never promoted automatically to a verified relationship.

Session 425 source findings:

### Audit & Accounts
PSC Advt. 10/2024 confirms the West Bengal Audit and Accounts Service Recruitment Examination. It does not establish generic standalone posts named Accounts Officer, Audit Officer or Audit & Accounts Officer. The exact service-name alias remains an alias candidate; generic labels remain unresolved.

### Co-operative bank recruitment
Official Co-operative Societies Rules 2011 (Rules 104A–106 and 152) distinguish society direct recruitment from vacancies reported to the Co-operative Service Commission and describe the Commission's functions. Issuer-authored WEBCSC Advt. 01/2025 and 02/2025 copies remain third-party-hosted; official webcsc.org originals and exact bank/post/cycle scope remain missing. These rows are therefore statutory-scope/issuer-copy-only, not verified exact post relationships.

### Excise and forest
- WBPRB official archive confirms Excise Constable and Lady Excise Constable 2019.
- PSC Advt. 14/2018 confirms West Bengal Forest Service and West Bengal Sub-ordinate Forest Service Examination 2018. It supports the combined exam family and PSC role, but the reviewed source does not by itself bind each Deputy Conservator/Forest Ranger post label to the service; applicable service rules remain necessary.

### Panchayat & Rural Development
- P&RD notification 6318PN, 21-11-2005, is explicitly the recruitment rules for the newly created Accounts Clerk post in Panchayat Samiti.
- Government of West Bengal Gazette Notification 2960/PN/O/III/2E-61/04(Pt-III), 02-07-2009, inserts Samiti Education Officer into Panchayat Samiti employee rules. It defines direct recruitment via Employment Exchange/newspaper notice and a separate 40% internal selection route, with appointments by the Executive Officer of Zilla Parishad/Siliguri Mahakuma Parishad.
- These rules support post identity and method, not a specific district recruitment cycle. They also reinforce that DLSA/WBSLSA are not GP/PS recruiting authorities; district-level selection and appointing roles must remain separate.

Official locators:
https://prd.wb.gov.in/notifications?page=336
https://dppg.wb.gov.in/GovOrder/PNRD/SEO_RECRUITMENT_POLICY.pdf

### High Court and district judiciary
Official Murshidabad Employment Notification 22-11-2018 and Bankura Employment Notification 01-2024 establish district-judgeship-specific recruitment for LDC, Process Server, Peon, Night Guard/Farash and Stenographer categories. The High Court site hosts/indexes these notices; the District Judge/District Recruitment Committee is the named employer/issuer for each district cycle. Generic Copyist and Typist labels were not inferred from Stenographer or LDC.

Sources:
https://www.calcuttahighcourt.gov.in/Notice-Files/district-recruiment-notice/1802
https://www.calcuttahighcourt.gov.in/Notice-Files/district-recruiment-notice/11482

### Judicial Service
PSC detailed Advt. 19/2023 and Advt. 9/2024 each explicitly identify West Bengal Judicial Service, post Civil Judge (Junior Division). These are two separate exact cycles.

Sources:
https://psc.wb.gov.in/Download?param1=An_20250813163939_Advt_WBJS_2023.pdf&param2=advertisement
https://psc.wb.gov.in/Download?param1=An_20250813164604_Advt_WBJS_2024.pdf&param2=advertisement

### KPS historic authority succession
West Bengal Administrative Tribunal O.A. 536/2018 identifies WB Staff Selection Commission Advt. 04/WBSSC/2016 for Krishi Prayukti Sahayak, examination date 18-12-2016, and PSC's successor continuation/finalisation after the Staff Selection Commission's repeal on 16-06-2017. This is a time-bounded institutional handoff, not duplicate current authorities.

Source:
https://wbat.wb.gov.in/judgement/OA-536%20%20of%202018_070918%20JUDGMENT.pdf

The generic Agricultural Assistant slug is broader than the exact KPS title and is not automatically normalized.

### Agricultural Marketing Officer (Training & Canning)
PSC Advt. 14/2019 and subsequent source material identify Agricultural Marketing Officer (Training & Canning) under West Bengal Junior Agricultural Service (Marketing), Department of Agricultural Marketing. This is a standalone PSC recruitment and not the Miscellaneous Services 2023 examination.

### Municipal Service Commission
UDMA Order 127(Law), 03-03-2025, confirms the statutory remit of the West Bengal Municipal Service Commission across Urban Local Bodies, Development Authorities and UDMA organizations. The Commission's application host is an official portal; issuer-authored candidate notices for 2025/2026 remain post/employer-specific. The 2025 engineering PDF could not be independently rendered in this review. KMC Junior Assistant, Conservancy Mazdoor and Paribesh Bandhu copies remain third-party-hosted; no title or cycle merge is accepted.

The West Bengal Medical Services Corporation (wbmsc.gov.in) remains a separate entity from the West Bengal Municipal Service Commission (mscwb.org). Do not conflate the two acronyms.

### WBSSC Group C/D and SLST
- Official old WBSSC domain publishes 3rd RLST NT (Non-Teaching Staff) 2016 results/tainted-candidate list with exact labels Clerk, Group-D Matron, Group-D Night Guard and Group-D Peon. This is later result evidence, not the original advertisement.
- Current official WBSSC portal identifies 2nd SLST(AT) 2025 Assistant Teacher recruitment for Classes IX-X and XI-XII; 1st SLST 2016 and 2nd SLST 2025 remain distinct.
- Current 1st SLST(NTS) 2025 for Clerk/Group-D must not be used to infer Matron/Night Guard subtypes in the older 2016 cycle.

## 2. F07 exact-cycle gap candidate register

Created:
`docs/b2g/B2G-9.1_F07_37_EXACT_CYCLE_GAP_CANDIDATE_DISPOSITION_SESSION425_2026-12-09.csv`

- 37 rows / 12 columns, one-to-one with the 37 F07 rows whose historical `cycle_binding_status` is `UNBOUND_TO_EXACT_CYCLE_OR_NOTICE`.
- Each row records candidate disposition, exact candidate cycle/event where available, evidence grade, source locators, recruiting/employer boundary, remaining gap, next action and approval gate.
- Disposition classes include exact primary cycle candidates, multi-cycle families, issuer-copy-only candidates, district-employer splits, portal-role corrections, unresolved aliases, contradicted authority-role candidates and employer-scoped municipal cycles.
- The original F07 `cycle_binding_status` values are unchanged. The new ledger is a candidate disposition register, not canonical binding. No `cycle_id` is assigned and no canonical cycle rows are created.

### Important F07 cases
- PSC Audit & Accounts, Clerkship, Fire Operator, Food SI, Forest Service, ICDS, Judicial Service, Misc Services, MVI, WBCS and WBPRB Constable/SI families now have exact or multi-cycle source candidates.
- High Court/district judiciary edges require employer split; Formflix is an admit-card portal for High Court LDA 2024 only, not a conducting authority.
- WEBCSC and WBMSC originals remain incomplete; WBMSC post/cycle streams must be employer- and branch-scoped.
- WBERC power JE/OE role is contradicted for identified utility cycles; WBSEDCL/WBSETCL are separate utilities.
- HRB and WBBPE historical host aliases remain unproven; current official host evidence does not establish legacy domain ownership.
- PSC-SAE remains unsupported by the reviewed PSC JE evidence; Junior Engineer is not Sub-Assistant Engineer.
- WBCSC SET is an eligibility-test family, not appointment recruitment; WBBPE TET is an eligibility test, separate from primary teacher appointment recruitment.

## 3. F07 canonical role proposal and owner approval packet

Created `docs/b2g/B2G-9.1_F07_59_CANONICAL_ROLE_EDGE_PROPOSAL_SESSION425_2026-12-09.csv` and `docs/b2g/B2G-9.1_F07_OWNER_APPROVAL_PACKET_SESSION425_2026-12-09.md`.

- The 59-row proposal register now has 18 columns, one-to-one with all legacy F07 `exam_authority` edges.
- Every row includes its exact zero-based JSON pointer (`/exam_authority/0` through `/exam_authority/58`), current legacy role, proposed action, cycle scope, proposed controlled role, proposed authority reference, evidence grade, source locators, authority/employer boundary, remaining gap and owner-approval gate.
- **35 OWNER_DECISION_READY** rows: 11 PSC legacy-host duplicate edges; four contradicted DLSA/WBSLSA/WBERC edges; Formflix's LDA 2024 portal-role correction; 17 cycle-scoped exam/recruitment role candidates; and two WBSSC legacy-host crosswalk rows.
- **24 HOLD_SOURCE_OR_IDENTITY_GAP** rows: original notice gaps, uncertain aliases, district employer identity splits, historical KPS authority creation, incomplete municipal/WEBCSC sources, unresolved Upper Primary TET issuer and unsupported PSC-SAE evidence.
- All 59 remain `PROPOSED_NOT_APPLIED`. The approval packet requests a decision only on the 35 ready rows; it excludes all 24 held rows and does not approve PR merge, deployment, DB/schema/auth/RLS changes or billing.

The packet is a reviewed row-level proposal, not permission to mutate canonical JSON. The 35/24 readiness split and all zero-based pointers are enforced by the deterministic validator.

## 4. Ledger and validation state

- Semantic ledger: 525 rows / 28 columns.
- Session 424 semantic source review: 86 rows.
- Session 425 semantic source review: 61 rows.
- LOW-confidence coverage: 147/147 reviewed/dispositioned.
- Lexical-only coverage: 95/95 reviewed/dispositioned.
- F07 ledger: 59 rows / 132 columns.
- Session 424 F07 annotations: 32 rows; Session 425 F07 annotations: 10 rows; unique F07 rows annotated across the two sessions: 41/59.
- Historical exact-cycle/notice-unbound denominator: 37/59 unchanged.
- Cycle candidate register: 37 rows / 12 columns, one-to-one with all 37 unbound F07 edges.
- Canonical `exam_cycles[]` and `exam_cycle_authority[]` remain empty. The 59 legacy exam-authority edges and roles remain unchanged.

## 5. CI validator update

Updated `scripts/assert-b2g91-reconciliation.mjs` to enforce:
- semantic ledger 525 rows / 28 columns;
- Session 424 and Session 425 source-review counts of 86 and 61;
- 147/147 LOW-confidence rows and 95/95 lexical-only rows have source review/disposition, without asserting acceptance;
- F07 ledger 59 rows / 132 columns, Session 424 and Session 425 counts 32 and 10, historical unbound count 37;
- 37-row / 12-column candidate ledger exactly matches the 37 unbound F07 edge numbers;
- candidate rows preserve historical unbound state and include a disposition, remaining gap and next action;
- canonical cycle arrays remain empty pending the separately approved exact row-level change plan.

The previous exact-head Actions checks at Session 424 passed at `5616dabacd77c39109880eaf758ac352ae8ecffd`. Session 425's latest validator candidate is `8e99e4db67817a91fdba02ea04f18815e47c10bc`; its exact-head Actions run is pending at report creation and must be checked before this report is treated as CI-verified.

## 6. Exit-gate assessment — NOT READY TO SEAL

| Gate | Status | Reason |
|---|---|---|
| Source snapshot / structural integrity | PASS — SNAPSHOT ONLY | Exact source blob pins and 525/525 structural relationships remain validated. |
| LOW-confidence semantic review | PASS — REVIEW COVERAGE | 147/147 reviewed/dispositioned; some remain partial or unresolved, so this is not 147/147 accepted. |
| Lexical-only review | PASS — REVIEW COVERAGE | 95/95 reviewed/dispositioned; exact-title normalization and source proof still vary by row. |
| F07 cycle/notice binding | PARTIAL — OPEN | 37/59 historical gaps remain; candidate register makes every gap explicit but does not bind canonical cycles. |
| Authority and role correctness | PARTIAL — OPEN | Formflix role, district-employer splits, WBSSC/PSC succession, WBERC/utility contradictions and unresolved aliases require canonical proposals. |
| Notice-vacancy PDF custody | PARTIAL — OPEN | 7/7 metadata rows pass; seven PDF bodies and hashes remain unverified. |
| Canonical remediation | NOT APPLIED | No edge/role/identity/cycle changes; explicit owner approval still required. |
| Independent review | NOT PERFORMED | No second human reviewer. |
| Overall B2G-9.1 | IN PROGRESS / NOT SEALED | Cycle binding, canonical remediation, PDF custody and independent review remain open. |

## 7. Next work

1. Turn the 37-edge candidate ledger into an exact row-level proposed canonical diff: candidate cycle records, authority roles, employer routes, portal roles and alias/contradiction actions, with no inferred IDs.
2. Present the exact proposed JSON diff and consumer-impact analysis for explicit owner approval before canonical changes.
3. Recover the original WEBCSC and WBMSC notices and seven vacancy PDF bodies/hashes.
4. Resolve the remaining partial source/title mappings among the 147 LOW-confidence rows; all 147 have been reviewed, but review coverage is not equivalent to acceptance and some dispositions remain partial or unresolved.
5. Obtain independent review and run all exact-head tests after any approved canonical change.

Session 425 materially completes the review-coverage portion of semantic triage, but does not close B2G-9.1. B2G-9.2 remains unreleased. B2G-9.0's qualified seal and B2-F G-11 deferred status remain unchanged.
