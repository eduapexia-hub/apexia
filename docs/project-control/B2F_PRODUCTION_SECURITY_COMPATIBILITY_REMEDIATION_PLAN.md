# B2F Production Security Compatibility and Remediation Plan

**Status:** DESIGN / READ-ONLY INVESTIGATION — NOT A PRODUCTION CHANGE APPROVAL  
**Date:** 2026-11-29 (Asia/Kolkata)  
**Production project:** `grpljrehqhauydoxvgwx`  
**Validation project:** `pvrkpqtajiitmogvorwz`  
**Repository candidate:** `senior/m5-b2f-acceptance-2026-11-29`  
**Scope:** Supabase Jobs schema public exposure, privileged RPC grants, and application compatibility.

## Executive decision

The safest compatibility-preserving direction is **not** to convert all eight legacy Jobs views to `security_invoker` and grant clients broad access to the underlying tables. That would require public SELECT privileges on internal base tables and could re-expose internal fields.

Instead, the repository review indicates the Jobs web experience is built from generated static HTML/JSON. Its browser search fetches `/jobs/search.json`; it does not call the `jobs.*` views or `jobs.search(text)` RPC in the reviewed source. The app's inspected Supabase clients use the `public` schema for profile, content, feed, settings and resource operations. The legacy feed-fetcher is a separate system and is not the M5 Stage 1/Stage 2 persistence adapter.

Subject to a complete final call-site scan and external-consumer confirmation, the proposed target is:
1. Remove `anon` and `authenticated` access to internal `jobs` views and base tables.
2. Remove public-client execution from internal `jobs.search` and unnecessary privileged RPCs.
3. Preserve only the narrowly required authenticated policy helpers and server-side service-role functions.
4. Preserve all existing database triggers and their function bodies.
5. Verify the static Jobs site, admin workflows, student/owner RLS, feed/email/push Edge Functions and trigger behaviour before any production rollout.

No production or validation DDL/DML was performed during this investigation.

## 1. Verified production exposure

### 1.1 Eight SECURITY DEFINER views

All eight `jobs.*_public` views are owned by `postgres`, grant SELECT directly to `anon` and `authenticated`, and have no `security_invoker=true` reloption:

| View | Notable projected fields |
|---|---|
| `authority_public` | Includes `contact` and `notes` alongside identity, host and source fields |
| `exam_public` | Exam identity, authorities, stages, subjects, posts and source URL |
| `notice_public` | Published notice fields, including `memo` |
| `post_public` | Post and department identity |
| `register_public` | Register title, totals and member authority slugs |
| `source_public` | Includes `watch_urls` and `parser` |
| `vacancy_public` | Vacancy, posts, notice and selection fields |
| `watch_public` | Includes methods, TLS profile, deep links and district path |

The prior Session 30 anon-role probe returned 268 rows from `authority_public`, with non-null `contact` and `notes` in all 268. No values were retrieved or recorded in this session.

The current ACLs are explicit object grants, not merely inherited PUBLIC access. A targeted revoke must account for both `anon` and `authenticated`, and defensively for `PUBLIC`.

### 1.2 Three directly exposed Jobs base tables

Separate from the eight views, production grants direct SELECT to `anon` and `authenticated` on these RLS-enabled base tables:

| Table | Current SELECT policy | Risk from full-row projection |
|---|---|---|
| `jobs.job_notices` | `state = 'published'` | A published row still exposes every column, including `payload`, `signature`, `source_file`, `origin`, corpus and lifecycle metadata |
| `jobs.job_sources` | `true` | Exposes all rows and operational columns including `watch_urls`, `parser`, `egress`, `diag_detail`, `diag_conclusion`, provenance and source-file metadata |
| `jobs.jobs_live_version` | `true` | Exposes the live version counter; low sensitivity but no in-repository browser dependency was found |

The other Jobs base tables have RLS enabled and no anon/authenticated SELECT grants. Their no-policy state is deny-by-default and should not be “fixed” by adding generic policies.

### 1.3 Exposed SECURITY DEFINER RPC

`jobs.search(q text)` is SECURITY DEFINER, fixed to `search_path = jobs, pg_temp`, and executable by `anon` and `authenticated`. It returns authority, exam, post and published-notice search results. It does not project the authority contact/notes columns, but it is an independently callable public RPC.

The reviewed browser search code fetches static `/jobs/search.json`; no call to `jobs.search` was located in the reviewed application files.

## 2. Application dependency findings

### 2.1 Jobs public experience

- `app/jobs/pages/search.js` fetches `/jobs/search.json` and `/jobs/search-terms.json`.
- `app/jobs/pages/jobs.js` is presentation-only interaction code.
- The Jobs catalogue is represented in repository-generated assets such as `public/data/jobs/*.json` and static `public/jobs/**/index.html`.
- The reviewed Jobs browser path contains no `jobs.*` REST view or RPC call.

This is strong evidence that revoking browser access to the legacy Jobs schema should not break the current static Jobs pages. It is not yet proof that no external integration, old deployed client, unpublished admin script or operator workflow consumes those endpoints.

### 2.2 Other inspected Supabase consumers

- `lib/supabase.ts` configures the browser client against the production project with a publishable key; no service-role secret is present in the client file.
- `lib/bridge.ts` uses public-schema tables such as `site_settings`, `plans`, `exam_families`, `exams`, `profiles`, `audit_logs`, and resources storage. No Jobs schema view/RPC call was found in the inspected call sites.
- `lib/feed.ts` uses public-schema `feed_items` and `sources`.
- `supabase/functions/mail-lifeline/index.ts` calls `public.mail_sent_today()` through a server-side service-role client. This dependency must be preserved as service-role-only.
- `supabase/functions/push-lifeline/index.ts` uses service-role access to `push_subscriptions`, `push_log` and `feed_items`. Public subscribe/heartbeat requests are mediated by the Edge Function; they do not require browser table grants.
- No `push_sub_count()` reference was found in the reviewed app and Edge Function source. Its full external/admin call-site inventory remains to be confirmed before restriction.

## 3. SECURITY DEFINER function triage

Supabase production advisor currently reports seven functions for anon and seven for authenticated execution. Catalog inspection separates ordinary RPC functions from trigger-only functions:

| Function | Current in-repo dependency | Proposed least-privilege target |
|---|---|---|
| `jobs.search(text)` | No browser call found; static search is used | Revoke PUBLIC, anon and authenticated EXECUTE; keep no client RPC |
| `public.apexia_current_profile_role()` | Referenced by authenticated own-profile UPDATE RLS check | Revoke PUBLIC/anon; retain authenticated and service_role only if verified needed |
| `public.is_owner_admin()` | Referenced by 21 public-schema owner/admin RLS policies | Retain authenticated and service_role; remove anon/PUBLIC only after converting owner-only policies to authenticated and splitting the mixed resources public-read policy |
| `public.mail_sent_today()` | Called by mail-lifeline Edge Function using service-role client | Revoke PUBLIC/anon/authenticated; grant service_role only |
| `public.push_sub_count()` | No reference found in reviewed repo source | Revoke public-client execution; retain service_role only if a trusted server consumer is confirmed, otherwise retire separately after owner review |
| `public.handle_new_user()` | Trigger `auth.users.on_auth_user_created` | Preserve trigger and body; remove direct client EXECUTE |
| `public.prevent_profile_role_escalation()` | Trigger `public.profiles.trg_prevent_profile_role_escalation` | Preserve trigger and body; remove direct client EXECUTE |

The two trigger functions are flagged by the advisor because their ACLs allow client EXECUTE. They are trigger-returning functions, not ordinary application RPCs. Their triggers are live and must not be dropped or replaced as part of an ACL-only hardening change. Verify trigger execution after the proposed ACL change in validation.

### 3.1 Required RLS policy compatibility change for `is_owner_admin()`

Catalog review found 21 policies that call `is_owner_admin()`. Twenty are owner-only policies currently declared for `PUBLIC`; one mixed policy, `resources_public_read`, allows published resources or owner access.

A safe sequence is required:
1. Change the 20 owner-only policies to target `authenticated` (the owner helper remains callable by authenticated users).
2. Split `resources_public_read`: an `anon` policy only for `status = 'published'`; an `authenticated` policy for published rows OR `is_owner_admin()`.
3. Only then revoke `is_owner_admin()` EXECUTE from `anon` and `PUBLIC`, retaining authenticated and service_role.
4. Keep the existing own-profile UPDATE policy authenticated and preserve authenticated EXECUTE on `apexia_current_profile_role()`.

Do not blindly revoke all SECURITY DEFINER helper execution: that would break RLS expressions or silently deny valid owner operations.

## 4. Other current production findings

### 4.1 Unnecessary client grants on service-only public tables

The security advisor reports RLS-enabled/no-policy INFO findings. In addition to the 16 internal Jobs tables, four public-schema tables are flagged:
- `public.apexia_editorial_blueprint_upload_chunks`
- `public.mail_log`
- `public.push_log`
- `public.push_subscriptions`

All four have RLS enabled and no policies. The first is already service_role-only. The other three currently grant anon and authenticated SELECT, INSERT and UPDATE despite having no policies. The Edge Functions use service_role for these operations. Revoke unnecessary client grants from `mail_log`, `push_log`, and `push_subscriptions`; preserve service_role. The Edge Function public subscribe/heartbeat API remains the only intended public write route.

### 4.2 Mutable search_path trigger functions

Two advisor findings are trigger functions:
- `public.touch_syllabus_map()` on `public.syllabus_map`
- `jobs.bump_live_version()` on `jobs.job_notices`

Both definitions use schema-qualified table references where relevant and only built-in `now()` in the reviewed body. Candidate hardening is to set their function search_path to `pg_catalog`, then run trigger regression tests.

### 4.3 pg_net extension placement

`pg_net` is installed in `public` and catalog dependency inspection returned 28 dependent objects. Do not move it blindly. First identify every dependent function, trigger, cron job and object reference; then produce a separate extension relocation plan and validate it in isolation. This warning is not part of the first access-revocation patch.

### 4.4 Leaked-password protection

Supabase Auth leaked-password protection is disabled. This is a project Auth configuration item, not a SQL migration. Record it as an explicit configuration gate and obtain owner approval before changing production Auth settings.

## 5. Proposed production remediation sequence — not yet authorised

**Preconditions:** trusted-computer production backup and restore drill; verified application/runtime compatibility; exact final SQL migration created with Supabase CLI in the canonical repository workflow; rollback script; owner approval; and a controlled deployment window.

Proposed SQL intent (illustrative, not an executable migration):

```sql
-- Jobs schema: revoke client reads from all identified legacy views.
REVOKE SELECT ON TABLE
  jobs.authority_public, jobs.exam_public, jobs.notice_public,
  jobs.post_public, jobs.register_public, jobs.source_public,
  jobs.vacancy_public, jobs.watch_public
FROM PUBLIC, anon, authenticated;

-- Jobs base tables have independent direct client grants.
REVOKE SELECT ON TABLE
  jobs.job_notices, jobs.job_sources, jobs.jobs_live_version
FROM PUBLIC, anon, authenticated;

-- Internal search RPC is not used by the reviewed static Jobs browser.
REVOKE EXECUTE ON FUNCTION jobs.search(text)
FROM PUBLIC, anon, authenticated;

-- Service-only operational tables; public Edge Function routes use service_role.
REVOKE ALL PRIVILEGES ON TABLE
  public.mail_log, public.push_log, public.push_subscriptions
FROM PUBLIC, anon, authenticated;

-- Server-only email count RPC.
REVOKE EXECUTE ON FUNCTION public.mail_sent_today()
FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.mail_sent_today() TO service_role;

-- Trigger functions remain attached; remove unnecessary direct client execution.
REVOKE EXECUTE ON FUNCTION public.handle_new_user()
FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.prevent_profile_role_escalation()
FROM PUBLIC, anon, authenticated;

-- RLS helpers: only after the policy role conversion described above.
REVOKE EXECUTE ON FUNCTION public.apexia_current_profile_role()
FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.apexia_current_profile_role()
TO authenticated, service_role;

REVOKE EXECUTE ON FUNCTION public.is_owner_admin()
FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_owner_admin()
TO authenticated, service_role;

-- push_sub_count: only after complete consumer inventory.
REVOKE EXECUTE ON FUNCTION public.push_sub_count()
FROM PUBLIC, anon, authenticated;
-- Grant to service_role only if a trusted server-side caller is confirmed.

-- Harden fixed, schema-qualified trigger functions.
ALTER FUNCTION public.touch_syllabus_map() SET search_path = pg_catalog;
ALTER FUNCTION jobs.bump_live_version() SET search_path = pg_catalog;
```

The policy conversion/split for `is_owner_admin()` must be in the same transaction and precede its anon/PUBLIC revoke. The SQL above is a target-state outline, not a ready-to-run script: policy definitions, current grants, function owners, trigger behaviour and rollback must be captured into the final migration after validation.

## 6. Validation matrix required before production

| Test | Required result |
|---|---|
| anon REST SELECT on each of eight legacy views | Permission denied / not exposed |
| authenticated REST SELECT on each legacy view | Permission denied / not exposed |
| anon/auth direct SELECT on `job_notices`, `job_sources`, `jobs_live_version` | Denied |
| anon/auth SELECT/INSERT/UPDATE on mail/push log/subscription tables | Denied |
| service_role access for feed/email/push Edge Functions | Continues to work |
| anon `jobs.search` RPC | Denied |
| anon `is_owner_admin` RPC | Denied |
| authenticated student `is_owner_admin` | False |
| authenticated owner `is_owner_admin` | True only for verified owner profile |
| authenticated own profile update | Works without role escalation |
| authenticated owner RLS actions | Continue to work |
| anon published resource read | Continues to work through dedicated anon policy |
| auth.users creation trigger | Creates student profile |
| profile role escalation trigger | Rejects student-set privileged role |
| syllabus map touch trigger | Updates timestamp |
| job notice live-version trigger | Increments version |
| static Jobs pages/search | All existing routes and search continue from generated JSON |
| full M5 offline suite + exact-SHA build | Pass on final candidate SHA |
| backup/restore/rollback | Independently verified before production rollout |

Test actual PostgREST HTTP requests using real anon and synthetic owner/student JWTs, not only SQL `SET ROLE`. Do not put any secret key in the repository or chat.

## 7. Open decisions and blockers

1. Complete source-wide and external-consumer inventory for Jobs REST views/RPC, especially any old deployed clients or unpublished operator scripts.
2. Confirm no owner UI uses `push_sub_count()`; if found, move the call server-side before revoking client access.
3. Confirm the final policy role conversion and resources public-read split in validation with real JWTs.
4. Verify trigger execution after revoking direct EXECUTE from trigger functions.
5. Identify pg_net's 28 dependent objects before any extension relocation.
6. Decide and verify Auth leaked-password protection configuration.
7. Obtain trusted computer operator for production logical backup, encryption/checksum, off-site retention and isolated PostgreSQL 17 restore drill.
8. Obtain explicit owner approval for production migration after independent review.

## 8. Current disposition

- Production: unchanged; no DDL/DML/ACL/Auth/settings changes in this investigation.
- Validation: unchanged; read-only inspection only.
- Candidate: design document only; no production remediation migration created or applied.
- B2F: NOT SEALED.
- B2G: BLOCKED.
- M5: NOT ACCEPTED.
- M6: CLOSED.

## Sources

- Supabase Database Views, updated 2026-11-19: https://supabase.com/docs/guides/database/views
- Supabase Row Level Security / safe view exposure: https://supabase.com/docs/guides/database/postgres/row-level-security
- Supabase Database Advisors: https://supabase.com/docs/guides/observability/advisors
- Supabase Database Functions / SECURITY DEFINER guidance: https://supabase.com/docs/guides/database/functions
