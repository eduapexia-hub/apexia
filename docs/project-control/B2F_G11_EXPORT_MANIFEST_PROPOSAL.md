# B2F G-11 — Production export manifest proposal

**Status:** OWNER REVIEW REQUIRED — NOT APPROVED FOR EXPORT  
**Date:** 2026-11-30  
**Production project:** apexia Project / grpljrehqhauydoxvgwx / PostgreSQL 17.11  
**Inventory source:** B2F_G11_PRODUCTION_CATALOG_INVENTORY_2026-11-30.md  
**Independent retention candidate:** Box / APEXIA-B2F-Backups

This proposal converts the read-only catalog and column metadata into a candidate backup scope. It is not an export command, not permission to read application rows, and not permission to create a production credential or run GitHub Actions. The owner must approve the exact scope and the zero-cost execution method separately.

## 1. Proposed application database dump

### 1.1 public schema — 27 application tables

| Data group | Tables | Proposed treatment |
|---|---|---|
| Exam/learning/reference content (15) | chapters, current_affairs, exam_families, exams, feed_items, lessons, notifications_posts, plans, questions, resources, sources, subjects, syllabus_map, test_questions, tests | INCLUDE in encrypted application dump; preserve content and relationships |
| Editorial blueprint content (2) | apexia_editorial_blueprint_upload_chunks, apexia_editorial_blueprint_versions | INCLUDE encrypted; contains uploaded/editorial content |
| User profile and learning activity (4) | profiles, attempts, follows, lesson_progress | INCLUDE encrypted only with owner approval; contains personal profile data, DOB/location/qualification/exam preferences, user IDs and performance/answers |
| Communication and delivery state (4) | email_jobs, mail_log, push_log, push_subscriptions | INCLUDE encrypted only with owner approval; restore email_jobs in a disabled/quarantined state to prevent duplicate sends; revalidate push subscriptions before use |
| Audit history (1) | audit_logs | INCLUDE encrypted if audit retention is required; actor/detail values not inspected |
| Application settings (1) | site_settings | CONDITIONAL; value is JSONB and may contain secrets. Require an approved value-level secret scan/redaction before inclusion; otherwise reconstruct non-secret settings and reissue secrets |

**Push-subscription note:** push_subscriptions contains endpoint and subscription JSONB. Treat it as credential-like. Proposed treatment is encrypted preservation for disaster recovery, with restored endpoints quarantined and revalidated; the owner may instead choose to exclude and require clients to resubscribe. Never store these values in plaintext.

**Communication queue note:** email_jobs contains recipient, subject and body content. Restore it disabled/quarantined; do not allow workers to process it until queue replay/deduplication has been reviewed.

### 1.2 jobs schema — 19 application tables, eight views, seven sequences

Tables: authority, authority_post, department, exam, exam_authority, exam_post, job_notices, job_sources, jobs_audit, jobs_live_version, notice_vacancy, post, post_department, register, register_member, vacancy, vacancy_post, vacancy_supersedes, watch_config.

Views: authority_public, exam_public, notice_public, post_public, register_public, source_public, vacancy_public, watch_public.

Sequences: authority_id_seq, department_id_seq, exam_id_seq, job_notices_id_seq, jobs_audit_id_seq, post_id_seq, vacancy_id_seq.

**Proposed treatment:** INCLUDE application schema, data, views and sequences in the encrypted application dump, conditional on a value-level secret/PII review of:
- authority.contact JSONB and notes;
- job_notices.payload JSONB;
- job_sources.watch_urls and diag_detail JSONB;
- jobs_audit.actor and detail JSONB;
- watch_config.methods JSONB, tls_profile, listing_url, deep_links, verified_by and route_note.

No values from these fields have been read. Remove/reissue embedded credentials rather than preserving them as ordinary application configuration. Restore base tables before dependent views.

## 2. Auth — separate, sensitive export/import

The default Supabase CLI db dump filters out managed schemas including auth, storage and extension-created schemas. Supabase's current Auth migration KB states that the full auth schema, including users and hashed passwords, can be migrated between projects using a full dashboard backup or SQL export/import via pg_dump/psql; there is no universal auth-only script. Supabase User Management docs also describe exporting auth.users and auth.identities through SQL Editor CSV.

References:
- https://supabase.com/docs/reference/cli/supabase-db-dump
- https://supabase.com/kb/troubleshooting/migrating-auth-users-between-projects
- https://supabase.com/docs/guides/auth/managing-user-data

**Proposed treatment:** separate Auth export with explicit owner approval; preserve user UUIDs and identity links, and include required Auth state only after target-version compatibility is established. Restore Auth identities before public application rows. The Auth archive contains highly sensitive identity and password-hash data and must be encrypted before transfer.

Dependencies:
- Four public application-table FKs reference auth.users.
- The custom auth.users trigger on_auth_user_created invokes application-owned public.handle_new_user; recreate and verify this trigger after restoring the public function.
- Destination signing keys are project-specific. If the signing key differs, existing tokens become invalid and users must reauthenticate. Do not attempt to export/reuse asymmetric signing-key private material.
- Whether to preserve sessions, MFA, OAuth/SAML state and all 27 Auth tables or only required identity state remains a target-specific decision.

No Auth rows, identities, password hashes, sessions, MFA data, provider settings or signing keys have been read.

## 3. Supabase-managed schemas and extensions

| Schema/service | Observed state | Proposed treatment |
|---|---|---|
| storage | 10 managed tables; production metadata summary reported one bucket and zero storage.objects rows | Do not dump managed Storage schema. Recreate bucket configuration/policies through supported setup. No object bytes currently observed; reconcile public.resources.storage_path references. |
| realtime | Managed schema; one supabase_realtime publication observed with no membership rows | Recreate supported Realtime configuration; do not copy managed schema objects. |
| cron | pg_cron extension-owned relations and routines | Recreate extension. Build a separate schedule manifest; do not read or copy command bodies until a secret scan/redaction procedure is approved. |
| net | pg_net extension-owned queue/response relations and routines | Recreate extension; treat queues as transient and exclude from application data dump. |
| extensions | pg_stat_statements extension-owned views/routines | Recreate extension; statistics are transient and excluded. |
| vault | supabase_vault table/view and routines | EXCLUDE all Vault secret values and keys; reissue required secrets in the destination. |
| graphql / graphql_public / pgbouncer | Supabase-managed schemas/routines | Recreate through supported platform setup; exclude from application allowlist. |

Installed extensions and versions to recreate: uuid-ossp 1.1; pg_cron 1.6.4; pgcrypto 1.3; plpgsql 1.0; supabase_vault 0.3.1; pg_net 0.20.4; pg_stat_statements 1.11.

## 4. Roles, grants, policies, functions and triggers

- Q7 observed 31 roles, including five BYPASSRLS and one SUPERUSER. Export only reviewed custom roles; exclude Supabase-reserved/platform roles. Role passwords are not included in Supabase backups and must be reset where required.
- Q8 observed 29 default-privilege records. Review target default privileges before restore; Supabase docs warn target defaults can grant broader privileges than intended.
- Q6 observed 51 RLS policies. Preserve application policy definitions and verify effective grants/RLS on the isolated target.
- 13 SECURITY DEFINER routines were observed. Application-owned definitions in public/jobs require source review before restore; do not copy managed-schema routines independently.
- Application triggers in public/jobs must be included. The auth.users custom trigger is a separate managed-table integration and must be recreated explicitly.
- Edge Function source should be restored from the repository. Recreate deployments and project secrets/configuration separately; never copy raw service-role, API, SMTP, OAuth or signing-key secrets into the Box vault.

## 5. Retention and execution constraints

- Production database size observed: 37,828,275 bytes (~36 MB); public/jobs base-table storage ~22 MB. Actual dump and encrypted archive size remain unmeasured.
- Box account reports 10 GiB capacity and 0 used. APEXIA-B2F-Backups and seven subfolders are verified; zero collaborations and no current shared link returned.
- ChatGPT-to-Box binary attachment route is limited to 50 MB. Direct Box app/web upload limits were not tested. Split the encrypted archive into smaller chunks if using the connector route.
- Supabase organization is Free, but organization-wide Storage headroom is not exposed. Prefer Box as independent retention; do not create a Supabase staging bucket unless quota and exact need are verified.
- GitHub Actions current allowance and effective $0 stop-usage setting remain unverified. The prior screenshot may be stale. No backup workflow may run until a hard zero-dollar boundary is verified.
- No trusted export client, approved least-privilege production export credential, encryption/key-custody rehearsal, checksum, upload, isolated restore or rollback evidence exists.
- A plain PostgreSQL 17 service container can test application schema/data restore but does not by itself prove the managed Auth/Storage/Realtime/Edge Function recovery path. Define separate managed-service recovery evidence.

## 6. Approval boundary

Approval of this proposal would authorize only the listed data/object scope after the execution prerequisites are independently verified. It would not by itself authorize:
- creating a production read-only role or changing grants;
- reading row values for secret scanning;
- setting or exposing production database passwords/keys in chat;
- running GitHub Actions without verified $0 stop control;
- uploading an unencrypted artifact;
- restoring into the live validation project or production;
- merging PR #12 or changing production.

**Current disposition:** NOT APPROVED FOR EXPORT. G-11 PARTIAL / OPEN / BLOCKED. B2F NOT SEALED. B2G BLOCKED.
