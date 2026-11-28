# Senior Session 66 — B2-F read-only security and runtime revalidation

**Date:** 2026-11-28 (Asia/Kolkata)  
**Role:** Senior project controller / sole developer  
**Scope:** B2-F only. B2-G/H not started.  
**Starting branch:** `senior/m5-b2-identity-reconciliation-2026-11-27`  
**Starting HEAD:** `eff1e4e61316559946038c0731d77a06059e7f26`  
**PR:** [#10](https://github.com/eduapexia-hub/apexia/pull/10), OPEN / DRAFT / UNMERGED; base `jobs/m5-primary-recovery@271595d05963fc1414fd3edf3afd3d057475b30e`.  
**Supabase:** `apexia Project` / `grpljrehqhauydoxvgwx`, PostgreSQL 17.11.0.018, ACTIVE_HEALTHY, Free plan.  
**Budget:** Zero. No paid branch, project, add-on, or service.

## 1. Instructions and recovery

Read the full Library master prompt `ApexJobMasterGPT.md`, the session archive README and Session 65 report, current project-control records, the B2-F security matrix/candidate SQL, and the independent M5 audit dossier's README, technical findings, risk register and roadmap.

The owner approved continuing B2-F before B2-G and reaffirmed security/runtime acceptance as mandatory. The master prompt requires explicit approval for production Supabase permission/RLS/function/view changes, plus a reviewed plan, impact analysis, backup and rollback/recovery. No production change was authorised or performed in this session.

PR #10 was rechecked as OPEN / DRAFT / UNMERGED. The audit dossier PR #1 remains OPEN / UNMERGED. No junior execution or review dependency.

## 2. Repository and test-head reconciliation

GitHub confirms PR #10 head `eff1e4e61316559946038c0731d77a06059e7f26`. Compared with the last B2-F static/preview-tested SHA `fb04230d3986c6f89a65a491eed3de3030f2bca6`, the current head is 75 commits ahead with 18 changed files; all 18 are under `docs/project-control/`. No application source, workflow, SQL migration or deployment code changed in that delta.

Actions on the exact current HEAD report:
- B2 deep historical scan validation — run 46171416861 — SUCCESS.
- B2-D source review and evidence integrity — run 46171416848 — SUCCESS.
- No B2-F static-export workflow run is recorded on this exact HEAD.
- Combined commit status has no reported status checks.

The prior B2-F static-export/Cloudflare HTTP run 46163502678 remains a PASS on SHA `fb04230d3986c6f89a65a491eed3de3030f2bca6`, including 13/13 preview paths returning HTTP 200. Because it is not the exact current HEAD, it is not promoted to an exact-head gate. It is also not browser/authentication proof.

## 3. Supabase project and migration provenance

Read-only official integration checks reconfirm:
- Project ACTIVE_HEALTHY; PostgreSQL 17.11.0.018.
- Organization plan is Free.
- Development branch inventory is empty.
- Deployed Supabase migration inventory is empty.
- Current branch contains two tracked migrations under `supabase/migrations/` plus multiple historical step SQL files. The live migration ledger does not establish that those files were applied.
- The tracked SQL inventory contains no DDL for the deployed `jobs` schema or `jobs.job_notices`. The live schema contains 19 `jobs` tables and `jobs.job_notices` has 7 rows. No migration history was fabricated.

This remains a schema provenance blocker: the empty live ledger and the presence of tracked SQL scripts are distinct facts, not evidence that the scripts were deployed.

## 4. Read-only live security results

All SQL probes were read-only. The role probe used a transaction marked READ ONLY, `SET LOCAL ROLE anon`, SELECT-only statements, and ROLLBACK.

### 4.1 RLS, table grants and default ACLs

- 46/46 base tables in `public` and `jobs` have RLS enabled.
- 0/46 have FORCE ROW LEVEL SECURITY.
- 0/466 user-table columns have explicit column-level ACLs; current client column rights are inherited from broad table grants.
- In `public`, anon and authenticated each have SELECT on 26/27 base tables and INSERT/UPDATE/DELETE on 25/27. service_role retains full DML on 27/27.
- In `jobs`, anon and authenticated have SELECT on 3 base tables and 8 views (11 selectable relations in the schema); no client DML was found. service_role retains server-side DML.
- Public default ACLs for objects created by both `postgres` and `supabase_admin` grant broad table, sequence and function privileges to anon/authenticated/service_role. Jobs defaults are service_role-only.
- Twenty tables have RLS enabled but no policies. These are fail-closed for ordinary roles; this is not itself evidence of a bypass.

### 4.2 Confirmed anonymous read surface

The live anon-role read-only probe returned:
- `jobs.job_notices`: 7 rows visible under its published-row policy.
- `jobs.job_sources`: 215 rows visible under `USING (true)`.
- `jobs.authority_public`: 268 rows visible.
- `jobs.watch_public`: 218 rows visible.
- `public.site_settings`: one row visible.
- `public.test_questions`: zero rows currently visible; the deployed policy remains owner-only, while student `lib/livepool.ts` queries this table.

The jobs base-table SELECT grants are table-wide, so policy-visible rows expose all columns, not merely the columns needed by the public views. In particular, `job_notices` includes internal payload/signature/source/snapshot metadata and `job_sources` includes diagnostic/parser/watch configuration fields. This is a confirmed public data-surface exposure, not a claim that an attacker has exploited it.

### 4.3 Views and functions

- All eight `jobs.*_public` views remain SELECT-accessible to anon/authenticated and have `security_invoker=false` (owner-executed view semantics).
- Current Supabase security advisors report 8 SECURITY DEFINER view ERROR findings.
- Seven SECURITY DEFINER functions are executable by anon and authenticated; advisor warnings remain for both role groups.
- Under the anon-role probe, `mail_sent_today()` and `push_sub_count()` were callable even though the underlying operational tables returned zero visible rows under RLS. Their current bodies do not contain the required owner/service-role authorization guard.
- `is_owner_admin()` returned false for anon. Policy helper and trigger-only function permissions must be handled separately; do not blanket-revoke authenticated execution from helpers used by RLS policies.
- Advisor findings also include 2 mutable search_path routines, pg_net in public, and leaked-password protection disabled. Performance advisor reports 24 unindexed foreign keys, 7 auth/RLS initplan findings, 9 unused indexes and 71 multiple-permissive-policy warnings. These are recorded separately from the confirmed public data surfaces.

### 4.4 Runtime dependency review

The Session 65 application/Edge Function caller map remains current:
- Public site settings read only `key='apex-v1'`; current policy is `USING (true)`.
- Student live-test code queries `test_questions`, but live RLS has only the owner policy.
- `mail_sent_today()` is used by owner Feed Queue and the mail Edge Function; `push_sub_count()` is used by the owner Admin Students UI.
- The in-repository jobs pages use generated static data; no caller for the jobs views or `jobs.search(text)` was found in the inspected source. External consumers remain unknown.
- Preserve owner-only writes, profile-role guard, signup trigger, and service_role Edge Function workflows.

## 5. Free-tier backup and disposable validation constraint

Current Supabase organization plan is Free; the development branch list is empty. Current Supabase documentation states Free projects do not receive automatic daily backups and recommends manual logical exports with the Supabase CLI `db dump` command. The documented CLI backup path requires a direct database connection. The current execution environment has no `pg_dump`, `psql`, PostgreSQL server binaries or Docker, and no direct database password/connection string is available through the connected read-only integration.

Official documentation:
- https://supabase.com/kb/faqs/platform/free-plan-backups
- https://supabase.com/docs/guides/platform/backups
- https://supabase.com/docs/guides/database/postgres/row-level-security
- https://supabase.com/docs/guides/database/views

Therefore a verified backup/restore drill and a disposable PostgreSQL validation environment are still unavailable under the presently connected free-only toolchain. No paid branch/project or alternative paid service was created.

## 6. Work completed and exact limitations

Completed in this session:
- Re-read the governing instructions and current B2-F handoff.
- Reconciled current PR head, prior tested SHA and exact-head workflow evidence.
- Rechecked Supabase project plan, health, migration inventory and branch inventory.
- Re-queried RLS, policies, grants, default ACLs, view definitions/options, function definitions/ACLs and advisors.
- Executed read-only anon-role probes and confirmed the public jobs data surfaces and callable operational counter RPCs.
- Reconciled repository migration files against the empty live ledger and absent jobs DDL.

Not completed:
- No production ACL/GRANT/REVOKE, RLS policy, view, function, Auth, extension, data, migration-ledger, backup, restore or deployment changes.
- No browser-level or authenticated student/owner-admin/service_role end-to-end tests.
- No free disposable PostgreSQL environment or backup/restore/rollback drill.
- No approved Stage 1/Stage 2 persistence contract or non-production persistence proof.
- No exact-current-HEAD B2-F static build/preview run.
- No external jobs API consumer inventory.
- No B2-G/H work.

## 7. Disposition

**B2-F remains IN_PROGRESS / BLOCKED / NOT ACCEPTED.** The least-privilege matrix is complete as review evidence; remediation is not applied. The live anon probe confirms real public surfaces requiring remediation. The owner has authorised continuation, but exact production SQL still needs a reviewed object-by-object plan and a verified recovery route. Approval alone cannot replace a backup/rollback and test environment.

B2-G/H remain NOT STARTED. B2 overall and M5 remain NOT ACCEPTED. G-02 remains FAIL; CF-M5-07 remains OPEN; B3 remains NOT READY / NOT STARTED; M6 remains CLOSED.

## 8. Next action and prerequisites

1. Keep production unchanged.
2. Reconcile the jobs schema from authoritative source history/catalog evidence; do not invent a baseline or migration ledger.
3. Define a free, isolated PostgreSQL validation route and manual logical backup/restore path, or retain the blocker.
4. Prepare per-object remediation SQL with explicit before/after grants, policies, view/function changes, application caller tests and rollback.
5. Obtain owner approval for that exact SQL after impact/risk/reversibility are reviewed.
6. Run anon, authenticated student, owner and service_role tests plus exact-head static/browser preview checks.
7. Close Stage 1/2 persistence and runtime proof only against an approved contract.

**No B2-G/H work is authorised by this report.**
