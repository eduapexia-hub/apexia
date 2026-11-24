# M5 progress log (append-only)

Branch `jobs/m5-readers`. Base `main` = `39f0929b5b389dfee6036e9c20e69b67d5449327` (verified via `git ls-remote` and clone; `origin/main` == base).

## 2026-11-24 — Pass A (recovery and baseline)
- Bootstrap script named in the directive (`APEXIA_SAFE_RECOVERY_BOOTSTRAP.sh`) is NOT present in the workspace or uploads. Its steps were performed by hand: clone of `origin` into `/home/user/m5_build/apexia`, then `git checkout -b jobs/m5-readers 39f0929...`. Recorded as a provenance limitation.
- Credential: project token read from `apexia_kit/secrets.env` at runtime, passed via environment, never written to a file or command line. Token value is not in the repository.
- Baseline raw output: `docs/m5/evidence/recovery_A/baseline_raw.txt`, `unittest_baseline_raw.txt`. Result: 32 tests OK; compileall exit 0.
- Checked-in M5 files: `reader_table.py` 7,017 B; `discovery.py` 5,704 B; `test_reader_table.py`; `test_discovery.py`; fixtures (3 HTML + README). Matches directive §1.
- Old-workspace artefacts (`contract.py`, `family_reader.py`, `wp_rest.py`, etc.) are NOT on main. They are leads only, not recovered into this branch.
- Preserved archive of the old workspace: `/home/user/preserved_archive/20261124T064927Z/` (tar + SHA256SUMS). Unversioned; not a Git backup.

## 2026-11-24 — Pass B batch 1 of 3 (rows 1–25)
- `docs/m5/M5_FAMILY_ASSIGNMENTS.csv` written by `docs/m5/evidence/register_source/build_register.py 1`.
- Source: `P4_PARSE_READINESS.md` (sha256 `4e5d635d…ab8`, copied into the repo) and checked-in `public/data/jobs/authorities.json`.
- Every row labelled RECONSTRUCTED_FROM_P4; profile UNRESOLVED; pagination/layout NOT_MEASURED; no capture hash yet.
- Checks: 25 rows, unique host, unique slug, unique id.
