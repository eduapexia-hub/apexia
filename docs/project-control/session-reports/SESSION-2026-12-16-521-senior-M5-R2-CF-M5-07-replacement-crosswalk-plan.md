# Senior Session 521 — prepare reversible CF-M5-07 replacement-crosswalk plan

**Date:** 16 December 2026 (Asia/Kolkata)  
**Work ID:** M5-R2-CF-M5-07-REPLACEMENT-CROSSWALK-PLAN-521  
**Scope:** bounded repository evidence review and documentation-only plan preparation.

## Starting checkpoint and live stack

- Repository: eduapexia-hub/apexia.
- Branch: senior/m5-r10-current-head-reconciliation-2026-12-15.
- Starting PR #35 HEAD/ref: 34d51ded6c30281a1ad16ab116f8235c16ccf9b1.
- PR #35: OPEN / DRAFT / UNMERGED; base remains exact PR #32 HEAD 0dcd939d3db6d1c286cfcd75b111690963c330db.
- PR #32: OPEN / DRAFT / UNMERGED.
- PR #36: OPEN / DRAFT / UNMERGED; its base ref names PR #35's branch and recorded base begins f5a6f679. It was not rebased or retargeted.
- PR #37: OPEN / DRAFT / UNMERGED; sibling on PR #32.
- No PR lifecycle operation, merge, rebase, retarget or review change was performed.

## Work performed

1. Read canonical repository manual v3.4, Session520, current control centre, M5 carry-forward, B0 recovery audit, M5 decisions, R10 crosswalk matrix and Session516–518 reports.
2. Re-fetched historical 214-authority source, historical P4 parse JSON, P4 readiness snapshot, current 268-authority catalogue, 62-row M5 assignment CSV, reader/evidence-only overlay and decision record. Their blob SHAs match Session520 source references.
3. Checked the missing-source boundary against B0 recovery audit and the original Session13 recovery report. Historical 214-source recovery is present with qualifications; the original P4-to-M5 family/route crosswalk and row-level adjudication register remain absent from reachable repository evidence.
4. Compared full P4 readiness entries with the reconstructed 62-row assignments. The two known raw-string truncations remain at M5-FA-002 and M5-FA-013. Complete original strings remain in the pinned P4 readiness artifact; reconstructed effective listing URLs remain blank. This does not prove these are definitively the formal two listing adjudication IDs or validate either route.
5. Prepared a separately labelled reversible sidecar plan with explicit unresolved row slots, source hierarchy, row schema, approval gates, validation and rollback. No replacement crosswalk or row decision was created.

## Key findings and residual gaps

- Historical source: 214 authorities with historical parser metadata, recovered with qualifications.
- P4: 145 readiness hosts; 62 LIST-PARSEABLE; remaining 83 split into 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND and 16 NEEDS-BROWSER.
- M5: 62 assignment rows explicitly reconstructed from P4/current catalogue; not the original crosswalk and no original source-authority ID is present.
- Formal 13 family dispute IDs: not identified in accessible original evidence. No IDs have been inferred.
- Formal two listing issue IDs: not confirmed. M5-FA-002 and M5-FA-013 are candidate references only; full P4 strings are preserved, effective URLs remain blank.
- Session517's 19 historical-parser/current-family differences and Session518's seven public-label differences remain separate completed classifications, not substitutes for the 13 formal family disputes.
- M5-FA-023 / Conflict001 remains separately unresolved.
- The owner's approval and this handoff authorise preparation of the plan only. Adoption of the method, row decisions, canonical application and any new external source acquisition remain pending.

## Plan and report artifacts

- Plan: docs/project-control/evidence/CF-M5-07/CF-M5-07_REPLACEMENT_CROSSWALK_PLAN_SESSION521.md.
- Report: docs/project-control/session-reports/SESSION-2026-12-16-521-senior-M5-R2-CF-M5-07-replacement-crosswalk-plan.md.
- Plan state: DRAFT / OWNER REVIEW REQUIRED / NOT APPROVED FOR ADJUDICATION OR CANONICAL USE.

## Validation and CI truth

- No application tests, reader tests, builds or GitHub Actions were run.
- Last tested application/workflow candidate remains ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7. Integrated Actions 49611328100 SUCCESS 6/6 and standalone row-free probe 49611328116 SUCCESS remain bound only to that exact SHA.
- No CI result is claimed for the Session521 documentation update.
- No public-source fetch or network acquisition was performed.

## Change boundary and milestone state

Only project-control/continuity documentation and the proposed plan/report were changed on PR #35's existing docs branch. No canonical data, assignment CSV, reader, parser, fixture, app/runtime, tests, workflows, database, schema, migration, production configuration, secrets, deployment, billing or external source changed.

- R2 / B2 / CF-M5-07: OPEN.
- F9.3-007 / F9.3-011: OPEN.
- F9.3-010: HARD BLOCKER for production DDL / ACL / RPC / migration changes.
- B2G-8.3: OPEN / NOT SEALED.
- B2-F G-11: DEFERRED / OPEN / NOT SEALED.
- **M5: NOT ACCEPTED.**
- **M6: CLOSED / NOT ELIGIBLE.**

Next action: owner review the proposed method and confirm provenance-backed 13 family and two listing issue IDs before any row-level proposal is written. If the original issue list cannot be recovered, the exact replacement scope must be separately approved. No canonical value is to be changed on the basis of this plan alone.


## Library mirror handoff status

The Library entry `/ApexJobMasterGPT.md` was listed as version ID `3`, 16,384 bytes, with Editor role. Canonical repository v3.5 contains 89,126 characters. The Library copy was materialized, but exact canonical bytes could not be fetched into the runtime container because network name resolution failed. No Library overwrite was attempted. The mirror remains unsynchronized; do not replace it with a partial file. Continue to use the repository-root manual as canonical and synchronize the mirror only when the exact bytes can be transferred and verified.
