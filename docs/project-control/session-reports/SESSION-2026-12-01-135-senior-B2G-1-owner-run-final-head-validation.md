# Senior Session 135 — owner-run B2G-1 final-head validation (2026-12-01)

## Scope and exact checkout
Owner supplied Termux output for the existing local checkout at `$HOME/apexia-b2g1-work`, branch `senior/b2g-1-data-foundation-2026-12-01`. The checkout was clean before fast-forward. `git pull --ff-only origin` advanced it from `e2d1bf4f` to exact commit `24f15e7ee7ce4db6ca18cd8aae09c33543810ab8`; the explicit expected-vs-actual SHA gate passed. Final status showed the same branch tracking origin and HEAD at that SHA.

## Owner-run validation evidence
On exact SHA `24f15e7ee7ce4db6ca18cd8aae09c33543810ab8`:
- Node syntax checks passed for `feeds.mjs`, `static-csv.mjs`, and `assert-b2g1-data-foundation.mjs`.
- Full offline data-foundation validator: **PASS — 18 checks passed, 6 warnings, 0 failures**.
- Regression fixtures passed (RFC-4180 quoting, multiline parsing, projection headers, legacy `cell()` encoding, strict calendar dates).
- Relationship scans: authority_post 380; exam_post 145; exam_authority 59; register_member 70; notice_vacancy 7; vacancy_post 0.
- JSON/CSV parity passed for authorities (268), exams (35), posts (348), notices (7), registers (4); vacancies.csv seven-row feeds projection byte parity passed.
- Exam corpus lineage: 35/35 names map to 56 historical source-row references, explicitly internal discovery evidence only.
- Post external-source ledger: 12 exact-verified, 8 identity/scope review, 1 candidate-only, 6 of 27 internal-untraced posts without external source record; post corpus lineage 321/348 internally traced.
- WB-DA register: 21/21 member names match the official UDMA enumerated list; named=8 matches original source subset.
- Departments remain withheld from public export.
- Read-only static CSV parity check passed byte-for-byte for all five files: authorities.csv 44,915 bytes; exams.csv 13,298; posts.csv 19,155; notices.csv 2,614; registers.csv 2,469.

## Six warnings retained — not acceptance waivers
1. 13/13 research-added register rows still have null canonical `evidence_url`; source capture is indexed and UDMA page-count wording qualified.
2. Six PSC-linked exam records still require cycle/title/stage/subject/post review: `sae-psc`, `mvi`, `icds-supervisor`, `kps`, `misc-services`, `forest-service`.
3. All 59/59 `exam_authority` edges still use `role=conducting`; do not make blanket conversions.
4. 35/35 exams have no first-party `source_url`; historical corpus mapping is not official verification.
5. 348/348 posts have no public first-party `source_url`; external-source and internal-lineage qualifications above remain.
6. No vacancy has a linked post (0 `vacancy_post` edges); this is an absent relationship population, not a resolved mapping.

## Important separation of validation runs
A second pasted output block refers to the older local snapshot under `apexia-b2g1-verify/current-2d99a2d` and source candidate SHA `75790f4...`. Its individual overlay checks also show successful exit codes, but that is a different, older snapshot/candidate and is **not** substituted for the authoritative exact-head run above. The current-head validation is the clean `apexia-b2g1-work` run at `24f15e7...`.

## Disposition
This is owner-run offline validation evidence only. It does not prove first-party provenance, resolve semantic warnings, establish consumer compatibility/trust/rollback gates, or authorize canonical changes. B2G-1 remains **IN PROGRESS / NOT ACCEPTED / NOT SEALED**; F03 and F07 remain HIGH / OPEN; B2G-2 remains BLOCKED pending B2G-1 acceptance. B2F G-11 remains DEFERRED / OPEN / NOT SEALED. No production/database/billing/Actions/deployment/merge action was performed by this session.

## Next work
Continue with evidence closure, not warning suppression: (a) F03 six-cycle exam semantics, beginning with unresolved MVI Technical 18/2024 and keeping cycles distinct; (b) F07 edge-by-edge role/cycle review without blanket role conversion; (c) register evidence_url and post provenance gaps; (d) vacancy/post relationship and withheld departments; (e) F15/F16 exporter/freshness, consumer compatibility, trust and rollback evidence. Re-run the full validator on any final candidate SHA after changes and retain owner-run output.
