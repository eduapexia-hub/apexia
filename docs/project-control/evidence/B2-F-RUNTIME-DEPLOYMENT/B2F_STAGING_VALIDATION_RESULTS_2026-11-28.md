# B2-F isolated schema reconstruction and security validation — Senior Session 69

- Date: 2026-11-28 (Asia/Kolkata)
- Scope: M5 / B2-F only. B2-G/H NOT STARTED.
- Repository: `eduapexia-hub/apexia`
- Active branch: `senior/m5-b2-identity-reconciliation-2026-11-27`
- PR: #10, OPEN / DRAFT / UNMERGED; base `jobs/m5-primary-recovery@271595d05963fc1414fd3edf3afd3d057475b30e`.
- Session start HEAD: `5f4576f4625d5a54cf91f237bd01cb02282c3cf9` (Session 68 end).
- Implementation HEAD before the Session 69 report/control synchronization: `f3991d5bea663502f5de53d6ce372269447b5fef`; initial validation-results evidence commit: `629c4c2a888f09b8b3247c15c803650116339ce3`; session report commit: `0b7dc303b3340a5f2dc483b01902f2cd53923e5a`.
- Last application-code/static-preview tested SHA: `fb04230d3986c6f89a65a491eed3de3030f2bca6`. Compare from that SHA to implementation HEAD shows 29 changed files, all under `docs/`; no application or workflow files changed. Existing exact-code static/Cloudflare HTTP run 46163502678 remains the last relevant PASS (13/13 preview paths HTTP 200); no browser/API test is implied.

## 1. Supabase environments and safety boundary

- Production: `apexia Project` / `grpljrehqhauydoxvgwx`, PostgreSQL 17.11.0.018, ACTIVE_HEALTHY.
- Isolated validation: `apexia-b2f-validation` / `pvrkpqtajiitmogvorwz`, PostgreSQL 17.12.0.002, ACTIVE_HEALTHY.
- Organisation remains on Free tier; the isolated project was already provisioned in Session 68 after a $0/month quote. No new project, branch, paid add-on, compute upgrade or plan change was created.
- All writes in this session were confined to the isolated validation project. Production was queried read-only and not modified.
- No production data, auth users, secrets, storage objects, API keys or provider data were copied. Only synthetic test fixtures were inserted in validation; all Session 69 synthetic rows were subsequently deleted and zero remaining test fixtures were verified.

## 2. Production catalog reconstruction

Read-only production catalog extraction produced a schema-only DDL snapshot and a separate ACL reconciliation. The reconstructed application catalog contains:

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

Before security remediation, independent production-vs-validation catalog fingerprints matched exactly for table/column definitions, constraints, indexes, views, function definitions, triggers and policies. The baseline ACL comparison also matched for table, routine, sequence, schema and default grants after two explicit ACL reconciliations. The baseline was then deliberately hardened in validation; the final candidate is expected to differ from production.

Artifacts:
- `B2F_SCHEMA_ONLY_RECONSTRUCTION_2026-11-28.sql` — catalog-derived schema-only baseline; no row data.
- `B2F_SCHEMA_RECONSTRUCTION_ACL_RECONCILIATION_2026-11-28.sql` and `..._2_2026-11-28.sql` — exact baseline ACL reconciliation.
- The snapshot is current deployed state, not historical migration provenance. Production `supabase_migrations` inventory is still empty; no historical migration entries were fabricated. The repository's inspected `supabase/schema.sql` defines 18 public tables while production has 27 (nine live public tables are absent from that file); the 19-table `jobs` schema is absent from inspected repository DDL. Two tracked migration files exist in the repository, but the production migration ledger is empty. All 46 production tables have RLS enabled and 0 have FORCE RLS.
- Production has provider-managed `pg_cron` and `pg_net` extensions that were not copied into validation. No dependency on those extension namespaces was found in the extracted application functions; scheduled jobs were not reconstructed.

## 3. Isolated security remediation candidate

Applied only to the Free validation project and recorded as separate SQL evidence:

- Removed anonymous table DML across the public schema; anon now has SELECT only on 15 explicitly public content/settings/test tables.
- Removed anon/authenticated access to operational and unapproved blueprint tables. `mail_log` and `push_subscriptions` have only narrow owner-count column grants for authenticated owners, with owner-only RLS policies.
- Restricted public `site_settings` reads to `key='apex-v1'`.
- Added published-parent SELECT policy for `test_questions`, preserving owner writes and enabling the published student live-test join.
- Scoped public/owner/own-row policies to `anon`, `authenticated` as appropriate.
- Revoked direct jobs table-level SELECT from anon/authenticated; added column-level grants and row policies; created seven curated `security_invoker=true` v2 views for authority, exam, notice, post, register, source and vacancy projections. Sensitive contact/notes, memo, payload, signature, source-file, parser, diagnostics and watch URL fields are not in the v2 projections. Old uncurated views remain for admin/server continuity but have no anon/authenticated SELECT grants. `watch_public` has no public replacement.
- All 15 jobs views now have `security_invoker=true`; `jobs.search(text)` is SECURITY INVOKER and continues to return its bounded public search projection.
- `mail_sent_today()` and `push_sub_count()` are SECURITY INVOKER, null-safe owner/service-role guarded, and not executable by anon. Authenticated non-owner calls are denied; owner and service_role paths work.
- `apexia_current_profile_role()` and `jobs.search(text)` are SECURITY INVOKER. `is_owner_admin()` remains the sole intentional authenticated SECURITY DEFINER policy helper. Trigger-only functions have API EXECUTE revoked; their triggers were retested.
- Fixed mutable search paths for `touch_syllabus_map()` and `jobs.bump_live_version()`; revoked unused client grants on jobs sequences.
- Narrowed default privileges for objects created by `postgres` in `public`. The provider-managed `supabase_admin` default ACLs could not be altered by the connector role (permission denied; current role is not a member of supabase_admin). This remains a production remediation dependency.

## 4. Synthetic SQL role-context tests

All tests used synthetic rows in validation only. These are SQL role/JWT-claim simulations, not live PostgREST HTTP or browser tests.

| Context | Result |
|---|---|
| anon | Published exam visible; draft exam, profiles and attempts hidden; published test-question links visible; curated jobs v2 views/search work; old views and sensitive base columns denied; operational RPC EXECUTE denied; zero INSERT/UPDATE/DELETE privileges across public tables |
| student authenticated | Own profile/attempt/follow/progress operations work; other-user attempts hidden; published test-question links visible; role escalation blocked; operational count RPC denied |
| owner authenticated | Owner predicate true; can read owner-only rows and insert draft content; mail/push counters return the synthetic counts |
| service_role | Retains server-side access; mail/push counter paths work; jobs notice write succeeds and version trigger increments |
| auth/signup trigger | Synthetic auth.users insert still creates a student profile after direct EXECUTE was revoked from the trigger function |
| profile role guard | Student role escalation attempt remains blocked after trigger-function EXECUTE revocation |
| syllabus trigger | Updated-at trigger still fires after trigger-function EXECUTE revocation |
| jobs notice trigger | Version-bump trigger still fires after trigger-function EXECUTE revocation |
| settings key scope | `apex-v1` visible; synthetic internal key hidden from anon |

Synthetic fixture cleanup verified zero remaining test auth users, profiles, exams, questions, job notices, job sources, authorities, mail rows or push subscriptions.

## 5. Final validation-project advisor state

- Security advisor: 13 RLS-enabled/no-policy tables remain (10 jobs relationship/audit/watch tables + 3 public internal tables); these are fail-closed and have no client grants. One WARN remains: authenticated can execute `public.is_owner_admin()`, an intentional owner-policy helper. Zero SECURITY DEFINER view findings; zero anon-executable SECURITY DEFINER functions; zero mutable search_path findings.
- Performance advisor: 24 unindexed foreign keys (INFO), 12 unused indexes (expected in an empty validation database), 16 multiple-permissive-policy warnings, and zero auth/RLS initplan findings after policy optimization.
- Health advisor: zero lints.
- Validation migration ledger contains eight Session 69 staging migrations. Production migration ledger remains empty.

## 6. Remaining blockers — B2-F is NOT sealed

1. **Production approval and recovery:** No production DDL/ACL/RLS/view/function/Auth changes were applied. The broad user instruction authorised B2-F work and the isolated candidate, but the master protocol requires a reviewed exact production change set, impact analysis, backup and rollback/recovery proof before production changes.
2. **supabase_admin defaults:** The provider-managed public default ACLs remain broad and cannot be altered through the current connector role. Owner-level execution/role capability is needed.
3. **Backup/restore:** The repository contains a schema-only snapshot and the full DDL was transaction-tested with ROLLBACK before deployment. This is not a full logical data backup or a restore drill. Free plan has no automatic daily backups; the available connector exposes no backup-create/list capability. Do not claim backup/restore proof.
4. **Stage 1/Stage 2 persistence:** The checked-in Stage2 reconciliation record confirms Stage1/Stage2 remain in-memory and no owner-approved persistence contract exists. No schema or data writes were invented. Contract design and owner approval remain required before read-back can be tested.
5. **Real API/browser runtime:** Role tests used SQL SET ROLE plus JWT-claim settings. No browser-level/PostgREST request using real anon/student/owner/service-role JWTs was executed.
6. **Auth configuration:** Leaked-password protection was reported disabled in prior audit. No Auth configuration tool was available and no Auth setting was changed.
7. **Migration provenance:** Production migration inventory remains empty. The snapshot reconstructs current state, not the historical migration chain; repository schema/migration history is not reconciled into a proven historical sequence.

## 7. Disposition

**B2-F remains IN_PROGRESS / BLOCKED / NOT ACCEPTED.** B2-G and B2-H remain NOT STARTED. No B2/M5 acceptance, G-02 pass, CF-M5-07 closure, B3 readiness or M6 reopening is implied. Production is unchanged.

## 8. Production advisor recheck after staging work (read-only)

Production was rechecked after the validation candidate was applied. The production project remains unchanged; the following findings remain live in production:

- Security advisor: 20 RLS-enabled/no-policy tables; 8 SECURITY DEFINER jobs views; 2 mutable search_path warnings; 1 pg_net-in-public warning; 7 SECURITY DEFINER functions executable by anon and 7 executable by authenticated; leaked-password protection disabled. Production health advisor returned zero lints.
- Performance advisor: 24 unindexed foreign keys (INFO), 7 auth/RLS initplan warnings, 8 unused indexes (INFO), and 71 multiple-permissive-policy warnings.
- Production migration ledger remains empty.

These production findings are not closed by the staging candidate. No production ACL/RLS/view/function/Auth/extension or data change was performed.
