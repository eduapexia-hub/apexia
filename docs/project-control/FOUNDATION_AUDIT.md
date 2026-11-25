# Apexia Jobs — Foundation Audit and Current Findings

**Audit date:** 2026-11-25  
**Repository snapshot:** `jobs/m5-primary-recovery@362ca5939d7d1e3e086837abc5cf0c3972450c0c`  
**Historical independent dossier:** `audit/m5-independent-dossier@55924701ece555411c59841dba9770cd59bc0558`  
**Status:** Working assessment; not final product acceptance.

## 1. Executive assessment

The existing job engine is not starting from zero. It has a static Jobs catalogue, a gold/cream design system, an established authority/exam directory, static generation, a meaningful reader framework and deterministic tests. However, its current data does not substantiate the product promise of a comprehensive one-stop West Bengal government-job source directory or a fully verified competitive-examination catalogue.

The highest-risk defect is not merely a missing parser. It is a mismatch between the conceptual model and the records available: an organisation, its website, a recruitment route, an exam-conducting body, an application portal, an exam and a syllabus are not interchangeable. The current project has pieces of each but no completed, evidence-backed universal crosswalk.

Do not solve this by blindly adding websites, making all authorities look like recruiters, assigning families to hit target numbers or copying coaching-site syllabi into official fields.

## 2. Verified current data observations

### 2.1 Authorities

At the audited development SHA, `public/data/jobs/authorities.json` contains 268 rows with 268 unique slugs. It has 218 distinct non-null host values; 50 rows have a null host and 42 rows have a null `source_url`. Origins are recorded as 214 `corpus`, 40 `named-no-URL` and 14 `research-added`.

The record fields are identity/category/role/contact/source metadata. No parser-family field exists in these records. The current corpus therefore acts as an identity directory, not a complete technical source-reader registry.

The F1 split contains 28 `CONDUCTS` and 240 `PUBLISHES_ONLY`. This is a recorded role split, but does not prove that the 240 residual authorities all publish recruitment notices. Nor does the 28 figure alone prove that all 28 conduct competitive recruitment exams: each role must be supported by the appropriate official evidence and distinct exam records.

### 2.2 Three separate populations

| Population | Count | Correct interpretation |
|---|---:|---|
| Authority identity corpus | 268 | Organisations/portals in the current JSON |
| P4 host-readiness snapshot | 145 | Historical checked hosts with readiness dispositions |
| M5 reader assignments | 62 | Reconstructed P4-derived technical worklist |

Do not merge these counts. The historical original 214-authority parser crosswalk cited in M5 records is absent from the audited branch. The current 62-row assignment register is reconstructed, with 13 family and 2 listing adjudications unresolved.

### 2.3 Competitive examination records

`public/data/jobs/exams.json` contains 35 unique exam records. Every row has `source_url: null`. Stage, subject and post details exist as text fields, but without a record-level official notification/scheme/syllabus link. At least some rows contain multi-variant strings separated by `|`, repeated wording or bundled post groups. Preserve them for comparison; do not mark them official or use them as a complete syllabus tree.

The future exam register must distinguish:
- competitive written examination;
- eligibility test;
- technical/professional selection;
- direct recruitment/merit selection;
- departmental or local recruitment;
- application-only portal;
- recruitment authority vs employer vs exam administrator.

Do not count a vacancy advertisement as a distinct competitive examination unless the selection process supports that designation.

### 2.4 Syllabus handoff

The F1 verification reports 17 PASS and 18 PARTIAL stage/subject checks, and the syllabus completeness file records topic coverage missing for 35/35 exam rows. This is a gap register, not evidence that the official syllabi themselves are blank. Official syllabus text must be captured into a separate syllabus-engine crosswalk by exam/route, cycle, stage and paper. Capture subject/topic/subtopic with exact source page/section; keep editorial teaching expansion separate.

## 3. Official discovery evidence

Official directories provide useful starting populations:
- IGOD West Bengal directories: 53 departments, 23 districts, 21 boards/undertakings and 18 statutory/autonomous bodies (checked via current search results on 2026-11-25).
- WB Government site has two department-index pages whose labels and structure differ; these must be reconciled instead of selecting one list.
- WBSCHE lists state, private, deemed and departmental-purview universities; a separate Banglar Uchchashiksha statistics page gives a category total of 57. University categories and institutional responsibilities must be compared before adding them to the public authority total.

These are discovery indexes only. Some IGOD direct page opens timed out during the audit session, so a new capture must reproduce the count, record each item and verify the linked organisation site. See `evidence/source-discovery/README.md`.

## 4. Existing user-facing job engine

The current build is a generated, static HTML Jobs experience:
- `app/jobs/_gen/build.mjs` reads committed authority/exam/post/register JSON and relationships.
- It validates displayed counts and relational integrity against the Numbers register.
- It builds `/jobs/sites/` (job websites), an exam index, authority pages, exam pages, categories and other generated views.
- The site list already distinguishes bodies associated with exams from the publishes-only remainder.
- The current home has three prominent shelves: bodies that conduct exams, every job website A–Z, and examinations with subjects.
- `app/jobs/pages/jobs.css` and shared token CSS define layout/accessibility; no new front-end framework is required.

The user-facing split requested (all government job websites vs competitive examination jobs) is directionally consistent with the current information architecture but is not yet a clean verified two-tab experience. The current `conducts` group is built using a union of relation links and role strings. It needs data-level adjudication before its count can be marketed as a definitive list of examination-conducting bodies.

**Recommendation:** keep the current pages and yellow/gold palette stable while the data audit runs. After authority/role reconciliation, simplify the landing choices to two plain-language primary entries, and retain direct-recruitment/non-exam routes as a separately labelled subcategory rather than mixing them into competitive exams.

## 5. Reader and data quality

- S3WaaS table reader and pagination discovery exist. Alipurduar sample mismatch and Bankura page-count discrepancy remain.
- WordPress REST and HTML readers exist. Four host profiles are verified; three assignments remain non-reader/open dispositions.
- Custom WBCSC parser extracts 15 page-one rows but detects enabled ASP.NET DataPager controls. It remains partial and emits zero Stage 1 cards until full traversal is proven.
- Five of 28 reconstructed custom assignments have dispositions, but no custom reader is verified end-to-end; 23 remain without dispositions.
- Two NIC assignments are identified; no NIC reader is shown.
- The classifier is explainable and fail-safe, but no independent labelled representative sample establishes accuracy, false positives or false negatives.
- Source captures have date/hash evidence, but current health/freshness is not established by old captures.

## 6. Persistence and operations

Stage 1 and Stage 2 are currently in-memory contracts with checksums. Repository SQL contains a published-card table and a legacy feed path; the audited SQL set has no M5 `job_notices` DDL. The deployed Supabase schema/migration ledger was not queried. The legacy `feed-fetcher` is separate from the M5 Python reader contract. No speculative table, `feed_items.raw` repurposing, live write or migration is authorised.

The existing M5 work covers readers, not a complete unattended production watch lifecycle. Do not claim live polling, publishing, freshness monitoring, retry/recovery or production persistence without the relevant later evidence and approvals.

## 7. Product model to validate before coding

| Layer | Required content |
|---|---|
| All job websites | Verified organisation identity, official website, category, district/coverage, exact recruitment/notice route, direct/competitive role, application route, source check date |
| Competitive exam jobs | Distinct exam route, conducting body, recruiting employer, covered posts, cycle, stages, papers, official scheme/notification URLs |
| Direct recruitment | Non-exam recruitment routes and their official notices, kept out of the competitive-exam count |
| Syllabus handoff | Exam/stage/paper/subject/topic evidence crosswalk for the separate syllabus engine |
| Reader engine | Exact source route, family/profile, pagination proof, extraction behaviour, state and provenance |
| Notice record | Original title/body/date/attachment/source and classification with uncertainty |

## 8. First corrective sequence

1. Merge the project-control bootstrap after owner review.
2. Begin a bounded department-source discovery batch from IGOD and compare both WB Government department indexes against the existing 268 records.
3. Independently reconcile district portals, followed by boards/statutory bodies, local authorities, PSUs and universities.
4. Recover the historical 214 parser/family crosswalk; reconcile all populations row by row.
5. Build the separate exam-route inventory and verify all existing 35 candidates against current official authority pages.
6. Capture official syllabus documents for the separate syllabus engine.
7. Continue M5 reader, pagination, classifier and persistence blockers in dependency order.
8. Perform final regression on the exact candidate SHA and obtain explicit owner acceptance.

No M5 acceptance, M6 start, canonical source data update or production change is implied by this report.
