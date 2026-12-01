# Senior Session 86 — B2G-1 runtime validation and handover

**Date:** 2026-12-01  
**Role:** Sole Senior Developer  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**PR:** #15 — OPEN / DRAFT / UNMERGED  
**Record status:** Reconstructed from the owner-provided Session 86 handover in the next session; this is not a verbatim transcript or independently captured terminal log.

## 1. Git and snapshot identity

- Branch HEAD reported: `815018a6fe04628c5b5314187e733dc8d396473a`.
- Main code commit tested: `695eda0cca629964ad060b9a8d5fad247f004c83`.
- Snapshot path in Termux:
  `$HOME/apexia-b2g1-verify/current-2d99a2d/apexia-2d99a2d9607f6d31f8e29af0a4d99e2aa9756231`.
- Authenticated staging:
  `$HOME/apexia-b2g1-verify/b2g1-session85-authenticated-overlay`.
- Original-file backup:
  `$HOME/apexia-b2g1-verify/b2g1-pre-session85-overlay-backup`.

The subsequent repository comparison from code SHA `695eda0` to branch HEAD `815018a` reports 20 commits ahead and no behind commits; the changed paths are documentation/project-control files. The runtime-tested code remains pinned to `695eda0`.

## 2. Owner-reported runtime validation

The handover reports all five commands exited 0:

| Check | Reported result |
|---|---|
| `node --check app/jobs/_gen/static-csv.mjs` | PASS |
| `node --check app/jobs/_tests/assert-b2g1-data-foundation.mjs` | PASS |
| `node app/jobs/_gen/static-csv.mjs --check` | PASS — all five static CSV projections byte-identical |
| `node app/jobs/_tests/assert-b2g1-data-foundation.mjs --fixtures-only` | PASS |
| `node app/jobs/_tests/assert-b2g1-data-foundation.mjs` | PASS — 18 checks, 7 warnings, 0 failures |

Snapshot counts reported: 268 authorities, 35 exams, 348 posts, 4 registers, 7 notices and 7 vacancies. The registers.csv parity issue was resolved; expected and actual sizes were both 2,469 bytes.

**Interpretation:** this is a runtime pass for the pinned code and local snapshot, not B2G-1 acceptance or sealing. The terminal output itself was not attached to the reconstructed record; the results above are preserved as handover-reported evidence.

## 3. Remaining acceptance blockers reported at handover

1. Register evidence: 13/13 WB-DA research-added rows still have null canonical `evidence_url`.
2. F03: six PSC-linked exam records require cycle/title/stage/subject/post review: `sae-psc`, `mvi`, `icds-supervisor`, `kps`, `misc-services`, `forest-service`.
3. F16: Purulia CMOH/Samiti/990 end date 2026-11-19 while stored `public_state=closing-soon` at export date 2026-11-22.
4. F07: all 59/59 `exam_authority` edges use `conducting`.
5. Exam provenance: 35/35 lack first-party `source_url`.
6. Post provenance: 348/348 lack public first-party `source_url`; 321 have internal lineage and 27 remain untraced.
7. Vacancy relationships: zero `vacancy_post` edges populated.

Further open work: 238 withheld `post_department` relationships; 12 candidate vacancy-to-post edges; seven candidate post identities; six co-operative post identities with unresolved employer/recruitment scope; eight posts requiring identity/scope review; one candidate-only WBPDCL post; two unreadable vacancy attachments (`vac-003`, `vac-005`); public data-contract approval; consumer compatibility; trust/evidence linkage; rollback assessment.

## 4. Required next action

Start with a read-only F16 Purulia notice freshness review. Then proceed through F03, F07, register evidence, exam/post provenance, department relationships, vacancy relationships and final contract/compatibility/rollback acceptance. Do not make speculative canonical corrections.

## 5. Constraints preserved

- Budget strictly ₹0.
- Android/Termux-compatible commands only.
- No production Supabase changes.
- No canonical data or generated CSV mutations without exact approval.
- Never run exporter `--write` during verification.
- Do not merge PR #15 or change its base without explicit approval.
- B2F G-11 remains DEFERRED; B2G-2 remains blocked.

**Disposition:** runtime gate reported PASS; B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.
