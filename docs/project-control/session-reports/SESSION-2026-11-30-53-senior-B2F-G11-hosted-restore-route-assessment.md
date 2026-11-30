# Senior Session 53 — B2F G-11 zero-cost hosted PostgreSQL 17 restore-route assessment

**Date:** 2026-11-30  
**Timezone:** Asia/Kolkata (UTC+05:30)  
**Role:** Senior / sole developer  
**Repository:** `eduapexia-hub/apexia`  
**Working branch:** `senior/m5-b2f-acceptance-2026-11-29`  
**Verified starting HEAD:** `eda44fcf505109c558bda5b9a49c19c40de4fe42`  
**Verified candidate HEAD after control-record updates (before this final report metadata commit):** `648498bf4aeaf5660c1b1378d142220fea142604`  
**Workstream:** M5 → B2 → B2F → G-11 / B2F-BACKUP-001  
**Change scope:** Project-control documentation only. No workflow, source, database, secret, deployment, billing or production change.

## Objective and scope

Continue from Session 52 without repeating Android PRoot package-script experiments. Assess whether a zero-cost, isolated PostgreSQL 17 restore rehearsal can be performed using an ephemeral hosted runner, and identify the prerequisites and safety boundaries before any execution.

## Context recovered

Read the current candidate-branch project-control records:
- `CURRENT_STATE.md`
- `BLOCKERS.md`
- `ACCEPTANCE_GATES.md`
- `SESSION_LOG.md`
- `session-reports/README.md`
- Session 52 report: `SESSION-2026-11-30-52-senior-B2F-G11-PRoot-service-policy-safety-boundary.md`

Reviewed the current candidate workflow `.github/workflows/m5-reader-tests.yml` and current PR #12 metadata.

## Findings — observed facts

1. The user clarified that the earlier diagnostics were run inside Ubuntu PRoot after the prior agent had previously exited from Ubuntu. The confirmed environment is Ubuntu 24.04.5 LTS, ARM64/aarch64, 8 processors, approximately 7.2 GiB RAM with 2.8 GiB available at the time of inspection, and 98 GiB free storage. GCC, Make and Clang resolve to Termux-host paths exposed inside PRoot. This clarification does not change Session 52's package-service safety decision.
2. Repository metadata confirms `eduapexia-hub/apexia` is **private**. Current PR #12 is OPEN / DRAFT / UNMERGED, head branch `senior/m5-b2f-acceptance-2026-11-29`, head SHA `eda44fcf505109c558bda5b9a49c19c40de4fe42`. No merge was performed.
3. The existing candidate workflow uses standard GitHub-hosted Ubuntu runners and sets 5-, 10- and 20-minute job timeouts. It uploads only small test/build logs as Actions artifacts with 14-day retention. It does not currently provide a PostgreSQL 17 restore environment or a backup-storage design.
4. GitHub's current official documentation says private-repository Actions usage draws from plan-included compute and storage allowances; usage beyond included allowances may be billed. The current GitHub Free plan listing shows $12/month included compute usage and 500 MB artifact storage. The actual remaining allowance and the account's effective budget/stop-usage configuration were not accessible through the available repository connector and were **not verified**.
5. GitHub's official runner reference documents standard Ubuntu 24.04 hosted runners with 4 CPUs, 16 GB RAM and 14 GB SSD. GitHub documents PostgreSQL service containers for Ubuntu workflows. This makes a temporary PostgreSQL 17 restore test technically plausible, subject to workflow design and exact cost controls.
6. GitHub Actions artifacts are not a durable backup destination. The current repository workflow uses 14-day retention, and the Free-plan artifact storage allowance is 500 MB. A backup larger than the available artifact/storage allowance cannot be treated as safely retained there.
7. Dropbox Basic's official plan documentation states 2 GB free storage. A Dropbox integration was surfaced as a possible connection, but no Dropbox account, available quota, plugin connection, file upload or storage operation was verified. The user must not upload an unencrypted database dump; client-side encryption is mandatory if this route is later approved.

## Assessment — recommendation, not execution

**Preferred technical candidate:** a dedicated, narrowly scoped GitHub-hosted Ubuntu 24.04 workflow that starts a PostgreSQL 17 service container, restores a supplied encrypted application-schema dump into that isolated disposable service, performs catalog/object/row-count and application smoke checks, records restore timings and a verification manifest, and destroys the runner at job completion.

This is only a candidate. It must not be added or run until:
- the owner verifies the remaining included GitHub Actions compute allowance, artifact/storage headroom, and a hard stop against paid overage;
- the encrypted dump's expected size is known and a durable, free, independent storage destination with enough actual available capacity is confirmed;
- the dump is encrypted before leaving the trusted export environment; its checksum, encryption/decryption verification, key custody and retention are defined;
- a dedicated workflow is reviewed for least privilege, no production writes, no plaintext dump artifacts/logs, no secrets in output, no untrusted PR execution, and no persistent service/data;
- the production export scope, schema exclusions and platform-managed Auth/Storage/configuration limitations are reviewed separately, with explicit production-export approval.

GitHub Actions artifacts may be used only as a temporary transfer mechanism if their size/retention constraints are satisfied; they are not the long-term backup. Dropbox Basic may be considered only if the encrypted archive fits within the user's verified remaining free quota. No assumption is made that Dropbox is connected or that 2 GB is sufficient.

## Official sources reviewed (2026-11-30)

- GitHub Actions billing and included usage: https://docs.github.com/en/actions/concepts/billing-and-usage
- GitHub Actions billing model: https://docs.github.com/en/billing/concepts/product-billing/github-actions
- GitHub plan pricing: https://github.com/pricing
- GitHub hosted runner specifications: https://docs.github.com/en/actions/reference/runners/github-hosted-runners
- GitHub PostgreSQL service containers: https://docs.github.com/en/actions/tutorials/use-containerized-services/create-postgresql-service-containers
- Dropbox Basic plan: https://help.dropbox.com/plans/dropbox-basic-faq

## Actions actually performed

- Read-only GitHub repository metadata, PR #12 metadata, candidate workflow and project-control records.
- Reviewed official GitHub and Dropbox documentation.
- Identified the hosted-runner route as technically plausible but not yet cost-cleared or storage-cleared.
- Updated project-control documentation on the existing candidate branch only.

## Explicit non-actions

- No GitHub Actions workflow was triggered, dispatched, re-run or modified.
- No billing page, budget, payment method or account setting was changed.
- No new secret was created or changed.
- No Supabase production or validation connection/query/write was made.
- No production dump, encryption, checksum, restore or rollback was performed.
- No Dropbox connection, upload or account operation was performed.
- No PRoot package, PostgreSQL service or cluster operation was performed.
- No app source, migration, deployment, production database or PR merge was changed.

## Gate disposition

- **G-11:** PARTIAL / OPEN / BLOCKED. No trusted encrypted dump, independent retained copy, PostgreSQL 17 restore or rollback evidence exists.
- **B2F-BACKUP-001:** OPEN / CRITICAL.
- **B2F:** NOT SEALED.
- **B2G:** BLOCKED.
- **M5:** NOT ACCEPTED.
- **PR #12:** OPEN / DRAFT / UNMERGED; do not merge.

## Next actions

1. **Owner — cost preflight (read-only):** inspect GitHub Settings → Billing and licensing → Usage; report remaining included compute, Actions artifact/storage usage and whether a zero-dollar budget with “stop usage when budget limit is reached” is enabled. Do not trigger any workflow.
2. **Owner — storage preflight:** identify a free cloud destination and its actual remaining capacity. Dropbox Basic is 2 GB only if the account is on that plan and has that space available; another existing free destination may be used. Do not upload anything yet.
3. **Senior — after those facts are known:** calculate whether the route fits the actual quotas; design a dedicated disabled-by-default PG17 restore workflow and present its exact scope for explicit approval.
4. **Owner + Senior — separate approval:** approve production logical export only after schema exclusions, encrypted storage, key custody, checksum and restore-destination plan are complete.

## Handover

Do not return to PostgreSQL package installation in Android PRoot. Do not trigger Actions until the actual included allowance and hard-stop settings are confirmed. Do not treat a successful ephemeral restore as a durable backup unless the encrypted dump is independently retained and its integrity/decryption checks pass. Keep production untouched and B2G blocked.
