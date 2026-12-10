# Senior Session 470 — B2G-9.3 Jobs API anonymous access and HTTP probe preparation

**Date:** 11 December 2026  
**Workstream:** M5 / B2G-9.3 / F9.3-007, F9.3-010, F9.3-011  
**Status:** READ-ONLY PRODUCTION CATALOGUE AND ROLE SIMULATION COMPLETE; FIRST-PARTY REVIEW BOUNDED; HTTP PROBE PREPARED BUT NOT RUN; 9.3 NOT SEALED.

## 1. Continuity and exact repository state

Continued from Sessions 468–469 on the existing PR #32 branch; no new branch was created.

- Repository: `eduapexia-hub/apexia`.
- PR #32: OPEN / DRAFT / UNMERGED.
- Branch: `senior/b2g93-alert-runtime-truthfulness-2026-12-10`.
- Session 470 starting head: `915dc2839a0a2182490aec9127b4057df9e0b887`.
- Source/workflow candidate at end of Session 470: `42b0f3a663f63349aeb0e65bb105b0c14786da70`.
- Base: PR #31 head `b4f50c6ab5716a1365645298347e6cc46e63145b`.
- New source commits: probe `37c98fc3be2b6ea90ec6b3ba62f5f5d6c528183d`; URL/range regex correction `12fd15db22c89d5007c73af59bca83b617193f7e`; existing workflow integration `42b0f3a663f63349aeb0e65bb105b0c14786da70`.

The prior Session 469 CI run `48635611405` completed both `mail-lifecycle` and `web-regression` successfully on earlier candidate `915dc2839a0a2182490aec9127b4057df9e0b887`. It predates the Session 470 probe changes. GitHub Actions run queries and combined-status lookup for `42b0f3a663f63349aeb0e65bb105b0c14786da70` returned no run/status. Do not carry the old CI pass to the new code.

A separate PR #33 was observed OPEN / DRAFT / UNMERGED, with base branch PR #32 at older SHA `3ed71f8b8981beaf059b885d09873b2b0ae6ea5d` (not the live PR #32 head). Its separate mail-content-safety work was not modified, rebased or merged. Reconcile the PR stack before any future merge.

## 2. New read-only production evidence

The production Supabase project remains active. Read-only PostgreSQL metadata and an explicit role simulation were used; no writes or row payload retrieval occurred.

### Anonymous role row visibility

Within a transaction, the audit performed `SET LOCAL ROLE anon`, selected only counts from the three client-readable Jobs base tables, then rolled back:

| Table | Anonymous role-visible rows |
|---|---:|
| `jobs.job_sources` | 215 |
| `jobs.job_notices` | 7 |
| `jobs.jobs_live_version` | 1 |

These are PostgreSQL role-simulation counts, not HTTP/PostgREST observations. No individual rows were retrieved.

### RLS and policy metadata

All three tables have RLS enabled and FORCE RLS disabled. Both `anon` and `authenticated` have table SELECT privileges.

| Table | SELECT policy | Current source population |
|---|---|---|
| `job_sources` | `USING (true)` | 215 enabled, 0 disabled |
| `job_notices` | `state = 'published'` | 7 currently published rows visible |
| `jobs_live_version` | `USING (true)` | 1 row |

Because all 215 current source rows are enabled, the broad `USING(true)` policy does not currently reveal disabled source rows beyond the set shown by `source_public`. However, that does not make the full table SELECT contract least-privileged.

### Anonymous column privilege metadata

Metadata-only `has_column_privilege` checks confirmed that anon can select:

- `job_sources`: `watch_urls`, `parser`, `egress`, `diag_conclusion`, `diag_at`, `diag_detail`.
- `job_notices`: `memo`, `payload`, `signature`, `source_file`, `stage`.

The full column definitions were inspected, but no values from those columns or any individual source/notice row were queried. This expands F9.3-011 beyond the eight SECURITY DEFINER views and `jobs.search`: the source and notice base tables themselves expose more columns to the simulated anonymous role than the curated public projections need.

The eight view findings and seven anon-executable SECURITY DEFINER function dependencies from Sessions 468–469 remain unchanged. In particular, do not blanket-revoke `is_owner_admin()` or `apexia_current_profile_role()` because catalog dependencies tie them to RLS policy evaluation; preserve trigger functions and their triggers while separately reviewing direct execution.

## 3. First-party consumer inventory

A bounded review of the Jobs application/build path found:

- `app/jobs/pages/search.js` loads static `/jobs/search.json`.
- `app/jobs/_gen/build.mjs` generates that search artifact from the static Jobs corpus/projections.
- `app/jobs/pages/jobs.js` contains page enhancements only; it does not call Supabase or Jobs RPC/views.
- The generic browser Supabase client is used by authentication and public-schema feed paths in the inspected files; no Jobs schema binding or Jobs view/RPC use was found there.
- `supabase/functions/feed-fetcher/index.ts` uses service-role access to public-schema `sources`, `feed_items` and `audit_logs`, not the Jobs schema.

This is a bounded first-party source inventory, not a complete crawl of every external integration. GitHub indexed code search results were incomplete and are not proof of absence. External/partner consumers remain **UNKNOWN**.

## 4. Existing validation-only design evidence

The repository's November 28 B2F validation-only security migration contains a more restrictive pattern:

- replace the source-register `USING(true)` rule with an enabled-source condition;
- revoke broad table grants and use explicit column grants;
- omit operational watch/parser/egress/diagnostic fields from the curated source projection;
- omit notice memo/payload/signature/source-file/stage fields from its curated public projection;
- use `security_invoker=true` public views and preserve explicit RLS/column access.

The migration README explicitly says this SQL is isolated validation-project material, not production-approved. Treat it only as a design reference. It is not the production baseline and must not be replayed.

## 5. Anonymous HTTP probe prepared; not executed

Added:

- `scripts/security/b2g93-jobs-api-anon-http-probe.mjs`
- `.github/workflows/b2g93-jobs-api-anon-http-probe.yml`
- A `jobs-api-anon-http-probe` job in the existing `.github/workflows/b2g93-mail-lifecycle.yml`.

The script:

- reads the existing publishable key fallback from `lib/supabase.ts` and uses it only as the `apikey` header;
- sends no bearer Authorization token;
- uses HEAD/zero-row field-projection requests for the source, notice and view routes;
- uses a unique no-match string for the read-only `jobs.search` RPC check;
- includes a negative-control relation expected to deny anonymous SELECT;
- prints only HTTP/status/count metadata and never prints response row contents or response bodies.

The local execution environment could not resolve the Supabase host (DNS failure), so no direct HTTP request reached production. The exact current candidate has no GitHub Actions run or commit status in the queried records. The workflow/probe is source committed, but it has not run. **No actual HTTP result is claimed.**

A Node syntax check was performed on a locally mirrored copy of the probe source; that check passed. This is syntax-only evidence, not exact-branch CI or HTTP evidence.

## 6. Gate status

| Gate | Status after Session 470 |
|---|---|
| F9.3-007 | **PARTIAL / OPEN** — role/advisor reachability established and first-party review bounded; anonymous HTTP and hostile-path checks not run; external consumers unknown. |
| F9.3-010 | **OPEN** — production migration registry empty; authoritative live schema/migration baseline required before DDL/ACL changes. |
| F9.3-011 | **OPEN** — eight definer views, `jobs.search`, plus direct source/notice base-table column exposure documented; implementation/consumer approval/tests remain. |
| B2G-9.3 overall | **IN PROGRESS / NOT ACCEPTED / NOT SEALED** |
| B2G-9.4 | NOT STARTED |
| M5 | NOT ACCEPTED |
| M6 | CLOSED / NOT ELIGIBLE |

Other 9.3 gates—push unsubscribe/retention, data-rights fulfilment, delivery/runtime truthfulness, responsive/accessibility/device testing, mail lifecycle, retry quota, deployed services, independent review and explicit owner acceptance—remain as previously recorded.

## 7. Actions not taken

No production SQL/DDL/DML, grants/revokes, RLS/policies, function definition/ACL, Data API Exposed Schemas change, deployment, Edge Function/Cron change, provider request/send, user-data access/deletion, secrets change, paid resource, PR merge/close/retarget, branch rewrite or force-push occurred. The role simulation was read-only and rolled back.

## 8. Next actions

1. Obtain an eligible Actions run for the exact probe candidate and review only status/aggregate headers; do not print row data. If the runner cannot reach Supabase, record that blocker without claiming HTTP exposure or security pass.
2. Complete external/partner consumer inventory and obtain owner approval for the intended public/private Jobs API contract.
3. Reconstruct an authoritative production schema/ACL/policy/function baseline because the migration registry remains empty. Generate and validate any future migration via the repository's normal CLI and a disposable clean database; do not replay validation-only SQL.
4. Only after those gates, prepare exact ACL/view/schema changes and request specific owner approval before any production mutation.

**Relay instruction:** always re-fetch the live PR #32 HEAD before the next write. At Session 470 source validation, the source/workflow candidate was `42b0f3a663f63349aeb0e65bb105b0c14786da70`; control-record commits are documentation-only descendants. Preserve PR #33 as a separate older-base draft until its stack is reconciled. Continue B2G-9.3 only; do not start 9.4 or claim M5/M6 acceptance.
