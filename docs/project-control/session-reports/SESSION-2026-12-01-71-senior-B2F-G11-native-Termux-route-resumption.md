# Senior Session 71 — Native Termux route resumed; PostgreSQL 17 toolchain investigation

**Date:** 2026-12-01 (Asia/Kolkata)  
**Role:** Senior / sole developer  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/m5-b2f-acceptance-2026-11-29`  
**Starting PR #12 head:** `a23004c0954fe97d34c7b5b8ff1e1f1e63457237` (verified through GitHub PR metadata)  
**Workstream:** M5 → B2 → B2F → G-11 / B2F-BACKUP-001  
**Disposition:** Native Termux environment recovered successfully; native repository exposes PostgreSQL 18.7 only. PostgreSQL 17 native build feasibility is under investigation. No package installed and no database accessed.

## 1. Request and operating constraints

Owner requested that the complete route changes, failed/rejected options, reasons and constraints be written into GitHub before continuing Termux setup. The project master protocol `ApexJobMasterGPT.md` was read from the Library. Its mandatory continuity rules apply: preserve history, use evidence-backed status, update the project-control centre and append-only session archive, verify GitHub visibility, and never claim a test or completion without evidence.

Standing constraints retained:
- Strict $0 total spend; no paid tiers, trials, payment methods, billing activation or usage that could incur charges.
- Android phone is the owner's only working device; minimize owner commands, screenshots and raw-output interpretation.
- Production and validation Supabase databases remain protected. No production connection, credentials, export or data transfer to any third-party runtime without separate privacy review and explicit owner approval.
- No secrets, service-role keys, database URLs, VAPID private keys or encryption-key values in chat, terminal output, repository, report or Box.
- GitHub Actions remains blocked by the owner's hard $0 usage stop; do not run or bypass it.
- Codespaces setup has repeatedly failed; do not retry.
- Both Supabase Free project slots are occupied; do not create, pause, reset, delete or repurpose a project.
- Existing Neon rehearsal remains synthetic-only and does not prove Supabase full-project recovery.
- Box is a private ciphertext-retention candidate, not immutable storage; no binary backup has been uploaded.
- G-11, B2F, B2G and M5 remain open/not accepted as previously recorded.

## 2. Previous route history — do not repeat these experiments

### Ubuntu/PRoot PostgreSQL 17 route — discontinued

The owner already has Termux F-Droid and Ubuntu 24.04.5 LTS ARM64 installed through PRoot. Sessions 49–52 and 62 record extensive PGDG setup, package simulations and maintainer-script review. Session 52 explicitly rejected installing PostgreSQL 17 in that PRoot environment because the package helper still requests `invoke-rc.d postgresql start 17`; the existing `policy-rc.d` return 101 was confounded by missing init script/runlevel and did not prove safe service suppression or rollback. Session 62 also withdrew a generic client-only APT simulation after it proposed 4 upgrades / 71 new packages, including PostgreSQL server, systemd, cron, DBus and core-library upgrades. **Do not resume PRoot package installation, repeat those simulations, or remove Ubuntu.** Historical records remain authoritative for that specific PRoot route.

### Colab — blocked

Owner ran the committed sanitized diagnostic. Result was `BLOCKED`: supported architecture, 107.6 GiB free disk and GPG passed; `pg_dump`, `pg_restore` and `psql` were absent. Do not install packages or attempt policy workarounds in Colab.

### Google Cloud Shell — candidate, awkward on mobile

Session 70 selected Cloud Shell as a potential free interactive Linux environment. Owner opened it on Android; shell diagnostics showed Ubuntu Noble 24.04, x86_64, about 4.2 GB free disk, sudo, GPG and PostgreSQL 17.11 package candidate. The user struggled to view/download the generated diagnostic report on mobile. No production data or credentials were sent. Cloud Shell remains a possible synthetic-only fallback, but mobile usability is poor and no package installation or database operation occurred.

### GitHub Codespaces / Actions / Supabase / Neon / Box

- Codespaces: setup screen repeatedly stalled; no retry.
- Actions: hard $0 stop; no workflow execution.
- Supabase: production and validation are not disposable restore targets; no new project slot.
- Neon: existing PG17.12 synthetic snapshot/restore rehearsal succeeded but is not pg_dump/pg_restore and not Supabase managed-service recovery.
- Box: private vault/folder structure and documentation exist; no binary backup upload, no immutable retention, no restore proof.

## 3. Native Termux environment — fresh evidence from owner

Owner confirmed the original Termux app and prior environment were still present. Exited Ubuntu using `exit`, returning to native Termux prompt `~ $`. No uninstall, cleanup or changes to Ubuntu were made.

Read-only diagnostics returned:
- Termux F-Droid build: `0.119.0-beta.3`.
- Native prefix: `/data/data/com.termux/files/usr`.
- Home: `/data/data/com.termux/files/home`.
- Architecture: `aarch64`.
- No PostgreSQL package installed; `pg_dump`, `pg_restore` and `psql` are absent.
- Existing package mirror `https://termux.niranjan.co/termux-main` responds successfully.
- `apt-cache policy postgresql` reports candidate `18.7`.
- `pkg search postgresql` lists `libpq 18.7`; no PG17 client package was listed in the returned top results.
- Owner's earlier Ubuntu-side output showed GCC, Clang and Make binaries at the Termux prefix, but native PostgreSQL build dependencies and build viability have not been checked.

Exact read-only checks run:
```sh
echo "=== NATIVE TERMUX CHECK ==="
echo "HOME=$HOME"
echo "PREFIX=$PREFIX"
uname -m
termux-info | head -20
pkg list-installed | grep -i postgres || echo "No PostgreSQL package installed"
for x in pg_dump pg_restore psql; do command -v "$x" || echo "$x not installed"; done

apt-cache policy postgresql
apt-cache show postgresql 2>/dev/null | grep -E '^(Package|Version|Architecture|Depends):' | head -12
pkg search postgresql | head -25
```
The output is owner-supplied and was reviewed in chat. No database or project data was accessed.

## 4. Decision and rationale

**Senior decision D-B2F-G11-013:** Resume investigation in the already-installed *native Termux shell only*, as a distinct route from the explicitly discontinued Ubuntu/PRoot route. Do not install PostgreSQL 18.7. First investigate whether a PostgreSQL 17 client can be built safely and reproducibly for Android ARM64 from upstream source using native Termux tooling.

Why:
- Native Termux is already installed and familiar to the owner; no new provider/account/runtime is needed.
- It avoids the prior PRoot service-start hazard and the mobile Cloud Shell usability problem.
- The repository package candidate is 18.7, while Supabase production/validation are PG17.11/17.12. A newer pg_dump can read older servers, but a dump from a newer major version is not guaranteed to restore to an older major server. Therefore PG18 is not accepted as a production-backup toolchain without a validated PG17 restore compatibility route.
- Building PG17 natively may prove infeasible due Android/Bionic portability, dependency availability, storage, CPU/RAM and Termux packaging constraints. No assumption of success is made.
- Do not install packages, upgrade repositories, compile code, connect to databases or transfer data until the dependency/build plan is researched and the exact next step is bounded and reversible.

This decision does **not** reverse D-B2F-G11-003 for Ubuntu/PRoot; it permits only a separate native-Termux read-only feasibility investigation. Historical decisions remain intact.

## 5. Current blockers and non-actions

Still no proven end-to-end production backup/restore workflow. No PG17 native client, backup file, encryption, Box upload/retrieval, isolated pg_restore rehearsal or rollback proof exists. Supabase Free has no automatic daily backups; database dumps alone do not include Storage object bytes or all managed-service configuration. Value-level secret/PII review remains incomplete.

No PostgreSQL 18 package installation, Termux package update/upgrade, source download, compilation, service startup, DB connection, Supabase/Neon access, production export, encryption, Box upload, Google Cloud resource, billing/payment change, GitHub Actions, Codespaces retry, migration, merge or deployment occurred in this session.

## 6. Next actions for the following senior

1. Research PostgreSQL 17 source-build feasibility on Termux Android/Bionic ARM64 from official PostgreSQL and Termux package sources. Check supported build dependencies, Android-specific patches/configuration, extension/tool requirements and whether the build can produce all three required binaries (`pg_dump`, `pg_restore`, `psql`) without a server.
2. Research whether a reproducible Termux package recipe or maintained PG17 port exists; do not rely on stale unofficial binaries or untrusted APKs.
3. Only if a credible path exists, request a single bounded read-only Termux inventory command (installed compiler/build dependencies, package candidate versions and available storage). Do not ask the owner to interpret raw output; use a concise result file or small response.
4. Produce a dependency/build plan and estimate storage/time before asking to install anything. Reject plans that upgrade core Android/Termux components, install server/services, need root/PRoot, require paid services or cannot be rolled back.
5. First compile/run only against synthetic local data; verify exact tool major version and a full synthetic dump → restore into PG17. No Supabase connection until separate privacy review and explicit owner approval.
6. Reconcile encryption/key custody, value-level redaction, archive size, Box file-size limits and retrieval/integrity test before any production export.
7. If native Termux build proves impractical, report the evidence and compare Cloud Shell as a synthetic-only alternative; do not silently revert to PRoot, Colab, Codespaces or Actions.


## 8. Official-source research after initial repository update — native build caveat

Official PostgreSQL build requirements list GNU make, a C11 compiler, tar plus gzip/bzip2, Flex, Bison and Perl; optional/default features may require Readline, zlib, ICU and OpenSSL. Source: https://www.postgresql.org/docs/current/install-requirements.html and https://www.postgresql.org/docs/current/install-make.html.

The current official Termux package recipe for PostgreSQL contains Android-specific adaptations: unnamed POSIX semaphores (System V semaphores are disabled on Android), a host-built patched `zic` because Android does not support hard links, special linker feature checks, and Android dependency libraries. It also explicitly aborts when `TERMUX_ON_DEVICE_BUILD` is true, with the message that PostgreSQL is not safe for on-device builds. Source: https://github.com/termux/termux-packages/blob/master/packages/postgresql/build.sh (the browsed GitHub view showed an older 18.2 revision; owner-installed package metadata independently reports 18.7). Termux package build documentation describes a host build environment and Android NDK setup; it notes that not all packages can be built on-device: https://github.com/termux/termux-packages/wiki/Build-environment and https://github.com/termux/termux-packages/wiki/Building-packages.

**Implication:** do not clone the Termux packaging repository and run its build script on the phone; the PostgreSQL recipe deliberately rejects on-device builds and expects host-build tooling. A manual upstream PostgreSQL 17 compile directly inside Termux is not yet proven and would need a separately researched Android compatibility patch/configuration plan. This makes the native build route uncertain and potentially impractical, but not yet conclusively impossible. No source archive was downloaded and no build was attempted.

Sources reviewed: PostgreSQL build requirements; Termux official package recipe; Termux official build-environment/building-packages documentation. All source-based statements in this addendum are qualified to the browsed revision/date.

## 9. Revised immediate next step

Before any installation or compilation, perform one consolidated **read-only native Termux dependency inventory**: report presence/version of `clang`, `gcc`, `make`, `flex`, `bison`, `perl`, `pkg-config`, `tar`, `bzip2`, `readline`, `zlib`, `icu`, `openssl`, `libxml2`, and free HOME storage. No `pkg update`, `pkg upgrade`, package install, source download, compile, service start or DB connection. Use the output only to decide if a minimal synthetic build feasibility test is sensible. If key Android compatibility requirements cannot be satisfied without unsupported build-system modifications or large/risky package changes, stop the native route and document it as impractical.


## 10. Exact status at session end

- Native Termux shell: REACHED / READ-ONLY INSPECTED.
- Termux PostgreSQL package candidate: 18.7 only; NOT INSTALLED.
- PostgreSQL 17 native build feasibility: NOT YET ESTABLISHED.
- Ubuntu/PRoot PG17 route: DISCONTINUED; do not repeat.
- Colab PG17 route: BLOCKED; do not repeat.
- Cloud Shell: candidate only; mobile usability poor; no install/data.
- G-11: PARTIAL / OPEN / BLOCKED — NOT SEALED.
- B2F: NOT SEALED.
- B2G: BLOCKED.
- M5: NOT ACCEPTED.
- PR #12: OPEN / DRAFT / UNMERGED; PR #13 remains separate / OPEN / DRAFT / UNMERGED.
- Production and validation Supabase: untouched in this session.
- Start SHA: `a23004c0954fe97d34c7b5b8ff1e1f1e63457237`.
- End SHA after Session 71 documentation updates: `122114309d85df3f5a9183e89adf8755d5f750d6` (verified commit created for the G-11 work-register update; final branch head is subject to PR metadata recheck).


## 10. Owner-run native Termux dependency inventory — result

Owner executed the consolidated read-only command in native Termux. Findings: aarch64; clang/gcc/make/pkg-config/tar/bzip2/gzip present; flex/bison/perl missing; pkg-config reports Readline 8.2, zlib 1.3.1, ICU not detected, OpenSSL 3.6.5, libxml2 2.15.4. `df -h "$HOME"` reported 227G total / 129G used / 98G available on the underlying device filesystem; this is not a measured Termux app quota or build-size guarantee. No compiler versions were queried; no packages installed or updated.

## 11. PostgreSQL 17 upstream build requirements — research result and route disposition

PostgreSQL 17 documentation lists GNU make, a C compiler, tar plus gzip/bzip2, Flex 2.5.35+, Bison 2.3+ and Perl 5.14+ as required build tools. The owner's inventory lacks Flex, Bison and Perl. ICU is enabled by default but can be disabled with `--without-icu`, which removes ICU collation support. Readline can be disabled, but zlib should be retained because disabling it removes compressed archive support needed by pg_dump/pg_restore. Sources: https://www.postgresql.org/docs/17/install-requirements.html ; https://www.postgresql.org/docs/17/install-make.html.

The official Termux PostgreSQL recipe uses Android-specific build settings, a host-built patched `zic` (Android does not support the ordinary hard-link behavior), unnamed POSIX semaphores and explicitly aborts on-device builds as unsafe. The Termux build guide describes host/NDK requirements and says not all packages can be built on-device. Sources: https://github.com/termux/termux-packages/blob/master/packages/postgresql/build.sh ; https://github.com/termux/termux-packages/wiki/build-environment.

**Route decision:** Native Termux direct PG17 build is rejected as the current supported/reproducible G-11 toolchain route. This does not claim that no expert could ever port PG17 to Android; it means the supported Termux route requires host-build machinery and platform adaptations not present/approved on the owner's phone. Do not install Flex/Bison/Perl, clone the Termux build system, download PostgreSQL source or attempt manual compilation on-device.

**Next candidate:** Re-evaluate the existing Google Cloud Shell for synthetic-only PG17 client verification. Earlier owner-observed environment had Ubuntu Noble x86_64, sudo and a PG17.11 package candidate. First confirm a no-project/no-billing path and mobile usability. No production data or credentials may be used there without separate privacy review and explicit owner approval.

**No action occurred:** no Termux package install/update, source download, build, service, DB connection, export, encryption, Box transfer, cloud resource creation, billing or production-data movement.
