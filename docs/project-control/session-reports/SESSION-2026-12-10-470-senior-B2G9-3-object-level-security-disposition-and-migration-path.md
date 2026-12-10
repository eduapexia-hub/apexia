# Senior Session 470 — B2G-9.3 object-level security disposition and migration path

**Date:** 10 December 2026 (Asia/Kolkata)  
**Work ID:** `B2G9-3-SECURITY-DISPOSITION-470`  
**Repository/branch:** `eduapexia-hub/apexia` / `senior/b2g93-mail-content-safety-2026-12-10`  
**Starting HEAD:** `17aedb428cabb6f10208e06417ddd57a8d1537df`  
**PR #33:** OPEN / DRAFT / UNMERGED; [PR #33](https://github.com/eduapexia-hub/apexia/pull/33), stacked on PR #32.  
**PR #32 base head:** `3ed71f8b8981beaf059b885d09873b2b0ae6ea5d`.

## 1. Scope and authority

Continued from Session 469. The owner approved continued senior development. Under the canonical `ApexJobMasterGPT.md`, that general approval is not a specific authorization to change production SQL, migrations, grants, RLS, functions, Edge deployments, Cron, secrets, production data, merge/close PRs, accept M5 or start M6.

This session was read-only: production catalogue/function/policy/trigger/default-ACL metadata, Supabase project/Edge/migration/advisor metadata, repository source/control records, and one attempted zero-row REST probe. No personal/profile/mail/push/notice data rows were read.

**Not performed:** no production DDL/DML, migration apply, grants/policies/RLS changes, Edge deployment/invocation, Cron change, provider send, secret change, data export/deletion, branch rewrite, PR merge/close/retarget, paid resource activation or milestone acceptance.

## 2. Verified baseline

| Item | Verified position |
|---|---|
| PR #33 | OPEN / DRAFT / UNMERGED; starting head `17aedb428cabb6f10208e06417ddd57a8d1537df` |
| PR #32 | OPEN / DRAFT / UNMERGED; parent branch head `3ed71f8b8981beaf059b885d09873b2b0ae6ea5d` |
| PR #33 tested source | `18d8f4342b259476c8e57f8828ea866f53680e74`; Actions `48561695321` SUCCESS (32 mail tests, 4 push validation tests, TS/build and B2G-8.3–8.6) |
| PR #32 tested source | `2032052718d0a5e3503beadf8e74b1b731bf36d0`; Actions `48547797519` SUCCESS |
| Production | `grpljrehqhauydoxvgwx`, ACTIVE_HEALTHY, PostgreSQL 17.11 |
| Migration history | Supabase migration list empty; `supabase_migrations.schema_migrations` absent |
| Validation project | INACTIVE; its historical migrations are not production evidence |
| Deployed Edge Functions | mail-lifeline ACTIVE v4; push-lifeline ACTIVE v3 |
| Candidate objects | mail `last_attempt_at` / `reserve_mail_daily_slot` and push `push_rate_limits` / `consume_push_rate_limit` remain absent from production |

Later PR #33 commits after its tested mail source SHA are documentation-only, so the cited code CI remains applicable. It is not deployment evidence.

## 3. Individual function disposition

| Function | Live dependency/evidence | Disposition |
|---|---|---|
| `public.mail_sent_today()` | SECURITY DEFINER; PUBLIC/anon/auth/service EXECUTE. Deployed mail v4 calls it. The Session 469 rolling 24-hour log showed 48 HTTP 200 calls with `sb_secret_` key prefix and Supabase Deno Edge Runtime signature. | Preserve server execution until mail v4 is replaced. Keep PR #32's proposed client/Public revoke for after migration validation and runtime cutover. |
| `public.push_sub_count()` | SECURITY DEFINER; PUBLIC/anon/auth/service EXECUTE. No current app/Edge source callsite, cron command or pg_catalog dependency found; no 24h route log. Historical cumulative stats show one anon and one authenticated call each since 7-Nov reset, without timestamps. | No known in-repo or database-scheduler dependency; external/offline operator use not ruled out. Keep open pending compatibility confirmation. Preferred candidate: revoke PUBLIC/anon/auth and retain service_role. Current PR #32 push migration does not explicitly disposition it. |
| `public.is_owner_admin()` | Used by multiple live profile RLS policies. | Preserve; no blanket revoke. |
| `public.apexia_current_profile_role()` | Used by authenticated own-profile UPDATE policy. | Preserve pending policy redesign and positive/negative tests. |
| `public.handle_new_user()` | Enabled AFTER INSERT trigger on `auth.users`. | Preserve trigger dependency. |
| `public.prevent_profile_role_escalation()` | Enabled BEFORE INSERT OR UPDATE trigger on `public.profiles`. | Preserve trigger dependency. |
| `jobs.search(q text)` | SECURITY DEFINER; anon/auth EXECUTE; pinned `search_path=jobs, pg_temp`. Current Jobs UI was source-reviewed as using static `/jobs/search.json`; no 24h route log. | Actual custom-schema Data API exposure and external/legacy consumers remain unverified; no revoke or conversion recommended until those are established. |

## 4. Jobs schema and eight view findings

Live catalogue confirms `jobs` schema USAGE for anon/authenticated. Each of the eight views is postgres-owned, has `security_invoker=false`, and grants SELECT to anon/authenticated. This is a real catalogue-level owner-executed-view risk; it is **not** proof that HTTP access is enabled or that any row was disclosed.

| View | Selected columns |
|---|---|
| `jobs.authority_public` | `slug, name, name_bn, host, category, roles, public_label, status, origin, contact, notes, source_url` |
| `jobs.exam_public` | `slug, name, name_bn, authority_slugs, stages, subjects, posts_covered, source_url` |
| `jobs.notice_public` | `host, item_key, kind, title, memo, href, start_date, end_date, deadline, public_state, authority_slug` |
| `jobs.post_public` | `slug, name, name_bn, group_code, department_slug, source_url` |
| `jobs.register_public` | `key, title, total, named, members` |
| `jobs.source_public` | `slug, name, host, category, cadence, status, public_label, watch_urls, parser` |
| `jobs.vacancy_public` | `slug, title, authority_slug, posts, notice_ref, posted_on, deadline, selection_method, source_url` |
| `jobs.watch_public` | `authority_slug, host, cadence, listing_url, parser_family, methods, tls_profile, deep_links, district_path` |

Some projections include operational metadata (notably authority `contact/notes`, source `parser`, and watch `methods/tls_profile/deep_links/district_path`). No table or view data rows were read.

**Actual Data API exposure remains UNVERIFIED.** The SQL session's `current_setting('pgrst.db_schemas', true)` was NULL; the authenticator role config contained only preload/timeout settings. Supabase's current [custom-schema guide](https://supabase.com/docs/guides/api/using-custom-schemas) requires the custom schema to be added to Dashboard → API Settings → Exposed schemas in addition to SQL grants. That dashboard value is not available from the connected project/SQL actions.

A no-row GET probe with `Accept-Profile: jobs` and `limit=0` was attempted. Workspace DNS resolution failed before any HTTP request. It yields no evidence either way. Do not assert Jobs is exposed or unexposed.

Supabase documents the roles/grants plus RLS model in [Securing Your API](https://supabase.com/docs/guides/api/securing-your-api), and that ordinary views bypass underlying RLS unless `security_invoker=true` in [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security).

**Next evidence required:** obtain the live Dashboard API Settings → Exposed schemas value, or make a trusted network-capable no-row PostgREST probe. Then decide whether to keep/narrow/convert/move/revoke the views and `jobs.search` individually. No blanket change.

## 5. Registry grants, default ACLs and migration readiness

- `mail_log`, `push_log`, `push_subscriptions`: RLS enabled, zero policies, broad anon/auth table grants, including TRUNCATE, REFERENCES, TRIGGER and PostgreSQL 17 MAINTAIN. RLS does not cover TRUNCATE/REFERENCES. No direct HTTP/PostgREST TRUNCATE path was demonstrated; classify as excessive table ACL, not proven remote exploit. PR #32 ACL candidate is unapplied.
- `supabase_admin` default ACL entries exist across provider-managed schemas (cron, extensions, graphql, graphql_public, public and realtime). The 28-Nov snapshot header explicitly excludes provider-managed extension objects and `supabase_admin` defaults. No current relation in `public` or `jobs` is owned by `supabase_admin`. This is a documented snapshot exclusion, not demonstrated active object drift.
- PR #32 mail migration adds `last_attempt_at` and advisory-locked UTC-day reservation RPC. Push migration creates hashed mode/endpoint buckets and a rate-limit RPC; candidate push source validates allowlisted HTTPS push-service host families, checks subscription keys and keeps delivery modes disabled. Both SQL files remain hand-authored candidates, not CLI-generated or clean-DB validated.
- This workspace has no `psql`, `postgres`, `initdb`, Docker, Podman or Supabase CLI. The validation Supabase project is inactive; it was not restored or replaced under the $0 constraint.
- Mocked Supabase-JS tests validate request-builder contracts, not real Postgres transaction/concurrency, live RLS or deployed provider behavior. Applying migrations before matching Edge runtime deployment would create a version mismatch.

## 6. Acceptance truth

| Gate | Status |
|---|---|
| Mail content/link source correction | SOURCE CANDIDATE COMPLETE; exact CI PASS; not deployed |
| Mail/push runtime parity | OPEN — mail v4 / push v3 still deployed |
| Production migration ledger | BLOCKED — absent |
| Clean PostgreSQL 17 / concurrency validation | NOT RUN / BLOCKED by tools and inactive validation project |
| F9.3-007 Jobs schema exposure/view/search disposition | OPEN / UNVERIFIED |
| F9.3-011 registry/function least privilege | OPEN; migrations unapplied; push_sub_count compatibility check outstanding |
| RLS/trigger function dependencies | Individually classified; preserve current dependencies |
| supabase_admin defaults | RECONCILED as documented snapshot exclusion; no active public/jobs owned-object drift |
| Device, accessibility, owner route/write, data-rights, mailbox and provider tests | NOT RUN |
| Independent review and explicit owner acceptance | NOT OBTAINED |

B2G-9.3 remains **IN PROGRESS / NOT ACCEPTED / NOT SEALED**. B2G-9.4 NOT STARTED; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.

## 7. One next action

Obtain authoritative production Data API `Exposed schemas` evidence for project `grpljrehqhauydoxvgwx` (Dashboard API Settings, or a trusted network-capable no-row `Accept-Profile: jobs` probe). Then freeze the Jobs view/search disposition before clean PostgreSQL 17 migration validation.

No production mutation, deployment, merge or milestone acceptance occurred.
