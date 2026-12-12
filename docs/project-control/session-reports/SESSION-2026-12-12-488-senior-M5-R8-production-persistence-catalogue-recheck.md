# Senior Session 488 — M5 R8 production persistence catalogue recheck

**Date:** 12 December 2026 (Asia/Kolkata)  
**Work ID:** M5-R8-PROD-CATALOG-488  
**Repository / branch:** eduapexia-hub/apexia / senior/b2g93-alert-runtime-truthfulness-2026-12-10  
**PR #32:** OPEN / DRAFT / UNMERGED  
**Starting PR #32 HEAD:** 62631687c1fc43a321ca19a956969e1b8112035b  
**Parent/base:** PR #31 head b4f50c6ab5716a1365645298347e6cc46e63145b  
**Work class:** READ-ONLY PRODUCTION CATALOGUE / DOCUMENTATION ONLY

## 1. Objective and scope

Advance the specific M5 R8 / WP-M5.6 persistence blocker identified in R10 and CF-M5-15. The objective was to establish whether the production database currently contains the dedicated Stage 1 / Stage 2 objects proposed in the repository, and to compare that catalogue to the already owner-approved validation-only migration.

No production or validation DDL/DML was run. No table rows, user records, notices, contact values, credentials, or secret values were queried. Only Supabase project metadata, migration-list metadata, table/column/constraint metadata and PostgreSQL catalog privilege/RLS flags were inspected.

## 2. Production project and migration metadata

Supabase project grpljrehqhauydoxvgwx (apexia Project) reported:
- status ACTIVE_HEALTHY;
- PostgreSQL 17.11.0.018 / engine 17;
- region ap-northeast-2.

The Supabase migration-list operation returned an empty list. This is evidence that the connected migration-history interface currently returns no tracked migrations; it does not prove that no manually created or previously applied objects exist. Production catalogue inspection is therefore necessary and was performed separately.

## 3. Production catalogue — Stage 1 / Stage 2 objects absent

A full-schema table listing (all non-system schemas) and a targeted pg_catalog query looked for:
- public.m5_stage1_cards;
- public.m5_stage2_enrichments;
- any same-named objects in other non-system schemas.

**Neither M5 table was found in the production catalogue.** The production database therefore does not currently match the dedicated Stage 1 / Stage 2 persistence contract used by app/jobs/_watch/persistence.py and the validation-only migration.

The query did find different existing application tables:

| Existing production object | Metadata observed | Why it is not the M5 Stage 1 / Stage 2 contract |
|---|---|---|
| public.notifications_posts | Published/display card model; columns include slug, titles/body, vacancy/application/exam dates, source_url, notification_no, published_date, last_verified_at, status and display/ranking fields; RLS enabled. | Published/display model. It lacks the complete immutable capture manifest, original source labels, attachment resolution state, reader limitations, source-native fields and Stage 1 checksum identity. |
| public.sources | Legacy source registry: URL/type/exam scope/polling/enablement/last-check/hash/status; RLS enabled. | Operational source registry, not per-notice source-verbatim cards or versioned enrichments. |
| public.feed_items | Legacy intake inbox; normalized notice fields, dedup_key, raw JSONB and source relation; RLS enabled. | The raw JSONB column has not been approved or defined as the immutable M5 Stage 1 contract. The existing feed-fetcher does not build or persist the M5 Python Stage 1/Stage 2 objects. |
| jobs.job_notices | Separate Jobs-schema table; columns include title, memo, href, start/end dates, state/stage, payload, signature, source_file, source_url, snapshot_at and authority/parent metadata; RLS enabled, FORCE RLS false, owner postgres; anon and authenticated have SELECT privilege. | Existing Jobs operational/API table, not the dedicated M5 immutable Stage 1 store or additive Stage 2 relation. Reusing or mutating it would also intersect the separate F9.3-007/F9.3-011 Jobs API/security contract. |

The metadata query returned anon_select=true and authenticated_select=true for jobs.job_notices and the three public legacy relations listed above. RLS was enabled on all four; FORCE RLS was false. These are permission facts from catalog metadata, not evidence that row payloads were retrieved. No row contents were selected.

**No existing table is approved as a substitute.** In particular, do not repurpose public.feed_items.raw, alter public.notifications_posts, or retrofit jobs.job_notices to satisfy M5 persistence.

## 4. Validation-only migration — historical evidence and current limitation

The repository contains:
- migration: supabase/migrations/20261129125309_m5_stage1_stage2_persistence.sql;
- Git blob: fcb513e5ca4c039d5091a82a0fd04db031dbedaf;
- historical report: Session 31, Git blob aceaf3ffa04fdb5a6708dabc9355811c5e7073a0.

The migration header explicitly says **Validation project only**. Session 31 records that on 29 November 2026:
- the owner approved Option A for validation implementation only;
- the migration was applied to the separate apexia-b2f-validation project (ref pvrkpqtajiitmogvorwz);
- the prior eight recovered validation migrations were present immediately before it;
- Stage 1/Stage 2 tables, checks, foreign key, immutability triggers and RLS were created;
- anon/authenticated table access was denied; service_role SQL-context insert/read succeeded; UPDATE/DELETE were denied by grants/triggers;
- synthetic test rows were removed after validation, leaving both tables with zero rows;
- production was not modified.

That is historical validation-project SQL evidence, not current production evidence or production authority.

A fresh read-only query to the validation project returned “Database is possibly not accessible at the moment.” The connector did not provide current validation-project catalogue or migration output, and the same query was not retried. Accordingly, the Session 31 result is preserved as historical evidence only; current live validation-project state is NOT RECHECKED.

## 5. Application compatibility assessment

The application adapter app/jobs/_watch/persistence.py (blob ec1c1a56ac72984b1f881a09d061f4942453c028):
- is server-only and requires SUPABASE_URL plus SUPABASE_SERVICE_ROLE_KEY from a trusted server environment;
- targets m5_stage1_cards and m5_stage2_enrichments;
- validates Stage 1 checksum and deterministic Stage 2 equality;
- sends all Stage 1 inserts/read-backs before Stage 2 inserts/read-backs;
- uses idempotent conflict handling and exact read-back checks.

Because neither target table exists in the live production catalogue, this adapter is **not production-compatible today**. No production write was attempted. The module is not proven as an end-to-end deployed server writer; Session 31 expressly left actual validation PostgREST invocation and runtime wiring open, and its tests were authored as offline fake-persister tests.

Session 487 also recorded that fake-REST tests demonstrate a sequential partial-write window: a failed/lost Stage 2 response can leave all Stage 1 rows plus only part of Stage 2 persisted until an idempotent retry. This behavior is not a DB transaction or atomic-batch guarantee.

## 6. R8 / WP-M5.6 disposition

| Gate | Session 488 disposition |
|---|---|
| Read-only production table/schema inventory | **COMPLETED WITH QUALIFICATION** — production catalogue and migration-list interface checked; M5 target tables absent. |
| Production migration baseline | **OPEN / BLOCKED** — migration list empty; no authoritative production migration mapping recovered. |
| Owner-approved Stage 1 / Stage 2 contract for production | **OPEN** — 29-Nov owner approval is validation-only, not production approval. |
| Production-compatible persistence schema | **NOT PRESENT** — neither M5 target table exists in production. |
| Real production-compatible writer/read-back | **NOT RUN / NOT IMPLEMENTED** — no production write attempted; adapter targets absent tables. |
| Validation-project current state | **NOT RECHECKED** — read-only database connector reported possibly inaccessible; historical Session 31 evidence retained. |
| Backup / restore / rollback | **OPEN** — prior Session 26 and CF-M5-15 requirements remain; no new backup/restore/rollback evidence was created. |

R8 therefore remains **BLOCKED / NOT ACCEPTED**. Session 488 closes only the current production catalogue uncertainty: the proposed dedicated M5 persistence tables are absent. It does not authorize a migration or close the R8 acceptance gate.

## 7. Safety and non-actions

- No production SQL DDL/DML, migration apply, table creation, grant/revoke, RLS/policy, function/trigger, schema/API exposure, deployment or configuration change.
- No validation-project mutation; no retry after the validation database endpoint was unavailable.
- No secrets or publishable/service-role keys retrieved, printed, changed or reused.
- No row-level table data, contact values, user data or notice payloads were read.
- No new Supabase project/branch/resource, paid service or billing change.
- No application, test, fixture, workflow or migration source changed.
- No PR merge/close/rebase/retarget/force-push and no milestone acceptance.

## 8. Next action

Keep WP-M5.6/R8 blocked. The owner must separately approve a production persistence contract and scope before any production migration is prepared for execution. Before that, recover and validate the authoritative production schema/migration baseline, preserve the existing Jobs API and legacy notice/feed models, define the immutable Stage 1 / append-only Stage 2 security and failure/recovery behavior, and complete the required backup/restore/rollback plan. The validation-only migration must not be replayed into production.

M5 remains NOT ACCEPTED. M6 remains CLOSED / NOT ELIGIBLE.


## 9. Publication and fetch-back

- Grouped Session488 documentation commit: 5031e68965dd7c8fc710c4e79aa08f6eae5db3c5.
- This report was fetched back from the published PR #32 branch; report blob at that publication: 030ba54bb9bc2de77ab1c1a6d19bde3d0cc16f4b.
- The project-control current state, M5 schema reconciliation addendum, Session486 R10 ledger addendum, blockers, WORK_REGISTER.csv, Session log and report archive index were also fetched back.
- WORK_REGISTER.csv fetch-back parsed all 244 populated data rows to 11 columns. Four historical duplicate Work IDs remain preserved and catalogued in IDENTIFIER_COLLISIONS.md; the new Session488 work ID is unique.
- Subsequent documentation-only navigation commit 9585e34d581ebaddcd6c8a6a1f499eb4f67ea7ad added Session487/488 entries to EVIDENCE_INDEX.md, ACCEPTANCE_GATES.md and README.md; all three files were fetched back and checked for both session entries.
