# Senior Session 32 — B2F independent persistence/runtime review

- **Date/timezone:** 2026-11-29, Asia/Kolkata
- **Role:** Senior developer / project controller
- **Task/milestone:** Continue owner-directed B2F security and runtime acceptance; independently review Session 31 persistence work.
- **Repository:** `eduapexia-hub/apexia`
- **Branch:** `senior/m5-b2f-acceptance-2026-11-29`
- **Verified starting HEAD:** `9bedaa36ea9434fb7cf7fd20d4512c4d7881cc48`
- **Ending substantive-work checkpoint:** `39c0561c3f8b4fba8aae4d250777523661689d5e` (subsequent commits only archive/index the session and correct continuity records).
- **PR:** #12, open/draft, 40 commits / 24 changed files at bootstrap; base `senior/m5-b2f-supabase-audit-2026-11-29`, head `senior/m5-b2f-acceptance-2026-11-29`.
- **Canonical development branch:** `jobs/m5-primary-recovery` at `271595d05963fc1414fd3edf3afd3d057475b30e`; PR #11 remains open/draft and is the parent continuity PR.
- **Validation Supabase:** `apexia-b2f-validation` / `pvrkpqtajiitmogvorwz`, ACTIVE_HEALTHY.
- **Production Supabase:** `apexia Project` / `grpljrehqhauydoxvgwx`, ACTIVE_HEALTHY.

## 1. Instructions and continuity records recovered

Read the master developer protocol from Library, archive README and Sessions 31, 30, 29 and 25, plus current state, roadmap, work register, blockers, acceptance gates, session log, persistence proposal, migration recovery README, backup/restore runbook, adapter, tests and SQL migration.

The protocol requires GitHub as durable source of truth, append-only session reports, read-only production by default, owner approval for database/security changes, no secrets in chat/repository, exact-SHA test evidence, and no M5/M6 acceptance by activity alone.

**Scope-control discrepancy:** canonical project-control records define B2 as authority/host/route reconciliation (R2), B3 as recruitment-role classification (R3), and B8/R8 as Stage 1/Stage 2 persistence. They do not define B2F/B2G as formal work-register milestones. Recent owner instructions and B2F reports consistently use B2F for the Supabase security/runtime/persistence acceptance track and B2G as its next substage. This session follows that owner-directed working label without renaming or closing canonical B2/B3/R8 work packages.

## 2. GitHub state verified

- Repository is private `eduapexia-hub/apexia`; connector permissions include push.
- Repository default branch is `main`; this is not the canonical development branch.
- `jobs/m5-primary-recovery` currently points to `271595d05963fc1414fd3edf3afd3d057475b30e`.
- PR #11 is open/draft from `senior/m5-b2f-supabase-audit-2026-11-29` into `jobs/m5-primary-recovery`, head `c7931fd5e334353daaa5e7bb02611507c4ad1b69`.
- PR #12 is open/draft from `senior/m5-b2f-acceptance-2026-11-29` into that parent branch, head `9bedaa36ea9434fb7cf7fd20d4512c4d7881cc48`. It is stacked and unmerged; do not describe its changes as integrated into the canonical development branch.
- No workflow run was returned for the PR head or persistence test commit. The existing `m5-reader-tests.yml` workflow triggers on pushes to `jobs/m5-primary-recovery` or pull requests targeting `main`; it does not cover this senior branch.

## 3. Validation database — fresh read-only verification

Project `pvrkpqtajiitmogvorwz` is ACTIVE_HEALTHY. Migration ledger now contains **nine** entries: the eight recovered B2F migrations plus `20261129125309 / m5_stage1_stage2_persistence`.

The two persistence tables exist in `public`:
- `m5_stage1_cards`
- `m5_stage2_enrichments`

Fresh privilege checks confirmed for both:
- RLS enabled; no policies.
- anon and authenticated have no SELECT or INSERT.
- service_role has SELECT and INSERT.
- service_role has no UPDATE or DELETE.
- both tables currently contain zero rows after the prior synthetic fixture cleanup.

The validation security advisor reports 15 INFO `rls_enabled_no_policy` findings (the 13 existing deny-by-default objects plus the two new tables) and one authenticated SECURITY DEFINER warning for `public.is_owner_admin()`. This helper was previously reviewed as an owner-policy dependency; do not revoke authenticated execution blindly.

No SQL migration or data change was performed in this session.

## 4. Production security — fresh read-only verification

Project `grpljrehqhauydoxvgwx` is ACTIVE_HEALTHY. Fresh catalog query reconfirmed all eight `jobs.*_public` views grant SELECT to anon and authenticated and have no `security_invoker=true` reloption:
`authority_public`, `exam_public`, `notice_public`, `post_public`, `register_public`, `source_public`, `vacancy_public`, `watch_public`.

The `authority_public` definition selects internal `contact` and `notes` columns. This remains a confirmed public exposure previously tested under anon role across 268 rows; this session did not retrieve any contact or notes values.

The latest production advisor remains material: 20 RLS-enabled/no-policy INFO findings, eight SECURITY DEFINER view ERROR findings, two mutable search_path warnings, seven anon and seven authenticated SECURITY DEFINER function-execution warnings, pg_net in public, and leaked-password protection disabled. No production changes were made. Do not apply the validation migration archive to production.

## 5. Persistence implementation review and test evidence

Reviewed `app/jobs/_watch/persistence.py`, `app/jobs/_tests/m5/test_persistence.py`, `app/jobs/_watch/contract.py` and the exact validation migration.

The adapter's intended flow is server-only service-role REST: validate Stage 1 checksum, recompute deterministic Stage 2, reject incomplete batches before writes, insert Stage 1 before Stage 2, use conflict-ignore plus exact read-back, and reject conflicting immutable payloads. It does not schedule or publish notices.

I executed a **local source-reproduction harness** in the available Python runtime for the nine new persistence test cases. Result: **9/9 passed** (success, replay idempotency, stored-payload conflict, altered Stage 1, altered Stage 2, partial batch rejection, separate enrichment versions, complete-empty listing, HTTPS/service-key requirements). The executable logic was reproduced from the GitHub-reviewed source; this was not a checkout of the repository, and it does not replace a repository-native test run on the exact GitHub SHA. The repository's full M5 suite and compileall were not run.

No real REST/PostgREST integration test was run. SQL role simulation and SQL-level read-back are not HTTP/JWT evidence. No service-role secret was requested or exposed.

## 6. Corrections required in continuity records

The migration recovery README still described an eight-migration ledger, 13 no-policy objects and no Stage 1/Stage 2 read-back. Those statements were stale after Session 31. This session updates it to nine migrations, 15 validation no-policy findings, the applied persistence migration and SQL-level acceptance results, while keeping REST/JWT and backup gates open.

Canonical R8/B8 persistence status is advanced from BLOCKED to IN_PROGRESS/PARTIAL because the owner-approved contract and validation-only schema now exist. G-09 is updated to PARTIAL; G-10 remains NOT RUN ON FINAL CANDIDATE. B2 identity reconciliation, source coverage, classifier, exam/syllabus and M5 owner acceptance gates remain unchanged and open.

## 7. No changes / safety boundary

- No production or validation DDL/DML, grants, RLS, Auth, Storage, settings, keys, billing or deployment changes.
- No production view/function remediation applied.
- No synthetic Auth users or student/owner JWTs created.
- No backup generated and no restore rehearsal performed.
- No Codespaces or paid resources used.
- No junior task assigned; senior-only review retained.

## 8. Remaining B2F blockers and next actions

1. Run the exact repository persistence tests and full M5 offline suite on a verified repository runtime and exact candidate SHA; record compileall and test output.
2. Perform real PostgREST REST integration against validation using a trusted server-side secret store, without exposing the service-role key; cover replay, conflict, read-back and partial-failure recovery.
3. Establish safe synthetic owner/student Auth identities and test real JWT/RLS behaviour; the SQL role simulation is not a substitute.
4. Complete the no-cost logical backup, encryption/checksum, off-site retention and isolated PostgreSQL 17 restore drill using the runbook. This requires a trusted computer operator; the connected tools cannot create and verify the required downloadable backup artifact.
5. Complete consumer-compatibility review and prepare production-specific view/RPC/search_path remediation. Production changes remain blocked until backup/restore evidence, reviewed migration/rollback plan and explicit owner approval.
6. Obtain independent review of the persistence code, validation migration, security boundaries and all B2F gates before any seal recommendation.

**Disposition:** B2F NOT SEALED. B2G remains BLOCKED. R8/B8 is IN_PROGRESS, not accepted. M5 remains NOT ACCEPTED; M6 remains CLOSED. No production or validation database change in this session.

## 9. Handover

Start from this report and Session 31. The validation migration is applied and the two tables are empty. The Python adapter and nine offline test cases exist on the PR #12 head but have not been run from a repository checkout or against PostgREST. Production remains exposed through the eight public SECURITY DEFINER views and seven flagged functions. Backup/restore, real JWT, production compatibility/remediation, full final-SHA regression and independent acceptance remain open. Preserve the PR stack and do not merge, deploy, or change production without the required gates and approvals.
