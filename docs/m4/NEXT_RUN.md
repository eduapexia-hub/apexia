# M4 — CANONICAL CHECKPOINT

Scope and definition: `docs/m4/M4_BASELINE.md` (Blueprint M4 = "The Jobs section, built"). Carry-forward register: `docs/m4/M4_CARRY_FORWARD.md`. M3 is closed: `docs/m3/OWNER_ACCEPTANCE.md`.

Last updated: 2026-11-19 (Asia/Kolkata). Branch `jobs/m0-skeleton`.

## Checkpoint sections

**A. Completed**
- M3 owner-acceptance record, final matrix, criterion 9 resolution, exceptions, carry-forward (`docs/m3/OWNER_ACCEPTANCE.md`).
- M4 baseline A–O and work packages P1–P8 (`docs/m4/M4_BASELINE.md`).
- Carry-forward register CF-01…CF-13 (`docs/m4/M4_CARRY_FORWARD.md`).
- **P1 — Vacancy card and detail (D6):** 7 detail pages; card links; home Recent-notices date defect fixed.
  - Files: `app/jobs/_gen/build.mjs` (new vacancy section; vacCard link; Recent-notices date join), `app/jobs/_tests/m4/vacancy_detail.test.mjs`, `app/jobs/_tests/m4/axe_m4.py`, generated `public/jobs/vacancy/**`, `public/jobs/notices/index.html`, `public/jobs/index.html`, two authority pages, `public/jobs/build-report.json`.
  - Tests: node 7/7 (incl. 3 break-it); axe 12 page-width checks, 0 violations; Jobs `assert-numbers` PASS; `assert-perf` PASS; `build` PASS (661 pages).

**B. In progress**
- None.

**C. Awaiting verification**
- Deployment of this commit: not checked. Owner accepted the live MISMATCH for M3 (`apexia-life-6dcc27c07de2` observed, `apexia-life-d8c72b8b2086` expected). One deployment check is due at M4 closure (P8), not in P1.

**D. Blocked / not run (recorded, not blocking M4)**
- `app/jobs/_tests/m2b/{gallery-gate,ld15,m2t,t8_bengali,t12_work}.mjs`: need a Playwright install at `/home/user/work/perf-tools` and/or an `out/` directory from `next build`. Not present in this environment. Not a regression; not installed (owner: no unrelated installs). Re-run when the environment has them.
- Screen-reader pass: NOT TESTED (no assistive technology). CF-06.
- Physical Android: NOT TESTED. CF-07.
- Jobs generator deletes all of `public/jobs` on each run, including the Life pages and assets. After every Jobs build, restore the Life tree from git (`git checkout HEAD -- public/jobs/life public/jobs/assets/life.js public/jobs/assets/life.css public/jobs/assets/life-engine.mjs`) unless the Life build is also re-run. This is a known hazard; record it in any future package.

**E. Evidence and commits**
- Evidence: `docs/m4/evidence/node_m4_p1.txt`, `docs/m4/evidence/axe_m4_p1.txt`.
- Commits: `c89bb62` (M3 owner acceptance + M4 P1 vacancy detail + home date fix), pushed to `origin/jobs/m0-skeleton`.
- Life tree after P1: unchanged from HEAD (verified: 0 changes; SW `apexia-life-d8c72b8b2086`).

**F. Next single task — P2: vacancies CSV (D8)**
- Add `public/data/jobs/vacancies.csv` generated from `relations.json` (7 rows; fields from the vacancy record; the notice title and memo from the same join rule as the generator).
- List it on `/jobs/downloads/`.
- Test: row count 7; header; no invented field; the downloads page links it.
- Then P3 (RSS, D10), P4 (sitemap, D9), P6 (no-JavaScript reading audit, all generated pages).

**G. Exact action**
1. `git status` and confirm the tree matches section E.
2. Implement P2 in `app/jobs/_gen/build.mjs` and test in `app/jobs/_tests/m4/`.
3. Run `node app/jobs/_gen/build.mjs`, then restore the Life tree (see D), then `node --test app/jobs/_tests/m4/`.
4. Record evidence under `docs/m4/evidence/`, update this checkpoint, commit, push.

**Owner decisions still open (do not decide without the owner):** CF-10 (M2B M4 batch record), CF-11 (Jobs offline), CF-12 (posts A–Z), CF-13 (Pillar 2/3 placement and non-Jobs routes).
