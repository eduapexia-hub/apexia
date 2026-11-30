# Senior Session 62 — G-11 Termux/Ubuntu history reconciliation and route freeze

**Date:** 2026-11-30 (Asia/Kolkata)  
**Role:** Senior / sole developer  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/m5-b2f-acceptance-2026-11-29`  
**Workstream:** M5 → B2 → B2F → G-11 / B2F-BACKUP-001  
**Scope:** Corrective continuity audit of the already-completed Android Termux + Ubuntu PRoot work; reconcile Sessions 49–54 and 61; record owner instruction to prevent repeated terminal onboarding and unsafe re-proposals. Documentation/control records only.

## 1. Owner request and correction

Owner asked that the entire existing Termux/Android/Ubuntu history and previous senior decision be made explicit in GitHub so future agents do not restart terminal setup or repeat package experiments. Owner reports spending more than one day on the environment and rigorous terminal work, and says a previous senior directed that the Termux installation approach be skipped permanently.

The repository supports the key continuity concern: Sessions 49–52 already document substantial Android/Termux setup, Ubuntu PRoot setup, PGDG configuration, APT simulations, package downloads/extractions, PostgreSQL maintainer-script inspection and a final safety decision. Session 54 explicitly says not to repeat PRoot package experiments rejected in Session 52 and says not to send the owner back to Codespaces or PRoot installation. The owner reports that this consumed more than one day; this is retained as owner-reported effort, not independently time-measured.

**Correction to Session 61:** Session 61 proposed `apt-get -s install --no-install-recommends postgresql-client-17` as a new owner step. That recommendation failed to reconcile the prior Termux investigation and is withdrawn. The owner must NOT be asked to rerun it.

## 2. Recovered Android / Termux / Ubuntu environment — already performed

Session 49 records the following owner-provided environment and completed setup:
- Android 16, Nothing A001, ARM64/aarch64.
- Termux F-Droid `0.119.0-beta.3`; existing Termux package environment and third-party mirror `https://termux.niranjan.co/termux-main` recorded as a provenance/security consideration.
- Approximately 98 GB free storage at inspection.
- `proot-distro` 5.10.3 installed.
- Ubuntu 24.04.5 LTS ARM64 installed and successfully entered using `proot-distro login ubuntu`.
- Ubuntu ports APT sources refreshed; ca-certificates, curl, GnuPG and OpenSSL installed.
- PGDG signing key fingerprint checked in the original terminal work and signed `noble-pgdg` source configured.
- PostgreSQL 17.12 ARM64 packages discovered in PGDG; native Termux repository had PostgreSQL 18.7 only, not the required PG17 package.
- General package upgrades were deliberately avoided.

Do not reinstall Termux, PRoot-Distro or Ubuntu; do not recreate the Ubuntu environment; do not repeat package-source/key setup or basic diagnostics. Treat the existing environment as owner work already completed. Its current live state has not been re-probed by this session; do not assume packages/files are still present without a narrowly justified read-only check.

## 3. Exact prior PG17 package investigation and safety decision

### Session 49
- Initial PostgreSQL 17 server/client simulations proposed four core-library upgrades, full systemd and additional service components; not executed.
- A second `--no-upgrade --no-install-recommends` simulation still proposed the same four upgrades, systemd and 32 new packages; not executed.
- No PostgreSQL 17 or 18 package installed.

### Session 50
- Owner supplied installed versions: libc6/libc-bin `2.39-0ubuntu8.9`, libsystemd0/libudev1 `255.4-1ubuntu8.18`.
- Exact-version-pinned simulation for PG17.12 server+client and standalone sysusers/tmpfiles returned **0 upgraded / 24 newly installed / 0 removed / 0 not upgraded**. Simulation only.
- Downloaded/extracted `postgresql-common` package scripts; reviewed postinst. It creates `/etc/postgresql-common/createcluster.conf`; no installation.
- Version-specific PG17 package auto-cluster creation and safe service suppression were still unresolved.

### Session 51
- Downloaded/extracted package scripts and helper code without installing.
- `create_main_cluster=off` suppresses automatic cluster creation, but helper `configure_version()` still calls `invoke-rc.d postgresql start 17`.
- PostgreSQL 17 `prerm` attempts stop; purge path can delete cluster data and is not an acceptable rollback.
- Existing `/usr/sbin/policy-rc.d` was executable and contained `exit 101`; `/run/systemd/system` absent. No package installation or service/cluster creation.

### Session 52 — decisive safety boundary
- Non-executing `invoke-rc.d --query --disclose-deny postgresql start 17` returned 101 but also reported missing `/etc/init.d/postgresql` and unknown runlevel; it did not prove the real maintainer-script service path would be safely blocked.
- **Explicit senior decision:** do not install PostgreSQL 17 in this PRoot environment on current evidence; stop further package-script experiments in this environment; assess a different zero-cost isolated PG17 restore route. Do not bypass policy, fabricate init scripts or test a real service start/stop.
- This decision was made because the service-start path and rollback boundary could not be proven safe, not because the Android/Ubuntu environment had never been set up.

### Session 54 — repeated-work prevention
- Owner reported GitHub Support confirmed recurring Android Codespaces blank setup; do not retry Codespaces/JupyterLab/browser variants.
- Session 54 explicitly directs: do not repeat the Android PRoot PostgreSQL package experiments rejected in Session 52; no PRoot PostgreSQL install.
- The chosen design direction at that time was a split staging/ephemeral hosted PG17 restore route, still subject to verified $0 compute/storage controls, encryption, independent retention and exact export gates. No workflow or resource was created.

## 4. Session 61 generic client-only simulation output — rejected

A Library file `Pasted text.txt` contains the output of:
```bash
apt-get -s install --no-install-recommends postgresql-client-17
```
The recorded simulation proposed:
- **4 upgraded, 71 newly installed, 0 removed**.
- Core upgrades: `libc6`, `libc-bin`, `libsystemd0`, `libudev1`.
- PostgreSQL server package `postgresql-17` in addition to `postgresql-client-17`.
- Full `systemd`, `systemd-resolved`, `systemd-timesyncd`, cron, DBus, networkd-dispatcher and other service components.
- `libpq5 19.0`.

This is **not** a client-only package plan and violates the already-recorded no-server/no-service/core-upgrade safety criteria. It is a simulation only; it did not install packages. It must not be executed. This output is an additional reason to reject Session 61's generic command, not a reason to reopen the PRoot investigation.

The prior pinned 0-upgrade/24-package Session 50 simulation is not installation approval and does not override Session 52's service-policy decision. It included PostgreSQL server and client packages and did not establish safe service startup. Do not conflate that simulation with a safe client-only installation.

## 5. Standing instruction for all future agents

1. **Do not ask the owner to install/reinstall Termux, PRoot-Distro, Ubuntu, package sources, signing keys or baseline utilities.** Those steps are already documented as completed.
2. **Do not ask the owner to reopen Termux/Ubuntu or rerun any prior package simulation, package-script inspection, service-policy probe or Codespaces setup.**
3. **Do not install PostgreSQL server/client or start/stop/create a PostgreSQL service/cluster inside this PRoot environment.** The PG17 server-install route is discontinued on current evidence.
4. **Do not rerun Session 61's generic `apt-get -s install --no-install-recommends postgresql-client-17` command.** Its captured output includes the server, systemd/service components and four core upgrades.
5. If a future senior believes Android/Termux must be revisited, first read Sessions 49, 50, 51, 52, 54 and this Session 62 report, plus the matching current control records. Identify materially new evidence that resolves the specific service-policy/rollback issue. Present a distinct alternative and risk analysis; obtain explicit owner approval before any new terminal action. No repeat of already completed setup.
6. A separately justified client-only binary extraction/portable client concept may be researched off-device or from existing downloaded package artifacts, but no APT install or DB connection is approved by this note. Any such proposal must prove that it does not pull/install a server, alter core libraries, invoke service scripts or expose credentials, and must not use the PRoot server path as a restore environment.
7. Prefer the previously documented split route (private encrypted staging plus an ephemeral PostgreSQL 17 restore engine) only if every no-cost, quota, hard-stop, encryption, retention and isolated-restore gate is independently proven. GitHub Actions must remain unused until no-cost eligibility is verified. Do not create paid resources or payment methods.
8. Reduce owner workload. Do not ask for an action if the evidence is already in the Library or repository.

## 6. Current G-11 status and non-actions

- Termux/Ubuntu setup: ALREADY PERFORMED; no reinstall requested.
- PostgreSQL 17 install in PRoot: NOT PERFORMED; server-install route discontinued on current evidence.
- PostgreSQL 17 service/cluster: NOT CREATED / NOT STARTED.
- Latest generic client-only simulation: REJECTED; simulation only; 4 upgrades / 71 new / 0 removed, including server/systemd/service components.
- Production and validation Supabase: untouched by this session; no DB connection, row read, export or write.
- No encryption of project data, checksum, Box upload, restore or rollback.
- No GitHub Actions run, workflow change, billing/payment/secret change, merge or deployment.

G-11 remains PARTIAL / OPEN / BLOCKED; B2F-BACKUP-001 OPEN / CRITICAL; B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.

## 7. Next action for the next senior — no owner terminal action

Continue repository-level design and research using existing evidence. Reconcile the split hosted restore route against the existing $0 Actions budget screenshot (which displays Actions $0.00 / Usage blocked), free included quota, Box encrypted retention constraints, Supabase Free staging limits and the already approved manifest. Do not trigger compute or ask the owner to reopen Termux. If no fully zero-cost, independent-retention route can be proven, keep G-11 blocked and present the smallest real blocker rather than restarting terminal work.

## 8. Sources and evidence

Repository reports:
- `docs/project-control/session-reports/SESSION-2026-11-30-49-senior-B2F-android-Termux-G11-investigation.md`
- `docs/project-control/session-reports/SESSION-2026-11-30-50-senior-B2F-android-PostgreSQL17-install-safety.md`
- `docs/project-control/session-reports/SESSION-2026-11-30-51-senior-B2F-android-PostgreSQL17-package-script-safety.md`
- `docs/project-control/session-reports/SESSION-2026-11-30-52-senior-B2F-G11-PRoot-service-policy-safety-boundary.md`
- `docs/project-control/session-reports/SESSION-2026-11-30-54-senior-B2F-G11-mobile-constraint-and-split-staging-plan.md`
- `docs/project-control/session-reports/SESSION-2026-11-30-61-senior-B2F-G11-client-only-export-and-crypto-rehearsal.md`
- Library source `Pasted text.txt` (APT simulation output; no secrets).
- Library operating protocol `ApexJobMasterGPT.md` v2.0.

No production or validation system was changed. No package was installed. No Actions workflow was run.
