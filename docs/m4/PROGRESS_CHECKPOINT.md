# M4 progress checkpoint (append-only)

## Checkpoint C-R1 — resumption, environment restored (sandbox time 2026-11-22)

Git state: BLOCKED. No `.git` directory exists in /home/user/work/apexia_repo or any copy under /home/user/work or /home/user. HEAD e653fb1, origin/jobs/m0-skeleton and origin/main cannot be verified locally. No commit, push, or reset was performed. The repo is NOT recreated (owner order).

Tree state: apexia_repo holds the uncommitted M4 work (search.js exact-word ranking, jobs.css 24px rule, m4 runners, visual_check.py, evidence). Comparison with the older `/home/user/work/apexia` copy: 569 files exist only there (incl. lib/, syllabus-engine-phase15/, docs/m5 absent here), 80 exist only in apexia_repo (M4 evidence, app/jobs/life, docs/m5 docs). Neither copy is complete. Build input `public/data/syllabus-intelligence-blueprint-v1.json` (Learning area) is missing in apexia_repo, so `scripts/assert-learning-topic-index.mjs` fails here.

Re-verified on current tree (local server 8790, Chromium headless shell 159 via Python Playwright after installing system libs with apt):
- JS-disabled reading: 661 tested, 661 pass, 0 fail (`/tmp/nojs_recheck.json`; original `docs/m4/evidence/nojs_all_661.json`).
- Golden search: 11/17 (failures: wbssc, 5 Bengali queries; Bengali absent from data).
- Route reconciliation: expected 632, generated 661, sitemap 661, unknown Jobs URLs fail as required (`/tmp/route_recheck.json`).
- assert-numbers PASS (reports commit f6844f1 agreement, not e653fb1; to be explained at commit time). assert-perf PASS. roles_regression 6/6. composites 31/31.

T12: BLOCKED (see docs/m4/evidence/t12/T12_BLOCKED_RECORD.md). No new measurements taken in this checkpoint.

Stage status:
1. T12 — BLOCKED (host cannot meet control floor).
2. JS-disabled 661 — PASS, re-verified.
3. Golden search — PARTIAL 11/17; Bengali and wbssc OPEN (data gap, no fabrication).
4. Route enumeration — reconciled; 36 section/category routes and notice-anchor policy still need a recorded decision.
5. Visual — pending re-run with restored browser.
6. Data integrity / M3 regression — partially re-verified (above); full build blocked by the missing Learning input.
7. Production build — BLOCKED (OOM on 2 GB host; missing Learning input in this tree).
8. Commit and preview — BLOCKED (no .git).
9. Release and closure — BLOCKED.

Genuine external blocker: the canonical repository with its `.git` directory (HEAD e653fb1 and origin remote) and the complete Learning inputs must be restored into /home/user/work/apexia_repo by the owner/operator. Nothing in this checkpoint can be finished validly without it.

## Checkpoint C-R2 — stage 4 decision and stage 5 verification
- Stage 4: AGENT DECISION D4 recorded in M4_ACCEPTANCE_REGISTER.md (no Jobs-specific not-found; shared 404 unchanged). Route status: unknown URLs 404 locally; production 404 body to be verified on preview.
- Stage 5: visual re-run PASS for overflow (12 checks, 0 overflow). Inline-link small-target exemption recorded (9 inline occurrences, 0 standalone).
- Still OPEN: 36 section/category routes decision, notice-anchor policy decision, sitemap/RSS/CSV reconciliation (not yet re-run in this session).
- Stage 4 closed by decisions D5 and D6 (register). Route enumeration reconciled: expected 632 is incomplete by the 36 included section/category routes, and the 7 fragment entries are replaced by canonical vacancy routes. Sitemap 661 = generated 661, 0 non-200, unknown URLs 404.

## Checkpoint C-R3 — stages 3, 5, 6 status after re-check (2026-11-22)
- Evidence copies: docs/m4/evidence/recheck_2026-11-22/ (nojs 661/661; golden 11/17; route reconciliation; small-target probe script).
- Stage 3 golden: PARTIAL 11/17. Remaining: `wbssc` (expects "School Service Commission"; the commission's record title "West Bengal Central School Service Commission" does not contain the query term and the corpus has no alias field. Deriving an alias would be invention. OPEN, data-side) and 5 Bengali queries (no Bengali in data; OPEN).
- Stage 5 visual: PASS on overflow (12 checks). Small-target inline exemption recorded in register. Accessibility axe run NOT repeated in this checkpoint (was run in an earlier session; evidence docs/m4/evidence/axe_m4_p1.txt).
- Stage 6 data/M3: assert-numbers PASS, assert-perf PASS, roles_regression 6/6, composites 31/31. Learning index check cannot run here (missing Learning input). M3 Life: regenerated output is byte-identical to live production /jobs/life/ and /jobs/life/exam/wbcs/ (sha1 553bbf99…, 924f845c…).
- Stage 7 production build: BLOCKED (OOM on the 2 GB host in two attempts; Learning input missing).
- Stage 8 commit and preview: BLOCKED (no .git; HEAD and remote cannot be verified; no commit made).
- Stage 9 release and closure: BLOCKED.
- Environment changes this session: apt-installed chromium system libraries (test host only); python playwright installed (test only); local server on 8790 restarted from public/.
- D4 TAP TARGETS (R6), exact per-element classification (docs/m4/evidence/final_2026-11-22/tap_target_44_audit.py):
  before fix: 555 undersized at 360 px in 386 pages: 159 standalone row links (li.jb-row > a, 43.8 px tall, inline box) = GAP; 396 running-text links (p, dd) = exempt under T9.
  fix (app/jobs/pages/jobs.css, rule li.jb-row > a): inline-flex, min-width 44, min-height 44. after first fix: 9 standalone remained (39-42 px wide labels: ANM, GNM, Clerk, Cook, psu, Posts CSV). second fix adds min-width 44.
  Not changed: running-text links (exempt under T9 text, which is the original criterion).
- BLOCKER CARRIED: T12 remains BLOCKED. M4 cannot close while T12 is not PASS.
- R7 (this pass): final status table appended to M4_ACCEPTANCE_REGISTER.md. M4 NOT CLOSED (T12 BLOCKED).
- R8: pushed 3454f09 (fast-forward). Preview 3976284d success; served content identical to local final build; 661/661 no-JS, 17/17 golden, routes 661/0/0 and 6/6 404, visual 0 overflow, Life 38/38 identical, feeds and CSV/JSON identical (see M4_ACCEPTANCE_REGISTER R8).
- Canonical location: the verified repository with Git history is /home/user/recovery/canonical-clone (HEAD 3454f09). The orphaned tree is preserved unchanged at /home/user/work/apexia_repo (snapshot /home/user/recovery/snapshot-apexia_repo-20261122-173207). Moving the clone into /home/user/work/apexia_repo was NOT done: standing orders forbid moving the working directory.

- R9 (2026-11-22): posts 348/348 public (AGENT DECISION over RL1; reversal = revert R9-1); alias inventory 10 records / 31 terms, "123" not reproducible; sitemap 732 = 688 Jobs + 44 site-wide (allowlist); T12 final candidate PASS (campaign 3, pooled p95 14.45 ms), earlier candidate unstable (15.44 / 16.77); 404 shared retained (AGENT DECISION). Full record: M4_ACCEPTANCE_REGISTER.md R9. Gate on the pushed commit and preview: pending.
- R9 CLOSED (2026-11-22): release commit 66fe80a; preview eef9f150 and production 1bfe6ca1 both `deploy success`, byte-identical to the built candidate; gates green on both. M4 formally closed under the R9 order. T12 carried as a single-campaign pass (margin 1.55 ms). M5: not started; readiness in register R9-10.
- R10 (build 9): npm run build exit 0; assert-numbers PASS; D1–D5 re-verified on current build; list-render profile run (startup layout is OPEN-P1, not fixed); production 754/754 Jobs/Life/data/sitemap byte-identical to build. M4 CLOSED on accepted criteria with OPEN-P1 carried forward. M5: readiness only, not started.
