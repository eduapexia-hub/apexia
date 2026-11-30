# Senior Session 55 — free-tier billing clarification and hosted-runner execution boundary

**Date:** 2026-11-30  
**Timezone:** Asia/Kolkata (UTC+05:30)  
**Role:** Senior / sole developer  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/m5-b2f-acceptance-2026-11-29`  
**Workstream:** M5 → B2 → B2F → G-11 / B2F-BACKUP-001

## Owner clarification

The owner reiterates that GitHub and Supabase are personal/free-tier accounts, with no payment method or banking details attached, and accepts that usage may be stopped/throttled if a free limit is reached. Treat this as owner-provided account information; no payment method or billing-profile settings were changed or independently inspected in this session.

The existing GitHub billing screenshot was already recovered from Library in Session 53; no re-upload is needed. It showed GitHub Free, $7.70 of $12 included Actions compute used at screenshot time, $0 billable Actions, 0/0.5 GB Actions storage, and no payment due. It did not show the stop-usage budget setting and may not reflect current usage after the reset. Do not claim that setting or current headroom is verified.

Supabase nuance: a personal Supabase account still owns projects through a Supabase organization container. The connected metadata previously showed the `apexia` organization on Free tier. This is consistent with the owner's statement that the account is personal/free and is not evidence of a paid organization.

## Existing runner/workflow boundary inspected

The candidate branch's existing `.github/workflows/m5-reader-tests.yml` was fetched and reviewed. It runs three substantial jobs (Python M5 tests, M4/related Node regressions, and a full candidate build), plus two validation PostgREST jobs. Its push trigger includes the candidate branch and path filters including the workflow itself, M5 docs and Supabase migrations. Its pull-request trigger targets `main`.

Do not modify that workflow merely to probe PostgreSQL 17: changing it can start the full existing regression/build suite and consume Actions allowance. No workflow was modified or run in this session.

A new `workflow_dispatch`-only workflow on the candidate branch would not be immediately dispatchable until that workflow exists on the repository's default branch. Merging PR #12 to make it dispatchable is prohibited by the recorded owner/project-control rule (PR #12 remains OPEN / DRAFT / UNMERGED). A branch-push trigger could be designed with a strict explicit commit-marker guard and a default-false job condition, but the restore workflow must not be enabled or run until storage, encryption, secrets, export scope and cost controls are fully reviewed.

## Safe development decision

Proceed with design and control-record development only until the actual resource and security prerequisites are resolved. Do not infer that "no card" means every third-party service is guaranteed to keep running; the practical expectation is free-quota rejection/suspension, but we will not intentionally exceed included quotas.

The following are still mandatory before any data-bearing backup/restore:
- confirm organization-wide Supabase Storage usage (project-level empty Storage does not establish org headroom);
- determine the encrypted dump size and ensure every uploaded object is within the Free 50 MB object cap and total org quota;
- establish a client-side encryption method and key custody that keeps plaintext and keys out of repo, logs, artifacts and chat;
- define exact production export schema/data scope and managed Auth/Storage exclusions, then obtain explicit approval of that precise manifest;
- establish a separately controlled free encrypted retention destination, because Supabase Storage in the same account is only temporary staging;
- implement a narrowly triggered disposable PG17 restore job without touching the existing test workflow, and prove it will not run on ordinary pushes/PRs;
- keep PR #12 open/draft/unmerged.

## Actions and non-actions

- Recovered prior billing screenshot from Library context; did not ask owner to re-upload.
- Re-reviewed the existing M5 workflow and identified the dispatch/default-branch and path-trigger implications.
- No repository workflow or application code changed in this session.
- No Actions run/dispatch, Supabase Storage bucket/object operation, production query/export/write, secret change, billing change, encryption, restore or rollback occurred.

## Gate status

G-11 PARTIAL / OPEN / BLOCKED. B2F-BACKUP-001 OPEN / CRITICAL. B2F NOT SEALED. B2G BLOCKED. M5 NOT ACCEPTED. Production untouched. PR #12 remains OPEN / DRAFT / UNMERGED.

## Handover

Do not ask the owner to repeat the GitHub billing screenshot upload or retry Codespaces. Owner has stated both services are personal/free with no payment method. Continue with free-tier-only design, but retain evidence-based quota and execution gates. Never trigger the existing full regression/build workflow as a side effect of a PG17 probe.
