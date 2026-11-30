# Senior Session 49 — Android Termux feasibility investigation for G-11

- Date/timezone: 2026-11-30, Asia/Kolkata
- Role: Senior Project Controller / Sole Developer
- Repository: `eduapexia-hub/apexia`
- Branch: `senior/m5-b2f-acceptance-2026-11-29`
- Verified starting HEAD: `7b2954aac9a1fbf65efc73468ff74a71bbff97bd`
- PR #12: OPEN / DRAFT / UNMERGED; base `senior/m5-b2f-supabase-audit-2026-11-29`; head `senior/m5-b2f-acceptance-2026-11-29`.
- Scope: investigate a genuinely zero-cost Android-only route to complete the already-authorised G-11 encrypted production application-schema backup and isolated PostgreSQL 17 restore/rollback drill. No database dump or production connection was attempted.

## 1. Governance and live-state recovery

Re-read the Library copy of `ApexJobMasterGPT.md` (Version 2.0 consolidated) and rechecked the live candidate branch, PR #12, CURRENT_STATE, BLOCKERS, SESSION_LOG, session archive index and ACCEPTANCE_GATES. The protocol requires a new append-only report for every meaningful session and updates to the report index and relevant control-centre records. Senior-owned work; no junior task was assigned.

The live candidate branch was verified at starting SHA `7b2954aac9a1fbf65efc73468ff74a71bbff97bd`. PR #12 remains open, draft and unmerged. No merge, force-push, production deployment or canonical development-branch update was performed.

## 2. Owner constraints and G-11 boundary

The owner has no computer access and is using an Android phone. The owner requires a genuinely zero-cost route. Existing authorisation covers only a read-only production logical export, encryption/checksum, isolated PostgreSQL 17 restore and rollback drill. It does not authorise restoring over production, pausing production, changing production schema/data, exposing secrets in chat, paid resources or GitHub Actions spend.

G-11 cannot pass on the basis of installing tools alone. Required evidence remains: trusted application-schema dump; encryption and checksum; local decryption/integrity verification; isolated PostgreSQL 17 restore; documented rollback drill; and an encrypted off-device retained copy. Supabase Free has no automatic downloadable daily backup. Supabase CLI logical dumps exclude managed Auth/Storage and extension-managed schemas; exclusions must remain documented.

## 3. Android / Termux environment established

The owner already had Termux installed. Diagnostics supplied by the owner established:
- Android 16, Nothing A001, ARM64/aarch64.
- Termux F-Droid package `0.119.0-beta.3`.
- Configured Termux package mirror: `https://termux.niranjan.co/termux-main` (third-party mirror; retain as a provenance/security consideration).
- Approximately 98 GB free storage at inspection.
- OpenSSL 3.6.5 already present in Termux.
- PostgreSQL client/server tools and PRoot-Distro were initially absent.
- Many Termux packages were marked upgradable; a general `pkg upgrade` / `apt upgrade` was deliberately not run.

Installed `proot-distro` package version `5.10.3`; installation status was `install ok installed`. Its CLI does not support `--version`; an attempted version flag printed usage, not an installation failure. Installed Ubuntu 24.04 using `proot-distro install ubuntu:24.04`; installation completed successfully. Ubuntu login works with `proot-distro login ubuntu`. No existing Termux project was removed or changed.

Inside Ubuntu:
- Ubuntu 24.04.5 LTS, ARM64.
- Official Ubuntu ports sources configured; `apt-get update` completed.
- Installed `ca-certificates curl gnupg openssl` from Ubuntu sources (37 new packages in that bounded install; no package removal was reported).
- Retrieved PostgreSQL Debian repository signing key from `https://www.postgresql.org/media/keys/ACCC4CF8.asc`; inspected fingerprint and confirmed `B97B 0AFC AA1A 47F0 44F2 44A0 7FCC 7D46 ACCC 4CF8` as transcribed in the terminal output. **Verification note:** recheck the fingerprint from the original output before relying on it; the canonical expected fingerprint is `B97B 0AFC AA1A 47F2 44A0 7FCC 7D46 ACCC 4CF8`.
- Added the signed PGDG APT source for `noble-pgdg` and refreshed indexes.
- PGDG ARM64 package index offers PostgreSQL server/client 17.12 (also 17.11 and 17.10).

No PostgreSQL package has been installed.

## 4. PostgreSQL 17 installation simulations and safety finding

First simulation:
```bash
apt-get -s install postgresql-17 postgresql-client-17
```
Result: 71 new packages, 4 upgrades, 0 removals. It would upgrade `libc-bin`, `libc6`, `libsystemd0`, `libudev1`, and install full systemd plus cron/DBus and other service-management components. Installation was correctly stopped.

Second simulation:
```bash
apt-get -s --no-upgrade --no-install-recommends install postgresql-17 postgresql-client-17
```
Result: despite `--no-upgrade`, APT still planned 4 upgrades (same four core libraries), 32 new packages and 0 removals. It still included full `systemd`. Therefore this plan is not approved for execution.

Dependency inspection:
```bash
apt-cache depends postgresql-common
```
showed alternatives for systemd sysusers/tmpfiles: `systemd-standalone-sysusers`, `systemd-standalone-tmpfiles`, `opensysusers`, and `sysvinit-utils`; `sysvinit-utils` was already installed. `apt-cache policy` confirmed candidate versions for both standalone systemd helpers and `opensysusers`. These alternatives may avoid the full systemd package, but this is not yet proven by a complete installation simulation.

Latest command proposed but **not yet run**:
```bash
apt-get -s --no-upgrade --no-install-recommends install postgresql-17 postgresql-client-17 systemd-standalone-sysusers systemd-standalone-tmpfiles
```
Owner explicitly paused before running it to request this handover update. Next agent must wait for owner to run this exact simulation and return its full output. Do not install based on the simulation without reviewing all package changes.

## 5. Termux native package finding

At Termux prompt:
```bash
apt-cache policy postgresql
```
reported candidate `18.7` from the configured third-party mirror. A subsequent check:
```bash
apt-cache policy postgresql-17 postgresql17 postgresql-client-17
```
reported all three names unavailable. PostgreSQL 18 must not be substituted for the required PostgreSQL 17 restore target. No native PostgreSQL package was installed.

## 6. Exact environment state at handover

- Termux: existing environment preserved; `proot-distro` installed; Ubuntu 24.04 PRoot installed.
- Ubuntu: apt indexes refreshed; ca-certificates, curl, GnuPG and OpenSSL installed; PGDG key/source configured.
- PostgreSQL 17 server/client: NOT INSTALLED.
- PostgreSQL 18 Termux package: NOT INSTALLED.
- PostgreSQL service/database cluster: NOT CREATED or STARTED.
- Production Supabase: untouched; no connection made, no dump/export, no reads or writes from this Android investigation.
- Validation Supabase: untouched in this session.
- GitHub Actions: no workflow run started.
- GitHub secrets: not read or changed.
- Billing/paid resources: none created or enabled.
- Backup artifact, encryption, checksum, decrypt test, restore and rollback drill: NOT PERFORMED.
- Off-device retained encrypted backup: NOT CREATED.

## 7. Safety decisions and recommendations

1. Do not install PostgreSQL 18 as a substitute for 17.
2. Do not execute either previously simulated PostgreSQL install plan.
3. Do not run broad package upgrades.
4. Do not proceed if the constrained simulation still proposes core library upgrades or full systemd; reassess package pinning/alternatives rather than forcing the install.
5. A working local PostgreSQL 17 server is necessary but not sufficient for G-11. Confirm whether PostgreSQL can run under PRoot without systemd/service scripts; use a private app storage path and ensure no plaintext dump is placed in shared/public storage.
6. Do not ask the owner to paste credentials, service-role keys, database passwords, encryption passphrases or connection strings in chat. Use secure local prompts/files only after the export method is reviewed.
7. An encrypted file on the same phone is not an off-device backup. A safe zero-cost off-device retention destination and its privacy/security implications still need to be verified before export.
8. Do not use GitHub repository contents as the database backup destination. Do not start GitHub Actions until included allowance and spend controls are independently verified; the Android local route is being explored first.

## 8. Gate status

G-11 remains **PARTIAL / OPEN / BLOCKED**. This session established a plausible Android ARM64 environment and a signed PGDG source offering PostgreSQL 17.12, but did not install PostgreSQL or produce any backup/restore evidence. G-09 and G-10 retain their prior bounded statuses; no new application test was run. G-12 remains PARTIAL; G-13 remains NOT ACCEPTED. B2F NOT SEALED; B2G BLOCKED; M5 NOT ACCEPTED.

## 9. Next action for the next senior session

Resume at Ubuntu prompt (`root@localhost:~#`) after `proot-distro login ubuntu`. Ask the owner to run the pending simulation only:
```bash
apt-get -s --no-upgrade --no-install-recommends install postgresql-17 postgresql-client-17 systemd-standalone-sysusers systemd-standalone-tmpfiles
```
Review the full output for:
- any upgrades to `libc6`, `libc-bin`, `libsystemd0`, `libudev1` or other core packages;
- installation of full `systemd`, service managers, DBus, cron or unnecessary daemons;
- PostgreSQL 17.12 server and client dependencies;
- package removals or conflicts.

Do not install until the plan is reviewed and a safe PRoot-specific installation/startup approach is established. Continue to preserve the zero-cost constraint and production boundary.

## 10. Change record

No repository files were modified before this report. This report and its archive index/control-centre updates are the only intended repository changes for Session 49. No application source, canonical data, SQL migrations, Supabase configuration, database, secret or deployment was changed.
