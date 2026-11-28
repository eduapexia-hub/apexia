# B2-F — Object-level Supabase least-privilege matrix and disposition

**Date:** 2026-11-28 (Asia/Kolkata)  
**Project:** `apexia Project` (`grpljrehqhauydoxvgwx`) — PostgreSQL 17.11.0.018  
**Evidence mode:** Read-only catalog queries against the existing project.  
**Status:** REVIEWED PROPOSAL / NOT APPLIED. This is not a production change approval.

## 1. Executive disposition

The live ACL review is now object-specific. It confirms broad existing and future grants in `public`, plus two direct jobs-table read surfaces that need column-level treatment. It does **not** establish an RLS bypass or an exploit.

- 27 public + 19 jobs base tables; RLS enabled on all 46.
- 45 policies; 20 RLS-enabled tables have no policies (16 jobs + 4 public operational tables).
- 8 jobs views are SELECT-granted to anon/authenticated and have no `security_invoker=true` reloption.
- 7 SECURITY DEFINER functions have anon/authenticated EXECUTE; two additional non-definer trigger routines have mutable search_path findings.
- Existing public table grants: anon and authenticated each have SELECT on 26/27 and INSERT/UPDATE/DELETE on 25/27. service_role has SELECT/INSERT/UPDATE/DELETE on 27/27.
- Public default privileges for objects created by both postgres and supabase_admin grant all table privileges, sequence SELECT/USAGE/UPDATE and function EXECUTE to anon, authenticated and service_role.
- Jobs defaults are narrower: service_role only.
- No public-schema sequences were found in the inspected inventory. In jobs, authenticated has SELECT/USAGE on `job_notices_id_seq` and `jobs_audit_id_seq`; anon has no jobs-sequence privileges.
- The migration inventory remains empty. Do not fabricate migration history or baseline the live schema by inference.

**No DDL, DML, GRANT, REVOKE, RLS, Auth, extension, migration-ledger, backup, restore or configuration operation was executed.**

## 2. Role principles

| Role | Intended boundary |
|---|---|
| `anon` | SELECT only on explicitly public, published/approved projections. No write privileges. No user, operational, audit, upload, mail or push data. |
| `authenticated` | Public published reads plus own student records; owner/editor administrative writes only where an existing owner policy and application caller are verified. Preserve the profile-role and owner-policy helper dependencies. |
| `service_role` | Server/Edge Function data operations; preserve required full DML and sequence access. Never expose its key to browsers. |
| `postgres` / `supabase_admin` | Object owners/administrative creators; not client API roles. Preserve ownership and platform operations. |
| `PUBLIC` | Remove default EXECUTE on new public functions and remove direct API execution on helper/trigger functions unless explicitly required. |

The grants layer determines whether a role can reach an object; RLS then restricts rows. A grant alone is not proof that a role can see or change rows.

## 3. Public base-table matrix (27 tables)

The matrix below records the **intended target** inferred from live policies and verified repository callers. It is a review baseline, not permission to apply ACL changes. Every owner direct-write path still requires authenticated-session tests.

| Object group | Tables | anon | authenticated | service_role | Disposition |
|---|---|---|---|---|---|
| Published learning/content | `exam_families`, `exams`, `chapters`, `lessons`, `questions`, `tests`, `test_questions` (published-test links; see missing policy below), `notifications_posts`, `current_affairs`, `plans`, `resources`, `subjects`, `syllabus_map`, `feed_items` | SELECT only, RLS-filtered | SELECT + owner-policy DML; RLS | Full server DML | Preserve public read and owner workflow; check column exposure and status filters. |
| Site configuration | `site_settings` | SELECT only for key `apex-v1` | SELECT public `apex-v1`; owner-policy DML | Full server access | Browser caller `fetchLiveSettings()` reads only `key='apex-v1'`; keep that public settings row but narrow the current `USING (true)` policy to the single public key. Never store secrets in its JSON value. |
| User-owned records | `profiles`, `lesson_progress`, `attempts`, `follows` | No direct access | Own-row SELECT/DML; owner read only where policy allows | Full server DML | Retarget own-row policies to authenticated where currently PUBLIC; preserve signup/profile role guard. |
| Owner operations | `audit_logs`, `email_jobs`, `sources` | No direct access | Owner-only; audit_logs SELECT/INSERT only, others according to owner policy | Full server DML | No anon access. Confirm admin UI callers before changing authenticated grants. |
| Editorial blueprint version | `apexia_editorial_blueprint_versions` | No client access until contract confirmed | No client access until contract confirmed | Full server DML | No browser/Edge Function consumer found in the inspected app source set; existing public-read policy exposes `document` and metadata columns. Confirm whether it is an intended public API before retaining it. |
| Internal operational data | `apexia_editorial_blueprint_upload_chunks`, `mail_log`, `push_log`, `push_subscriptions` | None | None | Full server DML | Four RLS/no-policy tables; RLS currently fails closed, but broad table grants are unnecessary. `push_subscriptions` contains endpoint/subscription payload fields. |

### Public-policy observations

- Published-content policies commonly target `PUBLIC` rather than explicitly `anon, authenticated`. They should be made role-specific without changing their predicates.
- Owner policies commonly target `PUBLIC` and call `public.is_owner_admin()`; the helper currently returns true only for profile role `owner`, despite its name. Do not silently extend it to `admin` or alter role semantics.
- `profiles` has authenticated own-row policies and an owner-read policy; `public.apexia_current_profile_role()` is used by the authenticated update policy.
- `attempts`, `follows`, and `lesson_progress` use `auth.uid() = user_id`-style ownership. For unauthenticated `anon`, `auth.uid()` is NULL and these predicates fail closed, but the anon grants are still unnecessary.
- `site_settings.value` is intended public display configuration for key `apex-v1` (never secrets); restrict public row visibility to that key. `profiles` fields, `audit_logs.detail`, and editorial blueprint `document` remain sensitive visibility-review targets. No row values were read.

## 4. Jobs base-table matrix (19 tables)

All 19 jobs base tables have RLS enabled and service_role full DML. Sixteen have no policies and no anon/authenticated table grants. The only three direct client SELECT surfaces are:

| Table | anon/auth SELECT | Policy | Required disposition |
|---|---|---|---|
| `jobs.job_notices` | Yes | Published rows only | High priority: table-level SELECT currently exposes every column of published rows, including `payload`, `signature`, `source_file`, parent/snapshot/diagnostic metadata. Replace with approved column-level SELECT or a curated invoker view; keep published-row predicate. |
| `jobs.job_sources` | Yes | `USING (true)` | High priority: direct SELECT exposes operational fields such as `diag_detail`, `egress`, `parser`, `watch_urls`, `wrap_aliases`, provenance and diagnostics. Revoke direct broad SELECT after a tested curated API replacement. |
| `jobs.jobs_live_version` | Yes | `USING (true)` | Public version indicator; confirm `version/updated_at` are intended public metadata. |

The 16 jobs tables with no client grants/policies are: `authority`, `authority_post`, `department`, `exam`, `exam_authority`, `exam_post`, `jobs_audit`, `notice_vacancy`, `post`, `post_department`, `register`, `register_member`, `vacancy`, `vacancy_post`, `vacancy_supersedes`, `watch_config`. Keep them service_role-only unless a specific client consumer is demonstrated.

## 5. Jobs public-view column review (8 views)

All eight views are owned by postgres, have anon/authenticated SELECT, and have no `security_invoker=true` reloption. PostgreSQL 17 supports invoker views, but conversion alone is unsafe: the base tables generally have no client grants/policies. First define minimal underlying column grants and RLS; then test each view under anon/authenticated.

| View | Current output columns | Recommended disposition |
|---|---|---|
| `jobs.authority_public` | slug, name, name_bn, host, category, roles, public_label, status, origin, contact, notes, source_url | Remove/withhold `contact`, `notes`, and likely `origin`; decide whether `roles` is truly public. Retain only the minimum authority identity/public-label/source fields. |
| `jobs.exam_public` | slug, name, name_bn, authority_slugs, stages, subjects, posts_covered, source_url | Candidate public projection; verify all fields are curated public metadata. |
| `jobs.notice_public` | host, item_key, kind, title, memo, href, start_date, end_date, deadline, public_state, authority_slug | Candidate public projection; classify `memo` and preserve only published rows. |
| `jobs.post_public` | slug, name, name_bn, group_code, department_slug, source_url | Candidate public projection; verify source URL and department fields. |
| `jobs.register_public` | key, title, total, named, members | Candidate public aggregate; verify counts/member slugs are intended public. |
| `jobs.source_public` | slug, name, host, category, cadence, status, public_label, watch_urls, parser | Remove `watch_urls` and `parser`; review cadence/status. |
| `jobs.vacancy_public` | slug, title, authority_slug, posts, notice_ref, posted_on, deadline, selection_method, source_url | Candidate public projection; verify vacancy lifecycle and notice reference. |
| `jobs.watch_public` | authority_slug, host, cadence, listing_url, parser_family, methods, tls_profile, deep_links, district_path | Internal monitoring configuration. Revoke anon/auth SELECT or move to an unexposed schema after checking consumers; do not expose TLS, parser, deep-link or district-path internals. |

Do not use `CREATE OR REPLACE VIEW` to remove/reorder existing columns; PostgreSQL view replacement has compatibility constraints. A new versioned curated view plus caller migration is safer than dropping/recreating a live view. Do not change view ACLs until the consumer inventory and browser checks exist.

## 6. Function EXECUTE matrix (9 reviewed functions)

| Function | Live attributes / caller dependency | Target disposition |
|---|---|---|
| `jobs.search(text)` | SECURITY DEFINER; fixed `search_path=jobs, pg_temp`; returns up to 40 authority/exam/post/published-notice search results | Keep anon/auth EXECUTE only if confirmed as the intended public search RPC. Revoke PUBLIC; retain explicit anon/auth grants. Add empty/oversized-input behavior tests. |
| `public.apexia_current_profile_role()` | SECURITY DEFINER; fixed path; referenced by authenticated profile-update policy | authenticated + service_role as required; revoke anon and PUBLIC. Never blanket-revoke authenticated. |
| `public.is_owner_admin()` | SECURITY DEFINER; fixed path; used by owner policies; checks `role='owner'` only | authenticated + service_role as required; revoke anon and PUBLIC. Confirm whether admin is intentionally excluded before changing function semantics. |
| `public.handle_new_user()` | SECURITY DEFINER trigger on `auth.users`; inserts student profile; role hard-coded to student | Trigger-only; revoke direct PUBLIC/anon/authenticated/service_role EXECUTE after confirming trigger creation ownership. Preserve trigger and signup test. |
| `public.prevent_profile_role_escalation()` | SECURITY DEFINER trigger on `public.profiles`; blocks untrusted role changes | Trigger-only; revoke direct API EXECUTE from PUBLIC/anon/authenticated/service_role; preserve trigger and service-role role assignment tests. |
| `public.mail_sent_today()` | SECURITY DEFINER; returns count of sent mail rows; no owner check in body | Sensitive operational count. Revoke anon/PUBLIC; authenticated only after adding an internal owner check and confirming admin UI caller; keep service_role if server caller needs it. |
| `public.push_sub_count()` | SECURITY DEFINER; returns count of active push subscriptions; no owner check in body | Same as mail count; authenticated only after internal owner check and caller confirmation; never anon/PUBLIC. |
| `public.touch_syllabus_map()` | Non-definer trigger on `public.syllabus_map`; mutable search_path | Trigger-only; revoke direct API EXECUTE; set a fixed safe search_path and qualify object references. |
| `jobs.bump_live_version()` | Non-definer statement trigger on `jobs.job_notices`; mutable search_path | Trigger-only; revoke direct API EXECUTE; set a fixed safe search_path and qualify object references. |

Trigger execution is not a public RPC contract. Do not blanket-revoke all functions in a schema: policy helpers and intended public search are distinct from trigger routines.

## 7. Default privileges and sequences

Observed public default ACLs, for **both** object-creating roles `postgres` and `supabase_admin`:

- New tables: `arwdDxtm` for anon, authenticated and service_role.
- New sequences: `rwU` for anon, authenticated and service_role.
- New functions: EXECUTE for anon, authenticated and service_role.
- Jobs schema defaults: service_role only.
- No public sequences were found in the current inventory. Authenticated has SELECT/USAGE on jobs `job_notices_id_seq` and `jobs_audit_id_seq`; review necessity. service_role has required jobs sequence privileges.

**Candidate:** narrow future public defaults for both creator roles by revoking table/sequence grants from anon/authenticated and function EXECUTE from PUBLIC/anon/authenticated, while retaining service_role. Existing objects need a separate explicit ACL migration. Do not assume changing defaults repairs existing grants.

## 8. Repo/live schema and migration provenance

- Tracked `supabase/schema.sql` defines 18 public tables; live public has 27. Nine live tables are absent: `resources`, `sources`, `feed_items`, `email_jobs`, `mail_log`, `push_subscriptions`, `push_log`, `apexia_editorial_blueprint_versions`, `apexia_editorial_blueprint_upload_chunks`.
- Live `profiles` and `syllabus_map` have expanded columns relative to tracked schema.
- The 19-table jobs schema is absent from inspected tracked schema and the two tracked migrations.
- Supabase migration inventory is empty despite populated live objects, including `jobs.job_notices` (7 rows at prior read-only count).
- No historical migrations were fabricated. No live schema baseline was written.

This is an unresolved provenance gap. Recover the authoritative original SQL/change history before any migration-ledger repair or schema baseline.

## 9. Free validation, rollout and rollback gates

The zero-budget constraint excludes paid Supabase branches, paid projects, upgrades, external DB services and any chargeable test path. Existing production is not a destructive test target.

Before any ACL/view/function migration:
1. Recover authoritative schema SQL and migration ownership/history.
2. Verify exact application/Edge Function callers for every table/view/RPC and confirm owner/admin direct-write behavior.
3. Define a reviewed SQL migration with preflight assertions, explicit grants, post-change ACL assertions and a rollback script.
4. Validate in a genuinely free disposable PostgreSQL/Supabase environment. If no such environment is available within existing free allowance, keep the integration test BLOCKED.
5. Obtain explicit owner approval for the object-specific change set.
6. Obtain a usable backup/export and prove restore/rollback without touching production.
7. Apply only in an approved maintenance window; immediately re-query grants/policies/views/functions and run anon, authenticated student, owner/admin and service_role tests.
8. Re-run Supabase security/performance/health advisors and compare exact before/after findings.

**Current validation achieved:** read-only live catalog/ACL/dependency reconstruction and static review against Supabase documentation. No SQL syntax execution, simulated ACL test, browser/auth test, backup/restore or rollback drill was run.

## 10. Official documentation used

- [Supabase — Securing your API](https://supabase.com/docs/guides/api/securing-your-api) (grants + RLS, default privileges, function EXECUTE).
- [Supabase — Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security) (views bypass RLS by default; Postgres 15+ `security_invoker`; policy target roles).
- [Supabase — Auth architecture](https://supabase.com/docs/guides/auth/architecture) (trigger and Auth schema security context).

## 11. Final status

- Object-level inventory and proposed least-privilege dispositions: **PASS as review evidence**.
- Production ACL/RLS/view/function remediation: **NOT APPLIED / BLOCKED**.
- Schema/migration provenance: **OPEN / BLOCKED**.
- Stage 1/2 persistence proof: **BLOCKED**.
- Backup/restore/rollback: **BLOCKED**.
- Browser/auth runtime: **BLOCKED**.
- B2-F: **IN_PROGRESS / BLOCKED / NOT ACCEPTED**.
- B2-G/H: **NOT STARTED**.


## 12. Follow-up catalog check — RLS enforcement and column ACLs

A second read-only catalog query after the initial matrix draft confirmed:

- RLS enabled: 46/46 base tables.
- FORCE ROW LEVEL SECURITY: 0/46 tables. Table owners and roles with BYPASSRLS therefore retain their normal bypass semantics; this is not itself a defect, but it matters when evaluating owner-executed views and SECURITY DEFINER functions.
- Explicit column-level ACLs: 0/466 user columns across the 46 base tables. The anon/authenticated column privileges observed earlier are inherited from broad table-level grants, not from a curated column-level allowlist.

**Implication:** the jobs direct-read risk is table-wide rather than an accidental isolated column grant. A safe future design needs either (a) a curated SECURITY INVOKER view plus minimum underlying column grants and RLS, or (b) a carefully reviewed owner-executed projection with an explicit, narrow output contract and function/view access controls. Do not enable FORCE RLS globally; evaluate it only per table after owner, trigger, service-role and SECURITY DEFINER dependencies are mapped.


## 13. Application and Edge Function caller inventory

Repository source was inspected on the active B2 branch. This is a concrete caller inventory for the checked-in application, not proof that no external client exists.

| Caller | Objects / operations | Required security behavior |
|---|---|---|
| `components/SiteChrome.tsx` → `lib/bridge.ts` | Public read `site_settings.value, updated_at` for `key='apex-v1'`; owner publish/pull of settings | Keep one public settings row readable; narrow current public-read policy to `key='apex-v1'`; owner-only writes. No secrets in value JSON. |
| `lib/bridge.ts`, Admin Studio | Public published reads from content tables; owner upserts/updates on `plans`, `exam_families`, `exams`, content tables; `audit_logs` writes | Preserve authenticated owner RLS writes; anon SELECT only where content policy says published. Service role unaffected. |
| `components/OnboardingWizard.tsx` | Upsert own `profiles` row | Keep authenticated own-profile INSERT/UPDATE and trigger-created default student role. |
| `components/OwnerGate.tsx`, `components/AdminStudents.tsx` | Authenticated `profiles` role check; owner reads profile register; RPC `push_sub_count()` | Preserve owner profile read; add owner check inside `push_sub_count()` before retaining authenticated EXECUTE. UI gate is role `owner`, not generic admin. |
| `components/AdminEditors.tsx` | Owner reads/writes `tests` and `test_questions`; reads published `questions` and `subjects` | Preserve owner DML. Student read path is separate and currently incomplete (next row). |
| `lib/livepool.ts`, `app/tests/live/page.tsx` | Student read of `tests`, `test_questions`, `questions`; reads `exams` and `notifications_posts` | **Missing live policy:** `test_questions` has only owner policy, but student code SELECTs published test links. Add a separate SELECT policy limited to links whose parent test is published, after anon/auth tests. Do not revoke student SELECT. |
| `components/LiveBoard.tsx`, `lib/feed.ts` | Public read published `notifications_posts` and `feed_items`; owner reads drafts/queue and `sources`, owner updates `feed_items` | Keep public published predicates; owner-only draft/source access and writes. |
| `components/SyllabusMapEditor.tsx` | Owner reads/updates `syllabus_map` | Preserve authenticated owner DML and audit logging. UI is under owner gate. |
| `components/FeedQueue.tsx` | Owner UI calls `mail_sent_today()` | Keep authenticated owner call only after adding internal owner authorization; do not expose count to anon or ordinary authenticated users. |
| `supabase/functions/mail-lifeline/index.ts` | service_role reads `profiles`, `feed_items`; inserts `mail_log`; calls `mail_sent_today()` | Preserve service_role execution and DML. The function should explicitly allow service_role plus authenticated owner, while denying anon/PUBLIC/ordinary authenticated. |
| `supabase/functions/push-lifeline/index.ts` | service_role reads/writes `push_subscriptions`, `push_log`, `feed_items` | Preserve service_role-only table access; do not grant client access to endpoints or subscription payloads. |
| `supabase/functions/feed-fetcher/index.ts` | service_role reads/writes `sources`, `feed_items`, inserts `audit_logs` | Preserve service_role DML; sources/audit logs remain owner/server-only. |
| Jobs static pages / search | Inspected `app/jobs/pages/jobs.js`, `search.js` and generated jobs page builder; no Supabase client or jobs view/RPC caller found | No in-repo consumer was found for the eight `jobs.*_public` views or `jobs.search(text)`. Keep external/API consumers as an unresolved possibility; do not revoke until that inventory is complete. |

### 13.1 Newly identified student test-link policy gap

The live policy inventory shows `public.test_questions` has only the owner policy (`FOR ALL` using `is_owner_admin()`). The repository's student `lib/livepool.ts` queries `test_questions` to assemble published tests. The parent `tests` table has a public published-read policy, but the join table does not have a corresponding published-test SELECT policy. Therefore a non-owner student query is expected to be filtered by RLS even though table-level SELECT is granted. This is a likely live-test functionality defect and must be verified with anon/authenticated tests before B2-F acceptance.

Candidate policy shape (not applied): SELECT to anon/authenticated on `public.test_questions` only when an `EXISTS` parent row in `public.tests` has the same `id` and `status='published'`. Existing owner policy remains for admin DML.

### 13.2 Function caller dispositions refined

- `mail_sent_today()`: used by the owner Admin Studio and by the mail-lifeline Edge Function using service_role. Target EXECUTE: authenticated owner only (function must check `is_owner_admin()`) plus service_role; revoke anon/PUBLIC. The service-role path must be explicitly allowed inside the function.
- `push_sub_count()`: used by the owner Admin Students panel. Target EXECUTE: authenticated owner only (function must check `is_owner_admin()`) plus service_role only if a future server caller is confirmed; revoke anon/PUBLIC.
- `jobs.search(text)`: no in-repository caller found in inspected jobs source; keep its client EXECUTE status unresolved until external consumers are ruled out.



## 14. Source SQL and production-diagnostic caller notes

The live function/policy shapes align with checked-in manual SQL artifacts, but the Supabase migration inventory is empty; this confirms source intent, not when/how each script was applied:
- `supabase/step14_bridge_policies.sql` defines the owner-only policy helper and the public-read/owner-write `site_settings` shape. Live `site_settings` currently has `public read settings USING (true)`; checked-in `lib/bridge.ts` reads only `key='apex-v1'`.
- `supabase/step527_mail.sql` creates `mail_sent_today()` and grants it to anon/authenticated. Live function is SECURITY DEFINER, returns integer, has `search_path=public`, reads `mail_log`, and has no owner/service-role guard.
- `supabase/step531_push.sql` creates `push_sub_count()` and grants it to anon/authenticated. Live function is SECURITY DEFINER, returns integer, has `search_path=public`, reads `push_subscriptions`, and has no owner guard.
- `components/FeedQueue.tsx` calls `mail_sent_today()`; `supabase/functions/mail-lifeline/index.ts` also calls it using service_role. The correct future guard must allow service_role OR `is_owner_admin()`, and deny anon/ordinary authenticated.
- `components/AdminStudents.tsx` calls `push_sub_count()` inside the owner-gated Admin Studio. Its future guard should allow owner only (plus service_role only if a real server caller is later added).
- `lib/bridge.ts` includes a diagnostic probe that upserts and deletes a `site_settings` test row. It was not invoked; production write probes are not a substitute for a free isolated test environment.

The current owner gate in `components/OwnerGate.tsx` checks `profiles.role === 'owner'`; `public.is_owner_admin()` likewise checks only role `owner`. Do not broaden to a separate `admin` or `editor` role without an owner decision and tests.
