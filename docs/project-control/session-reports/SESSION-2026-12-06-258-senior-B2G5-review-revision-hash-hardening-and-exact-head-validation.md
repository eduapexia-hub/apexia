# Senior Session 258 — B2G-5.6 review revision hash hardening and exact-head validation (2026-12-06)

## Scope and recovered state

Continued the B2G-5 offline-only contract work from Session 257. Read the master senior operating agreement, current B2G-5 architecture/acceptance records, project-control state, work register, archive index and prior handover. B2G-4 remains owner-accepted/sealed with qualifications. B2F G-11 remains deferred. M5 is not accepted; B2G-6/M6 are not started.

Repository: `eduapexia-hub/apexia`  
Branch: `senior/b2g-1-data-foundation-2026-12-01`  
The connector did not expose the exact branch tip at session start; it did establish that the branch was five commits ahead of the earlier run-109 checkout SHA `b673766edd51b823ceeba2acb3dfd2a288bdfbab`. The last verified session candidate before this work was `1f96b99cd31a9735c6672fb826245fd67f07b402`.

## Investigation and finding

The B2G-5.6 review lifecycle accepted any nonempty, trimmed revision string for both the initial published revision and a proposed correction. This was inconsistent with the canonical lowercase 64-hex SHA-256 contracts already used by capture identity, snapshot diff and batch manifests. A malformed initial or correction revision could therefore enter the approval/publication audit chain.

## Changes

Updated `app/jobs/_watch/review_lifecycle.py`:
- Added one canonical SHA-256 format predicate.
- Validate the initial published revision hash at lifecycle construction.
- Validate proposed correction hashes before changing pending lifecycle state.
- Preserve the existing requirement that a correction differs from the currently published revision.

Updated `app/jobs/_tests/m5/test_review_lifecycle.py`:
- Replace shorthand revision labels with deterministic SHA-256 fixtures.
- Add malformed initial-hash coverage.
- Add correction-hash rejection for short, overlong, uppercase, whitespace-padded and non-hexadecimal values.
- Retain valid correction approval/publication and correction-rejection preservation coverage.

Commits:
- Implementation: `a2c16ce67d68f75828afdd208080887404c591fa`
- Test / exact candidate: `212b94f206c07c0e47534ce5e5444388c596819f`

## Exact-head validation

GitHub Actions run **47632844948 (run 111)** checked out exact candidate `212b94f206c07c0e47534ce5e5444388c596819f` and completed **SUCCESS**.

Evidence:
- B2G-5 Python offline suites: **77 tests passed**.
- Syntax checks and all configured B2G-4.2 through B2G-4.6 / B2G-2 regression and generated-output checks passed.
- Frozen B2G-1 snapshot manifest: ten committed artifacts matched exact Git blob hashes.
- Route reconciliation: 688 expected, 688 generated and 688 sitemap routes; seven notice fragments checked; no route discrepancy.
- Internal link check: 688 pages, 13,843 internal links, zero broken links and zero missing fragments.
- Generated Jobs/Life output was committed successfully by the workflow as `b31858bf1ad1d1eb514a2d45fc6f238169889cd5` (three generated Life files: build report, catalogue and service worker). The branch was verified identical to this resulting head.
- Artifact `15980696126`, SHA-256 `a0085866cdc036e105e98f7e2f401bcbbafc73e0a51f1bdf79e608d86b467e1a`.

Run 109 (`47629021062`) is also reconciled: it passed 76 Python tests and the configured validation through generated-output checks, but its final push failed because the branch had advanced beyond its checkout. It was not an exact-head run for Session 257's reported candidate. Run 111 is the successful exact-head validation and supersedes that publication race for the current candidate. No force-push was used.

## Current B2G-5 disposition

- **5.1 Scope/architecture:** OPEN. B2G-0 Worker/Cron wording still conflicts with M5 v2's M6/M7 scheduling boundary; no scope change inferred.
- **5.2 Identity/provenance/completeness:** offline contract PASS; canonical SHA-256 consistency now includes initial and correction review revisions.
- **5.3 Secure transport:** offline policy only; no actual DNS resolution, socket, peer pinning or HTTP client; NOT PRODUCTION SAFE.
- **5.4 Snapshot diff:** offline contract PASS; incomplete polls fail closed.
- **5.5 Batch/recovery:** in-memory model only; existing sequential persistence adapter can leave partial Stage 1/Stage 2 rows; whole-batch database atomicity and durable recovery remain unproven.
- **5.6 Review/publication:** offline lifecycle contract PASS for canonical revision binding, explicit approval, correction rejection and publication binding; authentication, durable audit/evidence and publishing integration remain absent.
- **5.7 Zero-cost feasibility:** published limits documented; workload and account-specific headroom NOT ESTABLISHED.
- **5.8 End-to-end integration:** 77/77 offline tests and exact-head workflow PASS; broader integration and milestone acceptance remain open.

No source network polling, Worker/Cron activation, database/schema/write, secrets, deployment, billing, paid service, production or PR merge occurred. B2G-5 remains IN PROGRESS and is not sealed.

## Next action

Continue the remaining offline B2G-5 integration and gate review. Resolve the B2G-0 versus M5 v2 scope boundary before any scheduled runtime proposal or implementation. Keep B2G-5 open until each applicable gate has evidence and the owner receives a clear acceptance recommendation. Do not start B2G-6 or M6 by implication; M5 owner acceptance remains a separate prerequisite for M6.


## Bootstrap governance reconciliation

- Re-read the complete `ApexJobMasterGPT.md` operating agreement and checked the current project-control records and archive index.
- Verified PR #15 remains OPEN / DRAFT / UNMERGED; current working branch is `senior/b2g-1-data-foundation-2026-12-01`. The exact starting tip was not exposed by the connector; the branch was five commits ahead of run-109 checkout SHA `b673766...` at initial comparison. The final control-record branch head is verified separately in the owner handover.
- Verified the separate immutable audit branch `audit/m5-independent-dossier` exists and is three commits ahead of its initial dossier commit `5f509a9...`; its changes are limited to audit-dossier documentation. PR #1 remains OPEN / UNMERGED. The audit branch/dossier was read-only; no edits or merge were made. Its 2026-11-25 snapshot still concludes M5 NOT READY / NOT ACCEPTED and preserves the distinct 268 / 145 / 62 populations and outstanding source, syllabus, classifier and persistence gaps.
- Junior register review: J-SOURCE-001 and J-SOURCE-002 are accepted with qualifications; J-SOURCE-003 is READY but is outside this B2G-5 task and was not assigned or started. No junior work was delegated in this session.
- No independent senior reviewer participated in this session. The code was reviewed by the acting senior and validated by automated GitHub Actions; CI is not represented as independent review.
- No owner scope/acceptance-definition change was made. The B2G-0 Worker/Cron versus M5 v2 M6/M7 boundary remains unresolved, and the master rule prohibiting M6 before M5 owner acceptance remains in force.
