# Senior Session 36 — approved validation-only resources RLS split and role-matrix tests

- **Date/timezone:** 2026-11-29, Asia/Kolkata
- **Role:** Senior developer / implementation and validation
- **Task/milestone:** Execute owner-approved correction to `public.resources` read policy in isolated `apexia-b2f-validation`; test anon/student/owner access; preserve production.
- **Repository:** `eduapexia-hub/apexia`
- **Branch:** `senior/m5-b2f-acceptance-2026-11-29`
- **Supabase validation project:** `pvrkpqtajiitmogvorwz` (`apexia-b2f-validation`)
- **Production project:** `grpljrehqhauydoxvgwx` (`apexia Project`)

## 1. Owner approval and scope

Owner explicitly approved: “validation-only resources_public_read RLS correction in apexia-b2f-validation. Production must remain untouched. Proceed with implementation and testing.”

This authorised the narrow policy split in the isolated validation project only. No production DDL, DML, grants, Auth, settings or deployment was authorised or performed.

## 2. Pre-change verification

- Validation project was ACTIVE_HEALTHY.
- Existing policy was `resources_public_read` for `anon, authenticated` with predicate `status = 'published' OR is_owner_admin()`.
- `anon` did not have EXECUTE on `public.is_owner_admin()`; authenticated did.
- `resources_owner_write` was authenticated-only, command ALL, using/checking `is_owner_admin()`.
- `public.resources` and `public.profiles` were empty before synthetic fixtures.
- `is_owner_admin()` is SECURITY DEFINER, fixed search_path `public, pg_temp`, and checks `profiles.id = auth.uid()` with role owner.

## 3. Migration applied

Applied successfully through Supabase migration API:
- Version: `20261129132705`
- Name: `b2f_validation_resources_public_read_role_split_20261129`
- Repository file: `supabase/migrations/20261129132705_b2f_validation_resources_public_read_role_split_20261129.sql`

The migration:
1. Drops the mixed `resources_public_read` policy.
2. Creates `resources_public_read_anon`, SELECT TO anon, using only `status = 'published'`.
3. Creates `resources_public_read_authenticated`, SELECT TO authenticated, using `status = 'published' OR public.is_owner_admin()`.
4. Leaves `resources_owner_write` untouched.

Post-migration catalog inspection confirmed exactly these three policies and their intended roles/predicates. The owner-write policy definition remained unchanged. Migration ledger now contains ten entries; the new tenth entry matches the repository SQL file.

## 4. Synthetic validation matrix

Created two synthetic Auth users (trigger-created profiles) and two synthetic resource rows in the validation project:
- one published resource;
- one draft resource;
- one student profile;
- one owner profile.

Executed SQL role-impersonation tests with the relevant JWT claim context (`request.jwt.claims`) and real RLS enforcement:

| Effective database role / identity | Published visible | Draft visible | Expected |
|---|---:|---:|---|
| anon | 1 | 0 | PASS |
| authenticated student | 1 | 0 | PASS |
| authenticated owner | 1 | 1 | PASS |

Owner helper returned true for the synthetic owner. Privilege check reconfirmed anon EXECUTE on `is_owner_admin()` = false and authenticated EXECUTE = true. Thus anon's new SELECT policy does not require or invoke the owner helper.

### Owner-write preservation matrix

A second synthetic pair was used to verify the unchanged `resources_owner_write` policy:
- authenticated student INSERT was rejected by RLS (PostgreSQL 42501, row violates row-level security policy);
- authenticated student UPDATE returned no rows (no row was writable);
- authenticated owner INSERT succeeded;
- authenticated owner UPDATE succeeded.
The test confirmed the pre-existing table grants allow authenticated writes but RLS restricts them to the owner helper. All additional synthetic Auth users, profiles and resource rows were deleted; final counts again verified zero.

**Testing limitation:** These were database role-impersonation/JWT-claim SQL tests through the connected SQL interface. They are meaningful RLS tests but are not a full HTTP PostgREST request using a signed Auth-issued JWT. Real Auth-issued JWT/PostgREST tests remain open.

## 5. Cleanup and post-change checks

- Deleted both synthetic resource rows.
- Deleted both synthetic Auth users; their profiles were removed by FK cascade.
- Final verification: 0 synthetic users, 0 synthetic profiles, 0 synthetic resources remain.
- Security advisor after migration still reports 15 INFO no-policy findings and one WARN for authenticated execution of `is_owner_admin()`; no new finding attributable to this policy split. The existing findings are not silently declared closed.
- `resources_owner_write` remains authenticated-only with owner helper.
- No production project calls or writes were made.

## 6. GitHub evidence

Created and committed the exact migration SQL to the existing PR #12 candidate branch:
- Commit: `6124b13584d389b9e5d32b729eb50fddeb2c0db5`
- Path: `supabase/migrations/20261129132705_b2f_validation_resources_public_read_role_split_20261129.sql`

The branch remains a candidate PR stack; no merge, deployment or production promotion occurred.

## 7. Disposition

**The resources mixed-policy defect is corrected and the database-level anon/student/owner role matrix passes in validation.**

This closes only this one validation defect. **B2F remains NOT SEALED; B2G remains BLOCKED; M5 remains NOT ACCEPTED; M6 remains CLOSED.**

Remaining B2F gates include:
- real Auth-issued JWT + PostgREST integration for anon/student/owner;
- exact repository checkout and required regression suite on the final candidate SHA;
- Stage 1/Stage 2 full REST/JWT persistence read-back and runtime wiring proof;
- production-to-validation compatibility and external consumer inventory;
- verified logical backup, restore drill and rollback evidence (including managed Auth/Storage/platform assets or explicit limitations);
- review of remaining production security findings and approved production-specific remediation plan;
- independent review and formal acceptance.

## 8. Next action / fresh-agent handoff

Continue with real PostgREST/JWT tests using safe synthetic Auth users in validation; then reconcile the remaining B2F acceptance gates. Do not port this migration to production. Do not merge PR #12 or seal B2F until every required gate is independently evidenced and approved.