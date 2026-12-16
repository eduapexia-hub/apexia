# Senior Session 514 — B2G-8.3 metadata-only lineage hardening (16 December 2026)

## Executive result

**Implemented and verified on PR #37.** The Session513 lineage generator was tightened so it reads only Git tree/blob metadata for the exact release commit. It does not open, parse, hash or otherwise inspect source/output blob contents. The full unsigned manifest is retained as a GitHub Actions artifact.

- Branch head: `395bbf4d6965fa4539b1cedbc2e781dec5cf9400`
- PR #37 merge/test tree: `2e05530f7d1e2c2800a75c9a900f7052fd9b0724`
- [Integrated Actions run #386](https://github.com/eduapexia-hub/apexia/actions/runs/49771326227): **SUCCESS 6/6 jobs**
- B2G-8.3 regression suite: **32/32**
- M5 Python readers/offline contracts: **294/294**
- Life Engine regressions: **189/189**
- Committed Jobs CSV projection parity: **5/5**
- Public-resource inventory: **795 entries; 794 NOT_ADMITTED; 1 EXCLUDED; 0 admitted**

## 1. Starting state and correction

Session513 added an initial lineage generator. During independent review, I found that its first version opened and parsed JSON source/output files to record JSON shapes and content hashes. That exceeded the minimum evidence required and crossed the boundary around the 27 RL1/R9-disputed posts and composites containing them.

Session514 replaces that approach. The Session513 report remains as historical evidence of the first implementation; its 30-artifact digest is superseded by this exact-head metadata-only manifest. No source records were reviewed or changed.

The first Session514 CI attempt (#385) failed one test because the unsafe-path assertion supplied a nonexistent commit, so commit validation correctly failed before path validation. The fixture was corrected to use a real commit for the unsafe-path test; exact-head run #386 then passed.

## 2. Implementation

Updated `scripts/b2g83/lineage-manifest.mjs`, `tests/b2g83/lineage-manifest.test.mjs` and `.github/workflows/b2g93-mail-lifecycle.yml`.

The generator now validates the full release commit, resolves tracked paths with `git ls-tree`, obtains blob byte length with `git cat-file -s`, rejects missing/unsafe/duplicate/symlink paths, and builds a stable metadata-manifest digest. It does not read the working tree or open source, output, generator or consumer file contents. CI emits the full JSON manifest to runner temporary storage and uploads it as a short-retention artifact.

## 3. Exact manifest evidence

- Artifact name: `b2g83-resource-lineage-2e05530f7d1e2c2800a75c9a900f7052fd9b0724`
- Artifact ID: `16986485535`
- Manifest digest: `fc340f99947e6dce3a6c6ed594e64c9b9fb2268d5aa5c5478ae55ce5719b002e`
- Independently recomputed digest: **MATCH**
- Git objects inventoried: **43**
- Source snapshots: **6**
- Producer workstreams: **4**
- Legacy artifact without an identified active producer: **1** — `public/data/jobs/search-index.json`
- Owner-disposition observations: **1** — `RL1-R9-UNTRACED-POSTS`

Workstreams cover the five static CSV projections, vacancy/RSS outputs, active search outputs/client, and the Life public catalogue and its generator inputs.

Manifest flags: `blobContentsRead=false`, `datasetContentParsed=false`, `workingTreeRead=false`; `authenticated=false`, `trustRoot=false`, `cacheUseAuthorized=false`; `admittedResourceCount=0`, `cacheEligible=false`, `serviceWorkerMayConsume=false`.

The manifest is unsigned and review-only. Git blob IDs and its SHA-256 metadata digest do not authenticate source publisher, release origin or correctness.

## 4. Governance and scope limits

- The 27 posts historically marked UNTRACED/internal-only under RL1 were later restored by an R9 AGENT DECISION. The cited approval record is absent from repository/history. Obtain explicit owner disposition before semantic/offline review of those posts or composites containing them. This session did not inspect their contents.
- `public/data/jobs/search-index.json` remains unowned/unmapped; do not delete or change it by inference.
- No source database snapshot ID or common atomic generation ID is established. Per-output `build_for/build_at` values do not prove a shared generation.
- Sitemap/page-tree lineage is explicitly outside this dataset manifest's scope.
- No independent trust root, actual HTTP transfer/device-storage budget, staged atomic recovery/quota/rollback/concurrency, or deployed browser/Android lifecycle proof was produced.
- Zero resources remain admitted to offline cache.

## 5. Branch and milestone state

PR #37 remains **OPEN / DRAFT / UNMERGED**, with its existing base at PR #32 head `0dcd939d3db6d1c286cfcd75b111690963c330db`. No merge, retarget, rebase, deployment, cache activation, data mutation, database operation, secret change or signing-key creation occurred.

PR #35's R10 crosswalk and PR #36's WBMSC reader candidate remain separate branches in the existing stack. PR #37 was not retargeted to them. The R10 owner-confirmed O1–O7 criteria recorded on PR #35 must be reconciled during final stack integration; this PR's older control-document snapshot must not be mistaken for the latest integrated R10 state.

**M5 NOT ACCEPTED. B2G-8.3 NOT SEALED. B2-F G-11 DEFERRED. M6 CLOSED / NOT ELIGIBLE.**

## 6. Next actions

1. Preserve the 27-post owner-decision boundary and request explicit owner disposition before semantic review.
2. Obtain owner/maintainer classification for the legacy search-index artifact and its lifecycle.
3. Decide whether sitemap/page-tree lineage is required in the final B2G-8.3 evidence scope; if included, bind its exact tree input and output without reading file contents.
4. Keep trust-root, real HTTP/device budget, atomic recovery/rollback/quota/concurrency and deployed browser/Android gates open until independently evidenced.
5. Reconcile PR #35 R10 owner criteria, PR #36 WBMSC candidate and PR #37 B2G-8.3 in their existing stack; rerun the complete integrated candidate before M5 acceptance.
6. Do not start M6 before explicit M5 acceptance.

## Explicit non-actions

No canonical recruitment data, source JSON/CSV, database, schema, RLS, grants, API configuration, credentials, secrets, signing keys, deployment, cache admission, retention, PR merge/close/retarget/rebase/ready transition or M6 work.
