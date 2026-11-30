# Senior Session 72 — G-11 deferral and safe backup preservation inventory

**Date:** 2026-12-01  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/m5-b2f-acceptance-2026-11-29`  
**Starting PR #12 HEAD:** `2dae8c68aab25850a9ad5f6c883a6382f76c0f0b`  
**Ending SHA:** recorded after the documentation commits below  
**PR #12:** OPEN / DRAFT / UNMERGED; no merge or deployment

## Owner direction
The owner chose to defer G-11 because the available PostgreSQL 17 export/restore routes are not practical on the Android-only workflow. G-11 is therefore **DEFERRED / OPEN / NOT SEALED**, not passed, failed, or waived. The owner asked that safe backup material be preserved in the existing resources and the project then move forward to the next stage. No paid service, payment method, project, bucket, workflow run, or new cloud resource is authorised.

## Existing resources and what is safely preserved
1. **GitHub repository (durable source/control record):** existing migration history and source, project-control runbooks, production catalog inventory, approved export-scope proposal, and session reports remain the authoritative technical evidence. The production catalog evidence is metadata-only: 12 non-system schemas; 114 relation objects; 46 public/jobs base tables; eight jobs views; seven extensions; 136 routines (13 SECURITY DEFINER); 51 RLS policies; 31 roles (5 BYPASSRLS, 1 SUPERUSER); 29 default-ACL records; 71 foreign keys; 17 enabled user triggers; 19 custom types; database size previously observed as 37,828,275 bytes (~36 MB). These are prior catalog findings, not a fresh query in this session.
2. **Application schema and code:** repository migrations, validation migration recovery, Edge Function source and hashes, cron schedule metadata, RLS/policy/function/trigger inventories and restore runbook are preserved as code/documentation. This is not a complete live database dump.
3. **Box Free private vault:** verified documentation folder `442625059058` currently contains only `README-BACKUP-VAULT.md`, `BOX-FREE-RETENTION-AND-TRANSFER-ADDENDUM-2026-11-30.md`, and `BACKUP-SET-MANIFEST-TEMPLATE.md`. A new non-sensitive preservation/deferred-status register is being added there. No binary backup exists. Box Free is not immutable/WORM retention; historical account metadata showed 10 GiB capacity and 2,431 bytes used, subject to rechecking in Box.
4. **Neon Free synthetic rehearsal:** the separate PG17.12 synthetic project and restored branch demonstrate only Neon-native snapshot/restore of a synthetic fixture. No production records were sent there; it is not a Supabase dump or recovery archive.
5. **Supabase:** production remains the live source of truth. Free plan has no automatic downloadable daily backup. Existing validation project is not a backup target and must not be overwritten.

## Current backup completeness — explicit boundary
- **Preserved:** schema/catalog inventory, migration/source history, code/configuration metadata, extension and cron metadata, RLS/grant/policy/routine/trigger inventory, storage bucket metadata, export manifest proposal, restore design, synthetic-only restore evidence and Box recovery documentation.
- **Not preserved as an independent backup:** production application row values, Auth identities/credentials/session state, Storage object bytes (prior inventory observed zero objects in the resources bucket), database binary/archive, encryption output/key-custody evidence, checksums, off-site ciphertext retrieval, full PostgreSQL 17 pg_restore, Supabase-managed service recovery and rollback proof.
- Prior database-size estimate (~36 MB) is not the dump or encrypted archive size.
- Supabase CLI `db dump` runs `pg_dump` in a container and by default excludes managed Auth, Storage and extension-created schemas; default dump also omits row data and custom roles unless explicitly requested. Storage object bytes are separate from database metadata. Therefore a schema-only or repository-only copy must never be labelled a full backup.

## Safety and execution
No production SQL was run in this session. No application rows, Auth values, Storage object bytes, credentials, secrets, or cron command bodies were read. No export, package installation, source build, encryption, checksum, upload of database data, database write, restore, rollback, Actions run, billing change, payment method, resource creation, merge or deployment occurred. The only Box addition is a non-sensitive text register. Production and validation remain untouched.

## Decision and next actions
- G-11 disposition: **DEFERRED / OPEN / NOT SEALED** at owner direction. Keep its acceptance gate intact; no criteria are waived.
- B2F remains NOT SEALED; M5 remains NOT ACCEPTED.
- Do not begin any later stage that formally depends on B2F sealing or M5 acceptance. If the owner intends a parallel/exceptional next workstream, record its precise ID and dependency exception first.
- The owner's phrase “M2-G” is ambiguous against the current project-control sequence, which identifies **B2G** as the next B2 substage. Confirm the intended work ID before starting it.
- When G-11 resumes, first verify a mobile-usable, zero-cost PostgreSQL 17 export/restore runtime, least-privilege access, final export allowlist and sensitive-data handling, encryption/key custody, actual Box binary upload/retrieval, isolated restore and rollback. Never use Actions or paid resources unless the zero-dollar boundary is independently proven.

## Sources
- Supabase Database Backups: https://supabase.com/docs/guides/platform/backups
- Supabase Backup and Restore using CLI: https://supabase.com/docs/guides/platform/migrating-within-supabase/backup-restore
- Supabase CLI `db dump`: https://supabase.com/docs/reference/cli/introduction
- Prior repository evidence: `B2F_G11_PRODUCTION_CATALOG_INVENTORY_2026-11-30.md`, `B2F_G11_EXPORT_MANIFEST_PROPOSAL.md`, `B2F_BACKUP_RESTORE_DESIGN.md`, Sessions 57–71.

## Verification
This report records the work performed and boundaries; it does not claim a backup, restore, B2F seal or M5 acceptance. Visibility verification completed: CURRENT_STATE contains the G-11 deferral; WORK_REGISTER marks B2F-BACKUP-001 DEFERRED; archive README indexes this report; Box folder 442625059058 lists the new register `G11-PRESERVATION-AND-DEFERRAL-REGISTER-2026-12-01.md` (file id `2625107702154`, 3,125 bytes). PR #12 was verified OPEN / DRAFT / UNMERGED before this final report update. The GitHub commit SHA returned for this final report update is the session's ending commit.
