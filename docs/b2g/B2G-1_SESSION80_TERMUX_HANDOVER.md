# B2G-1 Session 85 — pinned Termux validation handover (supersedes Sessions 80–84)

This handover updates the existing Session 79 extracted snapshot with only the four new/changed files required for Session 83's enhanced checks. It avoids downloading the full repository archive on mobile data and pins all downloads to one exact candidate commit.

**Target local snapshot (the directory used in Session 79):**
`$HOME/apexia-b2g1-verify/current-2d99a2d/apexia-2d99a2d9607f6d31f8e29af0a4d99e2aa9756231`

**Source branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Pinned source commit for the four-file overlay:** `695eda0cca629964ad060b9a8d5fad247f004c83`  

## 1. Copy-paste Termux command

The command downloads only:
- `app/jobs/_gen/static-csv.mjs` — new guarded exporter;
- `app/jobs/_tests/assert-b2g1-data-foundation.mjs` — enhanced read-only validator;
- `docs/b2g/evidence/wbda-udma-source-2026-12-01.json` — checked-in official UDMA source extraction used by the validator;
- `docs/b2g/B2G-1_POST_EXTERNAL_SOURCE_AUDIT_2026-12-01.csv` — 21 external source records for 27 internally untraced posts: 12 exact VERIFIED, eight REVIEW_REQUIRED, one CANDIDATE_ONLY; six co-operative posts have no external source record.

It then runs syntax checks, the read-only five-file CSV byte-parity check, fixtures-only tests and the full offline validator. The corrected exporter reproduces legacy Python JSON spacing for register member arrays; the validator enforces exact cell serialization with a spaced-array regression assertion. It does **not** run write mode, build, Actions, database, Supabase or production operations.

```sh
ROOT="$HOME/apexia-b2g1-verify/current-2d99a2d/apexia-2d99a2d9607f6d31f8e29af0a4d99e2aa9756231"
SOURCE_SHA="695eda0cca629964ad060b9a8d5fad247f004c83"
BASE="https://raw.githubusercontent.com/eduapexia-hub/apexia/$SOURCE_SHA"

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
fetch_file "$BASE/docs/b2g/evidence/wbda-udma-source-2026-12-01.json" "$ROOT/docs/b2g/evidence/wbda-udma-source-2026-12-01.json" || exit 1
fetch_file "$BASE/docs/b2g/B2G-1_POST_EXTERNAL_SOURCE_AUDIT_2026-12-01.csv" "$ROOT/docs/b2g/B2G-1_POST_EXTERNAL_SOURCE_AUDIT_2026-12-01.csv" || exit 1

cd "$ROOT" || exit 1
echo "SOURCE_COMMIT_SHA=$SOURCE_SHA"
node --version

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
- Only the four listed code/evidence files are overlaid into the local extracted snapshot. The JSON/CSV datasets are not edited.
- This does not commit anything to GitHub. The repository branch already contains the committed source files.
- The Session 79 full validator result (14 checks, 4 warnings, 0 failures) belongs to the earlier validator version. Session 84's corrected exporter/validator and enhanced evidence checks require this new run on the pinned SHA above. Do not carry any prior PASS forward to this exact version.

## 3. What to return

Send the complete terminal output from the command, including all five `*_EXIT_CODE` lines. Do not run any write-mode command if the static CSV check reports a difference; preserve the output for review.


## Session 85 addendum — statutory co-operative scope

The Session 85 report and updated `B2G-1_EXAM_AUTHORITY_SEMANTIC_REVIEW_2026-12-01.md` / `B2G-1_POST_REMAINDER_TRIAGE_2026-12-01.md` record the CCE qualification under WBCS Act Chapter XIIIA and the 09-07-2026 Calcutta High Court judgment. Six generic co-operative posts remain UNTRACED; no canonical source or group assignment was changed. Do not infer WEBCSC authority from Fifth Schedule status alone; verify the actual employer's CCE status and recruitment notice before any authority or post mutation.

The pinned code SHA for the exporter/validator overlay remains `695eda0cca629964ad060b9a8d5fad247f004c83`. The current branch head includes later documentation commits; use the pinned code SHA above for the four-file overlay and preserve the existing read-only Termux command sequence.
