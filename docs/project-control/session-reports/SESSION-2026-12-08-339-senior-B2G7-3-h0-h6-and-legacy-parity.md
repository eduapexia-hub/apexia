# Senior Session 339 — B2G-7.3 H0–H6 harness gates and legacy parity (2026-12-08)

**Status:** H0–H6 TEST GATES PASS WITH SCOPE QUALIFICATIONS / INDEPENDENT HUMAN REVIEW PENDING / NOT SEALED  
**Scope:** Isolated test harness, synthetic fixtures, read-only legacy projection parity. No production schema/data mutation, consumer switch, DB/Supabase, generator/build, deployment, billing or merge.

## 1. Starting point

- Branch: `senior/b2g73-integrated-design-2026-12-07`.
- Session 338 had 97/97 per-case and 12/12 global assertions passing.
- This session completed pinned preflight/fixture hash checks, actual legacy projection parity, failure injection/rollback and a network-disabled disposable-root execution path.

## 2. H0/H1 — pinned preflight and fixture integrity

Added `tests/b2g73/pinned-preflight.test.mjs`:
- Requires Node major 22 and fixed adapter policy `b2g73-test-policy/0`.
- Verifies exact Git blob SHA-1 for the structured synthetic fixture JSON: `d5afecb383b074b66f786a30dc05a1618e3f7a28`.
- Verifies exact Git blob SHA-1 for the machine-readable oracle JSON: `f7e5139ba3dfb4151c78b0f9d1b60a62eb6eaeb3`.
- The workflow checks out the exact commit and runs the test image at Node `v22.23.5`.

## 3. H4 — pinned legacy Jobs compatibility/parity

Added `tests/b2g73/legacy-compatibility.test.mjs`:
- Pins Git blob SHAs for legacy `exams.json`, `relations.json`, `authorities.json`, `posts.json`, `notices.json`, `registers.json` and all five committed static CSV outputs.
- Verifies baseline counts: 35 exam-family rows, 268 authorities, 348 posts, 7 notices, 4 registers; 0 Jobs exam_cycles, 0 exam_cycle_authority, 145 exam_post, 59 exam_authority, 380 authority_post.
- Runs the pure test adapter over the actual legacy family/relations snapshot and asserts exact deep equality of family rows, relation projection, authorities and posts.
- Workflow runs the existing safe read-only command `node app/jobs/_gen/static-csv.mjs --check`. It is not a generator write mode and does not access network/database.
- All five CSV projections were byte-identical: authorities, exams, posts, notices and registers.
- A subsequent `git diff --exit-code -- public/data/jobs` step passed, confirming the legacy source/output files were not changed.

**H4 result: PASS** for the pinned committed Jobs JSON/CSV projections and adapter legacy pass-through. This is bounded to the recorded legacy snapshot and named consumer contract; it does not claim exhaustive discovery of every repository consumer.

## 4. H5 — failure injection and rollback

Added `tests/b2g73/disposable-harness.mjs` and `tests/b2g73/harness-safety.test.mjs`:
- Pre-commit injected failure leaves the original output hash and bytes unchanged.
- Post-commit injected failure restores the prior output atomically.
- Successful staged replacement commits deterministic bytes.
- Temporary staging/backup files are cleaned up.

**H5 result: PASS** for the test-only atomic output helper and injected failure points. No production generator or production output was invoked.

## 5. H6 — disposable-root containment, hashes, cleanup and network isolation

The harness:
- Creates a fresh root beneath the OS temp directory with a unique sentinel.
- Rejects absolute/traversal paths and symlink traversal.
- Verifies an attempted symlink escape does not create a file outside the sandbox.
- Computes input/output SHA-256 and writes a temporary attestation record inside the sandbox.
- Requires the correct sentinel before recursive cleanup and verifies the root is removed.
- Verifies sentinel mismatch prevents cleanup.

The workflow now:
- Pulls the pinned Node image `node:22.23.5-bookworm-slim` before the isolated run.
- Executes all tests and the read-only CSV parity check in Docker `--network=none`.
- Uses a read-only container root, a read-only repository mount and writable tmpfs only at `/tmp`.
- Checks the in-container network namespace before tests. Observed output: `NETWORK_NAMESPACE=none; interfaces=lo, routes=0`.
- Runs `git diff --exit-code -- public/data/jobs` on the host after container execution.

**H6 result: PASS WITH SCOPE QUALIFICATION** for the isolated test execution and disposable-root/attestation behavior. Network isolation applies to test and parity execution inside the container; image acquisition and repository checkout occur before the isolated container starts.

## 6. Exact runtime evidence

- Final code/workflow SHA tested: `5ce88423cd35964f0c323ad9073dbddec7c410d2`.
- GitHub Actions run: `48022165810`, run number 107.
- Job: Test-only adapter (no build / no production generators).
- Final job conclusion: **SUCCESS**.
- Node TAP: **74 tests, 74 passed, 0 failed**.
- Read-only legacy CSV parity: **5/5 PASS**.
- Network namespace check: **PASS**, only loopback interface and zero routes.
- Legacy output no-diff check: **PASS**.

## 7. Consolidated gate position

| Gate | Status |
|---|---|
| H0 pinned preflight | PASS |
| H1 fixture integrity | PASS |
| H2 pure semantic execution | PASS — 97/97 per-case + 12/12 global |
| H3 namespace/provenance/hierarchy | PASS within isolated synthetic semantic scope |
| H4 legacy projection parity | PASS — pinned baseline + 5/5 CSV |
| H5 failure injection/rollback | PASS — test-only atomic output helper |
| H6 disposable-root/hash/cleanup/network isolation | PASS WITH SCOPE QUALIFICATION |

## 8. Remaining non-test acceptance gates

- Independent human review of the exact final branch HEAD is still OUTSTANDING. PR #18 review endpoints currently return **zero submitted reviews and zero review threads**. The implementing senior cannot self-certify.
- Reviewer must be a natural person other than the implementing senior, inspect the exact final HEAD and complete the Session 326 checklist, with findings PASS/CONDITIONAL/FAIL/NOT VERIFIED and explicit corrective actions.
- Owner acceptance remains OUTSTANDING after independent review.
- No PR merge, schema freeze, canonical mutation, DB action, consumer switch, deployment or B2G-8 work is authorized by these test results.

## 9. Project sequence and safety

- B2-F G-11 remains DEFERRED.
- B2G-8 remains GATED until B2G-7.3 is independently reviewed and sealed.
- M5 remains NOT ACCEPTED.
- No production schema, canonical dataset, DB/Supabase, secrets, deployment, billing or paid service was touched.
- Coverage matrix updated with all 97 per-case assertions, 12 global assertions and H0–H6 evidence.

## 10. Next action

Prepare the exact-HEAD independent human review package and obtain the required reviewer verdict. Resolve any conditions, rerun tests on the final corrected HEAD, obtain owner acceptance, and only then submit B2G-7.3 for seal. B2G-8 must remain gated until that seal is recorded.
