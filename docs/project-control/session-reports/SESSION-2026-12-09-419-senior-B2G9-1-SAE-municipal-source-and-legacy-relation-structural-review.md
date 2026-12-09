# Senior Session 419 — B2G-9.1 SAE/municipal source review and legacy relation structural reconciliation (2026-12-09)

## Scope and starting state
Continue B2G-9.1 on `senior/b2g91-identity-cycle-route-reconciliation-2026-12-09`, PR #28. Starting verified PR branch HEAD after Session 418: `b2e7237cdcb26846475086857d7d71de9a5f56a3`. Session 419 then created the structural inventory commit `083cf09b40cd8e42ee5f28f4a7f920c5cebc17d7`. Scope remained documentation/evidence reconciliation only. No canonical data, application code, database, schema, identity, cycle ID or public graph mutation.

## SAE and municipal recruitment evidence

### Development Authority recruitment route — first-party Gazette
Official Government of West Bengal, UDMA, *Development Authority (Recruitment and Promotion) Rules, 2019*, Kolkata Gazette, 02-09-2019:
https://udma.wb.gov.in/public/uploads/act_rules_pdf/recruitment_and_promotional_rules_2019.pdf

- Rule 2(i) defines Municipal Service Commission.
- Rule 3(1) provides direct recruitment through Municipal Service Commission for Development Authority Group A, B and C posts.
- Rules 3(5)–(6) identify the Development Authority CEO/Executive Officer as appointing authority and require formal appointment order on the Commission's recommendation for direct recruitment.
- Rule 12(9)–(11) specifically lists Sub-Assistant Engineer (Civil), (Electrical) and (Mechanical), with direct recruitment to be conducted by the Municipal Service Commission.
- This is a statutory framework for Development Authorities. It does not establish that KMC and all ULBs share one employer, cycle, notice or scheme.

### MKDA Advertisement 17/2025 — candidate copy, not first-party-hosted
Issuer-authored Advertisement 17/2025 reproduction:
https://getinfo.in/wp-content/uploads/2025/12/notification-of-WBMSC-MKDA-Recruitment-2025-26.pdf

The reproduced notice identifies one Sub-Assistant Engineer (Electrical) under Midnapore Kharagpur Development Authority; names WBMSC as the recruiting commission; cites UDMA approval and MKDA Executive Officer correspondence; and describes written examination plus personality test. The document is hosted on a third-party mirror. The exact official WBMSC-hosted PDF/archive locator was not recovered. Therefore this remains a bounded candidate notice, not a first-party-host verified canonical cycle binding.

F07 #37 is annotated with the statutory Development Authority route and this source limitation. Existing KMC SAE notices and MKDA recruitment are not merged into one cycle. No cycle ID or canonical relation was created.

### PSC SAE family — keep the JE mismatch explicit
PSC detailed Advertisement 09/2022:
https://psc.wb.gov.in/Download?param1=Cur_20221115120312_Advertisement_PDF_compressed.pdf&param2=advertisement

The official notice names the Junior Engineers (Civil/Mechanical/Electrical) Recruitment Examination, 2022. It is not a Sub-Assistant Engineer notice. The official PSC notification index was rechecked:
https://psc.wb.gov.in/notification_announcement.jsp

No exact first-party PSC SAE-labelled cycle notice was recovered in this pass. This bounded negative search does not prove that PSC has never conducted any SAE process. F07 #48 remains unresolved and cycle-unbound; it is not relabelled JE and is not contradicted solely by the JE notice.

## Legacy relation structural reconciliation

Exact source files were fetched from the B2G-9.1 branch and their blob SHAs recorded:

- `public/data/jobs/relations.json`: `15126f62c5949d16818bf230d8bd8d9212abd0c1`
- `public/data/jobs/authorities.json`: `49b08381ec2af26409c3714860d9a094c4295b2d`
- `public/data/jobs/exams.json`: `5bf9c33877578fe0a68d1574d2ffad488296071b`
- `public/data/jobs/posts.json`: `bd99acaf4fae5c03b448df3c0c6951c5c90119df`

Verified denominators on this exact source snapshot:
- 268 authority identities, 35 exam-family records, 348 post identities.
- 380 legacy `authority_post` rows: 380 unique pairs, zero duplicate pairs, zero unresolved endpoint references; 20 distinct authorities and 229 distinct posts.
- 145 legacy `exam_post` rows: 145 unique pairs, zero duplicate pairs, zero unresolved endpoint references; 35 distinct exam families and 132 distinct posts.
- Added `docs/b2g/B2G-9.1_LEGACY_RELATION_EDGE_STRUCTURAL_RECONCILIATION_SESSION419_2026-12-09.csv`: 525 row-level entries plus header, 13 columns, uniform row width. Every row explicitly says the legacy pair is structurally valid while semantic and cycle/notice scope remain unreviewed.

**Interpretation boundary:** endpoint existence and uniqueness do not prove that an authority employs/recruits for a post, that an exam family is the correct source for a post, or that any edge belongs to a particular recruitment cycle. The 380/145 edges remain legacy compatibility relationships pending source-by-source semantic adjudication. No unsupported edge was deleted or promoted.

## F07 crosswalk update and integrity
- Appended four Session 419 columns to the 59-row exam-authority crosswalk.
- Annotated only #37 (municipal-SAE) and #48 (PSC-SAE); other 57 rows explicitly marked not reverified.
- The earlier 37 exact-cycle/notice-unbound count is not reduced by this session.
- F07 canonical source ledger remains preserved; this crosswalk is evidence-only and does not alter public `exam_authority`.

## Tests, tools and non-actions
- Structural checks were deterministic read-only inspections of exact fetched JSON and CSV.
- No application tests, build, runtime, browser, Actions workflow, live database query/write, schema migration, auth/RLS/secrets, deployment, billing or external application submission was run.
- No canonical JSON, relation arrays, authority/exam/post identities, cycle IDs, notice-vacancy links or vacancy-post links changed.
- No junior task was assigned; senior retained source adjudication and integration.

## Current disposition
**B2G-9.1 remains IN PROGRESS / NOT SEALED.** PR #28 remains OPEN / DRAFT / UNMERGED. The 9.0 qualified owner seal D-B2G-031 is unchanged. B2-F G-11 remains deferred; B2G-8 overall and M5 remain unaccepted; M6 remains ineligible.

## Remaining work and next action
1. Recover first-party WBMSC-hosted copies/official archive locators for the relevant SAE and municipal notices; keep third-party copies as candidate evidence only.
2. Continue exact-source review of remaining F07 family rows and keep the 37 unbound denominator honest.
3. Independently review the 525-row legacy structural inventory against notice/source evidence; structural validity is not semantic acceptance.
4. Reconcile all seven notice-vacancy links to exact source notices and their vacancy records; do not synthesize vacancy-post joins.
5. Update all project-control records and session archive at each checkpoint. Do not seal until the B2G-9.1 exit gate is evidenced and the owner is asked for acceptance.
