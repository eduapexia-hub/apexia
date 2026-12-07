# B2G-1 — Session 134 exact-SHA Termux validation overlay

**Purpose:** Refresh the existing extracted local validation snapshot to the current B2G-1 candidate and run the enhanced offline checks.  
**Repository:** `eduapexia-hub/apexia` (private)  
**Source candidate SHA:** `75790f4cd816aaa147bdb4c3ebcff076e489e424`  
**Existing local snapshot:** `$HOME/apexia-b2g1-verify/current-2d99a2d/apexia-2d99a2d9607f6d31f8e29af0a4d99e2aa9756231`

## Why this overlay supersedes the older Session 85 command

The previous command used unauthenticated `raw.githubusercontent.com` URLs, which are not a reliable fetch route for this private repository. It also refreshed only four code/evidence files. The local 2d99a2d snapshot is stale for the approved Session 98 changes in `relations.json`, `notices.json` and `notices.csv`. This overlay retrieves all seven required files through the authenticated GitHub CLI API and pins them to one exact candidate SHA.

The four code/evidence files are unchanged between the old 695eda0 pin and candidate SHA 75790f4. The three data files below are refreshed to include the owner-approved Memo 990 `public_state=closed` correction.

## Exact seven-file manifest

| Path | Expected Git blob SHA at candidate |
|---|---|
| `app/jobs/_gen/static-csv.mjs` | `a890affb518f3ee953b34c39e634e21cfc1342be` |
| `app/jobs/_tests/assert-b2g1-data-foundation.mjs` | `d729dc635f681a1aea80b155d20e039b236feb02` |
| `docs/b2g/evidence/wbda-udma-source-2026-12-01.json` | `85b55e8896bbab718e9945231d12a61d1d9e1b0a` |
| `docs/b2g/B2G-1_POST_EXTERNAL_SOURCE_AUDIT_2026-12-01.csv` | `4d404e3fe2210737d2ef4927def085132b221d91` |
| `public/data/jobs/relations.json` | `0c331758a5a079ee294236c1e0b404a16c56d2b1` |
| `public/data/jobs/notices.json` | `406ce92b9b746565e20d445059361c0389318651` |
| `public/data/jobs/notices.csv` | `8b116740d246e6255f6521c556397661e6fab5d9` |

## Single copy-paste command

This requires `gh`, `git`, `node` and an already authenticated GitHub CLI session. It does not display, request or store a token. If `gh` is absent or authentication fails, the command stops safely; do not install packages or paste credentials.

```sh
set -uo pipefail

ROOT="$HOME/apexia-b2g1-verify/current-2d99a2d/apexia-2d99a2d9607f6d31f8e29af0a4d99e2aa9756231"
REPO="eduapexia-hub/apexia"
SOURCE_SHA="75790f4cd816aaa147bdb4c3ebcff076e489e424"
BACKUP="$ROOT/.b2g1-overlay-backup-$SOURCE_SHA"

if [ ! -d "$ROOT/public/data/jobs" ]; then
  echo "BLOCKED: expected existing snapshot directory was not found; no files changed."
  exit 2
fi
if ! command -v gh >/dev/null 2>&1; then
  echo "BLOCKED: GitHub CLI (gh) is not available; do not install or enter a token."
  exit 127
fi
if ! command -v git >/dev/null 2>&1 || ! command -v node >/dev/null 2>&1; then
  echo "BLOCKED: git or node is unavailable; no package installation attempted."
  exit 127
fi
if ! gh auth status >/dev/null 2>&1; then
  echo "BLOCKED: existing GitHub CLI authentication is not available; do not paste credentials."
  exit 1
fi

mkdir -p "$BACKUP" || exit 1

FILES="
app/jobs/_gen/static-csv.mjs
app/jobs/_tests/assert-b2g1-data-foundation.mjs
docs/b2g/evidence/wbda-udma-source-2026-12-01.json
docs/b2g/B2G-1_POST_EXTERNAL_SOURCE_AUDIT_2026-12-01.csv
public/data/jobs/relations.json
public/data/jobs/notices.json
public/data/jobs/notices.csv
"

for path in $FILES; do
  if [ -f "$ROOT/$path" ]; then
    mkdir -p "$BACKUP/$(dirname "$path")" || exit 1
    cp -p "$ROOT/$path" "$BACKUP/$path" || exit 1
  fi
done

fetch_file() {
  path="$1"
  mkdir -p "$ROOT/$(dirname "$path")" || return 1
  gh api "repos/$REPO/contents/$path?ref=$SOURCE_SHA" --jq '.content' |
    tr -d '\n' | base64 -d > "$ROOT/$path"
}

for path in $FILES; do
  fetch_file "$path" || {
    echo "BLOCKED: failed to retrieve $path; original copies are in $BACKUP"
    exit 1
  }
done

check_blob() {
  path="$1"
  expected="$2"
  actual="$(git hash-object "$ROOT/$path")" || return 1
  printf '%s BLOB=%s EXPECTED=%s\n' "$path" "$actual" "$expected"
  [ "$actual" = "$expected" ]
}

cd "$ROOT" || exit 1
echo "SOURCE_COMMIT_SHA=$SOURCE_SHA"
echo "LOCAL_ROOT=$ROOT"
pwd

check_blob app/jobs/_gen/static-csv.mjs a890affb518f3ee953b34c39e634e21cfc1342be || exit 1
check_blob app/jobs/_tests/assert-b2g1-data-foundation.mjs d729dc635f681a1aea80b155d20e039b236feb02 || exit 1
check_blob docs/b2g/evidence/wbda-udma-source-2026-12-01.json 85b55e8896bbab718e9945231d12a61d1d9e1b0a || exit 1
check_blob docs/b2g/B2G-1_POST_EXTERNAL_SOURCE_AUDIT_2026-12-01.csv 4d404e3fe2210737d2ef4927def085132b221d91 || exit 1
check_blob public/data/jobs/relations.json 0c331758a5a079ee294236c1e0b404a16c56d2b1 || exit 1
check_blob public/data/jobs/notices.json 406ce92b9b746565e20d445059361c0389318651 || exit 1
check_blob public/data/jobs/notices.csv 8b116740d246e6255f6521c556397661e6fab5d9 || exit 1

node --version

run_check() {
  label="$1"
  shift
  "$@"
  rc=$?
  printf '%s_EXIT_CODE=%s\n' "$label" "$rc"
}

run_check STATIC_EXPORT_SYNTAX node --check app/jobs/_gen/static-csv.mjs
run_check VALIDATOR_SYNTAX node --check app/jobs/_tests/assert-b2g1-data-foundation.mjs
run_check STATIC_CSV_CHECK node app/jobs/_gen/static-csv.mjs --check
run_check FIXTURES node app/jobs/_tests/assert-b2g1-data-foundation.mjs --fixtures-only
run_check FULL_VALIDATOR node app/jobs/_tests/assert-b2g1-data-foundation.mjs

echo "BACKUP_DIR=$BACKUP"
echo "VALIDATION_COMMANDS_FINISHED"
```

## Safety and evidence rules

- The command updates only the seven listed files inside the existing extracted validation snapshot; it first backs up prior copies under `$BACKUP`.
- It does not modify the GitHub repository, commit, push, run Actions, build/deploy, access a database, connect to Supabase, or touch production.
- It does not run exporter write mode. Never add `--write` or `--confirm-static-csv-overwrite`.
- Stop on any blob mismatch. Do not run validation against a partially refreshed snapshot.
- Return the complete output, including all seven blob confirmations and five exit-code lines. Do not claim PASS if any command fails or if output is incomplete.
- The source candidate SHA is the last verified application/data candidate. Subsequent project-control-only commits do not alter these seven files; any later code/data change requires a new pin and regenerated manifest.
