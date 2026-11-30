# Senior Session 56 — G-11 backup/restore runbook design

**Date:** 2026-11-30  
**Timezone:** Asia/Kolkata (UTC+05:30)  
**Role:** Senior / sole developer  
**Repository:** `eduapexia-hub/apexia`  
**Branch targeted:** `senior/m5-b2f-acceptance-2026-11-29`  
**Verified design commit:** `8be6a72117c5654b4fac324377a7e6129b0ff546`  
**Workstream:** M5 → B2 → B2F → G-11 / B2F-BACKUP-001  
**Scope:** Documentation-only backup/restore design; no production or validation data operations.

## Owner instruction and constraints

The owner asked the senior to continue carefully from Session 55. Constraints remain: zero-cost only; no production changes; no unexpected paid usage; no Android Codespaces retry or PRoot PostgreSQL installation; PR #12 must remain OPEN / DRAFT / UNMERGED. The owner's account/payment-method statements remain owner-reported and were not independently inspected or changed in this session.

## Context recovered

- Read Library operating prompt `ApexJobMasterGPT.md` (v2.0), including mandatory session archive, evidence, owner approval and no-unverified-claims rules.
- Read candidate-branch `CURRENT_STATE.md`, `BLOCKERS.md`, `ACCEPTANCE_GATES.md`, `SESSION_LOG.md`, `MASTER_ROADMAP.md`, `DECISIONS.md`, session archive README, and Sessions 53–55 reports.
- Reconfirmed candidate branch name via GitHub branch search.
- Recovered Session 55 report and latest archive index.
- Confirmed Session 55 report records no production query/export, no workflow change/run, no Storage bucket/object operation, no billing/secret change, and G-11 still blocked.
- A GitHub recent-commit search surfaced newer project-control-only commits in repository history, including a revert of an unintended project-control copy; those changes were not modified in this session. The branch-targeted file creation below was performed only on the named candidate branch.

## Findings and design decisions

1. The export scope is not yet safe to define as simply `public`. Application-owned objects must be distinguished from Supabase-managed and extension-managed schemas/objects, with dependencies recorded.
2. A PostgreSQL logical dump alone is not a full Supabase project backup. Auth/provider state, Storage object bytes, Edge Functions, secrets, project configuration, Realtime/publications, scheduled jobs and external integrations require separate recovery decisions.
3. The live `apexia-b2f-validation` project must not be overwritten/reset as the restore target.
4. Supabase Storage in the same organization/account may only be temporary encrypted staging; it is not independent disaster-recovery retention.
5. The hosted PostgreSQL 17 runner remains a technical candidate only. No Actions workflow is to be modified or run until current included compute/storage, effective stop-usage setting, independent storage capacity, encryption/key custody, export scope and workflow isolation are verified.
6. No production catalog query should be run until the exact read-only query set and expected output are presented to the owner and approved. General approval of the split route is not a substitute for approval of a concrete production query/export manifest.

## Work performed

Created:
- `docs/project-control/B2F_BACKUP_RESTORE_DESIGN.md`

The document defines:
- safety controls and prohibited operations;
- an unresolved export-scope manifest template;
- staged read-only inventory, backup/encryption, quota preflight, isolated PG17 restore, verification and rollback procedures;
- explicit exclusions/limitations for Supabase-managed services;
- the evidence bundle required for G-11 PASS;
- current gate disposition and next safe action.

GitHub create-file operation returned commit:
- `8be6a72117c5654b4fac324377a7e6129b0ff546`
- `https://github.com/eduapexia-hub/apexia/commit/8be6a72117c5654b4fac324377a7e6129b0ff546`

The commit was fetched back successfully and its diff confirmed the new 170-line design file. The connector did not expose the parent SHA/branch HEAD, so the exact starting SHA and ancestry cannot be independently stated in this report. The commit was explicitly targeted to the candidate branch.

## Tests and non-actions

- Validation performed: GitHub fetch of the created commit and inspection of its diff; no code or workflow tests apply to this documentation-only change.
- No production or validation Supabase SQL/catalog query, dump, export, write, migration, restore or rollback.
- No Storage bucket/object creation, upload or deletion.
- No Actions run/dispatch; no workflow added or modified.
- No secret, billing, payment, project setting, deployment or PR merge action.
- No plaintext backup, encryption key or credential generated or stored.

## Gate status

- G-11: PARTIAL / OPEN / BLOCKED.
- B2F-BACKUP-001: OPEN / CRITICAL.
- B2F: NOT SEALED.
- B2G: BLOCKED.
- M5: NOT ACCEPTED.
- Production untouched.
- PR #12 must remain OPEN / DRAFT / UNMERGED.

## Next action

Prepare the exact Stage A read-only catalog query set and manifest template for owner review. Before execution, disclose every query, purpose, catalog fields read, expected output and sensitivity, then obtain explicit approval. No dump or hosted workflow is authorised by this design document.

## Handover

A fresh senior should read this report and `B2F_BACKUP_RESTORE_DESIGN.md` before any G-11 execution. Continue with documentation/review until the owner approves the exact Stage A production query set. Do not assume that the current branch HEAD, PR metadata, Actions headroom or budget stop setting has been independently reverified here.


## Repository-record verification addendum

After the initial report commit, the archive index and canonical project-control records were updated on the same candidate branch:
- Archive README index: `cb8f96cbdf66b0e6c06a9f847e6e532c926e0f6e`.
- CURRENT_STATE: `f995416fb949ee4bb4cddd11b20a21fb7ed4395a`.
- BLOCKERS: `02db4e2ad51aed97136b98ca1e6bc763aa6d750b`.
- ACCEPTANCE_GATES: `a09c720a9cccbd23a1001e9f64092c408a224709`.
- SESSION_LOG: `47e538110baa97fc49dc127fd48187b62ccbcf89`, followed by commit-reference correction `4456fcb946e752a1dd37847da7b03180f5342ff6`.

Read-back verification fetched the design document, this report, archive README and all four control records from the named candidate branch. The connector did not provide the branch parent/start SHA; no unsupported starting-HEAD claim is made.


## Stage A query proposal addendum

Prepared `docs/project-control/B2F_G11_STAGE_A_READ_ONLY_QUERY_PROPOSAL.md` (commit `87b04f184c77e578ec51117242a8fa0d34b545ea`). It contains nine exact metadata-only SELECT statements and explicitly excludes application row reads, secrets/credential fields, data export and writes. The query proposal is committed for owner review only; no production query has been executed. The proposal requires separate approval for Q1–Q9 exactly as written and does not authorise a dump/export or subsequent action.

Follow-on control-record commits: CURRENT_STATE `444c2b9f54bd246d5028ee336947a9817fcac3c8`; BLOCKERS `d8da516ec794d6d8afa04c868de547b4f5db5724`; ACCEPTANCE_GATES `69a0132f471be0b7c0b79cbfc2608b5d296618f9`; SESSION_LOG `36d860d7937c8fc27a09bb4824c0602a04baa88e`; archive README refinement recorded by the commit returned after this addendum was authored.
