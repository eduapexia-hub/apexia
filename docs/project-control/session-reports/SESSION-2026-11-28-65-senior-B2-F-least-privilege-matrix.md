# Senior Session 65 — B2-F object-level least-privilege review and remediation design

**Date:** 2026-11-28 (Asia/Kolkata)  
**Role:** Senior project controller / sole developer  
**Scope:** B2-F only. B2-G/H not started.  
**Starting active branch:** `senior/m5-b2-identity-reconciliation-2026-11-27`  
**Starting PR head:** `6fc3bdfbc914b680b06d4f72680a17b703f88b88`  
**PR:** #10 OPEN / DRAFT / UNMERGED; base `jobs/m5-primary-recovery`.  
**Environment:** Existing Supabase project only; PostgreSQL 17.11.0.018.  
**Budget:** Zero. No paid branch, upgrade, service, external DB or chargeable validation path.

## 1. Instructions and recovery

Read `ApexJobMasterGPT.md` in the Library in full, including the operating loop, mandatory session archive, project-control centre, senior-only security authority, Supabase approval gate, and M5 acceptance requirements. Read the session archive index and latest B2-F reports 60–64, current state, blockers, work register, evidence index, acceptance gates, branch authority and PR #10 metadata.

Recovered active B2 branch and verified PR #10 remains the sole integration path. No junior execution or review dependency. Owner's hard zero-budget constraint and B2-F-before-B2-G order were preserved.

## 2. Work performed — read-only Supabase

Re-queried the existing Supabase project using catalog SQL and Supabase advisors. No SQL writes or project changes.

### 2.1 Role/table ACL counts

- Public base tables: 27; jobs base tables: 19.
- All 46 base tables have RLS enabled.
- Public anon grants: SELECT on 26/27; INSERT/UPDATE/DELETE on 25/27.
- Public authenticated grants: SELECT on 26/27; INSERT/UPDATE/DELETE on 25/27.
- Public service_role grants: SELECT/INSERT/UPDATE/DELETE on 27/27.
- Jobs anon/authenticated direct SELECT: only `job_notices`, `job_sources`, `jobs_live_version`; no client DML on jobs base tables.
- Jobs service_role: full table DML on 19/19.
- 20 no-policy tables: 16 jobs tables + four public operational tables. RLS no-policy is fail-closed for ordinary roles; this is not proof of data leakage.

### 2.2 Newly isolated high-priority direct jobs-table exposure

The prior report focused on the eight views. This session also verified the three direct jobs-table SELECT surfaces:

- `jobs.job_notices` has a published-row SELECT policy, but client roles have table-wide SELECT across all columns of those rows, including `payload`, `signature`, `source_file`, parent/snapshot and other internal metadata.
- `jobs.job_sources` has a `USING (true)` SELECT policy and table-wide SELECT, exposing diagnostic fields including `diag_detail`, `egress`, `parser`, `watch_urls`, `wrap_aliases`, provenance and confidence fields.
- `jobs.jobs_live_version` exposes version metadata to both client roles.

These are column-exposure concerns requiring a curated/column-grant replacement and caller tests, not evidence of exploitation.

### 2.3 Default ACLs and sequences

Read-only `pg_default_acl` confirms that both postgres and supabase_admin default privileges in public grant:
- all table privileges to anon/authenticated/service_role;
- sequence SELECT/USAGE/UPDATE to anon/authenticated/service_role;
- function EXECUTE to anon/authenticated/service_role.

Jobs defaults are service_role-only. No public sequences were found; authenticated has SELECT/USAGE on jobs `job_notices_id_seq` and `jobs_audit_id_seq`. Candidate default-privilege changes preserve service_role defaults.

### 2.4 View/function/trigger dependencies

Reconfirmed eight owner-executed jobs views with client SELECT; seven SECURITY DEFINER functions with anon/authenticated EXECUTE; two non-definer mutable-search-path trigger routines; four relevant triggers including auth.users profile creation.

Function dependencies:
- `apexia_current_profile_role()` and `is_owner_admin()` are policy helpers; keep authenticated execution.
- `handle_new_user()` and `prevent_profile_role_escalation()` are trigger-only.
- `touch_syllabus_map()` and `jobs.bump_live_version()` are trigger-only and need fixed search_path.
- `jobs.search(text)` is the intended public search candidate; preserve anon/auth only if product callers confirm.
- `mail_sent_today()` and `push_sub_count()` return operational counts without an internal owner check; restrict anon/PUBLIC and add owner authorization before retaining authenticated RPC use.

The eight views require per-column review. `authority_public` includes contact/notes; `source_public` includes watch URLs/parser; `watch_public` exposes TLS, parser, deep-link and district-path monitoring details. Blind SECURITY INVOKER conversion remains unsafe without base-table grants and RLS.

### 2.5 Supabase documentation review

Used current Supabase documentation for API grants/default privileges, RLS role-targeting and PostgreSQL 15+ security-invoker views:
- https://supabase.com/docs/guides/api/securing-your-api
- https://supabase.com/docs/guides/database/postgres/row-level-security
- https://supabase.com/docs/guides/auth/architecture

## 3. Durable artifacts prepared

- `docs/project-control/evidence/B2-F-RUNTIME-DEPLOYMENT/B2F_LEAST_PRIVILEGE_MATRIX_AND_DISPOSITION_2026-11-28.md`: table/view/function/default-privilege matrix, public column disposition, target roles and validation prerequisites.
- `docs/project-control/evidence/B2-F-RUNTIME-DEPLOYMENT/B2F_CANDIDATE_ACL_REMEDIATION_NOT_APPROVED_2026-11-28.sql`: commented-only candidate SQL. All statements remain commented; executing the file as-is performs no database operation.

No migration file was added under `supabase/migrations`, because the live migration provenance is unresolved and the proposal is not approved for execution.

## 4. Validation and limitations

- Live catalog SQL: PASS as read-only inventory.
- Supabase security/performance/health advisors: queried; existing findings remain.
- Static review of candidate SQL and object dependencies: PASS as documentation review only.
- SQL syntax execution, transaction simulation, ACL role impersonation, browser/auth tests: NOT RUN.
- Non-production disposable DB: BLOCKED because no verified free isolated environment is available.
- Backup/restore/rollback: BLOCKED; no safe free restore target or verified drill.
- No production SQL/DDL, GRANT/REVOKE, RLS, function/view, Auth, extension, migration-ledger, data, backup, restore or deployment change.
- No paid branch or service; zero-budget constraint respected.

## 5. Disposition

Object-level least-privilege matrix and candidate remediation design are **COMPLETE AS REVIEW EVIDENCE**. Production remediation is **NOT APPLIED**. This is not sufficient to accept B2-F.

B2-F remains **IN_PROGRESS / BLOCKED / NOT ACCEPTED** because:
1. Deployed schema and migration provenance remain unresolved (empty ledger; jobs DDL absent from tracked SQL).
2. In-repository application/Edge Function callers are now mapped, but runtime owner/student behavior and external jobs API consumers remain unverified.
3. No free disposable validation and no backup/restore/rollback drill.
4. Browser-level anon, authenticated student, owner/admin and service_role checks remain outstanding.
5. Stage 1/2 persistence contract and non-production persistence proof remain outstanding.

B2-G/H remain NOT STARTED. B2 and M5 remain NOT ACCEPTED; G-02 FAIL; CF-M5-07 OPEN; B3 NOT READY / NOT STARTED; M6 CLOSED.

## 6. Exact next action for the next senior

Continue B2-F only. Recover the authoritative original jobs-schema SQL/change history and map every client/Edge Function consumer of the eight views, three direct jobs tables and seven RPCs. Confirm whether a genuinely free disposable Postgres route exists within the current free allowance. If not, retain the block; do not test by mutating production. Prepare a final object-specific SQL migration plus rollback only after provenance, callers and free validation are resolved, then obtain explicit owner approval before any production ACL/view/function/policy change.

**No B2-G/H work is authorised by this report.**


## Follow-up catalog verification

A second read-only catalog query confirmed 46/46 tables have RLS enabled but 0/46 have FORCE ROW LEVEL SECURITY. It also confirmed zero explicit column-level ACLs across 466 user columns. The client column privileges seen in the earlier query are inherited from broad table-level grants. This strengthens the need for a curated projection/column-grant design and means no global FORCE RLS change is recommended. No production changes were made.

Project-control update commits after the initial session report: e30d997e, 8cd68348, 35a623e8, 67652d53, 057509ac, 446f980f, c89db768, plus the matrix follow-up commit. The live PR head must be checked for the final session tip; PR #10 remains the sole draft integration path.


## Application caller and dependency review

Inspected the active branch's `app/`, `components/`, `lib/` and Supabase Edge Function source paths. Key caller findings are captured in the matrix. Confirmed client callers include:
- `lib/bridge.ts`: public settings/content reads; owner publishing of site_settings/plans/content; profile role reads; audit writes.
- `lib/livepool.ts` and `app/tests/live/page.tsx`: student reads of tests, test_questions, questions, exams and notifications_posts.
- `components/AdminEditors.tsx`: owner DML on tests/test_questions.
- `components/AdminStudents.tsx`: owner profile register and push_sub_count RPC.
- `components/FeedQueue.tsx`: owner mail_sent_today RPC.
- `components/SyllabusMapEditor.tsx`: owner syllabus_map DML.
- Edge Functions mail-lifeline, push-lifeline and feed-fetcher use service_role for their tables; preserve those grants.
- Inspected jobs static page/search source had no Supabase client, jobs public view or jobs.search caller. External consumers remain unverified.

**New likely student workflow gap:** live `test_questions` has only the owner RLS policy, while student code queries the table to assemble published tests. Additive SELECT limited to rows whose parent test is published is a candidate; it is not applied. The `site_settings` public client reads only `key='apex-v1'`, so the public policy can likely be narrowed to that key after checking other public keys/callers.

No runtime browser/auth tests or production changes were performed.


## Caller-review clarification

The public site-settings client reads only `key='apex-v1'`; a key-scoped public SELECT policy is a candidate, while owner writes remain authenticated-owner only. The student live-test code's `lib/livepool.ts` queries `test_questions`, but deployed RLS currently has only the owner policy. This is a likely student live-test join gap; a published-parent SELECT policy is a candidate and remains unapplied. The mail counter is used by both the owner Admin Studio and mail-lifeline Edge Function; preserve owner + service_role, with an internal guard. The push counter is owner Admin Students UI only and needs an internal owner guard. The checked-in jobs pages use static generated data; no jobs view/RPC consumer was found in the inspected app source set.


## Exact function and diagnostic source reconciliation

Confirmed the deployed `mail_sent_today()` and `push_sub_count()` definitions against `supabase/step527_mail.sql` and `supabase/step531_push.sql`: both are SECURITY DEFINER integer counters with `search_path=public`, and neither contains an owner check. Their current grants include anon/authenticated. `FeedQueue` calls mail counter and mail-lifeline calls it under service_role; AdminStudents calls push counter under the owner-gated Admin Studio. The candidate guards are documented in the matrix/SQL proposal. `lib/bridge.ts` contains a site_settings upsert/delete diagnostic probe; it was not run against production.

Live `test_questions` policies were re-queried: only `owner write test_questions FOR ALL USING (is_owner_admin())`. The parent `tests` table has a public published-read policy. Student `lib/livepool.ts` reads `test_questions` to assemble published tests, so the missing published-parent SELECT policy is a likely student live-test gap. No policy or grant was changed.
