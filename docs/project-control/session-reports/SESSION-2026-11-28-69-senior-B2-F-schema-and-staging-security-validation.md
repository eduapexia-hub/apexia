# Senior Session 69 — B2-F schema reconstruction and isolated security validation

**Date:** 2026-11-28 (Asia/Kolkata)  
**Role:** Senior developer / sole developer-controller  
**Scope:** M5 / B2-F only. No B2-G/H work started.

## 1. Handoff and starting state

- Read the project master protocol, latest Session 68 handoff, project-control records and the M5 Stage2 schema reconciliation record.
- User instruction: complete B2-F comprehensively, including required Supabase work, then report readiness for B2-G.
- Previous handoff's remaining checklist: production schema-only reconstruction; repository migration/schema reconciliation; isolated schema deployment/validation; object-level security remediation tests; anon/student/admin/service-role runtime tests; Stage1/Stage2 persistence read-back; backup/restore/rollback proof; final evidence and formal B2-F acceptance.
- Session start branch HEAD: `5f4576f4625d5a54cf91f237bd01cb02282c3cf9`.
- Active branch: `senior/m5-b2-identity-reconciliation-2026-11-27`; PR #10 OPEN / DRAFT / UNMERGED against `jobs/m5-primary-recovery`.
- Implementation/evidence HEAD before control/archive synchronization: `629c4c2a888f09b8b3247c15c803650116339ce3`.
- Last application-code/static-preview-tested SHA remains `fb04230d3986c6f89a65a491eed3de3030f2bca6`, run 46163502678. Compare to the Session 69 implementation HEAD showed documentation/evidence-only changes; no application or workflow files changed. Existing preview run is not browser/auth/persistence proof.
- User had retired junior-agent work; senior operated as sole developer/controller. No junior branch/task was used.

## 2. Safety boundary

- Production Supabase `apexia Project` (`grpljrehqhauydoxvgwx`) was queried read-only only. No production DDL, DML, ACL, RLS, view/function, Auth, extension, migration-ledger, backup, restore or deployment action was performed.
- All database writes were confined to the already provisioned Free validation project `apexia-b2f-validation` (`pvrkpqtajiitmogvorwz`) from Session 68.
- No new project, Supabase branch, paid add-on, compute upgrade or plan change was created. No production rows, auth users, secrets or storage objects were copied.
- Synthetic test fixtures were inserted only in validation and were deleted after tests; cleanup query confirmed zero remaining B2F test users, profiles, exams, questions, job notices, job sources, authorities, mail rows or push subscriptions.

## 3. Completed work

### 3.1 Production schema-only reconstruction

Extracted a schema-only DDL snapshot from production catalogs:

| Object | Count |
|---|---:|
| Base tables | 46 (27 public, 19 jobs) |
| User columns | 466 |
| Constraints | 161 |
| Indexes | 87 |
| Views | 8 |
| Functions | 9 |
| Non-internal triggers | 4 |
| RLS policies | 45 |
| Sequences | 7 |

Deployed the baseline into the empty Free validation project. Before applying security remediation, independent production/validation fingerprints matched exactly for table/column definitions, constraints, indexes, views, functions, triggers and policies. Baseline ACL fingerprints were reconciled and matched for table, routine, sequence, schema and default grants.

Artifacts:
- `docs/project-control/evidence/B2-F-RUNTIME-DEPLOYMENT/B2F_SCHEMA_ONLY_RECONSTRUCTION_2026-11-28.sql`
- `B2F_SCHEMA_RECONSTRUCTION_ACL_RECONCILIATION_2026-11-28.sql`
- `B2F_SCHEMA_RECONSTRUCTION_ACL_RECONCILIATION_2_2026-11-28.sql`

This is a current-state snapshot, not historical migration provenance. Production migration inventory remains empty. No historical migration records were fabricated. Production `pg_cron` and `pg_net` extensions were not copied; no dependency on their namespaces was found in extracted application functions, and scheduled jobs were not reconstructed.

### 3.2 Isolated security remediation candidate

Applied and tested only in validation:

- Removed anon table DML across public schema; anon now has SELECT only on 15 explicitly public content/settings/test tables.
- Removed anon/authenticated access to operational and unapproved blueprint tables. `mail_log` and `push_subscriptions` now expose only narrow owner-count columns to authenticated owners under owner-only RLS.
- Restricted public `site_settings` read to `key='apex-v1'`.
- Added published-parent SELECT policy to `test_questions` so published live-test links are readable without exposing draft links.
- Scoped public, owner and own-row policies to the intended anon/authenticated roles.
- Revoked direct jobs table-level SELECT from anon/authenticated. Added column-level grants and row policies; created seven curated `security_invoker=true` v2 views for authority, exam, notice, post, register, source and vacancy. Sensitive contact/notes, memo, payload, signature, source-file, parser, diagnostics and watch URL fields are excluded from v2 projections. Old uncurated views remain for admin/server continuity but have no anon/authenticated SELECT grants; `watch_public` has no public replacement.
- All 15 jobs views now use `security_invoker=true`; `jobs.search(text)` is SECURITY INVOKER and continues to provide its bounded public search projection.
- `mail_sent_today()` and `push_sub_count()` are SECURITY INVOKER, null-safe owner/service-role guarded and not executable by anon. Authenticated non-owner calls are denied.
- `apexia_current_profile_role()` and `jobs.search(text)` are SECURITY INVOKER. `is_owner_admin()` remains the sole intentional authenticated SECURITY DEFINER policy helper.
- Revoked API EXECUTE on trigger-only functions; fixed trigger search paths; revoked unused jobs sequence grants from anon/authenticated.
- Narrowed public default privileges for objects created by `postgres`. The provider-managed `supabase_admin` defaults could not be altered by the connector role: current role is not a member of `supabase_admin`, and `ALTER DEFAULT PRIVILEGES FOR ROLE supabase_admin` returned permission denied.

Applied SQL artifacts:
- `B2F_STAGING_SECURITY_REMEDIATION_2026-11-28.sql`
- `B2F_STAGING_RUNTIME_GUARD_FIX_2026-11-28.sql`
- `B2F_STAGING_INVOCER_FUNCTIONS_2026-11-28.sql`
- `B2F_STAGING_RLS_INITPLAN_OPTIMIZATION_2026-11-28.sql`
- `B2F_STAGING_JOBS_SEQUENCE_REVOKE_2026-11-28.sql`

### 3.3 Runtime and trigger tests

Synthetic SQL role/JWT-claim simulations passed:

- **anon:** published exam visible; draft exam, profiles and attempts hidden; published test-question links and curated jobs v2 views/search work; old views and sensitive base columns denied; operational RPC EXECUTE denied; zero INSERT/UPDATE/DELETE privileges across public tables.
- **student:** own profile/attempt/follow/progress operations work; other-user attempts hidden; published test-question links visible; role escalation blocked; operational count RPC denied.
- **owner:** owner predicate true; owner can read protected rows and insert draft content; mail/push counters return synthetic counts.
- **service_role:** retains server access; mail/push counter paths work; jobs notice insert succeeds and version trigger increments.
- Auth signup trigger still creates a student profile after direct EXECUTE was revoked from its trigger function.
- Profile role-escalation guard still blocks student role changes after EXECUTE revocation.
- Syllabus updated-at trigger still fires after EXECUTE revocation.
- Jobs notice version-bump trigger still fires after EXECUTE revocation.
- Settings scope verified: `apex-v1` visible, synthetic internal key hidden.
- All synthetic fixtures were removed after testing.

These are SQL role-context tests, not real PostgREST HTTP or browser JWT tests.

## 4. Advisor state after staging remediation

- **Security:** 13 RLS-enabled/no-policy tables remain (10 jobs relationship/audit/watch tables + 3 public internal tables); these are fail-closed and have no client grants. One WARN remains: authenticated can execute `public.is_owner_admin()`, an intentional owner-policy helper. Zero SECURITY DEFINER view findings, zero anon-executable SECURITY DEFINER functions and zero mutable search_path findings.
- **Performance:** 24 unindexed foreign keys (INFO), 12 unused indexes (expected in an empty validation database), 16 multiple-permissive-policy warnings and zero auth/RLS initplan findings after policy optimization.
- **Health:** zero lints.

Full object/test detail is in `docs/project-control/evidence/B2-F-RUNTIME-DEPLOYMENT/B2F_STAGING_VALIDATION_RESULTS_2026-11-28.md`.

## 5. Remaining gates — why B2-F is not sealed

1. **Production approval and recovery:** no production change was applied. Master protocol requires a reviewed exact production SQL set, impact analysis, backup and rollback/recovery proof, then explicit owner approval.
2. **supabase_admin defaults:** provider-managed public default ACLs remain broad and cannot be altered by the current connector role. Owner-level role capability or an authorised Supabase SQL Editor execution is required.
3. **Backup/restore:** schema-only snapshot and transactional DDL rollback test exist; this is not a full logical data backup or restore drill. The Free plan has no automatic daily backup; the available connector exposes no backup-create/list capability. Do not claim backup/restore proof.
4. **Stage1/Stage2 persistence:** `docs/m5/M5_STAGE2_SCHEMA_RECONCILIATION.md` confirms the stage outputs remain in-memory and no owner-approved persistence contract exists. No table/field/write/read-back contract was invented or written.
5. **Real API/browser runtime:** no live PostgREST/browser request with real anon/student/owner/service-role JWTs was executed.
6. **Auth configuration:** leaked-password protection was reported disabled in the prior audit; no Auth configuration tool was available and no Auth setting was changed.
7. **Migration provenance:** production migration inventory remains empty. The current-state snapshot does not reconstruct the historical migration chain or explain the deployed/repository mismatch.

## 6. Formal disposition and next action

**B2-F remains IN_PROGRESS / BLOCKED / NOT ACCEPTED. B2-G and B2-H remain NOT STARTED.** No B2/M5 acceptance, G-02 pass, CF-M5-07 closure, B3 readiness or M6 reopening is implied.

Next senior session must continue B2-F only: prepare the exact production change/approval package; resolve the `supabase_admin` default-ACL execution boundary; obtain a full logical backup/restore path without paid resources; obtain owner approval for the Stage1/Stage2 persistence contract; then run real API/browser JWT tests. Only after all B2-F acceptance gates pass may B2-G begin.

Production remains unchanged.
