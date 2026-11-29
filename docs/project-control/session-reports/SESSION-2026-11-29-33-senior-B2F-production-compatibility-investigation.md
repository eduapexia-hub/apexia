# Senior Session 33 — B2F production compatibility and remediation investigation

- **Date/timezone:** 2026-11-29, Asia/Kolkata
- **Role:** Senior developer / project controller
- **Task/milestone:** Continue B2F production-security compatibility analysis; identify safe remediation without touching production.
- **Repository:** `eduapexia-hub/apexia`
- **Branch:** `senior/m5-b2f-acceptance-2026-11-29`
- **Verified starting HEAD:** `5ea4d0e37cb09eedad3d68efc160e702c551c404`
- **Ending substantive-work checkpoint before final report metadata:** `261a1c0496a0d1e5f0de79e2a3eb31f78ad03d0e`.
- **PR:** #12, open/draft/unmerged, stacked on PR #11.
- **Production Supabase:** `grpljrehqhauydoxvgwx`, ACTIVE_HEALTHY.
- **Validation Supabase:** `pvrkpqtajiitmogvorwz`, ACTIVE_HEALTHY.

## 1. Instructions and continuity

Read the Supabase installed skill, current PR metadata, latest Session 32 report/index, CURRENT_STATE, BLOCKERS, ACCEPTANCE_GATES, and repository source files relevant to Jobs static search, Supabase clients and Edge Functions.

The Supabase docs were checked for view security semantics and current guidance. Postgres 15+ supports `security_invoker=true`; invoker views check underlying relation privileges and RLS for the caller. Do not convert the production views to invoker mode and then grant broad base-table SELECT as a shortcut.

## 2. Production catalog findings (read-only)

### Jobs views

All eight production `jobs.*_public` views are owned by postgres, grant SELECT to anon/authenticated and lack security_invoker:
`authority_public`, `exam_public`, `notice_public`, `post_public`, `register_public`, `source_public`, `vacancy_public`, `watch_public`.

`authority_public` includes `contact` and `notes`; prior Session 30's anon-role probe returned 268 rows with non-null values in both fields. `source_public` exposes watch_urls/parser; `watch_public` exposes methods/TLS profile/deep links/district path; `notice_public` includes memo.

### Jobs base tables

Fresh production privilege/catalog check found three RLS-enabled Jobs base tables with anon/authenticated SELECT:
- `jobs.job_notices`: public policy filters to state=published, but full-row grants expose internal columns including payload, signature, origin, source_file and corpus/lifecycle metadata.
- `jobs.job_sources`: policy is `true`, so all rows are readable; columns include watch_urls, parser, egress, diagnostic detail/conclusion and provenance.
- `jobs.jobs_live_version`: public policy is `true`; only version metadata.

The other 16 Jobs base tables in this schema have no anon/authenticated SELECT grants. Their no-policy RLS status is deny-by-default; do not add blanket policies.

### Jobs RPC

`jobs.search(text)` is SECURITY DEFINER, has fixed search_path, and is executable by anon/authenticated. It returns authority/exam/post/published-notice search rows; it does not project contact/notes. It is an independent client-callable RPC endpoint.

### Other public-schema service-only tables

Four public-schema no-policy tables are advisor INFO findings. `apexia_editorial_blueprint_upload_chunks` is already service_role-only. `mail_log`, `push_log`, and `push_subscriptions` currently grant anon/authenticated SELECT, INSERT and UPDATE despite RLS being enabled with no policies. Edge Functions use service_role; public subscribe/heartbeat is mediated by push-lifeline Edge Function. Revoke client grants is a strong candidate, subject to validation.

### Functions and triggers

Supabase advisor reports seven SECURITY DEFINER functions executable by anon and authenticated. Catalog and source review distinguished:
- `jobs.search(text)`: no in-repository call found.
- `public.apexia_current_profile_role()`: used by authenticated own-profile UPDATE RLS check.
- `public.is_owner_admin()`: used by 21 public-schema RLS policies; 20 are owner-only policies currently TO PUBLIC and one is mixed resources public-read.
- `public.mail_sent_today()`: called by mail-lifeline Edge Function through service_role.
- `public.push_sub_count()`: no reference located in reviewed repository source; full external/admin consumer inventory remains open.
- `public.handle_new_user()`: attached to auth.users AFTER INSERT trigger.
- `public.prevent_profile_role_escalation()`: attached to profiles BEFORE INSERT OR UPDATE trigger.

Do not blanket revoke helper execution. Safe restriction of `is_owner_admin()` requires converting the 20 owner-only policies to authenticated and splitting `resources_public_read` into anon published-only and authenticated published-or-owner policies first. Keep authenticated execution on `apexia_current_profile_role()`. Keep `mail_sent_today()` service_role-only. Trigger functions remain attached; test trigger execution after direct client EXECUTE is revoked.

### Search path / extension / Auth settings

Two mutable search_path warnings are trigger functions:
- `public.touch_syllabus_map()` on syllabus_map.
- `jobs.bump_live_version()` on job_notices.

Their reviewed bodies use qualified table names and built-in now(); candidate hardening is SET search_path=pg_catalog, followed by trigger tests.

pg_net is installed in public with 28 dependent objects. Do not relocate without dependency inventory.

Leaked-password protection is disabled in Supabase Auth; this is a separate project configuration gate, not a SQL migration.

## 3. Application compatibility review

- `app/jobs/pages/search.js` fetches `/jobs/search.json` and `/jobs/search-terms.json`; it uses static generated search data.
- `app/jobs/pages/jobs.js` is UI-only interaction code.
- Repository contains generated `public/data/jobs/*.json` and static `public/jobs/**/index.html`.
- `lib/supabase.ts` sets up browser client with publishable key only.
- `lib/bridge.ts` uses public schema for site_settings, plans, exam_families, exams, profiles, audit_logs and storage; no Jobs schema call was found in inspected call sites.
- `lib/feed.ts` uses public feed_items and sources.
- `mail-lifeline` calls `mail_sent_today()` via server-side service-role client.
- `push-lifeline` uses service_role for push_subscriptions and push_log; public subscribe/heartbeat goes through the Edge Function.

This is strong evidence that the current static Jobs web experience does not depend on the exposed Jobs views/RPC. It is not a complete proof against old external clients, unpublished operator scripts or other consumers. The plan requires full call-site/external consumer confirmation before production rollout.

## 4. Recommended target and sequencing

Created `docs/project-control/B2F_PRODUCTION_SECURITY_COMPATIBILITY_REMEDIATION_PLAN.md`.

The recommended approach is explicit revocation of anon/auth access to all eight legacy Jobs views and the three directly exposed Jobs base tables, plus the unused Jobs search RPC, rather than security_invoker conversion with broader base grants.

Also target client-grant removal on mail_log/push_log/push_subscriptions; preserve service_role. Restrict mail_sent_today to service_role. Preserve authenticated policy helpers only after policy role conversion. Preserve trigger functions and triggers, but remove direct client EXECUTE. Harden the two trigger functions' search_path after validation. Defer pg_net relocation pending 28-dependency inventory and treat Auth leaked-password protection as a separate configuration gate.

The plan contains proposed SQL intent, policy conversion requirements, test matrix, prerequisites and rollback/approval gates. It is not an executable migration or production approval.

## 5. Work performed and safety boundary

- Read-only production catalog, ACL, view definition, function definition, policy, trigger and extension dependency queries.
- Read-only validation v2 view and table ACL inspection.
- Reviewed source files for static Jobs search and public-schema Supabase/Edge Function consumers.
- Created design/compatibility plan only.
- No production or validation DDL/DML, ACL changes, RLS changes, Auth changes, extension relocation, settings changes, key access, deploy, restore, merge or paid resources.
- No secret values or user contact/notes values retrieved or recorded.

## 6. Remaining work

1. Complete source-wide and external-consumer inventory for Jobs REST/RPC and push_sub_count.
2. Build isolated validation migration with CLI-created migration file after backup/rollback plan and exact SQL review.
3. Test real PostgREST anon/authenticated/owner/student JWT matrix, Edge Function service-role flows, trigger behaviour, static Jobs site, and full M5 regression.
4. Review and disposition all advisor findings, including pg_net dependencies and Auth leaked-password protection.
5. Complete trusted-computer production backup/off-site retention/isolated restore drill.
6. Obtain independent review and explicit owner approval before production rollout.

**Disposition:** B2F NOT SEALED. B2G BLOCKED. M5 NOT ACCEPTED. M6 CLOSED. Production and validation unchanged.

## 7. Handover

Start from this report and Session 32. The compatibility plan is design-only and committed in this branch. The key new finding is that the exposure is broader than the eight views: three Jobs base tables and three service-only public tables also have client grants. The safe fix requires policy-aware treatment of `is_owner_admin()`; do not revoke it from anon/PUBLIC until the 20 owner-only policies are moved to authenticated and the mixed resources read policy is split. Keep mail_sent_today for service_role, preserve trigger functions/triggers, and do not move pg_net without inventory. Production backup/restore remains the hard precondition for production changes.
