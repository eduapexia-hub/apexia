# B2F Production Security Compatibility and Remediation Plan

**Revision:** 2 — Session 34 supersedes Session 33's initial broad-revocation recommendation  
**Status:** DESIGN / READ-ONLY INVESTIGATION — NOT A PRODUCTION CHANGE APPROVAL  
**Date:** 2026-11-29 (Asia/Kolkata)  
**Production project:** `grpljrehqhauydoxvgwx`  
**Validation project:** `pvrkpqtajiitmogvorwz`  
**Candidate branch:** `senior/m5-b2f-acceptance-2026-11-29`

## Executive decision

The production exposure is real and broader than the eight SECURITY DEFINER views: three Jobs base tables and three service-only public tables also grant direct client privileges. However, the validation project already contains a more complete and compatibility-preserving B2F remediation candidate than Session 33's initial proposal.

**Use the already-applied validation migration chain as the primary reference design; do not simply revoke all Jobs API access.** The validation design:
- converts the eight legacy Jobs views to `security_invoker=true` and removes client SELECT from those old view names;
- exposes seven new, curated `*_public_v2` views with explicit grants;
- grants only selected public columns on Jobs base tables, excluding contact/notes, raw notice payload/signature and internal source watch/parser/egress/diagnostic fields;
- adds explicit RLS policies for the public fields;
- changes `jobs.search(text)` to SECURITY INVOKER while retaining its safe anon/authenticated search contract;
- converts operational count functions to guarded SECURITY INVOKER functions and keeps them available to authenticated owner and service_role callers;
- retains `is_owner_admin()` as a SECURITY DEFINER helper for authenticated owner policies, while removing anon execution;
- removes direct client execution from trigger functions while preserving their attached triggers;
- revokes client access to internal mail/push tables while preserving service_role operations.

**One policy defect in the validation candidate must be fixed before it is copied to production:** `public.resources_public_read` still targets anon and authenticated while its expression calls `is_owner_admin()`. Anon EXECUTE on that helper is revoked. The validation `resources` table currently has zero rows, so this interaction has not been runtime-tested. Split this policy into an anon published-only policy and an authenticated published-or-owner policy before production approval.

Session 33's initial suggestion to revoke every Jobs view/base-table client grant and revoke `jobs.search` is superseded by this revision. Preserve the curated versioned public API from validation where it is needed; never restore the old unfiltered view/table grants.

## 1. Production exposure confirmed (read-only)

### 1.1 Eight legacy SECURITY DEFINER views

Production has eight `jobs.*_public` views owned by postgres, granting SELECT to anon/authenticated, without `security_invoker=true`:
`authority_public`, `exam_public`, `notice_public`, `post_public`, `register_public`, `source_public`, `vacancy_public`, `watch_public`.

- `authority_public` includes `contact` and `notes`. Session 30's anon probe returned 268 rows with non-null values in both columns; values were not retrieved or recorded.
- `source_public` includes `watch_urls` and `parser`.
- `watch_public` includes `methods`, `tls_profile`, `deep_links` and `district_path`.
- `notice_public` includes `memo`.

### 1.2 Three directly readable Jobs base tables

Production also grants anon/authenticated SELECT on these RLS-enabled base tables:

| Table | Current policy | Sensitive/internal columns included in full-row SELECT |
|---|---|---|
| `jobs.job_notices` | `state = 'published'` | `payload`, `signature`, `source_file`, origin/corpus/lifecycle metadata |
| `jobs.job_sources` | `true` | `watch_urls`, `parser`, `egress`, diagnostics and provenance |
| `jobs.jobs_live_version` | `true` | Version and update timestamp only |

The other 16 Jobs base tables have RLS enabled and no anon/authenticated SELECT grants. Their deny-by-default posture is intentional; do not add generic policies.

### 1.3 Other public-schema client grants

Production has RLS enabled with no policies on `public.mail_log`, `public.push_log` and `public.push_subscriptions`, but anon/authenticated currently hold SELECT, INSERT and UPDATE privileges. These are service-role operational stores used by the mail/push Edge Functions. `apexia_editorial_blueprint_upload_chunks` is already service_role-only.

### 1.4 SECURITY DEFINER functions

Production advisor reports seven functions callable by anon and seven by authenticated:
- `jobs.search(text)`
- `public.apexia_current_profile_role()`
- `public.is_owner_admin()`
- `public.mail_sent_today()`
- `public.push_sub_count()`
- `public.handle_new_user()`
- `public.prevent_profile_role_escalation()`

The last two are trigger functions attached to `auth.users` and `public.profiles`, not ordinary application RPCs. Preserve the triggers and remove unnecessary direct EXECUTE.

## 2. Validation remediation candidate — applied and freshly verified

The following SQL migrations exist in the PR #12 branch and are recorded in the validation project's migration ledger. They were applied to the isolated validation project only; production has not received them:

1. `20261128184501_b2f_staging_security_remediation_20261128.sql`
2. `20261128184614_b2f_staging_runtime_guard_fix_20261128.sql`
3. `20261128184823_b2f_staging_invoker_functions_20261128.sql`
4. `20261128185039_b2f_staging_rls_initplan_optimization_20261128.sql`
5. `20261128185710_b2f_staging_jobs_sequence_revoke_20261128.sql`

### 2.1 Jobs API target state

Fresh validation catalog snapshot:
- Eight original `*_public` views are `security_invoker=true` but anon/authenticated SELECT is revoked.
- Seven curated `*_public_v2` views are `security_invoker=true` and grant SELECT to anon/authenticated:
  `authority_public_v2`, `exam_public_v2`, `notice_public_v2`, `post_public_v2`, `register_public_v2`, `source_public_v2`, `vacancy_public_v2`.
- No `watch_public_v2` exists; watch configuration remains internal.
- Column-level privileges are limited. Fresh checks confirmed:
  - `authority.name` is selectable; `authority.contact` and `authority.notes` are not.
  - `job_notices.title` is selectable; `payload` and `signature` are not.
  - `job_sources.name` is selectable; `watch_urls`, `parser`, `egress` and `diag_detail` are not.
  - `jobs_live_version.version` is selectable.
- RLS policies restrict authority, published notices and enabled sources; explicit policies cover public exam/post/register/register-member/vacancy reads.
- `jobs.search(text)` is SECURITY INVOKER, fixed to `search_path=jobs, pg_temp`, and remains executable by anon/authenticated. This preserves a curated public search RPC without definer privileges.

This is more compatible than removing the entire Jobs API and safer than converting the original views while granting full-row base-table access.

### 2.2 Function target state

Fresh validation catalog snapshot:
| Function | Security mode | anon EXECUTE | authenticated EXECUTE | service_role EXECUTE |
|---|---|---:|---:|---:|
| `jobs.search(text)` | INVOKER | Yes | Yes | No |
| `public.apexia_current_profile_role()` | INVOKER | No | Yes | Yes |
| `public.is_owner_admin()` | DEFINER | No | Yes | Yes |
| `public.mail_sent_today()` | INVOKER + explicit owner/service guard | No | Yes | Yes |
| `public.push_sub_count()` | INVOKER + explicit owner/service guard | No | Yes | Yes |
| `public.handle_new_user()` | DEFINER trigger | No | No | No |
| `public.prevent_profile_role_escalation()` | DEFINER trigger | No | No | No |

The mail/push count functions are deliberately retained for authenticated owner and service_role callers. The mail Edge Function calls `mail_sent_today()` using a service-role client. Do not revoke authenticated EXECUTE without checking the owner dashboard and the column-level owner policies.

The owner helper remains SECURITY DEFINER because it reads profiles to enforce owner-only RLS policies. It is callable by authenticated users only (plus service_role); the security advisor's one remaining authenticated warning is an intentional policy-helper dependency, not automatically a defect.

### 2.3 Service-only operational tables

Validation has revoked anon/authenticated table privileges on `mail_log`, `push_log` and `push_subscriptions`; service_role access remains. Authenticated owner-count access is provided only through:
- column-level SELECT on `mail_log(status, created_at)` plus an authenticated owner-only RLS policy;
- column-level SELECT on `push_subscriptions(alerts)` plus an authenticated owner-only RLS policy;
- guarded invoker count functions.

`push_log` remains service_role-only. Public subscribe/heartbeat requests are mediated by `push-lifeline`, which uses its server-side service-role client.

### 2.4 Default privileges

Production and validation already have Jobs-schema default privileges restricted to service_role for tables/sequences. Validation's postgres-owned public-schema default privileges were narrowed to service_role by the candidate migration. Supabase-managed `supabase_admin` default ACL entries remain separately present; do not attempt to rewrite provider-managed defaults without a specific supported procedure. Ensure the migration controls future objects created by the role used for application migrations.

### 2.5 Fresh validation advisor state

The current validation security advisor reports:
- 15 INFO `rls_enabled_no_policy` findings (internal Jobs tables, service-only editorial/persistence/push-log tables);
- one WARN `authenticated_security_definer_function_executable` finding for `public.is_owner_admin()`;
- no SECURITY DEFINER view ERROR;
- no anon SECURITY DEFINER function warning.

The 15 no-policy findings are not automatically defects: the objects have no client grants and are intentionally deny-by-default. Preserve an object-by-object disposition.

## 3. Validation resources policy correction and HTTP verification

The known mixed-policy defect has been corrected in `apexia-b2f-validation` only, under owner approval. The validation migration:
1. Drops the mixed `resources_public_read` policy.
2. Creates `resources_public_read_anon` for anon using only `status = 'published'`.
3. Creates `resources_public_read_authenticated` for authenticated using `status = 'published' OR public.is_owner_admin()`.
4. Preserves `resources_owner_write` unchanged.

Verification:
- Session 36 SQL RLS matrix: anonymous, student and owner read cases passed; owner-write and student-write cases passed; synthetic users/resources were cleaned.
- Session 37 actual anonymous PostgREST: a published synthetic resource was returned and a draft synthetic resource was hidden (HTTP 200).
- Anonymous SELECT on `m5_stage1_cards` and `m5_stage2_enrichments` returned HTTP 401.
- Both synthetic resource fixtures were deleted after testing; the validation resources table returned to zero rows.
- Real Auth-issued student/owner JWT HTTP tests remain OPEN. SQL role impersonation is not represented as HTTP/JWT proof.

Production was not changed. Do not port the validation migration to production without production-specific schema/ACL reconciliation, backup/restore, consumer inventory, independent review and explicit owner approval.

## 4. Application compatibility findings

- `app/jobs/pages/search.js` fetches generated `/jobs/search.json` and `/jobs/search-terms.json`; the static Jobs catalogue is represented by generated `public/data/jobs/*.json` and `public/jobs/**/index.html`.
- `app/jobs/pages/jobs.js` is presentation-only interaction code.
- The reviewed `lib/bridge.ts` and `lib/feed.ts` use public-schema tables; no Jobs view/RPC call was found in those inspected call sites.
- `mail-lifeline` uses `public.mail_sent_today()` with service_role.
- `push-lifeline` uses service_role for push subscriptions/logs; public subscribe/heartbeat is mediated by the Edge Function.

This is strong evidence that the current static Jobs browser does not depend on the legacy view names. The curated v2 views and invoker search RPC provide a more compatible external Data API surface. A full source-wide and external/legacy consumer inventory remains required before production rollout.

## 5. Recommended production migration sequence — still not authorised

**Preconditions:** trusted-computer production backup, encrypted/checksummed off-site retention, isolated PostgreSQL 17 restore/rollback rehearsal, external consumer inventory, reviewed migration and rollback SQL, independent review and explicit owner approval.

1. Reconcile the exact production-to-validation schema/ACL/policy/function delta. The validation migration files are a starting point, not proof of production parity.
2. Fix the `resources_public_read` policy split in validation and test it before porting.
3. Port the validated security-remediation chain to production only after reviewing all dependent tables, policies, grants, functions, triggers and app call sites.
4. Preserve curated `*_public_v2` views and safe invoker `jobs.search` only after verifying their column grants and RLS policies; keep original legacy views unavailable to clients.
5. Preserve `mail_sent_today()` and `push_sub_count()` for authenticated owner and service_role callers with invoker semantics and explicit role checks.
6. Preserve `is_owner_admin()` for authenticated owner-policy checks; never grant it to anon. Preserve `apexia_current_profile_role()` for authenticated own-profile checks.
7. Preserve trigger functions/triggers; remove direct function EXECUTE and verify profile creation, role-escalation guard, syllabus timestamp and jobs live-version triggers still execute.
8. Verify the Edge Functions (mail/push) using service_role after table/function ACL changes.
9. Run Supabase advisors and actual PostgREST anon/student/owner/service-role JWT tests; run the static Jobs route/search regression and full M5 suite on exact final SHA.
10. Only then schedule production rollout with rollback plan and explicit owner authorisation.

Do not apply validation SQL files to production verbatim. The resources policy correction, production-specific ACL delta, managed default privileges and current application contract must be reconciled first.

## 6. Remaining findings and blockers

- Production still exposes eight legacy SECURITY DEFINER views, three direct Jobs base tables, `jobs.search` as SECURITY DEFINER, three client-granted service-only public tables and seven SECURITY DEFINER function advisor findings.
- Production still has two mutable search_path warnings, pg_net in public with 28 dependent objects, and leaked-password protection disabled.
- Validation's resources policy split is applied; real anon PostgREST confirmed published-visible/draft-hidden and persistence-table denial. Real student/owner JWT and service-role persistence REST write/read-back remain open.
- External/legacy API consumer inventory is incomplete.
- No production backup/restore/rollback evidence exists.
- No production or validation database changes occurred during Sessions 33–34.

## 7. Current disposition

- Production: unchanged; no DDL/DML/ACL/RLS/Auth/settings changes.
- Validation: unchanged during Sessions 33–34; read-only inspection only.
- Candidate: the existing five-migration security chain is applied in validation; revised plan only, no new migration in this session.
- B2F: NOT SEALED.
- B2G: BLOCKED.
- M5: NOT ACCEPTED.
- M6: CLOSED.

## Sources and repository evidence

- Validation migration: `supabase/migrations/20261128184501_b2f_staging_security_remediation_20261128.sql`
- Runtime guard: `supabase/migrations/20261128184614_b2f_staging_runtime_guard_fix_20261128.sql`
- Invoker functions: `supabase/migrations/20261128184823_b2f_staging_invoker_functions_20261128.sql`
- RLS initplan optimisation: `supabase/migrations/20261128185039_b2f_staging_rls_initplan_optimization_20261128.sql`
- Sequence revoke: `supabase/migrations/20261128185710_b2f_staging_jobs_sequence_revoke_20261128.sql`
- Supabase Database Views: https://supabase.com/docs/guides/database/views
- Supabase Row Level Security: https://supabase.com/docs/guides/database/postgres/row-level-security
- Supabase Database Advisors: https://supabase.com/docs/guides/observability/advisors
- Supabase Database Functions: https://supabase.com/docs/guides/database/functions


## 8. Session 37 repository-local consumer inventory (read-only)

The current repository source was inspected for compatibility with the proposed Jobs-schema security remediation:

- `app/jobs/pages/search.js` fetches static `/jobs/search.json` and `/jobs/search-terms.json`; it does not call `jobs.search(text)` or the legacy `jobs.*_public` views.
- `app/jobs/pages/jobs.js` is presentation-only in the inspected file.
- `lib/bridge.ts` uses the browser-safe publishable key and the owner's signed-in session for public-schema tables (`site_settings`, `plans`, `profiles`, `audit_logs`, `exams`, `exam_families`, `resources`, etc.). Resource reads filter published rows; writes rely on RLS. No Jobs-schema dependency was found.
- `lib/feed.ts` uses public `feed_items` and `sources`.
- `mail-lifeline`, `push-lifeline` and `feed-fetcher` use server-side `SUPABASE_SERVICE_ROLE_KEY`. They access public `mail_log`, `push_subscriptions`, `push_log`, `feed_items`, `sources`, `profiles` and `audit_logs`; `mail-lifeline` calls `mail_sent_today()`.

Disposition:
- No repository-local caller of `jobs.search(text)` or the legacy Jobs public views was found in the inspected app paths.
- Preserve server-side service_role access for the Edge Functions; do not use blanket revocation.
- This does not prove absence of external/legacy consumers, old app builds, third-party integrations or direct API clients. The external consumer inventory remains OPEN and is a precondition to any production rollout.
- Production remains untouched. No migration, ACL, RLS, function or Edge Function deployment occurred during this inventory.


## 9. Session 37 production runtime inventory — read-only

Production Edge Function metadata:
- `feed-fetcher` ACTIVE v8, `verify_jwt=false`.
- `mail-lifeline` ACTIVE v4, `verify_jwt=false`.
- `push-lifeline` ACTIVE v3, `verify_jwt=false`.
- Validation project has no deployed Edge Functions.

The deployed source for each production function was retrieved and compared byte-for-byte with the corresponding repository file; all three match exactly.

Authentication and dependency contract:
- `feed-fetcher` and `mail-lifeline` enforce `x-apexia-key` / `APEXIA_FEED_KEY` before using service_role.
- `push-lifeline` exposes public `subscribe` and `heartbeat` modes; privileged `test`, `news` and `reengage` modes require the custom key. It uses service_role for public subscription writes and push operations.
- Keep service_role grants required by these functions. Do not apply blanket revokes to `mail_log`, `push_log`, `push_subscriptions`, `feed_items`, `sources`, `profiles` or `audit_logs` without a function-by-function replacement.

Production cron registrations are active:
- `apexia-feed`: every 30 minutes.
- `apexia-mail-digest`: daily 02:30 UTC.
- `apexia-mail-instant`: minutes 15 and 45 each hour.
- `apexia-push-news`: minutes 5 and 35 each hour.
- `apexia-push-reengage`: daily 03:30 UTC.

Read-only trigger catalog confirms profile role-escalation BEFORE INSERT/UPDATE, syllabus-map touch BEFORE UPDATE and Jobs notice live-version AFTER INSERT/UPDATE/DELETE triggers.

Limitations:
- Catalog presence and source parity do not prove successful recent invocations or runtime delivery.
- The public push subscribe/heartbeat paths write using service_role without a user JWT. This is an intentional contract but rate-limit, endpoint validation and abuse controls require separate review.
- External API consumers remain unknown.
- No production functions, cron schedules, triggers, database data, ACLs, RLS or settings were changed.


Recent production runtime log evidence (read-only 24-hour query):
- `feed-fetcher` v8: 48 requests; all HTTP 200; avg 16.2 s; max 30.9 s.
- `mail-lifeline` v4: 49 requests; all HTTP 200; avg 2.2 s; max 4.1 s.
- `push-lifeline` v3: 49 requests; all HTTP 200; avg 2.7 s; max 5.6 s.
- Function runtime logs for these IDs contained only `level=log`; no warning/error-level events were returned.

This is evidence of successful function HTTP responses and active cron execution, not proof of end-user delivery or all business effects. No production invocation was initiated by this session. Feed-fetcher latency should remain a monitoring baseline.


## 10. Session 37 validation advisor disposition — read-only

Security advisor snapshot (2026-11-29 14:15:09 UTC):
- 15 INFO `rls_enabled_no_policy` findings are intentional deny-by-default internal tables and service-role-only objects, including Stage 1/Stage 2 persistence and `push_log`.
- One WARN remains for authenticated execution of `public.is_owner_admin()`. This is the documented SECURITY DEFINER helper used by authenticated owner RLS policies; anon EXECUTE remains revoked. No anonymous SECURITY DEFINER warning was returned.
- The resources multiple-permissive-policy warning is due to the intentionally preserved owner `FOR ALL` policy overlapping with authenticated SELECT. No policy was changed.

Performance advisor: 24 unindexed foreign keys, 11 unused indexes and 16 multiple-permissive-policy findings. These are not automatically security defects; track for separate performance review. No validation or production index/policy changes were made.
