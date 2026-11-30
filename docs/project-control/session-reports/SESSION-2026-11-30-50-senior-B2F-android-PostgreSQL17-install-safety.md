# Senior Session 50 — B2F Android PostgreSQL 17 installation-safety investigation

**Date:** 2026-11-30  
**Workstream:** B2F / G-11 backup and isolated restore feasibility  
**Role:** Senior project-controller  
**Repository:** `eduapexia-hub/apexia`  
**Working branch:** `senior/m5-b2f-acceptance-2026-11-29`  
**Starting branch HEAD (verified from PR #12):** `b0a4397cf3dea776b12092c7c7bef4b5afb87109`  
**PR:** [#12 — B2F validation persistence foundation and production security remediation design](https://github.com/eduapexia-hub/apexia/pull/12), OPEN / DRAFT / UNMERGED  
**Scope:** Documentation and safe local package investigation only. No PostgreSQL installation, database cluster, service, production/validation database access, dump or restore.

## 1. Governance and recovery

Re-read the Library copy of `ApexJobMasterGPT.md` (Version 2.0 consolidated), including the senior end-of-session procedure and durable continuity requirements. Recovered Session 49 and the live candidate PR/branch state. The master protocol requires a separately dated report for this session, an archive-index entry, and relevant project-control updates committed and verified on GitHub. No junior task was assigned; this is senior-owned G-11 investigation.

PR #12 was verified OPEN, DRAFT and UNMERGED, based on `senior/m5-b2f-supabase-audit-2026-11-29`, with candidate head `b0a4397cf3dea776b12092c7c7bef4b5afb87109`. No merge, rebase, force-push, deployment or canonical development-branch update was performed.

## 2. Owner constraints and G-11 authorization boundary

The owner has Android-only access and requires a genuinely zero-cost path. Existing authorization is limited to a read-only production logical export, encryption/checksum, isolated PostgreSQL 17 restore and rollback drill. It does not authorize production restore, production writes/DDL, pausing production, paid services, GitHub Actions spend, or sharing secrets/passwords/private keys/passphrases/connection strings in chat.

G-11 remains open until there is a trusted application-schema dump, encryption and checksum evidence, local decryption/integrity verification, isolated PostgreSQL 17 restore, documented rollback drill and encrypted off-device retained copy. Tool installation alone does not pass G-11.

## 3. Session 49 environment carried forward

The owner has Termux on Android 16 / ARM64 and Ubuntu 24.04.5 LTS running under PRoot. The Ubuntu environment has official Ubuntu ports sources and a configured signed PGDG `noble-pgdg` source. The PGDG ARM64 package index offers PostgreSQL 17.12. Termux's native repository offers PostgreSQL 18.7 only; PostgreSQL 18 is not an acceptable substitute for the PostgreSQL 17 restore target.

PostgreSQL server/client packages are still NOT INSTALLED. No PostgreSQL service or database cluster exists from this investigation. The existing `/usr/sbin/policy-rc.d` is executable and contains `#!/bin/sh\nexit 101`; it must be preserved.

## 4. New package simulation evidence

The owner ran this simulation:

```bash
apt-get -s --no-upgrade --no-install-recommends install postgresql-17 postgresql-client-17 systemd-standalone-sysusers systemd-standalone-tmpfiles
```

Result: **4 upgrades, 24 new packages, 0 removals**. It still proposed upgrades to `libc6`, `libc-bin`, `libsystemd0` and `libudev1`; therefore it was not safe to execute as written.

The installed versions were then queried read-only:

- `libc6`: `2.39-0ubuntu8.9`
- `libc-bin`: `2.39-0ubuntu8.9`
- `libsystemd0`: `255.4-1ubuntu8.18`
- `libudev1`: `255.4-1ubuntu8.18`

The owner next ran an exact-version-constrained simulation:

```bash
apt-get -s --no-install-recommends install postgresql-17 postgresql-client-17 systemd-standalone-sysusers systemd-standalone-tmpfiles libc6=2.39-0ubuntu8.9 libc-bin=2.39-0ubuntu8.9 libsystemd0=255.4-1ubuntu8.18 libudev1=255.4-1ubuntu8.18
```

Result: **0 upgraded, 24 newly installed, 0 to remove, 0 not upgraded**. The simulated package set includes PostgreSQL server/client `17.12-1.pgdg24.04+1`, standalone sysusers/tmpfiles, and dependencies; it does not propose the full `systemd` package. This is a promising candidate plan, not installation approval. The simulation did not execute package scripts and does not prove PRoot runtime compatibility.

## 5. Package-script safety investigation

The owner downloaded (without installing) `postgresql-common` version `297.pgdg24.04+1` (108 kB), extracted its control scripts into `/tmp/pgcommon-control`, and supplied the complete `postinst` script.

Findings from the inspected script:

- On configure, it calls `setup_createclusterconf`, which writes `/etc/postgresql-common/createcluster.conf` from the debconf template via `ucf`. The file did not exist before package installation.
- It invokes `systemd-sysusers` and `systemd-tmpfiles` to prepare system resources.
- Its SysV path calls `invoke-rc.d --skip-systemd-native postgresql start` when `/etc/init.d/postgresql` is executable and `DPKG_ROOT` is unset. Existing `policy-rc.d` returning 101 is intended to block this normal service-start path; preserve and verify it before/after installation.
- Its systemd path only calls `deb-systemd-invoke start postgresql.service` when `/run/systemd/system` exists. It also performs helper enable/state operations and may reload systemd only when that runtime directory exists.
- This `postgresql-common` script does not itself directly call `pg_createcluster`. That does not prove the version-specific `postgresql-17` postinst will not create a default cluster. Automatic cluster creation remains unverified.
- The createcluster configuration file's absence is not a safeguard: package configure creates it. A deliberate, verified setting must be applied before the PostgreSQL 17 package configures, or another package-supported mechanism must be established. Do not guess a config key/value without inspecting the actual installed template and version-specific scripts.
- No changes were made to `policy-rc.d`, cluster configuration or package state.

## 6. Exact state at end of Session 50

- PostgreSQL `postgresql-17` and `postgresql-client-17`: **NOT INSTALLED**.
- The exact-version-constrained package plan: simulation only; **NOT EXECUTED**.
- Downloaded `postgresql-common` .deb and extracted control scripts: present in the Ubuntu PRoot environment; no package installation.
- `/etc/postgresql-common/createcluster.conf`: absent at inspection time; package postinst is expected to generate it on configure.
- `/usr/sbin/policy-rc.d`: existing executable, content `exit 101`; unchanged.
- PostgreSQL cluster/service: NOT CREATED / NOT STARTED.
- Production and validation Supabase: untouched; no connections, export, dump, database changes or restore.
- GitHub Actions: no workflow run started.
- Secrets: not read or changed.
- Billing/paid resources: none created or enabled.
- Backup artifact, encryption, checksum, decryption, isolated restore, rollback drill and off-device retention: NOT PERFORMED.

## 7. Gate and milestone disposition

G-11 remains **PARTIAL / OPEN / BLOCKED**. This session improved installation feasibility evidence but did not create backup/restore evidence. G-09 and G-10 retain their previously recorded bounded statuses; no application regression was run. G-12 remains PARTIAL; G-13 remains NOT ACCEPTED. **B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.** Production remains untouched.

## 8. Next action — exact resume point

The owner has NOT run the previously proposed command:

```bash
apt-get download postgresql-17
```

Resume at the existing Ubuntu PRoot prompt (`root@localhost:~#`). Ask the owner to run that download-only command. It must not install anything. Then inspect the downloaded `postgresql-17` package's control scripts, especially `postinst`, `preinst`, and any helper scripts, to establish whether it automatically invokes `pg_createcluster` / creates a default cluster.

Also inspect the exact `createcluster.conf` template and relevant debconf defaults before proposing any setting. Preserve the existing `policy-rc.d`. Only after both automatic-cluster and service-start paths are understood should a fresh exact-version-constrained install simulation be considered. Do not install until the complete package plan and PRoot-specific manual startup approach are reviewed. If a safe install cannot be proven without risky package changes, stop and record the blocker rather than forcing it.

## 9. Repository changes

This session changes project-control documentation and adds this report only. No application source, canonical data, SQL migration, Supabase configuration, database, secret, workflow, deployment or production resource was changed.
