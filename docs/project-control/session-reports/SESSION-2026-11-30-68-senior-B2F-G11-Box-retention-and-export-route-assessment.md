# Senior Session 68 — G-11 Box retention and zero-cost export route assessment

**Date:** 2026-11-30 (Asia/Kolkata)  
**Role:** Senior / sole developer  
**Branch:** `senior/m5-b2f-acceptance-2026-11-29`  
**Workstream:** M5 → B2 → B2F → G-11 / B2F-BACKUP-001  
**Status:** Box destination capability assessed; G-11 remains PARTIAL / OPEN / BLOCKED.

## 1. Box account and vault inspection

Connected Box identity confirmed active. The account profile reports 10,737,418,240 bytes total storage (10 GiB) and 2,431 bytes used at inspection. The APEXIA-B2F-Backups vault is owned by the connected user, private, and has no collaborations. Owner permissions include upload, download, delete, rename and share.

All seven recovery folders were inspected:
- 01-Database — empty
- 02-Auth-and-Users — empty
- 03-Storage-Manifests — empty
- 04-Functions-and-Configuration — empty
- 05-Extensions-and-Schedules — empty
- 06-Recovery-Documentation — README plus this session's addendum
- 07-Integrity-and-Restore-Reports — empty

No backup archive, encrypted artifact, checksum or restore evidence is present.

## 2. Free Individual tier and retention limits

Official Box plan and support documentation reviewed:
- Individual Free: 10 GB total storage, 250 MB maximum single-file upload, one saved file version.
- The connected account's profile-reported 10 GiB quota aligns with Individual Free; owner should confirm the displayed Max File Size in Box Account Settings before first production upload.
- One saved version means no useful prior-version rollback. Do not overwrite backup filenames.
- No Box Governance/immutable retention capability was verified for this Free Personal account. Treat Box as a private off-site storage destination, not a WORM/immutable retention vault.
- Use unique timestamped artifact names; keep manifest, checksum and restore report as separate unique files. This reduces overwrite risk but does not prevent owner deletion or account compromise.

## 3. Upload-path assessment

- Box MCP `upload_file` accepts text only; unsuitable for binary archives.
- Box MCP `upload_file_for_chatgpt` accepts only a user-attached ChatGPT file and is capped at 50 MB. Do not route production backup data through ChatGPT just to use this action.
- Preferred binary path is direct upload through the Box Android app or Box web interface from the owner's device. The plan ceiling is 250 MB per file; confirm Account Settings before any production transfer.
- Ciphertext only; private vault; no public links/collaborators. No passwords, DB URLs, API/service-role keys, VAPID private keys or encryption keys in Box.
- Actual archive size is unknown. The observed production catalog DB size (~36 MB) is not a measured dump or ciphertext size. Stop if the archive exceeds the confirmed limit; no paid storage or unreviewed chunking.

A Box-side documentation addendum was uploaded to folder 06:
`BOX-FREE-RETENTION-AND-TRANSFER-ADDENDUM-2026-11-30.md` (Box file id `2624864627482`). No production data was uploaded.

## 4. Supabase export and managed-service findings

Official Supabase documentation confirms:
- Free projects do not receive automatic daily database backups; Supabase recommends regular manual CLI `db dump` exports and off-site retention.
- Supabase CLI `db dump` runs `pg_dump` inside a container and excludes managed schemas including `auth`, `storage`, and extension-created schemas. The default dump also excludes data and custom roles unless the data-only and role-only options are requested.
- Supabase's documented CLI backup path requires Docker. It is not available in the current Android-only/blocked-Codespaces environment.
- Supabase documents Auth migration through SQL export/import or a full backup; Auth records include password hashes and must be treated as highly sensitive. Project signing keys are separate: if the target uses a different signing key, existing access tokens become invalid and users must sign in again.
- Storage object blobs are separate from database metadata. The current catalog inventory showed the `resources` bucket with zero objects, but this must be rechecked at the time of any approved backup.

A native `pg_dump` client route remains a research candidate only. It must use a reviewed explicit object allowlist, handle roles/ACLs and managed schemas deliberately, and be proven on a synthetic Supabase-compatible fixture before any production connection. The Neon MCP exposes SQL and native snapshots but no binary dump/import operation. The Box MCP exposes no general local-path binary upload tool.

## 5. Zero-cost route disposition

- GitHub Actions remains blocked by the owner's $0 usage stop; no workflow run.
- Codespaces retry remains prohibited after repeated setup hangs.
- Android PRoot PostgreSQL server/client package experimentation remains discontinued under D-B2F-G11-003; do not repeat.
- Supabase Free project slots remain occupied by production and live validation; do not create, pause, delete or repurpose projects.
- Neon remains synthetic-only; no production data sent to Neon.
- Colab remains an unrun capability candidate. Existing private read-only preflight notebook does not access projects. A Colab runtime processing a production dump would be a third-party data-processing route and requires a specific privacy/data-handling review and explicit owner approval before production data is sent there. No runtime was run and no production data was transferred.

## 6. Next viable research path

1. Finish a policy/privacy review of a private, actively used Colab runtime using only a native PostgreSQL 17 client (no Docker, server, tunnel, proxy or public service) and determine whether this one-off interactive client use is permitted.
2. If viable, run the existing harmless read-only preflight with a minimal owner action; do not ask for raw output. A sanitized yes/no/version result is sufficient.
3. Build a synthetic-only Supabase-compatible fixture and test native `pg_dump`, archive integrity, `pg_restore`, explicit schema/role boundaries and cleanup. Do not connect production.
4. Prepare a local encryption/key-custody and checksum process; validate Box upload/retrieval using harmless synthetic ciphertext through the Android app route.
5. Only after those gates pass, present a specific production export/data-processing plan for separate explicit approval. No production export or transfer is authorized by this assessment.

## 7. Non-actions

No production or validation database was queried or modified. No production data, Auth records, credentials or secrets were read or transferred. No dump, archive, encryption, checksum, Box binary upload, restore, rollback, Actions, Codespaces, billing, payment, upgrade, project creation/deletion, application-code change, merge or deployment occurred.

**Disposition:** G-11 PARTIAL / OPEN / BLOCKED; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.

## Sources reviewed

- Box Individual plan: https://www.box.com/en-in/pricing
- Box maximum upload size: https://support.box.com/hc/en-us/articles/360043697314-Understand-the-Maximum-File-Size-You-Can-Upload-to-Box
- Box version history: https://support.box.com/hc/en-us/articles/360043697054-Accessing-Version-History
- Supabase backups: https://supabase.com/docs/guides/platform/backups
- Supabase CLI dump: https://supabase.com/docs/reference/cli/introduction
- Supabase backup/restore: https://supabase.com/docs/guides/platform/migrating-within-supabase/backup-restore
- Supabase Auth migration: https://supabase.com/kb/troubleshooting/migrating-auth-users-between-projects
- Supabase Storage download/export: https://supabase.com/docs/guides/storage/management/download-objects


## 8. Follow-on Colab policy review and owner-effort path

Official Colab FAQ/TOS reviewed after the Box assessment:
- Free Colab is interactive compute with dynamic, non-guaranteed resource limits; free notebooks can run at most 12 hours, and VMs are private to the user's account but are deleted after idle periods.
- Managed runtimes prohibit file hosting, media serving, unrelated web services, remote proxies, and containerization to circumvent anti-abuse controls. Do not run a PostgreSQL server, tunnel, proxy, remote desktop, public service or background worker there.
- A one-off, actively used notebook that invokes a native PostgreSQL client interactively (without Docker/server/tunnel) is not explicitly listed as prohibited in the reviewed FAQ; it remains a candidate only, not an approval or guarantee.
- Notebook sharing exposes code, output and comments. Keep it private, do not save outputs, do not mount Drive for project data, and do not use Colab AI features with project information.
- A Colab runtime would process production data on Google's infrastructure. The owner must separately approve that specific third-party processing after privacy/data-handling review before any production connection or export. The broad instruction to continue investigation does not waive this gate.

If the route passes privacy review, the proposed workflow is: interactive native PG17 client; secure secret prompt / temporary credential file; custom-format dump; local authenticated encryption; SHA-256; download ciphertext directly to Android; upload via Box app/web UI; retrieve and verify; restore to a disposable isolated PG17 target. Synthetic-only rehearsal comes first. No Drive mount or production data has been used.

A Box-side manifest template was also created in 06-Recovery-Documentation: `BACKUP-SET-MANIFEST-TEMPLATE.md`, Box file id `2624875269099`. It contains placeholders only and explicitly forbids storing secrets or encryption keys. No backup data was added.
