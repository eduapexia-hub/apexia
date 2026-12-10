# Senior Session 469 — B2G-9.3 full production catalog delta and security reconciliation

**Date:** 10 December 2026  
**Owner authority:** The owner explicitly approved continuation as the senior developer agent. This session used that approval for repository-only work and read-only production inspection. General continuation approval is not treated as specific authorization for production mutation; the master manual's production-change, migration, backup/restore, rollback and specific-approval gates remain in force.  
**Disposition:** B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. B2G-9.4 remains NOT STARTED. M5 remains NOT ACCEPTED; M6 remains CLOSED / NOT ELIGIBLE.

## 1. Exact starting state and validation lineage

- Repository: `eduapexia-hub/apexia`.
- PR #33: OPEN / DRAFT / UNMERGED on `senior/b2g93-mail-content-safety-2026-12-10`, child of PR #32. Audit-start HEAD: `057228f0418ba2e6c6bc30525f72b8045cc5d456`; PR #33 base SHA: `3ed71f8b8981beaf059b885d09873b2b0ae6ea5d`.
- PR #32 and the earlier #30/#31 stack members remain open, draft and unmerged. No PR was merged, closed, retargeted or rewritten.
- Tested application/workflow SHA: `18d8f4342b259476c8e57f8828ea866f53680e74`. GitHub Actions run [48561695321](https://github.com/eduapexia-hub/apexia/actions/runs/48561695321) is SUCCESS at that exact SHA: mail-lifecycle and web-regression passed; 32 mail Deno tests and four push validation tests passed, along with the repository guard, mail/push Edge Function type checks, TypeScript, production build and B2G-8.3–8.6 regressions.
- GitHub compare from the tested SHA to the audit-start HEAD showed two documentation-only descendant commits. No executable source or workflow file changed after the tested source candidate, so the existing source CI evidence remains applicable. This session did not run new application CI.
- Cloudflare evidence remains a PR preview only, not a production deployment.

## 2. Production environment and migration provenance

Production project `apexia Project`, ref `grpljrehqhauydoxvgwx`, is ACTIVE_HEALTHY on PostgreSQL 17.11. The separate `apexia-b2f-validation` project is inactive; its migration history was not used as production history.

The read-only Supabase migration listing is empty. The relation `supabase_migrations.schema_migrations` does not exist. The eleven recovered migration entries in the repository archive belong to the validation project, not production. The 28-Nov file `20261128183255_b2f_schema_only_reconstruction_20261128.sql` is a schema reconstruction/snapshot, not a historical production migration chain, and must not be replayed as one.

Production still lacks all proposed PR #32 migration-candidate objects:
- `public.mail_log.last_attempt_at`;
- `public.reserve_mail_daily_slot(uuid, integer)`;
- `public.push_rate_limits`;
- `public.consume_push_rate_limit(text, integer, integer)`.

Both migration files remain unapplied source candidates, are not Supabase CLI-generated, and have not been validated against a clean PostgreSQL 17 database or real concurrent transactions. No production DDL was executed.

## 3. Expanded live-catalog comparison against the 28-Nov snapshot

The comparison was read-only and limited to catalog metadata. No application/user rows, secrets, recipient addresses, subscription endpoints or personal profile values were queried.

### 3.1 Mail and push registries

The current definitions for `public.mail_log`, `public.push_subscriptions` and `public.push_log` match the 28-Nov snapshot for columns, types, nullability, defaults, constraints and indexes. The proposed quota/rate-limit objects remain absent.

All three current tables have RLS enabled, RLS not forced, no policies and no non-internal triggers. Current anon/authenticated grants include INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER and MAINTAIN; service_role also has server access. The 28-Nov snapshot captures the broad PostgreSQL-owner default privileges and explicit registry grants. Important correction: MAINTAIN is recorded in the snapshot defaults, so it is not newly inferred drift from this comparison. RLS with no policies normally denies row operations but does not neutralise table-level TRUNCATE or REFERENCES privileges. No direct HTTP operation or exploit was demonstrated.

The PR #32 candidate revocations remain unapplied. They are not production fixes until migration review, clean-database validation, concurrency tests, independent review and the specific production gates are satisfied.

### 3.2 Profiles, policies and triggers

The `public.profiles` table definition, columns, constraints and index match the 28-Nov snapshot. The five current profile policies match the snapshot. The `auth.users.on_auth_user_created` trigger and `public.profiles.trg_prevent_profile_role_escalation` trigger are present and enabled; their trigger-function definitions match the snapshot.

Historical `signup_city` and `signup_region` columns remain in the database. Session 458 removed their current source collection/projection/export path but did not delete historical database columns or records. This session did not inspect profile rows.

### 3.3 Jobs views and functions

All eight current `jobs` views are present and their definitions match the snapshot:
- `authority_public`
- `exam_public`
- `notice_public`
- `post_public`
- `register_public`
- `source_public`
- `vacancy_public`
- `watch_public`

The current view reloptions are unset (no `security_invoker=true` option). The views are owned by postgres; anon and authenticated have `jobs` schema USAGE and view SELECT grants. Their projections include operational fields such as authority contact/notes and source/watch parser, methods, TLS and deep-link metadata. This is a projection-risk finding; no view rows were fetched and no claim is made that sensitive values were exposed.

The seven flagged SECURITY DEFINER functions are present:
- `jobs.search(q text)`
- `public.apexia_current_profile_role()`
- `public.handle_new_user()`
- `public.is_owner_admin()`
- `public.mail_sent_today()`
- `public.prevent_profile_role_escalation()`
- `public.push_sub_count()`

Their definitions and fixed search_path settings were inspected. Anon and authenticated retain EXECUTE privileges. The two trigger-returning functions, profile-policy helpers, public aggregate functions and jobs search have different intended-use profiles; a blanket revoke would be unsafe without dependency and route testing. The mail candidate proposes revoking public/client execution from `mail_sent_today()`, but it has not been applied. The push candidate does not yet disposition `push_sub_count()`; keep that explicit in the least-privilege review rather than assuming it is needed or safe.

### 3.4 Default privileges and snapshot coverage

The live PostgreSQL-owner default ACLs for the public schema match the snapshot: broad table privileges (including MAINTAIN) to anon, authenticated and service_role; EXECUTE on functions to those client/server roles; and SELECT/UPDATE/USAGE on sequences. The jobs-schema PostgreSQL-owner table and sequence defaults are service_role-only and match the snapshot.

The live catalogue also contains separate default ACL entries for `supabase_admin` in `public` (tables, functions and sequences). Those entries are not represented by the 28-Nov snapshot. The catalogue query found no current relation in `public` or `jobs` owned by `supabase_admin`, so this is a snapshot-provenance/default-creation coverage question, not evidence that an existing 9.3 object was created with those privileges. Their origin and future-object scope remain unresolved. No default privilege was changed.

## 4. Current Supabase security-advisor evidence

The live security-issues check currently reports:
- 8 critical `security_definer_view` findings for the jobs views;
- 7 `anon_security_definer_function_executable` findings;
- 7 `authenticated_security_definer_function_executable` findings.

The advisor's function descriptions include RPC route references, including `jobs.search`. This is strong evidence that the least-privilege/API surface needs resolution. It is not, alone, an independently observed successful HTTP request or proof of data disclosure. Available project metadata did not expose the Data API “Exposed schemas” setting; `current_setting('pgrst.db_schemas', true)` and `pg_settings` queries did not provide it.

A no-row PostgREST HTTP probe was attempted from the available execution workspace, but DNS resolution for the project's Supabase host failed before an HTTP request. No HTTP status was obtained. Therefore actual jobs-schema Data API exposure and hostile-path response remain UNVERIFIED—not PASS and not proven exploitable.

Relevant current Supabase guidance:
- [Securing your API](https://supabase.com/docs/guides/api/securing-your-api)
- [Using custom schemas](https://supabase.com/docs/guides/api/using-custom-schemas)
- [SECURITY DEFINER view advisor](https://supabase.com/docs/guides/database/database-linter?lint=0010_security_definer_view)
- [SECURITY DEFINER function advisor](https://supabase.com/docs/guides/database/database-linter?lint=0028_anon_security_definer_function_executable)

These distinguish object grants, RLS and API-schema exposure. A database GRANT alone does not establish that a custom schema is configured in the Data API.

## 5. Updated finding disposition

| Finding | Session 469 result | Current disposition |
|---|---|---|
| F9.3-007 / 007a | Mail content/link correction remains in PR #33; eight SECURITY DEFINER views and seven flagged functions remain; API exposure not independently tested. | PARTIAL / source candidate CI PASS; API-schema and hostile-path review OPEN. |
| F9.3-010 | Expanded catalogue comparison covers registry tables, profile lifecycle, eight jobs views, seven flagged functions, default ACLs, policies, triggers and indexes. Migration ledger still absent; snapshot is not history; supabase_admin default ACLs are not represented. | OPEN / improved read-only catalogue baseline, but authoritative production migration history and clean-DB migration validation are not established. |
| F9.3-011 | Broad anon/auth registry grants remain; eight SECURITY DEFINER views and seven client-executable SECURITY DEFINER functions remain; advisor reports critical/warning findings. | PARTIAL / least-privilege and API reachability review remain mandatory. No exploit proven. |
| F9.3-003 / 009 | Push rate-limit and mail atomic daily-reservation candidates remain absent from production and unvalidated. | OPEN / clean PostgreSQL 17 validation, real concurrency tests, reviewed migration and separately approved production rollout required. |

All other Session 467/468 F9.3-001…011 dispositions remain in force unless explicitly updated above. In particular, manual responsive/accessibility/keyboard/screen-reader/contrast/200%-zoom/no-JavaScript/device checks, mailbox/data-rights fulfilment, deployed mail/push behaviour, retention/account cleanup, owner-route/write tests, independent review and explicit owner acceptance remain open.

## 6. Non-actions and limits

No production SQL/DDL, migration application, ACL/grant/revoke, RLS/policy/function/view/trigger change, Auth change, Edge Function deployment, Cron modification, provider call, email/push send, user-data read/deletion, secret access, paid resource, PR merge/close/retarget or force-push occurred. No manual device/accessibility/mailbox test occurred. This session is an expanded read-only baseline and project-control record, not 9.3 acceptance.

The Library manual mirror was not overwritten: the available Library listing did not provide the expected version metadata for a safe compare-and-replace. The repository-root manual remains the canonical relay record.

## 7. Next senior action

1. Obtain authoritative Data API exposed-schema configuration or a network-capable, no-row HTTP probe for the jobs schema; retain response/status and no application data.
2. Map each of the eight views and seven functions to actual application/Edge Function call sites and decide the least-privilege design object by object. Explicitly disposition `push_sub_count()`, trigger-returning functions and `jobs.search`; do not blanket-revoke.
3. Reconcile the `supabase_admin` default-ACL provenance and update the production baseline record.
4. Recreate/review source candidate migrations through the normal Supabase CLI workflow and validate on a clean PostgreSQL 17 database, including transaction/concurrency tests. Do not apply them to production without a production-specific migration plan, backup/restore/rollback proof and specific owner approval.
5. Complete manual/deployed/data-rights/independent gates and present 9.3 for explicit owner acceptance. No 9.4 or M6 work before that acceptance.

**Session 469 acceptance:** technical audit progress recorded; B2G-9.3 NOT SEALED. The next agent must fetch live PR #33 metadata and repository HEAD before any further write.


## Addendum — application call-sites and PostgreSQL role-level invocation evidence

A second read-only pass used PostgreSQL `pg_stat_statements` (without retrieving application data) and inspected the current Jobs search modules, Supabase client helper, PushSetup and the deployed mail/push Edge Function sources.

### Database statistics

- `pg_stat_statements_info.stats_reset` is `2026-11-07T07:53:33.599935Z`; these counts are cumulative since that reset, not a time series or proof of current traffic. Function instrumentation is disabled (`track_functions=none`), so `pg_stat_user_functions` does not provide independent function counters.
- `public.mail_sent_today()`: 1,479 statement calls total — 1,474 under `service_role`, three under `postgres`, one under `anon` and one under `authenticated`. The anon/authenticated entries are PostgREST-generated scalar-RPC wrapper statements. This is direct evidence that the public RPC was invoked through the PostgREST path under both client roles at least once in the cumulative period; it does not identify the external caller or preserve the HTTP status/response. The high service-role count is consistent with the deployed mail v4 runtime.
- `public.push_sub_count()`: four calls total — one each under `anon` and `authenticated` using PostgREST-generated scalar-RPC wrappers, and two under `postgres`. Its client-role route has therefore also been invoked through PostgREST at least once under each role in the cumulative period. The current PR #32 migration candidate does not yet explicitly disposition this function.
- `public.is_owner_admin()`: 55 calls under `authenticated`, 28 under `postgres`, three under `supabase_admin` and one under `anon`. The captured authenticated statements are database `DO` test blocks, not PostgREST wrappers. The helper is referenced by multiple live RLS policies (owner write/read checks across content, settings, sources, feed items, email jobs, resources/storage and profiles). Do not revoke client execution without redesigning and retesting those policies.
- `public.apexia_current_profile_role()` appears in the authenticated own-profile-update policy; its observed statements were under `postgres`, not PostgREST wrappers. `handle_new_user()` and `prevent_profile_role_escalation()` are attached to the auth.users and profiles triggers respectively; their calls appear in the trigger/database context. Trigger and RLS helper grants need their own dependency tests and must not be treated as ordinary public RPCs.
- The eight jobs views and `jobs.search` also appear in statement statistics, but the captured calls were mostly under `postgres`. The three anon `authority_public` statements were plain aggregate/diagnostic SQL, not PostgREST-generated view RPC statements. This evidence does **not** prove the custom `jobs` schema is exposed by the Data API.
- The current public Jobs search module fetches the static `/jobs/search.json` index; the inspected current search/listing UI modules do not call `jobs.search` or the eight database views. This is a bounded source check, not proof that no other/internal consumer exists.
- The live PR-branch push candidate calls `consume_push_rate_limit`; deployed push v3 does not. The PR-branch mail candidate uses `reserve_mail_daily_slot`; deployed mail v4 still calls `mail_sent_today()`. The production/candidate mismatch remains open.

### Security and acceptance impact

The API-exposure statement is now refined: **PostgREST invocation is observed for the two public aggregate RPCs** `mail_sent_today()` and `push_sub_count()` under both anon and authenticated roles in cumulative statement statistics. The external no-row HTTP probe still could not run because workspace DNS failed; no HTTP status was obtained. The eight custom-schema Jobs views remain UNVERIFIED for HTTP reachability. No data disclosure or exploit is claimed.

This strengthens F9.3-011: `mail_sent_today()` must remain service-role-only after the v4→candidate runtime transition; `push_sub_count()` needs an explicit least-privilege disposition; `is_owner_admin()`, `apexia_current_profile_role()` and trigger functions must be handled according to their RLS/trigger dependencies. No grants were changed.


## Addendum C — current 24-hour API-gateway log verification

A read-only query of the Supabase unified `edge_logs` stream (default rolling 24-hour window at audit time) filtered the target RPCs and all eight Jobs view paths:
- `POST /rest/v1/rpc/mail_sent_today`: 48 requests, all HTTP 200.
- Every matching row used the `sb_secret_` API-key prefix class and `supabase-js/2.119.0; runtime=deno; runtime-version=supabase-edge-runtime-1.79.1` client signature. This is consistent with the deployed mail-lifeline v4 Edge Function using its server-held secret/service credential.
- The same filtered query returned no edge-log rows for `push_sub_count`, `jobs.search` or any of the eight named Jobs views during this 24-hour window.

This refines the earlier cumulative `pg_stat_statements` evidence. The one-per-role anon/auth PostgREST-shaped calls for `mail_sent_today()` and `push_sub_count()` are cumulative since 7-Nov and have no per-call timestamp; they may be prior audit/test probes. They are not evidence of anonymous or authenticated traffic in the latest 24-hour window. The 48 observed mail RPC calls are server-secret Edge Function traffic, not evidence of an anonymous call.

**Disposition:** keep `mail_sent_today()` available to the deployed server runtime until that runtime is replaced and verified, but retain the candidate's planned client/Public revocation after clean-DB and runtime validation. `push_sub_count()` remains undispositioned and has no observed last-24h call; check any offline/operator dependency before removing client execution. No Jobs-view route appeared in the query, but absence from a 24-hour window does not establish that `jobs` is not in the exposed-schema configuration. Actual Jobs custom-schema API exposure remains UNVERIFIED. No grant, object, function or deployment was changed.

