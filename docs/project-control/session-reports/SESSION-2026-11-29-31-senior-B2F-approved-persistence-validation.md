# Senior Session 31 — B2F approved persistence migration and validation

- **Date/timezone:** 2026-11-29, Asia/Kolkata
- **Role:** Senior developer / project controller
- **Task/milestone:** B2F continuation; implement owner-approved M5 Stage 1 / Stage 2 persistence in validation only.
- **Repository:** `eduapexia-hub/apexia`
- **Branch:** `senior/m5-b2f-acceptance-2026-11-29`
- **Owner approval:** Option A approved in chat on 2026-11-29.
- **Validation Supabase:** `apexia-b2f-validation`, project `pvrkpqtajiitmogvorwz`
- **Production Supabase:** `apexia Project`, project `grpljrehqhauydoxvgwx` — NOT MODIFIED.

## 1. Owner approval boundary

Owner approved dedicated `m5_stage1_cards` and `m5_stage2_enrichments` tables. Approval applies to validation implementation only. It is not permission to alter production, deploy a writer, add public access, schedule ingestion, publish notices, or implement lifecycle/correction/supersession.

## 2. Validation preflight

Immediately before migration, rechecked:
- Validation migration ledger contained the eight recovered B2F migrations through `20261128185710`.
- Neither target M5 table existed.
- Validation project remained the separate validation project.
- `service_role` has BYPASSRLS, which permits a no-client-policy service-only table design.
- No production operation was performed.

## 3. Migration applied

Repository migration:
`supabase/migrations/20261129125309_m5_stage1_stage2_persistence.sql`

Supabase ledger records:
`20261129125309 / m5_stage1_stage2_persistence`

Supabase apply-migration response: success.

Objects created:
- `public.m5_stage1_cards`: Stage 1 checksum primary key, schema version, authority/host/source/listing/origin columns, canonical JSONB and captured timestamp. Checks enforce checksum format, required JSON keys/types and consistency between relational fields and embedded JSON.
- `public.m5_stage2_enrichments`: Stage 1 checksum foreign key (ON DELETE RESTRICT), schema version, enrichment version, JSONB and timestamp; composite primary key is (Stage 1 checksum, enrichment version).
- `public.m5_reject_immutable_mutation()`: invoker-mode PL/pgSQL trigger function with fixed `search_path = pg_catalog`; raises SQLSTATE 55000 on UPDATE/DELETE.
- Stage 1 and Stage 2 BEFORE UPDATE/DELETE triggers.
- RLS enabled on both tables.
- All table privileges revoked from PUBLIC, anon, authenticated and service_role, then SELECT/INSERT granted to service_role only. No UPDATE/DELETE grants.

## 4. Validation tests actually executed

Synthetic fixture checksum:
`56c03631c55ee7918899a118bd5fe9936f3d566d325cc549f9de8cbce09e1e47`

Observed:
1. Service-role SQL context inserted Stage 1 and Stage 2 successfully.
2. Stage 1 read-back returned exact JSON equality and matching embedded checksum.
3. Idempotent Stage 1 replay with `ON CONFLICT DO NOTHING` left one Stage 1 row.
4. Two Stage 2 enrichment versions (`ruleset-1`, `ruleset-2`) were accepted for the same Stage 1 checksum; count = 2.
5. Anon SELECT and INSERT attempts were denied with SQLSTATE 42501.
6. Authenticated SELECT and INSERT attempts were denied with SQLSTATE 42501.
7. Service-role SELECT succeeded. Service-role UPDATE and DELETE were denied by missing privileges.
8. Table-owner UPDATE of Stage 1 and DELETE of Stage 2 were rejected by the immutability trigger with SQLSTATE 55000.
9. Stage 1 embedded checksum mismatch was rejected by CHECK constraint (23514).
10. Stage 2 embedded Stage 1 checksum mismatch was rejected by CHECK constraint (23514).
11. Stage 2 reference to a missing Stage 1 checksum was rejected by foreign key (23503).
12. Synthetic fixture rows were removed with an administrative TRUNCATE after evidence collection. Final row counts for both tables = 0.

The service-role checks were performed through SQL role simulation, not an HTTP JWT/PostgREST request. Do not describe them as real API/JWT acceptance.

## 5. Security advisor after migration

Validation advisor now reports 15 INFO `rls_enabled_no_policy` findings (previously 13); the two additions are the new M5 tables. This is intentional in this design: anon/authenticated have no table privileges, no policies grant client access, and service_role bypasses RLS by design.

The pre-existing authenticated SECURITY DEFINER warning for `public.is_owner_admin()` remains. No unrelated helper grants or policies were changed.

## 6. Server-side writer implementation

Added:
- `app/jobs/_watch/persistence.py`
- `app/jobs/_tests/m5/test_persistence.py`

The adapter:
- requires `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` from server environment only;
- uses HTTPS (localhost exception for test development);
- validates Stage 1 with existing Python canonical checksum verification;
- verifies Stage 2 equals deterministic `build_stage2(card)`;
- inserts Stage 1 before Stage 2;
- uses conflict-ignore followed by exact read-back comparison, so retries are idempotent and conflicting stored payloads raise `PersistenceConflict`;
- rejects partial reader results and length mismatches before network writes.

The new offline tests cover success, idempotent replay, stored-payload conflict, altered Stage 1, altered Stage 2, partial-batch rejection, versioned enrichment, empty listings and secret/HTTPS requirements.

**Important limitation:** the new Python tests were authored but have not yet been executed in a verified runtime. The adapter has not yet been invoked against the validation REST endpoint, wired into a scheduled reader, or deployed. Do not call persistence end-to-end complete.

## 7. Documentation and GitHub

Updated the approved persistence proposal with migration and validation evidence. This session report, archive index and CURRENT_STATE update must be committed and read-back verified before handover.

## 8. Non-changes

- Production project untouched.
- No production DDL/DML, ACL, view/function, Auth, Storage or project setting changes.
- No test Auth users or credentials created.
- No service-role key or other secret written to GitHub/chat.
- No Edge Function deployment or cron/scheduler change.
- No billing/upgrade or paid resource.
- No Codespaces used.

## 9. Current status and next actions

- B2F remains **NOT SEALED**.
- B2G remains **BLOCKED**.
- Validation schema persistence foundation is implemented and SQL-level tests passed.
- End-to-end writer integration remains OPEN.
- Real owner/student JWT tests remain OPEN.
- Production security remediation remains OPEN / HIGH PRIORITY.
- Backup/restore/rollback remains OPEN.

Next:
1. Execute the new offline tests and full M5 regression suite in a verified Python runtime.
2. Test the Python adapter against validation PostgREST HTTP using a secure server-side secret context; verify retry/conflict and partial-failure behaviour.
3. Wire only to a controlled, authenticated server-side runner after tests; no scheduling or deployment without separate review.
4. Continue production consumer compatibility review and backup/restore planning without modifying production.
5. Complete owner/student JWT, rollback and independent review gates before B2F seal.

## 10. Handover

Start from this report, the approved proposal and the exact validation migration. The database tables are empty after cleanup. The service-role key must remain in Supabase server secrets or another trusted server secret store and must never be requested in chat or committed. Production remains completely separate.


## 11. Repository commit and test-runner evidence

- Migration file corrected to match Supabase's applied version: `20261129125309_m5_stage1_stage2_persistence.sql` (the initially created mismatched timestamp filename was removed).
- Server adapter commit: `aed5726d1c23f6ef6612bfd64419d29bbd6fe508`.
- Offline test file commit: `29e7c173ac074a581c703b8611759973354279ee`.
- Proposal approval/evidence update: `1fd161ac66f13c9ff10e146c565add3469f6a37f`.
- Session report first committed: `3c21cccf345eda5a5b1867a66c1377e8fa239a36`.
- Session index update: `4145d38349d160c4ec39413aadd64daf2602567a`.
- Current-state update: `0e01c55dabbd3ca8db28a330af1b4089b7042d5a`.
- The repository's existing `m5-reader-tests.yml` workflow triggers only on pushes to `jobs/m5-primary-recovery` or pull requests targeting `main`; it does not run for this senior branch. No PR was opened and no CI result is claimed. Offline tests remain authored but unexecuted.
- At this point the verified branch tree was `0e01c55dabbd3ca8db28a330af1b4089b7042d5a`; a subsequent report-only update may advance HEAD.
