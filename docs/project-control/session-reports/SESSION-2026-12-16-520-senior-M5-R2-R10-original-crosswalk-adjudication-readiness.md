# Senior Session 520 — M5 R2 / R10 original crosswalk and adjudication readiness

**Date:** 16 December 2026  
**Work ID:** `M5-R2-R10-ORIGINAL-CROSSWALK-READINESS-520`  
**Scope:** read-only source/control reconciliation; documentation-only relay update.

## Starting checkpoint and stack

- Repository: `eduapexia-hub/apexia`.
- Branch: `senior/m5-r10-current-head-reconciliation-2026-12-15`.
- Starting PR #35 HEAD and branch ref: `b97fa6cff2df3ed96623a951fff6cd3810233337` (freshly re-fetched before the documentation update).
- PR #35: OPEN / DRAFT / UNMERGED; base PR #32 exact head `0dcd939d3db6d1c286cfcd75b111690963c330db`.
- PR #32: OPEN / DRAFT / UNMERGED.
- PR #36: OPEN / DRAFT / UNMERGED; its base ref names PR #35's branch but its recorded base SHA remains `f5a6f6798116539b9b554a17f44d255c71cc95`, behind the current PR #35 head. No retarget, rebase or rewrite was made.
- PR #37: OPEN / DRAFT / UNMERGED; sibling on PR #32's base. No stack operation was made.
- Session519's handover checkpoint was supplied by the owner in the conversation; no separate Session519 report was present at this starting commit. Its stated starting PR #35 SHA was independently re-fetched and matched.

## Work performed

1. Read the canonical repository-root `ApexJobMasterGPT.md` v3.3 and current control records, including the current state, execution plan, carry-forward register, recovery audit, R10 evidence ledger and latest Session516–518 reports.
2. Re-fetched the exact historical authority recovery, P4 readiness snapshot, P4 parse metadata, current authority catalogue and 62-row M5 assignment overlay at the starting commit.
3. Performed offline host-key and family-field joins among these preserved snapshots. Searched the accessible Library for the source-bearing original crosswalk, `crosswalk_v2`, `family_reconciliation`, `adjudication_register`, or an approved replacement record.
4. Re-fetched PR metadata and the branch ref immediately before the grouped documentation-only update. No public-source fetch, raw-capture retry, PDF fetch or external acquisition occurred.

## Evidence and reconciliation results

| Evidence population / field | Verified result | Meaning and limitation |
|---|---|---|
| Historical recovered authority snapshot | 214 records | Historical corpus recovery is present with its recorded qualifications. It is not itself the missing P4-to-M5 adjudication crosswalk. |
| P4 readiness population | 145 hosts; 62 parseable hosts | Keep the full readiness denominator distinct from the 62 parseable assignment subset. |
| Current M5 assignment overlay | 62 rows | A reconstructed P4-derived overlay, not the original row-level host/family/route crosswalk. |
| Historical authority host/site ↔ M5 assignment host | 62/62 syntactic joins | A key match only. It does not prove real-world identity, source ownership, reader family or listing route; M5-FA-023 is a known counterexample requiring separate identity adjudication. |
| Historical P4 parse host ↔ M5 assignment host | 62/62 syntactic joins | Establishes correspondence of the reconstructed host keys to the P4 parseable set, not approval of the family or route decisions. |
| P4 historical `family` ↔ assignment `family_p4` | 62/62 exact label matches | This is consistency between two P4-derived fields, not proof that either is the operational reader family. |
| Historical `parser`, P4 `family_p4`, current implementation `family` | Separate fields | Do not collapse these taxonomies or infer a family decision from label names/counts. Session517's 19 historical-parser/current-family differences remain classified and are not reopened here. |
| Historical/current P4 listing URL strings | Two literal differences: M5-FA-002 and M5-FA-013 | Existing metadata shows the earlier P4 URL strings are longer while the reconstructed raw values contain only a 90-character prefix; effective listing URL remains blank. This is a truncation observation, not proof that the two formal listing adjudications are identified or resolved. |
| Historical/current public-label fields | Seven differences | Already classified by Session518 as field-semantic differences; no canonical label/status change is authorised by that classification. |

**Exact source blob references at the starting commit:**

- Historical recovered authority snapshot: `91f5f60ccd178c09152a90f330538e9d2006ce29`.
- Historical P4 parse snapshot: `9ac89ce78bbbecbc86c27119bf9a2319eb2f67e7`.
- Historical P4 readiness record: `779ec5c75ddd9d6d7c8d3a71555db78fdfa4860f`.
- M5 reconstructed family assignment overlay: `2aaeb9702e14429ed59f6ecdbd9350867e99b9f7`.
- Current 268-row authority catalogue: `49b08381ec2af26409c3714860d9a094c4295b2d`.

The project recovery audit and Library search did not locate a provenance-verifiable copy of the original P4-to-M5 crosswalk or original source files named `crosswalk_v2`, `family_reconciliation` and `adjudication_register`. The accessible older `APEXIA_M5_RECONCILIATION_PACKAGE.zip` was previously described in the Library record as a small documentation-only delta and does not substitute for those missing source artifacts. No owner-approved replacement-crosswalk decision was found.

## Formal residuals — not closed by this session

- **CF-M5-07 remains OPEN.** Its 13 family and two listing adjudications remain open. The metadata joins above are not row-level adjudications.
- The 19 historical-parser/current-implementation-family differences remain a separately completed classification set from Session517, not the 13 formal family adjudications.
- The seven historical/current public-label differences remain a separate classification set from Session518, not source-family or listing decisions.
- M5-FA-023 remains separately unresolved under B2 / Conflict001. The finite Session506 five-URL attempt is exhausted; this session did not repeat it.
- The 62-row reconstructed overlay and current canonical authority records were not modified.

## Required unblocking condition

Proceed with the 13 family / two listing adjudications only after one of these is satisfied:

1. Recover the original crosswalk/source artifact with provenance-verifiable lineage; or
2. Obtain a **specific, explicit owner decision** authorising a separately labelled replacement-crosswalk plan, with its row identifiers, preserved old values, proposed values, source evidence, uncertainty, decision owner and reversible rollback path defined before implementation.

General permission to continue development is not recorded as this separate replacement-crosswalk approval. No replacement was created in this session. If neither prerequisite is met, preserve the unresolved rows and do not infer mappings.

## CI and validation truth

- Last tested application/workflow candidate: `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`.
- GitHub compare from that tested candidate to starting PR #35 HEAD: 49 commits ahead / 0 behind; all 30 changed paths were documentation/project-control. No app, reader, test, fixture or workflow path changed in that range.
- Integrated Actions run [49611328100](https://github.com/eduapexia-hub/apexia/actions/runs/49611328100): SUCCESS, 6/6, exact head SHA `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`.
- Standalone row-free API probe [49611328116](https://github.com/eduapexia-hub/apexia/actions/runs/49611328116): SUCCESS, exact head SHA `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`.
- Those runs are evidence for `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7` only, not a new run at `b97fa6cff2df3ed96623a951fff6cd3810233337`. No tests, build or CI were dispatched for this documentation-only session.

## Change boundary and milestone state

Only project-control/relay documentation was updated in the grouped commit. No canonical authority JSON, assignment CSV, P4 metadata, reader/profile, app/runtime, tests, fixtures, workflow, database, schema, migration, production setting, secret, deployment, provider, billing, source acquisition or PR lifecycle state was changed.

- R2 / B2 / CF-M5-07: OPEN.
- F9.3-007 / F9.3-011: OPEN.
- F9.3-010: HARD BLOCKER for production DDL / ACL / RPC / migration changes.
- B2G-8.3: OPEN / NOT SEALED.
- B2-F G-11: DEFERRED / OPEN / NOT SEALED.
- **M5: NOT ACCEPTED.**
- **M6: CLOSED / NOT ELIGIBLE.**

**Next action:** recover the original crosswalk, or obtain the specific owner decision for a separately labelled reversible replacement-crosswalk plan. Then adjudicate only the exact 13 family and two listing rows against row-level evidence. Reuse Session517/518 classifications and the current evidence ledger; do not repeat the completed structural joins or the exhausted Session506 acquisition.
