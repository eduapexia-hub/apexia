# 08 — Persistence and Integration Audit

## 1. Verdict

The M5 Stage 1/Stage 2 contract exists in memory. The audited branch does not demonstrate an approved M5 persistence implementation. The deployed Supabase schema remains unverified. WP-M5.6 and CF-M5-15 remain blockers.

## 2. Distinguish the storage states

| Layer | Evidence | Status |
|---|---|---|
| In-memory Stage 1 model | app/jobs/_watch/contract.py | IMPLEMENTED |
| In-memory Stage 2 model | app/jobs/_watch/contract.py | IMPLEMENTED |
| Shared family gate | app/jobs/_watch/family_reader.py | IMPLEMENTED |
| Test fixtures | app/jobs/_tests/m5/ | FIXTURE_TESTED |
| Repository SQL | supabase/schema.sql and step files | INSPECTED |
| Existing repository tables | notifications_posts, sources, feed_items | VERIFIED in checked-in SQL |
| job_notices DDL | Not found in inspected SQL set | UNVERIFIED / ABSENT FROM INSPECTED SET |
| Deployed Supabase catalog | Not queried | UNVERIFIED |
| Deployed migration ledger | Not queried | UNVERIFIED |
| M5 live database connectivity | No evidence found | UNVERIFIED |
| M5 Stage 1 write operation | No evidence found | NOT DEMONSTRATED |
| M5 Stage 2 write operation | No evidence found | NOT DEMONSTRATED |
| Production M5 publication | No evidence found | NOT DEMONSTRATED |

## 3. In-memory contract

contract.py defines a Stage 1 card containing schema version, authority slug, origin, host, source URL, listing URL, title, title source, description, raw/ISO date labels, attachments, capture record, limitations and source_fields. It calculates card_sha256 over the canonical JSON body excluding the checksum itself.

verify_stage1 checks required fields, schema version and checksum. build_stage2 validates Stage 1, classifies title kind, copies supported date values, records derived_from paths and preserves Stage 1 immutability. The contract is an in-memory data model; it does not insert into a database.

family_reader.py is the common publication gate. It validates reader output and creates Stage 1/Stage 2 arrays only when the reader result is eligible. The module's docstring explicitly excludes persistence, scheduling and writes.

## 4. Repository SQL inventory

The M5 schema reconciliation document identifies:

### public.notifications_posts

Declared in supabase/schema.sql. It is the published notice-card model with display fields, application/exam fields, source_url, notification number, published date, last_verified_at and a draft/published/archived status. It is not the complete immutable Stage 1 capture record.

The repository policy setup enables RLS and limits public reads to published records, with owner/admin write policy additions in the relevant step files.

### public.sources

Created by supabase/step515_liveboard.sql. It is the legacy feed source registry with source name/URL/type, exam scope, polling interval, enablement, last check, last content hash and last status. It is not the M5 host-to-family evidence registry.

### public.feed_items

Created by supabase/step515_liveboard.sql. It stores a legacy intake item with source relation/URL, title/body, item type, notification number, normalized dates, exam slugs, priority, tier, status, unique dedup key, raw JSONB and timestamps. Step 530 adds is_reported.

The presence of raw JSONB does not establish that it is an approved immutable M5 Stage 1 store. No reviewed code or migration contract makes that guarantee.

## 5. Legacy feed-fetcher is a separate path

supabase/functions/feed-fetcher/index.ts is a Deno Edge Function. Its source comments describe a 30-minute schedule and its code has a hard-coded official-domain whitelist. It performs its own fetch, content hashing, link extraction, classification, date extraction, scoring and routing. The schema reconciliation records that it inserts normalized candidates into feed_items.

This is not the Python M5 reader dispatch, does not demonstrate the M5 Stage 1 card contract, and does not prove additive Stage 2 persistence. It must not be presented as M5 end-to-end integration.

## 6. Deployed schema unknown

The repository-only schema reconciliation explicitly says no live Supabase connection or deployed migration ledger was available. No catalog query was performed in this audit. Therefore:
- A table manually created outside the checked-in migrations cannot be ruled out.
- The deployed schema cannot be inferred from repository SQL alone.
- No credentials, permissions or live-write capability are assumed.
- No migration is proposed or created in this dossier.

## 7. Required approved persistence contract

Before implementation, owner and senior engineering should approve:
1. Immutable Stage 1 card storage and schema versioning.
2. Additive Stage 2 enrichment with explicit source-card hash.
3. Canonical authority and source foreign keys.
4. Capture and attachment provenance.
5. Stable identity and idempotent upsert semantics.
6. Duplicate, republication and cross-source linking.
7. Amendment, corrigendum, extension, cancellation and withdrawal history.
8. RLS, service role and public read/write boundaries.
9. Retry, transaction and recovery behaviour.
10. Audit log and source-freshness status.
11. Integration tests using a local/test database before any production write.
12. Rollback and migration ownership.

This list is a proposed contract checklist, not an approved schema design.

## 8. Acceptance criteria

- Read-only deployed schema and migration inventory recorded.
- Owner-approved Stage 1/Stage 2 contract.
- SQL migrations reviewed separately from this documentation branch.
- RLS and least-privilege permissions reviewed.
- Integration tests prove insert, read-back, idempotency, checksum verification and failure recovery in a non-production environment.
- No production write until explicitly approved.
- The legacy feed path and M5 reader path are either integrated through a documented adapter or kept explicitly separate.

## 9. Conclusion

Persistence is not ready. The in-memory contracts are a positive foundation, but no M5 persistent Stage 1/Stage 2 system is demonstrated. Do not repurpose feed_items.raw or invent job_notices DDL to close the gap.
