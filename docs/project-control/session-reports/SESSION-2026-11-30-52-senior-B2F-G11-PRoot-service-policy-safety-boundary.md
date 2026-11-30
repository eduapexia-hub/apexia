# Senior Session 52 — B2F G-11 Android PRoot PostgreSQL 17 service-policy safety boundary

**Date:** 2026-11-30  
**Role:** Senior / sole developer  
**Repository:** `eduapexia-hub/apexia`  
**Working branch:** `senior/m5-b2f-acceptance-2026-11-29`  
**Workstream:** M5 → B2 → B2F → G-11  
**Change scope:** Documentation only. No package installation, service execution, database access, or Supabase changes.

## Objective

Continue the bounded, zero-cost investigation of whether Android Termux + Ubuntu 24.04 PRoot can safely host an isolated PostgreSQL 17 restore rehearsal. Preserve the hard boundary: production remains untouched; no paid resources; no risky package installation merely to complete a test.

## New evidence from this session

1. Located `maintscripts-functions` in the downloaded `postgresql-client-common_297.pgdg24.04+1_all.deb` archive at `/usr/share/postgresql-common/maintscripts-functions`, then extracted and reviewed it under `/tmp/pgclientcommon-inspect`.
2. Confirmed `create_main_cluster()` returns without creating a default cluster when `pg_conftool /etc/postgresql-common/createcluster.conf show -bs create_main_cluster` returns `off`. This only disables automatic cluster creation; it does **not** suppress the later service-start request.
3. Confirmed `configure_version()` continues to execute `invoke-rc.d postgresql start 17` after the cluster-creation function.
4. Confirmed `stop_version()` uses `invoke-rc.d postgresql stop 17` when `/run/systemd/system` is absent. The PostgreSQL 17 `prerm` calls this stop path. The package's purge path can drop clusters/remove data; purge remains prohibited as rollback.
5. Ran the non-executing policy query:
   `invoke-rc.d --query --disclose-deny postgresql start 17; echo "EXIT_CODE=$?"`
   It returned exit code **101**, but also reported `unknown initscript, /etc/init.d/postgresql not found` and `could not determine current runlevel`. Therefore this result does **not** isolate or prove that `policy-rc.d` alone would deny a real package-triggered service action.
6. Inspected `/usr/sbin/policy-rc.d`: executable, owned by root, contents exactly `#!/bin/sh` followed by `exit 101`. The file was not changed.
7. No `/etc/init.d/postgresql` exists before package installation. No test service action was run; no init script was created or fabricated.

## Decision and safety boundary

**Do not install PostgreSQL 17 in this PRoot environment on the current evidence.** The no-cluster switch is understood, but the service-start path has not been proven safe in this exact environment. Do not bypass policy with `invoke-rc.d --force`; do not create a synthetic init script or invoke a real start/stop solely to test policy behaviour.

The earlier exact-version APT simulation remains simulation-only: 0 upgrades, 24 new packages, 0 removals. It is not installation approval and does not resolve maintainer-script/service safety. The PGDG package archives remain downloaded/extracted only. No package was installed or configured.

## Explicit non-actions

- No production or validation Supabase database connection, query, write, migration, export or restore was performed in this session.
- No logical backup, encryption, checksum, decryption check, PostgreSQL restore, rollback drill or off-device copy exists.
- No GitHub Actions run, secret change, billing action, paid resource, app source, workflow or deployment was changed.
- `/usr/sbin/policy-rc.d` was preserved unchanged.
- Production remains untouched.

## Gate disposition

- **G-11:** PARTIAL / OPEN / BLOCKED. Backup and isolated PostgreSQL 17 restore evidence still absent.
- **B2F:** NOT SEALED.
- **B2G:** BLOCKED.
- **M5:** NOT ACCEPTED.
- **PR #12:** retain OPEN / DRAFT / UNMERGED; do not merge as part of this session.

## Next bounded direction

Stop further package-script experiments in this PRoot environment. Record this as an environment safety limitation and assess a different zero-cost, isolated PostgreSQL 17 restore route. Any alternative must preserve production read-only status, avoid paid services and avoid unapproved GitHub Actions usage. Before any production logical export, confirm the exact read-only export scope, secure local storage, encryption/checksum method, exclusions (including managed Auth/Storage/platform assets), and an independent restore destination. Do not claim backup/restore completion until actual evidence exists.

## Handover

The next senior should begin from this report and the updated project-control files. Do not repeat the already answered helper/package-script inspection. Do not install PostgreSQL 17 in this PRoot environment unless new evidence establishes a safe service policy and rollback path, followed by a separate explicit owner approval.
