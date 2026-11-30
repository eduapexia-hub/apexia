# M5 Stage 1 / Stage 2 persistence — design proposal for owner decision

**Status:** OWNER-APPROVED (2026-11-29) — validation migration applied; production implementation NOT authorised.  
**Date:** 2026-11-29  
**Scope:** Non-production persistence contract for M5 reader output.  
**Budget / safety:** $0 incremental spend; no database changes authorised by this document.

## 1. Why a decision is required

The M5 reader currently emits two in-memory records:
- Stage 1 is the source-verbatim card, including source URLs, exact title/description/date labels, attachment references, capture provenance, limitations, source-native fields and a canonical SHA-256 checksum.
- Stage 2 is additive classification/enrichment. It references the Stage 1 checksum and records provenance for derived fields. The reader and contract modules explicitly perform no persistence, scheduling, lifecycle, correction or supersession writes.

The existing `notifications_posts` table is a published notice-card model and does not preserve the full capture manifest or immutable Stage 1 contract. The existing `feed_items` table is a legacy intake inbox; its `raw jsonb` column is not an approved M5 persistence contract. The existing `feed-fetcher` writes normalized legacy candidate fields and does not construct or persist M5 Stage 1/Stage 2 records.

**Recommendation:** do not repurpose either existing table. Introduce a dedicated, narrowly scoped persistence model only after this proposal is accepted and its migration is tested against the isolated validation project.

## 2. Proposed logical model

### 2.1 Stage 1 — immutable source cards

Proposed table: `public.m5_stage1_cards`

| Field | Purpose / constraint |
|---|---|
| `card_sha256` | Primary key; exact 64-character lowercase SHA-256 of canonical Stage 1 body |
| `schema_version` | Required; initially `m5-contract/1` |
| `authority_slug` | Required source identity reference |
| `host` | Required normalized host captured by reader |
| `source_url`, `listing_url` | Required provenance URLs |
| `origin` | Required reader origin |
| `card_json` | Full Stage 1 JSONB, including checksum; canonical source payload |
| `captured_at` | Server insertion timestamp; not a substitute for capture evidence inside the card |

The application must verify the canonical checksum before insert and after read-back. A database constraint should validate checksum shape, while a trusted write boundary validates the digest itself. The JSONB record is the canonical immutable payload; extracted convenience columns must not become a competing source of truth.

### 2.2 Stage 2 — additive enrichment

Proposed table: `public.m5_stage2_enrichments`

| Field | Purpose / constraint |
|---|---|
| `stage1_card_sha256` | Foreign key to Stage 1 checksum |
| `schema_version` | Required contract version |
| `enrichment_version` | Explicit version for future re-enrichment |
| `enrichment_json` | Full Stage 2 JSONB record |
| `created_at` | Server insertion timestamp |

Use a composite primary key `(stage1_card_sha256, enrichment_version)`. Enforce the Stage 1 foreign key and verify that the embedded `stage1_card_sha256` exactly matches the referenced row. Stage 2 inserts are additive; no update path may rewrite Stage 1. A new classifier or rule version creates a new enrichment version rather than mutating a prior record.

### 2.3 Deliberately excluded from this first persistence slice

Do not add publication status, scheduling, retries, deduplication policy, correction/supersession, parent memo linking, public API exposure, or automatic publishing here. These are separate lifecycle/product decisions and are outside the current reader contract. Do not silently equate a checksum with a business-level duplicate key.

## 3. Security and write boundary

- Enable RLS on both tables.
- Grant no direct table privileges to `anon` or `authenticated`.
- Permit writes only through a narrowly scoped server-side service-role path; never expose the service-role key to a browser/client.
- Keep read access server-side and least-privilege. No public view is proposed in this phase.
- Add immutable protection for Stage 1: reject UPDATE and DELETE for ordinary application roles. Any exceptional retention/deletion process must be a separately approved, audited administrative operation.
- Stage 2 should be append-only for ordinary application roles. No client-side update/delete.
- Do not add SECURITY DEFINER helpers unless essential; if required, fix `search_path`, schema-qualify objects, revoke PUBLIC/anon execution and document each grant.
- Preserve the existing owner profile role guard and `is_owner_admin()` policy helper; do not change unrelated ACLs to satisfy this feature.

## 4. Idempotency and integrity

1. Canonicalize the exact Stage 1 body using the same sorted-key, compact UTF-8 JSON serialization as `app/jobs/_watch/contract.py`.
2. Verify the SHA-256 before database submission.
3. Insert Stage 1 with conflict handling on `card_sha256`; if the key already exists, compare the stored canonical payload and reject any same-hash/different-payload anomaly.
4. Insert Stage 2 only after Stage 1 exists and its checksum has been verified.
5. Make the Stage 2 idempotency key explicit: `(stage1_card_sha256, enrichment_version)`.
6. Read both rows back through the same trusted server path; recompute Stage 1 digest and verify the Stage 2 reference and provenance.
7. Do not infer success from an HTTP 2xx alone; compare exact JSON and hashes.

## 5. Minimum validation acceptance tests

Run only on `apexia-b2f-validation`, never production:

- Valid Stage 1 insert and exact JSON/checksum read-back.
- Same Stage 1 replay is idempotent.
- Altered Stage 1 body with old checksum is rejected before insert.
- Same checksum with a different payload is rejected.
- Stage 2 insert succeeds only for an existing verified Stage 1.
- Stage 2 with mismatched checksum is rejected.
- Second enrichment version appends without altering first enrichment or Stage 1.
- Anonymous and authenticated direct table reads/writes are denied.
- Service-role write/read path succeeds.
- Stage 1 UPDATE/DELETE and Stage 2 UPDATE/DELETE are denied to ordinary runtime roles.
- RLS, grants, constraints, indexes and advisor output are rechecked after migration.
- Full persistence read-back is tested with disposable synthetic fixtures and then fixtures are removed only through the approved test cleanup path.

## 6. Migration and rollout sequence

1. Owner accepts or edits this design.
2. Confirm the actual validation schema and migration ledger immediately before migration.
3. Write one validation-only additive migration with explicit rollback notes; do not replay the schema reconstruction snapshot.
4. Apply to validation only; run the acceptance matrix and record SQL/API evidence.
5. Review the migration and test output independently.
6. Only after backup/restore/rollback prerequisites and explicit owner approval may a separate production-specific migration be prepared. Validation SQL is never copied wholesale into production.

## 7. Owner decision

**Owner approved Option A on 2026-11-29.** This authorises implementation and testing in the isolated validation project only. It does not authorise production migration, deployment, public API exposure, publication lifecycle, scheduling, correction/supersession or retention policy changes.

## 8. Validation implementation status — 2026-11-29

Applied only to `apexia-b2f-validation` (`pvrkpqtajiitmogvorwz)) through Supabase migration `20261129125309_m5_stage1_stage2_persistence`. The matching repository migration is:

`supabase/migrations/20261129125309_m5_stage1_stage2_persistence.sql`

Implemented:
- `public.m5_stage1_cards`: immutable source-verbatim Stage 1 JSON, checksum primary key, schema and provenance columns, JSON shape/field consistency checks.
- `public.m5_stage2_enrichments`: append-only versioned Stage 2 JSON, composite primary key and restrictive foreign key to Stage 1.
- RLS enabled on both tables; no anon/authenticated table privileges or policies.
- `service_role` receives SELECT and INSERT only; no UPDATE or DELETE.
- A fixed-search-path, invoker-mode trigger function rejects UPDATE/DELETE even for the table owner. No SECURITY DEFINER writer helper was added.

Validation evidence:
- Synthetic Stage 1 insert/read-back matched the exact JSON payload and embedded checksum.
- Replaying Stage 1 with `ON CONFLICT DO NOTHING` left one Stage 1 row.
- Two independent Stage 2 versions were accepted for one Stage 1 card.
- Anonymous and authenticated SELECT/INSERT attempts were denied by table privileges.
- Service-role SQL-context read and insert succeeded; service-role UPDATE/DELETE were denied by grants.
- Owner-context UPDATE and DELETE were rejected by immutability triggers.
- Stage 1 embedded-checksum mismatch, Stage 2 embedded-reference mismatch and a missing Stage 1 foreign key were rejected.
- Synthetic test rows were truncated after evidence collection; both tables returned to zero rows.
- Security advisor now reports two additional INFO `rls_enabled_no_policy` findings for these tables. This is intentional defense-in-depth: there are no client grants, and service_role bypasses RLS by design. The prior `is_owner_admin()` authenticated helper warning remains unchanged.

A server-only Python adapter was added at `app/jobs/_watch/persistence.py`, with offline unit tests at `app/jobs/_tests/m5/test_persistence.py`. The adapter verifies Stage 1 using the existing Python canonical checksum contract, verifies Stage 2 against deterministic `build_stage2`, uses service-role REST only, and compares exact read-back values to detect conflicting replays. **These new Python tests have been authored but have not yet been executed in a project runtime.** The adapter has not been wired into a scheduled/production reader or deployed as an Edge Function.

Remaining gates:
1. Execute the new offline Python tests and the full M5 regression suite in a verified runtime.
2. Test the adapter against validation through actual PostgREST HTTP, including same-key/different-payload conflict behaviour and retry after partial Stage 2 failure.
3. Add an approved server runtime invocation and secret-injection method without exposing service-role credentials; do not deploy until tested.
4. Complete real owner/student JWT tests for the wider B2F security boundary.
5. Complete verified backup, isolated restore and rollback evidence before any production migration.
6. Obtain separate explicit approval before any production change.

No production database, Auth user, Storage object, project setting, billing configuration or deployment was changed by this work.
