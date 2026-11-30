# B2F G-11 — Production catalog inventory and export-scope classification

**Observed:** 2026-11-30 (Asia/Kolkata)  
**Status:** READ-ONLY INVENTORY — OWNER-APPROVED SCOPE RECORDED IN EXPORT MANIFEST  
**Target:** Supabase production project “apexia Project”  
**Project ref:** grpljrehqhauydoxvgwx  
**Region / engine:** ap-northeast-2 / PostgreSQL 17.11.0.018  
**Separate validation project:** apexia-b2f-validation (pvrkpqtajiitmogvorwz); not queried or changed in this session.

## 1. Safety and evidence boundary

- The owner previously approved G-11 work across Stages A–F. That approval does not waive the exact export-manifest, zero-cost, encryption, retention, credential and restore preconditions.
- Q1–Q9 are defined in B2F_G11_STAGE_A_READ_ONLY_QUERY_PROPOSAL.md. Session 57 records their execution and a later revalidation inside explicit READ ONLY transactions; transaction_read_only=on was observed.
- The connector session role remains postgres. Transaction-level read-only mode was confirmed for the catalog queries; no least-privilege export role has been provisioned.
- This session's supplementary catalog summaries were also executed inside BEGIN TRANSACTION READ ONLY / COMMIT boundaries.
- No application row contents, Auth identities, Storage object bytes, passwords, tokens, role credential fields, Vault secret values, cron command bodies, or function source bodies were queried.
- No production write, DDL, migration, dump, export, encryption, checksum, upload, workflow run, restore, rollback, deployment or billing change occurred. The validation project was not queried or changed.

## 2. Database size and relation inventory

- Database size: 37,828,275 bytes (approximately 36 MB).
- Combined physical storage reported for public/jobs base tables: approximately 22 MB.
- Application base tables in public/jobs: 46.
- Non-system schemas: 12.
- Relation objects returned by the catalog inventory: 114.

### Schema ownership and relation classification

| Schema | Schema owner | Relation inventory | Initial classification |
|---|---|---:|---|
| auth | supabase_admin | 27 tables, 1 sequence | Supabase Auth-managed; separate recovery path |
| cron | supabase_admin | 2 tables, 2 sequences | pg_cron-managed; schedule state needs separate review |
| extensions | postgres | 2 views | pg_stat_statements extension-owned |
| graphql | supabase_admin | No relation objects in Q3 | Supabase-managed; other object types still require classification |
| graphql_public | supabase_admin | No relation objects in Q3 | Supabase-managed; one routine observed |
| jobs | postgres | 19 tables, 8 views, 7 sequences | Application-owned candidate; object inventory below |
| net | supabase_admin | 2 tables, 1 sequence | pg_net extension-owned/transient queue state |
| pgbouncer | pgbouncer | No relation objects in Q3 | Platform-managed; one routine observed |
| public | pg_database_owner | 27 tables | Application-owned candidate; object inventory below |
| realtime | supabase_admin / supabase_realtime_admin | 2 tables, 1 partitioned table, 1 sequence | Supabase Realtime-managed |
| storage | supabase_admin | 10 tables | Supabase Storage-managed; object bytes are external to PostgreSQL |
| vault | supabase_admin | 1 table, 1 view | supabase_vault extension-owned; secret-bearing, exclude |

The 12-schema list is from Q2. Q3 returned 114 relation objects across nine schemas. graphql, graphql_public and pgbouncer have no relation objects in Q3; graphql_public and pgbouncer do have routines. Do not interpret absence from Q3 as proof that a schema contains no other object types.

### Application-owned relation candidates

All relation objects in jobs were owned by postgres:
- Tables: authority, authority_post, department, exam, exam_authority, exam_post, job_notices, job_sources, jobs_audit, jobs_live_version, notice_vacancy, post, post_department, register, register_member, vacancy, vacancy_post, vacancy_supersedes, watch_config.
- Views: authority_public, exam_public, notice_public, post_public, register_public, source_public, vacancy_public, watch_public.
- Sequences: authority_id_seq, department_id_seq, exam_id_seq, job_notices_id_seq, jobs_audit_id_seq, post_id_seq, vacancy_id_seq.

All 27 relation objects in public were owned by postgres:
apexia_editorial_blueprint_upload_chunks, apexia_editorial_blueprint_versions, attempts, audit_logs, chapters, current_affairs, email_jobs, exam_families, exams, feed_items, follows, lesson_progress, lessons, mail_log, notifications_posts, plans, profiles, push_log, push_subscriptions, questions, resources, site_settings, sources, subjects, syllabus_map, test_questions, tests.

These lists establish object identity and ownership only. They do not establish data classification or approval to export. Column-level sensitivity review remains outstanding, particularly for profiles, attempts, follows, lesson_progress, email_jobs, mail_log, audit_logs, push_subscriptions, push_log, editorial upload chunks/versions, jobs.watch_config and operational/audit tables.

## 3. Installed extensions and extension-owned objects

Seven extensions were reported as installed:

| Extension | Installed version | Treatment |
|---|---:|---|
| uuid-ossp | 1.1 | Recreate through supported extension setup |
| pg_cron | 1.6.4 | Recreate extension; separately review user schedules |
| pgcrypto | 1.3 | Recreate through supported extension setup |
| plpgsql | 1.0 | Platform language; do not dump extension-owned objects |
| supabase_vault | 0.3.1 | Recreate only if supported; Vault secrets are explicitly excluded |
| pg_net | 0.20.4 | Recreate extension; queue/response tables are transient |
| pg_stat_statements | 1.11 | Recreate extension; statistics views are transient |

The relation inventory identified extension-owned relations in cron (4), extensions (2), net (3) and vault (2). Do not independently dump and recreate extension-owned objects; restore extension installation/configuration using supported setup.

## 4. Routine, trigger, type and constraint inventory

- 136 routines across the visible non-system schemas.
- 13 SECURITY DEFINER routines: jobs 1, pgbouncer 1, public 6, storage 3, vault 2.
- 73 routines were identified as extension-owned: cron 7, extensions 49, net 12, vault 5.
- 17 non-internal user triggers were observed; all 17 were enabled and none were disabled.
- 19 custom types were observed: auth 9 enums; net 1 enum, 1 domain and 2 composites; realtime 2 enums and 3 composites; storage 1 enum.
- Constraint inventory: 89 primary keys, 38 unique constraints, 71 foreign keys and 108 check constraints; no exclusion constraints were returned.

### Application and cross-service trigger dependencies

The following custom trigger integrations must not be lost when managed schemas are excluded from an application dump:

- auth.users → on_auth_user_created → public.handle_new_user. This is an application-owned function attached to a Supabase-managed Auth table.
- jobs.job_notices → trg_job_notices_version → jobs.bump_live_version.
- public.profiles → trg_prevent_profile_role_escalation → public.prevent_profile_role_escalation.
- public.syllabus_map → syllabus_map_touch → public.touch_syllabus_map.

Other observed triggers belong to Supabase-managed cron, Realtime and Storage internals and should be recreated by their supported platform/extension setup, not copied as ordinary application objects.

### Foreign-key and view dependencies

- 71 foreign keys were inventoried.
- Four public application-table foreign keys reference auth.users. A public-only data restore without corresponding Auth identity handling would break referential integrity or require an explicitly designed remapping/recovery procedure.
- The eight jobs public views depend on jobs base tables. Restore base objects before recreating dependent views.
- The catalog view-dependency query returned 93 dependency rows, including repeated column-level edges. This is not 93 distinct view-to-table dependencies.
- Q9 observed the supabase_realtime publication with no publication membership rows. Realtime settings still require separate platform-level recovery review.

## 5. Auth, Storage, Vault and schedules

- Auth is a managed schema. No identities, password hashes, tokens, sessions or provider secrets were read. Auth provider configuration and user identity recovery need a separate supported plan.
- The auth.users custom trigger described above calls public.handle_new_user and must be explicitly recreated or verified after restore.
- Production Storage metadata summary reported one bucket and zero storage.objects rows. This is a metadata observation only; no bucket names, object bytes or object contents were read. Bucket configuration and Storage policies require separate recovery treatment even when no object bytes are present.
- Supabase database dumps do not contain Storage object bytes. Any future object inventory/export must use the Storage API/S3-compatible route, not a database dump.
- Vault is secret-bearing. Do not export vault.secrets, decrypted_secrets, keys or secret values.
- pg_cron schedule commands were not read because commands may contain embedded credentials or tokens. Any required schedule recovery must use a separately reviewed, redacted schedule manifest.
- Edge Functions, project secrets/settings, Auth provider settings, external integrations and other platform-level configuration remain outside this catalog inventory and require separate recovery documentation.

## 6. Proposed export treatment — NOT APPROVED

| Object family | Proposed treatment | Current decision |
|---|---|---|
| public application tables/functions/triggers | Candidate application export | UNRESOLVED pending column-level sensitivity, object/dependency review and owner approval |
| jobs application tables/views/functions/triggers/sequences | Candidate application export | UNRESOLVED pending exact allowlist and owner approval |
| auth schema and identities | Separate managed-service recovery | EXCLUDE from routine application dump by default; Auth identity/FK strategy unresolved |
| storage schema metadata and object bytes | Separate Storage recovery | EXCLUDE from routine application dump by default; bucket/config recovery still required |
| realtime schema/publication/settings | Recreate through supported platform setup | EXCLUDE from routine application dump by default |
| cron / pg_cron | Recreate extension; recover only reviewed schedules | No command bodies exported; schedule manifest unresolved |
| net / pg_net | Recreate extension; transient queue state excluded | EXCLUDE |
| extensions / pg_stat_statements | Recreate extension; statistics views excluded | EXCLUDE |
| vault / supabase_vault | Never export secret values or keys | EXCLUDE |
| graphql, graphql_public, pgbouncer | Platform-managed setup | EXCLUDE from application allowlist |

This is a classification proposal, not an export allowlist. No dump command may be constructed from it yet. The exact per-object include/exclude manifest, dependencies, data class, restore treatment and owner decision must be completed and approved first.

## 7. Box independent-retention verification

- The connected Box account is active and reports 10 GiB capacity with 0 bytes used.
- APEXIA-B2F-Backups and all seven subfolders were verified; README-BACKUP-VAULT.md exists in 06-Recovery-Documentation.
- Parent folder and all seven subfolders returned zero collaborations. Parent folder metadata reported no current shared link. No public sharing or collaborator invitation was created.
- The available ChatGPT-to-Box binary attachment upload tool has a 50 MB maximum. This is the connector path limit, not a statement about every direct Box web/app upload route.
- No backup artifact has been uploaded. Box is the selected independent-retention candidate; encryption must happen before transfer and the key must remain separately controlled.

## 8. Cost and execution blockers

- Supabase organization apexia is verified Free. Organization-wide Storage usage/headroom is not exposed by the connected project tools and remains unverified.
- The GitHub billing screenshot previously recovered showed $7.70/$12 included Actions compute, $0 billable Actions, 0/0.5 GB artifact storage and no payment due at that time. The screenshot did not show the effective stop-usage setting and may be stale.
- No GitHub Actions workflow has been added or run for backup/restore. The existing m5-reader-tests workflow must not be modified or triggered for a PostgreSQL probe.
- The existing workflow path filters do not include docs/project-control; this documentation-only record update is outside its listed push/PR path filters.
- No trusted production pg_dump/export client path, approved least-privilege export credential, measured encrypted archive size, encryption/key-custody rehearsal, isolated restore workflow or rollback evidence exists.
- No payment method is owner-reported, not independently verified. Do not treat that statement as a substitute for an enforced zero-dollar resource boundary.

## 9. Gate disposition and next action

- Stage A: PARTIAL. Catalog inventory and transaction-level read-only execution are verified; exact object-level allowlist, column sensitivity and managed-service dependency decisions remain unresolved.
- Stages B–F: NOT STARTED / BLOCKED.
- G-11: PARTIAL / OPEN / BLOCKED.
- B2F-BACKUP-001: OPEN / CRITICAL.
- B2F: NOT SEALED.
- B2G: BLOCKED.
- M5: NOT ACCEPTED.
- Production schema/data: unchanged by this inventory. Validation project: untouched.

Next: convert this inventory into an exact object-level include/exclude manifest with data classes, dependency/restore treatment and owner approval. Only after that may a separate read-only export credential/path, zero-cost runner boundary, encryption/key custody, Box transfer/chunking and isolated PostgreSQL 17 restore be implemented and reviewed.


## 4A. Column-level metadata review (Session 58 follow-on)

A read-only information_schema.columns inventory was run for public and jobs. It returned 535 column definitions across 54 relations (46 base tables and eight views). Only column names, PostgreSQL types and nullability were read; no row values, defaults, function bodies or secret values were read.

### Sensitive or operationally restricted candidates

| Table(s) | Metadata indicators | Backup classification |
|---|---|---|
| public.profiles | DOB, signup city/region, district, qualification, target exam(s), email preferences and alert email | Personal/profile data; encrypt and include only under explicit owner-approved scope |
| public.attempts | user_id, answers JSONB, score and max_score | Student activity/performance data; restricted |
| public.follows, public.lesson_progress | user_id and activity relationships | User activity data; restricted |
| public.email_jobs | user_id, recipient email, subject and body_html | Personal communications/queue content; restricted |
| public.mail_log | recipient email and subject | Communications/audit metadata; restricted |
| public.push_subscriptions | endpoint and subscription JSONB | Credential-like push endpoint/key material; exclude from ordinary export unless explicitly approved, or separately encrypt/reissue |
| public.push_log | push delivery metadata | Operational log; retention decision required |
| public.audit_logs, jobs.jobs_audit | actor and detail JSONB | Audit/operational data; detail values not inspected |
| public.apexia_editorial_blueprint_upload_chunks | contents text | Uploaded source/document content; restricted |
| public.apexia_editorial_blueprint_versions | document and layer_mapping JSONB | Editorial document/configuration content; restricted |
| public.site_settings | value JSONB | Potential secret-bearing configuration; do not export until value-level secret review/redaction |
| jobs.authority | contact JSONB and notes | Contact information/operational notes; restricted pending review |
| jobs.job_notices | payload JSONB | Source notice payload; data-value review required |
| jobs.job_sources | watch_urls and diag_detail JSONB | Operational source configuration/diagnostics; review before export |
| jobs.watch_config | methods JSONB, tls_profile, listing_url, deep_links, verified_by and route_note | Operational request configuration; possible header/credential material; do not export until reviewed |
| public.feed_items | body and raw JSONB | Source-content payload; review retention and provenance |
| public.resources | file_url and storage_path | External/Storage object references; reconcile with Storage inventory |

Other public/jobs tables contain educational, exam, syllabus, recruitment, source and reference content. Their column names alone do not prove that all values are public or non-sensitive.

### Column review disposition

- This is metadata-based risk classification, not a value scan. It does not prove whether any JSONB/text field contains a secret, token, personal data or third-party content.
- Do not read values from site_settings, push_subscriptions, jobs.watch_config, Vault, cron commands or other secret-bearing candidates merely to classify them.
- For a comprehensive recovery copy, the owner must decide which personal/user/audit/editorial data is required. If included, the entire archive must be encrypted before leaving the export environment.
- Push subscription credentials may be safer to reissue after restore rather than restore as-is; this requires a product/operations decision.
- public.site_settings and jobs.watch_config require a source-level or separately approved secret-redaction review before inclusion.
- public.resources.storage_path references need reconciliation: production Storage metadata reported one bucket and zero storage.objects rows, but no paths or object contents were read.
- Exact export allowlist remains NOT APPROVED. No row-level query or export is authorised by this metadata review.


## 10. Auth-specific recovery route — official Supabase documentation review

The default Supabase CLI db dump applies Supabase-specific filtering and excludes managed schemas including auth, storage and extension-created schemas. Its default schema dump also does not include application data or custom roles; data-only and role-only exports are explicit options. See the [Supabase CLI db dump reference](https://supabase.com/docs/reference/cli/supabase-db-dump).

Supabase's current Auth migration knowledge-base article (updated 2026-11-23) states that all tables in the auth schema, including users and hashed passwords, can be migrated between Supabase projects using a full dashboard .backup or SQL export/import via pg_dump and psql. It does not provide a universal auth-only script. Supabase's User Management documentation separately says auth.users and auth.identities can be exported from SQL Editor to CSV:
- https://supabase.com/kb/troubleshooting/migrating-auth-users-between-projects
- https://supabase.com/docs/guides/auth/managing-user-data

Recovery implications:
- Do not assume the default supabase db dump contains Auth. Auth requires a separate explicitly designed export/import path.
- Preserve auth.users IDs and auth.identities links if owner-approved; restore Auth identities before public application rows so the four public FKs to auth.users remain valid.
- The Auth migration source includes password hashes and identity data; these are highly sensitive and must remain inside the encrypted backup boundary.
- Supabase signing keys are project-specific. When the destination signing key differs, existing access tokens become invalid and users must authenticate again. The current signing-key system does not permit exporting an asymmetric private key for reuse. Plan for reauthentication; do not attempt to copy signing-key material.
- The auth.users on_auth_user_created trigger is custom application integration and must be recreated/verified after public.handle_new_user is restored. Supabase docs warn that a failing signup trigger can block new signups.
- Whether to preserve the full auth schema (sessions, MFA, SSO and provider state) or only the minimum user/identity data is still a target-specific decision. No Auth rows, password hashes, identities, signing keys or provider secrets were read or exported.
- This official-doc review does not approve any Auth export. Owner approval of the exact Auth table/data scope and isolated restore method remains required.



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
Five active cron schedules were inventoried without selecting or reading the command column:

| Job ID | Job name | Schedule | Database / role | Active |
|---:|---|---|---|---|
| 2 | apexia-feed | */30 * * * * | postgres / postgres | true |
| 3 | apexia-mail-instant | 15,45 * * * * | postgres / postgres | true |
| 4 | apexia-mail-digest | 30 2 * * * | postgres / postgres | true |
| 5 | apexia-push-news | 5,35 * * * * | postgres / postgres | true |
| 6 | apexia-push-reengage | 30 3 * * * | postgres / postgres | true |

The five job names, schedules, active flags and connection metadata are recovery-manifest evidence. Cron command bodies were not read because they may contain secrets or privileged SQL. The exact command bodies must be exported only through an encrypted, no-logging path with a secret scan/redaction procedure. No schedule was modified.

Supabase Edge Function metadata lists three active deployments:
- feed-fetcher v8, verify_jwt=false, deployed source SHA-256 5a8e5e052b3fcd65f4363a00b8f5f00483408adf88ffc60e75e5657511806b2b
- mail-lifeline v4, verify_jwt=false, deployed source SHA-256 ffb778e4dd6eb587d5f1d00d1d32a444d460ed49244d5a7bafe4d7d92b094669
- push-lifeline v3, verify_jwt=false, deployed source SHA-256 bec4218d315565d24a2be9a1af9f75249356a3ba949e9e7b27d50665df827a0c

Only function names, deployment versions, status, verify_jwt flag and source hashes were read. No function source or secret values were retrieved. Verify repository source parity and record deployment configuration separately before treating source recovery as complete.
