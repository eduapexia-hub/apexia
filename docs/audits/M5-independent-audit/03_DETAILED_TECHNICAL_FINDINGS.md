# 03 — Detailed Technical Findings

This is the main finding record. The machine-readable mirror is FINDINGS_REGISTER.csv. Evidence links and file paths are also collected in EVIDENCE_INDEX.md.

## Finding F-001 — The source universe is not reconciled

- **Classification:** Coverage / data architecture
- **Severity:** CRITICAL
- **Evidence state:** UNVERIFIED
- **Affected work package:** CF-M5-07, WP-M5.8
- **Observation:** Three distinct populations are present: 268 authority identity records, 145 historical P4 readiness hosts, and 62 reconstructed M5 assignment rows. No evidence establishes that these populations represent the same universe or that the 268 records are all recruitment sources.
- **Evidence:** public/data/jobs/authorities.json; docs/m5/evidence/register_source/P4_PARSE_READINESS.md; docs/m5/M5_FAMILY_ASSIGNMENTS.csv.
- **Technical explanation:** The authority JSON contains slug, name, host, category, roles, public label, status, origin, source URL and contact fields. It has no parser field. The P4 snapshot is a host-readability sample, not a source-universe register. The M5 CSV is the P4 parseable subset reconstructed as assignments.
- **Expected behaviour:** A canonical source registry should identify authority, source route, recruitment responsibility, evidence and technical reader disposition without conflating institutions, domains and routes.
- **Impact:** Missing authorities, duplicated domains, non-recruitment sites or stale routes may be hidden by counts.
- **Dependencies:** Original M1/P4 corpus and authoritative institutional/source discovery.
- **Recommended resolution:** Independently enumerate official sources and reconcile row-by-row against all three populations. Preserve unresolved rows.
- **Acceptance:** Every in-scope authority/source has a stable identity, official source URL, recruitment role decision, route evidence, family/reader disposition and dated verification; exclusions have reasons.

## Finding F-002 — The original 214-authority parser crosswalk is absent

- **Classification:** Source identity / provenance
- **Severity:** CRITICAL
- **Evidence state:** VERIFIED
- **Affected work package:** CF-M5-07
- **Observation:** The carry-forward record cites data/authorities.json with 214 authorities and parser values. That path is absent from the audited recursive tree. The current public/data/jobs/authorities.json contains 268 records and no parser field.
- **Evidence:** docs/m5/M5_CARRY_FORWARD.md follow-up; docs/m5/M5_PROGRESS.md; public/data/jobs/authorities.json; recursive tree at audited SHA.
- **Expected behaviour:** The family assignment must be derived from an authoritative, provenance-backed source or explicitly adjudicated from new evidence.
- **Actual behaviour:** The current 62-row M5 register is reconstructed from P4 readiness data and overlays. M5 records state that 13 family and 2 listing disagreements remain open.
- **Impact:** Parser assignment and family totals cannot be treated as authoritative. The four WordPress profiles and source dispositions do not resolve authority identity mapping.
- **Recommended resolution:** Recover the original file from the correct historical commit/archive or formally replace it through owner-approved row-level adjudication. Do not infer missing assignments from the target totals.
- **Acceptance:** Original file provenance is recovered or a replacement adjudication register records evidence and decision rationale for every disputed row.

## Finding F-003 — The M5 assignment CSV is reconstructed, not authoritative

- **Classification:** Register integrity
- **Severity:** HIGH
- **Evidence state:** VERIFIED
- **Observation:** M5_FAMILY_ASSIGNMENTS.csv has 62 data rows and 23 columns. Its source disposition values include 50 NOT_ASSESSED rows and 12 rows with some form of explicit capture/profile disposition. The family distribution is 25 S3WaaS, 7 WordPress, 14 custom-ASP/JSP, 14 custom-HTML and 2 NIC.
- **Evidence:** docs/m5/M5_FAMILY_ASSIGNMENTS.csv; docs/m5/M5_DECISIONS.md; docs/m5/evidence/register_source/build_register.py.
- **Technical explanation:** The register generator reconstructs rows from P4 readiness and applies evidence-backed overlays. The CSV itself labels the origin and evidence kind. A row with a source disposition is not automatically a verified parser.
- **Impact:** A count of 62 processed rows would overstate actual reader coverage.
- **Acceptance:** Register generator is reproducible; all rows retain reconstructed/authoritative provenance; disposition and reader verification are separate columns and definitions.

## Finding F-004 — P4 readiness is a historical snapshot, not current source health

- **Classification:** Coverage / freshness
- **Severity:** HIGH
- **Evidence state:** VERIFIED
- **Observation:** P4_PARSE_READINESS.md reports 145 hosts: 62 LIST-PARSEABLE, 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND and 16 NEEDS-BROWSER. The file is an undated/historical readiness snapshot, as CF-M5-09 states.
- **Evidence:** docs/m5/evidence/register_source/P4_PARSE_READINESS.md; docs/m5/M5_CARRY_FORWARD.md CF-M5-09.
- **Expected behaviour:** Source availability and route state should be date-stamped and periodically rechecked in the appropriate later runtime.
- **Impact:** Historical reachability or page shape may be mistaken for current status.
- **Acceptance:** Every current source state has a capture timestamp, response status, route, robots disposition and freshness policy.

## Finding F-005 — Alipurduar sample-count conflict

- **Classification:** Source evidence / extraction
- **Severity:** HIGH
- **Evidence state:** VERIFIED
- **Observation:** P4 readiness lists five sample items for alipurduar.gov.in, while the committed S3WaaS fixture s3waas_alipurduar_recruitment.html contains no matching table/items according to the M5 carry-forward and reader record.
- **Evidence:** docs/m5/evidence/register_source/P4_PARSE_READINESS.md; app/jobs/_tests/m5/fixtures/s3waas_alipurduar_recruitment.html; docs/m5/M5_CARRY_FORWARD.md CF-M5-08.
- **Expected behaviour:** A reader profile should be supported by a captured item-bearing listing or an explicit EMPTY-only disposition.
- **Impact:** A historical sample count is not reproduced by the fixture; item-bearing layout is not established.
- **Acceptance:** Capture a current permitted item-bearing listing with independent expected rows, or document an EMPTY-only state with dated evidence.

## Finding F-006 — Bankura pagination declaration conflicts with traversal evidence

- **Classification:** Pagination completeness
- **Severity:** HIGH
- **Evidence state:** VERIFIED
- **Observation:** The Bankura page-one fixture displays “Page - 1 of 42”. The page-two fixture is empty and has no next link. The discovery code follows site-provided next links; it does not synthesize pages from the declared count.
- **Evidence:** app/jobs/_tests/m5/fixtures/s3waas_bankura_recruitment.html; app/jobs/_tests/m5/fixtures/s3waas_bankura_recruitment_page2.html; app/jobs/_watch/discovery.py; docs/m5/M5_CARRY_FORWARD.md CF-M5-19.
- **Expected behaviour:** The reader should report the pages actually traversed and a declared-count discrepancy; it must not claim all 42 pages were read.
- **Actual behaviour:** Discovery ends when the site's own next link is absent. The carry-forward record leaves the cause unresolved.
- **Impact:** The completeness of Bankura's notice listing cannot be asserted.
- **Acceptance:** Explain the discrepancy using source evidence, or explicitly scope the claim to pages actually fetched and keep completeness unverified.

## Finding F-007 — WordPress coverage consists of four verified HTML profiles and three non-reader/open dispositions

- **Classification:** Reader coverage
- **Severity:** HIGH
- **Evidence state:** PARTIALLY VERIFIED
- **Affected work package:** WP-M5.3
- **Observation:** Four HTML profiles are recorded for Calcutta Tramways, SCERTWB, WBSWC Job Opportunities and WBTIDCL Careers. Three other assignments are Anagraha (robots timeout; fail-closed), WBGDRB (P4 route unrelated RRB NTPC content and mixed career category), and WBLLROA (association/document archive, not a verified recruitment feed).
- **Evidence:** docs/m5/evidence/wordpress_host_captures/M5_WORDPRESS_DISPOSITIONS.json; docs/m5/evidence/wordpress_host_captures/run-45478050982/; docs/m5/NEXT_RUN.md.
- **Technical explanation:** Profiles are tied to exact listing URLs; the WBSWC verified route is /documents/job-opportunities/, not the P4 /vacancy/ route. The three open/non-reader dispositions must not be forced into reader coverage.
- **Impact:** Seven rows have dispositions, but only four are verified profiles; the original family assignment remains reconstructed.
- **Acceptance:** Every WordPress assignment has an evidence-backed disposition; every verified profile passes capture-hash and regression tests; no profile is promoted to authority-level adjudication without crosswalk evidence.

## Finding F-008 — WBCSC parser is partial because ASP.NET postback pagination is not traversed

- **Classification:** Reader / pagination
- **Severity:** HIGH
- **Evidence state:** VERIFIED
- **Affected work package:** WP-M5.4, CF-M5-20
- **Observation:** The source-specific parser reads 15 ListView records from captured page 1. The page exposes enabled Next/Last DataPager controls and visible page buttons 2, 3 and 4. The reader records pagination_complete=false, PARTIAL and zero Stage 1 cards.
- **Evidence:** app/jobs/_watch/custom_wbcsc_reader.py; docs/m5/evidence/custom_host_captures/run-45569485098/wbcsc-org-in/route-01.html; docs/m5/evidence/custom_host_captures/M5_CUSTOM_HOST_DISPOSITIONS.json; test_custom_wbcsc_reader.py.
- **Technical explanation:** Further pages require ASP.NET form postback state (ViewState/event validation). The current capture flow uses public GET and does not submit the form.
- **Impact:** Page-one records are not a complete listing; publication is correctly blocked.
- **Acceptance:** Either a deterministic, permitted and tested postback traversal captures every page and verifies terminal state, or WBCSC remains explicitly PARTIAL and non-publishable.

## Finding F-009 — Five of 28 custom assignments have dispositions; no custom reader is verified end-to-end

- **Classification:** Reader coverage
- **Severity:** HIGH
- **Evidence state:** PARTIALLY VERIFIED
- **Affected work package:** WP-M5.4
- **Observation:** The custom disposition ledger records five assignments: WBCSC partial; SHG/WBSCL historical-only; Siliguri Municipal Corporation blocked by cross-origin robots redirect; WBMSC blocked after robots timeout; Bidhannagar P4 route content mismatch. The other 23 reconstructed custom assignments lack source dispositions.
- **Evidence:** docs/m5/evidence/custom_host_captures/M5_CUSTOM_HOST_DISPOSITIONS.json; docs/m5/evidence/custom_host_captures/run-45570508473/CAPTURE_AUDIT.md; docs/m5/evidence/custom_host_captures/run-45579037204-fa005/CAPTURE_AUDIT.md.
- **Impact:** Source disposition progress must not be confused with parser coverage. WBCSC is partial; the remaining four are not current feed readers.
- **Acceptance:** All 28 rows have a dated, evidence-backed source disposition; any claimed reader has complete listing/pagination and fixture tests; blocked/irrelevant/historical rows remain non-publishable.

## Finding F-010 — NIC assignments have no demonstrated reader coverage

- **Classification:** Reader coverage
- **Severity:** HIGH
- **Evidence state:** UNVERIFIED
- **Affected work package:** WP-M5.5
- **Observation:** Two NIC-labelled assignments are present in the reconstructed 62-row register. The inspected M5 code tree contains no NIC-specific reader module.
- **Evidence:** docs/m5/M5_FAMILY_ASSIGNMENTS.csv; app/jobs/_watch/ tree.
- **Impact:** NIC reader coverage cannot be claimed.
- **Acceptance:** Inspect both actual public endpoints; create tested source-specific readers where evidence supports them, otherwise record explicit unsupported/blocked dispositions.

## Finding F-011 — Classifier accuracy lacks an adequate independent labelled sample

- **Classification:** Classification / data quality
- **Severity:** HIGH
- **Evidence state:** VERIFIED
- **Affected work package:** WP-M5.1, CF-M5-12
- **Observation:** The M5 carry-forward record states the initial 17 tests used only four real titles from one listing. The rules are keyword-based and unmatched titles return unclassified. A known ambiguity is recorded for “Amendment of Service Rules” matching the corrigendum rule.
- **Evidence:** docs/m5/M5_CARRY_FORWARD.md CF-M5-12; docs/m5/M5_DECISIONS.md AD-M5-06 through AD-M5-10; app/jobs/_tests/m5/test_classification_cases.py.
- **Impact:** Passing rule tests do not establish precision/recall on the real notice population.
- **Acceptance:** Build a separately labelled, multi-family, multi-kind sample; record title, expected kind, independent source, reviewer agreement, false positives, false negatives and unresolved cases; do not tune against the parser's own outputs.

## Finding F-012 — Stage 1 and Stage 2 are in-memory contracts, not a persistence implementation

- **Classification:** Persistence / data integrity
- **Severity:** CRITICAL
- **Evidence state:** VERIFIED
- **Affected work package:** WP-M5.6, CF-M5-15
- **Observation:** contract.py builds and verifies Stage 1 cards and builds additive Stage 2 enrichment in memory. family_reader.py gates the generation of Stage 1 and Stage 2 arrays. These modules explicitly do not perform persistence, scheduling or writes.
- **Evidence:** app/jobs/_watch/contract.py; app/jobs/_watch/family_reader.py; docs/m5/M5_STAGE2_SCHEMA_RECONCILIATION.md.
- **Impact:** No durable M5 card storage or recovery path is demonstrated.
- **Acceptance:** Owner-approved storage contract, deployed schema inventory, migrations, idempotent integration tests and read-back verification before any live write.

## Finding F-013 — No job_notices DDL was found; deployed schema remains unverified

- **Classification:** Database contract
- **Severity:** CRITICAL
- **Evidence state:** PARTIALLY VERIFIED
- **Affected work package:** WP-M5.6
- **Observation:** The repository SQL inventory defines notifications_posts, sources and feed_items. The schema reconciliation reports no job_notices DDL in the inspected SQL set. The deployed Supabase catalog and migration ledger were not queried.
- **Evidence:** docs/m5/M5_STAGE2_SCHEMA_RECONCILIATION.md; supabase/schema.sql; supabase/step515_liveboard.sql; supabase/migrations/.
- **Expected behaviour:** A clear contract must define immutable source-card storage separately from derived enrichment and user-facing publication.
- **Impact:** It is unsafe to assume the deployed schema or repurpose feed_items.raw.
- **Acceptance:** Read-only catalog/migration inventory; owner-approved Stage 1/Stage 2 schema; RLS and permissions review; no speculative DDL.

## Finding F-014 — Legacy feed-fetcher is not the M5 reader/persistence pipeline

- **Classification:** Integration / architecture
- **Severity:** HIGH
- **Evidence state:** VERIFIED
- **Observation:** supabase/functions/feed-fetcher/index.ts is a separate Deno Edge Function. It uses a hard-coded official-domain whitelist, performs its own extraction/classification/scoring and writes candidates into legacy feed_items. It is not wired to the Python M5 reader contract and does not prove M5 Stage 1/Stage 2 persistence.
- **Evidence:** supabase/functions/feed-fetcher/index.ts; docs/m5/M5_STAGE2_SCHEMA_RECONCILIATION.md.
- **Impact:** A functioning legacy feed path can be mistaken for an operational M5 watch engine.
- **Acceptance:** Architecture and data-flow documentation clearly separates the legacy intake from M5. Any future integration must be designed and tested under an approved contract.

## Finding F-015 — Latest test result is not on the audited HEAD

- **Classification:** Testing / release evidence
- **Severity:** HIGH
- **Evidence state:** VERIFIED
- **Observation:** Run 45579528522 tested commit 5a63b1ec60efd0ba5731af57358a314fe0cf5a8. The audited HEAD 362ca593 is one commit later. GitHub compare shows the intervening commit changes only four M5 documentation files.
- **Evidence:** Workflow run metadata and job log; compare 5a63b1ec...362ca593; docs/m5/M5_PROGRESS.md.
- **Impact:** The result is strong evidence for the implementation at the tested SHA, but it must not be represented as a run on the exact audited HEAD.
- **Acceptance:** Run the required suite on the final M5 code/documentation commit before acceptance and record exact SHA/run.

## Finding F-016 — Offline tests do not prove complete live-source ingestion

- **Classification:** Testing / operational readiness
- **Severity:** HIGH
- **Evidence state:** VERIFIED
- **Observation:** The 211-test suite is explicitly offline and fixture-driven. Separate capture workflows exist, but successful capture workflows do not establish a complete source reader, complete pagination or persisted publication.
- **Evidence:** .github/workflows/m5-reader-tests.yml; docs/m5/evidence; run 45579528522.
- **Impact:** Green CI can coexist with missing authorities, untested routes, incomplete pagination and no persistence.
- **Acceptance:** Maintain separate evidence categories for synthetic fixtures, captured real-source fixtures, live reader verification and end-to-end persisted publication.

## Finding F-017 — Complete notice lifecycle and unattended watch behaviour are not demonstrated in M5

- **Classification:** Operational architecture / scope
- **Severity:** CRITICAL
- **Evidence state:** VERIFIED
- **Observation:** M5 baseline explicitly excludes scheduling/runtime, cadence, deduplication, parent links and correction propagation into later milestones. The Python readers themselves do not schedule, persist or manage lifecycle.
- **Evidence:** docs/m5/M5_BASELINE.md sections F and P; app/jobs/_watch/family_reader.py.
- **Impact:** The intended continuous central live-job experience is not delivered by the M5 reader foundation alone. This is a later milestone dependency, not a reason to silently expand M5.
- **Acceptance:** M5 must accurately hand off to an owner-approved later lifecycle milestone; M6 entry requires M5 acceptance and a separate approved scope.

## Finding F-018 — Existing syllabus completeness register records missing topic coverage

- **Classification:** Examination/syllabus coverage
- **Severity:** CRITICAL
- **Evidence state:** VERIFIED for the CSV contents; UNVERIFIED for full official syllabus completeness
- **Observation:** docs/f1/syllabus_completeness.csv has 35 examination rows. Each row has topics_in_corpus_field = 0 and topics_status = MISSING. docs/f1/F1_VERIFICATION.md records 17 PASS and 18 PARTIAL for per-stage subject checks, with topics missing for 35/35. The verification record says no syllabus work had started.
- **Evidence:** docs/f1/syllabus_completeness.csv; docs/f1/F1_VERIFICATION.md.
- **Impact:** Subject-group names or examination records do not establish topic/subtopic learning coverage. The full official syllabus route and language requirements are not reconciled in this audit.
- **Acceptance:** For each approved examination route and stage, map official source wording to subject/topic/subtopic records, language variants and learning content; keep missing items visible.

## Finding F-023 — All 35 examination records lack an official source_url field

- **Classification:** Examination provenance
- **Severity:** HIGH
- **Evidence state:** VERIFIED
- **Affected work package:** Examination and syllabus audit
- **Observation:** public/data/jobs/exams.json contains 35 examination records. Every record has source_url=null (35/35); all 35 do contain authority_slugs, stages and subjects fields.
- **Evidence:** public/data/jobs/exams.json; docs/f1/F1_VERIFICATION.md; docs/f1/syllabus_completeness.csv.
- **Technical explanation:** Authority association is not a substitute for an official examination notification/scheme/syllabus URL. A null source_url prevents a direct record-level trace to the official examination source.
- **Impact:** The examination catalogue cannot currently demonstrate official source provenance for any of its 35 exam records. Eligibility, stages, subjects and syllabus text require source-by-source verification before being treated as official.
- **Recommended resolution:** Populate official source references only after verifying the exact official examination/scheme/syllabus document for each route; preserve null when no authoritative source is found.
- **Acceptance:** All 35 records have verified official source URLs or an explicit UNVERIFIED/NOT_AVAILABLE status with evidence and owner-approved treatment.

## Finding F-019 — M4 owner authorisation is not M5 owner acceptance

- **Classification:** Governance / milestone control
- **Severity:** HIGH
- **Evidence state:** VERIFIED
- **Observation:** docs/m4/OWNER_ACCEPTANCE.md records M4 owner acceptance with exceptions and authorises M5. docs/m5/M5_BASELINE.md says M5 is authorised and in progress. The M5 baseline states O1–O7 are engineering proposals pending owner confirmation. No M5 owner acceptance record was found in the audited M5 tree.
- **Impact:** Prior milestone approval and CI success cannot be used as M5 acceptance.
- **Acceptance:** Owner confirms/amends M5 exit criteria and records a distinct M5 acceptance decision after final evidence.

## Finding F-020 — Local working-tree status is not observable through remote GitHub inspection

- **Classification:** Audit limitation
- **Severity:** LOW
- **Evidence state:** UNVERIFIED
- **Observation:** GitHub branch/ref/commit APIs establish committed remote state, not the state of any agent's local clone.
- **Impact:** This dossier cannot certify that no uncommitted files existed in a local workstation.
- **Acceptance:** A local operator records git status --short and branch/HEAD before any future local mutation.

## Finding F-021 — Exhaustive official source and examination discovery was not completed

- **Classification:** Scope / completeness
- **Severity:** CRITICAL
- **Evidence state:** UNVERIFIED
- **Observation:** This preservation audit inspected repository inventories and selected source evidence. It did not independently enumerate every relevant department, district, municipality, statutory body, PSU, university, recruitment board or central-government route relevant to the approved product scope.
- **Impact:** The dossier cannot certify that all relevant official sources or examination routes are represented.
- **Acceptance:** A separately approved discovery methodology produces dated official-source evidence and an independently reviewed master inventory.

## Finding F-022 — Current capture evidence is historical and route-specific

- **Classification:** Source freshness / evidence
- **Severity:** MEDIUM
- **Evidence state:** VERIFIED
- **Observation:** Capture manifests record specific URLs, response states, timestamps and hashes. These prove what was captured at those times, not that the route remains unchanged today.
- **Evidence:** WordPress and custom capture manifests under docs/m5/evidence/.
- **Impact:** Profiles must be revalidated when the live source changes; capture date and route identity are material.
- **Acceptance:** Store capture timestamp and hash with every fixture; define later freshness checks and fail-closed drift handling.
