# M5 Stage 2 persistence / Supabase schema reconciliation

**Assessment date:** 2026-11-25  
**Scope:** Version-controlled repository only. No live Supabase connection or deployed migration ledger was available in this session.  
**Disposition:** Repository schema inventory complete; deployed schema state remains UNVERIFIED; WP-M5.6 persistence work remains BLOCKED.

## 1. Decision boundary

The M5 Python readers currently produce Stage 1 and Stage 2 JSON objects in memory. Their shared contract explicitly excludes persistence, scheduling and lifecycle writes. This note records what the repository's existing SQL and Edge Function actually define. It does **not** authorise a new table, migration, database write or change to the live publish path.

No \`job_notices\` table definition was found in the inspected Supabase schema/migration SQL. The M5 baseline's reference to \`job_notices\` is therefore not an established repository contract. The actual deployed Supabase catalog was not queried, so absence from this checkout must not be presented as proof that no manually-created production object exists.

## 2. Current repository objects

### \`public.notifications_posts\` — published notice-card model

Declared in \`supabase/schema.sql\` with:
- identity: \`id\`, unique \`slug\`, optional \`exam_id\`;
- display: \`post_type\`, \`title_en\`, \`title_bn\`, \`body_en\`;
- application/exam data: \`vacancy\`, \`fee_text\`, \`apply_start\`, \`apply_last\`, \`exam_date\`;
- provenance: required \`source_url\`, \`notification_no\`, required \`published_date\`, required \`last_verified_at\`;
- lifecycle: \`status\` constrained to draft/published/archived and \`created_at\`.

The schema enables RLS and grants public reads only to published rows. \`supabase/step14_bridge_policies.sql\` adds the owner/admin write policy. \`supabase/step515_liveboard.sql\` adds \`highlight_level\`, \`highlight_until\`, \`exam_slugs\`, \`result_date\`, \`feed_status\`, and \`priority_score\`, plus the live-notice index.

**Assessment:** This is an end-user/published notice entity, not a verbatim M5 Stage 1 capture store. It does not have fields for the complete capture manifest, exact source title/description/date labels, attachment relation state, reader limitations, \`source_fields\`, or immutable \`card_sha256\`.

### \`public.sources\` — legacy feed source registry

Created by \`supabase/step515_liveboard.sql\`: source name/URL/type, exam scope, polling interval, enablement, last-check timestamp, last content hash and last status. It is an operational source registry, not the M5 host-to-family or per-listing evidence register.

RLS is enabled; the Step 515 policy is owner/admin-only.

### \`public.feed_items\` — legacy Auto-Intelligence inbox

Created by \`supabase/step515_liveboard.sql\` with:
- source relation and URL: \`source_id\`, \`source_url\`;
- extracted content: \`title\`, \`body\`, \`item_type\`, \`notification_no\`;
- normalized dates: \`apply_start\`, \`apply_last\`, \`exam_date\`, \`result_date\`, \`published_date\`;
- routing: \`exam_slugs\`, \`priority_score\`, \`tier\`, \`status\`, unique \`dedup_key\`;
- \`raw jsonb\`, \`created_at\`, \`last_verified_at\`.

Step 530 adds \`is_reported\`. Step 515 enables RLS and allows public reads only for published rows, with owner/admin writes.

**Assessment:** \`raw jsonb\` could technically hold a JSON value, but no reviewed migration or code defines that column as the immutable M5 Stage 1 contract. Its presence alone is not permission to place Stage 1/Stage 2 together or to redefine the existing inbox semantics.

## 3. Existing Edge Function behavior

\`supabase/functions/feed-fetcher/index.ts\`:
1. Authenticates with \`APEXIA_FEED_KEY\`.
2. Reads up to four enabled records from \`sources\`.
3. Fetches each configured URL, hashes response text and extracts candidate links.
4. Checks duplicate keys in \`feed_items\`.
5. Classifies/scores the link text and inserts normalized candidate fields into \`feed_items\`.
6. Updates \`sources\` status and writes an audit log.

The insert does not populate \`body\`, \`published_date\`, or \`raw\`, and does not construct the Python M5 Stage 1 card. It does not insert into \`notifications_posts\` or reference \`job_notices\`. Step 517 seeds 12 legacy source rows and contains commented scheduling instructions; scheduling is outside the M5 reader scope.

This is a separate, older intake path. It must not be treated as proof that M5 Stage 1 persistence is already implemented.

## 4. M5 Python contract that persistence must preserve

\`app/jobs/_watch/contract.py\` defines a two-stage in-memory contract:

**Stage 1 (source/verbatim card):** schema version, authority slug, origin, host, source URL, listing URL, exact title and title-source, description, raw date labels plus ISO values only when unambiguous, attachment URLs and raw labels, capture provenance, parser limitations, source-native fields, and \`card_sha256\`.

The required Stage 1 keys are \`schema_version\`, \`authority_slug\`, \`host\`, \`source_url\`, \`title\`, \`description\`, \`attachments\`, \`capture\`, and \`card_sha256\`. \`verify_stage1\` recomputes the canonical JSON SHA-256 and rejects mutation.

**Stage 2 (additive enrichment):** schema version, \`stage1_card_sha256\`, kind/key and public label, explanation/rule, field provenance for classification and date values, and attachment count. It references Stage 1 by checksum and does not mutate Stage 1.

\`family_reader.py\` is an in-memory publication gate. It emits Stage 1 cards and Stage 2 records only when the reader state and pagination are complete, source identity and capture evidence are supplied, all required attachments are valid, and the entire batch passes. It explicitly performs no persistence or scheduling.

## 5. Safe conclusions and unresolved questions

| Question | Repository evidence | State |
|---|---|---|
| Is \`job_notices\` defined in inspected SQL? | No \`CREATE TABLE\` or migration definition found in \`supabase/schema.sql\` and the versioned Step SQL set. | NOT FOUND IN REPOSITORY SQL |
| Is \`notifications_posts\` defined? | Yes, published notice-card table with source and lifecycle fields. | REPOSITORY-DEFINED |
| Is \`feed_items\` defined? | Yes, legacy classified/scored inbox; \`raw jsonb\` exists. | REPOSITORY-DEFINED |
| Does current \`feed-fetcher\` persist M5 Stage 1? | No; it inserts normalized candidate columns and omits \`raw\`. | NOT IMPLEMENTED BY THIS FUNCTION |
| Are SQL files known to be applied in production? | No Supabase catalog, migration history, or deployed schema result was accessible. | UNVERIFIED |
| Is there an approved table contract for M5 Stage 1 / Stage 2? | Not in the inspected SQL/code. | OPEN |
| May M5.6 write to either existing table or create a new table? | No decision or authorization in the recovered record. | BLOCKED / OWNER DECISION |

## 6. Required gate before WP-M5.6

1. Obtain an authenticated, read-only deployed schema/migration inventory from the actual Supabase project; compare it with the checked-in SQL files. Do not infer production state from repository scripts.
2. Recover the authoritative M5 §4 persistence specification or obtain the owner's decision on whether the immutable Stage 1 JSON/checksum is stored in a dedicated table or an explicitly defined versioned payload in an existing table.
3. Define the Stage 2 relation and constraints so Stage 2 can only reference a verified Stage 1 checksum and cannot overwrite its verbatim fields.
4. Define RLS and service-role/write boundaries, idempotency, duplicate handling, lifecycle, correction/supersession, and retention before any write implementation. These areas are explicitly outside the current Python contract.
5. Add migration and integration tests against a disposable/local database before any production migration. No production data write is authorised by this inventory.

**Current instruction:** keep WP-M5.6 blocked. Do not create \`job_notices\`, repurpose \`feed_items.raw\`, write live Supabase data, or change the existing Edge Function on the strength of this note alone.


---

## Session 488 — live production persistence catalogue addendum (12 December 2026)

This section adds live read-only production metadata to the historical 25-Nov repository-only reconciliation above. It does not rewrite the earlier assessment or authorize a production change.

**Production project:** grpljrehqhauydoxvgwx, ACTIVE_HEALTHY, PostgreSQL 17.11.0.018.  
**Migration-list interface:** returned an empty list. An empty migration-list response is not proof that no manually created or historically applied objects exist.

### Live catalogue result

The full non-system schema table inventory and targeted pg_catalog metadata query found **no m5_stage1_cards or m5_stage2_enrichments relation** in production.

The following relations do exist, but their contracts differ from M5 Stage 1 / Stage 2:

| Relation | Live metadata |
|---|---|
| public.notifications_posts | Published/display card model; title/body, vacancy/date fields, source_url, notification_no, published_date, last_verified_at, status and display-ranking fields. RLS enabled. |
| public.sources | Legacy source registry: URL/type/exam scope/polling/enabled/last-check/hash/status. RLS enabled. |
| public.feed_items | Legacy intake inbox with normalized notice fields, dedup_key and raw JSONB. RLS enabled. |
| jobs.job_notices | Separate Jobs schema object with title/memo/href/state/stage/payload/signature/source_file/source_url/snapshot and authority/parent metadata. RLS enabled, FORCE RLS false, owner postgres; anon/authenticated have SELECT privilege. |

No row payloads were selected. The metadata query reports RLS flags, privileges and object definitions only. Do not repurpose public.feed_items.raw or alter notifications_posts/jobs.job_notices as an inferred M5 persistence store. The Jobs table remains within the separate F9.3-007/F9.3-011 API/security boundary.

### Validation-only migration evidence

The repository migration supabase/migrations/20261129125309_m5_stage1_stage2_persistence.sql (blob fcb513e5ca4c039d5091a82a0fd04db031dbedaf) explicitly says validation project only. Historical Session31 (blob aceaf3ffa04fdb5a6708dabc9355811c5e7073a0) records that it was applied to apexia-b2f-validation / pvrkpqtajiitmogvorwz under the 29-Nov owner approval limited to validation. Session31 recorded service-role SQL-context tests, client-role denial, checksum/FK/immutability checks and cleanup of all synthetic rows. Production was explicitly untouched.

A 12-Dec read-only attempt to query the validation project's database returned “Database is possibly not accessible at the moment”; no retry or write occurred. Treat Session31 as historical validation evidence only; validation project's present live state is NOT RECHECKED.

### R8 disposition

The live production catalogue confirms that the current Python adapter's target tables are absent. The adapter is not production-compatible today. R8/WP-M5.6 remains BLOCKED / NOT ACCEPTED pending authoritative production migration baseline, explicit production-specific owner approval, backup/restore/rollback, secure server runtime and actual DB read-back/failure tests. Do not apply the validation-only migration to production.
