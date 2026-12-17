# Senior Session 535 — WP-M5.7 scope and exact-head CI reconciliation

**Date:** 17 December 2026 (Asia/Kolkata)  
**Role:** Senior developer / M5 R10 continuation  
**Work IDs:** `M5-R10-CURRENT-HEAD-CI-RECHECK-535`; `M5-WP-M5-7-HOST-SCOPE-PACKET-535`  
**Repository:** `eduapexia-hub/apexia`  
**Branch / PR:** `senior/m5-r10-current-head-reconciliation-2026-12-15` / PR #35 (OPEN / DRAFT / UNMERGED)  
**PR base:** PR #32 exact SHA `0dcd939d3db6d1c286cfcd75b111690963c330db`  
**Starting HEAD:** `4648e2040b288ec0a00a45a856a0dfeed16d017f`

## 1. Verified live continuation point

PR #35 metadata and branch ref agreed at `4648e2040b288ec0a00a45a856a0dfeed16d017f`. It remains open, draft and unmerged, based on PR #32. No merge, rebase, retarget, close, ready-for-review or force-push operation was performed.

The Actions run [49899650614](https://github.com/eduapexia-hub/apexia/actions/runs/49899650614) was verified against event HEAD `4648e2040b288ec0a00a45a856a0dfeed16d017f`. The PR merge ref checked out by its jobs was `9525f6897af3da8b990431f56454f57dbbde4605`.

| Job | Result | Meaning |
|---|---|---|
| read-only anonymous Data API | SUCCESS | Row-free route probe completed |
| M5 Python readers/offline contracts | SUCCESS | Offline suite completed |
| web regression | SUCCESS | Regression job completed |
| mail lifecycle | SUCCESS | Lifecycle job completed |
| clean PostgreSQL 17 migration contract | FAILURE before tests | Service container pull/init failed |
| B2G-7.3 network-disabled synthetic adapters | FAILURE before tests | Explicit Node image pull failed |

**Run result: 4/6 jobs successful.** The PostgreSQL job failed while pulling `postgres:17`; checkout and SQL contract steps were skipped. The B2G-7.3 job checked out the PR candidate and installed Node 22, but failed while pulling `node:22.23.5-bookworm-slim`; the isolated test and generator checks were skipped. Logs show Docker Hub authorization errors and HTTP 429 responses. Neither test suite executed; no failing test assertion was observed.

Do not report this run as 6/6 and do not treat the two unstarted suites as code regressions.

## 2. Exact source/test lineage

GitHub compare from the last fully tested application/test/workflow candidate `750d6a44fbfb1599efec6e9b2ee0af1670b6464c` to starting HEAD `4648e2040b288ec0a00a45a856a0dfeed16d017f` reports 27 commits ahead, 0 behind and 17 changed paths. Every changed path is a project-control or session-documentation file. No application, reader, test, fixture, SQL, runtime or workflow source path changed in that interval.

Accordingly, the earlier exact candidate result remains valid for that source candidate only: Actions [49887746048](https://github.com/eduapexia-hub/apexia/actions/runs/49887746048) passed 6/6 on `750d6a44fbfb1599efec6e9b2ee0af1670b6464c`. The current PR event head has a distinct, later 4/6 result. Neither result closes the other acceptance criteria or M5.

## 3. Registry-remediation assessment

The workflow currently uses the Docker Official Image PostgreSQL service and the Docker Official Image Node test container. A registry mirror was assessed but not applied.

- Amazon ECR Public has Docker-publisher repositories for both Node and PostgreSQL. Its public gallery lists the Node image, and the Docker publisher page lists the PostgreSQL repository.
- Anonymous ECR Public pulls have a non-adjustable 500 GB/month data-transfer allowance per source IP. AWS explicitly notes that shared hosted-CI egress IPs can consume the allowance and produce intermittent 429 errors; a GitHub-hosted runner may therefore exchange one shared-registry limit for another.
- An authenticated AWS ECR pull path would require an owner-controlled AWS account/role and safe credential configuration, neither of which is established in this repository's approved $0-only setup.

References: [Docker publisher ECR Public gallery](https://gallery.ecr.aws/docker/), [Node image gallery](https://gallery.ecr.aws/docker/library/node), [AWS ECR Public quota explanation](https://docs.aws.amazon.com/AmazonECR/latest/public/public-service-quotas.html), and [AWS explanation of shared hosted-runner pull limits](https://www.repost.aws/articles/AR1nvSsM-5R3WUAE5IlX9r5g/why-do-my-image-pulls-from-amazon-ecr-public-fail-with-toomanyrequests-data-limit-exceeded).

**Decision:** no workflow image substitution, Docker login step, credential, paid service or retry was introduced. The ECR mirror is not a demonstrated reliable $0 remediation for this shared hosted-runner context. The two test suites remain infrastructure-blocked / NOT RUN.

## 4. WP-M5.7 / O6 source-of-truth reconciliation

The controlling baseline is `docs/m5/M5_BASELINE.md` §M and §O. WP-M5.7 is an archive reader for hosts that server-side clients cannot reach; the browser-only and NO-ANSWER-HERE populations are a scope question. O6 requires the archive reader to handle its listed hosts and the browser-only decision to be recorded.

The exact frozen P4 readiness artifact is `docs/m5/evidence/register_source/P4_PARSE_READINESS.md`, blob `779ec5c75ddd9d6d7c8d3a71555db78fdfa4860f`. It contains 145 unique host rows and these distinct states:

- 62 `LIST-PARSEABLE`
- 46 `NO-ANSWER-HERE`
- 21 `LIST-NOT-FOUND`
- 16 `NEEDS-BROWSER`

The 16 P4 `NEEDS-BROWSER` candidates are:

| Host | P4 family label |
|---|---|
| `durgapurmunicipalcorporation.org` | custom-asp-jsp |
| `icdswbportal.org` | nic-portal |
| `igod.gov.in` | nic-portal |
| `mscwb.org` | custom-html |
| `nbstc.in` | custom-html |
| `north24parganashealth.org` | nic-portal |
| `sundarbanaffairswb.in` | custom-html |
| `wbbeprimary.org` | custom-html |
| `wbbme.org` | wordpress |
| `wbbpeonline.com` | custom-html |
| `wbhidcoltd.com` | custom-html |
| `wbldc.in` | custom-html |
| `wbmsc.com` | custom-asp-jsp |
| `wbprms.in` | custom-html |
| `webscte.co.in` | custom-html |
| `wsmscsl.com` | custom-html |

These are P4 labels from a frozen, undated readiness snapshot—not 16 freshly verified browser-only sources, approved browser routes, or source-backed reader profiles. The P4 table's route strings are not promoted to canonical URLs by this packet.

**The 46 `NO-ANSWER-HERE` hosts are a separate unknown/no-answer state, not browser-only evidence.** The 21 `LIST-NOT-FOUND` hosts are another distinct state. Neither group is silently moved into the 16-host browser queue. O4's pass remains limited to structural state enumeration in this frozen 145-row snapshot and the 62/62 parseable-host assignment join.

## 5. Existing archive evidence does not close O6

Two existing dispositions were checked against their exact pinned evidence:

1. **M5-FA-033 — `shg.wbscl.in`.** The saved public GET capture is `docs/m5/evidence/custom_host_captures/run-45570508473/shg-wbscl-in/route-01.html`, SHA-256 `fdea8e6c0b387f9052227fa1695ce40552d9223297b4b0364109c938eac3e1f5`. It contains 14 historical employment rows, with publication dates 2015-07-14 through 2020-02-26 and closing dates through 2020-03-24. The rows mix application notices, interviews, eligible-candidate lists and selected-candidate lists. The route was server-fetchable in the capture, so it does not prove a browser-only case. The effective listing URL is blank and the disposition is `HISTORICAL_RECRUITMENT_ARCHIVE_ONLY`; no current Stage 1 cards are approved. Same-origin attachments were not fetched, the search form was not submitted, and pagination terminality is not proven.
2. **M5-FA-049 — `wbllroa.in`.** Its captured compendium and document navigation are classified `DOCUMENT_ARCHIVE_NOT_RECRUITMENT_FEED`; there is no evidence-backed recruitment reader to build from it.

The SHG capture is a possible historical-archive-only input for a separately defined archive contract, not a current vacancy source or a completed O6 reader. The WBLLROA compendium is not a recruitment archive. The tree at this exact HEAD contains no archive-reader module or archive-reader test under `app/jobs/_watch` / `app/jobs/_tests/m5`. The blocked M5-FA-034 robots cross-origin redirect remains blocked; it was not retried or bypassed.

## 6. Bounded scope proposal — NOT OWNER-APPROVED

This packet proposes the following conservative boundary for the owner decision; it does not itself make that decision:

1. Keep the 16 `NEEDS-BROWSER` hosts as a candidate list with state `NEEDS-BROWSER / SCOPE-DECISION-PENDING`. Do not start a browser automation service or treat the P4 route strings as approved routes until exact host scope, allowed access method, source/robots handling, budget and evidence requirements are confirmed.
2. Keep all 46 `NO-ANSWER-HERE` hosts unresolved in their own state. Do not label them browser-only without new source evidence.
3. Keep all 21 `LIST-NOT-FOUND` hosts distinct. Do not convert them into browser-only or archive-reader hosts.
4. Treat M5-FA-033 as historical-archive-only, with no current Stage 1 publication. Any reader for it would need a separate, owner-approved historical-record schema/retention contract and tests that preserve its dates and source rows without implying current vacancy status.
5. Keep M5-FA-049 excluded from recruitment-reader implementation unless new evidence establishes a recruitment route. Keep M5-FA-034 blocked under its existing robots redirect evidence.

An explicit owner scope decision is still needed to define the browser-only host list and the archive-reader host list. General permission to continue M5 does not convert the 16 P4 labels into approved reader scope. No new formal CF-M5-07 IDs, canonical assignment or family decisions are created here.

## 7. Acceptance and change boundary

| Gate | Session535 disposition |
|---|---|
| O1 / CF-M5-11 | PARTIAL / OPEN |
| O2 | PARTIAL / OPEN; two pinned custom captures have source URL/null-field assertions |
| O3 / CF-M5-12 | Accuracy evidence OPEN; no independent holdout |
| O4 | PASS only for frozen P4 state enumeration / 62-of-62 structural join |
| O5 / CF-M5-15 | PARTIAL / BLOCKED; production schema and persistence contract unresolved |
| O6 / WP-M5.7 | OPEN / NOT IMPLEMENTED; scope packet prepared, no reader |
| O7 | Current PR event head run 49899650614: 4/6; two suites NOT RUN before test start |

F9.3-007 and F9.3-011 remain OPEN; F9.3-010 remains a production DDL/ACL/RPC/migration HARD BLOCKER. B2G-8.3 remains OPEN / NOT SEALED. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED. CF-M5-07 G0 remains OPEN; formal 13+2 identities are still unavailable.

No application, reader, test, fixture, SQL, workflow, canonical data, database, credential, deployment, billing or paid-resource change was made. No CI retry or manual workflow dispatch was initiated in this session. No production operation or PR lifecycle action was performed.

**M5 NOT ACCEPTED. M6 CLOSED / NOT ELIGIBLE.**

## 8. Next bounded actions

1. Obtain the exact owner decision that defines the WP-M5.7 archive and browser-only host scope; then implement only the approved host/layout contract with pinned source fixtures and offline tests.
2. Keep the two container-dependent suites NOT RUN until a stable, verified, cost-safe image-pull path exists. Do not add shared-registry credentials or introduce paid AWS resources as a workaround.
3. Continue R10 residual reconciliation without repeating the completed WBMSC parser proposal, Termux/archive recovery sweep, O3 holdout inventory or CF-M5-11 fixture audit.

