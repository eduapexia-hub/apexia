# CF-M5-07 — Proposed reversible replacement-crosswalk plan

**Status:** OWNER-APPROVED METHOD — REVERSIBLE SIDECAR PREPARATION ONLY — G0 FORMAL ISSUE-ID GATE OPEN — NO ROW ADJUDICATION OR CANONICAL USE  
**Date:** 16 December 2026 (Asia/Kolkata)  
**Work ID:** M5-R2-CF-M5-07-REPLACEMENT-CROSSWALK-PLAN-521  
**Prepared on:** PR #35 documentation branch; starting HEAD 34d51ded6c30281a1ad16ab116f8235c16ccf9b1  
**Scope approved for this session:** prepare this plan only. The owner’s general development approval and this handoff do not authorise row adjudication, canonical mapping changes, production changes, PR retargeting/rebasing/merging, or M5/M6 status changes.

## 1. Purpose and decision boundary

CF-M5-07 needs a provenance-backed relationship among the historical 214-authority parser register, the P4 readiness/parse evidence, the current 268-authority catalogue and the reconstructed 62-row M5 assignment overlay. The original P4-to-M5 crosswalk and original row-level adjudication register remain unavailable in the reachable repository and accessible Library.

This document defines a reversible method for preparing a separately labelled proposal if the original artifacts cannot be recovered. It is a plan, not a replacement crosswalk, not an adjudication, not an instruction to change canonical data, and not proof that any row has passed M5.

**Approval state**
- Preparation of this plan: completed under the owner's previous handoff.
- Adoption of the Session521 method for a separately labelled reversible sidecar: **OWNER-APPROVED in Session522**; see `D-M5-R2-CF-M5-07-SIDECAR-METHOD-522` in `docs/project-control/DECISIONS.md`.
- A non-adjudicative 15-slot intake shell using proposal-local placeholders FAM-01…FAM-13 and LIST-01…LIST-02: **AUTHORISED AND STAGED in Session522**. These placeholders do not identify the formal dispute rows.
- Approval of any row-specific proposed value or adjudication: NOT GRANTED.
- Approval to apply any proposed mapping or route to canonical records: NOT GRANTED.
- Approval for new public-source acquisition: NOT GRANTED.
- Production/schema/ACL/RPC/migration change: NOT IN SCOPE.
- G0 formal issue-ID/provenance gate: **OPEN**; the exact 13 family dispute IDs and both formal listing dispute IDs remain unrecovered/unconfirmed.

## 2. Frozen evidence inputs

The following artifacts were re-fetched from the live PR #35 branch; their blob SHAs match the source references recorded in Session520. Treat them as immutable inputs for any later comparison.

| Input | Repository path | Blob SHA | Permitted use |
|---|---|---|---|
| Historical 214-authority snapshot | docs/project-control/evidence/research-recovery-20261124/01_B0_historical_recovery/recovered_snapshot/apexia_synthesis/data/authorities.json | 91f5f60ccd178c09152a90f330538e9d2006ce29 | Preserve historical parser, slug, host, entry and provenance; never copy historical parser wholesale into the current catalogue. |
| Historical P4 parse metadata | docs/project-control/evidence/research-recovery-20261124/01_B0_historical_recovery/recovered_snapshot/apexia_synthesis/data/p4_parse.json | 9ac89ce78bbbecbc86c27119bf9a2319eb2f67e7 | P4 parse-state evidence only. |
| P4 readiness snapshot | docs/m5/evidence/register_source/P4_PARSE_READINESS.md | 779ec5c75ddd9d6d7c8d3a71555db78fdfa4860f | 145-host readiness and exact original P4 family/listing strings. |
| Current 268-authority catalogue | public/data/jobs/authorities.json | 49b08381ec2af26409c3714860d9a094c4295b2d | Current catalogue identity/lifecycle comparison; no mutation. |
| Reconstructed 62-row M5 assignments | docs/m5/M5_FAMILY_ASSIGNMENTS.csv | 2aaeb9702e14429ed59f6ecdbd9350867e99b9f7 | Reconstructed assignment baseline; not the missing original crosswalk. |
| Reader/evidence-only overlays | docs/m5/evidence/register_source/M5_ASSIGNMENT_OVERLAYS.json | a0113ddaa52de15caf28c667dbf02627b753634c | Preserve reader/evidence additions; overlay protects assignment identity and family. |
| M5 decisions | docs/m5/M5_DECISIONS.md | a5412e4afbd2c0b4a14536d5a586c2b41de77818 | Existing AD-M5-02, AD-M5-03, AD-M5-05 and AD-M5-12 constraints. |
| Original-crosswalk recovery audit | docs/project-control/evidence/B0-ORIGINAL-CROSSWALK-RECOVERY/RECOVERY_AUDIT.md | 22f12044f209a8afe41382b3464183a15cd9ab32 | Historical source recovery boundary and superseding 27 Nov status. |
| Session520 checkpoint | docs/project-control/session-reports/SESSION-2026-12-16-520-senior-M5-R2-R10-original-crosswalk-adjudication-readiness.md | 1c7c5055bde79d90a0fb3dc9aebca5047b57b454 | Latest structural join and original-crosswalk search result. |

These hashes identify what was inspected; they do not elevate reconstructed labels or routes to canonical authority.

## 3. Evidence truth and known limits

1. The recovered historical snapshot contains 214 records with a historical parser field. Historical source recovery was later accepted as COMPLETED WITH QUALIFICATIONS. This does not recover the original P4-to-M5 identity/family/route crosswalk.
2. P4 readiness covers 145 hosts: 62 LIST-PARSEABLE and 83 other states (46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND, 16 NEEDS-BROWSER). P4 parseable family counts are 25 S3WaaS, 7 WordPress, 14 custom-ASP/JSP, 14 custom-HTML and 2 NIC portal.
3. The 62-row M5 assignment overlay is explicitly reconstructed from P4 plus the current authority catalogue. Host-key and P4-family equality joins are structural only. The CSV has no original source-authority ID and is not equivalent to the missing 214-authority crosswalk.
4. Keep historical parser, P4 family label, implementation adapter family, verified reader profile, source disposition and effective listing route as separate fields. AD-M5-05 describes the current adapter mapping; it does not replace missing per-host provenance or decide the 13 family disputes.
5. The two 90-character raw URL truncations in the reconstructed assignment are observed at M5-FA-002 (Anagraha) and M5-FA-013 (Durgapur Projects Ltd). The pinned P4 readiness source retains the full original strings. The reconstructed CSV leaves the effective listing URL blank. M5-FA-002 is also ROBOTS_UNAVAILABLE after two robots.txt timeouts and has no captured route body; M5-FA-013 remains NOT_ASSESSED. These rows are candidate references only; Session520 warns that this observation alone does not prove they are the formal two listing adjudication IDs or resolve either route.
6. Session517 classified 19 historical-parser/current-implementation-family differences: M5-FA-002, 006, 008, 011, 014, 015, 021, 022, 028, 032, 037, 041, 047, 048, 049, 051, 055, 060 and 061. This is a separate comparison set, not the formal 13 family disputes.
7. Session518 classified seven public-label differences: wbpsc-gov-in, wbbeprimary-org, wbbpe-org, wbbprimaryeducation-org, old-westbengalssc-com, wbmsc-com and hmcgov-in. These are not family or listing decisions.
8. M5-FA-023 / Conflict001 remains a distinct unresolved identity conflict. Do not absorb it into the 13-family scope without provenance. Do not repeat Session506’s exhausted five-URL acquisition attempt.

**Unresolved identification gap:** the exact 13 formal family-dispute row IDs were not present in the original-crosswalk recovery audit, Session520, the recovered P4 files, the 62-row reconstruction or the accessible evidence reviewed for this plan. This plan does not fabricate those 13 IDs. The two listing candidates above are observations, not proven formal adjudication IDs.

## 4. Proposed crosswalk model — sidecar only

If the owner approves the method and the exact disputed-row scope is recovered or separately approved, prepare a new sidecar under a separately named CF-M5-07 proposal directory. Do not edit or regenerate the canonical authority catalogue, reconstructed assignment CSV, P4 source or reader overlay as part of the proposal.

Each proposal row must preserve these independent dimensions:

- Historical identity: historical slug, host/site, name, source entry, corpus provenance and historical parser value.
- Current identity: current authority slug, name, host, status, category, role and any existing alias/parent relation.
- P4 observation: exact P4 host, readiness state, P4 family label, full raw listing string, sample-item count and snapshot SHA.
- M5 assignment: assignment ID, original/normalised host, shared-host flag, family_p4, implementation family, profile ID, source disposition, effective listing URL, raw P4 URL, evidence path/hash/date, pagination/layout state and decision status.
- Adjudication: formal dispute ID, dispute type, old value, proposed value (nullable), rationale, evidence references, uncertainty, confidence, decision owner, decision date, approval status and reversal instruction.
- Relationship semantics: exact identity, alias, shared host, vendor/application route, successor, parent/child, unrelated or unresolved. Never force a one-to-one join where evidence indicates otherwise.

A proposed row must be traceable to its pinned original input and exact supporting evidence. A syntactic host/slug match, P4 family label or HTTP status alone cannot establish legal authority identity, operational parser family or recruitment-list ownership.

## 5. Scope register for the 15 formal issues

Until the source adjudication register is recovered or the owner approves an exact row list, use only these planning slots. They are not repository IDs or M5 assignment IDs and must not be inserted into canonical data.

| Planning slot | Issue class | Formal row / assignment ID | Old value | Proposed value | Current state |
|---|---|---|---|---|---|
| FAM-01 | Family | NOT IDENTIFIED | NOT RECOVERED | NONE | HOLD — source row ID required |
| FAM-02 | Family | NOT IDENTIFIED | NOT RECOVERED | NONE | HOLD — source row ID required |
| FAM-03 | Family | NOT IDENTIFIED | NOT RECOVERED | NONE | HOLD — source row ID required |
| FAM-04 | Family | NOT IDENTIFIED | NOT RECOVERED | NONE | HOLD — source row ID required |
| FAM-05 | Family | NOT IDENTIFIED | NOT RECOVERED | NONE | HOLD — source row ID required |
| FAM-06 | Family | NOT IDENTIFIED | NOT RECOVERED | NONE | HOLD — source row ID required |
| FAM-07 | Family | NOT IDENTIFIED | NOT RECOVERED | NONE | HOLD — source row ID required |
| FAM-08 | Family | NOT IDENTIFIED | NOT RECOVERED | NONE | HOLD — source row ID required |
| FAM-09 | Family | NOT IDENTIFIED | NOT RECOVERED | NONE | HOLD — source row ID required |
| FAM-10 | Family | NOT IDENTIFIED | NOT RECOVERED | NONE | HOLD — source row ID required |
| FAM-11 | Family | NOT IDENTIFIED | NOT RECOVERED | NONE | HOLD — source row ID required |
| FAM-12 | Family | NOT IDENTIFIED | NOT RECOVERED | NONE | HOLD — source row ID required |
| FAM-13 | Family | NOT IDENTIFIED | NOT RECOVERED | NONE | HOLD — source row ID required |
| LIST-01 | Listing route | NOT CONFIRMED; M5-FA-002 is an observed candidate only | Full P4 string preserved in pinned P4 source; reconstructed raw field truncated | NONE; effective URL remains blank | HOLD — confirm formal issue identity and route evidence |
| LIST-02 | Listing route | NOT CONFIRMED; M5-FA-013 is an observed candidate only | Full P4 string preserved in pinned P4 source; reconstructed raw field truncated | NONE; effective URL remains blank | HOLD — confirm formal issue identity and route evidence |

The scope gate is not passed until the 13 family source IDs and both formal listing issue IDs have a traceable source or are explicitly selected and approved by the owner. Do not map FAM-01…13 to the Session517 19-row set by guesswork.

## 6. Evidence admissibility and decision rules

1. Pin each original artifact and record repository path, Git blob SHA, source timestamp and exact row/line/JSON pointer. Preserve untouched source values.
2. Prefer first-party evidence: an official authority directory, official government/organisation statement, or a permitted exact-host route capture with timestamp and SHA-256. State exactly what it proves and does not prove.
3. Use the recovered 214 snapshot and P4 readiness as historical observations. They explain old metadata but cannot alone prove a route is currently valid or a technical adapter operational.
4. Use the current catalogue and M5 assignment as comparison snapshots only. Record differences without automatically selecting a winner.
5. Keep raw and effective listing URL separate. A truncated token is never an effective route. A complete P4 string may be preserved as historical source evidence, but must not be promoted to an active route without separate verification.
6. Respect robots and the approved acquisition boundary. Anagraha remains fail-closed: no robots bypass, guessed token completion, route retry or API probe. Any future retrieval needs a separately approved exact finite scope; no attachment fetch, form submission or off-origin traversal without explicit authorisation.
7. Use explicit outcomes: CONFIRMED, CONFLICTED, PARTIAL, NOT_ASSESSED, BLOCKED_POLICY, NO_RECRUITMENT_FEED, INVALID_OR_TRUNCATED or UNRESOLVED. Unknown values remain null/unknown; never fill them by inference.
8. Do not use counts, label similarity or majority vote to resolve a row. A row-level rationale must explain evidence and confidence.

## 7. Reversible workflow and approval gates

| Gate | Required action | Exit condition | If not met |
|---|---|---|---|
| G0 — scope recovery | Recover the original 13 family and two listing issue IDs, or obtain explicit owner approval for an exact 15-row scope list. | Every issue has an immutable ID and traceable source or owner-approved scope record. | Stop; retain all planning slots as HOLD. |
| G1 — baseline freeze | Snapshot relevant historical 214, P4 145/62 and current 268/62 inputs with exact blob SHA and pre-proposal values. | Baseline manifest and input hashes recorded. | Stop; do not prepare proposed values. |
| G2 — row evidence | Build one row per formal issue with all independent fields and evidence; record uncertainty and conflict. | No missing source reference for any non-null proposed value; no hidden unresolved join. | Keep row UNRESOLVED or NOT_ASSESSED. |
| G3 — owner review | Present old value, proposed value, evidence, uncertainty, consequence and rollback for each issue. | Explicit dated owner decision recorded for each proposed adjudication and the method. | No implementation; general development approval is not row adjudication approval. |
| G4 — sidecar generation | Create a separately named proposal artifact only; deterministic generation must not mutate canonical files. | Exactly 13 family issue rows and 2 listing issue rows; unique IDs; exact source references; no extra row. | Reject candidate and correct only the sidecar. |
| G5 — validation | Validate schema, uniqueness, coverage, evidence hashes, unchanged snapshots and zero canonical diffs. | Structural checks pass; all unproven criteria remain explicitly open. | Keep sidecar draft; no promotion. |
| G6 — application decision | If needed, seek a separate owner decision for a specific canonical application change, with its own PR, tests and rollback. | Explicit approval and accepted change scope. | Do not apply or merge. |

Owner-review governance remains controlling. Do not claim a second reviewer where the recorded policy makes the owner the required decision-maker. This plan records no owner adjudication.

## 8. Rollback and preservation

- The proposal must be a new sidecar, never an in-place rewrite of the historical source or canonical authority file.
- Every row retains original value, proposed value and evidence side by side. Never delete historical values.
- A proposal-only change is reversed by reverting its single proposal commit; source snapshots and canonical data remain untouched.
- Any later separately approved canonical change needs a separate change set, before/after snapshot, deterministic reverse patch and exact rollback procedure. This plan is not permission to apply the patch.
- Do not rebase, retarget, merge or close PR #32, #35, #36 or #37.

## 9. Validation checklist for a future proposal

- [ ] Exact source list and provenance for all 13 family issues recovered or owner-approved.
- [ ] Both formal listing issue IDs confirmed; M5-FA-002/-013 remain candidates until confirmed.
- [ ] Historical 214, P4 145/62, current 268 and assignment 62 denominators remain distinct.
- [ ] Historical parser, P4 family, implementation family, reader profile, source disposition and route are separate fields.
- [ ] M5-FA-023 / Conflict001 remains separate unless provenance proves otherwise.
- [ ] Session517 19-row and Session518 seven-row classifications are reused without relabelling them as the 13 formal family issues.
- [ ] Each non-null proposed value has evidence, SHA/pointer, date, uncertainty, rationale and named decision owner.
- [ ] Exactly 15 formal issue rows; no duplicate or invented assignment IDs.
- [ ] Source and canonical snapshots unchanged by proposal generation.
- [ ] Reversal path demonstrated for the sidecar.
- [ ] Tests/CI, if later required, are attached to the exact tested SHA; a docs-only plan is not a test pass.

## 10. Explicit non-goals and current disposition

This plan does not resolve CF-M5-07, B2, G-02, source identity, route, parser family, the two listing URLs or the 13 family disputes. It does not change any reader, profile, fixture, parser, app, generated data, database, schema, migration, production ACL/RPC, secret, deployment or external source.

**Disposition:** Plan prepared for owner review. Formal family IDs remain unidentified; formal listing issue identity remains unconfirmed; all 13 family and two listing adjudications remain OPEN. R2/B2/CF-M5-07 remain OPEN; M5 NOT ACCEPTED; M6 CLOSED / NOT ELIGIBLE.


## Session522 owner-approval addendum (16 December 2026)

The owner approved adoption of this plan's method for separately labelled reversible sidecar preparation. Session522 implements only a non-adjudicative intake shell. The 15 proposal-local placeholders are not formal dispute IDs. G0 remains OPEN; row-level evidence/adjudication and all proposed values are withheld until the exact formal issue IDs are recovered with provenance or the owner separately records the exact formal replacement row list. No canonical or production action is authorised by the method approval.
