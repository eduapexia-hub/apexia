# Senior Session 536 — M5 O7 runner-native CI remediation and relay reconciliation

**Date:** 17 December 2026 (Asia/Kolkata)  
**Role:** Senior developer / M5 R10 continuation  
**Work ID:** `M5-R10-DOCKERHUB-CI-RUNNER-NATIVE-CONTRACTS-536`  
**Repository:** `eduapexia-hub/apexia`  
**Branch / PR:** `senior/m5-r10-current-head-reconciliation-2026-12-15` / [PR #35](https://github.com/eduapexia-hub/apexia/pull/35) (OPEN / DRAFT / UNMERGED)  
**PR base:** PR #32 SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`  
**Starting HEAD:** `055de73c307dc995b3c84be3051187f40c3ed690`  
**Code candidate at checkpoint:** `58be50394edee97f4cd64fbe961bd3b6c70603d8`

## 1. Scope and governance

Remove the recurring public Docker Hub image-pull dependency from the PostgreSQL 17 migration/concurrency contract and B2G-7.3 isolated synthetic adapter job while retaining their security/test contracts. This is CI infrastructure only. No production database/schema/migration/ACL/RPC/live-data, credentials, external recruitment source, canonical data, deployment, billing, paid service or PR lifecycle action was performed. No workflow was manually dispatched. PR #35 remains open/draft/unmerged on its original PR #32 base.

## 2. Baseline

At starting HEAD `055de73c307dc995b3c84be3051187f40c3ed690`, exact PR event run [49902146466](https://github.com/eduapexia-hub/apexia/actions/runs/49902146466) completed 4/6. Anonymous Data API, web regression, M5 Python readers/offline contracts and mail-lifecycle passed. PostgreSQL 17 and B2G-7.3 failed at Docker Hub image-pull/auth-token steps before tests started. This was an infrastructure failure, not an assertion result.

## 3. Implementation on existing branch

Three fast-forward commits were made with expected-head checks and no force update:

1. `09d16d5b9c6330540d0d13ae585848da6afacfed` — `ci(m5): remove Docker Hub dependency from isolated contracts`.
   - PostgreSQL 17 moved from a Docker service container to a disposable runner-local PostgreSQL 17 cluster installed from the PostgreSQL project's official APT repository on `ubuntu-26.04`.
   - The migration-contract shell script supports runner-local `sudo -u postgres psql` while preserving the prior `PG_CONTAINER_ID` / `docker exec` mode for explicit container callers.
   - B2G-7.3 moved to exact host Node `22.23.5` inside a root-created network namespace with mount isolation, no default routes, a read-only checkout bind mount and disposable `/tmp` tmpfs. The command verifies isolation before running the same test files and static CSV check.
2. `5b046c38427fb47aa886b33654e8049cb9464281` — initial non-interactive PGDG prompt attempt.
3. `58be50394edee97f4cd64fbe961bd3b6c70603d8` — corrected prompt handling to `echo | sudo /usr/share/postgresql-common/pgdg/apt.postgresql.org.sh`.

Changed source paths: `.github/workflows/b2g93-mail-lifecycle.yml` and `scripts/security/b2g93-postgres-migration-contract.sh`. No M5 reader, parser, fixture, classifier, canonical assignment or application code changed.

## 4. Exact validation and limitations

The automatic PR run [49903503423](https://github.com/eduapexia-hub/apexia/actions/runs/49903503423) checked out merge ref `f9facdca5826de8413085c6aefd7330e6451f078`, containing code candidate `09d16d5...`.

| Job | Result | Meaning |
|---|---|---|
| read-only anonymous Data API | PASS | Row-free probe completed |
| mail lifecycle | PASS | Lifecycle suite completed |
| M5 Python readers/offline contracts | PASS | Existing suite completed |
| B2G-7.3 network-disabled synthetic adapters | PASS | Network-namespace/read-only-mount command, tests and static CSV check completed |
| PostgreSQL 17 migration contract | FAILURE during setup | PGDG helper displayed “Press Enter to continue”; SQL migration/concurrency step was SKIPPED / NOT RUN |
| web regression | CANCELLED | Run cancelled after PR head advanced |

The first prompt-input attempt at `5b046c3...` used an over-escaped printf format and was superseded by the newline-producing `echo` in `58be503...`. No matching `pull_request` workflow run for exact current head `58be503...` was returned at final check. The correction is committed but not CI-verified.

**No clean exact-head 6/6 integrated result is claimed. O7 remains infrastructure-incomplete / exact-head verification pending.** Do not report the PostgreSQL suite as passed or transfer the B2G result from intermediate candidate `09d16d5...` as a full exact-head pass.

## 5. Acceptance truth and retained blockers

| Gate / issue | Position |
|---|---|
| O1 / CF-M5-11 | PARTIAL / OPEN |
| O2 | PARTIAL / OPEN; source-bound assertions remain limited to WBCSC and WBMSC partial captures |
| O3 / CF-M5-12 | PARTIAL / accuracy evidence OPEN; no independent holdout |
| O4 | PASS for frozen P4 state enumeration and 62/62 structural join only |
| O5 / CF-M5-15 | PARTIAL / BLOCKED; production persistence and schema gate unresolved |
| O6 / WP-M5.7 | OPEN / NOT IMPLEMENTED; Session535 proposal is not approved implementation scope |
| O7 | PARTIAL / infrastructure and exact-head integrated verification remain open |

Frozen P4 populations remain 62 `LIST-PARSEABLE`, 46 `NO-ANSWER-HERE`, 21 `LIST-NOT-FOUND` and 16 `NEEDS-BROWSER`. The latter are snapshot candidates, not live-verified browser-only hosts. M5-FA-033 remains a historical-only server-fetchable archive; M5-FA-049 remains a non-recruitment document compendium. No archive reader is implemented.

CF-M5-07 G0 remains OPEN; no formal historical 13+2 identities or row adjudications were fabricated. F9.3-007 and F9.3-011 remain OPEN; F9.3-010 remains the production DDL/ACL/RPC/migration hard blocker. B2G-8.3 remains OPEN / NOT SEALED. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.

## 6. Next bounded action

1. Verify an automatically created PR event run on the exact current branch head after the PGDG prompt correction. Inspect all six jobs and the PostgreSQL setup/SQL steps. Do not call O7 complete unless exact-head integrated run passes; if GitHub creates no run, record the trigger limitation rather than claiming a pass or dispatching an unapproved workflow.
2. Once O7 exact-head validation is resolved, continue the frozen M5 queue without reopening completed source recovery, WBMSC parser proposal, holdout search or fixture-family audit.
3. Keep WP-M5.7 implementation gated on an explicit exact host-scope decision and historical-record contract. General permission to continue M5 does not convert Session535's proposal into approved scope.

**M5 NOT ACCEPTED. M6 CLOSED / NOT ELIGIBLE.** Only the owner may accept M5 and separately authorize M6.

## Final exact-head verification addendum — 17 December 2026

**This addendum supersedes the interim Session536 CI status above.**

Final tested code candidate: `4b99b0d108deb4836885f88d9b038ca63e82b472`. Integrated pull-request run [49905292385](https://github.com/eduapexia-hub/apexia/actions/runs/49905292385) completed **SUCCESS, 6/6** on that exact head. The six passing jobs were: clean PostgreSQL 17 migration/concurrency contract; M5 Python readers and offline contracts; B2G-7.3 network-disabled synthetic adapters; web regression; read-only anonymous Data API; mail lifecycle.

The PostgreSQL job installed PostgreSQL 17.12 from the official PGDG APT repository on the hosted Ubuntu 26.04 runner, created/started cluster `17/main`, discovered that it was assigned port 5433, created the disposable `apexia_test` database on that port, and ran the existing migration/concurrency contract successfully. The job log ends: `PASS: exact B2G-9.3 candidate SQL executed on disposable PostgreSQL 17; ACL, UTC reservation, throttle rollover and concurrent cap contracts passed.` The log also explicitly states that the fixture is synthetic and does not establish the authoritative production schema baseline or rollout approval.

The B2G-7.3 job passed the exact host Node 22.23.5 test path in the network namespace with no default routes, a read-only repository mount and temporary `/tmp`. The runner-native implementation is in `.github/workflows/b2g93-mail-lifecycle.yml` and `scripts/security/b2g93-postgres-migration-contract.sh`; the final tested source/workflow SHA is `4b99b0d...`.

**O7:** adopted automated exact-current-candidate CI evidence is now PASS. The final M5 QA closeout remains OPEN for manual/device/deployed/privacy checks that are NOT RUN / UNVERIFIED. O1/O2/O3/O5 remain PARTIAL/OPEN/BLOCKED; O4 remains pass only for frozen P4 state enumeration and the 62/62 structural join; O6 remains OPEN / NOT IMPLEMENTED pending exact host scope and archive-reader contract. CF-M5-07 G0 remains OPEN; no 13+2 identity/adjudication invention. F9.3-007/011 remain OPEN, F9.3-010 remains the production DDL/ACL/RPC/migration blocker, B2G-8.3 OPEN / NOT SEALED, B2-F G-11 DEFERRED / OPEN / NOT SEALED. **M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.**

PR #35 remains OPEN / DRAFT / UNMERGED on the existing branch with the original PR #32 base. No production/database/schema/credential/deployment/billing/paid-resource, external-source acquisition or PR lifecycle changes were made. The only follow-on publication is a documentation/control-record update; exact CI result remains bound to the tested code/test/workflow SHA `4b99b0d...`.
