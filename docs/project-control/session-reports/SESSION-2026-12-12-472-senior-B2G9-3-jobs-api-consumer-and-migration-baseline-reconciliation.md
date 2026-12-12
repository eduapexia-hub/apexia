# Senior Session 472 — Jobs API consumer and production migration-baseline reconciliation

**Date:** 12 December 2026  
**Work ID:** `B2G9-3-JOBS-API-472`  
**Workstream:** M5 / B2G-9.3 / F9.3-007, F9.3-010, F9.3-011  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g93-alert-runtime-truthfulness-2026-12-10`  
**PR #32:** OPEN / DRAFT / UNMERGED  
**Starting PR #32 HEAD:** `0eca60ea4db8ad2d30570bb61f3da74bf42e7f1d`  
**Main report/control commit:** `1ef2034357a5a6d6fba87369f3aa9a55bc9c7f07`  
**Checkpoint-alignment commits:** `79e732bc851fdb7d616e7bfd3e6deaac368eec28`, `9181133e96bb27ed1cb1ccbca8e0c8ad35c06ca5`  
**Handover:** re-fetch live PR #32 HEAD before any subsequent write.  
**PR #32 base:** `b4f50c6ab5716a1365645298347e6cc46e63145b`  
**PR #33:** OPEN / DRAFT / UNMERGED; old base `3ed71f8b8981beaf059b885d09873b2b0ae6ea5d`; not changed.

## 1. Continuity and frozen scope

Continued from Session 471 without repeating its successful HTTP probe or earlier product/semantic work. Reused the exact candidate probe evidence at source SHA `57337afe570dbbb036b3dd84ecc20cf457a06170`, Actions run `48949985733`, and compared that source SHA with pre-session PR #32 HEAD `0eca60ea4db8ad2d30570bb61f3da74bf42e7f1d`. Four intervening commits touched only project-control/report documentation (10 files); no application, test, fixture, workflow or build input changed. Session 472 then published grouped docs commit `1ef2034357a5a6d6fba87369f3aa9a55bc9c7f07`; compare `0eca60ea4db8ad2d30570bb61f3da74bf42e7f1d`...`1ef2034357a5a6d6fba87369f3aa9a55bc9c7f07` confirms one docs-only commit and no executable input change. Two later checkpoint/relay alignment commits `79e732bc851fdb7d616e7bfd3e6deaac368eec28` and `9181133e96bb27ed1cb1ccbca8e0c8ad35c06ca5` are documentation-only; compare from tested source SHA to relay checkpoint `9181133e96bb27ed1cb1ccbca8e0c8ad35c06ca5` lists seven documentation/report commits and no executable paths. The passing probe remains applicable. No second probe run was needed.

Frozen work: complete a bounded Jobs API consumer/dependency disposition; reconcile current production catalogue and migration-history evidence; update the least-privilege decision package. No broad semantic, syllabus, authority or route audit was reopened.

## 2. Jobs API consumer/dependency disposition

### First-party application

- `app/jobs/pages/search.js` fetches `/jobs/search.json` and `/jobs/search-terms.json` with `credentials: "omit"`; it does not call PostgREST or `jobs.search`.
- `app/jobs/_gen/build.mjs` creates those static JSON artifacts from committed Jobs data and relation files; generated result links target static Jobs pages.
- The prior bounded Sessions 468–470 source review found no first-party Jobs page/build path using the eight database views or `jobs.search`. The current branch's key search and build files were re-fetched and agree with that result.
- The checked `lib`/feed/Auth paths documented in the preceding reviews are not evidence of a Jobs-schema consumer.

**Disposition:** First-party browser Jobs search does not require the currently exposed Jobs Data API. Static artifact compatibility is the current application contract.

### Organisation / external consumers

- The installed `eduapexia-hub` repositories visible in this GitHub connection are `apexia` and `agent-toolkit`.
- `agent-toolkit` is a local developer-tooling repository; its README describes document/media/browser/repository inspection utilities, not a Jobs REST/API integration.
- GitHub code-search indexing is unavailable for both private repositories (`is_code_search_indexed=false`). Empty code-search results are therefore **not** proof of no consumers.
- No external partner/customer integration register, API access log or named external consumer list was available in the inspected repository/control centre.

**External/partner consumers remain UNKNOWN.** Do not describe the API as unused globally or claim that all consumers have been found.

## 3. Production catalogue revalidation — read-only

Supabase project metadata: `grpljrehqhauydoxvgwx`, ACTIVE_HEALTHY, PostgreSQL 17.11. No credentials, secrets, user values, endpoints, recipient values or application row contents were queried. Queries were limited to catalogue metadata, grants, policies, function/trigger definitions and schema-presence checks.

### Jobs relations and grants

- Current `public` + `jobs` catalogue query returned 54 application relations, 9 application functions and 45 RLS policies.
- The Jobs schema contains 19 base tables and 8 views. RLS is enabled on all 19 base tables.
- Direct anon/authenticated SELECT exists on exactly three Jobs base tables: `jobs.job_sources`, `jobs.job_notices` and `jobs.jobs_live_version`. The other 16 Jobs base tables do not grant client SELECT.
- All eight legacy views are postgres-owned, have no `security_invoker=true` reloption (catalogue `reloptions` is NULL), and grant SELECT to anon/authenticated:
  `authority_public`, `exam_public`, `notice_public`, `post_public`, `register_public`, `source_public`, `vacancy_public`, `watch_public`.
- Three client SELECT RLS policies exist on the direct base tables: `job_sources` (`true`), `job_notices` (`state = 'published'`) and `jobs_live_version` (`true`). No client SELECT grant was found on `jobs.watch_config`.

### Confirmed HTTP surface and limitations

Session 471 Actions `48949985733` remains the exact row-free HTTP proof: nine tested anonymous routes/projections returned HTTP 200, and the restricted `jobs.watch_config` negative control returned HTTP 401. Relations used HEAD + `limit=0`; the RPC used a unique no-match query and verified an empty array. It proved reachability of the tested routes/field projections, not the return of sensitive values, a breach, a write path or a complete hostile-path assessment.

View definitions include internal fields, including `authority_public.contact/notes`, `notice_public.memo`, `source_public.watch_urls/parser` and `watch_public.methods/tls_profile/deep_links/district_path`. The direct base-table grants expose all selectable columns at the relation privilege layer; prior catalog review identified operational source and notice columns. The corrected HTTP probe tested selected sensitive/internal column projections using zero-row HEAD checks only.

### Functions and trigger dependencies

- `jobs.search(q text)` is SECURITY DEFINER, uses `search_path=jobs, pg_temp`, and is executable by anon/authenticated. The exact anonymous no-match HTTP call returned HTTP 200 with an empty array.
- Six public SECURITY DEFINER functions are executable by anon/authenticated: `apexia_current_profile_role()`, `handle_new_user()`, `is_owner_admin()`, `mail_sent_today()`, `prevent_profile_role_escalation()` and `push_sub_count()`. Do not blanket-revoke policy helpers: `is_owner_admin()` and `apexia_current_profile_role()` are referenced by RLS policy logic.
- Trigger-only dependencies were verified: `handle_new_user()` on `auth.users`; `prevent_profile_role_escalation()` on `public.profiles`; `jobs.bump_live_version()` on `jobs.job_notices`; and `public.touch_syllabus_map()` on `public.syllabus_map`.
- `jobs.bump_live_version()` and `public.touch_syllabus_map()` are SECURITY INVOKER but anon/auth EXECUTE currently resolves true; neither function has a fixed function `search_path` setting. Preserve their triggers and test trigger execution before changing direct EXECUTE/search_path posture.

### Separate service-owned public tables

`public.mail_log`, `public.push_log` and `public.push_subscriptions` have RLS enabled and no policies. Catalogue role grants list broad anon/authenticated table privileges (including SELECT/INSERT/UPDATE/DELETE/TRUNCATE/REFERENCES/TRIGGER), while RLS denies row access in the absence of policies. This is an excessive ACL configuration requiring remediation review; it is **not** evidence that an anonymous PostgREST write or row disclosure succeeded. No hostile write request was sent in this session.

## 4. Reconciled API architecture decision — still not owner-approved

Two prior design records differ:

1. `docs/project-control/B2F_PRODUCTION_SECURITY_COMPATIBILITY_REMEDIATION_PLAN.md` (Session 34, revision 2) favors a compatibility-oriented contract: revoke the unsafe legacy views, introduce curated `security_invoker` public views with explicit safe columns/RLS, retain a bounded SECURITY INVOKER `jobs.search` only if needed, and restrict the operational tables/functions. That design is based on a validation-only migration chain and is not production-approved.
2. `JOBS_DATA_API_LEAST_PRIVILEGE_DESIGN.md` (Session 469) favors taking `jobs` out of the public Data API and continuing first-party static `/jobs/search.json`, with no database API unless a real consumer is evidenced.

The owner decision register contains no specific decision selecting either Jobs API contract. Session 472 therefore does not silently promote either design to an owner decision.

**Two viable target choices remain:**

- **Private Jobs schema / static-only:** if the owner confirms there are no supported external Jobs API consumers, remove `jobs` from the exposed Data API schema and revoke anon/auth access to Jobs relations/RPCs, retaining static generated artifacts.
- **Curated public API:** if an external consumer is confirmed or a supported API is a product requirement, retain only an explicitly versioned, curated `security_invoker` API contract, safe columns and publication policies; deny legacy owner-privileged views and operational source/watch configuration; make any retained search routine bounded and invoker-based.

Both paths require authoritative baseline recovery, exact dependency review, tests, rollback/recovery planning and a separate specific owner approval before production DDL/ACL/Data API settings change. External/partner consumers remain UNKNOWN.

## 5. Production migration baseline — confirmed blocker

- Supabase `list_migrations` returned an empty list.
- `to_regclass('supabase_migrations.schema_migrations')` returned false: the production migration-history table is absent.
- A fresh production presence check confirmed absent: `public.mail_log.last_attempt_at`, `public.reserve_mail_daily_slot`, `public.push_rate_limits` and `public.consume_push_rate_limit`.
- The repository contains 15 SQL files under `supabase/migrations/`: two 6-Nov security files, eleven B2F recovery/validation archive files, and two 10-Dec B2G-9.3 source candidates. The B2F recovery README explicitly says the archived validation chain is not an approved production chain. The 28-Nov schema-only reconstruction was captured from production catalogue metadata but explicitly is **not** a reconstructed historical chain. The 10-Dec mail/push files are source candidates only.
- `supabase/schema.sql` is an earlier “Production Schema v1” file, not a complete current production baseline.

**Disposition:** F9.3-010 remains OPEN and is a hard prerequisite for production DDL/ACL/Data API changes. Do not replay the 28-Nov snapshot, the validation chain or the hand-authored candidates. No attempt was made to create a migration registry, stamp a baseline or run CLI `db pull` in this session. The repository tree has no `supabase/config.toml`, and this session had no local linked CLI checkout to safely execute and compare a fresh baseline.

## 6. Gate disposition

| Gate | Session 472 disposition |
|---|---|
| F9.3-007 | Anonymous route/field reachability CONFIRMED by exact row-free HTTP probe; security acceptance and hostile-path assessment OPEN. |
| F9.3-010 | OPEN; production migration registry absent; DDL blocked. |
| F9.3-011 | OPEN; eight legacy views, three Jobs base-table grants, `jobs.search`, trigger-function EXECUTE and public mail/push ACLs require object-by-object disposition. |
| F9.3-003 / 008 / 009 | Prior source candidates and CI evidence retained; production push/mail deployment, clean-Postgres/concurrency and baseline gates remain open. |
| F9.3-004 / 006 | Data-rights fulfilment and manual accessibility/device validation remain open. |

B2G-9.3 remains **IN PROGRESS / NOT ACCEPTED / NOT SEALED**. B2G-9.4 remains NOT STARTED. M5 remains NOT ACCEPTED. M6 remains CLOSED / NOT ELIGIBLE. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.

## 7. Changes, validation and non-actions

This is a documentation/control-centre session only. No application source, test, fixture, workflow or SQL file was changed. No production SQL/DDL/DML, migration, grant/revoke, RLS/policy, Data API setting, Edge Function, Cron, provider, user data, secret, billing, deployment or PR lifecycle mutation was performed. PR #32 remains OPEN/DRAFT/UNMERGED; PR #33 was left untouched.

Because application/workflow inputs did not change, no Actions rerun was required. Prior exact-SHA evidence is reused as stated above. The control-document fetch-back and compare are the relevant verification.

## 8. Next action

Complete the owner-facing Jobs API contract disposition (private/static-only versus curated public API) using the external-consumer evidence register. In parallel, prepare a production-specific baseline recovery manifest from live catalogue metadata plus the 28-Nov snapshot and two original 6-Nov migrations, preserving unresolved provenance. Only after the baseline is authoritative should the selected least-privilege migration/rollback package be generated through the normal Supabase CLI workflow, validated on clean PostgreSQL 17 and presented for separate production approval.
