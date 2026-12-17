# Senior Session 525 — supplementary GitHub/Supabase recovery-source sweep

**Date:** 16 December 2026 (Asia/Kolkata)  
**Work ID:** `M5-R2-CF-M5-07-GITHUB-SUPABASE-RECOVERY-525`  
**Repository:** `eduapexia-hub/apexia`  
**PR:** #35 — `senior/m5-r10-current-head-reconciliation-2026-12-15`  
**Starting HEAD:** `c2a089b5fe62ce2e0863bceb32b833419a480fea`  
**Scope:** bounded, read-only inventory of the connected Supabase project and remaining GitHub recovery surfaces after Session524. No source acquisition, workflow dispatch, database write or PR-stack operation.

## Takeover and evidence controls

- Re-fetched PR #35 before writing: OPEN / DRAFT / UNMERGED; base remains PR #32 branch `senior/b2g93-alert-runtime-truthfulness-2026-12-10` at `0dcd939d3db6d1c286cfcd75b111690963c330db`.
- Repository-root `ApexJobMasterGPT.md` is canonical, version 3.6 (16 December 2026). The Library result `ApexJobMasterGPT(1).md` is version 3.0 (10 December 2026), so the repository copy controls. No Library mutation was made.
- All database inspection in this session was read-only. No workflow was created or dispatched.

## Supabase inventory

- The connected `apexia Project` is ACTIVE_HEALTHY. The separate `apexia-b2f-validation` project is INACTIVE.
- The Jobs schema contains the existing source, authority, notice and watch-configuration records. A scoped `information_schema.columns` search for crosswalk/adjudication/dispute names and related identity fields returned only operational fields such as `kind_family`, `parser_family`, `listing_url` and `family_id`; no dedicated formal-dispute, adjudication-register or crosswalk table/column was identified in the scanned application schemas.
- A read-only `storage.objects` filename search for `crosswalk`, `adjudicat*`, `register`, `m5`, `backup`, `.zip` and `.bundle` returned zero matching objects. This is a name-filtered search, not a claim that every Storage object or its contents were inspected.
- No database data, schema, grants, policies, migrations or Storage objects were changed.

## GitHub recovery surfaces

- Enumerated the repository's 84 retained GitHub Actions artifacts. They are the existing B2G-4.2/4.3/4.4/4.5/4.6/8.3 acceptance/resource-lineage artifacts; none is named or identified as the missing crosswalk, adjudication register or recovery bundle.
- Found one additional candidate: draft release **B2G-4.1 Recovery Archive**, tag `recovery-archive-2026-12-04`, release ID `468263793`, created 3 December 2026. Its description calls it the original Termux recovery archive uploaded for inspection and recovery.
- The release contains asset ID `828769765`, `apexia-termux-recovery.tar.gz`, size **340,708,326 bytes**, with GitHub-reported digest **SHA-256 `58d28b3452f6383899415942d21eceb44b9fbcfb1c6c56a610d7ac60ea3a21b2`**. GitHub reports download_count 0.
- The release is still **DRAFT / unpublished**. The connected GitHub read action returned metadata only. The binary download route was inaccessible in this runtime, so no archive listing, extraction, file-content search or hash verification was performed. This archive is a **candidate to inspect**, not evidence that it contains the missing crosswalk.

## Result and gate truth

- The Supabase schema and filename search did not recover the formal 13 family + two listing issue identities.
- The Actions artifact inventory did not recover a matching source artifact.
- The draft recovery archive is the only newly identified candidate, but its contents remain uninspected. Do not claim the original register has been recovered.
- **G0 remains OPEN / NOT SATISFIED.** The 15 existing intake slots remain proposal-local placeholders only. The 19 parser/family differences, seven public-label differences, M5-FA-002/-013 listing candidates and M5-FA-023 / Conflict001 remain separate populations.
- **M5 remains NOT ACCEPTED. M6 remains CLOSED / NOT ELIGIBLE.**

## Non-actions and safety

No release publication/visibility change, binary asset extraction, source acquisition, application code, tests, fixtures, workflow, canonical data, reader assignment, database, schema, migration, production, secret, deployment, billing, merge, rebase, retarget, close or branch-history change. No CI dispatched.

The draft release was not made public. Its metadata and digest were recorded without exposing or extracting archive contents that may contain sensitive material.

## One next action

Obtain an owner-authorised, private read path for this existing draft asset and perform a narrowly scoped archive inventory that emits only matching candidate filenames and hashes (not secrets or unrelated file contents). If the asset does not contain the source-bearing register, G0 still requires a separately explicit, exact owner-approved 15-row replacement scope; do not invent identities or repurpose the 19/7 comparison populations.
