# Senior Session 150 — F03/F07 additive implementation

**Date:** 2026-12-01  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Implementation candidate HEAD:** `5348791b3fbf909a9565492c19ab00d154a0437e`  
**PR:** #15 — OPEN / DRAFT / UNMERGED  
**Owner approval:** received for the F03 family-source and F07 additive cycle-role implementation plan.  
**Runtime status:** owner-run exact-HEAD validation PENDING.

## 1. Scope and safety

Implemented the approved F03/F07 package on the existing PR branch. All changes are additive except for the consumer presentation correction needed to stop unsupported legacy role claims. No legacy canonical relationship row was changed, removed, reassigned or enriched. No source URL was invented. No production, database/Supabase, secret, Cloudflare configuration, GitHub Actions, billing, deployment, merge or PR closure action was taken. Strict zero-cost boundary preserved.

## 2. F03 — family-level source consumer

- Added shared helper `app/jobs/_gen/exam-contract.mjs`.
- `exams.source_url` is treated as a family-scope HTTPS source only.
- Exam detail HTML now renders “Official examination source” only when that family field contains HTTPS; null displays an explicit “No family-level official examination source is recorded” disclosure.
- Cycle-specific recruitment notices remain separate and are not promoted into the family scalar.
- All 35 canonical exam source fields remain null. No source value was added or altered.

## 3. F07 — additive cycle-scoped authority contract

- Added empty `exam_cycles: []` and `exam_cycle_authority: []` collections to `relations.json`.
- Added the 11-value controlled role vocabulary, evidence grades and verification statuses in `exam-contract.mjs`.
- A public verified role requires a verified cycle, `primary_exact` evidence, an HTTPS first-party source and a non-empty scope note. Only verified `exam_conducting_body` edges count in the conductor directory/counts.
- The site now separates verified cycle-scoped roles from legacy exam associations. The old `conducting` edges remain unchanged and are labelled “role not verified”; legacy `authorities.json.roles` values are not treated as cycle proof.
- The prior 59 `exam_authority` rows and all 35 `exams.authority_slugs` values remain exactly unchanged. No candidate edge, alias or cycle ID was added.

## 4. Validator and regression coverage

- Expanded `assert-b2g1-data-foundation.mjs` to validate cycle/role arrays, stable IDs, endpoints, unique role tuples, controlled values, explicit nullable HTTPS source fields, scope notes, date formats and exact-primary verification threshold.
- Preserved the existing legacy relation endpoint and `authority_slugs` parity checks.
- Added `assert-b2g1-exam-cycle-contract.mjs` for role vocabulary, HTTPS-only source behavior, verified-cycle/edge threshold and family-source rendering.
- Updated build-time consumer logic so legacy relationships cannot be presented as verified exam-conducting roles.

## 5. Changed files / commit sequence

- `app/jobs/_gen/exam-contract.mjs` — shared schema and verification helpers.
- `app/jobs/_tests/assert-b2g1-exam-cycle-contract.mjs` — focused contract regression.
- `public/data/jobs/relations.json` — two empty additive collections only.
- `app/jobs/_gen/build.mjs` — family source and cycle-role-aware HTML consumers.
- `app/jobs/_tests/assert-b2g1-data-foundation.mjs` — full schema/relationship validation.
- `docs/b2g/B2G-1_EXAM_SOURCE_AND_CYCLE_AUTHORITY_CONTRACT_SESSION150_2026-12-01.md` — implemented contract.
- `docs/b2g/B2G-1_DATA_CONTRACT_V1.md` — Session 150 addendum.

Implementation commits:
`a233c9bbb20ffd488254050194b67f14b23063a5`,
`2ead95aec99497ba6bd4f0de25b7909d5ad80893`,
`8aaa0e445bf97526fed36a550be3debf313f2cc4`,
`93dd9dbd768569f3d0f06f8c61d1ae4eacb0e924`,
`39f4ff3ad8bd57f207df8d1bb351af508a26ee6c`,
`d302052f4dd03c4b9b552d271987e7605fdc087e`,
`d00c40e036c2830d425bba0d7e09fb729f3a1e66`,
`70830491f48fd91fe728e679d343464fe2845314`,
`5348791b3fbf909a9565492c19ab00d154a0437e`.

## 6. Required owner-side validation

Run from the clean Termux checkout after fast-forwarding to the branch head. This command is read-only except for the normal ignored static-site output under `public/jobs/` created by the local build; it does not deploy or alter tracked generated data.

```sh
set -e
BRANCH="senior/b2g-1-data-foundation-2026-12-01"
if [ -n "$(git status --porcelain)" ]; then echo "STOP: checkout is not clean"; exit 1; fi
git fetch origin "$BRANCH"
git checkout --detach "5348791b3fbf909a9565492c19ab00d154a0437e"
test "$(git rev-parse HEAD)" = "5348791b3fbf909a9565492c19ab00d154a0437e"
node --check app/jobs/_gen/exam-contract.mjs
node --check app/jobs/_gen/build.mjs
node --check app/jobs/_tests/assert-b2g1-exam-cycle-contract.mjs
node --check app/jobs/_tests/assert-b2g1-data-foundation.mjs
node app/jobs/_tests/assert-b2g1-exam-cycle-contract.mjs
node app/jobs/_gen/static-csv.mjs --check
node app/jobs/_tests/assert-b2g1-freshness.mjs
node app/jobs/_tests/assert-b2g1-data-foundation.mjs
node app/jobs/_gen/build.mjs
grep -q "No family-level official examination source is recorded" public/jobs/exam/wbcs/index.html
grep -q "Legacy authority associations — role not verified" public/jobs/exam/wbcs/index.html
grep -q "No verified cycle-scoped authority role is recorded" public/jobs/exam/wbcs/index.html
! grep -q "<h2>Run by</h2>" public/jobs/exam/wbcs/index.html
grep -q "Other job websites and bodies (no verified conducting link recorded)" public/jobs/sites/index.html
echo "SESSION 150 EXACT-HEAD F03/F07 VALIDATION FINISHED"
```

The clean-checkout guard must be checked manually: if `git status --short` shows any tracked/untracked work, stop and do not pull over it. No write-mode exporter command is used. The site build writes only the ignored `public/jobs/` output and the grep checks verify the generated HTML semantics.

## 7. Acceptance boundary

Until the exact candidate SHA passes the owner-run checks and generated HTML assertions, this is an implementation candidate, not a runtime pass. The cycle arrays intentionally contain zero rows, so the verified-conductor directory is intentionally empty; all 59 old links remain visible as unverified legacy associations. All 35 family source URLs remain null. This closes the consumer/contract implementation portion, not the evidence-population or independent acceptance gates.

**B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.**  
**B2G-2 remains BLOCKED. B2F G-11 remains DEFERRED / OPEN / NOT SEALED. M5 remains NOT ACCEPTED.**
