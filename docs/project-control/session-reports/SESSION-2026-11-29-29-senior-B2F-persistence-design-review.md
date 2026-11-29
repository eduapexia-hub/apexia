# Senior Session 29 — B2F Stage 1 / Stage 2 persistence design review

- **Date/timezone:** 2026-11-29, Asia/Kolkata
- **Role:** Senior developer / project controller
- **Task/milestone:** B2F continuation; determine the safe next step for the blocked M5 persistence gate.
- **Repository:** `eduapexia-hub/apexia`
- **Branch:** `senior/m5-b2f-acceptance-2026-11-29`
- **Verified starting HEAD:** `a1631e4771e359d3d4454fd4906312667a23d0b3`
- **Ending HEAD:** pending commit/read-back verification.
- **Supabase validation:** `pvrkpqtajiitmogvorwz` (read-only in this session)
- **Supabase production:** `grpljrehqhauydoxvgwx` (not modified)

## 1. Owner direction

Owner asked the senior to continue B2F with nominal or zero Android-phone intervention, and to request help only when inevitable. Maintain $0 incremental spend, keep production separate, and record the work in the append-only GitHub archive.

## 2. Repository sources reviewed

- `docs/m5/M5_STAGE2_SCHEMA_RECONCILIATION.md`
- `app/jobs/_watch/contract.py`
- `app/jobs/_watch/family_reader.py`
- `supabase/functions/feed-fetcher/index.ts`
- `supabase/migrations/README-B2F-RECOVERY.md`
- `docs/project-control/B2F_NO_COST_BACKUP_RESTORE_RUNBOOK.md`
- Sessions 26–28 and `docs/project-control/CURRENT_STATE.md`, session archive index and `MASTER_ROADMAP.md`.

## 3. Verified findings

1. Stage 1 is a canonical JSON source card with a SHA-256 checksum over every field except `card_sha256`; the contract serializes sorted keys, compact separators and UTF-8 text.
2. Stage 2 is additive and references `stage1_card_sha256`; it must not mutate Stage 1.
3. The family reader emits records in memory only. Persistence, scheduling, lifecycle, correction and supersession are explicitly outside its scope.
4. The existing `notifications_posts` table is a published notice model and lacks the complete immutable capture manifest.
5. The existing `feed_items` table is a legacy intake inbox. Its `raw jsonb` column is not an approved Stage 1 store.
6. The existing `feed-fetcher` writes normalized legacy candidate columns and does not persist the M5 Stage 1/Stage 2 contract.
7. The repository's own reconciliation note explicitly says WP-M5.6 persistence remains blocked pending an owner-approved contract, RLS/write boundaries, idempotency and disposable integration tests.
8. The canonical roadmap labels R8 persistence BLOCKED and states that no schema design/write is authorised.

## 4. Design work performed

Created a design-only proposal recommending dedicated `m5_stage1_cards` and `m5_stage2_enrichments` tables, with:
- immutable Stage 1 JSON and checksum primary key;
- append-only, versioned Stage 2 rows with a foreign key to Stage 1;
- no direct anon/authenticated table grants;
- server-side service-role write boundary only;
- checksum verification, replay idempotency and exact read-back tests;
- explicit exclusion of publication lifecycle/scheduling and other unrelated changes;
- validation-only migration and independent review sequence.

The proposal is not a migration and is not authority to write either database.

## 5. Safety / non-changes

- No Supabase SQL, DDL, DML, Auth, Storage, project settings or billing changes.
- No test identities or fixtures created.
- No production action or deployment.
- No schema migration applied.
- No Codespace used.
- No paid project/branch/PITR or service introduced.

## 6. Owner intervention

No immediate phone action is needed for continued read-only work. One unavoidable owner decision is required before implementing persistence: approve the dedicated Stage 1/Stage 2 table design, request changes, or defer persistence. No passwords, tokens, database URLs or personal data are requested.

## 7. Acceptance status and next actions

- B2F remains **NOT SEALED**.
- B2G remains **BLOCKED**.
- Persistence remains **BLOCKED / OWNER DECISION REQUIRED**.
- Student/owner JWT tests remain unverified because validation has no synthetic Auth users and the available connected tools do not expose safe Auth user creation.
- Backup/restore/rollback remains blocked; the runbook is not evidence of a completed backup.
- Production security remediation remains open and must follow a verified backup/restore/rollback path.

Next:
1. Continue read-only production security and schema review without changing production.
2. If owner approves proposal A, implement and test a validation-only additive migration; otherwise keep R8 blocked and proceed with independent B2F work.
3. Find a safe no-cost path for real synthetic Auth/JWT tests that does not require owner credentials in chat.
4. Do not seal B2F or begin B2G until every gate has evidence.

## 8. Handover

Start from this report and the persistence proposal. The proposal's dedicated-table recommendation is not approved until the owner explicitly decides. Preserve the eight recovered validation migrations and never replay the schema reconstruction snapshot against production.
