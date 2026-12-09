# Senior Session 421 — B2G-9.1 legacy relation semantic reconciliation (2026-12-09)

## Scope and starting state

Continue the owner-authorised, read-only B2G-9.1 identity/cycle/route/relation reconciliation on `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`, PR #28. Verified starting PR HEAD: `5221ebb1b9649be13f827a97a5b838b93cb8504e` (Session 420 checkpoint). Repository: `eduapexia-hub/apexia`; write permission verified. PR #28 remains OPEN / DRAFT / UNMERGED.

This session semantically triages the 525 legacy `authority_post` and `exam_post` relationships. It does not change canonical relations, identities, authority roles, cycle IDs, public data, application code, database/schema, deployment or billing.

## Exact source snapshot and denominators

Source export date: 2026-11-22.

- `public/data/jobs/relations.json`: blob `15126f62c5949d16818bf230d8bd8d9212abd0c1`.
- `public/data/jobs/authorities.json`: blob `49b08381ec2af26409c3714860d9a094c4295b2d` — 268 authority identities.
- `public/data/jobs/posts.json`: blob `bd99acaf4fae5c03b448df3c0c6951c5c90119df` — 348 post identities.
- `public/data/jobs/exams.json`: blob `5bf9c33877578fe0a68d1574d2ffad488296071b` — 35 exam-family records.
- Legacy relations: 380 `authority_post` + 145 `exam_post` = 525 rows.
- The prior Session 419 structural inventory established all 525 pairs unique and all endpoints resolvable on these exact snapshots. This session inherits that structural result; it does not claim to have rerun a local generator/test suite.
- Public `exam_cycles` = 0, `exam_cycle_authority` = 0 and `vacancy_post` = 0. No cycle or vacancy-post join is inferred.

## Method

Each legacy pair was retained in a new row-level audit CSV with its original relation index, source/target slugs and names, source snapshot blob, structural status, semantic disposition, confidence, rationale, evidence class/locator, cycle-scope state and explicit no-mutation instruction.

The review cross-checked:
1. Authority record roles/categories and the distinct concepts of issuer, recruiter, examination/selection body, employer/appointing authority, portal and legacy host.
2. Exam-family `posts_covered` descriptive text against the linked canonical post labels. A textual match is only lexical alignment, not official evidence.
3. Existing F07 59-edge crosswalk and prior Session 395–420 reports, preserving all prior limitations and cycle-unbound states.
4. Recovered official notices/rules where available. Where a row lacks exact notice-level evidence, it remains partial/unresolved rather than being promoted.

Confidence labels describe this triage's confidence in the stated interpretation, not a substitute for per-cycle source verification.

## Results — 380 authority-post edges

All 380 rows have a row-level semantic disposition. The principal findings are:

- 46 `wbpsc.gov.in` legacy-host pairs exactly overlap the same 46 `psc.wb.gov.in` pairs. PSC Important Announcement 122/2024 confirms migration to `psc.wb.gov.in`; these are alias/duplicate identity edges, not a second Commission.
- Seven `old.westbengalssc.com` pairs exactly overlap the seven current-host `westbengalssc.com` pairs. The current Commission portal points candidates to its old host for cycle-specific notices; the old host is a notice-publishing host, not a second Commission.
- 12 DLSA/WBSLSA-to-Panchayat-post edges are contradicted for the reviewed Panchayat recruitment scope. Official P&RD Order 5198 (28-08-2023) establishes District Level Selection Committees for recruitment under GP/PS/ZP/Mahakuma Parishad establishments. P&RD Notification I/488949/2024 directs district DLSCs and the GTA hill-area DLSC to act on the 6,652-post direct recruitment. DLSA/WBSLSA are not those DLSCs.
- Two WBERC-to-utility-post edges are contradicted for the reviewed utility cycles. WBERC is the electricity regulator; WBSETCL and WBSEDCL recruit for their own establishments. Session 417 records the exact WBSETCL REC/2026/04 and WBSEDCL MPP/2017/04, MPP/2018/05(ii) and MPP/2025/04 evidence.
- Eight WBGDRB links target non-Group-D post families and are contradicted by the Board's stated remit; two Group-D-labelled links remain scope/cycle-bound rather than fully accepted.
- Two WBSSC links (Primary teacher and Fire Engine Operator-cum-Driver) are contradicted for the reviewed school-commission scope.
- Five PRB links have conflicting PSC cycle evidence (Forest Service and Fire Operator). These remain conflict flags; a second distinct PRB cycle has not been ruled out without exact notices.
- Eight Formflix links are portal-only/unproven for the generic post set. Session 395 proves Formflix as application portal only for the exact High Court Appellate/Original Side LDA workflow; it does not prove Formflix as employer or conducting body for district-judiciary streams.
- Nine WBPRMS links are portal/application-route associations, not employer identity.
- 159 PSC links represent a conducting/selection-body association, not employer identity; each post still needs exact cycle and role scope.
- 14 WBMSC, 11 WEBCSC, seven WBCSC, 19 WBSSC, 13 WBBPE, 15 HRB, 24 PRB and other mixed families remain route-/cycle-/host-scoped; the CSV records per-row reasons and confidence. No blanket employer mapping is accepted.
- Seven alternate-host edges remain unresolved: two `wbbeprimary.org` and five `wbhrb.in`. No alias merge is inferred. The 15 `hrb.wb.gov.in` rows also retain historic-host and exact post-scope uncertainty.

## Results — 145 exam-post edges

- 95 rows: target label appears in the exam family's `posts_covered` text. This is **lexical alignment only**, not proof of a correct official exam/post/cycle relation.
- 15 rows: label variant or family-scope review required.
- 12 rows: contradicted or non-post-family edge (e.g. Police Constable under Excise Constable; Cook (ICDS) under ICDS Supervisor; co-operative Junior Assistant under municipal Junior Assistant; Stenographer/Clerkship labels under Clerkship; generic Judicial labels; department rather than post; Fire Engine Operator-cum-Driver rather than Fire Operator; Executive Engineer under WBCS).
- One Gram Panchayat Secretary edge is absent from the current declared `posts_covered` text and needs annexure/notice confirmation.
- One municipal FSO edge has Food Safety Officer vs Food Safety Inspector designation variance; no equivalence is assumed.
- Two power-JE edges require separate WBSEDCL and WBSETCL route/cycle streams.
- Ten Primary TET / Upper Primary TET / SET edges are the wrong relationship type if interpreted as appointment `exam_post`: these are eligibility tests, not appointment recruitment cycles. A separate eligibility relationship is needed.
- Six PSC-SAE edges are unsupported by reviewed cycle evidence: the reviewed PSC Advt. 09/2022 is for Junior Engineers, not Sub-Assistant Engineers; no exact first-party PSC SAE cycle notice was recovered.
- Three WBCS rows are generic service/group labels, not a single post identity.

## Row-level deliverable

Added `docs/b2g/B2G-9.1_LEGACY_RELATION_EDGE_SEMANTIC_RECONCILIATION_SESSION421_2026-12-09.csv`:
- 525 data rows / 20 columns.
- 380 authority-post and 145 exam-post rows.
- Uniform CSV row widths verified after correction.
- Every row retains the exact source snapshot SHA and states `NO_CANONICAL_MUTATION; PRESERVE_LEGACY_EDGE`.
- Alias and contradiction findings are proposed semantic dispositions only; no canonical edge was removed, merged or rewritten.

Semantic artifact commit: `415bed7c599e462b2722c4bfa2a0b4e991d368a2` (final row classification and evidence locator updates).

## Primary-source and prior-evidence locators

- P&RD DLSC order 5198, 28-08-2023: https://prd.wb.gov.in/services/resources/orders/5198_0002_638290708229250744.pdf
- P&RD Notification I/488949/2024, 27-02-2024 (first-party blob retained in Session 403): https://pnrdblob.blob.core.windows.net/public/PNRD_HRMS_PROD/BULLETINBOARD_IMG/f71af53b-09f1-4906-b5c8-357c96565feb-Order%20Copy.pdf
- UDMA Development Authority (Recruitment and Promotion) Rules, 2019: https://udma.wb.gov.in/public/uploads/act_rules_pdf/recruitment_and_promotional_rules_2019.pdf
- High Court Bankura Judgeship Employment Notification 01-2024: https://www.calcuttahighcourt.gov.in/Notice-Files/district-recruiment-notice/11482 ; district portal https://bankura.dcourts.gov.in/
- High Court district recruitment index: https://www.calcuttahighcourt.gov.in/index.php/Notices/district-recruiment-notice
- PSC migration announcement 122/2024: https://psc.wb.gov.in/Download?param1=An_20240201164312_Announcement122024.pdf&param2=advertisement
- Current WBHRB official website declaration: https://wbhealthprotal.org/
- Current WBSSC portal and old-host route: https://www.westbengalssc.com/otrgrpcd/recruitment/
- WBCSC official role/about portal: https://www.wbcsc.org.in/wbcsc/Default.aspx
- WBERC, WBSETCL and WBSEDCL cycle evidence and exact notice locators: Session 417 report, linked above in the archive.
- Formflix portal's exact High Court Appellate/Original Side scope: Session 395 report, linked above in the archive.

## F07 59-edge status and remaining work

- F07 crosswalk remains 59 rows / 116 columns.
- 37 remain `UNBOUND_TO_EXACT_CYCLE_OR_NOTICE`.
- 46 PSC legacy-host relation rows and seven WBSSC old-host relation rows are alias duplicates in the 525-edge inventory; these do not change the F07 cycle-binding denominator.
- The F07 crosswalk's 37 unbound cycle rows are not reduced by this session. The other F07 evidence is carried forward; this is not a fresh first-party re-verification of all 59 rows.

## Tests, non-actions and limitations

- Deterministic CSV parser check: 525 data rows, 20 columns, all row widths uniform — PASS.
- Semantic classification counts were recomputed from the committed CSV. No repository test suite, build, Actions workflow, browser/device test or live HTTP check was run; no code changed.
- No database query/write, schema/migration, auth/RLS/secrets, canonical JSON or graph mutation, cycle/event IDs, vacancy-post joins, deployment, billing, merge or PR closure.
- This is a **semantic triage and evidence-backed exception inventory**, not final source verification of every one of the 525 edges. The 95 lexical matches are not source-verified; medium/low-confidence rows require exact cycle/notice evidence. No row is accepted merely because its source and target exist.
- No junior task was assigned; all work was senior-owned read-only review.

## Current disposition and next action

**B2G-9.1 remains IN PROGRESS / NOT SEALED.** PR #28 remains OPEN / DRAFT / UNMERGED. B2G-9.0 qualified owner seal D-B2G-031 is untouched; B2-F G-11 remains deferred; B2G-8 overall and M5 remain unaccepted; M6 remains ineligible.

Next:
1. Resolve exact notice/cycle scope for the 37 unbound F07 edges, prioritising the high-risk PSC, PRB, WBMSC/co-operative, court and health-board rows.
2. Convert the 53 exact legacy-host alias duplicates and 24 high-confidence contradiction rows into a source-backed, owner-reviewable remediation proposal; do not mutate canonical edges without the separate approval required by the identity contract.
3. Inspect retained PDFs and capture hashes for the seven notice-vacancy records where possible.
4. Review all remaining medium/low-confidence authority-post and exam-post rows against exact primary notices and appointing/employer rules.
5. Run deterministic exact-SHA integrity checks after the evidence ledger is complete, then prepare the B2G-9.1 exit review. Do not request owner acceptance until unresolved edges, exclusions and limitations are explicit.
