# Senior Session 526 — private Termux recovery archive inspection

**Date:** 16 December 2026 (Asia/Kolkata)  
**Work ID:** `M5-R2-CF-M5-07-TERMUX-ARCHIVE-INSPECTION-526`  
**Repository:** `eduapexia-hub/apexia`  
**Branch / PR:** `senior/m5-r10-current-head-reconciliation-2026-12-15` / PR #35 (OPEN / DRAFT / UNMERGED)  
**Starting HEAD:** `63bd670a9e61bdc28be7a1610e987dd6a392d85d`  
**PR base:** PR #32, `senior/b2g93-alert-runtime-truthfulness-2026-12-10` at `0dcd939d3db6d1c286cfcd75b111690963c330db`

## Purpose and scope

Complete Session525's single next action: privately inspect the already-existing Library copy of `apexia-termux-recovery.tar.gz` for source-bearing CF-M5-07 crosswalk/adjudication material. This was a bounded, offline archive inventory and targeted metadata/content search. No external-source acquisition, full project extraction, production operation, workflow dispatch or PR lifecycle operation.

## Canonical instructions and live baseline

- Re-fetched PR #35 and PR #32 metadata. PR #35 remains OPEN / DRAFT / UNMERGED at starting HEAD `63bd670a9e61bdc28be7a1610e987dd6a392d85d`; its base remains the exact PR #32 head `0dcd939d3db6d1c286cfcd75b111690963c330db`.
- Repository-root `ApexJobMasterGPT.md` v3.6 is canonical. The Library mirror is v3.0 and remains stale; it was not overwritten.
- Existing tested application/workflow candidate remains `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`, Actions run `49611328100` SUCCESS 6/6 and standalone probe `49611328116` SUCCESS. These results remain tied only to that exact SHA.
- GitHub compare from the tested candidate to starting HEAD reports 70 commits ahead / 0 behind and 38 changed paths, all documentation/control files. No new CI or application test is claimed.

## Archive integrity and inventory

- Library file: `/apexia-termux-recovery.tar.gz`; size 340,708,326 bytes.
- Independently computed SHA-256: `58d28b3452f6383899415942d21eceb44b9fbcfb1c6c56a610d7ac60ea3a21b2`.
- Result: exact match to the GitHub release asset's recorded SHA-256.
- Tar inventory: 13,688 entries; 610,976,032 bytes across regular files.
- The archive contains a project snapshot, an embedded `.git` repository, historical project-control records, the recovered B0 historical-source package and nested research/AB0/BB0 ZIP archives.
- The embedded Git repository was inspected offline without importing its working tree into the live repository. It contains two local branch refs, one remote-tracking ref and one tag; 68 reflog entries; and two unreachable commits. Both unreachable commits are WIP/index commits on the historical B2G-1 branch and contain only three B2G test/design-file changes. They do not contain a CF-M5-07 crosswalk or adjudication register.
- The embedded Git object/path inventory contains the historical `authorities.json` only at the already-known recovered-snapshot path under `docs/project-control/evidence/research-recovery-20261124/...`. No standalone original `data/authorities.json`, `crosswalk_v2.json/.csv`, `family_reconciliation.json` or `adjudication_register.json` path was recovered.
- The two nested B0/research recovery ZIPs were inventoried by filename. They contain the same recovered historical `authorities.json` snapshot; no formal CF-M5-07 issue register was found.
- A targeted text scan covered 576 files (approximately 28.6 MB) under the archive's `docs/project-control/` and `docs/m5/` trees. References to “13 family + 2 listing” remain count-level statements; no source-bearing exact formal 13+2 issue list was found.

## Findings and gate disposition

1. **The archive is genuine relative to the published asset metadata:** its independently computed SHA-256 matches exactly.
2. **The archive does not recover the missing modern CF-M5-07 source-bearing crosswalk/adjudication register** in the inspected filesystem inventory, embedded Git refs/history, nested recovery ZIPs or targeted M5/project-control text.
3. The archive does preserve the historical 214-authority parser recovery material. That historical B0 deliverable is already accepted with qualifications and is not the missing modern P4-to-M5 family/route/identity crosswalk.
4. Keep the following populations separate:
   - 13 formal family adjudications and two formal listing adjudications — identities still unrecovered;
   - 19 historical-parser/current-implementation-family comparisons (Session517);
   - seven historical/current public-label differences (Session518);
   - M5-FA-002 and M5-FA-013 — listing-truncation candidates only, not proven formal listing issue IDs;
   - M5-FA-023 / Conflict001 — separate identity conflict.
5. Owner decision `D-M5-R2-CF-M5-07-SIDECAR-METHOD-522` approves the reversible sidecar method and non-adjudicative intake preparation only. It does not approve row-specific adjudication, proposed mapping values, formal issue identities or canonical application. The 15 FAM/LIST placeholders remain staging keys only.
6. **G0 remains OPEN / NOT SATISFIED.** G1's nine source-hash pins remain as previously verified; G2 row evidence and G3 owner disposition have not started; G4/G5 formal sidecar generation/validation and G6 canonical application remain NOT STARTED / NOT AUTHORISED.

## Safety and non-actions

No release publication or visibility change; no whole-archive public sharing; no external-source acquisition; no canonical authority/assignment/reader/profile/route change; no app, test, fixture or workflow change; no database/schema/migration/production change; no secret, deployment or billing change; no merge, rebase, retarget, close, ready transition, force-push or branch rewrite. No CI dispatched. The full archive was not extracted; only its tar inventory, selected relevant text files and embedded Git metadata were inspected in the private working area.

## Next action / stop condition

The archive recovery lead is exhausted for the missing formal register. Do not repeat the archive, Supabase, Actions-artifact, GitHub issue/code/branch or Session506 finite source searches.

Resume CF-M5-07 only when one of these exact G0 inputs is available:
- the original source-bearing crosswalk/adjudication register or a sanitised Git object bundle with provenance; or
- a separately recorded, explicit owner-approved formal list of exactly 15 stable row IDs, classified as 13 family and two listing rows.

General permission to continue and the Session522 method approval do not identify those rows. Do not infer them from the 19/7 comparison populations or the two listing candidates. After G0 is satisfied, continue the already-approved reversible sidecar method; keep canonical application behind its separate gate.

**Acceptance truth:** R2 / B2 / CF-M5-07 OPEN; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.
