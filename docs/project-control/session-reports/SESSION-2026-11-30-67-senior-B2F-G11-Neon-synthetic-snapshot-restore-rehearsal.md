# Senior Session 67 — G-11 Neon synthetic PostgreSQL 17 restore rehearsal

**Date:** 2026-11-30 (Asia/Kolkata)  
**Branch:** `senior/m5-b2f-acceptance-2026-11-29`  
**Status:** Synthetic restore rehearsal PASS; G-11 remains PARTIAL / OPEN / BLOCKED.

## Scope and safety

Neon integration was connected by the owner. Read-only account inspection found one Free organization (`edu.apexia@gmail.com`) and no pre-existing Neon projects. A dedicated project was then created solely for synthetic G-11 testing. No production or Supabase validation connection, credential, data, or project was used. No production export, application data transfer, secret, payment method, upgrade, Actions run, Box upload, application-code change, merge, or deployment occurred.

## Project and cost guardrails

- Project: `apexia-b2f-g11-synthetic-pg17` (`floral-base-53086575`), Free organization.
- Region: `aws-ap-southeast-1`; PostgreSQL major 17.
- Neon reported PostgreSQL 17.12 at runtime.
- Project quotas set at creation: 1,800 active-time seconds (30 minutes), 900 compute-time seconds (15 minutes), 25 MiB data transfer, 25 MiB written data, and 100 MiB logical size.
- Both branch computes capped at 0.25 CU. Account rejected setting a custom 60-second suspend interval (HTTP 412: not permitted on this account); project was created without that override, retaining account/plan default.
- No spend, upgrade, payment method or billing change was initiated. Neon Free plan status was verified.
- Both compute endpoints were explicitly suspended after the test; returned state was `idle`.
- Project contains only synthetic fixture records. Project and one-week test snapshot are retained for evidence/review; snapshot expiry set to 2026-12-07T00:00:00Z.

## Rehearsal

1. Confirmed fresh database `g11_synthetic`, role `g11_test_role`, PostgreSQL 17.12, only `plpgsql` extension, and zero user tables.
2. Created isolated schema `g11_fixture`, table `backup_probe` with identity primary key, unique constraint, JSONB payload and timestamp; added a timestamp index; inserted two clearly synthetic rows; created summary view.
3. Queried summary and confirmed two rows, keys alpha/beta.
4. Created manual snapshot `g11-synthetic-pre-restore-rehearsal` (`snap-rapid-morning-bij9uux8`).
5. Restored snapshot to a new branch `g11-synthetic-restored-verify` (`br-patient-firefly-bix54bo0`) with finalize=false. Original branch was not replaced.
6. Queried restored branch: PostgreSQL 17.12; summary row count 2; both JSONB payloads exact; view present and functional; timestamp index, unique index, and primary-key index present; unique and primary-key constraints present.
7. Suspended both read-write endpoints after verification.

## Interpretation and limitations

**PASS:** Neon native manual-snapshot creation and restore-to-new-branch work for a small synthetic PostgreSQL 17 database; schema, view, data, JSONB values, indexes and constraints survived and were independently queried.

**Not tested / not proven:** `pg_dump` / `pg_restore` archive export/import; actual backup file, encryption, key custody, checksum, external Box retention, download/decrypt rehearsal, rollback decision, production-sized dataset, extensions beyond `plpgsql`, Supabase-specific Auth/Storage/Realtime/Edge Functions/cron/Vault/control-plane state, or compatibility of the full production schema. A Neon snapshot is provider-native recovery, not an independent encrypted backup and does not satisfy the approved Supabase backup manifest.

Production-data transfer to Neon remains prohibited unless a separate explicit authorization and privacy/data-processing review are completed. No use of Neon Auth, Object Storage, Functions or Realtime was made.

## Remaining G-11 acceptance work

- Validate a trusted, $0 production export route without Actions, Codespaces or the discontinued PRoot server route.
- Complete value-level secret/PII review and least-privilege export credentials.
- Produce a consistent approved-scope production dump only after all separate export gates pass.
- Encrypt locally with owner-controlled key custody; record ciphertext checksum and independently verify decryption.
- Verify Box per-file upload limit, upload encrypted artifact, retrieve it, verify checksum and decrypt in an isolated runtime.
- Complete full PostgreSQL 17 `pg_restore` rehearsal and catalog/data/application integrity checks.
- Document rollback and managed Supabase service recovery boundaries.
- Independent review and update acceptance gates.

**Decision:** G-11 remains PARTIAL / OPEN / BLOCKED; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED. Do not describe the Neon rehearsal as production backup acceptance.
