# Senior Session 28 — B2F validation authorization audit

- **Date/timezone:** 2026-11-29, Asia/Kolkata
- **Role:** Senior developer / project controller
- **Task/milestone:** Continue M5 B2F; independently inspect validation authorization controls and record test limitations.
- **Repository:** `eduapexia-hub/apexia`
- **Branch:** `senior/m5-b2f-acceptance-2026-11-29`
- **Verified starting branch HEAD:** `249b4af4945fa4e0f86b6e7074a031f0e5d5355d`
- **Supabase validation project:** `pvrkpqtajiitmogvorwz` (`apexia-b2f-validation`)
- **Production project:** `grpljrehqhauydoxvgwx` (not modified)
- **Ending branch SHA:** pending report/index commits; resolve branch HEAD after commit.

## 1. Owner direction and scope

Owner instructed continuation of B2F using the isolated `apexia-b2f-validation` Supabase Free project. Preserve strict $0 budget, keep production separate, verify through actual SQL/catalog/security-advisor checks, and maintain the append-only GitHub session archive. No production changes are authorised by this session.

## 2. Context recovered

Read the Library document `ApexjobmasterGPT.md` Version 2.0, Supabase plugin skill, project-control README/current state/roadmap/work register/acceptance gates, B2F recovery runbook and Sessions 24–27. The current branch is the B2F acceptance branch.

## 3. Validation database findings

### 3.1 Owner authorization helper

Inspected `public.is_owner_admin()` definition, grants and all policy references.

- Function is SQL, STABLE, SECURITY DEFINER, with fixed `search_path = public, pg_temp`.
- It returns whether `public.profiles.id = auth.uid()` has role `owner`.
- EXECUTE grants are `postgres`, `authenticated`, and `service_role`; `anon` is not granted EXECUTE.
- It is referenced by owner-only policies across audit_logs, chapters, current_affairs, email_jobs, exam_families, exams, feed_items, lessons, mail_log, notifications_posts, plans, profiles, push_subscriptions, questions, resources, site_settings, sources, subjects, syllabus_map, test_questions and tests; resources_public_read also uses it as an owner exception.
- Tested under actual PostgreSQL `authenticated` role with no JWT subject: `auth.uid() IS NULL`, function result `false`.
- Tested under `authenticated` with a synthetic UUID not present in profiles: owner check `false`, visible profile rows 0, visible attempts 0.
- Validation has zero profile rows, so no real owner or student JWT subject can be exercised in this environment yet.

**Decision:** retain the helper and authenticated EXECUTE. The advisor's single authenticated SECURITY DEFINER finding is expected for a policy helper; it is not a reason to remove the helper. Its fixed search_path and non-anon grant are positive controls. A real owner/student JWT test remains required before B2F seal.

### 3.2 Profile role escalation guard

Inspected `apexia_current_profile_role()`, `prevent_profile_role_escalation()` and profile triggers.

- `apexia_current_profile_role()` is SECURITY INVOKER with fixed `search_path = public, pg_temp`.
- `prevent_profile_role_escalation()` is SECURITY DEFINER with fixed `search_path = public, pg_temp`; it rejects non-trusted inserts with roles other than `student` and rejects non-trusted role changes.
- The enabled, non-internal trigger `trg_prevent_profile_role_escalation` is attached to `public.profiles`.
- No real profile rows exist, so trigger behaviour was inspected but not exercised with real authenticated INSERT/UPDATE requests.

### 3.3 RLS and grants

- The validation security advisor reports 13 `rls_enabled_no_policy` INFO findings.
- Direct table privilege inspection confirms both `anon` and `authenticated` have no SELECT/INSERT/UPDATE/DELETE privileges on those 13 tables.
- Public-facing content tables with client grants have RLS policies for published content and/or owner-only writes; student-owned attempts/follows/progress policies constrain rows by `auth.uid()`.
- Anon-role read smoke test against lessons, exams and tests returned 0 rows. These tables currently contain no records, so this is an execution/privilege smoke test only, not proof of unpublished-row filtering.
- Row counts for profiles, lessons, exams, tests, attempts, test_questions and questions were all zero. The validation DB is schema/ACL-ready but has no test identities or content fixtures.

### 3.4 Advisor status

Latest validation security advisor result still has:
- 13 RLS-enabled-without-policy INFO findings (no client table privileges on those objects).
- One authenticated SECURITY DEFINER warning for `public.is_owner_admin()` (documented intentional RLS helper).
No validation database changes were made.

## 4. Tests performed

SQL/catalog tests executed against validation project:
1. Read function definition, SECURITY DEFINER flag, search_path and EXECUTE grantees for `public.is_owner_admin()`.
2. Enumerated all policies referencing `is_owner_admin()`.
3. Executed helper as PostgreSQL `authenticated` with no JWT subject: returned false.
4. Executed helper as `authenticated` with synthetic non-existent UUID: returned false.
5. Enumerated table grants for anon/authenticated across public/jobs.
6. Enumerated public RLS policies and verified owner/student/published-content policy structure.
7. Executed anon read smoke test on lessons/exams/tests: zero rows returned.
8. Inspected profile role helper and trigger definitions; verified trigger is enabled.
9. Queried row counts: all seven inspected user/content tables had zero rows.
10. Re-ran validation security advisor.

An initial combined anon smoke query attempted to read `public.profiles` and correctly failed with permission denied; it was removed from the anon test and no grants were changed.

## 5. Production boundary

Production remains unchanged. Prior Session 26/27 findings remain open: production has eight SECURITY DEFINER views, seven SECURITY DEFINER functions executable by anon/authenticated, mutable search_path warnings, extension-placement warning and leaked-password-protection disabled. These need a separately backed-up, production-specific remediation plan and cannot be solved by changing validation.

## 6. Decisions and acceptance status

- No SQL migrations or DDL/DML were applied.
- No auth identities, test records or content fixtures were created.
- No Supabase project settings or billing settings were changed.
- No production change or merge was made.
- B2F remains **NOT SEALED**.
- B2G remains blocked.
- This session does not claim owner/student JWT acceptance, persistence acceptance, backup/restore acceptance or rollback acceptance.

## 7. Blockers and next actions

1. Populate validation only with controlled synthetic owner/student accounts and minimum safe fixtures, using approved Auth signup/test process; do not invent real user identities or use production personal data.
2. Run actual PostgREST/API JWT tests for anon, student and owner: own-profile boundaries, role escalation denial, owner-only writes, published-only reads, and student isolation. Record request/response status and read-back.
3. Execute Stage 1/Stage 2 persistence and read-back tests once the agreed contract is confirmed.
4. Production backup and isolated restore remains a hard prerequisite before any production remediation; see `B2F_NO_COST_BACKUP_RESTORE_RUNBOOK.md`.
5. Resolve production view/function grants and advisor findings with production-specific migration files, then independent review.
6. Complete rollback evidence and independent B2F review before seal.

## 8. Handover

The validation owner helper should not be removed to silence the advisor. It is required by many owner-only RLS policies and is not executable by anon. Validation currently has no profiles or content rows; this prevents real owner/student JWT and row-filter acceptance. Continue by creating controlled synthetic validation identities/fixtures and exercising the real API path. Keep production untouched and maintain the zero-cost boundary.
