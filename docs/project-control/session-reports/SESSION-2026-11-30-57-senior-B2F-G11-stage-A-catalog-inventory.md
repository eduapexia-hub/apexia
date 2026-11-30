# Senior Session 57 — G-11 Stage A production catalog inventory

**Date:** 2026-11-30  
**Timezone:** Asia/Kolkata (UTC+05:30)  
**Role:** Senior / sole developer  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/m5-b2f-acceptance-2026-11-29`  
**PR #12:** OPEN / DRAFT / UNMERGED  
**Workstream:** M5 → B2 → B2F → G-11 / B2F-BACKUP-001

## Owner approval and execution boundary

The owner explicitly approved development/execution across G-11 Stages A–F. The standing constraints remain zero-cost only, no paid resource or unexpected billing, production writes prohibited, the live validation project must not be overwritten, Android Codespaces/PRoot attempts are excluded, and PR #12 must remain OPEN / DRAFT / UNMERGED.

This session executed only Stage A catalog SELECT statements and aggregate catalog summaries. It did not create a backup, read application table rows, export Auth/Storage contents, create/upload/delete Storage objects, change any database object, modify/run Actions, alter secrets/billing, restore, roll back, deploy or merge.

## Project identity

Supabase project listing and project detail confirmed:
- Production candidate/name: `apexia Project`
- Project ref: `grpljrehqhauydoxvgwx`
- Region: `ap-northeast-2`
- Status: `ACTIVE_HEALTHY`
- PostgreSQL: `17.11.0.018` (engine major 17)
- Separate validation project: `apexia-b2f-validation`, ref `pvrkpqtajiitmogvorwz`; not queried or changed in this session.

The production identity is based on connected Supabase project metadata and the distinct validation project name. No project ID, host or credential was written into an application config.

## Stage A queries executed

The exact Q1–Q9 SELECT statements in `B2F_G11_STAGE_A_READ_ONLY_QUERY_PROPOSAL.md` were executed against project `grpljrehqhauydoxvgwx`. All nine returned successfully.

Q1 returned database `postgres`, PostgreSQL `17.11`, server version number `170011`, and observation time `2026-11-30 14:31:55 UTC`.

**Privilege-boundary qualification:** Q1 reported both `current_user` and `session_user` as `postgres`. The SQL statements were SELECT-only and no writes were issued, but the connector did not provide a separately restricted read-only role/session. Therefore this session does **not** claim that the connection itself was enforced read-only. This is a control deviation from the proposal and must be corrected before Stage A can be accepted without qualification or any later production data operation can proceed.

The Q1–Q9 outputs were not copied wholesale into the repository because they include internal schema/object/role names, ACLs and policy expressions. Only aggregate, non-row-content inventory figures are recorded below. No credentials, password hashes, tokens, secrets, Auth identities, Storage object bytes or application row contents were queried.

## Redacted inventory summary

- 12 non-system schemas were visible in Q2.
- Q3 aggregate relation inventory:
  - `public`: 27 ordinary tables.
  - `jobs`: 19 ordinary tables, 8 views, 7 sequences.
  - `auth`: 27 ordinary tables and 1 sequence.
  - `storage`: 10 ordinary tables.
  - `cron`: 2 ordinary tables and 2 sequences.
  - `net`: 2 ordinary tables and 1 sequence.
  - `realtime`: 2 ordinary tables, 1 partitioned table and 1 sequence.
  - Additional platform schemas contain extension/platform views and other objects; counts are not a complete export manifest.
- Seven extensions were visible, including platform and application dependency extensions; extension versions were inventoried but no extension was changed.
- Aggregate routine summary: 136 routines, 13 marked SECURITY DEFINER.
- Aggregate policy summary: 51 RLS policies across the visible schemas.
- Aggregate role summary: 31 roles; 5 had BYPASSRLS and 1 had SUPERUSER attributes. No credential fields were selected.
- 29 default-privilege records were visible.
- Q9 returned the `supabase_realtime` publication but no publication membership rows.

These figures are catalog summaries only. Catalog visibility is privilege-dependent, and the results do not prove completeness of all platform-managed configuration. The application and Supabase-managed schemas must be classified separately. In particular, a PostgreSQL logical dump does not recover Storage object bytes, Auth provider settings, Edge Functions, project secrets/settings, schedules or external provider state.

## Stage A disposition

**Stage A: PARTIAL / QUALIFIED — inventory query execution succeeded, but the read-only privilege control and reviewed object-level export manifest remain unresolved.**

No object-level include/exclude allowlist was approved or generated. The inventory does not authorise a production dump or application-row read. A strict read-only execution path is required to repeat/validate the metadata inventory before Stage A can pass its control gate.

## Stages B–F disposition

- **Stage B — backup/encryption:** NOT STARTED. No trusted export workstation/client path or approved object-level export manifest exists.
- **Stage C — storage/cost preflight:** BLOCKED. Current organization-wide Supabase Storage headroom, encrypted archive size, independent free retention quota, current Actions allowance and effective zero-dollar stop control are not exposed by the connected tools and have not been verified.
- **Stage D — isolated PG17 restore:** NOT STARTED. No safe, isolated workflow has been implemented or cost-cleared. Existing M5 workflow must not be altered or triggered for this purpose.
- **Stage E — restore verification:** NOT STARTED; no dump/restore artifact exists.
- **Stage F — rollback/recovery:** NOT STARTED; no disposable target or temporary staging object exists.

No workflow, runner, storage bucket/object, new project or paid resource was created. No operation was performed against `apexia-b2f-validation`.

## Repository / PR controls

PR #12 was rechecked through GitHub metadata and remains OPEN / DRAFT / UNMERGED, head SHA `10d00afb3708c79c75abf37249786a3a7fe83b82`. No merge, branch retarget or PR status change occurred.

## Gate status

- G-11: PARTIAL / OPEN / BLOCKED.
- B2F-BACKUP-001: OPEN / CRITICAL.
- B2F: NOT SEALED.
- B2G: BLOCKED.
- M5: NOT ACCEPTED.
- Production database: no writes or schema changes; only the approved catalog SELECTs and aggregate catalog SELECT summaries were executed.
- Validation database: untouched.

## Next actions

1. Establish a genuinely read-only production catalog connection/role or a supported read-only transaction boundary, then repeat Q1–Q9 and retain only a redacted evidence summary.
2. Build an object-level manifest that distinguishes application-owned, Supabase-managed and extension-managed objects; leave unknown dependencies unresolved.
3. Before any dump, establish a verified no-cost export path, encryption/key custody, independent retention destination and strict free-quota/cost boundary. Stop if any remain unknown.
4. Implement and review a narrowly isolated PostgreSQL 17 restore workflow only after all preflight controls pass. Do not modify the existing M5 workflow.
5. Complete restore verification and teardown/recovery evidence; only then request G-11 review and consider B2F sealing.

\n\n### Stage A read-only transaction revalidation — 2026-11-30\n\nAfter the initial query batch, Q1–Q9 were each rerun with the exact SELECT statement enclosed in `BEGIN TRANSACTION READ ONLY; ... COMMIT;`. A separate probe confirmed `transaction_read_only=on` while the connector role remained `postgres`. All nine wrapped queries returned successfully: Q1 1 row; Q2 12 schemas; Q3 114 relation objects; Q4 7 extensions; Q5 136 routines; Q6 51 policies; Q7 31 roles; Q8 29 default-privilege records; Q9 1 publication record. This enforces a read-only transaction boundary despite the elevated role and supersedes the earlier concern that no read-only execution boundary had been verified.\n\n**Correction:** the inventory contains **12**, not 11, non-system schemas. Q3 returned 114 catalog relation objects. The initial Stage A summary/report wording is corrected by this addendum. The object-level include/exclude manifest is still not complete; Stage A remains PARTIAL / OPEN until classification and dependencies are documented. No application rows, Auth identities, Storage object bytes, credentials or secrets were queried; no writes occurred.\n