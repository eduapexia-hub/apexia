# Senior Session 62 — B2-F extended Supabase security and provenance audit

- Date/timezone: 2026-11-28, Asia/Kolkata
- Role: Senior Project Controller / sole developer
- Scope: B2-F only. B2-G/H not started.
- Starting active branch head observed: `68149f8ec8f2ccab7d5ceb7af4a6d57a71c6c461`
- Active branch: `senior/m5-b2-identity-reconciliation-2026-11-27`
- PR #10: OPEN / DRAFT / UNMERGED; base `jobs/m5-primary-recovery@271595d05963fc1414fd3edf3afd3d057475b30e`; live PR head at audit: `68149f8ec8f2ccab7d5ceb7af4a6d57a71c6c461`.
- Compare against base: 903 commits ahead / 0 behind.

## 1. Work performed

1. Re-read the master protocol and active B2 branch-authority record; confirmed PR #10 remains the only B2 integration path.
2. Re-read the Session 61 report, current state, acceptance gates, B2-F audit, M5 baseline and Stage 2 schema reconciliation.
3. Independently re-queried Supabase project status, migrations, full table metadata, catalog definitions, function definitions, ACLs, policies, and security/performance/health advisors. All operations were read-only.
4. Read the two tracked Supabase migration files and compared their intended definitions/ACLs with live function definitions and ACLs.
5. Rechecked live PR #10 metadata and branch compare. No B2-G/H paths or changes were created.

## 2. Supabase facts revalidated

Project `apexia Project` (`grpljrehqhauydoxvgwx`) is ACTIVE_HEALTHY on PostgreSQL 17.11.0.018, region `ap-northeast-2`. `list_migrations` still returns an empty array. The deployed database has a populated `jobs` schema (19 tables) and `jobs.job_notices` with seven rows, while the tracked repo contains only two dated migration files for public profile-role and owner-only policy changes and no tracked DDL for the live jobs schema or `job_notices`.

The live catalog shows eight `jobs.*_public` views SELECT-granted to anon and authenticated. Their projections include authority contacts/notes/source URLs, exam/post metadata, notice details, vacancy fields, source registry data and watch internals (including listing URLs, parser family/methods, TLS profile, deep links and district paths). These views currently execute using view-owner permissions rather than invoker RLS. This is a real public API exposure surface requiring column-by-column product/security review; it is not proof of exploitation.

The live function catalog confirms seven SECURITY DEFINER functions have anon and authenticated EXECUTE:
- `jobs.search(text)` — search over authorities, exams, posts and published job notices; fixed search_path is present.
- `public.apexia_current_profile_role()` — reads only the caller's own role via `auth.uid()`; tracked migration explicitly grants authenticated and revokes PUBLIC, but the live ACL also grants anon.
- `public.handle_new_user()` — trigger function inserts a student profile; live ACL includes PUBLIC/anon/authenticated although trigger invocation does not require direct client EXECUTE.
- `public.is_owner_admin()` — helper called by owner/admin RLS policies; tracked migration defines it but does not explicitly revoke PUBLIC; keep authenticated execution where policies depend on it, while reviewing anon exposure.
- `public.mail_sent_today()` and `public.push_sub_count()` — aggregate operational counts; direct public invocation may disclose operational metadata.
- `public.prevent_profile_role_escalation()` — trigger function; tracked migration revokes PUBLIC, but live ACL still includes anon/authenticated; direct RPC execution is not the trigger contract.
The seven are all owned by postgres. The two tracked migrations' intended ACL state is not fully reflected in the live ACL, reinforcing the missing migration/provenance concern.

Security advisor current observations: eight SECURITY DEFINER views at ERROR; seven SECURITY DEFINER functions callable by anon and seven callable by authenticated; 20 RLS-enabled tables without policies (fail-closed by default, not evidence of public row access); two mutable search_path warnings (`public.touch_syllabus_map`, `jobs.bump_live_version`); `pg_net` in public; leaked-password protection disabled. Performance advisor: 24 unindexed foreign keys. Health advisor: no lints.

The 20 no-policy tables comprise 16 jobs base tables and four public operational tables (editorial upload chunks, mail_log, push_log, push_subscriptions). Client grants and RLS must be tested together under actual anon/auth sessions; no-policy RLS is fail-closed. No authenticated/anon HTTP integration test was performed.

## 3. Security disposition and non-actions

No SQL, DDL, grants/revokes, view options, RLS policies, Auth settings, extension movement, data writes, migration ledger repair, backup/restore or deployment was performed.

Do not mass-convert the eight views to SECURITY INVOKER without a reviewed replacement access model: the jobs base tables are not granted to anon/authenticated, so conversion alone may make intended public reads fail. Do not blanket-revoke authenticated from every SECURITY DEFINER function: `apexia_current_profile_role` and `is_owner_admin` are referenced by profile/owner policies. Trigger-only functions should be treated differently from RPC endpoints. A least-privilege remediation must distinguish PUBLIC, anon, authenticated, trigger execution and policy dependencies, and preserve public projections only where intended.

The user has authorised completion of B2-F in general, but no specific production security/schema migration or configuration change has been explicitly approved after these newly observed risks and the migration-provenance gap. Production changes remain held pending explicit approval of a reviewed, object-specific change plan. Creating a Supabase development branch was not attempted because the available branch-creation path may incur charges and requires cost confirmation.

## 4. M5 persistence and runtime boundary

`docs/m5/M5_BASELINE.md` says Stage 1 verbatim cards and Stage 2 enrichment must be stored as separate stages; the current Python contract remains in-memory. `M5_STAGE2_SCHEMA_RECONCILIATION.md` explicitly forbids creating `job_notices`, repurposing `feed_items.raw`, or writing live data without the authoritative persistence contract and owner decision. The live `jobs.job_notices` table exists, but its provenance and relationship to the current M5 contract are unknown. Seven rows do not establish correctness, completeness, or permission to use it.

No safe non-production persistence proof or backup/restore/rollback drill is available. No interactive browser/authenticated/unauthenticated runtime test is available. Session 61 exact-SHA static/HTTP pass remains valid on `fb04230d3986c6f89a65a491eed3de3030f2bca6` (run 46163502678, 13/13 Cloudflare preview paths HTTP 200); current branch head is documentation-only beyond that tested code candidate. This is not browser, auth, Supabase client or production verification.

## 5. Disposition

- B2-F: IN_PROGRESS / BLOCKED / NOT ACCEPTED.
- B2-G/H: NOT STARTED; no work performed.
- B2 overall: IN_PROGRESS / NOT ACCEPTED.
- M5: NOT ACCEPTED; G-02 FAIL; CF-M5-07 OPEN.
- B3: NOT READY / NOT STARTED.
- M6: CLOSED.
- PR #10: OPEN / DRAFT / UNMERGED; no merge or retarget.
- No canonical, reader, application, DB, migration, security, auth, production or deployment changes.

## 6. Required next actions

1. Owner to approve an object-specific Supabase security remediation plan after reviewing the view/function exposure summary. The plan must specify which public projections remain public, which functions are intended RPCs, and whether anon/authenticated access should be retained.
2. Recover the original `jobs` schema DDL/migration source and explain the empty Supabase migration inventory; establish a baseline without fabricating migration history.
3. Approve the Stage 1/2 persistence contract and a disposable/non-production test target; do not use the live `job_notices` table until semantics and provenance are proven.
4. Arrange safe backup/restore/rollback evidence and browser/auth runtime testing.
5. Re-fetch the branch, PR and Actions before any subsequent changes.

## Handover

This session did not seal B2-F and must not hand off as ready for B2-G. The next senior should resume B2-F only, starting with owner approval and provenance recovery. B2-G/H remain untouched.
