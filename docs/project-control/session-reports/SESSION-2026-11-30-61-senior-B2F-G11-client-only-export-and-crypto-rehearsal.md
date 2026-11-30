# Senior Session 61 — G-11 client-only PostgreSQL export route and encryption rehearsal

**Date:** 2026-11-30 (Asia/Kolkata)  
**Role:** Senior / sole developer  
**Repository:** eduapexia-hub/apexia  
**Branch:** `senior/m5-b2f-acceptance-2026-11-29`  
**Verified starting SHA:** `f02a921cfc47c2d1a59a163a3b0e6cd18b11f115` (PR #12 head after Session 60)  
**Workstream:** M5 → B2 → B2F → G-11 / B2F-BACKUP-001  
**Scope:** Read-only source/control recovery, official technical research, non-secret local encryption rehearsal and project-control updates. No production export or database access.

## 1. User instruction and constraints

Owner asked to continue G-11. Strict requirements remain: zero cost; no payment method/card/bank/UPI; no paid resource or Actions run without verified included quota and hard-stop; production untouched; no restore into live validation project; no Codespaces retry; no PostgreSQL server install in Android PRoot.

## 2. Bootstrap and live repository state

Read Library `ApexJobMasterGPT.md` v2.0 and candidate-branch archive README, Sessions 59–60, current G-11 manifest, backup/restore design, catalog inventory and blockers/gates. The owner has discontinued junior work; this is senior/sole-developer work.

- Candidate branch exists: `senior/m5-b2f-acceptance-2026-11-29`.
- PR #12: OPEN / DRAFT / UNMERGED; head at starting SHA `f02a921cfc47c2d1a59a163a3b0e6cd18b11f115`.
- PR #13: OPEN / DRAFT / UNMERGED.
- No merge, deployment or Actions run initiated.
- Session 60 report existed in GitHub but was missing from the session archive README index; this session corrects the index and adds this report.

## 3. G-11 export client research

Official PostgreSQL 17 documentation confirms client utilities are standalone client applications, independent of where the database server resides. `pg_dump` creates consistent logical backups while the database remains in use and custom-format archives support selective restore through `pg_restore`. The client must not be older than the server major version. Production is PostgreSQL 17.11; the candidate client is PostgreSQL 17.12 (same major, newer minor).

Official PGDG package index exposes an ARM64 `postgresql-client-17` 17.12 package (~2.03 MB). This is a client package, distinct from `postgresql-17` server package. The PGDG FAQ explains libpq5 is backward-compatible with older PostgreSQL servers; the earlier observed 19.0 libpq candidate is therefore not automatically a blocker, but the actual PRoot package dependency plan still must be simulated and inspected. Do not install yet.

Supabase's current connection guide recommends direct connections for `pg_dump`, backup and restore. Direct project connections are IPv6-only on Free unless an IPv4 add-on is enabled; the shared pooler session endpoint supports IPv4. Actual phone/PRoot IPv6 reachability is unknown. Do not buy/enable IPv4 add-on. The exact connection route must be tested without credentials first; a pooler fallback is not accepted without a successful, supported compatibility test.

The standard Supabase CLI/Docker route remains unsuitable for the Android-only environment. Direct native PostgreSQL client export is a candidate only; it has not been proven to include the approved Auth schema, custom auth.users trigger and exact object boundaries. Native pg_dump schema/data selection and ACL behaviour must be tested on a non-production fixture before production use.

## 4. Encryption and integrity rehearsal (non-secret test only)

The current model execution container has GnuPG 2.4.7 and OpenSSL but no pg_dump/pg_restore. A throwaway, non-secret 38-byte text fixture was encrypted with GnuPG symmetric AES256, decrypted, and compared byte-for-byte. SHA-256 values were computed for plaintext and ciphertext. A separate tampering test flipped one ciphertext byte; GnuPG rejected the modified ciphertext. Temporary files were deleted.

Result:
- AES256 symmetric GPG encrypt/decrypt round-trip: PASS (non-secret test fixture only).
- Byte-for-byte comparison after decrypt: PASS.
- Modified ciphertext rejection: PASS.
- No real project data, credential, archive or owner key used.
- This validates GnuPG behaviour in the model container only; it does not prove GPG availability on the owner's Android PRoot or establish final key custody. No passphrase was retained as a project secret.

A final procedure must use an independently generated high-entropy passphrase, never command-line literals, never ChatGPT, and store the key separately from Box. Decryptability must be checked before upload and after independent retrieval. Record SHA-256 of ciphertext; never hash or log sensitive plaintext contents.

## 5. Box retention and transfer route

Box official documentation states direct upload is limited to 50 MB and larger files require chunked upload; its plan comparison identifies 250 MB as the Free Personal maximum file size. The connected Box integration's ChatGPT attachment upload action also has a 50 MB limit and requires a user-attached file; it is not a general local-path binary uploader. Therefore the practical zero-cost candidate is: create/encrypt locally on the Android device, then use the Box Android app/web interface to upload the ciphertext manually, after checking the actual account's maximum upload size and confirming the target folder. No plaintext archive may be uploaded. Do not create a public link or collaboration.

Estimated production database size is ~36 MB, not the final dump size. Actual encrypted archive size is unknown. If ciphertext exceeds the user's Box per-file limit, stop and reassess; do not create paid storage or use unverified chunking tools.

## 6. Actions not performed

No production connection, application row read, Auth row read, cron command read, dump/export, credential creation/change, production role/grant change, encryption of project data, checksum of project data, Box upload, Supabase Storage staging, workflow/Actions run, restore, rollback, validation DB operation, secret/billing/payment change, merge or deployment.

## 7. Gate disposition

- G-11: PARTIAL / OPEN / BLOCKED.
- B2F-BACKUP-001: OPEN / CRITICAL.
- B2F: NOT SEALED.
- B2G: BLOCKED.
- M5: NOT ACCEPTED.
- Production: untouched.

## 8. Exact next action and handover

Owner has already provided Android PRoot/Ubuntu 24.04 ARM64 environment in prior sessions. The next safe, bounded check is a **simulation only** for the client package, not installation:

```bash
apt-get -s install --no-install-recommends postgresql-client-17
```

Capture the complete output. It must be checked for:
- no `postgresql-17` server package;
- no systemd or server/service packages;
- no core-library upgrades/removals;
- exact versions of `postgresql-client-17`, `postgresql-client-common`, `libpq5` and other dependencies.

If the plan is safe, next inspect downloaded client package control scripts and file list without installing; then separately simulate any proposed exact-version/pinned plan. Do not install until the plan and package scripts are reviewed and owner is given a concise, explicit go/no-go. Do not run any DB connection or dump until client version, network route, credential handling, schema/Auth compatibility, encryption and transfer gates pass.

Official sources reviewed 2026-11-30:
- https://www.postgresql.org/docs/17/reference-client.html
- https://www.postgresql.org/docs/17/app-pgdump.html
- https://apt.postgresql.org/pub/repos/apt/pool/main/p/postgresql-17/
- https://wiki.postgresql.org/wiki/Apt/FAQ
- https://supabase.com/docs/guides/database/connecting-to-postgres
- https://developer.box.com/content/guides/uploads/direct/index.md
- https://developer.box.com/content/guides/uploads/direct/file.md
