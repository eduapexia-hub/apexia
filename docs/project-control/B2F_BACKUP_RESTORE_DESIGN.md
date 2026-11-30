# B2F G-11 — Backup, restore and rollback runbook (design baseline)

**Status:** DESIGN ONLY — NOT EXECUTED  
**Date:** 2026-11-30 (Asia/Kolkata)  
**Repository branch:** `senior/m5-b2f-acceptance-2026-11-29`  
**Owner constraints:** zero-cost only; production untouched until exact scope is reviewed and explicitly approved; PR #12 remains OPEN / DRAFT / UNMERGED.

## 1. Purpose and acceptance boundary

This runbook defines the evidence required to close `B2F-BACKUP-001` and G-11. A successful SQL export alone is not a backup acceptance. G-11 requires:

1. A consistent, encrypted backup of the approved application-database scope.
2. A checksum and independent decryptability check.
3. A retained encrypted copy outside the same Supabase organization/account.
4. A restore into an isolated, disposable PostgreSQL 17 target—not the live validation project.
5. Catalog, schema, data-integrity and application-level verification.
6. A documented rollback/recovery decision, including limitations for Supabase-managed services.
7. Evidence that the procedure can be repeated without production writes and without paid usage.

No item in this document claims that any of these execution steps has occurred.

## 2. Non-negotiable safety controls

- No production SQL, catalog query, export or write until the exact read-only inventory/export manifest is separately presented and approved by the owner.
- No DDL, migration, restore, reset, delete, trigger change or write against production.
- Do not restore over `apexia-b2f-validation`; it is a live B2F validation environment.
- Do not use Android PRoot for PostgreSQL 17 installation; the prior package-script investigation rejected that route.
- Do not modify or trigger `.github/workflows/m5-reader-tests.yml` as a restore probe. Its path filters can launch the full regression/build suite.
- Do not add or run a hosted restore workflow until cost, quota, trigger isolation, secrets, encryption and export-scope gates are independently satisfied.
- No plaintext dump, encryption key, credential, connection URI or sensitive row content may enter Git, Actions artifacts, logs, chat or Supabase Storage.
- Supabase Storage in the same organization/account is temporary staging only, not the independent retained copy.
- No assumption that a missing payment method guarantees service continuity or a hard spending stop. Keep the design within verified included quotas and do not intentionally exceed them.
- PR #12 remains OPEN / DRAFT / UNMERGED.

## 3. Export-scope manifest — deliberately unresolved

A schema allowlist must be produced from a reviewed, read-only production catalog inventory before any dump. Do not assume that `public` alone is complete, or that all non-public schemas are safe to include.

The manifest must contain, for each schema/object family:

| Field | Required evidence |
|---|---|
| Schema and object name | Exact catalog identity and object type |
| Ownership | Application-owned, Supabase-managed, extension-managed, or unknown |
| Dependency | Referenced types, functions, extensions, sequences and foreign keys |
| Data class | Configuration, application records, audit/history, user content, secrets/credentials, or unknown |
| Export decision | Include, exclude, or unresolved—with rationale |
| Restore treatment | Restore, recreate through supported platform setup, or explicitly out of scope |
| Risk/approval | Data sensitivity, impact, owner decision and date |

At minimum, separately assess:
- Application-owned tables, views, materialized views, sequences, functions, triggers, types and policies.
- Supabase-managed Auth schema and identity/provider configuration.
- Supabase Storage metadata and the actual object bytes (database dumps do not include object bytes).
- Extension installation state, extension-owned objects and required PostgreSQL extensions.
- Roles, grants, ownership, RLS policies and default privileges.
- Realtime/publication settings, Edge Functions, secrets, project settings, scheduled jobs and external integrations.

A logical PostgreSQL dump does not by itself back up the entire Supabase project. Auth, Storage objects, Edge Functions, secrets, project configuration and external provider state need separate, explicitly documented recovery plans. Never include password hashes, tokens or secrets in a routine application-data export by default.

## 4. Staged execution plan

### Stage A — Read-only inventory (not yet approved or run)

Deliverables:
- Exact production project identity, confirmed through the connected Supabase project metadata.
- Catalog-only inventory of schemas, object counts/types, extension names/versions, roles/grants and dependency references.
- No application row contents unless a later approved manifest specifically requires a bounded aggregate.
- A proposed include/exclude list, managed-service gap list and estimated dump size method.
- Query text, timestamp, project identifier and result evidence.

Gate: owner approves the exact catalog query set and resulting export manifest before Stage B. No production catalog query has been performed as part of this design.

### Stage B — Backup generation and encryption

Only after Stage A approval:
- Use a trusted, isolated export environment with PostgreSQL client tools compatible with server major version 17.
- Use a transactionally consistent logical dump; document exact command, client version, server version, selected schemas, exclusions and exit status.
- Avoid broad role/global exports unless separately justified; do not copy Supabase platform roles blindly into an isolated restore.
- Encrypt locally before any upload or transfer. Use an authenticated encryption format; retain the key separately under owner control. The key must never be stored beside the ciphertext.
- Compute SHA-256 over the ciphertext and record file size, checksum, encryption method/version, timestamp and manifest identifier.
- Verify decryption into a protected temporary location and verify the plaintext dump's integrity without printing or uploading plaintext.
- Securely remove temporary plaintext only after verification; record the cleanup method and its limitations.

### Stage C — Storage and cost preflight

Before any upload or Actions run:
- Verify actual organization-wide Supabase Storage usage and remaining Free quota. The validation project's empty Storage does not prove organization-wide headroom.
- Verify encrypted archive total size and split it into objects below the documented 50 MB per-object Free limit if Supabase temporary staging is used.
- Verify a separate, independent, free retention destination and its actual available quota. Same-account Supabase Storage is not independent.
- Verify current GitHub Actions compute/storage allowance and effective zero-dollar stop-usage control from the account UI. The recovered screenshot is historical and does not prove current headroom or the stop setting.
- Do not use Actions artifacts as durable backup retention.
- If any cost/quota fact is unknown, stop before upload or workflow execution.

### Stage D — Isolated PostgreSQL 17 restore

Candidate only: a narrowly triggered, ephemeral GitHub-hosted Ubuntu 24.04 runner with a PostgreSQL 17 service container. This is not yet implemented or authorised to run.

The workflow must:
- Have no ordinary push, pull-request or schedule trigger.
- Be unreachable from untrusted PR code and fork contexts.
- Require an explicit, reviewed dispatch/commit marker and a default-false execution guard; validate inputs before starting services.
- Use least-privilege permissions, short job timeout and no persistent volumes.
- Fetch ciphertext only, decrypt inside the ephemeral runner, and never print the key or plaintext.
- Restore only to the disposable service container, never to a Supabase endpoint.
- Avoid exporting dump files or database contents as artifacts. Emit only redacted verification summaries.
- Run integrity checks and terminate the disposable environment at job completion.
- Be cost-cleared and reviewed before first run. Do not alter the existing M5 regression workflow to enable it.

### Stage E — Restore verification

Record exact server/client versions, restore command, exit status, duration and resource bounds. Verify:
- Expected schemas and object types exist.
- Required extensions are available and versions are compatible.
- Tables, indexes, constraints, sequences, views, functions, triggers and RLS policy definitions match the approved manifest.
- Row counts or deterministic per-table checksums for the approved in-scope tables match the source-side manifest; sensitive row data must not be logged.
- Referential integrity and sequence state are valid.
- Application-specific read-only smoke checks pass.
- Explicitly excluded managed services are listed as NOT RESTORED, not silently treated as recovered.
- A second restore rehearsal is reproducible from the retained encrypted copy, not only from a transient staging object.

### Stage F — Rollback and recovery record

A restore rehearsal must never write to production. Rollback evidence must show:
- The disposable restore target was destroyed and no persistent test data remains.
- Any temporary encrypted staging objects were removed only after retention and verification were confirmed and after separate approval where required.
- No production schema, row, setting, secret or deployment changed.
- The retained encrypted copy remains independently retrievable and decryptable by the owner.
- Recovery limitations for Auth, Storage objects, Edge Functions, secrets, project settings and external services are explicit.
- The recovery operator can identify the approved manifest, ciphertext checksum, key custody procedure and restore instructions without relying on chat history.

## 5. Candidate technical choices — not yet implementation decisions

- Dump format: PostgreSQL custom archive is a candidate because it supports selective restore and archive listing; exact flags depend on the approved schema manifest.
- Restore engine: PostgreSQL 17 service container on an ephemeral hosted runner is technically plausible, but Actions cost controls are not yet verified.
- Temporary transfer: private Supabase Storage in `apexia-b2f-validation` is a candidate only after organization-wide quota and archive size are verified.
- Independent retention: must be a separate provider/account with confirmed free quota; no provider or user account is currently verified for this purpose.
- Encryption: authenticated client-side encryption with separate key custody is mandatory; algorithm, tool version and key-handling procedure must be selected and tested before production export.

These are design candidates, not claims of completed setup.

## 6. Evidence bundle required for G-11 PASS

The final evidence bundle must include:
1. Owner-approved export manifest and approval timestamp.
2. Production source project identity and approved query/export audit log.
3. Dump tool/server versions, exact redacted command, exit status and dump size.
4. Ciphertext SHA-256, encryption metadata and verified decryptability result.
5. Independent retention location/provider, quota evidence and retrieval proof (no secrets).
6. Restore runner/workflow commit, trigger review, permissions, timeout and cost preflight.
7. PostgreSQL 17 restore result, exact-SHA workflow run, duration and redacted logs.
8. Schema/object comparison and approved table-level integrity evidence.
9. Application smoke-test results and explicit exclusions.
10. Disposable-target teardown and no-production-change confirmation.
11. Independent copy retrieval/decryption rehearsal.
12. Senior review and owner acceptance.

## 7. Current gate disposition

- G-11: PARTIAL / OPEN / BLOCKED.
- B2F-BACKUP-001: OPEN / CRITICAL.
- B2F: NOT SEALED.
- B2G: BLOCKED.
- M5: NOT ACCEPTED.
- Production: untouched by this design session.
- PR #12: keep OPEN / DRAFT / UNMERGED.

## 8. Next safe action

Prepare the proposed Stage A catalog-only query set and an export-manifest template for senior review. Before any production query, present the exact query set, purpose, fields read, expected output, sensitivity and impact to the owner and obtain explicit approval. Do not proceed to a dump or workflow run merely because the design is complete.
\n\n## Stage A execution update — Senior Session 57 (2026-11-30)\n\nThe owner approved work across Stages A–F. The nine catalog-only Q1–Q9 SELECT statements in `B2F_G11_STAGE_A_READ_ONLY_QUERY_PROPOSAL.md` were executed against production project `apexia Project` (`grpljrehqhauydoxvgwx`), PostgreSQL 17.11; all returned successfully. Redacted aggregate summaries found 12 non-system schemas, 27 public tables, 19 jobs tables plus 8 views and 7 sequences, 27 auth tables, 10 storage tables, 136 routines (13 SECURITY DEFINER), 51 RLS policies, 31 roles (5 BYPASSRLS, 1 SUPERUSER), 29 default-privilege records, and seven extensions. The realtime publication had no membership rows in Q9. No application row data, Auth identities, Storage object bytes, secrets or credential fields were queried.\n\n**Qualification:** Q1 showed `current_user=postgres` and `session_user=postgres`. The statements were SELECT-only and no writes were issued, but the connector did not enforce a separately restricted read-only role/session. Stage A is therefore PARTIAL / QUALIFIED, not PASS. Repeat/validate via a strict read-only boundary and complete an object-level include/exclude manifest before Stage B.\n\nStages B–F were not executed. Export, encryption, Storage upload, independent retention, Actions workflow, restore, verification and rollback remain blocked by the unresolved manifest, unverified current quotas/zero-cost stop control, absent verified independent free retention destination and unavailable trusted export/restore execution path. Production schema/data were not changed; validation project was untouched.\n\nSession report: `session-reports/SESSION-2026-11-30-57-senior-B2F-G11-stage-A-catalog-inventory.md`.\n\n\n### Stage A read-only transaction revalidation — 2026-11-30\n\nAfter the initial query batch, Q1–Q9 were each rerun with the exact SELECT statement enclosed in `BEGIN TRANSACTION READ ONLY; ... COMMIT;`. A separate probe confirmed `transaction_read_only=on` while the connector role remained `postgres`. All nine wrapped queries returned successfully: Q1 1 row; Q2 12 schemas; Q3 114 relation objects; Q4 7 extensions; Q5 136 routines; Q6 51 policies; Q7 31 roles; Q8 29 default-privilege records; Q9 1 publication record. This enforces a read-only transaction boundary despite the elevated role and supersedes the earlier concern that no read-only execution boundary had been verified.\n\n**Correction:** the inventory contains **12**, not 11, non-system schemas. Q3 returned 114 catalog relation objects. The initial Stage A summary/report wording is corrected by this addendum. The object-level include/exclude manifest is still not complete; Stage A remains PARTIAL / OPEN until classification and dependencies are documented. No application rows, Auth identities, Storage object bytes, credentials or secrets were queried; no writes occurred.\n

## Session 58 — production catalog classification and independent-retention update (2026-11-30)

The read-only production catalog inventory is recorded in [B2F_G11_PRODUCTION_CATALOG_INVENTORY_2026-11-30.md](B2F_G11_PRODUCTION_CATALOG_INVENTORY_2026-11-30.md). It records 12 non-system schemas, 114 relation objects, 46 public/jobs application base tables, eight jobs views, seven installed extensions, 136 routines (13 SECURITY DEFINER), 17 enabled user triggers, 19 custom types and 71 foreign keys. The production database size observed was 37,828,275 bytes (~36 MB), with public/jobs base-table storage approximately 22 MB.

The inventory identifies two important restore dependencies: four public-table foreign keys to auth.users, and the auth.users on_auth_user_created trigger invoking application-owned public.handle_new_user. Auth, Storage, Realtime, Vault, extension-owned objects, schedules, Edge Functions, secrets and project settings are not automatically covered by a public/jobs logical dump.

The inventory is a proposal only, not an approved export allowlist. Column-level sensitivity review and exact per-object include/exclude decisions remain outstanding. Stage A remains PARTIAL; Stages B–F remain NOT STARTED / BLOCKED.

Box is now the selected independent-retention candidate. The connected account reports 10 GiB capacity and 0 used; the private APEXIA-B2F-Backups vault and seven subfolders were verified, with zero collaborations and no current shared link returned. The ChatGPT-to-Box binary attachment route is limited to 50 MB. No encrypted backup has been created or uploaded.

No production write, export, encryption, checksum, Storage operation, Actions workflow, restore, rollback, validation DB operation, secret change, billing change or deployment occurred. Current Actions hard-stop/headroom and organization-wide Supabase Storage headroom remain unverified. Do not proceed to Stage B until the exact manifest, export credential/path, zero-cost runner boundary, encryption/key custody and transfer route are approved and verified.


### Session 58 follow-on — column-level metadata risk classification

A read-only information_schema.columns inventory of public/jobs returned 535 column definitions across 54 relations (46 tables and eight views). No row values, defaults, function bodies or secrets were read. Candidate sensitive data includes personal profiles, student attempts/activity, email queues/logs, push subscription endpoints/keys, audit details, editorial upload/document content, site_settings JSONB, jobs contact/payload/diagnostic/config JSONB, and Storage object references. Full details and table-specific classification are in B2F_G11_PRODUCTION_CATALOG_INVENTORY_2026-11-30.md.

This review does not prove whether any JSONB/text field contains a secret. public.site_settings.value, public.push_subscriptions.subscription, jobs.watch_config.methods/TLS configuration, Vault and cron command bodies remain uninspected at the value level. Exact allowlist remains NOT APPROVED; owner must decide inclusion/reissue/retention of personal, operational and credential-like data. No application rows were read and no export occurred.


### Session 58 follow-on — Auth export is a separate managed-schema workstream

The default Supabase CLI db dump filters out managed schemas including auth, storage and extension-created schemas. The default schema dump also omits application data and custom roles unless explicit flags are used. The current Supabase Auth migration KB separately states that the full auth schema (including users and hashed passwords) can be migrated between projects using a full dashboard backup or SQL export/import via pg_dump/psql; it does not provide a universal auth-only script. Supabase User Management docs describe exporting auth.users and auth.identities via SQL Editor CSV.

References:
- https://supabase.com/docs/reference/cli/supabase-db-dump
- https://supabase.com/kb/troubleshooting/migrating-auth-users-between-projects
- https://supabase.com/docs/guides/auth/managing-user-data

The four public-table FKs require the matching Auth UUIDs to exist before application data is restored. The custom auth.users trigger on_auth_user_created must be recreated and verified after public.handle_new_user is restored. Auth exports include highly sensitive user/identity/password-hash data; no Auth rows or secret material were read. Project signing keys are separate and may invalidate existing sessions/tokens after migration; plan for user reauthentication rather than copying private signing keys.

Auth table scope, identity/session/MFA preservation, destination compatibility and the exact export/import method remain open for owner approval. Do not infer that the default CLI dump alone is a complete platform backup.


### Session 58 — owner-review export manifest prepared

The proposed object-level export scope is now written in B2F_G11_EXPORT_MANIFEST_PROPOSAL.md. It separates public/jobs application data, sensitive Auth migration, Storage configuration/objects, extension-owned schemas, cron schedules, Vault secrets, roles/RLS, functions and managed-service configuration. The proposal is NOT APPROVED FOR EXPORT. Do not run any dump, row-value scan, credential change, Actions workflow or upload until the owner approves the exact scope and the zero-cost/export/crypto/restore preconditions pass.


### Senior Session 59 — owner-approved scope and exact managed-service metadata

Owner approval of the export scope is recorded in D-B2F-G11-002 and B2F_G11_EXPORT_MANIFEST_PROPOSAL.md. Production Auth has 27 base tables / 275 columns; the full encrypted snapshot is in scope. Do not reactivate ephemeral sessions, refresh tokens, flow states, challenges, one-time tokens, OAuth authorization/client state or SAML relay state during restore; plan forced reauthentication. Provider/SCIM credentials and signing keys must be reissued/reconfigured.

Production Storage has one public bucket, resources, with a 20 MiB max object size, PDF/PNG/JPEG/WebP allowlist and zero objects. Four bucket-scoped object policies are documented in the inventory/manifest. No Storage object bytes or names were read.

No backup/export has begun. GitHub Actions remains blocked until a hard $0 stop and current usage/headroom are verified. Supabase organization-wide Storage quota remains unknown because the organization details call was denied. No new bucket/project or production role/grant change. Do not retry the previously failed Android Codespaces/PRoot PostgreSQL-server route; continue designing a PG17 client-only export and a separate isolated restore environment.


### Session 59 Supabase organization verification correction

The initial organization lookup used the slug and failed. A retry using the exact organization ID from production project metadata succeeded: apexia organization, plan Free. Project listing returned exactly the production project and apexia-b2f-validation. This confirms the free-tier organization context; it does not reveal organization-wide Storage bytes/quota headroom. Do not create a staging bucket or new project until quota is verified.


### Session 59 official CLI workflow feasibility note

Current Supabase Backup and Restore using CLI documentation describes three separate logical artifacts: roles (role-only), schema, and data (data-only). The documented CLI path requires Docker Desktop. The default supabase db dump filters managed schemas including auth, storage and extension-created schemas; it therefore cannot by itself satisfy the approved full Auth archive or Storage configuration recovery. Supabase separately recommends diffing auth/storage customizations with db diff --schema auth,storage, which captures customizations rather than a complete Auth data export. Auth user/password-hash migration remains a distinct supported procedure.

Official references:
- https://supabase.com/docs/guides/platform/migrating-within-supabase/backup-restore
- https://supabase.com/docs/reference/cli/supabase-db-dump
- https://supabase.com/kb/troubleshooting/migrating-auth-users-between-projects

The documented Docker Desktop requirement makes the standard CLI workflow unsuitable for the user's Android-only PRoot environment. Do not retry the failed PRoot PostgreSQL-server installation or Codespaces. A PG17 client-only direct pg_dump route is a candidate for export (no local database server needed), but it is not yet verified for Supabase-managed Auth objects, custom auth.users trigger capture, and the exact selected schema/data boundaries. Pin the PostgreSQL 17 client, validate all required schemas and ACL behaviour, and prove a dry-run against a non-production fixture before production export. Any direct DB URL/password must be entered locally and never pasted into ChatGPT or logs.

The Supabase CLI v3 breaking change makes the CLI local-by-default and removes/deprecates older remote-target flags; if the CLI is reconsidered, inspect the installed version and its --help first, and use an explicit remote target. Do not rely on v2 command syntax from older runbooks.


### Session 59 — cron and Edge Function metadata inventory

Five active pg_cron jobs were inventoried without selecting command bodies: apexia-feed (*/30 * * * *), apexia-mail-instant (15,45 * * * *), apexia-mail-digest (30 2 * * *), apexia-push-news (5,35 * * * *) and apexia-push-reengage (30 3 * * *), all database postgres / role postgres. Do not read or replay command text until an encrypted, no-logging secret-redaction process is approved.

Current Edge Function deployments are feed-fetcher v8, mail-lifeline v4 and push-lifeline v3, all ACTIVE with verify_jwt=false. Source hashes are recorded in the catalog inventory and export manifest. No deployed source or secret values were read; verify repo source parity separately. No schedule or deployment changes.


## Senior Session 61 — client-only PostgreSQL export and crypto rehearsal (2026-11-30)

A new export candidate is being evaluated: install only the PostgreSQL 17 client utilities in Android Ubuntu PRoot, without installing the PostgreSQL server. PostgreSQL's official client reference states that client applications run independently of where the server resides; `pg_dump` is a client utility. PGDG's official package index exposes an ARM64 PostgreSQL 17.12 client package (~2.03 MB), separate from the server package. Production is PostgreSQL 17.11, so 17.12 is the same major version and a newer minor release. The PGDG FAQ states libpq5 is backward-compatible with older PostgreSQL servers; the previously observed libpq5 19.0 candidate is not by itself proof of incompatibility. **No package was installed.** The exact client-only APT simulation and package-script review remain required; reject any plan that installs the server, systemd, upgrades core libraries or removes packages.

Supabase's current connection guide recommends direct connections for pg_dump/backup/restore. Free-plan direct connections are IPv6-only unless an IPv4 add-on is enabled; the shared pooler session endpoint supports IPv4. Do not buy or enable an IPv4 add-on. Actual phone/PRoot IPv6 reachability is unknown. Test connectivity without credentials before considering a route; do not assume a pooler fallback is supported for the final dump.

A non-secret GnuPG 2.4.7 rehearsal in the model container used a throwaway fixture only: symmetric AES256 encrypt/decrypt round-trip and byte comparison passed; a tampered ciphertext was rejected; SHA-256 values were computed. This is tool-behaviour evidence only, not a project-data backup or proof GPG exists on Android. No real project data or owner key was used. Final passphrase must be generated locally, kept separate from Box, and never placed in chat/command arguments/logs.

Box official docs describe 50 MB direct uploads and chunked upload for larger files; Box Free Personal lists 250 MB max file size. The connected ChatGPT-to-Box attachment route remains limited to 50 MB and requires a user attachment. A manual encrypted-ciphertext upload through the Box Android app is a candidate, subject to checking the actual account's per-file limit. No upload occurred.

No production connection, row read, dump, export, role/grant change, credential action, project-data encryption, Box upload, workflow/Actions run, restore, rollback, validation DB operation, billing/payment/secret change, merge or deployment occurred.

Next safe step: owner runs only `apt-get -s install --no-install-recommends postgresql-client-17` in the existing Ubuntu PRoot. This is a simulation, not an installation. Review the complete output for absence of postgresql-17 server, systemd/service packages, core-library upgrades and removals; then inspect client package scripts before any install decision. Do not connect or dump until all separate gates pass.


## Senior Session 62 — Android/Termux route continuity and safety decision (2026-11-30)

The owner has already completed Termux F-Droid + Ubuntu 24.04.5 ARM64 PRoot setup and more than one day of related work (owner-reported). Do not request reinstallation, recreation or repeated baseline diagnostics.

Historical sequence:
- Session 49: Termux/PRoot environment established; PGDG source/key configured; first PG17 simulations unsafe (core-library upgrades, full systemd).
- Session 50: pinned PG17.12 server+client simulation reached 0 upgrades / 24 new / 0 removals (simulation only); common package script inspected; no installation.
- Session 51: helper/package scripts inspected; `create_main_cluster=off` skips default cluster creation, but `configure_version()` still requests `invoke-rc.d postgresql start 17`; policy-rc.d and rollback questions remained.
- Session 52: policy query was confounded by missing init script/runlevel; explicit senior decision: do not install PG17 in this PRoot environment; stop package-script experiments and find another zero-cost isolated PG17 route.
- Session 54: explicitly says do not repeat PRoot experiments or Codespaces setup.
- Session 61's generic client-only command is withdrawn. Library `Pasted text.txt` output shows 4 upgrades / 71 new / 0 removals and pulls in `postgresql-17` server, systemd, cron, DBus, service packages and core-library upgrades. Do not execute. The Session 50 pinned simulation was server+client, not a safe client-only route, and does not supersede Session 52.

Standing rule: no more owner terminal steps in Termux/Ubuntu for this route. Reconsider only with materially new evidence resolving service-start and rollback safety, full review of Sessions 49–52/54/61/62, a distinct alternative, and explicit owner approval. Continue G-11 through repository-level assessment of the previously designed split hosted restore route, subject to verified zero-cost compute, encryption, independent retention and isolated restore. No Actions run or paid resource until those gates pass.


## Senior Session 63 — zero-cost restore-route feasibility update (2026-11-30)

## Senior Session 63 — G-11 zero-cost restore-route feasibility (2026-11-30)

A non-executing feasibility review was completed. Owner's screenshot shows Actions $0.00/$0.00 and Usage blocked: do not run Actions. Supabase Free allows two active projects and both verified slots are occupied by production and the live validation project; do not pause/reset/repurpose validation. PRoot PostgreSQL route remains discontinued under D-B2F-G11-003. Box is a retention candidate only (10 GiB account capacity verified previously; official Free Personal per-file ceiling 250 MB; no upload). Google Colab Free and Kaggle Notebooks are unvalidated research candidates only, not approved runtimes. Colab free compute is dynamic, non-guaranteed, idle-terminated and limited to at most 12 hours depending on availability; policy prohibits file hosting and containerization to circumvent controls. No project data or credentials were sent to either service.

Smallest blockers: no validated safe isolated PG17 restore runtime; no trusted production export runtime/path; ciphertext size and Box binary upload not rehearsed; secret/PII redaction review incomplete; actual owner-controlled encryption/key custody not rehearsed. No Actions, notebook, Supabase, production, Box, billing, secret, workflow, export, restore, merge or deployment action occurred. Full report: `docs/project-control/session-reports/SESSION-2026-11-30-63-senior-B2F-G11-zero-cost-restore-route-feasibility.md`. G-11 PARTIAL / OPEN / BLOCKED; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.

See route matrix, official source references and restrictions in `docs/project-control/session-reports/SESSION-2026-11-30-63-senior-B2F-G11-zero-cost-restore-route-feasibility.md`. Box remains retention-only; Colab/Kaggle are unvalidated candidates and must not receive project data or credentials. No Actions runner is available under the current $0 Usage blocked control. Do not pause or repurpose the live Supabase validation project.


## Senior Session 64 — private Colab preflight artifact (2026-11-30)

## Senior Session 64 — private Colab preflight artifact (2026-11-30)

Created `tools/backup-restore-preflight/colab_pg17_runtime_preflight.ipynb`. This is a committed, NOT RUN, read-only runtime capability check: OS/architecture/RAM/disk, PostgreSQL binary presence and cached APT package candidate only. It does not install/refresh packages, start services, connect to projects, access secrets, mount Drive, download/export/decrypt data, or invoke Actions.

Official Colab FAQ confirms free compute is non-guaranteed/dynamic, private account VM, idle deletion, max 12h depending on availability, sharing exposes notebook code/output/comments, and Drive mount grants code access to Drive. Managed runtimes prohibit unrelated web services, remote proxies and containerization to circumvent policy. No PostgreSQL server use is assumed approved; any future test must be separately reviewed as synthetic-data-only, interactive, loopback-only with no external service/tunnel, and stopped if policy is unclear. Colab AI must not be used with project data. Kaggle's official notebook docs describe Docker-based notebook containers and saved/versioned outputs; not selected for sensitive restore until privacy/output handling is resolved.

No account/runtime creation or execution, package installation, Supabase access, production export, encryption, Box transfer, Actions run, restore, rollback, billing/secret change, merge or deployment. Full report: `docs/project-control/session-reports/SESSION-2026-11-30-64-senior-B2F-G11-Colab-preflight-artifact.md`. G-11 remains PARTIAL / OPEN / BLOCKED; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.

## 9. Additional candidate — Neon Free (Session 66; not approved for project data)

Official documentation reviewed 2026-11-30:
- Free plan and quota limits: https://neon.com/docs/introduction/free-tier and https://neon.com/docs/introduction/plans
- PostgreSQL 17.12 support: https://neon.com/blog/category/changelog
- Import using pg_dump/pg_restore: https://neon.com/docs/import/migrate-from-postgres
- Security: https://neon.com/security

Published Free limits: 1 GB PostgreSQL storage/project, 100 CU-hours/project/month, up to 2 CU, 10 branches/project and 5 GB monthly public network transfer. Quota exhaustion suspends compute; storage writes beyond the Free cap fail. Never upgrade or add payment. Neon’s November 2026 changelog lists PostgreSQL 17.12.

**Permitted next evaluation:** only after the owner connects the Neon integration, inspect account/plan state read-only and propose a synthetic-fixture-only PG17.12 test. No project creation until exact Free limits and cleanup are reviewed.

**Strict limitations:** Neon is not Supabase. A successful Neon pg_restore can evidence only the supported PostgreSQL/application-schema portion. It cannot prove Supabase Auth service, signing keys, Storage platform, Realtime, Edge Functions, Supabase-managed schemas, Vault, cron/pg_net or full managed-service recovery. Extension availability and object compatibility must be tested individually.

**Data boundary:** no production or validation data may be transferred to Neon on the strength of the existing manifest approval alone. A separate explicit owner decision and data-processing/privacy review are required. No Neon account/project, database, credential, dump or data transfer was created in Session 66.


## Session 67 — synthetic Neon restore rehearsal result (2026-11-30)

Neon Free account inspection returned one Free organization and zero projects. Created dedicated synthetic project `floral-base-53086575`, PG17.12 runtime in `aws-ap-southeast-1`. Project quota guardrails: 1,800 active seconds; 900 compute seconds; 25 MiB transfer; 25 MiB written; 100 MiB logical size. Compute min/max 0.25 CU. Custom 60s suspend timeout rejected by account (HTTP 412); plan default retained. Built a small synthetic schema/table/view/index/constraint fixture with two JSONB rows. Manual snapshot `snap-rapid-morning-bij9uux8` restored to new branch `br-patient-firefly-bix54bo0` without finalizing/replacing source. Verified exact two rows, summary view, indexes and constraints. Both endpoints suspended after verification. This validates Neon native snapshot/restore only; it is not pg_dump/pg_restore and cannot recover Supabase-managed services. Keep project/snapshot clearly synthetic and never send production data without a separate explicit approval/privacy review. See Session 67 report. Remaining export/encryption/checksum/Box/pg_restore/rollback gates remain open.


## Session 68 — Box and export-route findings (2026-11-30)

Box connected account profile: 10,737,418,240 bytes total; 2,431 bytes used. Vault is private, has seven subfolders; only README and Session 68 addendum exist, no backup artifact. Box Individual Free official limit: 10 GB, 250 MB per file, one saved version. No immutable/WORM retention capability verified. Never overwrite; use unique timestamped filenames, separate manifest/checksum/restore report. Direct Box Android/web upload is the preferred binary route for ciphertext; verify Account Settings max file size. Box MCP upload_file is text-only; upload_file_for_chatgpt requires a ChatGPT attachment and is capped at 50 MB, not suitable for production archive transit. Addendum uploaded to Box 06-Recovery-Documentation, file id `2624864627482`.

Supabase Free has no automatic daily backups. Supabase CLI db dump invokes pg_dump in a container and excludes auth, storage and extension-created schemas by default; default dump also omits data and custom roles unless explicit flags are used. Auth schema export/migration is separately documented; hashed credentials and signing-key/token implications must be treated carefully. Storage objects are separate from DB metadata; current inventory saw zero objects in the `resources` bucket but must be rechecked at backup time. No current approved runtime produces a complete archive. Native PG17 client in a private interactive Colab runtime remains a candidate only; production data processing there needs privacy review and separate explicit owner approval. No production export or transfer in this session.


Colab follow-on policy review: free Colab prioritizes interactive compute, with dynamic non-guaranteed resources and a maximum 12-hour notebook run; runtimes are private to the user's account and are deleted after idle periods. The FAQ prohibits file hosting, unrelated web services, remote proxies and containerization to bypass policy. A native PG17 client run interactively without Docker, database server, tunnel, proxy or background worker remains a candidate only. Keep notebooks private; no saved/shared outputs, no Drive mount for project data and no Colab AI. Production data processing there requires separate privacy review and explicit owner approval. Box-side manifest template created (id `2624875269099`); placeholders only.
