# Senior Session 473 — B2G-9.3 production baseline structural reconciliation

**Date:** 12 December 2026  
**Work ID:** `B2G9-3-MIGRATION-BASELINE-473`  
**Workstream:** M5 / B2G-9.3 / F9.3-010, F9.3-011  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g93-alert-runtime-truthfulness-2026-12-10`  
**Starting PR #32 HEAD:** `443e09e13ea614856651daf9b3cde96cff47cf11`  
**PR #32:** OPEN / DRAFT / UNMERGED; base PR #31 head `b4f50c6ab5716a1365645298347e6cc46e63145b`. Re-fetch live branch head before any subsequent write.

## 1. Continuity and scope

Continued from Session 472's next action to prepare a production-specific baseline recovery manifest. Reused the existing production catalogue evidence and read the archived 28-Nov schema reconstruction. No API/consumer, product, semantic, syllabus, authority or route work was repeated.

Scope: compare the snapshot's public/Jobs application object inventory to the current live public/Jobs catalogue by names, signatures and selected structural invariants; document what matches and what remains unverified. No schema, migration history, grants, RLS, functions, policies or data were changed.

## 2. Main result — structural parity

The 28-Nov snapshot's header explicitly says it is a current schema snapshot, not a historical migration chain. A bounded live comparison on 12-Dec nevertheless found strong structural parity across its public/Jobs application objects:

- 46 tables, 8 views and 7 sequences (61 relations total): exact schema/name/type set match.
- All 46 tables: column-name counts and sets match the snapshot; no missing or added column names were found.
- 9 functions: exact schema/name/identity-signature set match.
- 45 RLS policies: exact schema/table/policy-name set match.
- 161 constraints: constraint-name sets match; exact definitions and table attachment were not compared.
- 17 explicit standalone indexes in the snapshot are present live; live catalogue has 87 total indexes including constraint-backed indexes.
- 46 RLS-enabled table identities match; no enablement mismatch.
- All four application-owned triggers declared in the snapshot were observed live. Live also contains 13 additional non-internal triggers in cron/realtime/storage-managed schemas outside the snapshot's app-object scope.

This is a strong current structural match, not proof of historical migration order or exact DDL/ACL equivalence.

## 3. Unresolved baseline dimensions

The snapshot contains 220 GRANT statements and 2 REVOKE statements. This session did not prove their current semantic equivalence. It did not compare every column type/default/nullability, constraint definition, index definition, function body/ACL, view definition/options, schema/table/sequence/function ACL, default privilege, role membership, extension/provider object, sequence state or external service configuration.

The snapshot explicitly excludes provider-managed extension objects and `supabase_admin` default ACLs. Four app triggers are captured, while 13 further live platform-managed triggers exist in cron/realtime/storage. Those exclusions must remain explicit.

Production migration list is still empty; `supabase_migrations.schema_migrations` is absent. Therefore no historic migration ledger was recovered. The 28-Nov snapshot is not a migration chain; B2F migrations are validation-only; 10-Dec B2G files remain unapplied source candidates.

## 4. Deliverable and validation

Created `docs/project-control/PRODUCTION_MIGRATION_BASELINE_RECOVERY_MANIFEST_SESSION473_2026-12-12.md` with:
- structural parity results and exact counts;
- object families and source classifications;
- trigger, index, constraint and ACL qualifications;
- a bounded next-step baseline recovery sequence; and
- explicit F9.3-010 acceptance disposition.

The manifest was built from the exact repository snapshot blob and read-only Supabase catalogue queries. No data rows were selected. No production write, SQL, migration, registry stamp, ACL/RLS/policy/function change, deployment, provider action, secrets access, billing or PR lifecycle action occurred.

## 5. Milestone truth and next action

F9.3-010 remains OPEN and blocks production DDL/ACL/Data API settings changes. The structural parity result narrows the work, but semantic definitions, ACL/default privileges and provider-managed boundaries remain unverified. Do not call this an authoritative baseline or apply the archived/candidate migrations.

**Next action:** complete the remaining bounded type/default/constraint/view/function/ACL/default-privilege comparison, then prepare a CLI-generated fresh schema-only pull/dump and compare it to the manifest. Any production migration-history write/stamp requires specific owner approval and applicable backup/rollback prerequisites.

B2G-9.3 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED. B2G-9.4 NOT STARTED. M5 NOT ACCEPTED. M6 CLOSED / NOT ELIGIBLE. B2-F G-11 DEFERRED / OPEN / NOT SEALED.
