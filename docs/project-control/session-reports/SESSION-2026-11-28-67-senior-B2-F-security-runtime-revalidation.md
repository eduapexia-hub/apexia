# Senior Session 67 — B2-F live Supabase security/runtime revalidation

- **Date/timezone:** 2026-11-28, Asia/Kolkata
- **Role:** Senior project controller / sole developer
- **Scope:** B2-F only. B2-G/H not started.
- **Repository:** `eduapexia-hub/apexia`
- **Branch:** `senior/m5-b2-identity-reconciliation-2026-11-27`
- **Starting HEAD:** `7c2c8b9199f9eaa196cfb861854c1b41983f1dcf`
- **PR #10:** OPEN / DRAFT / UNMERGED; base `jobs/m5-primary-recovery@271595d05963fc1414fd3edf3afd3d057475b30e`.
- **Supabase:** `apexia Project` / `grpljrehqhauydoxvgwx`, PostgreSQL 17.11.0.018, ACTIVE_HEALTHY.
- **Budget:** zero; no paid services or environments used.

## 1. Recovery and repository verification

Read the Library master prompt, Session 66 handoff, active B2-F least-privilege matrix, commented-only remediation SQL, deployed catalog audit, current state, evidence index, session log, blockers and archive index.

Re-fetched PR #10 and confirmed OPEN / DRAFT / UNMERGED at `7c2c8b9199f9eaa196cfb861854c1b41983f1dcf`. Compared the last B2-F static/preview-tested code SHA `fb04230d3986c6f89a65a491eed3de3030f2bca6` to the current head: 83 commits ahead, 0 behind, 18 changed files, all within `docs/project-control/`. No application, workflow, Supabase SQL or migration code changed in that interval. Exact-head Actions runs 46172407489 (B2 historical scan) and 46172407656 (B2-D evidence integrity) succeeded; no B2-F static workflow was triggered because the intervening commits were documentation-only and the workflow is path-filtered.

The existing B2-F static export / Cloudflare preview HTTP run 46163502678 remains PASS on code SHA `fb04230d3986c6f89a65a491eed3de3030f2bca6`, with 13/13 checked routes/assets returning HTTP 200. This remains a valid code-candidate result because the compared changes are documentation-only; it is not a claim that run 46163502678 executed on the current documentation HEAD, nor browser/authentication evidence.

## 2. Live Supabase read-only verification

Project is ACTIVE_HEALTHY on PostgreSQL 17.11.0.018. Supabase migration inventory remains empty. Live inventory: 27 `public` base tables and 19 `jobs` base tables (46 total). All 46 report RLS enabled; no `FORCE ROW LEVEL SECURITY` is configured. Twenty tables have RLS but no policies (16 jobs tables and four public operational tables); absent policies are fail-closed for ordinary roles, not proof of exposure.

Re-ran a transaction-scoped `SET LOCAL ROLE anon` probe and rolled it back. Results:
- `jobs.job_notices`: 7 rows visible.
- `jobs.job_sources`: 215 rows visible.
- `jobs.authority_public`: 268 rows visible.
- `jobs.watch_public`: 218 rows visible.
- `public.mail_sent_today()` and `public.push_sub_count()`: both callable by anon (each returned 0 in this probe).

Rechecked the object ACLs and view/function catalog:
- All eight `jobs.*_public` views grant SELECT to anon and authenticated and are not SECURITY INVOKER. Projections include operational fields: `watch_public` exposes parser/TLS/deep-link/district-path configuration; `source_public` exposes watch URLs/parser; `authority_public` exposes contact/notes/origin.
- Direct client SELECT exists on `jobs.job_notices` and `jobs.job_sources`; the former has a published-row predicate but exposes every column, while the latter uses an unrestricted row predicate and exposes all columns, including diagnostics/parser/watch metadata. `jobs.jobs_live_version` is the third client-readable base table.
- Seven SECURITY DEFINER functions remain executable by anon and authenticated according to the security advisor. Function ACL review also confirms client EXECUTE on trigger-only routines and `jobs.search(text)`; these require distinct dispositions, not a blanket revoke.
- Public default ACLs for both `postgres` and `supabase_admin` grant broad table, sequence and function privileges to anon/authenticated/service_role for future public objects. Jobs defaults remain service_role-only.
- Existing public client table grants are broad on many objects, with RLS policies acting as the effective row boundary. Four public operational tables with no policies remain fail-closed; no data rows were read from them.

Supabase security advisor recheck reports: 8 SECURITY DEFINER view ERRORs; 7 anon and 7 authenticated SECURITY DEFINER function warnings; 20 RLS-enabled/no-policy INFOs; 2 mutable search_path warnings; pg_net in public; leaked-password protection disabled. Health advisor returned no lints.

## 3. B2-F acceptance assessment

**Completed evidence:** master/control recovery; deployed schema inventory; migration-ledger observation; table/policy/ACL/default-ACL/view/function review; object-level least-privilege matrix and commented-only candidate SQL already present in the branch; anon role probe; static export and branch-preview HTTP validation on the unchanged code candidate.

**Still blocking:**
1. **Production security remediation:** no object-specific GRANT/REVOKE, default-privilege, RLS, view, function or Auth change has been applied. The candidate SQL is commented-only. Production changes require an explicit owner-approved change set, tested rollback and validated caller dependencies.
2. **Schema provenance:** live migration ledger is empty; repository has two tracked public migrations and manual step SQL but no authoritative DDL/migration chain for the 19-table jobs schema. Do not fabricate migration history or baseline.
3. **Zero-cost isolated validation and backup/restore:** Supabase Free has no development branches or automatic daily backups. No disposable PostgreSQL/Supabase environment, usable logical backup, restore drill or rollback proof is established. Do not use production destructively or incur spend.
4. **Stage 1/2 persistence:** the approved persistence contract and non-production idempotent write/read-back proof remain absent; existing jobs tables are not assumed to be the Stage 1/2 contract.
5. **Browser/JWT runtime:** no real anonymous, student, owner and service-role browser/client tests have been run against an isolated candidate. The `test_questions` published-test read path remains a likely student-policy gap identified by caller review, not a tested or repaired result.
6. **Runtime exact-head boundary:** the last B2-F static/preview pass is on the unchanged code candidate SHA, not the current documentation-only HEAD; no browser or authenticated Supabase behaviour is implied.

## 4. Actions and non-actions

Read-only Supabase queries only, including a transaction-scoped anon role probe rolled back at completion. No persistent SQL/DDL/DML, GRANT/REVOKE, RLS/policy, view/function, Auth, extension, migration-ledger, backup/restore, deployment or production-data change. No paid resource, branch or project created. No junior involvement. No B2-G/H work.

## 5. Disposition and next session handover

- **B2-F:** IN_PROGRESS / BLOCKED / NOT ACCEPTED.
- **B2-G/H:** NOT STARTED.
- **B2 overall / M5:** NOT ACCEPTED.
- **G-02:** FAIL. **CF-M5-07:** OPEN.
- **B3:** NOT READY / NOT STARTED. **M6:** CLOSED.
- **PR #10:** OPEN / DRAFT / UNMERGED; current starting HEAD `7c2c8b9199f9eaa196cfb861854c1b41983f1dcf`.

Next senior must first recover authoritative jobs-schema DDL/provenance and establish a genuinely zero-cost isolated PostgreSQL test harness (or document that it is unavailable); then finish the per-object migration and rollback scripts, obtain explicit owner approval for the exact production change set, and complete anon/student/owner/service-role, browser and persistence read-back validation. If backup/restore and disposable validation cannot be proven at zero cost, B2-F remains blocked; do not waive the gates.

**Session 67 end status:** B2-F is not sealed and B2-G is not authorised to start.
