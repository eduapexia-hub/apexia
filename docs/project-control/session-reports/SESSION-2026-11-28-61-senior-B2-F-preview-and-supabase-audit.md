# Senior Session 61 — B2-F preview verification and deployed Supabase audit

- **Date/timezone:** 2026-11-28, Asia/Kolkata
- **Role:** Senior Project Controller / sole developer
- **Owner instruction:** Complete and seal B2-F; check Supabase; do not advance into B2-G.
- **Scope applied:** B2-F only. B2-G/H remain NOT STARTED.
- **Repository:** `eduapexia-hub/apexia`
- **Branch:** `senior/m5-b2-identity-reconciliation-2026-11-27`
- **Starting HEAD:** `c6e80bcb715a3bae8fe98590df8b83f928db7ee4`
- **PR #10:** OPEN / DRAFT / UNMERGED; base `jobs/m5-primary-recovery@271595d05963fc1414fd3edf3afd3d057475b30e`.

## Recovery

Read the Library master protocol `ApexJobMasterGPT.md`, B2-F evidence report, current state, acceptance gates, session log, evidence index, blocker register and B2-F workflow. The master protocol requires evidence-based status, a dated session report, synchronized project-control records and no claim of acceptance without objective gates.

## Work completed

1. Re-fetched live PR #10 and active branch. Confirmed the current working branch and kept PR #10 as the sole integration path.
2. Verified the previous B2-F exact-head workflow [46160565375](https://github.com/eduapexia-hub/apexia/actions/runs/46160565375) failed only in the preview smoke step: `/practice.html` returned HTTP 308 because the smoke command did not follow redirects. Build, local smoke and artifact preservation passed.
3. Corrected `.github/workflows/b2f-static-export-validation.yml` to follow HTTP redirects for the preview root, headers, routes and JSON assets. Commit: `fb04230d3986c6f89a65a491eed3de3030f2bca6`.
4. Re-ran exact-head validation. [Run 46163502678](https://github.com/eduapexia-hub/apexia/actions/runs/46163502678) completed SUCCESS on `fb04230d3986c6f89a65a491eed3de3030f2bca6`. Static build, route/bank integrity, bundle budget, local HTTP smoke and Cloudflare preview HTTP smoke passed. All 13 Cloudflare routes/assets returned HTTP 200. Artifact [15269884077](https://github.com/eduapexia-hub/apexia/actions/runs/46163502678/artifacts/15269884077).
5. Verified Cloudflare Pages bot success for commit `fb04230` and the branch preview URL https://senior-m5-b2-identity-reconc.apexiawb.pages.dev. This is a preview, not production.

## Supabase read-only audit

Connected project `apexia Project` (`grpljrehqhauydoxvgwx`) is `ACTIVE_HEALTHY`, PostgreSQL 17.11.0.018, region `ap-northeast-2`. Successfully retrieved table inventory, migration list, catalog SQL, grants, policies and Supabase advisors.

Key results:
- 27 public base tables and a populated separate `jobs` schema with 19 tables.
- Deployed `jobs.job_notices` exists with 7 rows; `jobs.authority` has 268 rows; `jobs.exam` has 35 rows; `jobs.job_sources` has 215 rows.
- Supabase migration inventory returned `[]`, despite the populated `jobs` schema. This leaves deployed schema provenance unreconciled.
- The prior repository-only report said no `job_notices` DDL was found in the inspected SQL; deployed catalog now proves that the table exists. Do not confuse this with proof that it is absent in production.
- Catalog query counted 46 RLS-enabled tables across `public` and `jobs`; 20 had no policies (16 jobs base tables, four public operational tables). No-policy RLS is fail-closed, but client grants and intended access must be reviewed.
- Security advisor: 8 SECURITY DEFINER views at ERROR level; seven SECURITY DEFINER functions executable by anon and authenticated roles (WARN); 20 RLS/no-policy INFO; 2 mutable search_path WARN; 1 extension-in-public WARN; leaked-password protection WARN.
- Performance advisor: 24 unindexed foreign-key findings. Health advisor: no lints.
- Detailed catalog, view/function names and limitations are recorded in `docs/project-control/evidence/B2-F-RUNTIME-DEPLOYMENT/B2F_SUPABASE_DEPLOYED_CATALOG_AUDIT.md`.

## Decisions and boundaries

No database or production changes were made. No DDL, migration, GRANT/REVOKE, RLS/policy, function/view, extension or Auth-setting changes; no live data write; no secrets; no production deploy; no backup/restore/rollback action.

B2-F cannot be sealed as accepted. Static and Cloudflare HTTP gates now PASS, but Supabase security and schema/migration provenance remain unresolved, M5 Stage 1/2 persistence remains in-memory without an approved contract/non-production proof, backup/restore/rollback evidence is absent, and browser-level/authenticated runtime tests are not complete.

## Current disposition

- **B2-F:** IN_PROGRESS / BLOCKED / NOT ACCEPTED.
- **B2-G/H:** NOT STARTED; no work performed.
- **B2 overall:** IN_PROGRESS / NOT ACCEPTED.
- **M5:** NOT ACCEPTED; G-02 FAIL; CF-M5-07 OPEN.
- **B3:** NOT READY / NOT STARTED.
- **M6:** CLOSED.
- **PR #10:** OPEN / DRAFT / UNMERGED; no merge.
- **No junior involvement:** senior remains sole developer/controller per owner direction.

## Next action for the next senior session

1. Obtain an owner-approved remediation scope for the Supabase security advisor findings; first review intended exposure and view/function call paths, then prepare a migration plan and tests. Do not change production without explicit approval.
2. Reconcile the deployed `jobs` schema and empty migration ledger with version-controlled SQL and deployment provenance.
3. Recover/approve the M5 Stage 1/2 persistence contract; design and test only in a non-production environment.
4. Produce backup/restore/rollback evidence and browser/auth runtime tests.
5. Re-fetch PR #10, branch head, Cloudflare status and exact Actions evidence before continuing.

**Session end status:** B2-F is not ready to hand off as complete and is not ready to advance to B2-G. The static/preview HTTP preflight is complete; the remaining gates are explicit blockers, not silently waived.


## Final continuity checkpoint

- **End-of-session control-centre checkpoint before this report metadata amendment:** `537f988cd6f6432fccb8b29f31f77470180ff5f4` (Session 61 report index, work register, acceptance gates, blockers, current state, evidence index, README and session log were all committed and verified on GitHub).
- The exact code candidate remains `fb04230d3986c6f89a65a491eed3de3030f2bca6`; documentation-only commits followed it. No B2-G/H files or work were started.
- The final live branch head must be re-fetched by the next senior before any work; PR #10 remains OPEN / DRAFT / UNMERGED.
