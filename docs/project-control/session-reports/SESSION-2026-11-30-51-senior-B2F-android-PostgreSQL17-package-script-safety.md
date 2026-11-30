# Senior Session 51 — Android PostgreSQL 17 package-script and install-safety review

**Date:** 2026-11-30  
**Workstream:** B2F / G-11 backup and recovery feasibility  
**Role:** Senior project controller / developer  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/m5-b2f-acceptance-2026-11-29`  
**Starting branch HEAD:** `64d078211a593c17e61c71289543e1eddb9aac07`  
**PR:** [#12](https://github.com/eduapexia-hub/apexia/pull/12), verified OPEN / DRAFT / UNMERGED; base `senior/m5-b2f-supabase-audit-2026-11-29`.  
**Environment:** Owner-operated Android / Termux / Ubuntu 24.04.5 PRoot ARM64. Commands were run by the owner; this agent reviewed supplied terminal output and inspected GitHub records.

## 1. Instruction and scope

Owner requested that all findings and progress from the Termux PostgreSQL 17 safety investigation be recorded in the GitHub project-control centre and session archive before continuing the pending dependency check.

Scope was documentation-only on the existing candidate branch. No package installation, cluster creation, service start/stop, database connection, Supabase operation, backup, restore, deployment, workflow, secret, billing or application-source change was authorised or performed.

## 2. Context recovered

- Read the master governance prompt `ApexJobMasterGPT.md` Version 2.0 from the Library.
- Recovered the candidate branch's current-state, blockers, session log, acceptance gates and session-report archive index.
- Verified PR #12 is OPEN / DRAFT / UNMERGED; head branch is this candidate branch at starting SHA `64d078211a593c17e61c71289543e1eddb9aac07`.
- Session 50's preceding checkpoint recorded the 0-upgrade constrained simulation and required inspection of the PG17-specific scripts before install.

## 3. Android/Ubuntu package investigation and evidence

### 3.1 Download-only package retrieval

The owner successfully ran `apt-get download` for:
- `postgresql-17 17.12-1.pgdg24.04+1` (16.5 MB);
- `postgresql-client-common 297.pgdg24.04+1` (49.0 kB).

The matching `postgresql-common 297.pgdg24.04+1` package had been downloaded in the preceding session. Packages were extracted under `/tmp/pg17-control`, `/tmp/pgcommon-inspect` and `/tmp/pgclientcommon-inspect` for inspection only. No `dpkg -i`, `apt install`, package configuration or package removal was run.

### 3.2 PostgreSQL 17 package scripts

Inspected extracted `postgresql-17` maintainer scripts:
- `postinst` calls `configure_version` from `/usr/share/postgresql-common/maintscripts-functions`.
- `preinst` only performs the catalog-version compatibility check when upgrading an existing package.
- `prerm` sources the helper and always calls `stop_version 17`; on `remove`, it also calls `remove_version 17`.
- `postrm` only enters the cluster purge function for `purge`. That function may call `pg_dropcluster --stop-server`; its fallback can recursively remove data directories, configuration and logs.

**Rollback implication:** never use `apt purge` / `dpkg --purge` as a shortcut. Ordinary removal still attempts to stop PostgreSQL. No rollback operation has occurred.

### 3.3 Automatic cluster creation and service start

Located the helper in the extracted `postgresql-client-common` package:
`/tmp/pgclientcommon-inspect/usr/share/postgresql-common/maintscripts-functions`.

The inspected helper code shows:
- `create_main_cluster()` skips if a prior package version was configured, if any cluster already exists, or if this is not the newest installed major.
- It then reads:
  `pg_conftool /etc/postgresql-common/createcluster.conf show -bs create_main_cluster`.
- If the effective value is `off`, it returns without calling `pg_createcluster`.
- Otherwise it may run `pg_createcluster -u postgres --no-status 17 main`.
- Importantly, `configure_version()` continues after the cluster-creation function and calls `invoke-rc.d postgresql start 17`. Therefore, the cluster-creation switch does not itself disable service startup.

The packaged template at `/usr/share/postgresql-common/createcluster.conf` documents `create_main_cluster` and `start_conf`; the former is commented in the template. The current live config `/etc/postgresql-common/createcluster.conf` did not exist at inspection time, nor did `/etc/postgresql-common/createcluster.d`.

The preceding Session 50 inspection established that `postgresql-common` postinst generates `/etc/postgresql-common/createcluster.conf` using `ucf`, and invokes standalone sysusers/tmpfiles helpers. The exact safe preconfiguration and ucf behaviour/order relative to PostgreSQL 17 postinst has **not yet been proven**. Do not assume that merely creating the file before one combined APT install is sufficient until this is checked.

### 3.4 Service-start protection state

Owner-provided terminal output confirmed:
- `/usr/sbin/policy-rc.d` exists, mode `-rwxr-xr-x`, and contains:
  `#!/bin/sh`
  `exit 101`
- `/run/systemd/system` is absent.

The file was not modified. This is evidence of the current guard state, not yet proof of every package maintainer-script service path. Preserve and reverify it immediately before any approved installation.

## 4. APT simulation and dependencies

The owner reran the exact constrained simulation:

```bash
apt-get -s --no-install-recommends install postgresql-17 postgresql-client-17 systemd-standalone-sysusers systemd-standalone-tmpfiles libc6=2.39-0ubuntu8.9 libc-bin=2.39-0ubuntu8.9 libsystemd0=255.4-1ubuntu8.18 libudev1=255.4-1ubuntu8.18
```

Reported result:
- **0 upgraded**
- **24 newly installed**
- **0 removed**
- **0 not upgraded**

The simulation keeps the pinned installed versions of `libc6`, `libc-bin`, `libsystemd0` and `libudev1`; it proposes standalone sysusers/tmpfiles rather than full systemd. This was a simulation only.

A subsequent `dpkg-query` for `systemd-standalone-sysusers`, `systemd-standalone-tmpfiles` and `libpq5` returned no output, consistent with none being installed at that time.

`apt-cache depends` showed both `postgresql-client-17` and `postgresql-17` depend on `libpq5`. The APT simulation selects `libpq5 19.0-2.pgdg24.04+1`. This is a required dependency candidate, not an accidental recommendation, but its package version constraints and ABI compatibility with PG17 have not yet been independently assessed.

## 5. Current verification matrix

| Item | Result | Qualification |
|---|---|---|
| Exact PG17.12 package candidate | VERIFIED | PGDG ARM64 candidate; download only |
| Matching common packages | VERIFIED | Version 297.pgdg24.04+1 downloaded/extracted |
| PG17 postinst/preinst/prerm/postrm inspected | VERIFIED | Source-level package script inspection |
| Supported automatic-cluster skip | VERIFIED IN SCRIPT | `create_main_cluster=off` |
| Safe configuration preseed / ucf ordering | OPEN | Must inspect postinst, ucf behaviour and package order |
| Service-start call exists | VERIFIED | `invoke-rc.d postgresql start 17` remains in helper |
| Current policy-rc.d returns 101 | VERIFIED FROM OWNER OUTPUT | Must preserve/reverify before install |
| systemd runtime directory absent | VERIFIED FROM OWNER OUTPUT | Current PRoot state only |
| No existing createcluster config/include dir | VERIFIED FROM OWNER OUTPUT | At inspection time |
| Removal/purge data risk | VERIFIED IN SCRIPT | Purge can delete cluster data; ordinary removal attempts stop |
| Exact APT simulation | PASS AS SIMULATION | 0 upgrades / 24 new / 0 removed; not install approval |
| libpq5 version constraint/ABI | OPEN | Candidate 19.0; inspect package metadata |
| PostgreSQL installed / cluster / service | NOT DONE | No installation or cluster creation |
| Production export / encrypted copy / restore / rollback | NOT DONE | G-11 evidence still absent |

## 6. Decisions and safety boundaries

1. Do not install PostgreSQL yet.
2. Do not run any production dump or connect to production until the isolated PG17 environment and safe backup workflow are established and separately authorised.
3. Keep production Supabase untouched; no Supabase production or validation connection was made in this session.
4. Do not modify or remove `/usr/sbin/policy-rc.d`.
5. Do not use purge as rollback. If installation is later approved, retain package/data and design a specific reversible recovery plan before installation.
6. No paid service, compute upgrade, Supabase branch/project, GitHub Actions run, secret change or billing action.
7. The 0-upgrade simulation is promising but not sufficient to authorise installation.
8. G-11 remains PARTIAL / OPEN / BLOCKED; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.

## 7. Project-control files updated

Documentation-only updates on `senior/m5-b2f-acceptance-2026-11-29`:
- `docs/project-control/CURRENT_STATE.md`
- `docs/project-control/BLOCKERS.md`
- `docs/project-control/SESSION_LOG.md`
- `docs/project-control/ACCEPTANCE_GATES.md`
- `docs/project-control/session-reports/README.md`
- this new report.

No application source, migrations, Supabase config, workflows, secrets, canonical datasets, production or validation resources were changed.

## 8. Exact next action for the next session

First run the pending read-only dependency metadata check:

```bash
apt-cache show postgresql-client-17 postgresql-17 libpq5 | grep -E '^(Package|Version|Depends|Breaks|Conflicts):'
```

Then:
1. Inspect the standalone sysusers/tmpfiles package maintainer scripts (download/extract only if needed).
2. Inspect the complete `postgresql-common` postinst and its `ucf` invocation/config defaults. Establish a tested ordering or supported preseed that guarantees `create_main_cluster=off` is effective before PostgreSQL 17 `postinst`.
3. Verify all service-start paths remain blocked with the preserved policy; inspect `invoke-rc.d`/init script behaviour in this PRoot environment.
4. Re-run exact APT simulation after any proposed changes and confirm 0 upgrades, 0 removals, no full systemd.
5. Present the precise package install plan, safeguards, rollback limitations and residual risks to the owner. Request a separate explicit approval before installation.
6. After any approved install, verify no cluster exists and no service started before attempting any manual isolated cluster setup.

Stop if safe no-cluster preconfiguration, service suppression, or rollback boundaries cannot be demonstrated. Do not improvise a maintainer-script bypass.

## 9. Session end status

- **Work performed:** package download/extraction and script/configuration/dependency inspection, plus GitHub documentation updates.
- **Installation:** NOT PERFORMED.
- **Database access/export:** NOT PERFORMED.
- **Backup/encryption/restore/rollback:** NOT PERFORMED.
- **Production changes:** NONE.
- **G-11:** PARTIAL / OPEN / BLOCKED.
- **B2F:** NOT SEALED.
- **B2G:** BLOCKED.
- **M5:** NOT ACCEPTED.
- **PR #12:** OPEN / DRAFT / UNMERGED.
