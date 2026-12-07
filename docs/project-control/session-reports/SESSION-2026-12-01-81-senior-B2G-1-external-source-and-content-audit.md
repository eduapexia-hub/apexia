# Senior Session 81 — B2G-1 external-source and content audit

**Date:** 2026-12-01  
**Role:** Senior / sole developer  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**PR:** #15 — OPEN / DRAFT / UNMERGED  
**Scope:** Continue B2G-1 provenance, exam-cycle, authority-role and notice/post relationship review; update evidence and control documentation only.

## 1. Context and acceptance status

Recovered the existing B2G-1 state and continued the Session 80 work. B2G-1 remains IN PROGRESS / NOT ACCEPTED. Session 79's full validator PASS (14 checks, 4 warnings, 0 failures, exit 0) applies to the earlier validator version only. The enhanced Session 80/81 validator and guarded static CSV exporter still require owner-run Termux checks. B2G-0 status is unchanged. B2F G-11 remains DEFERRED / OPEN / NOT SEALED; B2F and M5 remain unaccepted.

## 2. Exam content/cycle review

Created `docs/b2g/B2G-1_EXAM_CONTENT_SEMANTIC_REVIEW_2026-12-01.md`. Primary-source review of 12 PSC-linked exam records identified six records needing cycle/title/scope/content correction (F03 HIGH / OPEN):
- `sae-psc`: current Sub-Assistant Engineer title/subjects conflict with official Junior Engineers (Civil/Mechanical/Electrical) Advt. 09/2022.
- `mvi`: current row combines 2019 Non-Technical and 2024 Technical cycles.
- `icds-supervisor`: omits Female Only and AWW/CW scope; generic prelims/mains stages are not supported by the sources reviewed.
- `kps`: original WBSSC role and 150-mark two-part written scheme are not represented; PSC finalized the WBSSC-conducted 2016 exam.
- `misc-services`: official 2024 detailed advertisement lists 19 posts; current row has only partial post lists.
- `forest-service`: official 2018 cycle title includes both West Bengal Forest Service and West Bengal Sub-Ordinate Forest Service.

Enhanced validator now reports these six known semantic review rows as a warning. No canonical exam data changed.

## 3. Authority-role review

Expanded `docs/b2g/B2G-1_EXAM_AUTHORITY_SEMANTIC_REVIEW_2026-12-01.md`:
- `coop-bank` currently points to Municipal Service Commission (`mscwb-org`), whereas the official Co-operation Department rules and High Court evidence identify the West Bengal Co-operative Service Commission (`webcsc-org`) for covered cooperative posts. Rule 105 exceptions and society-specific/group scope mean the exam must be split before any exact replacement edge.
- `kps` was originally conducted by WBSSC and later finalized by PSC; the current role graph omits WBSSC and duplicates a legacy PSC application-domain authority.
- Existing GP/PS, power JE/OE and High Court portal issues remain open.

F07 HIGH / OPEN. No canonical relation changed.

## 4. External post-source coverage

Created `docs/b2g/B2G-1_POST_EXTERNAL_SOURCE_AUDIT_2026-12-01.csv` and integrated a structural check into the offline validator.

The historical corpus classification remains 321/348 internally traced and 27/348 internally untraced. The external ledger has 21 records:
- **12 exact VERIFIED**: three Child Helpline roles, four school-teaching roles, three college-service roles, one WBSETCL Junior Engineer (Electrical) Grade-II and one WBHIDCO Senior Accountant.
- **8 REVIEW_REQUIRED**: four PSC service-role aliases plus the combined teacher umbrella, LDC alias, generic special-education role and SDO posting/assignment; identity/scope normalization remains required.
- **1 CANDIDATE_ONLY**: a likely WBPDCL Senior Machine Learning Engineer lead; the official page/notice was not retrievable.
- **6/27 internal-untraced posts have no external source record**: the six cooperative roles without exact first-party notices. Full triage is in `docs/b2g/B2G-1_POST_REMAINDER_TRIAGE_2026-12-01.md`.

The public `posts.json.source_url` field remains null for all 348 posts. Internal corpus trace and external role evidence are not promoted into canonical source_url without exact cycle/identity scope and owner approval.

## 5. Vacancy/post and notice-state review

The Session 80 vacancy audit remains current:
- 12 candidate `vacancy_post` edges across five notices and seven candidate new post identities; none applied.
- `vac-003` Purulia BCW&TDP Memo 3158 and original Bankura AYUSH Memo 5863 referenced by cancellation `vac-005` remain unresolved due unreadable official attachments.
- `staff-nurse` and `additional-inspector-bcw-td` have department-context conflicts; hidden `post_department` has 238 DB rows and 0 public rows.
- F16: `vac-007` stored `public_state=closing-soon` was already stale at `exported_on=2026-11-22`; `vac-006` state=open was valid at export but expired by 2026-12-01. Validator warns for states stale at the snapshot export date.

No canonical vacancy/post or notice state changed.

## 6. Validator and Termux handover changes

Enhanced `app/jobs/_tests/assert-b2g1-data-foundation.mjs` now:
- checks the 21-row external post-source ledger (12 VERIFIED, eight REVIEW_REQUIRED, one CANDIDATE_ONLY);
- warns for six PSC exam-content/cycle rows;
- warns for notice `public_state` already stale at `relations.meta.exported_on`;
- preserves existing source provenance, WB-DA, authority-role and vacancy-post warnings.

Updated `docs/b2g/B2G-1_SESSION80_TERMUX_HANDOVER.md` to fetch four required files, including the external post-source ledger. No runtime result is claimed for this latest enhanced version; owner run is pending.

## 7. Documentation and repository updates

Updated findings, source lineage, reconciliation, row-level audit, acceptance plan, offline validator guide, evidence index, current state, blockers, session log, roadmap, work register, decisions, acceptance gates, session archive and PR #15 description. Added the remaining-post triage document. The updates are documentation/evidence changes on the existing draft branch.

## 8. Safety and non-actions

No canonical `exams.json`, `posts.json`, `relations.json`, JSON/CSV public export, generated output, database/Supabase/production access, schema migration, secrets, Actions run, billing change, paid resource, deployment or merge was performed. No source URL, post identity, authority role or vacancy relationship was invented. PR #15 remains draft/open/unmerged.

## 9. Next actions

1. Owner runs the updated four-file Termux handover, including static CSV `--check`, `node --check` and the enhanced full offline validator; provide complete output and exit codes.
2. Obtain first-party WEBCSC notices for the six cooperative roles; disposition the eight REVIEW_REQUIRED identity/scope rows; retrieve the original WBPDCL ML Engineer notice for the one CANDIDATE_ONLY lead if applicable.
3. Complete the full 35-exam source/cycle review; prepare exact owner-approved corrections for F03/F07 only after source and role semantics are settled.
4. Obtain read-only row-level evidence for the 50 department rows and 238 `post_department` endpoints; keep departments withheld until reconciliation.
5. Resolve vacancy attachment gaps and prepare a separate exact approval patch for the 12 candidate edges/seven posts; do not apply them without owner approval.
6. Resolve F16 notice-state semantics, F15 exporter maintenance, data-contract approval, compatibility, trust/evidence and rollback gates.

B2G-1 remains **IN PROGRESS / NOT ACCEPTED**. B2G-2 must not start until the B2G-1 acceptance gates are closed and a formal acceptance decision is recorded.

## 10. Project protocol and exact-run pin verification

Read the `ApexjobmasterGPT.md` project protocol from the user's Library and reviewed the session archive index, Sessions 80–81, current state, blockers, work register, acceptance gates, B2G-1 runbook and acceptance plan. Continued as the sole senior; no junior assignments or production/canonical changes.

The Termux overlay is pinned to commit `8dd415c58a41ea694b0d27fd2c2aaf4c874a6b9d`. The four downloaded file blob SHAs at that pin were compared with the branch head at audit time `8dd415c58a41ea694b0d27fd2c2aaf4c874a6b9d` and were identical:
- `app/jobs/_gen/static-csv.mjs`: `fc368607b4a66c220451d201847507f924ae9fc3`
- `app/jobs/_tests/assert-b2g1-data-foundation.mjs`: `c1a259e3f4dcd5845702114f1d9ab4cd5c5b5db8`
- `docs/b2g/evidence/wbda-udma-source-2026-12-01.json`: `85b55e8896bbab718e9945231d12a61d1d9e1b0a`
- `docs/b2g/B2G-1_POST_EXTERNAL_SOURCE_AUDIT_2026-12-01.csv`: `3a1ecd6ceb1203ad2bd178f9a0ef75eb37201ed7`

This makes the four-file overlay reproducible even though documentation-only commits have advanced the branch head since the pin. Owner-run validation is still pending.

## 11. Exact 12-row post source_url proposal prepared

Created `docs/b2g/B2G-1_POST_SOURCE_URL_PATCH_PROPOSAL_2026-12-01.md` and its CSV. The proposal contains only the 12 external-ledger rows marked VERIFIED and maps each post slug to its official source URL. It is **NOT APPLIED**. It requires explicit owner approval of the exact 12-field patch and approval of the v1 `source_url` contract semantics. Eight REVIEW_REQUIRED, one CANDIDATE_ONLY and six no-source rows are excluded. No canonical `posts.json` field changed.

## 12. Six PSC exam content patch proposal prepared

Created `docs/b2g/B2G-1_EXAM_CONTENT_PATCH_PROPOSAL_2026-12-01.md` with exact source-backed proposed treatments for `sae-psc`, `mvi`, `icds-supervisor`, `kps`, `misc-services` and `forest-service`. The proposal distinguishes safe title/content corrections from cycle splits, unresolved original notices and authority-role vocabulary. It is **NOT APPLIED** pending owner approval; no canonical `exams.json` or `relations.json` data changed.

## 13. Authority-role patch proposal prepared

Created `docs/b2g/B2G-1_AUTHORITY_ROLE_PATCH_PROPOSAL_2026-12-01.md` covering the five high-risk exam groups: co-operative bank, KPS, GP/PS, Power JE/OE and Calcutta High Court portal edges. It proposes a controlled role vocabulary and cycle-scoped relation dispositions. It is **NOT APPLIED** pending owner approval of the role vocabulary, cycle model and exact edge diff. No canonical `relations.json` or `authorities.json` data changed.

Post-documentation verification: after the handover/runbook and proposal documentation commits advanced the branch head to `06f2014cedf35eb91bf21acd5201c2766b28ba48`, all four overlay file blob SHAs were re-fetched and confirmed identical to those at pinned commit `8dd415c58a41ea694b0d27fd2c2aaf4c874a6b9d`. The pinned four-file overlay remains current and reproducible.
