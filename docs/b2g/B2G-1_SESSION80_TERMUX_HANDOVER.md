# B2G-1 Session 80 — Termux validation handover

This handover updates the existing Session 79 extracted snapshot with only the four new/changed files required for Session 80's checks. It avoids downloading the full repository archive on mobile data.

**Target local snapshot (the directory used in Session 79):**
`$HOME/apexia-b2g1-verify/current-2d99a2d/apexia-2d99a2d9607f6d31f8e29af0a4d99e2aa9756231`

**Source branch:** `senior/b2g-1-data-foundation-2026-12-01`

## 1. Copy-paste Termux command

The command downloads only:
- `app/jobs/_gen/static-csv.mjs` — new guarded exporter;
- `app/jobs/_tests/assert-b2g1-data-foundation.mjs` — enhanced read-only validator;
- `docs/b2g/evidence/wbda-udma-source-2026-12-01.json` — checked-in official UDMA source extraction used by the validator;\n- `docs/b2g/B2G-1_POST_EXTERNAL_SOURCE_AUDIT_2026-12-01.csv` — official source records for 16/27 internally untraced posts (12 exact VERIFIED, four REVIEW_REQUIRED) (Child Helpline, school teaching and college service).

It then runs syntax checks, a read-only CSV projection check, fixtures-only tests and the full offline validator. It does **not** run write mode, build, Actions, database, Supabase or production operations.

```sh
ROOT="$HOME/apexia-b2g1-verify/current-2d99a2d/apexia-2d99a2d9607f6d31f8e29af0a4d99e2aa9756231"
BRANCH="senior/b2g-1-data-foundation-2026-12-01"
BASE="https://raw.githubusercontent.com/eduapexia-hub/apexia/$BRANCH"

if command -v curl >/dev/null 2>&1; then
  fetch_file() { curl -fsSL "$1" -o "$2"; }
elif command -v wget >/dev/null 2>&1; then
  fetch_file() { wget -q "$1" -O "$2"; }
else
  echo "Neither curl nor wget is installed. If needed, install curl with: pkg install curl"
  exit 127
fi

mkdir -p "$ROOT/app/jobs/_gen" "$ROOT/docs/b2g/evidence" || exit 1

fetch_file "$BASE/app/jobs/_gen/static-csv.mjs" "$ROOT/app/jobs/_gen/static-csv.mjs" || exit 1
fetch_file "$BASE/app/jobs/_tests/assert-b2g1-data-foundation.mjs" "$ROOT/app/jobs/_tests/assert-b2g1-data-foundation.mjs" || exit 1
fetch_file "$BASE/docs/b2g/evidence/wbda-udma-source-2026-12-01.json" "$ROOT/docs/b2g/evidence/wbda-udma-source-2026-12-01.json" || exit 1\nfetch_file "$BASE/docs/b2g/B2G-1_POST_EXTERNAL_SOURCE_AUDIT_2026-12-01.csv" "$ROOT/docs/b2g/B2G-1_POST_EXTERNAL_SOURCE_AUDIT_2026-12-01.csv" || exit 1

cd "$ROOT" || exit 1

node --check app/jobs/_gen/static-csv.mjs
printf 'STATIC_EXPORT_SYNTAX_EXIT_CODE=%s\n' "$?"

node --check app/jobs/_tests/assert-b2g1-data-foundation.mjs
printf 'VALIDATOR_SYNTAX_EXIT_CODE=%s\n' "$?"

node app/jobs/_gen/static-csv.mjs --check
printf 'STATIC_CSV_CHECK_EXIT_CODE=%s\n' "$?"

node app/jobs/_tests/assert-b2g1-data-foundation.mjs --fixtures-only
printf 'FIXTURES_EXIT_CODE=%s\n' "$?"

node app/jobs/_tests/assert-b2g1-data-foundation.mjs
printf 'FULL_VALIDATOR_EXIT_CODE=%s\n' "$?"
```

## 2. Expected safety

- `static-csv.mjs --check` is read-only. Do not add `--write` or `--confirm-static-csv-overwrite`.
- The validator is offline/read-only. It reads the snapshot and historical evidence only.
- Only the three listed code/evidence files are overlaid into the local extracted snapshot. The JSON/CSV datasets are not edited.
- This does not commit anything to GitHub. The repository branch already contains the committed source files.
- The Session 79 full validator result (14 checks, 4 warnings, 0 failures) belongs to the earlier validator version. Session 80's enhanced version requires this new run.

## 3. What to return

Send the complete terminal output from the command, including all five `*_EXIT_CODE` lines. Do not run any write-mode command if the static CSV check reports a difference; preserve the output for review.
