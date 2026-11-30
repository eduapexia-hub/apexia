# Senior Session 54 — B2F G-11 mobile execution constraint and split staging plan

**Date:** 2026-11-30  
**Timezone:** Asia/Kolkata (UTC+05:30)  
**Role:** Senior / sole developer  
**Repository:** `eduapexia-hub/apexia`  
**Working branch:** `senior/m5-b2f-acceptance-2026-11-29`  
**Verified starting commit:** `8914aebfe2315a64b411d9d1118bc3379769411b`  
**Workstream:** M5 → B2 → B2F → G-11 / B2F-BACKUP-001  
**Scope:** Recovery, feasibility and safe next-step planning. No application code, workflow, database, storage, secret, billing or deployment changes.

## Owner instruction and new environment evidence

The owner authorised proceeding with a split approach using Supabase staging plus GitHub-hosted PostgreSQL restore verification. The owner also reported that GitHub Support confirmed a recurring Android/mobile Codespaces setup issue: the browser remains on a blank “Setting up your Codespace” screen without logs. This is owner-reported support guidance, not independently verified by this session.

**Execution decision:** treat GitHub Codespaces as unavailable from the owner's Android device. Do not ask the owner to retry Codespaces, JupyterLab preview or the earlier browser variants. Do not repeat the Android PRoot PostgreSQL package experiments rejected in Session 52.

## Live repository recovery

- Repository: private `eduapexia-hub/apexia`; linked GitHub permissions include repository push/admin.
- Candidate branch: `senior/m5-b2f-acceptance-2026-11-29`.
- Starting commit independently fetched: `8914aebfe2315a64b411d9d1118bc3379769411b`.
- Read the master operating prompt from Library, current-state and blocker records, acceptance gates, session log, archive README, and Sessions 52–53 reports.
- Existing `.github/workflows/m5-reader-tests.yml` was inspected. It runs on selected push and pull-request path filters, has several jobs, and retains small logs as 14-day artifacts. It is not a backup/restore workflow.
- The branch search returned the candidate branch. This session did not independently retrieve PR #12 metadata; preserve the prior recorded requirement that PR #12 remain OPEN / DRAFT / UNMERGED and do not merge.

## Agreed technical direction — design only

1. **Supabase Storage:** candidate location for client-side encrypted, temporary staging only, in the already existing `apexia-b2f-validation` project. This project is a live B2F validation environment; do not restore over or reset its database. A private bucket is not created in this session.
2. **GitHub-hosted restore engine:** candidate for a disposable Ubuntu 24.04 runner with PostgreSQL 17 service container. Restore only into the ephemeral service, perform integrity/catalog/schema/data verification and smoke checks, and destroy the runner at job completion. Do not use Codespaces.
3. **Independent retained copy:** Supabase Storage in the same organization/account is not an independent disaster-recovery copy. G-11 still needs an encrypted copy in a separate free storage account/provider or another independently controlled destination.
4. **Encryption/key custody:** encrypt before upload; never place plaintext dumps in Supabase Storage, GitHub artifacts, logs, repository files or chat. Keep encryption key material out of the repository and out of logs. Verify decryptability and checksum without exposing the key.
5. **Cost boundary:** no Actions workflow is to be run until the actual zero-dollar stop-usage/budget control and remaining included compute/storage headroom are verified. GitHub artifacts are not durable backup storage.
6. **Production boundary:** no production query, export or write was performed. The owner's general approval of the split route does not replace the final reviewed production export manifest specifying exact schemas/data scope, exclusions, managed Auth/Storage limitations, impact, encryption and rollback/recovery plan.

## Current verified constraints and unknowns

- Supabase organization `apexia` is Free. Validation project `apexia-b2f-validation` is ACTIVE_HEALTHY on PostgreSQL 17.12.0.002; prior read-only inspection found ~15 MB DB and no Storage buckets/objects in that project.
- Supabase Free Storage allowance is organization-wide; the validation project's empty Storage does not establish remaining organization capacity because production project Storage usage was not inspected.
- Current Supabase Free documentation previously reviewed: 1 GB Storage per organization, 50 MB maximum object size, 500 MB database per project, 5 GB egress, and no automatic daily DB backup. Encrypted archive size is unknown; do not assume it fits. Larger archives would need a reviewed split/chunk strategy.
- GitHub billing screenshot recovered in Session 53 showed $7.70 of $12 included Actions compute used, $0 billable Actions usage, 0/0.5 GB Actions storage, and no payment due at screenshot time. The screenshot did not show whether a hard stop at the budget limit is enabled; current remaining allowance after reset and stop-usage configuration remain unverified.
- Available Supabase connector actions in this session do not expose Storage bucket/object management or a native production database dump/download path. No bucket or object was created/uploaded. No production database was queried or exported.
- The current GitHub connector provides repository file/commit operations but no verified view of the account's Actions budget-stop configuration. No Actions workflow was run or modified.

## Actions actually performed

- Read the Library master prompt and candidate-branch control/archive records.
- Recovered candidate branch start commit and inspected the existing workflow.
- Reconfirmed the Free Supabase organization plan using the connected Supabase organization metadata.
- Recorded the owner's Android Codespaces limitation as an execution constraint.
- Selected a split staging/restore architecture as the design direction, subject to the gates above.

## Explicit non-actions

- No Codespace launch/retry.
- No PostgreSQL installation in Android PRoot.
- No GitHub Actions run, dispatch, rerun or workflow modification.
- No Supabase bucket creation, object upload, storage policy change or database operation.
- No production query/export/write.
- No secret, billing, payment, plan, add-on or account-setting change.
- No encryption/decryption, checksum, restore or rollback has yet occurred.
- No app source, migration, deployment or PR merge.

## Gate disposition

- **G-11:** PARTIAL / OPEN / BLOCKED.
- **B2F-BACKUP-001:** OPEN / CRITICAL.
- **B2F:** NOT SEALED.
- **B2G:** BLOCKED.
- **M5:** NOT ACCEPTED.
- **PR #12:** retain OPEN / DRAFT / UNMERGED; no merge in this session.

## Next actions and prerequisites

1. Obtain the organization's actual remaining Supabase Storage usage/quota and confirm the maximum individual object size still applies to the intended encrypted chunks.
2. Verify GitHub Actions included compute remaining, artifact/storage headroom and a zero-dollar hard stop before any workflow can be run. Do not rely on the older screenshot for the stop setting.
3. Prepare a reviewed, disabled-by-default workflow design with explicit manual enablement, strict path/input checks, least-privilege permissions, no PR execution, no plaintext artifacts/logs and ephemeral PostgreSQL 17 only. Do not run it before cost clearance.
4. Inspect the production schema metadata only as needed to draft the exact export manifest; then present the precise export scope/exclusions and obtain final explicit approval before any production dump.
5. Determine an independent free encrypted retention destination. Supabase staging alone does not satisfy off-site retention.
6. Only after all prerequisites: export, encrypt, checksum, stage, restore into the ephemeral PG17 service, verify, preserve a sanitized evidence manifest, confirm independent retained copy, and conduct rollback/recovery verification.

## Handover

Do not send the owner back to Codespaces or PRoot package installation. The owner's Android device is for lightweight approvals/status only; the cloud-hosted runner is the intended execution environment once cost safeguards are proven. Continue to preserve production read-only status and the strict zero-cost constraint. No gate is passed by this planning session.
