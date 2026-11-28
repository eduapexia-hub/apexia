# B2-D bounded replacement disposition method (owner-authorised)

**Authority:** Owner approval in ChatGPT conversation dated 2026-11-28: “Option 2 plz.”  
**Purpose:** Provide a reproducible, bounded disposition for the unavailable original 13 family-dispute and 2 listing-dispute records without fabricating their contents or substituting later discrepancy populations.

## Decision boundary

This is a replacement *recovery/disposition* method, not a reconstruction of the missing original dispute data and not a substantive adjudication of unknown family labels or listing URLs. The preserved evidence establishes aggregate counts and repeated unsuccessful recovery attempts, but does not establish the original stable IDs, dispute definitions, paired values, source pointers or individual decisions. It would be unsafe to invent any of those.

The method creates 15 new, explicitly synthetic case IDs:
- `B2D-RF-001`–`B2D-RF-013`: recovery disposition cases for the historical family-dispute population (13).
- `B2D-RL-001`–`B2D-RL-002`: recovery disposition cases for the historical listing-dispute population (2).

These IDs identify *replacement recovery dispositions only*. They are not claimed to be the original IDs and do not imply one-to-one knowledge of original historical rows. Each row records the same bounded finding: the original row-level source is unavailable in the preserved evidence reviewed; substantive values and decisions remain unknown.

## Evidence basis

1. Session 30 recovery report and row-level work explicitly distinguish the unrecovered original 13+2 from the later 19 family and 44 route populations.
2. Session 31 binary recovery scan parsed four workbooks and three ZIP archives; only aggregate WAVE_STATE counts (13 family: 8 AGENT_DECISION / 5 OPEN; 2 listing: both AGENT_DECISION) were recovered, not original row-level records.
3. Session 33/34/40 recursive archive scans and later B2-D Session 57 audit report no original `family_reconciliation.json`, `adjudication_register.json`, `db_watch_config.json` or `host_profiles.json` in the preserved B0 package.
4. Four standalone B0 workbooks (38 worksheets) were scanned; 110 keyword candidate rows were leads, not original dispute rows.
5. The 443,860,271-byte original workspace archive was not included in the preserved evidence package because it also contained unrelated/private files. The current package's absence finding is bounded to inspected materials, not a universal proof that no other copy exists.

Exact paths and scan details remain in `B2D_METHOD_AND_GAPS.md`, `B2D_SOURCE_REVIEW_AND_WORKBOOK_RECOVERY_AUDIT.md`, the Session 30/31/33/40/57 reports and the project archive.

## Disposition rules

- Do not infer original IDs, descriptions, compared values, routes, family labels, confidence or decisions.
- Do not map any of the 15 replacement IDs to any of the 19 family differences or 44 route differences.
- Do not use the 214 historical parser register, 62 P4-derived assignments, 54 non-corpus reviews or 268 canonical identities as substitutes.
- Preserve the aggregate historical WAVE_STATE count as aggregate-only context; do not distribute its 8/5/2 statuses across replacement IDs.
- Do not change canonical data, assignments, hosts, aliases, source URLs, readers, routes, application code, database, security, deployment or production.
- Reopen a case only if an authentic original artifact or independently verifiable archival source is supplied. Preserve the replacement case ID and link the recovered original identifier separately; never overwrite the original history.

## Acceptance criteria for this bounded B2-D deliverable

1. Exactly 15 unique replacement recovery cases: 13 family and 2 listing.
2. Every row explicitly marks original ID, definition, compared values, source pointer and individual decision as NOT RECOVERED / UNKNOWN.
3. Every row uses `SOURCE_UNRECOVERABLE_WITHIN_PRESERVED_EVIDENCE`; no row claims a substantive decision.
4. The register explicitly prohibits substitution from the 19/44 populations and other unrelated denominators.
5. A deterministic validator and focused tests pass on the exact PR head.
6. The 54-row source-review integrity audit and historical 214 verification continue to pass.
7. Project-control records carry the unresolved substantive 13+2 limitation forward; R-001/R-002 remain open as historical-source limitations. B2-D may be recorded **COMPLETE_WITH_QUALIFICATIONS as a bounded evidence/recovery-disposition deliverable**, not as substantive resolution of the original disputes.
8. B2-E remains NOT STARTED until the owner/senior separately accepts B2-D; B2 overall, G-02, CF-M5-07, M5 and B3 gates are not passed by this method.

## Resulting claim

The replacement process adjudicates only the recoverability/disposition of the historical evidence within the preserved evidence boundary. It does **not** adjudicate what the original 13 family or 2 listing disagreements were, nor whether their unknown underlying decisions were correct. The residual risk remains visible and must be carried into B2-G and the global M5 gate.
