# NEXT-SENIOR HANDOVER — B2G-1 FINAL CLOSURE

**Purpose:** Continue immediately from the current checkpoint and finish every B2G-1 acceptance gate. Do not restart completed research, guess missing facts, or declare acceptance early.

## 1. Exact starting point

- Repository: `eduapexia-hub/apexia`
- Branch: `senior/b2g-1-data-foundation-2026-12-01`
- Session 94 latest recorded commit / expected HEAD: `99b07d2b6a2f924db7c0e8127c29cdf4755a3b59`
- PR #15: last verified OPEN / DRAFT / UNMERGED before Session 94; re-check live PR and branch before work. Do not change its base or merge it.
- Milestone: **M5 → B2G → B2G-1 = IN PROGRESS / NOT ACCEPTED / NOT SEALED**.
- B2G-2 remains blocked. B2F G-11 is separately **DEFERRED / OPEN / NOT SEALED**; do not reopen or misrepresent it as passed.

First read, in this order: `ApexjobmasterGPT.md`; `docs/project-control/CURRENT_STATE.md`; `BLOCKERS.md`; `SESSION_LOG.md`; `EVIDENCE_INDEX.md`; `WORK_REGISTER.csv`; `docs/b2g/B2G-1_ACCEPTANCE_PLAN.md`; this handover; then Session 94 report and evidence note. Verify actual HEAD and PR state before relying on this snapshot.

## 2. Verified inventory at Session 94

| Population / gate | Recorded state |
|---|---:|
| Exam rows | 35; 0/35 public `source_url` populated |
| Exam-authority edges | 59; all 59 still `conducting` |
| Post rows | 348; 0/348 public `source_url` populated |
| Historical post trace | 321/348; 27/348 need external/source disposition |
| External post ledger | 12 VERIFIED, 8 REVIEW_REQUIRED, 1 CANDIDATE_ONLY, 6 no external source record |
| Notices / vacancies | 7 / 7; 7 notice-vacancy joins |
| Vacancy-post joins | 0; 12 candidate edges across five vacancies; seven candidate post identities unapproved |
| Department relationships | 238 withheld; 50 department rows require reconciliation |
| WB-DA register evidence | 13 rows lack canonical `evidence_url` |
| Attachments | 2 vacancy attachments unreadable |
| Runtime | No Session 94 runtime run; old Session 79 result is stale for current enhanced validator |

These are the last recorded counts, not a substitute for re-parsing the current branch. Reconcile every denominator if repository state differs.

## 3. Remaining work — close in this order

### A. F16 — Purulia Memo 990 corrigendum
Official page: https://purulia.gov.in/notice/recruitment-notification-under-department-of-health-family-welfare-office-of-the-chief-medical-officer-of-health-purulia/  
Exact linked first-party PDF: https://cdn.s3waas.gov.in/s343ec517d68b6edd3015b3edc9a11367b/uploads/2026/11/17945590181881.pdf

Session 94 recovered the URL but two fetch attempts timed out. Retrieve actual PDF bytes by a reliable official route, preserve file/hash, inspect every page and record exact memo/date/content. The reported Memo 1018 BAMS→BHMS change is secondary-only until verified in the PDF. Determine separately whether eligibility/selection wording and closing date changed. Memo 1039 is a separate notice, not an extension. Do not patch `public_state`, dates or qualification based on inference.

### B. F03 — all 35 exams, not only six flagged rows
Continue the 35-row first-party audit with an explicit per-exam ledger: exact cycle/advt, canonical identity, title, scope/posts, stages, subjects, dates, authority roles, official URL, page-level evidence, confidence and unresolved fields. Do not treat an undated umbrella record as a specific cycle without a documented normalization decision.

Known Session 93 sub-findings (not full F03 closure):
- KPS 2016: WBSSC initiated/ran historical process; PSC finalized after statutory succession. Repealing Act 2017 + WBAT O.A. 536/2018 + PSC final result are primary evidence. Do not confuse repealed WBSSC with current West Bengal Central School Service Commission. Detailed subject split/DV evidence is not fully primary-supported.
- Forest Service 2018: PSC Advt. 14/2018 confirms combined WBFS + WBSFS title/scope, Prelims → Mains → Personality Test and 10/172 vacancies. Paper-wise syllabus remains open; remove unsupported Forest Ranger/Deputy Conservator labels only through reviewed exact proposal.
- ICDS Supervisor 2019: PSC notices support Female Only AWW/CW cycle and Written Examination → Viva-Voce. Original detailed syllabus remains open.
- Miscellaneous Services 13/2024: PSC syllabus index lists official scheme uploaded 25-04-2026. Exact PDF: https://psc.wb.gov.in/Download?param1=20260425210212_SCHEME_SYLLABUS_13_2024.pdf&param2=advertisement . Session 94 link-follow timed out; retrieve and inspect PDF. Keep the 2024 cycle distinct from the legacy umbrella.
- MVI Technical 18/2024: not present in the inspected PSC syllabus index. This is a bounded index observation only, not proof of non-existence. Keep separate from Non-Technical 17/2024; find official detailed ad/scheme or record a defensible exception.
- Also recheck remaining flagged rows (including SAE-PSC) and every unreviewed exam row.

### C. F07 — 59 authority edges
Read `B2G-1_AUTHORITY_ROLE_VOCABULARY_AND_EDGE_DIFF_PROPOSAL_2026-12-01.md`, `B2G-1_AUTHORITY_ROLE_PATCH_PROPOSAL_2026-12-01.md`, and Session 91/92/93 reports. Establish a cycle-scoped relationship contract before editing: recruiter, exam conductor, employer/appointing authority, finalising/successor authority, issuer, portal/host, oversight must not be conflated. Adjudicate all 59 edges individually with source and role rationale. Do not bulk-change `conducting`; do not invent authority entities or collapse historical and current bodies. Produce exact before/after diff and rollback. Obtain owner approval for canonical mutation.

### D. Posts and provenance
- Resolve all 348 public post source_url gaps with first-party evidence or explicitly documented exceptions; never use a search result/mirror as first-party evidence.
- Add/reconcile 13 WB-DA register `evidence_url` gaps against the official register evidence and canonical schema.
- Obtain primary evidence for six co-operative posts currently without external source record.
- Adjudicate all eight REVIEW_REQUIRED rows and the one CANDIDATE_ONLY WBPDCL lead; exact identity, employer, scope, recruitment route and evidence required.
- Do not equate internal trace with public verification. Keep trust tiers evidence-derived.

### E. Vacancy and department relationships
- Reconcile the 12 candidate vacancy-post edges and seven candidate post identities against each notice, attachment and exact post identity; no fuzzy title/slug joins.
- Retrieve/inspect the two unreadable vacancy attachments or retain explicit unresolved exceptions.
- Reconcile all 50 department rows and 238 withheld `post_department` endpoints. Keep department data withheld until endpoint identity, source and contract are proven. No public unhide based on plausibility.

### F. Contract, compatibility, trust, rollback
Review and close the public data contract and projections; stable IDs, relation endpoints, date/null rules, evidence provenance and trust-tier derivation; all six downloadable CSVs and consumer compatibility; deterministic offline validators; implementation plan and rollback. Confirm no public field implies stronger verification than its evidence. Record each gate with artifact, exact SHA, result and remaining exception.

### G. Final runtime and acceptance
On the exact final candidate SHA, run the current enhanced Termux validation from a clean repository snapshot:
1. syntax/static checks and regression fixtures;
2. all six download parity checks (including legacy CSV cell serialization and vacancies builder);
3. exporter `--check` only (read-only; never `--write` during verification);
4. full `assert-b2g1-data-foundation.mjs` validator;
5. reconcile every warning and failure; preserve complete terminal output and SHA.

Session 79's 14 checks / 4 warnings / 0 failures was for an earlier validator and is **not current acceptance evidence**. Do not claim current PASS until rerun on the final SHA. User works from Android/Termux; give short, exact copy-paste commands and ask for only the necessary output. Do not claim to have executed commands on the user's device.

## 4. Hard safety / authority boundaries

- Owner's general instruction is to continue B2G-1 closure, not blanket permission for arbitrary canonical or production mutations.
- Total budget is strictly **₹0**: no paid resources, upgrades, billing/payment changes, or cost-bearing services.
- No production/Supabase writes, migrations, secrets, production data export, deployment, GitHub Actions execution, PR merge, base-branch change, or destructive operation without separate exact approval.
- Do not alter canonical JSON/CSV, authority roles, vacancy/post edges, department visibility, notice dates/state or trust labels until the evidence, contract, exact diff and rollback are reviewed and the owner explicitly approves that specific change.
- No junior delegation. User has Android phone/Termux as practical runtime; minimize manual steps.
- Preserve all unresolved evidence as unresolved; never fabricate a source, result, hash, command output or acceptance.

## 5. Required definition of “sealed”

B2G-1 may be marked **ACCEPTED / SEALED** only when every acceptance-plan gate is evidenced on the final candidate SHA, every denominator is reconciled, all critical evidence gaps are closed or explicitly owner-accepted as bounded exceptions, canonical diffs are approved and reviewed, compatibility and rollback pass, and the current full offline validation passes with warnings dispositioned. Record final SHA, PR state, exact test outputs, owner approvals, known exceptions and rollback. Otherwise keep **IN PROGRESS / NOT SEALED** and hand over precise blockers.

## 6. Session 94 reference files

- Session 94 report: `docs/project-control/session-reports/SESSION-2026-12-01-94-senior-B2G-1-F16-and-Misc-Services-source-recovery.md`
- Session 94 evidence note: `docs/b2g/B2G-1_F16_AND_MISC_SERVICES_SOURCE_RECOVERY_SESSION94_2026-12-01.md`
- Acceptance plan: `docs/b2g/B2G-1_ACCEPTANCE_PLAN.md`
- Current blockers: `docs/project-control/BLOCKERS.md`

**Opening instruction to next senior:** Verify branch/HEAD/PR, read the control files above, then start with F16 PDF retrieval and the PSC 13/2024 syllabus PDF. Continue autonomously through the ordered worklist, making evidence-only progress where safe. Do not ask the owner to repeat known context; ask only when a specific action crosses an explicit approval boundary or a user-side Termux output is indispensable.


## Session 96 addendum — F16 corrigendum source gap resolved (2026-12-01)

Latest Session 96 documentation commit: `a086b61a9a2baa0b86f8aaa0db62314202c4e246` (branch `senior/b2g-1-data-foundation-2026-12-01`). Owner uploaded `Purulia_copy.pdf`; inspected all five pages. Page 1 is official Corrigendum Memo CMOH/Samiti/1018 dated 06.11.2026; pages 2–5 are original Memo 990 dated 02.11.2026. The corrigendum corrects “BAMS” to “BHMS” under Mode of Selection for Ayush Doctor Sl. No. 2 (Mobile Medical Unit — Tribal Dominated Population) and Sl. No. 5 (Lymphatic Filariasis). Original eligibility already requires BHMS. It states all other terms remain unchanged. Original application window 05.11.2026–19.11.2026 and registration deadline 18.11.2026 are not extended; Memo 1039 is separate.

Evidence: `docs/b2g/B2G-1_F16_PURULIA_CORRIGENDUM_INSPECTION_SESSION96_2026-12-01.md`; report: `session-reports/SESSION-2026-12-01-96-senior-B2G-1-Purulia-F16-corrigendum-inspection.md`. F16 corrigendum subtask RESOLVED. Overall F16 remains PARTIALLY RESOLVED / OPEN because stored Memo 990 `public_state=closing-soon` at export date 2026-11-22 needs contract confirmation and explicit owner approval before the proposed narrow correction to `closed` in the internal notice + public projection. No canonical data/code/runtime/DB/Supabase/production/Actions/billing/deployment/merge changes. B2G-1 remains IN_PROGRESS / NOT ACCEPTED / NOT SEALED; B2G-2 blocked; B2F G-11 DEFERRED / OPEN / NOT SEALED.

**Next actions:** continue F03 full 35-exam source review; F07 per-edge role/cycle evidence and approved contract/diff; 348-post provenance (six co-op no-source, eight REVIEW_REQUIRED, one CANDIDATE_ONLY); WB-DA evidence pointers; vacancy/post joins and unreadable attachments; 50 departments / 238 post_department reconciliation; consumer/trust/rollback. Keep all canonical changes behind exact owner approval. Final enhanced validator, five static CSV exporter `--check`, syntax and fixture commands must be run by owner in Termux on the exact final candidate SHA; do not claim PASS before actual output. B2F G-11 remains deferred and must not be resumed implicitly.
