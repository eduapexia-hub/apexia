# Senior Session 73 — B2G-1 Data Foundation Inventory

**Date:** 2026-12-01  
**Task:** Begin B2G-1 using owner-adopted Jobs Grand Blueprint  
**Starting ref/SHA:** `senior/b2g-0-blueprint-reconciliation-2026-12-01` @ `dde24f8b209dec363d58554e3f36ebb09cbfcfde`  
**Working branch:** `senior/b2g-1-data-foundation-2026-12-01`

## Operating protocol and sources

Re-read `ApexJobMasterGPT.md` and the owner-supplied 13-page *05 — Grand Blueprint: The APEXIA Jobs Universe*. The blueprint M1 data foundation requires authority/exam/post/vacancy structures and a traceable, queryable mapping; it also states 218 unique official hosts, 55 exam rows/38 distinct exams, and post-level designation → department → recruiting authority → exam → qualification → selection relations. Those blueprint counts remain source assertions, not reconciled repository counts.

Verified B2G-0 branch HEAD `dde24f8b209dec363d58554e3f36ebb09cbfcfde`; created this isolated B2G-1 branch from it. Inspected the current canonical JSON/CSV files, relationship export, generator, feed generator, historical post reconciliation and project-control roadmap.

## Exact observations

- Authorities JSON: 268 rows; CSV mirror present.
- Exams JSON: 35 rows; every record's `source_url` is null per the current project-control record and spot inspection; stages/subjects/posts are packed free text.
- Posts JSON: 348 rows; sparse fields include slug/name/group_code/department_slug/source_url; spot examples show null source URL and group/department.
- Registers JSON: 4 registers; totals, named counts and member arrays need denominator semantics.
- Relations metadata: 50 DB departments vs public withheld; 238 post_department DB edges; 380 authority_post; 145 exam_post; 59 exam_authority; 70 register_member; 7 vacancies; 7 notices; 7 notice_vacancy; 0 vacancy_post; 268 authority_contact; 14 research_added_evidence.
- Notices JSON: 7 public rows. Vacancy data is held in `relations.vacancy[]`; `public/data/jobs/vacancies.json` is absent (404), while `vacancies.csv` is present as an exported CSV.
- Generator explicitly withholds departments and post_department due count mismatch (DB 50 vs NUMBERS 46 vs previous handover 47); it checks selected counts, relations and dangling endpoints but not factual source correctness.
- Historical post export contains richer provenance-like fields but is a historical evidence artifact, not the current public contract.
- Notice slug may collide after truncation; build code uses unique notice_key rather than slug for joins.

## Findings

Ten findings F-01…F-10 are recorded in `docs/b2g/B2G-1_DATA_FOUNDATION_FINDINGS.csv`. Major risks: authority/host/route conflation; weak first-class provenance/trust evidence; source-less free-text exams; sparse post provenance; vacancy-post links absent; notice identity differences; packed authority roles; register denominator ambiguity; incomplete semantic validators; withheld department mismatch.

## Work performed

Created:
- `docs/b2g/B2G-1_DATA_FOUNDATION_RECONCILIATION.md`
- `docs/b2g/B2G-1_DATA_FOUNDATION_FINDINGS.csv`
- `docs/b2g/B2G-1_ACCEPTANCE_PLAN.md`
- this session report.

No canonical dataset, app code, schema, database, secrets, CI workflow, billing or production changes. No Actions run. No tests run because this slice only inventories and specifies the data contract; offline validators are a required B2G-1 deliverable and are not yet implemented.

## Current disposition and next action

**B2G-1: IN PROGRESS, not sealed.** Initial inventory and target logical contract are documented; row-level identity/edge reconciliation, source provenance audit, schema/version plan and offline validators remain. Next senior action: inspect the entire current relations and source artifacts, implement read-only offline deterministic validators on this isolated branch, run them against exact candidate data, and record findings. Do not modify canonical data or unhide departments. B2F G-11 remains DEFERRED / OPEN / NOT SEALED; B2F/M5 remain unaccepted.

## Additional read-only integrity scan

A full-array scan of the exact B2G-0 source snapshot was performed after the initial inventory:
- No duplicate authority/exam/post/register/vacancy slugs or notice keys.
- No dangling endpoints across authority_post (380), exam_post (145), exam_authority (59), register_member (70), or notice_vacancy (7).
- Missing values: authorities host 50/268, source_url 42/268; exams source_url 35/35; posts source_url 348/348, group_code 234/348, department_slug 133/348.
- Vacancy_post links: 0; observed vacancy kinds include panel, application-window and cancellation.
This scan is diagnostic only; it does not prove completeness or factual correctness and is not a reusable committed validator.
