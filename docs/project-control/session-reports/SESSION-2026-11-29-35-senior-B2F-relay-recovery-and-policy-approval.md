# Senior Session 35 — B2F relay recovery and validation-policy approval gate

- **Date/timezone:** 2026-11-29, Asia/Kolkata
- **Role:** Senior developer / project controller
- **Task/milestone:** Resume B2F from Session 34; verify relay records, GitHub candidate, validation Supabase policy state and exact next owner approval.
- **Repository:** `eduapexia-hub/apexia`
- **Canonical development branch:** `jobs/m5-primary-recovery`
- **Verified canonical branch HEAD:** `271595d05963fc1414fd3edf3afd3d057475b30e`
- **Working documentation branch:** `senior/m5-b2f-acceptance-2026-11-29`
- **Verified starting working-branch HEAD:** `fc90f89dfa9e55fbd4ad589413f0047db3a7c2ec`
- **Active PR:** #12, OPEN / DRAFT / UNMERGED; stacked on PR #11. No merge or deployment performed.

## 1. Owner instruction and scope

The owner directed the incoming senior to read `ApexJobMasterGPT.md`, continue B2F using the isolated Supabase validation project `apexia-b2f-validation`, finish B2F before B2G, and preserve session-by-session relay records. The prior senior's pending owner question was whether to split the validation-only `resources_public_read` policy because it calls `is_owner_admin()` for both anon and authenticated roles even though anon EXECUTE on that helper is revoked.

No explicit, specific approval to make this RLS/policy change was present in the current owner instruction. The protocol requires explicit owner approval for RLS/security/permission changes. This session therefore remained read-only and did not apply the correction.

## 2. Protocol and handover records recovered

Read the complete Library master protocol `ApexJobMasterGPT.md` (version 2.0, 136 lines), including:
- evidence-before-claims and source-of-truth rules;
- canonical GitHub project-control centre and append-only session archive;
- senior-only authority for security, persistence, migrations, review and acceptance;
- explicit owner approval requirements for RLS/security changes and production DDL;
- exact-SHA testing and objective milestone gates;
- no B2G/M6 progression before the required B2F/M5 acceptance gates.

Read the project-control README, session archive README, CURRENT_STATE, MASTER_ROADMAP, ACCEPTANCE_GATES, BLOCKERS, DECISIONS, WORK_REGISTER, JUNIOR_TASKS and SESSION_LOG from the live development branch. The session archive index available on the canonical branch still showed Session 23 as newest; PR #11 adds Session 24, and PR #12 carries Sessions 25–34. PR #12 is still draft/unmerged, so its records and implementation are candidate work, not canonical merged project-control state.

Read Session 34 in full from the PR #12 candidate branch and reviewed the B2F backup/restore runbook, production security compatibility plan, Stage 1/Stage 2 migration, and migration recovery README.

## 3. GitHub state

- Repository access: authenticated repository listing reports admin, maintain, push and pull permissions.
- Canonical branch `jobs/m5-primary-recovery`: verified HEAD `271595d05963fc1414fd3edf3afd3d057475b30e`.
- PR #11: open/unmerged documentation-only continuity PR for Session 24.
- PR #12: open, draft, unmerged; base `senior/m5-b2f-supabase-audit-2026-11-29@c7931fd5e334353daaa5e7bb02611507c4ad1b69`; head `senior/m5-b2f-acceptance-2026-11-29@fc90f89dfa9e55fbd4ad589413f0047db3a7c2ec`.
- PR #12 includes the recovered nine validation migration files, persistence adapter/tests, B2F runbook/security plan, control-record updates and Sessions 25–34. It is not merged and does not authorise production changes.
- No PR or branch was merged, closed, rebased or deployed in this session.

## 4. Supabase project identity and read-only validation findings

The connected Supabase project listing confirms:
- Production `apexia Project`: ref `grpljrehqhauydoxvgwx`, ACTIVE_HEALTHY, PostgreSQL 17.11.
- Isolated validation `apexia-b2f-validation`: ref `pvrkpqtajiitmogvorwz`, ACTIVE_HEALTHY, PostgreSQL 17.12.

Direct read-only inspection of `supabase_migrations.schema_migrations` in validation confirms **nine** entries, including `20261129125309_m5_stage1_stage2_persistence`. This matches the nine SQL files represented in the PR #12 recovery archive; the earlier migration-list discrepancy is recorded as resolved by later verification.

Fresh read-only policy inspection on validation `public.resources` found:
- RLS enabled; not FORCE RLS.
- `resources_public_read`: SELECT to `anon, authenticated`, predicate `status = 'published' OR is_owner_admin()`.
- `resources_owner_write`: ALL to `authenticated`, using and checking `is_owner_admin()`.
- `public.is_owner_admin()` is SECURITY DEFINER, has a fixed search path, and is executable by `authenticated` and `service_role`, not `anon`.
- `public.resources` currently contains zero rows.
- Read-only privilege check: anon EXECUTE on `is_owner_admin()` = false; authenticated EXECUTE = true; one mixed public-read policy remains.

The Supabase security advisor currently reports 15 INFO RLS-enabled/no-policy findings and one WARN for authenticated execution of `is_owner_admin()`. The latter is an owner-policy helper dependency and requires documented review, not blind revocation. The 15 no-policy findings require object-by-object deny-by-default disposition.

These observations reproduce the exact Session 34 concern: the anon-targeted policy references a helper anon cannot execute, and the empty resources table means the policy path has not been exercised with published/unpublished rows. The safe proposed validation-only correction remains two SELECT policies: anon published-only; authenticated published-or-owner. Keep `resources_owner_write` authenticated-only.

## 5. Work performed and safety boundary

- Read-only GitHub repository/branch/PR/control-record inspection.
- Read-only Supabase project, migration ledger, policy, table RLS state, function definition/ACL and advisor inspection.
- No SQL DDL or DML; no policy, ACL, role, function, schema or table changes.
- No fixtures or Auth users created; no production or validation writes.
- No backup/restore, deploy, merge, migration application or credential action.
- No local repository checkout or exact-SHA test execution was available in this session.

## 6. Current B2F disposition

**B2F remains NOT SEALED. B2G remains BLOCKED. M5 remains NOT ACCEPTED. M6 remains CLOSED.**

The candidate has a substantial validation-only foundation, but the resources policy interaction is still an open security test defect. Real anon/student/owner JWT + PostgREST tests, exact-SHA repository regression, full persistence HTTP read-back, backup/restore/rollback proof, production consumer compatibility review, independent review and production-specific approval remain outstanding as described in PR #12 and its supporting runbooks.

The production project was not modified.

## 7. Owner approval required — one focused decision

May the senior apply the narrowly scoped **validation-project-only** RLS correction in `apexia-b2f-validation` (`pvrkpqtajiitmogvorwz`) by replacing the mixed `resources_public_read` policy with:
1. `anon` SELECT using only `status = 'published'`;
2. `authenticated` SELECT using `status = 'published' OR is_owner_admin()`;
3. retaining `resources_owner_write` as authenticated-only?

This action will be limited to the isolated validation project. Production `grpljrehqhauydoxvgwx` will remain untouched. After approval, the senior will apply a versioned migration, create only synthetic test fixtures in the isolated project, test anon/student/owner expected allow/deny outcomes, clean fixtures, and record exact results. Declining leaves this security gate open and B2G blocked.

## 8. Next action / fresh-agent handoff

Wait for the owner's explicit answer to the RLS correction above. Do not interpret the general instruction to complete B2F as a substitute for approval of this specific security change. If approved, continue on the existing PR #12 candidate branch with a focused validation-only migration and reproducible tests; do not port any SQL to production. If declined, proceed only with independent non-security B2F work and preserve the blocker.