# Senior Session 195 — exact-head validation and B2G-1 closure decision

**Date:** 2026-12-02  
**Role:** Sole Senior Developer  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Validated code/data HEAD:** `8b086f63574873249a3ed8b23dfd503e7dc371ee`  
**PR:** #15 — OPEN / DRAFT / UNMERGED  
**Scope:** record owner-run read-only Termux validation and make an evidence-based milestone disposition. No application, canonical data, database, production, deployment, or PR-state changes.

## 1. Owner-run exact-head validation evidence

Owner supplied the complete final command output from `$HOME/apexia-b2g1-work`.

- Expected and actual HEAD both equal `8b086f63574873249a3ed8b23dfd503e7dc371ee`.
- Branch is `senior/b2g-1-data-foundation-2026-12-01`, tracking the matching origin branch with no ahead/behind indication.
- Final `git status --short` is empty; worktree is clean.
- `node --check` passed for:
  - `app/jobs/_gen/static-csv.mjs`
  - `app/jobs/_tests/assert-b2g1-data-foundation.mjs`
  - `app/jobs/_tests/assert-b2g1-freshness.mjs`
- `node app/jobs/_gen/static-csv.mjs --check`: all five projections byte-identical:
  - authorities.csv: expected=actual 44,915 bytes
  - exams.csv: expected=actual 13,298 bytes
  - posts.csv: expected=actual 19,938 bytes
  - notices.csv: expected=actual 2,614 bytes
  - registers.csv: expected=actual 2,469 bytes
- `node app/jobs/_tests/assert-b2g1-freshness.mjs`: **PASS**.
- `node app/jobs/_tests/assert-b2g1-data-foundation.mjs`: **22 checks PASS / 6 warnings / 0 failures**.

Snapshot counts reported by the validator: authorities=268, exams=35, posts=348, registers=4, notices=7, vacancies=7. The validator passed department metadata retention/withholding policy, regression fixtures, all declared relation endpoint/schema checks, JSON/CSV projection parity, vacancy projection parity, corpus lineage checks, and WB-DA register identity/listing checks.

The department policy specifically retains nullable `posts.department_slug` as direct post metadata, while `departments` and `post_department` remain withheld and empty. No enrichment or inferred relationship was introduced.

## 2. Six remaining validator warnings — not waived

1. **Register evidence qualification:** UDMA enumerated-name matching supports identity/listing only. It does not establish a statewide denominator or currentness claim.
2. **PSC-linked exam semantics:** six records still require cycle/title/stage/subject/post semantic review: `sae-psc`, `mvi`, `icds-supervisor`, `kps`, `misc-services`, `forest-service`. See `B2G-1_EXAM_CONTENT_SEMANTIC_REVIEW_2026-12-01.md`.
3. **Authority-role semantics:** 59 legacy `exam_authority` edges remain compatibility-only. No exact verified cycle-scoped role edges are available for public role claims.
4. **Exam provenance:** 35/35 exams have no first-party `source_url`. Historical corpus mapping is not official verification.
5. **Post provenance:** 336/348 posts have no public first-party `source_url`. The ledger records 12 exact-verified external sources, 8 identity/scope reviews, 1 candidate-only row, 321/348 internally traced posts, and 6/27 internally untraced posts with no external source record.
6. **Vacancy/post relationship:** zero `vacancy_post` edges are present. This is an empty relationship population in the checked snapshot, not a verified mapping or proof that no relationship exists in live/current source data.

These warnings are not failures of the offline validator. They remain substantive evidence/semantics limitations and cannot be converted into accepted facts by documentation or owner approval alone.

## 3. Validation scope and limits

This is exact-head, offline, owner-run runtime evidence. It does **not** prove:
- live database schema, ACL/RLS/view state, current row populations, or live-source authenticity;
- a safe, authorized, least-privilege live capture identity or repeatable-read capture;
- complete primary-source lineage for every public field or external-source coverage;
- deterministic full regeneration from a live source snapshot;
- atomic publication, rollback, backup/restore, or recovery;
- exhaustive external-consumer compatibility or independent acceptance review;
- Cloudflare exact-head build/deployment success.

Session 194 capture restrictions remain in force: no anon/authenticated capture, no legacy `authority_public` privileged shortcut, no default `service_role` exporter, and no live capture without separately approved environment/operation, reviewed least-privilege identity, live schema/ACL/RLS comparison, and a zero-cost path.

## 4. Closure decision

**B2G-1 remains IN PROGRESS / NOT ACCEPTED / NOT SEALED.**

The owner requested sealing and authorized senior judgment. Senior disposition is to decline a premature seal because six substantive warnings remain and additional acceptance gates (including capture security, source lineage, reproducibility, atomicity/rollback, consumer coverage and independent review) are not demonstrated closed by this validation. Owner approval does not waive factual evidence requirements.

PR #15 remains OPEN / DRAFT / UNMERGED. B2G-2 remains BLOCKED. B2F G-11 remains DEFERRED / OPEN / NOT SEALED. No deployment, CI/Actions run, billing action, merge, PR close, live DB query, SQL execution, capture, or canonical data mutation occurred.

## 5. Next work — bounded closure sequence

1. Reconcile every open B2G-1 acceptance gate and warning to a named evidence artifact, owner, and explicit closure test; distinguish genuinely closed sub-gates from overall acceptance.
2. Complete the six PSC exam semantic dispositions using already collected evidence; do not repeat broad searches or invent missing cycle facts. Keep unsupported fields null and record explicit unresolved dispositions.
3. Complete first-party exam/post provenance coverage or document per-row evidence-qualified non-verification; do not fabricate authority-homepage links as exam/post sources.
4. Preserve the WB-DA identity/listing qualification; obtain denominator/currentness evidence before any stronger register claim.
5. Keep the 59 legacy authority edges compatibility-only until cycle-specific source evidence, approved role vocabulary, consumer migration, and exact-SHA validation are satisfied.
6. Resolve `vacancy_post` as an evidence-backed relationship contract: distinguish the historical zero-row snapshot from live/current completeness and avoid inferred joins.
7. Separately close the non-warning acceptance gates for safe source capture, reproducible generation, snapshot consistency, atomic publish, rollback/restore, consumer inventory, independent review, and any required Cloudflare build proof. No capture or paid path is authorized by this report.

**Checkpoint:** the exact-head offline validation and clean-worktree evidence task is complete. The B2G-1 milestone is not complete.
