# Senior Session 27 — B2F no-cost backup and restore procedure

- **Date/timezone:** 2026-11-29, Asia/Kolkata
- **Role:** Senior project controller / backup and recovery workstream
- **Task:** Establish a verified no-cost backup and restore procedure for B2F.
- **Repository:** `eduapexia-hub/apexia`
- **Branch:** `senior/m5-b2f-acceptance-2026-11-29`
- **Starting branch HEAD:** `04f8c97b7207b453157291f786a4e390dd6e442d`
- **Work committed:** `docs/project-control/B2F_NO_COST_BACKUP_RESTORE_RUNBOOK.md`
- **Runbook commit:** `3fb0ef91bc208fccb40857ab8e6c83ed491a1f93`
- **Supabase production project:** `grpljrehqhauydoxvgwx`, PostgreSQL 17.11, ACTIVE_HEALTHY.
- **Supabase organisation:** `apexia`, plan `free`.

## 1. User request and scope

The owner directed the senior to continue B2F by establishing a verified no-cost backup and restore procedure. No paid plan, PITR add-on, paid branch, or new paid project may be introduced. The procedure must protect production and must not test restoration over the live database.

## 2. Verified platform facts and sources

- Supabase organisation lookup returned plan `free` (`tier_free`).
- Production project lookup returned ACTIVE_HEALTHY and PostgreSQL 17.11.
- Supabase official Free-plan FAQ says Free projects do not receive automatic backups and manual Supabase CLI backups are available: https://supabase.com/kb/faqs/platform/free-plan-backups (updated 2026-10-30; checked 2026-11-29).
- Supabase Database Backups guide recommends Free-tier users regularly export with Supabase CLI `db dump` and maintain off-site backups: https://supabase.com/docs/guides/platform/backups (checked 2026-11-29).
- Supabase CLI `db dump` reference: https://supabase.com/docs/reference/cli/supabase-db-dump (checked 2026-11-29).
- Supabase CLI backup/restore guide documents separate role-only, schema, and data-only exports; recommends session pooler connection by default; CLI runs pg_dump in a container and excludes Supabase-managed schemas including auth/storage and extension-managed schemas: https://supabase.com/docs/guides/platform/migrating-within-supabase/backup-restore (checked 2026-11-29).

## 3. Critical scope limitation

The CLI dump is not a full Supabase-platform backup. The documented CLI path excludes managed `auth` and `storage` schemas and extension-managed schemas. Storage object bytes, Edge Function deployments, API/JWT secrets, OAuth/SMTP settings, project configuration, domains and external integration settings also need separate export/recovery procedures. The runbook makes this limitation explicit. A B2F backup gate must not be marked PASS if it requires full auth/user or storage-object disaster recovery until those separate procedures are covered.

## 4. Work performed

Created and committed:
- `docs/project-control/B2F_NO_COST_BACKUP_RESTORE_RUNBOOK.md`

The runbook contains:
1. Preconditions and $0 cost boundary.
2. Secure CLI export of roles, schema and data separately.
3. Encryption with OpenSSL PBKDF2 and SHA-256 integrity checksum.
4. Off-site retention rules and prohibitions on storing plaintext dumps in Git.
5. Isolated local Supabase/Postgres 17 restore drill.
6. Restore verification criteria including object counts, exact critical-table row counts, RLS, grants, indexes, triggers, extensions and read-only smoke tests.
7. Production rollback safety rules.
8. Separate recovery checklist for Auth, Storage, Edge Functions, keys and integration settings.
9. Explicit rule that procedure documentation is not evidence of a completed backup or restore.

The commands follow current official Supabase CLI documentation. The runbook does not contain any credentials, secrets, real user data or backup files.

## 5. Tests and validation

- Verified organization plan through Supabase control-plane tool: `free`.
- Verified production project status/version: `ACTIVE_HEALTHY`, PostgreSQL 17.11.
- Reviewed official Supabase documentation and aligned commands with the current backup/restore guide.
- Committed runbook to the B2F session branch.
- No database backup was generated in this session.
- No restore drill was executed.
- No database DDL/DML, auth, storage, project configuration or production/validation changes were made.
- The available Supabase MCP surface exposes SQL/catalog/migration tools but not a local CLI/Docker filesystem or safe database dump artifact transfer; credentials were not requested or handled in chat.

## 6. Acceptance status

**Backup/restore gate remains OPEN / NOT VERIFIED.** The runbook is now recorded, but it is not a backup artifact and does not prove recovery. Required next evidence:
- authorised operator runs the CLI export against production from a trusted computer;
- all role/schema/data dump files are non-empty and command exit codes are successful;
- encrypted archive and SHA-256 checksum are retained off-site, with the passphrase stored separately;
- checksum/decryption succeed;
- the archive is restored to an isolated local Supabase stack matching Postgres 17;
- agreed object/row-count and smoke-test comparisons pass;
- excluded platform assets have separately documented recovery plans.

No production restore is permitted as a test. The restore target must be disposable and local.

## 7. Next actions

1. Owner/operator with access to the production database connection string runs the runbook on a trusted computer with Supabase CLI, Docker and psql.
2. Preserve the encrypted archive outside GitHub/Supabase; never send passwords or SQL dumps in chat.
3. Complete the isolated local restore and record exact outcomes.
4. Reconcile Auth and Storage asset recovery scope; if B2F requires them, design and test separate export procedures.
5. Only then update the B2F backup/restore acceptance gate.

## 8. Handover

B2F remains NOT SEALED; B2G remains blocked. A no-cost procedure candidate is committed, but no actual backup or restore has been performed. Do not describe the gate as passed. Continue from this runbook and Session 26's production/security findings.