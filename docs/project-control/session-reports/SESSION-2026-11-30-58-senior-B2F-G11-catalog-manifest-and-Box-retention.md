# Senior Session 58 — B2F G-11 catalog manifest and Box retention verification

**Date:** 2026-11-30  
**Timezone:** Asia/Kolkata (UTC+05:30)  
**Role:** Senior / sole developer  
**Repository:** eduapexia-hub/apexia (private)  
**Working branch:** senior/m5-b2f-acceptance-2026-11-29  
**Workstream:** M5 → B2 → B2F → G-11 / B2F-BACKUP-001  
**Scope:** Read-only production catalog inventory, independent-retention verification and project-control documentation only.

## 1. Owner instruction and constraints

The owner asked the incoming senior to read ApexjobmasterGPT.md (v2.0), follow the session relay protocol, consult the repository when uncertain, and finish B2F comprehensively before B2G. Prior-session context confirms owner approval to work across G-11 Stages A–F, subject to the exact manifest, zero-cost and safety gates. Standing constraints remain: zero budget, no unexpected paid usage, no production writes, do not overwrite the live validation project, do not retry Android Codespaces or PRoot PostgreSQL installation, and keep PR #12 OPEN / DRAFT / UNMERGED.

## 2. Context recovered

Read the Library operating prompt and candidate-branch records, including CURRENT_STATE.md, BLOCKERS.md, ACCEPTANCE_GATES.md, SESSION_LOG.md, WORK_REGISTER.csv, DECISIONS.md, session archive README, Sessions 54–57, B2F_BACKUP_RESTORE_DESIGN.md and B2F_G11_STAGE_A_READ_ONLY_QUERY_PROPOSAL.md.

The supplied previous-agent message ended at Session 53, but the repository archive had advanced through Session 57. No repeat of Sessions 54–57 was required. Session 57 records Q1–Q9 execution and a subsequent explicit read-only transaction revalidation with transaction_read_only=on. The connector role remained postgres; no least-privilege export role was provisioned.

The candidate branch exists. The connector did not expose an independently verifiable current branch HEAD/parent SHA in this session; no unsupported starting-HEAD claim is made. PR #12 was last recorded in Session 57 as OPEN / DRAFT / UNMERGED at head 10d00afb3708c79c75abf37249786a3a7fe83b82; this session did not independently retrieve live PR metadata and did not merge or change the PR.

## 3. Production catalog inspection

Confirmed production project metadata: apexia Project, project ref grpljrehqhauydoxvgwx, ACTIVE_HEALTHY, PostgreSQL 17.11.0.018, region ap-northeast-2. Supabase organization apexia is Free. The validation project apexia-b2f-validation was not queried or changed.

This session ran supplementary catalog-only queries, each enclosed in BEGIN TRANSACTION READ ONLY / COMMIT. No application row contents, Auth identities, Storage object bytes, password hashes, credential fields, Vault secret values, cron command bodies or function source bodies were queried.

Observed metadata:
- 12 non-system schemas.
- 114 relation objects across nine relation-bearing schemas.
- 46 application base tables across public and jobs; jobs also has eight views and seven sequences.
- Seven installed extensions.
- 136 routines, 13 SECURITY DEFINER routines.
- 17 non-internal user triggers, all enabled.
- 17 custom PostgreSQL types.
- 71 foreign keys, including four public-table references to auth.users.
- 93 catalog view-dependency rows; these include repeated column-level edges and are not 93 distinct view dependencies.
- Database size 37,828,275 bytes (approximately 36 MB); public/jobs base-table storage approximately 22 MB.
- Production Storage metadata summary reported one bucket and zero storage.objects rows; no bucket name or object bytes were read.

Critical dependencies:
1. Four public application-table foreign keys reference auth.users. A public/jobs-only data restore must preserve corresponding Auth identity IDs or use an explicitly approved remapping/recovery plan.
2. The custom auth.users trigger on_auth_user_created invokes application-owned public.handle_new_user. A generic application-schema dump does not by itself prove that this trigger on the managed Auth table will be restored.
3. The eight jobs views depend on jobs base tables.
4. Vault and cron command bodies were not read; treat secret-bearing and schedule command content as restricted.

The detailed schema/object classification, relation lists, extension versions, routine/trigger/type/constraint summaries, dependencies and proposed export treatment are recorded in:
- docs/project-control/B2F_G11_PRODUCTION_CATALOG_INVENTORY_2026-11-30.md
- Inventory commit: 5fc5de09a64926fd724d22dfb0697d460a8cf9fc

The inventory is deliberately NOT an approved export allowlist. public/jobs candidate objects still require column-level sensitivity review and per-object include/exclude decisions. Auth, Storage, Realtime, extension-owned objects, schedules, Vault and platform configuration require separate restore treatment.

## 4. Box independent-retention verification

The connected Box account is active and reports 10 GiB capacity with 0 bytes used. Verified APEXIA-B2F-Backups, all seven subfolders and README-BACKUP-VAULT.md. Parent folder and all seven subfolders returned zero collaborations; parent folder metadata returned no current shared link. No public link or collaborator was created.

The ChatGPT-to-Box binary attachment upload route has a documented 50 MB maximum. The encrypted archive size is not yet known; use smaller chunks if this connector route is used. Box is the selected independent-retention candidate, but no backup file has been uploaded and no transfer path from a hosted runner to Box has been proven.

## 5. Cost and execution boundary

- Supabase organization apexia is Free. Organization-wide Storage usage/headroom remains unavailable through the connected tools.
- The previously recovered GitHub screenshot showed $7.70/$12 included Actions compute, $0 billable Actions, 0/0.5 GB Actions artifact storage and no payment due at that time. It did not show the effective stop-usage control and may be stale.
- No GitHub Actions workflow was added, modified, dispatched or run. The existing m5-reader-tests workflow path filters do not include docs/project-control; these documentation-only commits are outside its listed path filters.
- No trusted production pg_dump/export client path or approved least-privilege export credential exists yet. The connector supports SQL/catalog reads but does not provide a verified binary production dump path.
- No archive-size measurement, encryption/key-custody rehearsal, checksum, independent-copy transfer, isolated PG17 restore or rollback evidence exists.
- No production write, DDL, migration, Storage upload, validation DB operation, secret change, billing action, deployment or application-code change occurred.

## 6. Gate disposition

- Stage A: PARTIAL. Catalog inventory and transaction-level read-only execution are verified. Object-level export allowlist, column sensitivity, Auth identity/FK handling and managed-service recovery decisions remain unresolved.
- Stages B–F: NOT STARTED / BLOCKED.
- G-11: PARTIAL / OPEN / BLOCKED.
- B2F-BACKUP-001: OPEN / CRITICAL.
- B2F: NOT SEALED.
- B2G: BLOCKED.
- M5: NOT ACCEPTED.
- Production: no writes or schema changes.
- Validation: untouched.
- PR #12: last recorded OPEN / DRAFT / UNMERGED; no merge.

## 7. Next actions

1. Complete the exact object-level export manifest, including column-level sensitivity review for public/jobs, explicit Auth identity handling, custom Auth trigger recreation, Storage treatment, schedules, extension setup and all managed-service exclusions.
2. Present that exact manifest and obtain owner approval before any production dump or application-row export.
3. Verify a genuinely zero-cost export/restore execution path, current GitHub Actions headroom and hard-stop setting, any Supabase Storage requirement/quota, Box chunking/transfer path, and a safe read-only export credential.
4. Select and rehearse authenticated encryption and separate key custody.
5. Only after all preconditions pass, generate the approved dump, checksum, transfer the encrypted copy to Box, restore to an isolated disposable PostgreSQL 17 target, verify, tear down and document recovery limitations.
6. Keep production untouched, do not modify/run the existing M5 workflow, do not overwrite the live validation database, and keep PR #12 open/draft/unmerged.



## Correction addendum — 2026-11-30

A cross-check of the per-schema catalog aggregates corrected two arithmetic totals in the inventory summary: **19 custom PostgreSQL types**, not 17 (auth 9 + net 4 + realtime 5 + storage 1), and **38 unique constraints**, not 37 (auth 12 + cron 1 + jobs 12 + public 12 + storage 1). The schema-level counts and all other inventory figures are unchanged. The inventory document and mutable control summaries have been corrected; this addendum preserves the correction history.


## Column-level metadata review addendum — 2026-11-30

A read-only information_schema.columns query was executed inside BEGIN TRANSACTION READ ONLY / COMMIT for public and jobs. It returned 535 column definitions across 54 relations (46 base tables and eight views). Only column names, data types and nullability were inspected; no row values, defaults, function bodies or secret values were read.

Sensitive/operational candidates include:
- public.profiles (DOB, region/district, qualification, exam targets and email preferences);
- public.attempts, follows and lesson_progress (user-linked learning activity and performance);
- public.email_jobs and mail_log (recipient email and message content/subject);
- public.push_subscriptions (endpoint and subscription JSONB; credential-like material);
- public.audit_logs and jobs.jobs_audit (actor/detail JSONB);
- public.apexia_editorial_blueprint_upload_chunks and public.apexia_editorial_blueprint_versions (uploaded/editorial content);
- public.site_settings.value JSONB (possible secret-bearing configuration);
- jobs.authority.contact, jobs.job_notices.payload, jobs.job_sources.diag_detail and jobs.watch_config.methods/TLS/listing configuration;
- public.feed_items.raw and public.resources.storage_path.

This is metadata-based risk classification only. It does not establish what values are present. No values were inspected. site_settings, push_subscriptions, jobs.watch_config, Vault and cron command bodies remain excluded from value inspection until a separate approved redaction/recovery procedure exists. The exact export allowlist remains NOT APPROVED.


## Official Auth recovery documentation addendum — 2026-11-30

Reviewed current Supabase documentation after identifying public-table FKs to auth.users. The Supabase CLI db dump reference says the default CLI dump excludes managed schemas including auth, storage and extension-created schemas; it also omits data/custom roles unless the corresponding explicit flags are used. Supabase's Auth migration KB (updated 2026-11-23) separately states that the auth schema, including users and hashed passwords, can be migrated between Supabase projects using a full dashboard backup or SQL export/import via pg_dump and psql; there is no universal auth-only script. Supabase User Management docs describe exporting auth.users and auth.identities through SQL Editor CSV.

Official references:
- https://supabase.com/docs/reference/cli/supabase-db-dump
- https://supabase.com/kb/troubleshooting/migrating-auth-users-between-projects
- https://supabase.com/docs/guides/auth/managing-user-data

The Auth export would contain sensitive identity and password-hash material. Preserve user IDs and identity links before restoring public rows, then recreate/verify the custom auth.users trigger that invokes public.handle_new_user. Project signing keys are separate; if the destination key differs, existing tokens become invalid and users reauthenticate. Do not attempt to export/reuse asymmetric signing-key private material.

No Auth rows, identities, password hashes, sessions, MFA secrets, provider credentials or signing keys were queried. No export/import or restore was performed. The exact Auth scope and target restore method remain unapproved and must be included in the owner-reviewed manifest.


## Export manifest proposal created — 2026-11-30

Created docs/project-control/B2F_G11_EXPORT_MANIFEST_PROPOSAL.md (commit 9e905a00c374dd459b51548c1b5f076432089ed4). It provides the proposed table-by-table public/jobs scope, separate Auth export/import, Storage/Realtime/cron/extension/Vault treatment, role/RLS/function/trigger requirements, Box retention constraints and explicit approval boundaries.

Status is NOT APPROVED FOR EXPORT. The proposal includes personal/profile/performance, communication, push subscription, audit and editorial data only inside an encrypted backup boundary and flags secret-bearing JSONB/config for approved redaction review. It does not authorize any row-value read, production role/grant change, Actions run, export, upload or restore.
