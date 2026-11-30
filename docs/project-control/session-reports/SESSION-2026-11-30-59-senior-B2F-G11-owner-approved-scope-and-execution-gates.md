# Senior Session 59 — B2F G-11 owner-approved export scope and execution gate review

**Date:** 2026-11-30  
**Timezone:** Asia/Kolkata (UTC+05:30)  
**Role:** Senior / sole developer  
**Repository:** eduapexia-hub/apexia (private)  
**Branch:** senior/m5-b2f-acceptance-2026-11-29  
**Starting branch SHA:** 903cc2a188835bb023dbf7ed3d51d203f325448d  
**Workstream:** M5 → B2 → B2F → G-11 / B2F-BACKUP-001  
**Scope:** Owner approval recording, read-only Auth/Storage metadata verification, GitHub Actions cost/build review and project-control updates. No production export or write.

## 1. Owner approval

On 2026-11-30 the owner explicitly approved the G-11 export manifest in response to the senior's request. This supersedes the prior "owner review required / not approved" status. Approval covers the manifest's defined public/jobs application data, full separate Auth archival snapshot, Storage configuration, extension/cron/Realtime configuration, reviewed roles/RLS/functions/triggers, Edge Function source/configuration recovery, and encrypted independent Box retention.

The approval does not waive the explicit execution restrictions in the manifest: no production credential/grant changes without a separately reviewed least-privilege plan; no exposure of credentials in chat/logs; no Actions run until a hard $0 spending stop and usage headroom are verified; no unencrypted transfer; no restore into the live validation or production project; no PR merge or production deployment.

## 2. Operating instructions and repository recovery

Read the Library copy of ApexJobMasterGPT.md v2.0, including senior role, GitHub control centre, mandatory session archive, owner approval, testing/acceptance and end-of-session requirements. The owner has discontinued the junior structure; this session is operated as senior/sole developer.

Recovered Session 58 report and current candidate-branch records: CURRENT_STATE, BLOCKERS, ACCEPTANCE_GATES, SESSION_LOG, DECISIONS, MASTER_ROADMAP, WORK_REGISTER, B2F backup/restore design, catalog inventory, export manifest, and archive README. Candidate branch exists. PR #12 remains OPEN / DRAFT / UNMERGED; PR #13 remains OPEN / DRAFT / UNMERGED. Do not merge either as part of G-11.

## 3. Production Auth inventory — read-only

Production project metadata: grpljrehqhauydoxvgwx, ACTIVE_HEALTHY, PostgreSQL 17.11.0.018. Validation project metadata: pvrkpqtajiitmogvorwz, ACTIVE_HEALTHY, PostgreSQL 17.12.0.002. No validation database operation occurred.

Inside explicit BEGIN TRANSACTION READ ONLY / COMMIT boundaries:
- information_schema.tables returned 27 Auth base tables.
- information_schema.columns returned 275 Auth column definitions.
- Table names: audit_log_entries, custom_oauth_providers, flow_state, identities, instances, mfa_amr_claims, mfa_challenges, mfa_factors, mfa_recovery_code_sets, mfa_recovery_codes, oauth_authorizations, oauth_client_states, oauth_clients, oauth_consents, one_time_tokens, refresh_tokens, saml_providers, saml_relay_states, schema_migrations, scim_tokens, scim_users, sessions, sso_domains, sso_providers, users, webauthn_challenges, webauthn_credentials.
- Metadata shows highly sensitive fields: users encrypted_password and confirmation/recovery tokens; custom OAuth client_secret; flow-state auth/provider tokens; MFA factor secret and challenge OTP; refresh/session token material; one-time-token hashes; SCIM token hashes; SAML/OAuth provider configuration; WebAuthn credentials and challenge state.
- No Auth row values, user identities, password hashes, tokens, MFA secrets, provider credentials, SCIM token values or WebAuthn private material were queried.

The approved manifest now records a full 27-table Auth snapshot inside the encrypted archive. Restore policy excludes reactivation of ephemeral sessions/refresh tokens/flow states/challenges/one-time tokens/OAuth authorization state/SAML relay state; plan forced reauthentication. Provider/SCIM secrets and project signing keys are reissued/reconfigured, not automatically replayed.

## 4. Production Storage metadata — read-only

Exact read-only count query returned one bucket and zero storage.objects rows. Bucket resources: public=true; 20 MiB maximum object size; MIME allowlist application/pdf, image/png, image/jpeg, image/webp. Four policies:
- resources_storage_read: SELECT for bucket_id=resources.
- resources_storage_write: INSERT constrained by is_owner_admin().
- resources_storage_update: UPDATE constrained by is_owner_admin().
- resources_storage_delete: DELETE constrained by is_owner_admin().

No object bytes, object names, or user files were read. No bucket or policy changes occurred.

## 5. Box retention destination

Box who_am_i confirms active connected account, 10 GiB total and 0 used. APEXIA-B2F-Backups folder exists; its current listing contains exactly the seven previously verified subfolders and no files. No backup artifact uploaded. Earlier folder metadata checks reported zero collaborations and no shared link. Keep the vault private.

## 6. GitHub Actions / zero-cost gate

GitHub Free documentation currently lists $12/month included compute for private-repository standard runners; additional usage beyond included compute may be billed. GitHub documents budgets and stop-usage controls, but no current user-level budget/stop setting or remaining allowance was accessible through the GitHub connector. A previous owner screenshot recovered in Session 53 showed $7.70/$12 included compute used, $0 billable Actions, 0/0.5 GB Actions artifact storage and $8.14 total included usage, but it is historical and did not show the stop-usage setting.

No Actions workflow was run, rerun, or modified in this session. Do not use Actions for backup/restore until current account usage and a guaranteed $0 hard stop are verified. Supabase organization details query returned a permission error; organization-wide Storage headroom remains unverified. Do not create a Supabase staging bucket/project.

## 7. Existing CI finding — separate from G-11

The three latest candidate-branch m5-reader-tests.yml runs observed were failed runs #46302974018, #46302994212 and #46303021099. Detailed job inspection of run #46303021099 showed Python readers, M4 regression, validation anonymous PostgREST and validation authenticated PostgREST jobs succeeded. Candidate build failed at scripts/assert-preserved-lesson-source.mjs because the frozen lesson-source lock detected changed components/PushSetup.tsx. The full static Next build completed before this guard failed. This is a B2F candidate integration blocker requiring a separate source/lock review; it was not modified here. No new workflow run was started.

## 8. Official documentation review

Current Supabase CLI docs state that supabase db dump excludes managed schemas including auth/storage/extension-created schemas by default, and default schema dumps omit data and custom roles unless explicit flags are used. Supabase backup/restore docs and Auth migration KB must be followed for managed-schema customizations and Auth export/import. Supabase's changelog notes the CLI v3 local-by-default behavior; do not blindly apply old CLI v2 command assumptions. The approved plan therefore requires a version-pinned, verified PostgreSQL 17 export path and separately documented managed-service recovery.

GitHub official billing docs distinguish included usage from overage billing and describe stop-usage budgets. Links:
- https://supabase.com/docs/reference/cli/supabase-db-dump
- https://supabase.com/docs/guides/platform/migrating-within-supabase/backup-restore
- https://supabase.com/kb/troubleshooting/migrating-auth-users-between-projects
- https://docs.github.com/en/actions/concepts/billing-and-usage
- https://docs.github.com/en/billing/how-tos/set-up-budgets

## 9. Changes and verification

Updated:
- B2F_G11_EXPORT_MANIFEST_PROPOSAL.md: status changed to OWNER APPROVED SCOPE — EXECUTION GATES OPEN; exact Auth and Storage inventory added.
- B2F_G11_PRODUCTION_CATALOG_INVENTORY_2026-11-30.md: Auth/Storage metadata and approval addendum added.
- Current state, blockers, acceptance gates, decisions, backup/restore design, session log, work register and archive README updated to record owner approval and remaining gates.
- Created this Session 59 report.

No code, migration, workflow, credential, billing, production database, validation database, Storage object, Box backup, restore or deployment change occurred. No test was executed in this session; existing Actions evidence above was read-only inspected.

## 10. Remaining blockers and exact next action

1. Verify current GitHub Actions compute/artifact usage and an enforceable $0 stop. No Actions run before this passes.
2. Define a version-pinned PG17 client-only export route that does not require retrying the user's failed Codespaces/PRoot PostgreSQL-server setup. No local working-tree or shell access is available through current connectors.
3. Establish least-privilege export credential/path without exposing DB password/key in chat. No production role/grant change yet.
4. Define encrypted archive format, recipient/key custody, checksum and no-secret logging; prove encrypt/decrypt locally without production data.
5. Define and rehearse Box binary transfer/chunking and retrieval; no artifact yet.
6. Build isolated PG17 restore environment with $0 verified compute and no live Supabase target. Do not overwrite apexia-b2f-validation.
7. Run actual backup, checksum, restore, object-level verification and rollback rehearsal only after all above gates pass.

**Status:** G-11 PARTIAL / OPEN / BLOCKED; B2F-BACKUP-001 OPEN / CRITICAL; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED. PR #12 and PR #13 remain open/draft/unmerged.


## End-of-session repository verification

- Starting candidate branch SHA (verified from PR #12 before Session 59 writes): 903cc2a188835bb023dbf7ed3d51d203f325448d.
- Ending candidate branch SHA (verified from PR #12 after Session 59 writes): ed4f96c4f0a7594059db1779eb5a500d9865198e.
- PR #12 remains OPEN / DRAFT / UNMERGED, head branch senior/m5-b2f-acceptance-2026-11-29, base senior/m5-b2f-supabase-audit-2026-11-29.
- Session 59 report and archive README index were fetched from the candidate branch after commit and verified present.


## Final SHA reconciliation addendum

The earlier end-of-session note recorded ed4f96c4f0a7594059db1779eb5a500d9865198e, which was the branch head immediately after the first archive-index update. Additional closeout updates to CURRENT_STATE.md and SESSION_LOG.md followed. The final project-control content head before this report-only correction was verified as **8d6dbab269ed266590b1d579952def63a42db14c** via PR #12. This correction is archival only; no application/workflow/database changes.


## Supabase organization metadata correction — 2026-11-30

The initial get_organization request used the organization slug rather than its ID and returned a permission error. Repeating with the exact organization ID returned by get_project succeeded: organization apexia, ID wuybwxrpvosubgrekkdt, plan=free. list_projects returned exactly the production project and apexia-b2f-validation. This corrects the earlier permission-error statement. Organization-wide Storage usage/quota headroom is still not included in the returned metadata, so it remains unverified. No project, bucket, setting or billing change occurred.


## Final closeout SHA correction — after Supabase organization verification

Subsequent read-only organization verification and control-record corrections completed after the previous SHA note. The final substantive project-control content head was verified from the candidate branch commit history as **2e3f432755c21a05b09b6fc59fcaa2887bb18505**. This report-only addendum is archival bookkeeping; it makes no application, workflow, database, credential, billing, Storage or deployment change.


## Cron and Edge Function metadata follow-on — 2026-11-30

A read-only cron.job query selected jobid, jobname, schedule, database, username, active, nodename and nodeport only; command bodies were not selected. Five active schedules were returned: apexia-feed (*/30 * * * *), apexia-mail-instant (15,45 * * * *), apexia-mail-digest (30 2 * * *), apexia-push-news (5,35 * * * *) and apexia-push-reengage (30 3 * * *), all database postgres / role postgres.

Supabase Edge Function metadata lists feed-fetcher v8 ACTIVE, mail-lifeline v4 ACTIVE and push-lifeline v3 ACTIVE; all three report verify_jwt=false. Deployment source hashes are documented in the export manifest and catalog inventory. No function source, command body, secret value or user data was read. No cron schedule/function deployment was changed.


## Final content-head reconciliation after cron/function inventory

The subsequent read-only cron and Edge Function metadata inventory and its control-record updates completed after the prior closeout note. The final substantive project-control content head is **a2d9ca2ab47fca1b0b0b37753055ee0418047dbe**, verified from the candidate branch commit history. This final report-only reconciliation is archival bookkeeping; no production or application change.
