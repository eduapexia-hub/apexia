# Senior Session 25 — B2F migration recovery and acceptance gate review

- **Date/timezone:** 2026-11-29, Asia/Kolkata
- **Role:** Senior project controller / Supabase security acceptance reviewer
- **Owner instruction:** Continue from the prior senior's work, complete B2F including Supabase updates, record the session, formally seal B2F if all gates pass, and stop before B2G.
- **Repository:** `eduapexia-hub/apexia`
- **Canonical development branch inspected:** `jobs/m5-primary-recovery`
- **Canonical HEAD verified:** `271595d05963fc1414fd3edf3afd3d057475b30e`
- **Session branch:** `senior/m5-b2f-acceptance-2026-11-29`
- **Parent continuity branch:** `senior/m5-b2f-supabase-audit-2026-11-29`
- **Production Supabase:** `grpljrehqhauydoxvgwx`
- **Validation Supabase:** `pvrkpqtajiitmogvorwz`

## 1. Decision

**B2F is NOT SEALED. B2G remains blocked.**

The validation candidate is substantially recovered and shows meaningful hardening. However, production still has publicly granted SECURITY DEFINER views and seven SECURITY DEFINER functions executable by anon/authenticated. The required production backup/restore/rollback proof is not available through the current Free-plan/tooling setup. Full student/owner JWT tests and Stage 1/Stage 2 persistence read-back also remain unverified. Closing B2F would therefore be an unsupported acceptance claim.

The canonical M5 control centre currently defines B2 as authority/host/route identity reconciliation (268 identities / 145 P4 hosts / 62 assignments), followed by B3 recruitment-role classification. It does not define B2F or B2G. This scope mismatch must be reconciled explicitly; Session 25 does not rewrite the canonical B2 work package or its records.

## 2. Previous senior work reviewed

Read Session 24's full B2F recovery/audit report from its continuity branch, Session 23's formal B1 closeout, Session 22's B1.3/B1.4 verification, current canonical state, roadmap, work register, acceptance gates, session archive instructions and the Supabase installed skill.

Recovered the exact eight migration SQL statements from the validation project's `supabase_migrations.schema_migrations` table. The baseline snapshot explicitly says it is a schema-only reconstruction, not a historical migration chain. The security remediation explicitly says validation-only and not approved for production.

## 3. Work completed in this session

### 3.1 GitHub migration recovery

Created session branch `senior/m5-b2f-acceptance-2026-11-29` from the prior continuity branch. Recovered all eight migration SQL statements from the validation ledger into versioned files under `supabase/migrations/`:

1. `20261128183255_b2f_schema_only_reconstruction_20261128.sql` — 80,187 SQL characters.
2. `20261128183433_b2f_schema_acl_reconciliation_20261128.sql` — 341 characters.
3. `20261128183534_b2f_schema_acl_reconciliation_2_20261128.sql` — 293 characters.
4. `20261128184501_b2f_staging_security_remediation_20261128.sql` — 11,611 characters.
5. `20261128184614_b2f_staging_runtime_guard_fix_20261128.sql` — 949 characters.
6. `20261128184823_b2f_staging_invoker_functions_20261128.sql` — 1,939 characters.
7. `20261128185039_b2f_staging_rls_initplan_optimization_20261128.sql` — 929 characters.
8. `20261128185710_b2f_staging_jobs_sequence_revoke_20261128.sql` — 107 characters.

Added `supabase/migrations/README-B2F-RECOVERY.md` documenting the source, purpose, production safety boundary, current advisor disposition, production blockers and formal non-seal decision.

**Do not apply these files wholesale to production.** The first file is a schema snapshot and the staging security migrations explicitly are not production-approved. Production has no migration ledger, and there is no verified production migration chain.

### 3.2 Migration ledger discrepancy corrected

The current `list_migrations` tool response returned all eight migrations, matching the direct catalog query of eight records. Session 24's earlier list-tool result of seven is now considered a transient retrieval inconsistency, not a missing migration. Production has no `supabase_migrations.schema_migrations` relation.

### 3.3 Validation security checks

Current validation project status: ACTIVE_HEALTHY, PostgreSQL 17.12.

- 15 `jobs` views are present; all have `security_invoker=true`.
- Seven `*_public_v2` views provide reduced public projections; legacy views remain but rely on underlying column ACLs.
- `anon` lacks SELECT on the internal `jobs.authority.contact` and `jobs.authority.notes` columns.
- Anonymous execution of `public.mail_sent_today()` and `public.push_sub_count()` is denied.
- A service_role context was explicitly selected, the service-role JWT role claim set, and both guarded count RPCs executed successfully, returning zero against the empty validation dataset.
- The validation security advisor currently reports 13 RLS-enabled/no-policy tables and one authenticated-executable SECURITY DEFINER helper (`public.is_owner_admin()`).
- All 13 no-policy tables were checked for anon/authenticated SELECT, INSERT, UPDATE and DELETE table privileges; all 13 have no client table privileges. This is a deny-by-default boundary, not a missing public policy.
- `public.is_owner_admin()` remains SECURITY DEFINER, but its body checks `auth.uid()` against the owner profile, its search_path is fixed, and its execution is limited to authenticated/service_role (not anon). It is required by owner-only RLS policies; record as an intentional, reviewed exception rather than blindly revoking it.
- The validation security advisor no longer reports SECURITY DEFINER views or anon-callable SECURITY DEFINER functions.

Validation data counts are zero in the tested application and jobs tables. No user/content rows were added or modified.

### 3.4 Production security findings independently reconfirmed

Current production project status: ACTIVE_HEALTHY, PostgreSQL 17.11. Production was not modified.

- All eight `jobs.*_public` views are still SECURITY DEFINER (no `security_invoker=true`) and SELECT-granted to both anon and authenticated.
- Seven SECURITY DEFINER functions remain executable by anon and authenticated: `jobs.search(text)`, `public.apexia_current_profile_role()`, `public.handle_new_user()`, `public.is_owner_admin()`, `public.mail_sent_today()`, `public.prevent_profile_role_escalation()`, `public.push_sub_count()`.
- Production security advisor additionally reports 20 RLS-enabled/no-policy tables, two mutable function search paths and `pg_net` in the public schema.
- Production `jobs` views include internal columns in their definitions, including contact/notes, notice memo, source watch/parser diagnostics and watch configuration details. Because these are SECURITY DEFINER views and publicly SELECT-granted, this is a material exposure risk requiring production remediation.

These are not merely advisor warnings; actual grants and view options were queried from production catalogs.

## 4. Tests not completed

A combined synthetic Auth/content transaction was prepared for isolated validation, including synthetic auth users, published/draft exams and tests, question links, own/other student attempts, role-escalation checks and jobs search. The SQL execution was blocked by the safety gate before it ran. No attempt was made to bypass that control and no synthetic test data was written.

Consequently, the following are still unverified:
- Actual student JWT isolation for own/other profile and attempts.
- Student profile role-escalation attempt against a real synthetic Auth identity.
- Owner/admin JWT access to owner-only policies and RPCs.
- Full anon/student/owner/service-role Data API matrix, including published/draft application content and the live test question links.
- Stage 1 and Stage 2 persistence writes followed by independent read-back across separate sessions.
- Production backup, isolated restore and rollback rehearsal.

The current validation dataset is empty, so the zero-count RPC and view probes do not substitute for end-to-end application tests.

## 5. Backup / restore constraint

Supabase's current documentation states:
- Free projects do not have downloadable managed database backups.
- Free-plan projects should create regular logical exports with Supabase CLI `db dump` and keep an off-site copy.
- PITR is a paid add-on and requires at least a Small compute add-on.

The available connected Supabase tools in this session expose SQL and a project restore action, but not a CLI database dump, backup download, or a safe restore rehearsal on a disposable full clone. The `restore_project` action is destructive against its target and cannot safely be used as a rehearsal on production. No paid PITR/compute or branch was enabled, respecting the project's no-new-cost constraint.

A verified off-site logical backup, restoration proof and rollback rehearsal therefore remain a hard acceptance blocker. A schema-only GitHub snapshot is not a backup of application data, Auth users, Storage objects, secrets or provider configuration.

## 6. Why no production changes were applied

The previous senior's own stop condition was to preserve production and not deploy validation-only SQL without a reviewed plan, backup and rollback. The owner asked to proceed under that recommendation. Applying the staged security SQL directly to production without a recoverable backup and schema reconciliation would violate the acceptance gate and risk application outages. No production DDL/DML, restore, deployment or credentials were changed.

## 7. Canonical milestone discrepancy

The canonical M5 roadmap and work register identify B2 as identity/host/route reconciliation, with B3 as recruitment-role classification. They contain no B2F/B2G work breakdown and do not identify Supabase security as B2F. This discrepancy was already identified in Session 24 and remains unresolved. Session 25 records the separate technical workstream but deliberately does not rewrite canonical B2/B3 statuses or claim the canonical M5 B2 package is closed.

## 8. Next acceptance gates

1. Owner/project controller must reconcile the B2F/B2G naming and scope with the canonical M5 roadmap without overwriting B2 identity-reconciliation obligations.
2. Obtain an off-site logical database backup using the supported no-cost CLI route (or another verified no-cost export mechanism); verify integrity and retention.
3. Restore that backup to a disposable isolated project and verify schema, data, Auth users, Storage object inventory and essential configuration; demonstrate rollback.
4. Prepare a production-specific reviewed migration chain based on live production catalogs and the recovered validation candidate. Do not replay the schema snapshot.
5. Remediate the eight publicly granted SECURITY DEFINER views, seven exposed SECURITY DEFINER functions, mutable search paths and extension placement with compatibility tests.
6. Run actual anon/student/owner/service_role integration tests with synthetic Auth identities and read/write assertions.
7. Define and complete Stage 1/Stage 2 persistence write/read-back acceptance.
8. Re-run security/performance advisors and all acceptance tests against the exact candidate.
9. Only after backup/restore, rollback and tests pass, request approval for production deployment. Then formalise B2F closeout and allow B2G.

## 9. Non-changes

- No production database schema or data changes.
- No validation database schema or data changes in this session.
- No paid services, PITR, or paid Supabase branches.
- No application code, frontend, parser, or Cloudflare deployment changes.
- No B2G work started.
- No synthetic data left in either environment.

## 10. Fresh-agent handoff

Start from this report and the migration archive README. The eight validation migrations are now preserved in GitHub on the session branch. The canonical development branch remains at `271595d05963fc1414fd3edf3afd3d057475b30e`; no production change has been made. B2F is NOT SEALED. The immediate blockers are production security exposure, backup/restore/rollback proof, actual student/owner JWT tests, Stage 1/Stage 2 persistence read-back and the canonical milestone-scope mismatch. Keep B2G blocked.
