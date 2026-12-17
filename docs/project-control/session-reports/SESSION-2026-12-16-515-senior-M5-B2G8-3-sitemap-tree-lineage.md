# Senior Session 515 — B2G-8.3 sitemap and route-tree lineage closure (16 December 2026)

## Executive result

**Implemented and verified on PR #37.** The metadata-only lineage manifest now includes the complete feeds producer outputs: vacancy CSV, RSS and the canonical root sitemap. It binds the sitemap's allowlist, robots policy and exact `public/jobs` Git tree identity, and records the retired Jobs-only sitemap as absent.

- Branch head tested: `64058843299662b190f83616a4d1695cbccf287e`
- Exact PR merge/test tree: `62d3c2aa1389b76106093faea13eb1740af59a2c`
- [Integrated Actions run #391](https://github.com/eduapexia-hub/apexia/actions/runs/49773055588): **SUCCESS 6/6 jobs**
- B2G-8.3 regression suite: **34/34**
- Service-worker regressions: **28/28**
- Resource-policy tests: **10/10**
- Resource-deletion tests: **16/16**
- Sitemap/P4 regressions: **31/31**
- M5 Python readers/offline contracts: **294/294**
- Life Engine regressions: **189/189**
- Static CSV projection parity: **5/5**
- Public-resource inventory: **795 entries; 794 NOT_ADMITTED; 1 EXCLUDED; 0 admitted**

## 1. Why this follow-up was necessary

Session514 corrected the first Session513 manifest so no dataset/blob contents were opened or parsed. A final producer review showed that `app/jobs/_gen/feeds.mjs` generates three outputs, not two: `public/data/jobs/vacancies.csv`, `public/jobs/rss.xml` and `public/sitemap.xml`. The sitemap consumes relations/authorities, `app_sitemap_allowlist.json`, `public/robots.txt` and the generated `public/jobs` route tree; it also retires `public/jobs/sitemap.xml`.

Leaving the sitemap/page-tree out of the manifest would have left a known producer-output gap. Session515 closes it without opening any page or data contents.

## 2. Implementation

Updated:
- `scripts/b2g83/lineage-manifest.mjs`
- `tests/b2g83/lineage-manifest.test.mjs`

Manifest schema advanced to `apexia.b2g83.resource-lineage-manifest/3`. The vacancy/RSS producer workstream now also records:
- input files `app/jobs/_gen/app_sitemap_allowlist.json` and `public/robots.txt`;
- output `public/sitemap.xml`;
- directory input `public/jobs`, represented by its exact Git tree SHA and tree-object size;
- expected-absent output `public/jobs/sitemap.xml`, asserted absent from the exact release tree.

The directory tree SHA is `1402e219e693a0358c952df2037d2673070c4495` (tree object size 738 bytes). The repository tree contains 1,471 paths under `public/jobs`, including 726 HTML files. The sitemap generator's P4 checks confirm 688 Jobs URLs, zero expected routes missing and zero sitemap responses not 200.

The generator still reads Git metadata only: `git ls-tree` for file/tree identities and `git cat-file -s` for object sizes. It does not open blob/tree contents or read the working tree. New tests cover directory-tree binding, expected-absent paths, rejection when an allegedly absent path exists, and rejection when a file is supplied as a directory input.

## 3. Exact manifest evidence

- Schema: `apexia.b2g83.resource-lineage-manifest/3`
- Artifact name: `b2g83-resource-lineage-62d3c2aa1389b76106093faea13eb1740af59a2c`
- Artifact ID: `16986257156`
- Manifest digest: `0fae784a4dda0a67c2a7ec1472dbb385e324378e8e7eab82d38ca2822ebd43f0`
- Independently recomputed digest: **MATCH**
- Downloaded artifact ZIP SHA-256: `9790015f63ee5146b59f82ab8bd37e2906a2413f7f9b56d23b968b37515a4880`
- File blobs: **46**
- Directory tree objects: **1**
- Explicit absent-path assertions: **1**
- Source snapshots: **6**
- Producer workstreams: **4**
- Unmapped legacy artifact: **1** — `public/data/jobs/search-index.json`
- Owner-disposition observations: **1** — `RL1-R9-UNTRACED-POSTS`

The four workstreams are static CSV projections; vacancy/RSS/sitemap; active search; and Life public catalogue. The sitemap workstream binds four file inputs, three outputs, one directory input and one expected-absent path.

Manifest flags:
- `blobContentsRead=false`
- `treeContentsRead=false`
- `datasetContentParsed=false`
- `workingTreeRead=false`
- `authenticated=false`
- `trustRoot=false`
- `cacheUseAuthorized=false`
- `admittedResourceCount=0`
- `cacheEligible=false`
- `serviceWorkerMayConsume=false`

## 4. Governance boundaries and remaining gaps

- The 27 posts historically marked UNTRACED/internal-only under RL1 were later restored by an R9 AGENT DECISION. The cited approval record is absent from repository/history. Explicit owner disposition is still required before semantic/offline review of those posts or composites containing them. No content was inspected.
- `public/data/jobs/search-index.json` remains producer/consumer-unmapped. Do not delete or change it by inference.
- No source database snapshot ID or common atomic generation ID is established. Per-output `build_for/build_at` values do not prove a shared generation.
- The manifest is unsigned/review-only. Git object identity and its metadata digest do not authenticate the source publisher or release origin.
- No independent trust anchor, actual HTTP transfer/device-storage budget, staged atomic recovery/quota/rollback/concurrency or deployed browser/Android lifecycle proof was produced.
- All 795 resources remain unadmitted: 794 NOT_ADMITTED, 1 EXCLUDED, 0 admitted.

## 5. Branch, owner and milestone state

PR #37 remains **OPEN / DRAFT / UNMERGED**, with its existing base at PR #32 head `0dcd939d3db6d1c286cfcd75b111690963c330db`. No merge, retarget, rebase, deployment, cache activation, data mutation, database operation, secret change or signing-key creation occurred.

PR #35 R10 and PR #36 WBMSC remain separate branches in the existing stack. Session502 on PR #35 records the owner's O1–O7 criteria disposition; this newer owner decision is not yet inherited by sibling PR #37. Preserve branch relationships and do not ask the owner to reconfirm O1–O7. Final integration still needs one exact candidate with all branches reconciled.

The Library copy `/ApexJobMasterGPT.md` is version 2 and stale relative to the repository-root canonical manual (version 3.0). The repository-root manual is the authority and has been updated through Session514; the Library mirror was not mutated in this session.

**M5 NOT ACCEPTED. B2G-8.3 NOT SEALED. B2-F G-11 DEFERRED. M6 CLOSED / NOT ELIGIBLE.**

## 6. Next actions

1. Obtain explicit owner disposition for the 27 RL1/R9-disputed posts before any semantic review.
2. Obtain owner/maintainer classification for the legacy search-index artifact and its lifecycle.
3. Keep independent trust, exact HTTP evidence, actual transfer/device storage, atomic recovery/quota/rollback/concurrency and deployed browser/Android lifecycle gates open until evidenced.
4. Reconcile PR #35 R10, PR #36 WBMSC and PR #37 B2G-8.3 in their existing stack; rerun the complete integrated candidate before M5 acceptance.
5. Keep M6 closed until explicit M5 acceptance and separate M6 approval.
6. Synchronize the stale Library manual mirror only through an explicitly authorized Library update.

## Explicit non-actions

No canonical recruitment data, source JSON/CSV, database, schema, RLS, grants, API configuration, credentials, secrets, signing keys, deployment, cache admission, retention, PR merge/close/retarget/rebase/ready transition or M6 work.
