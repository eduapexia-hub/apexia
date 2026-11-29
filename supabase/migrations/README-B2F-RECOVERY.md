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

All eleven migration records are now represented as SQL files in this directory. The R-018 source file was reconstructed from the already-applied validation catalog on 2026-11-30; it is a provenance recovery, not a new database execution:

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
| 20261129132705 | b2f_validation_resources_public_read_role_split_20261129 | Split anonymous published-only and authenticated published-or-owner resource reads (validation only) |\n| 20261129161814 | r018_push_rate_limits_validation_20261129 | Endpoint-derived push rate-limit buckets and service-role-only atomic consume RPC (validation only; source reconstructed from live catalog 2026-11-30) |

The validation migration-list API returned eleven entries on 2026-11-30, including R-018. The recovered R-018 SQL was compared with the live function definition, table columns/constraints, RLS state and grants. No migration was reapplied. Session 24's earlier seven-versus-eight discrepancy is therefore resolved as a retrieval inconsistency, not a missing migration.

## Current verified state (2026-11-29)

- Production project `apexia Project` remains unchanged by this work.
- Validation project `apexia-b2f-validation` remains the isolated candidate.
- Validation contains ten ledger entries; the tenth is the owner-approved resources read-policy split applied only to this validation project.
- Validation security advisor currently reports 15 RLS-enabled tables without policies and one authenticated-executable SECURITY DEFINER helper, `public.is_owner_admin()`.
- All 15 no-policy tables were checked for client table privileges: anon and authenticated have no SELECT, INSERT, UPDATE or DELETE privilege on any of them. Their no-policy state is therefore an intentional deny-by-default boundary, subject to future application contract review.
- `public.is_owner_admin()` is the remaining SECURITY DEFINER helper needed by owner-only RLS policies. Its body checks `auth.uid()` against the owner profile, it has a fixed `search_path`, and it is executable by authenticated/service_role only (not anon). Its advisor warning is documented, not silently ignored.
- All 15 validation jobs views have `security_invoker=true`; the seven v2 views project reduced public columns. Legacy view definitions remain present, but the base-table column ACLs prevent anon/authenticated from reading sensitive `contact` and `notes` fields.
- Anonymous execution of `mail_sent_today()` and `push_sub_count()` is denied; service_role can execute both owner/service functions. The validation dataset is empty, so these calls returned zero counts.
- Session 36 created synthetic student/owner Auth users and published/draft resources to test anon/student/owner RLS visibility through SQL role impersonation with JWT claim context. Expected matrix passed (anon 1/0; student 1/0; owner 1/1); all synthetic Auth/profile/resource rows were deleted and cleanup counts verified zero. These are database-level role tests, not actual HTTP PostgREST requests with Auth-issued JWTs. Real REST/JWT integration and backup/restore/rollback proof remain incomplete.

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


## Session 36 update — 2026-11-29

- Owner explicitly approved the resources RLS correction in validation only. Migration `20261129132705_b2f_validation_resources_public_read_role_split_20261129` is applied and represented by the matching SQL file in this directory.
- Anonymous SELECT policy now checks only `status = 'published'`; authenticated SELECT permits published rows or owner-helper access. `resources_owner_write` remains authenticated-only and unchanged.
- SQL role/JWT-claim-context RLS matrix passed for synthetic fixtures: anon sees published only; student sees published only; owner sees published and draft. Anon still cannot EXECUTE `is_owner_admin()`.
- The unchanged owner-write policy was separately exercised: student INSERT was rejected (RLS 42501), student UPDATE affected zero rows, owner INSERT and UPDATE succeeded. All second-round synthetic Auth/profile/resource fixtures were also cleaned; final counts zero.
- Synthetic Auth users, profiles and resources were deleted; final counts are all zero.
- Security advisor remains at 15 deny-by-default no-policy INFO findings and one authenticated `is_owner_admin()` SECURITY DEFINER warning. This is not a clean advisor result.
- Production remains untouched. Real Auth-issued JWT/PostgREST tests, full B2F acceptance, backup/restore and production compatibility remain open. B2F NOT SEALED.


## Session 48 update — 2026-11-30

- Validation project is ACTIVE_HEALTHY on PostgreSQL 17.12; production is ACTIVE_HEALTHY on PostgreSQL 17.11. The shared Supabase organization is on the Free plan.
- Validation migration ledger contains eleven entries, including R-018 version 20261129161814. The migration SQL file had been absent from the GitHub branch; Session 48 reconstructed and committed it from the live catalog as source provenance only. It was not executed or reapplied.
- Read-only catalog verification: push_rate_limits has RLS enabled, no client policies, no table privileges for anon/authenticated/service_role, zero rows; consume_push_rate_limit exists once, has fixed search_path, validates bounds, performs an atomic upsert and 24-hour cleanup; EXECUTE is false for anon/authenticated and true for service_role.
- Stage 1 and Stage 2 immutability triggers are both present and enabled. No database writes occurred.
- Validation security advisor: 16 RLS-enabled/no-policy INFO findings (including internal/service-only tables) and one authenticated-executable SECURITY DEFINER warning for is_owner_admin(); no remediation was applied. Performance advisor reports 24 unindexed foreign keys (other findings retained for full review).
- G-11 remains OPEN: the organization is Free, so there are no downloadable managed daily backups. The documented manual CLI dump requires a trusted computer with Supabase CLI, Docker, PostgreSQL 17 client tools, OpenSSL, database connection access and off-device storage. Current connected tools cannot create a complete export archive or restore it to a disposable local PostgreSQL 17 instance. No production restore/pause or paid resource was used.
- G-13 remains NOT ACCEPTED: authoritative O1–O7 checklist and owner decisions remain unrecovered. No replacement checklist was invented.
- Session 47 deployed the hardened push-lifeline to validation only, but its own report explicitly says hosted HTTP POST matrix and Deno test suite were NOT RUN. No invocation logs were returned in Session 48; hosted HTTP behavior remains unverified.
- Production was not modified. PR #12 remains open/draft/unmerged. B2F NOT SEALED; B2G BLOCKED.
