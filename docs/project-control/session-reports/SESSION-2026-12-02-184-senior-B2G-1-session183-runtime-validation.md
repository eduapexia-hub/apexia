# Senior Session 184 — Session 183 exact-head runtime validation confirmed

**Date:** 2026-12-02  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Validated commit:** `93c76136fe04c1dd52b6bd22f24baa11fc612d45`  
**Scope:** Owner-supplied Termux runtime evidence for the offline synthetic source-bundle validator only.

## 1. Owner-supplied evidence

The owner supplied the complete Termux output after fetching and fast-forwarding the intended branch. The command verified the exact expected HEAD `93c76136fe04c1dd52b6bd22f24baa11fc612d45`.

- Initial worktree was clean.
- Fetch and fast-forward succeeded from `e266b68c` to `93c76136`.
- Four `node --check` commands completed without errors:
  - `scripts/b2g1-source-schema-contract.mjs`
  - `scripts/assert-b2g1-source-bundle.mjs`
  - `scripts/fixtures/b2g1-source-bundle/fixture.mjs`
  - `scripts/test-b2g1-source-bundle.mjs`
- `npm run test:b2g1-source-bundle`: **29/29 PASS**.
- The new negative case passed: a self-consistent bundle omitting the required `jobs.authority.confidence` projection column was rejected after its dependent hashes and snapshot ID were recomputed.
- The test also passed the 14-table projection-map parity assertion.
- Final Git status: clean and aligned with `origin/senior/b2g-1-data-foundation-2026-12-01`.

## 2. What this closes

Session 183's minimum NUMBERS source-projection validator change is now **IMPLEMENTED AND OWNER-RUNTIME-VALIDATED** for the synthetic fixture path. The prior “runtime pending” status for Session 183 is superseded by this report.

This evidence is limited to deterministic local fixture mechanics. It does **not** prove:
- live schema conformance or a current live schema fingerprint;
- database capture, credentials, source rows or metric values;
- read-only / repeatable-read transaction behavior;
- authenticity or owner approval of a captured bundle;
- full relations/public-artifact regeneration or clean-checkout reproducibility;
- atomic publication, rollback/recovery, or B2G-1 acceptance.

No database, SQL, Supabase, production, credentials, canonical data, Cloudflare, CI/Actions, deployment, billing, dependency, merge or PR-close action occurred.

## 3. Current gate disposition

- B2G-1: **IN PROGRESS / NOT ACCEPTED / NOT SEALED**.
- B2G-2: **BLOCKED**.
- B2F G-11: **DEFERRED / OPEN / NOT SEALED**.
- M5: **NOT ACCEPTED**.
- The private source-snapshot capture proposal remains **NOT OWNER-APPROVED / NOT EXECUTABLE**.
- PR #15 must remain open, draft and unmerged; no merge/closure action is authorised.

## 4. Next engineering step

Proceed with a separate, offline-only **full generation projection contract** for the existing public Jobs artifacts and relations. Inspect the tracked consumer/build code and current artifact shapes; map each artifact field to its source table/column or deterministic derivation; distinguish private transformation-only fields from public-safe fields; explicitly retain the owner ruling withholding `departments` and `post_department`; and mark unresolved provenance/relationship semantics rather than inventing values.

The new contract must be reviewed before implementing a fixture-only deterministic generator. Do not connect to a database, create a real capture, expose withheld rows, modify canonical data, or make the capture proposal executable. This next step is a source-only design task and must remain within the zero-cost boundary.

## 5. Evidence provenance

This report records the exact owner-supplied Termux output in the conversation. No independent execution by the assistant environment is claimed.


## Initial next-step reconnaissance — full generation projection boundary

Read-only inspection of the tracked Jobs build/export code, the five public JSON inputs, `relations.json`, the source-bundle descriptor and the pinned schema-only migration established these constraints for the next task:

- Current public JSON populations/field sets: authorities 268 (14 fields), exams 35 (7), posts 348 (5), notices 7 (8), registers 4 (5).
- Current public relation arrays include authority_post 380, exam_post 145, exam_authority 59, register_member 70, vacancy 7, notices 7, notice_vacancy 7, vacancy_post 0, authority_contact 268 and research_added_evidence 14. Their observed output fields are explicitly limited in the checked-in artifact. The `departments` and `post_department` arrays remain empty while metadata records DB counts 50 and 238 and declares both withheld.
- `relations.json` also has empty `exam_cycles` and `exam_cycle_authority` arrays, while `app/jobs/_gen/build.mjs` consumes these keys for the additive cycle-scoped authority presentation. Their population/source contract therefore needs explicit resolution; do not silently infer that empty arrays are complete source data.
- The pinned schema-only migration defines **19 `jobs.*` tables**, whereas the current source-bundle schema descriptor covers 14 NUMBERS tables. The five additional tables are `jobs.job_sources`, `jobs.jobs_audit`, `jobs.jobs_live_version`, `jobs.vacancy_post` and `jobs.vacancy_supersedes`. This does not mean all five must be captured; each must be classified against actual output/consumer requirements before the full source allow-list is fixed.

Consequently, the 14-table NUMBERS projection is not a sufficient basis for claiming complete public-artifact regeneration. Next design must inventory all 19 Jobs tables, map each public artifact/relation field to an exact source column or deterministic derivation, classify tables as required / conditionally required / not required with evidence, and preserve withheld/private-only fields. This is reconnaissance, not a completed projection contract or an approval to capture.
