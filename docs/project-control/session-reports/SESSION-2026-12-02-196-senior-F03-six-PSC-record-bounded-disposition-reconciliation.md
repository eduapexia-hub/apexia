# Senior Session 196 — six PSC-linked exam records: bounded disposition reconciliation

**Date:** 2026-12-02  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Starting HEAD:** `13dc3ff3e396786b22920387800217092e45f254`  
**Scope:** reconcile the six PSC-linked exam records previously flagged by the B2G-1 offline validator against the existing Sessions 93–147 evidence. Documentation-only; no canonical data, code, generated output, database or production changes.

## 1. Evidence reviewed

The following committed artifacts were read on the current branch:
- `docs/b2g/B2G-1_F03_SIX_PSC_EXAM_RECORDS_BOUNDED_DISPOSITION_SESSION136_2026-12-01.md`
- `docs/b2g/B2G-1_EXAM_CONTENT_SEMANTIC_REVIEW_2026-12-01.md`
- `docs/b2g/B2G-1_EXAM_CONTENT_PATCH_PROPOSAL_2026-12-01.md`
- `docs/b2g/B2G-1_F03_FOREST_SERVICE_2018_SOURCE_RECHECK_SESSION93_2026-12-01.md`
- `docs/b2g/B2G-1_F03_ICDS_SUPERVISOR_2019_SOURCE_RECHECK_SESSION93_2026-12-01.md`
- `docs/b2g/B2G-1_F03_MISC_SERVICES_13_2024_SYLLABUS_INSPECTION_SESSION95_2026-12-01.md`
- `docs/b2g/B2G-1_F03_MVI_TECHNICAL_18_2024_SOURCE_STATUS_SESSION131_2026-12-01.md`
- `docs/b2g/B2G-1_KPS_2016_AUTHORITY_SUCCESSION_SESSION93_2026-12-01.md`
- `docs/b2g/B2G-1_F07_KPS_WBSSC_PSC_SUCCESSION_SESSION125_2026-12-01.md`
- `docs/b2g/B2G-1_F03_EXAM_SOURCE_URL_CONSUMER_COMPATIBILITY_SESSION147_2026-12-01.md`

The source documents pre-date this session and are not new source retrieval. Their evidence claims are retained at their existing qualification level.

## 2. Bounded six-record disposition

| Slug | Senior disposition | What remains deliberately unresolved |
|---|---|---|
| `sae-psc` | Existing broad label is inaccurate for the evidenced Junior Engineers Civil/Mechanical/Electrical cycle, Advt. 09/2022. PSC scheme supports a 200-mark, 2-hour branch-specific objective engineering paper plus 100-mark interview. | Cycle-specific representation, source pointer scope, and safe consumer migration; do not generalize to every SAE/JE advertisement. |
| `mvi` | Technical Advt. 18/2024 and Non-Technical Advt. 17/2024 are separate cycles. | Technical detailed scheme, actual test occurrence, result and syllabus remain unknown. Preserve nulls; never inherit Non-Technical 32/2019 scheme. The 16-11-2025 calendar slot was tentative only. |
| `icds-supervisor` | Advt. 08/2019 is Female Only / for AWWs-CWs; stages supported by PSC records are Written Examination -> Viva-Voce. | Detailed syllabus/subjects remain unverified; do not carry generic Prelims/Mains or broaden to a direct open recruitment cycle. |
| `kps` | 2016 recruitment originated under erstwhile WBSSC Advt. 04/WBSSC/2016; PSC took over/finalised after repeal. The cycle has written 150 (Part I 120 MCQ; Part II 30-mark English précis) plus interview 15 in the bounded evidence record. | Canonical historical authority identity, cycle-scoped role model, exact relationship diff and consumer migration remain unapproved. PSC legacy hostname is not a second authority. |
| `misc-services` | Advt. 13/2024 is a distinct cycle with official scheme: prelim 200 (screening); final written 450 across three papers; Personality Test 100; the detailed 2024 syllabus is inspected. | Do not replace the undated umbrella family row with this single cycle; cycle identity and 19-category post scope need a cycle-aware representation. |
| `forest-service` | PSC Advt. 14/2018 covers both WBFS and WBSFS; Preliminary -> Main -> Personality Test. Different optional-paper counts and PT marks apply to the two tracks. | Existing generic subject labels and post labels are not fully supported; preserve service-track distinction and avoid inferred post labels. |

## 3. Gate disposition

**The bounded six-record research/triage subtask is COMPLETE.** This is a closure of the finite review pass, not a claim that all six canonical rows are corrected or ready for public display.

The previous broad warning “six PSC-linked records require cycle/title/stage/subject/post review” should now be read as:
- bounded triage and evidence dispositions exist for all six;
- some cycle/title/stage facts are source-supported;
- MVI Technical scheme remains explicitly unknown;
- ICDS syllabus, Forest Service subjects/posts and several cycle/family joins remain unresolved;
- canonical edits, source_url population, cycle IDs, role changes and consumer changes remain unapproved/unapplied.

No further broad search of these six is authorized or useful. Reopen only for new first-party evidence or a specific contradiction. The Session 136 bounded rule remains: MVI's optional owner index check is not an indefinite blocker; if no official detailed item is located, keep unsupported fields null and continue with other gates.

## 4. Canonical and safety boundary

No canonical JSON/CSV, `relations.json`, `exams.json`, code, generated CSV/HTML, database, Supabase, production, secrets, GitHub Actions, deployment, billing, or paid resources were changed. No exact canonical patch was approved or applied. No runtime test was run in this session.

The exact-head Termux runtime evidence remains the owner-run result at `8b086f63574873249a3ed8b23dfd503e7dc371ee`, recorded in Session 195; Session 196 is documentation-only and does not replace that test result.

## 5. Overall status and next work

- Six-record bounded PSC triage: **COMPLETE**.
- F03 overall exam source/field review: **OPEN**.
- F07 authority-role model and exact cycle-scoped edge diff: **OPEN**.
- B2G-1: **IN PROGRESS / NOT ACCEPTED / NOT SEALED**.
- B2G-2: **BLOCKED**.
- B2F G-11: **DEFERRED / OPEN / NOT SEALED**.
- PR #15: preserve OPEN / DRAFT / UNMERGED.

Next priority is not another broad pass over these six. Continue with the 35-exam family-vs-cycle provenance ledger and source-scope/consumer contract already defined in Session 147, then handle the independent F07 role/cycle model and other B2G-1 gates. Do not populate family-level `exams.source_url` from a single-cycle notice or an authority homepage.
