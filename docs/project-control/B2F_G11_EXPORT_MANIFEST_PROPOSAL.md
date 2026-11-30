# B2F G-11 — Production export manifest proposal

**Status:** OWNER APPROVED SCOPE — EXECUTION GATES OPEN  
**Date:** 2026-11-30  
**Production project:** apexia Project / grpljrehqhauydoxvgwx / PostgreSQL 17.11  
**Inventory source:** B2F_G11_PRODUCTION_CATALOG_INVENTORY_2026-11-30.md  
**Independent retention candidate:** Box / APEXIA-B2F-Backups

This owner-approved manifest defines the G-11 archival scope. Approval was explicitly given by the owner on 2026-11-30. It is not an export command and does not waive the separate execution gates: verified $0 hard stop, approved least-privilege export credential/path, encrypted processing and separate key custody, safe Box transfer, isolated PG17 restore and rollback evidence. Production remains read-only until those gates pass.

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

**Current disposition:** OWNER APPROVED SCOPE — EXECUTION GATES OPEN. G-11 PARTIAL / OPEN / BLOCKED. B2F NOT SEALED. B2G BLOCKED.


## 7. Owner approval and exact Auth/Storage scope — Session 59 (2026-11-30)

The owner explicitly approved the G-11 export manifest in chat on 2026-11-30. The approved scope is the manifest's public/jobs application data, separate Auth recovery, Storage configuration, extension/cron/Realtime configuration, reviewed roles/RLS/functions/triggers, Edge Function source/configuration recovery and independent encrypted Box retention. Approval does not waive the zero-cost, encryption, key-custody, least-privilege, restore-isolation and rollback gates in §6.

### Auth inventory — read-only metadata

Production information_schema.tables reports 27 Auth base tables and information_schema.columns reports 275 column definitions. Exact table names:

audit_log_entries, custom_oauth_providers, flow_state, identities, instances, mfa_amr_claims, mfa_challenges, mfa_factors, mfa_recovery_code_sets, mfa_recovery_codes, oauth_authorizations, oauth_client_states, oauth_clients, oauth_consents, one_time_tokens, refresh_tokens, saml_providers, saml_relay_states, schema_migrations, scim_tokens, scim_users, sessions, sso_domains, sso_providers, users, webauthn_challenges, webauthn_credentials

Sensitive field names observed in metadata include auth.users.encrypted_password and confirmation/recovery tokens; custom_oauth_providers.client_secret; flow_state authorization/provider tokens; MFA factor secrets and challenge OTP data; refresh/session token material; one-time-token hashes; SCIM token hashes; SAML/OAuth provider configuration; WebAuthn credentials and challenge state. No values were read.

**Approved archival scope:** include the full 27-table Auth schema snapshot only inside the encrypted archive, subject to a compatible direct PostgreSQL export/restore path. Keep raw Auth artifacts encrypted end-to-end. Do not emit Auth values in logs, reports or ChatGPT.

**Restore policy:** restore user UUIDs, identities and required MFA/WebAuthn state under the approved isolated recovery procedure. Treat sessions, refresh tokens, flow states, challenges, one-time tokens, OAuth authorizations/client states and SAML relay states as ephemeral; do not reactivate them on a recovered project. Plan forced reauthentication. Provider/SCIM client secrets and project signing keys must be reissued/reconfigured through their owning consoles; do not automatically replay archived secret values into a destination.

### Storage inventory — read-only metadata

Production has one bucket: resources, public=true, maximum object size 20,971,520 bytes (20 MiB), allowed MIME types application/pdf, image/png, image/jpeg and image/webp. Exact count query returned one bucket and zero rows in storage.objects. Four Storage object policies were observed: resources_storage_read (SELECT for bucket resources), resources_storage_write (INSERT restricted by is_owner_admin()), resources_storage_update (UPDATE restricted by is_owner_admin()) and resources_storage_delete (DELETE restricted by is_owner_admin()). Policy definitions are configuration evidence, not object content.

### Execution status

No export, row dump, secret-value scan, encryption, checksum, upload, restore or rollback has occurred. GitHub Actions remains prohibited until the account's $0 hard-stop/budget control and remaining included compute/artifact headroom are verified. The connected Supabase organization details call returned a permission error, so current organization-wide Storage headroom is not independently verified. Do not create a staging bucket or new project. Production remains read-only.


## 8. Cron and Edge Function recovery inventory — Session 59

Five active pg_cron schedules were inventoried by selecting jobid, jobname, schedule, database, username, active, nodename and nodeport only. The command column was deliberately not read. The five schedules are: apexia-feed (*/30 * * * *), apexia-mail-instant (15,45 * * * *), apexia-mail-digest (30 2 * * *), apexia-push-news (5,35 * * * *) and apexia-push-reengage (30 3 * * *). All are active and run in database postgres as role postgres. Command bodies remain excluded from chat/report and require encrypted export with secret scanning/redaction.

Current Edge Function metadata:
- feed-fetcher v8, ACTIVE, verify_jwt=false, source hash 5a8e5e052b3fcd65f4363a00b8f5f00483408adf88ffc60e75e5657511806b2b
- mail-lifeline v4, ACTIVE, verify_jwt=false, source hash ffb778e4dd6eb587d5f1d00d1d32a444d460ed49244d5a7bafe4d7d92b094669
- push-lifeline v3, ACTIVE, verify_jwt=false, source hash bec4218d315565d24a2be9a1af9f75249356a3ba949e9e7b27d50665df827a0c

Only deployment metadata and hashes were read; no deployed function source or secrets. Verify repository source parity and re-deploy/configure functions separately. Function secrets are reissued, not copied into Box.
