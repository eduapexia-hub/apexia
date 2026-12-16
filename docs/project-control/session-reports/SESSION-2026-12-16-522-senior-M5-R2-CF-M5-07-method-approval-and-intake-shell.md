# Senior Session 522 — owner-approved CF-M5-07 method and intake-shell preparation

**Date:** 16 December 2026 (Asia/Kolkata)  
**Work ID:** M5-R2-CF-M5-07-SIDECAR-METHOD-APPROVAL-AND-INTAKE-SHELL-522  
**Repository:** eduapexia-hub/apexia  
**Branch:** `senior/m5-r10-current-head-reconciliation-2026-12-15`  
**PR:** #35 OPEN / DRAFT / UNMERGED; base PR #32 exact HEAD `0dcd939d3db6d1c286cfcd75b111690963c330db`  
**Starting HEAD:** `f8a47544fb49f5b6229e6384f7e42a6cd7db7c30`  
**Scope:** owner decision recording, source-hash re-verification and non-adjudicative intake-shell staging.

## Owner decision

The owner explicitly approved the Session521 reversible replacement-crosswalk method and authorised continued development. This is recorded as **D-M5-R2-CF-M5-07-SIDECAR-METHOD-522**: adoption of the Session521 method for a separately labelled reversible sidecar and continued preparation work.

The approval is bounded to method/intake preparation. It does not approve any actual row-level adjudication, proposed value, canonical mapping, route change, new source acquisition, production change, PR lifecycle action, M5 acceptance or M6 activation.

## Source baseline and provenance

All nine input blobs pinned by Session521 were re-fetched from the live PR #35 branch and exact SHA matched **9/9**:

| Input | Blob SHA |
|---|---|
| Historical 214-authority snapshot | 91f5f60ccd178c09152a90f330538e9d2006ce29 |
| Historical P4 parse metadata | 9ac89ce78bbbecbc86c27119bf9a2319eb2f67e7 |
| P4 readiness snapshot | 779ec5c75ddd9d6d7c8d3a71555db78fdfa4860f |
| Current 268-authority catalogue | 49b08381ec2af26409c3714860d9a094c4295b2d |
| Reconstructed 62-row M5 assignments | 2aaeb9702e14429ed59f6ecdbd9350867e99b9f7 |
| Reader/evidence overlay | a0113ddaa52de15caf28c667dbf02627b753634c |
| M5 decisions | a5412e4afbd2c0b4a14536d5a586c2b41de77818 |
| B0 original-crosswalk recovery audit | 22f12044f209a8afe41382b3464183a15cd9ab32 |
| Session520 report | 1c7c5055bde79d90a0fb3dc9aebca5047b57b454 |

This is a source-manifest hash freeze only. It does not prove identity, operational reader family, route validity or the missing formal issue IDs.

## Intake shell created

Created `docs/project-control/evidence/CF-M5-07/CF-M5-07_REPLACEMENT_CROSSWALK_INTAKE_SHELL_SESSION522.json`.

The file contains exactly 15 unique proposal-local slots: FAM-01…FAM-13 and LIST-01…LIST-02. Formal issue IDs remain null. Old and proposed values remain null. The two listing slots reference M5-FA-002 and M5-FA-013 as **candidate assignment references only**. Their status remains unconfirmed; effective listing URLs remain null.

Structural validation performed on the generated JSON:
- 15 slots total; 13 family slots and two listing slots.
- All 15 proposal-local keys are unique.
- All formal issue IDs remain null.
- Every old value and proposed value remains null.
- No canonical data mutation or public-source acquisition was performed.

This is an **intake shell**, not a formal crosswalk, row-level adjudication, completed G4 artifact or M5 pass.

## Formal gates and unresolved items

- **G0 OPEN:** the 13 original family dispute IDs and two formal listing issue IDs remain unidentified/unconfirmed. The 15 proposal-local keys do not satisfy the formal identity gate.
- G1 source-hash verification: 9/9 exact pinned inputs matched.
- G2 row-level evidence and G3 owner disposition: not started; no values proposed.
- G4 formal sidecar generation: not started; intake shell only.
- G5 formal crosswalk validation: not started.
- G6 canonical application: not authorised.
- Session517's 19 historical-parser/current-family comparisons and Session518's seven public-label comparisons remain separate populations.
- M5-FA-023 / Conflict001 remains a separate unresolved identity issue. Session506's finite five-URL attempt is not repeated.

## Change boundary and validation

Documentation/control only. No canonical authority catalogue, reconstructed assignment CSV, P4 source, overlay, profile, parser, application/runtime, tests, fixtures, workflow, DB, schema, migration, production ACL/RPC, secret, deployment, billing or external source changed. No tests, build or GitHub Actions were run or dispatched. Existing Actions 49611328100 (6/6) and 49611328116 (PASS) remain tied only to tested source/workflow SHA `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`.

No PR merge, retarget, rebase, close, ready transition or branch-history rewrite occurred. PR #36 and #37 relationships are preserved.

## Acceptance truth

R2 / B2 / CF-M5-07 remain OPEN. F9.3-007 / F9.3-011 remain OPEN. F9.3-010 remains the production DDL/ACL/RPC/migration HARD BLOCKER. B2G-8.3 remains OPEN / NOT SEALED. B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.

**M5 NOT ACCEPTED. M6 CLOSED / NOT ELIGIBLE.**

## Next action

Recover the exact original 13 family and two formal listing dispute IDs with provenance, or record a separately approved exact formal replacement row list. Only then populate the sidecar with evidence-backed rows and explicit uncertainty. Never infer issue IDs from the 19 parser/family or seven public-label comparison sets.
