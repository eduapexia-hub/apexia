# Legacy identifier collision register

**Created:** 10 December 2026 · **Audit:** Senior Session 465 · **Observed branch HEAD:** `1a9c5b8d5dbd8c5266bfa1497fea55334c6ae1d2`
**Purpose:** expose legacy identifier collisions without deleting or silently rewriting historical owner decisions, session history or work evidence. This register is an integrity aid, not a milestone blocker or new acceptance decision.

## Decision-register collisions

Repeated decision IDs were found in `docs/project-control/DECISIONS.md`:

| Reused ID | Conflicting headings / records | Treatment in Session 465 |
|---|---|---|
| `D-PC-001` | 2026-11-25 “Development branch is the active project base”; 2026-12-10 “Owner-authorized control-centre and relay reset” | **Corrected:** original historical D-PC-001 retained; newer reset decision now D-PC-027. Session 464 report reference updated. |
| `D-B2G-027` | “Owner acceptance of B2G-8.3 qualified safety disposition (2026-12-08)” and “Owner-authorised B2G-8.3 implementation and fail-closed interim posture (2026-12-08)” | Preserved; cite ID + exact title/date. A cross-reference-safe alias decision is still required. |
| `D-B2G-026` | “Owner acceptance of B2G-7.2 qualified seal and B2G-7.3 start (2026-12-07)” and “Owner-reviewed qualified B2G-7.3 seal and independent-review exception (2026-12-08)” | Preserved; cite ID + exact title/date. |
| `D-B2G-019` | “Owner approval of offline-only B2G-5 qualified seal and B2G-6 handover (2026-12-06)” and “B2G-5 sub-milestone decomposition (2026-12-06)” | Preserved; cite ID + exact title/date. |
| `D-B2G-005` | Owner-approved B2G-1 frozen-static-snapshot scope split; “Department population distinction” senior working decision (duplicated copy also present) | Preserved; owner decision and working decision are distinct records despite the reused ID. |
| `D-B2G-006` | Owner-authorized B2G-1 independent-review waiver; “Static CSV maintenance path” senior working decision (duplicated copy also present) | Preserved; use exact title/date. |
| `D-B2G-004` | “Broad engineering authorization; database capture remains separately gated”; “WB-DA named/member semantics” senior working decision (duplicated copy also present) | Preserved; use exact title/date. |
| `D-B2G-007` | “Exam-authority edge semantics” senior working decision appears twice with the same text | Preserved as a duplicate historical copy; do not treat as two independent decisions. |

Until a full repository cross-reference audit is completed, **ID + exact heading + date** is the temporary compound reference for all colliding decision entries. Do not renumber or delete the legacy sections casually. The older D-PC-001 branch snapshot must not override live GitHub branch/PR state; every senior must fetch current metadata.

## Work-register collisions

Four work IDs are reused in `docs/project-control/WORK_REGISTER.csv`:

| Reused work ID | Observed rows / distinct scopes | Treatment |
|---|---|---|
| `B2G5-8-248` | Seven distinct B2G-5.8 slices: initial offline vertical slice; recovery replay; capture provenance; capture-linked review evidence; reuse of source_capture/Stage 1/Stage 2; reuse of family_reader; COMPLETE_EMPTY family-reader/batch integration. | Distinct deliverables share one ID. Do not cite the ID alone; cite title + exact evidence/run. Assign stable child IDs only after checking every cross-reference. |
| `B2G5-5-248` | Two distinct B2G-5.5 slices: in-memory batch concurrency/recovery hardening; existing persister partial-write characterization. | Same-ID collision; preserve both records pending reference-safe remap. |
| `B2G6-3-HOST-POLICY-265` | Two byte-for-text identical rows for the B2G-6.3 walled-host admission policy. | Duplicate copy, not a distinct work package. Preserve for now; do not count twice. |
| `B2G7-0-SOURCE-281` | Two byte-for-text identical rows for the B2G-7.0 WBMSC secondary discovery/WBPSC index follow-up. | Duplicate copy, not a distinct work package. Preserve for now; do not count twice. |

Session 465 does not silently renumber these historical work IDs because internal links and older reports have not yet been exhaustively reconciled. The next safe remediation is a bounded alias/cross-reference audit, followed by a documented register migration that preserves every evidence row. All **new** work and decision IDs must be unique and checked before publication.

## Guardrails

1. Preserve owner decisions and their dates; never merge a recommendation into an approval.
2. Never delete exact duplicate historical rows/reports as an undocumented cleanup.
3. Use compound references while a collision remains.
4. Allocate a genuinely unused identifier for every new entry.
5. Update the work register/decision index only after cross-references have been checked.
6. These collisions do not change current M5/M6/B2G acceptance status.
