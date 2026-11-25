# Apexia Jobs — M5 Independent Audit Dossier

**Audit date:** 2026-11-25  
**Repository:** https://github.com/eduapexia-hub/apexia  
**Audited branch:** jobs/m5-primary-recovery  
**Audited HEAD:** 362ca5939d7d1e3e086837abc5cf0c3972450c0c  
**Dossier branch:** audit/m5-independent-dossier  
**Dossier status:** Documentation-only preservation; owner review required  
**M5 status:** IN PROGRESS — NOT ACCEPTED

## Purpose

This dossier preserves the independent M5 foundation audit as a durable, reviewable technical record. It is intended for the project owner, future senior engineers, junior research agents and independent reviewers. It separates repository facts, recorded source evidence, historical workflow evidence, inferences and unresolved questions.

The audit was prompted by the need to determine whether Apexia's recruitment-source inventory, source-family assignments, examination and syllabus coverage, reader framework, pagination, data quality and persistence foundation are sufficiently complete and evidence-backed before further M5 development or M6.

## Audit context and repository state

The repository is private. GitHub confirmed the repository identity and the audited branch head. The supplied historical checkpoint is still the current head of jobs/m5-primary-recovery at audit time.

The repository default branch is main at 39f0929b5b389dfee6036e9c20e69b67d5449327. A GitHub commit comparison established that jobs/m5-primary-recovery is 87 commits ahead of that main commit and zero commits behind it. The M5 branch is therefore a feature branch based on the recorded M4 main baseline, not the default branch itself.

The latest 211-test workflow was run on 5a63b1ec60efd0ba5731af57358a314fe0cf5a8f. The audited HEAD is one documentation-only commit later. The comparison from the tested commit to the audited HEAD reports four changed files, all M5 documentation; no application implementation file changed in that final commit. The 211-test result must nevertheless be attributed to its exact tested SHA, not relabelled as a test run on 362ca593.

A GitHub remote API inspection cannot reveal a developer's local uncommitted working-tree state. The local working-tree status is therefore NOT OBSERVABLE in this audit.

## Navigation

| File | Purpose |
|---|---|
| [01 — Executive audit report](01_EXECUTIVE_AUDIT_REPORT.md) | Overall assessment, strengths, weaknesses and M5 readiness |
| [02 — Scope and methodology](02_SCOPE_AND_AUDIT_METHODOLOGY.md) | What was and was not inspected, methods and limitations |
| [03 — Detailed technical findings](03_DETAILED_TECHNICAL_FINDINGS.md) | Finding-by-finding technical record and acceptance criteria |
| [04 — Architecture and system completeness](04_ARCHITECTURE_AND_SYSTEM_COMPLETENESS.md) | Actual components, demonstrated behaviour and architectural gaps |
| [05 — Source coverage and authority audit](05_SOURCE_COVERAGE_AND_AUTHORITY_AUDIT.md) | Reconciliation of the 268, 145 and 62 record populations |
| [06 — Pagination and discovery audit](06_PAGINATION_AND_DISCOVERY_AUDIT.md) | Pagination implementation and source-specific limitations |
| [07 — Classification and data quality audit](07_CLASSIFICATION_AND_DATA_QUALITY_AUDIT.md) | Classifier evidence, extraction fidelity and accuracy limitations |
| [08 — Persistence and integration audit](08_PERSISTENCE_AND_INTEGRATION_AUDIT.md) | In-memory contracts, SQL inventory, legacy feed path and deployed-schema unknowns |
| [09 — Testing and acceptance evidence](09_TESTING_AND_ACCEPTANCE_EVIDENCE.md) | Exact workflow runs, tested SHAs, artifacts and what tests prove |
| [10 — Risk and blocker register](10_RISK_AND_BLOCKER_REGISTER.md) | Prioritised risks, owners and closure conditions |
| [11 — Remediation and recommended roadmap](11_REMEDIATION_AND_RECOMMENDED_ROADMAP.md) | Dependency-ordered senior/junior work packages; recommendations only |
| [12 — Open questions and unverified areas](12_OPEN_QUESTIONS_AND_UNVERIFIED_AREAS.md) | Unknowns, missing evidence and verification actions |
| [Findings register CSV](FINDINGS_REGISTER.csv) | Machine-readable individual findings |
| [Coverage register CSV](COVERAGE_REGISTER.csv) | All 62 rows in the current reconstructed M5 assignment register |
| [Evidence index](EVIDENCE_INDEX.md) | Paths, SHAs, workflow runs, artifacts and supporting relationships |
| [Audit changelog](AUDIT_CHANGELOG.md) | Dossier creation and verification history |

## Evidence vocabulary

The dossier uses the required evidence states:

- **VERIFIED** — directly supported by repository content, reproducible test output, captured source bytes or an authoritative GitHub record.
- **PARTIALLY VERIFIED** — some evidence exists, but an important part remains unconfirmed.
- **UNVERIFIED** — sufficient evidence has not been established.
- **CONTRADICTED** — available evidence conflicts with the claim.
- **NOT APPLICABLE** — the requirement genuinely does not apply.

Evidence state is separate from implementation state. A component may be implemented but untested, tested only with fixtures, tested against captured real-world bytes, independently verified or accepted by the owner. These labels are not interchangeable.

## Findings register summary

The current machine-readable register contains **23 individual findings**:

| Severity | Count |
|---|---:|
| CRITICAL | 7 |
| HIGH | 14 |
| MEDIUM | 1 |
| LOW | 1 |

| Evidence state | Count |
|---|---:|
| VERIFIED | 15 |
| PARTIALLY VERIFIED | 4 |
| UNVERIFIED | 4 |

These counts describe the dossier's findings register, not the percentage of project coverage. The coverage register contains 62 reconstructed M5 assignment rows; it is not a 268-authority master inventory.

## Overall conclusion

**Do not accept M5 yet. Do not begin M6.**

The repository contains a meaningful M5 reader foundation: standard-library Python readers, a shared Stage 1/Stage 2 in-memory contract, checksum verification, source capture provenance, reader dispatch, pagination logic, host-specific WordPress profiles, a WBCSC source-specific partial parser, offline tests and recorded CI runs.

However, the evidence does not establish a comprehensive official recruitment-source universe, an authoritative host-to-family crosswalk, a complete set of source-specific readers, complete pagination across assigned sources, independently measured classifier accuracy, complete examination and official syllabus reconciliation, or an operational end-to-end M5 persistence path.

The key populations must remain distinct:

- 268 records in public/data/jobs/authorities.json: the current public authority identity corpus; its records have no parser field.
- 145 hosts in the historical P4 parse-readiness snapshot: 62 LIST-PARSEABLE, 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND and 16 NEEDS-BROWSER.
- 62 rows in docs/m5/M5_FAMILY_ASSIGNMENTS.csv: a reconstructed P4-derived M5 assignment register, not an authoritative source universe.

The historical original 214-authority data/authorities.json and its parser/family crosswalk are not present in the audited branch tree. The current assignment register is explicitly reconstructed. The 13 family and 2 listing adjudications remain open.

The latest recorded M5 offline test run passed 211 tests on commit 5a63b1ec60efd0ba5731af57358a314fe0cf5a8f, workflow run 45579528522. The audited HEAD 362ca5939d7d1e3e086837abc5cf0c3972450c0c is one documentation-only commit later; no test run on that exact HEAD was found in the evidence reviewed.

The Stage 1 and Stage 2 contracts exist in memory. The inspected repository SQL defines a published notice-card model and legacy feed tables, but no M5 job_notices DDL was found. The deployed Supabase schema and migration ledger were not queried. Persistence remains blocked.

## Most important unresolved issues

1. Recover or formally replace the original 214-authority/parser crosswalk; do not infer the 13 family and 2 listing decisions from target counts.
2. Independently reconcile the 268 authority identity corpus with the 145-host P4 snapshot and 62-row M5 assignment register.
3. Resolve or qualify Alipurduar and Bankura evidence; Bankura's declared 42-page count conflicts with the captured two-page traversal ending on an empty page without a next link.
4. Keep WBCSC PARTIAL until its ASP.NET DataPager postback pages are safely traversed or the scope is explicitly limited.
5. Complete or explicitly disposition the remaining custom and NIC assignments.
6. Obtain an independent labelled real-title sample for classifier accuracy.
7. Obtain a read-only deployed database schema/migration inventory and owner-approved Stage 1/Stage 2 persistence contract.
8. Complete examination-route and official-syllabus reconciliation; the existing F1 syllabus completeness CSV has 35 examination rows and reports zero topics in its corpus field for every row, but this is not a completed official-source syllabus audit.
9. Restore official source references for the 35 examination records and reconcile their conducting routes.
10. Confirm owner-approved M5 exit criteria and record M5 acceptance only after final-commit evidence.

## What this dossier can and cannot establish

This dossier can preserve and explain the inspected repository state, code paths, committed evidence, test records and explicit limitations. It cannot turn the current 62-row register into a complete recruitment-source universe, prove every official authority was discovered, prove the deployed database schema, establish live-source behaviour beyond the captured samples, or certify examination/syllabus completeness without a separate official-source verification exercise.

The audit is repository- and evidence-led. External official-source discovery was not completed as an exhaustive survey in this preservation pass. All such coverage claims remain open unless directly supported by recorded evidence.

## Change-control statement

This branch is intended to contain audit documentation only. No application implementation, database schema, migration, live data, deployment configuration or M5/M6 implementation has been changed by this dossier. The branch is not merged. The pull request, if created, is for owner review only.
