# B2F Supabase migration recovery archive

**Purpose:** Preserve the exact SQL already applied to the isolated Supabase validation project, recovered from its `supabase_migrations.schema_migrations` ledger on 2026-11-29.

## Important safety boundary

These files are an evidence/recovery archive. They are **not an approved production deployment chain**.

- `20261128183255_b2f_schema_only_reconstruction_20261128.sql` is a schema-only snapshot reconstructed from live production catalogs. It explicitly is not the historical migration chain. It creates/reconstructs objects and must not be replayed against the existing production project.
- The remaining ACL/security/runtime migrations were applied to the isolated validation project. The security remediation SQL explicitly says validation-only and not approved for production.
- The production project's migration-history schema/table is absent. There is no verified production migration baseline.
- The archived migrations contain no rollback arrays in the validation ledger. A Git revert is not a database rollback.
- Do not run `supabase db push`, `apply_migration`, or manually paste these files into production without a reviewed production-specific migration plan, verified backup and restore test, rollback procedure, and owner approval.

## Recovered validation ledger

All nine migration records are now represented as SQL files in this directory:

| Version | Name | Purpose |
|---|---|---|
| 20261128183255 | b2f_schema_only_reconstruction_20261128 | Isolated schema-only snapshot |
| 20261128183433 | b2f_schema_acl_reconciliation_20261128 | Reconcile ACL for editorial upload chunks |
| 20261128183534 | b2f_schema_acl_reconciliation_2_20261128 | Reconcile editorial blueprint table ACLs |
| 20261128184501 | b2f_staging_security_remediation_20261128 | Validation-only RLS, grants, safe public views and function ACL remediation |
| 20261128184614 | b2f_staging_runtime_guard_fix_20261128 | Owner/service-role guard for mail/push count RPCs |
| 20261128184823 | b2f_staging_invoker_functions_20261128 | SECURITY INVOKER profile-role helper and jobs search function |
| 20261128185039 | b2f_staging_rls_initplan_optimization_20261128 | Wrap auth.uid() in SELECT for row policies |
| 20261128185710 | b2f_staging_jobs_sequence_revoke_20261128 | Revoke client access to operational sequences |
| 20261129125309 | m5_stage1_stage2_persistence | Dedicated immutable Stage 1 cards and append-only versioned Stage 2 enrichments (validation only) |

The validation migration-list API returned nine entries on the 2026-11-29 recheck, matching the direct ledger count. Session 24's earlier seven-versus-eight discrepancy is therefore resolved as a retrieval inconsistency, not a missing migration.

## Current verified state (2026-11-29)

- Production project `apexia Project` remains unchanged by this work.
- Validation project `apexia-b2f-validation` remains the isolated candidate.
- Validation contains nine ledger entries and the nine SQL files here include the eight recovered B2F statements plus the owner-approved Stage 1/Stage 2 migration from their stored SQL statements (the repository files add one trailing newline for formatting).
- Validation security advisor currently reports 15 RLS-enabled tables without policies and one authenticated-executable SECURITY DEFINER helper, `public.is_owner_admin()`.
- All 15 no-policy tables were checked for client table privileges: anon and authenticated have no SELECT, INSERT, UPDATE or DELETE privilege on any of them. Their no-policy state is therefore an intentional deny-by-default boundary, subject to future application contract review.
- `public.is_owner_admin()` is the remaining SECURITY DEFINER helper needed by owner-only RLS policies. Its body checks `auth.uid()` against the owner profile, it has a fixed `search_path`, and it is executable by authenticated/service_role only (not anon). Its advisor warning is documented, not silently ignored.
- All 15 validation jobs views have `security_invoker=true`; the seven v2 views project reduced public columns. Legacy view definitions remain present, but the base-table column ACLs prevent anon/authenticated from reading sensitive `contact` and `notes` fields.
- Anonymous execution of `mail_sent_today()` and `push_sub_count()` is denied; service_role can execute both owner/service functions. The validation dataset is empty, so these calls returned zero counts.
- No synthetic Auth users or student content rows were created. Stage 1/Stage 2 SQL-level synthetic insert/read-back, replay, versioning and rejection checks passed; the temporary rows were cleaned and both tables are empty. Real REST/JWT integration and backup/restore/rollback proof remain incomplete.

## Production blockers found

The production project is materially less hardened than validation:

- All eight `jobs.*_public` views are still SECURITY DEFINER and SELECT-granted to both anon and authenticated. This includes `authority_public`, `notice_public`, `source_public` and `watch_public`, whose definitions include internal fields.
- Seven SECURITY DEFINER functions remain executable by anon and authenticated: `jobs.search(text)`, `public.apexia_current_profile_role()`, `public.handle_new_user()`, `public.is_owner_admin()`, `public.mail_sent_today()`, `public.prevent_profile_role_escalation()` and `public.push_sub_count()`.
- Production security advisor also reports 20 RLS-enabled/no-policy tables, two mutable function search paths and `pg_net` in `public`.
- Production has no `supabase_migrations.schema_migrations` table, so its deployed schema has no recoverable migration ledger through this project connection.

Do not treat production as secure or B2F as sealed while these findings remain.

## Backup / restore constraint

The current Supabase projects are on the Free plan context used for this project. Supabase documentation states Free projects do not have downloadable managed database backups; the supported no-upgrade route is a logical export with the Supabase CLI `db dump` and an off-site copy. The available connected tools in this session expose SQL and project restore, but not a CLI dump/download of a full backup or a safe restore rehearsal on a disposable clone. A restore operation on the live production project would be destructive and is not an acceptable substitute for a rehearsal.

No paid PITR add-on or paid compute branch was enabled. Production was not modified.

## Formal status

**B2F: NOT SEALED.** The validation candidate is substantially recovered and partially verified, but production exposure, full JWT runtime tests, real REST/JWT Stage 1/Stage 2 persistence read-back, and backup/restore/rollback proof remain open. B2G must remain blocked until these gates pass and the milestone scope is reconciled with the canonical M5 roadmap (which currently defines B2 as identity/host/route reconciliation and contains no B2F/B2G sub-milestone).


## Session 32 update — 2026-11-29

- Validation ledger: nine migrations total, including `20261129125309_m5_stage1_stage2_persistence`.
- The two persistence tables are RLS-enabled, have no client policies or anon/authenticated table privileges, and grant service_role SELECT/INSERT only. Current row counts are zero after fixture cleanup.
- SQL-level Stage 1/Stage 2 integrity, read-back, replay, versioning, FK and mutation-rejection tests were previously executed in Session 31. Session 32 rechecked the table ACLs and counts read-only.
- Nine persistence unit cases were reproduced locally and passed 9/9, but the exact repository test suite was not run from a checkout; REST/JWT tests remain open.
- Production remains unchanged and still has eight public SECURITY DEFINER views, seven flagged SECURITY DEFINER functions, and other advisor findings. B2F remains NOT SEALED.
