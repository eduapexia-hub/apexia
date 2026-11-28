# B2F No-Cost Supabase Backup, Restore and Rollback Runbook

**Status:** Procedure drafted; NOT yet executed against production.  
**Applies to:** Apexia production Supabase project `grpljrehqhauydoxvgwx` (PostgreSQL 17.11) and, separately, the B2F validation project `pvrkpqtajiitmogvorwz` (PostgreSQL 17.12).  
**Cost target:** $0 incremental Supabase spend.  
**Safety rule:** Never restore over production as a test. Never put a database URL, password, API key, dump, auth record, or user data in Git.

## 1. Plan and important scope limits

The Apexia organization is currently on Supabase Free. Supabase confirms Free projects do not receive downloadable automatic daily backups; the recommended free-tier approach is regular manual logical exports with the Supabase CLI and off-site retention.

Use the Supabase CLI `db dump` workflow. It runs a Supabase-compatible `pg_dump` and filters Supabase-managed schemas (including `auth` and `storage`) and extension-managed schemas. The default dump does not include data or custom roles, so export roles, schema, and data separately.

**This is a database application-schema backup, not a complete Supabase-platform backup.** It does not preserve Storage object bytes, Auth-managed schemas/users, Edge Function deployments, API keys/JWT signing secrets, OAuth/SMTP settings, project configuration, custom domains, or external integrations. Those require separate export/documentation procedures. Do not claim complete disaster recovery until those separate assets have their own verified recovery plan. In particular, record this limitation for the B2F acceptance owner.

Supabase references:
- Free plan backup FAQ: https://supabase.com/kb/faqs/platform/free-plan-backups
- Database backup guide: https://supabase.com/docs/guides/platform/backups
- CLI `db dump`: https://supabase.com/docs/reference/cli/supabase-db-dump
- CLI backup/restore guide: https://supabase.com/docs/guides/platform/migrating-within-supabase/backup-restore

## 2. Preconditions

Run on a trusted computer (Windows/macOS/Linux) with:
- Current Supabase CLI installed.
- Docker Desktop / Docker Engine running (the CLI runs pg_dump in a container).
- OpenSSL and tar available.
- PostgreSQL 17 client tools (`psql`) available for restore and verification.
- Enough local disk space for the dump plus encrypted archive.
- A secure off-device location for the encrypted archive (for example, an encrypted external drive or a private storage account). Keep a second copy in a different location.

Do not put the connection string in chat, a GitHub issue, source code, shell history, or a committed `.env` file. Do not use GitHub Actions artifacts or repository commits as the primary store for database dumps. Backups contain confidential data.

## 3. Create a logical backup

### 3.1 Connect safely

In Supabase Dashboard, open the correct project, select **Connect**, and copy the Session Pooler connection string. Use the project-specific database password. Do not reset the production password just for this task.

Open a private terminal session, disable shell tracing, and read the URL without echoing it:

```bash
set +x
read -rsp "Paste the Supabase database connection string: " SUPABASE_DB_URL
echo
export SUPABASE_DB_URL
```

Confirm the target project ref by inspecting the host and username before continuing. Production ref is `grpljrehqhauydoxvgwx`; validation ref is `pvrkpqtajiitmogvorwz`. Never mix them.

### 3.2 Export roles, schema and data separately

Create a new, access-restricted directory. The following commands use the documented Supabase CLI format:

```bash
umask 077
BACKUP_DIR="apexia-b2f-backup-$(date -u +%Y%m%dT%H%M%SZ)"
mkdir -p "$BACKUP_DIR"
cd "$BACKUP_DIR"

supabase --version
docker version
psql --version

supabase db dump --db-url "$SUPABASE_DB_URL" -f roles.sql --role-only
supabase db dump --db-url "$SUPABASE_DB_URL" -f schema.sql
supabase db dump --db-url "$SUPABASE_DB_URL" -f data.sql --use-copy --data-only \
  -x "storage.buckets_vectors" \
  -x "storage.vector_indexes"
```

All three commands must exit successfully and produce non-empty files. If any command fails, stop; do not label the backup complete. Keep CLI output and error messages, but redact any connection details before sharing them.

Create a manifest without credentials:

```bash
cat > manifest.txt <<EOF
project_ref=<confirm exact ref>
backup_utc=$(date -u +%Y-%m-%dT%H:%M:%SZ)
postgres_source_version=<record from Supabase project settings>
supabase_cli_version=$(supabase --version)
backup_parts=roles.sql,schema.sql,data.sql
scope=application schemas; Supabase-managed auth/storage schemas excluded by CLI
EOF
```

Replace the two angle-bracket fields with verified values; never paste the connection URL into the manifest.

### 3.3 Validate, encrypt, and checksum

Check each dump is non-empty and inspect the archive listing before encryption:

```bash
test -s roles.sql && test -s schema.sql && test -s data.sql
grep -E '^(CREATE|ALTER|GRANT|REVOKE|COPY|INSERT)' roles.sql schema.sql data.sql | head -n 30
tar -czf backup.tar.gz roles.sql schema.sql data.sql manifest.txt
```

Encrypt the archive using a unique, strong passphrase that is not stored beside the backup:

```bash
read -rsp "Create backup encryption passphrase: " BACKUP_PASSPHRASE
echo
export BACKUP_PASSPHRASE
openssl enc -aes-256-cbc -salt -pbkdf2 -iter 200000 \
  -in backup.tar.gz -out backup.tar.gz.enc \
  -pass env:BACKUP_PASSPHRASE
sha256sum backup.tar.gz.enc > backup.tar.gz.enc.sha256
```

Keep the passphrase in a separate password manager. Do not commit or upload the plaintext SQL or unencrypted tarball. After checking the encrypted file and checksum, securely remove the plaintext files from the working directory. Retain the encrypted archive, checksum, manifest, and passphrase separately.

**Important:** Encryption and a checksum prove confidentiality/integrity of the stored artifact; they do not prove the SQL can be restored.

## 4. Restore drill in an isolated local Supabase environment

Never use the production or validation project as the restore target. A local Supabase stack is preferred because it supplies Supabase-specific roles, schemas, and extensions. Match the source Postgres major version (production is 17).

1. On the trusted computer, create a clean temporary directory and initialise a local Supabase project using the current CLI. Start the local stack with Docker.
2. Copy only the encrypted archive and checksum into the isolated drill directory.
3. Verify the encrypted file checksum before decryption:

```bash
sha256sum -c backup.tar.gz.enc.sha256
```

4. Decrypt and inspect the archive:

```bash
read -rsp "Enter backup encryption passphrase: " BACKUP_PASSPHRASE
echo
export BACKUP_PASSPHRASE
openssl enc -d -aes-256-cbc -pbkdf2 -iter 200000 \
  -in backup.tar.gz.enc -out backup.tar.gz \
  -pass env:BACKUP_PASSPHRASE
tar -tzf backup.tar.gz
tar -xzf backup.tar.gz
```

5. Obtain the local database URL from `supabase status` (or the local stack status output). Confirm it points to localhost and the disposable local project, never a remote Supabase host.
6. Restore with stop-on-error semantics. Follow the current Supabase restore guide and adapt only the local connection URL:

```bash
psql "$LOCAL_DB_URL" --single-transaction --set ON_ERROR_STOP=1 \
  --file roles.sql \
  --file schema.sql \
  --command 'SET session_replication_role = replica' \
  --file data.sql
```

If the restore fails, capture the first error, stop, and investigate on the disposable environment. Do not improvise destructive fixes or retry against production. Some custom extensions or role grants may need explicit setup in the local test stack; document each difference rather than silently skipping it.

## 5. Restore verification and acceptance evidence

A successful psql exit code is necessary but not sufficient. Record:
- Source project ref and Postgres version.
- Backup UTC timestamp, CLI version, exact file sizes, SHA-256 checksum.
- Confirmation that all three dump files were non-empty.
- Successful checksum verification and decryption.
- Successful restore exit code with no ignored SQL errors.
- Source vs restored application schema/table/view/function/sequence counts.
- Exact row counts for agreed critical tables (for example, profiles, exams, vacancies, notices, attempts, saved items, notifications and syllabus mapping tables where present). Compare only counts/metadata; do not copy user records into the report.
- RLS enabled state, policy counts, grants, indexes, triggers, and extension compatibility.
- A smoke test that reads the restored app schema and executes representative read-only queries.
- A list of excluded platform assets and their separate backup/recovery status.

Do not use estimated `reltuples` as exact row-count proof. Use exact `count(*)` for the agreed critical tables on both source and local restore. Keep sensitive outputs private; the GitHub report should contain only counts, status and redacted evidence pointers.

A restore drill is PASS only if the dump decrypts, restores into the isolated target without unresolved errors, and the agreed object/row-count and smoke-test comparisons pass. Otherwise record FAIL/BLOCKED and preserve the diagnostic evidence.

## 6. Rollback rules

- This runbook's test restore is local and disposable; it must not alter either hosted project.
- Before any future production DDL/migration, create a fresh encrypted backup and verify its checksum.
- Prefer forward-fix migrations over destructive rollback. A SQL migration rollback script is not a substitute for a data backup.
- If a production restore is ever required, it is a separate owner-approved incident action. It may cause downtime and overwrite newer database state. Stop writes, preserve the current state if possible, identify the exact restore target, and obtain explicit approval before using any dashboard restore control.
- Do not use the Supabase project restore action as a test. It can replace the live project state.
- Keep the previous encrypted backup until a newer backup has passed a full restore drill.

## 7. Separate platform assets still requiring recovery procedures

| Asset | Included in this CLI dump? | Separate action |
|---|---:|---|
| Application schema, policies, functions, triggers | Yes, for schemas included by the CLI | Restore drill and compare |
| Application table data | Yes, via data-only export | Restore drill and compare |
| Custom database roles | Yes, via role-only export (passwords require separate handling) | Review role/password restoration |
| Supabase Auth managed schema and user records | No; managed schema excluded | Establish supported Auth export/recovery plan |
| Storage object bytes | No | Enumerate buckets and download object payloads separately |
| Storage bucket metadata | Managed schema excluded | Document/recreate bucket settings separately |
| Edge Function source/deployments | No | Export source from repository/dashboard and redeploy |
| API keys, JWT signing secrets, OAuth/SMTP settings | No | Secure configuration inventory and rotation/recovery plan |
| Custom domains, webhooks, Cal.com/Agora configuration | No | Separate configuration inventory |

## 8. B2F gate status

This runbook is an approved procedure candidate, not evidence of a completed backup or restore. The backup/restore acceptance gate remains **OPEN** until the project owner or authorised operator runs it against production, preserves the encrypted backup off-site, performs the isolated restore drill, and records the evidence in a session report. No production or validation database changes are required to perform this procedure.
