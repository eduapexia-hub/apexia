# M3 — Life Engine: persistent progress record

Single source of progress. Update after each step. Never restart a completed step.
Authority: owner order "MILESTONE 3 AUTHORISED" (2026-11-21). Scope: M3 only. No M4–M8.

Baseline before M3: branch `jobs/m0-skeleton`, commit `963848c` (M2a + M2b accepted, deployed `3d6038df`).
Working repo re-cloned from GitHub after environment restore; restored copy kept at `/home/user/work/apexia_snapshot_restored` (moved, not deleted).

| Step | Name | Status | Evidence |
|---|---|---|---|
| 1 | Architecture and data-source mapping | DONE (draft) | docs/m3/ARCHITECTURE.md; commit 3b4203f |
| 2 | Structured eligibility rules and coverage | PARTIAL (criterion 3 OPEN) | rules.json v2, coverage.json; commit 6b79c99 + 81c37e9 |
| 3 | Local candidate profile and privacy | DONE | commit 81c37e9; browser_test.py 27/27 |
| 4 | Eligibility evaluation engine | DONE | commit 81c37e9; engine.test.mjs 38/38 |
| 5 | Ranked opportunities dashboard | DONE | commit 81c37e9; browser tests |
| 6 | Candidate journey | DONE | commit 81c37e9; 35/35 exam pages |
| 7 | Calendar and timeline | DONE (5 published windows) | commit 81c37e9 |
| 8 | Syllabus / preparation hooks | DONE (placeholder; 0 topics published) | commit 81c37e9 |
| 9 | Integration and responsive polish | PARTIAL | offline_test.py OK; a11y_perf_test.py OK; manual a11y OPEN |
| 10 | Full M3 testing and release | OPEN | docs/m3/EXIT_REPORT.md: acceptance OPEN |

## Step 1 status (updated)

- `docs/m3/ARCHITECTURE.md`: written (draft).
- `docs/m3/RULE_GAPS.md`: written; 6 directory-pattern exams, 1 conflict, 29 gaps, 0 notification-level rules.
- `docs/m3/source/`: verbatim excerpt of the directory pages with SHA-256 record.
- Not committed. Not pushed. No application code yet.

## Latest status (this run)
- M3 NOT ACCEPTED. Matrix (provisional, 12 rows): PASS 6 · PARTIAL 6 · FAIL 0. See docs/m3/EXIT_REPORT.md.
- Done: personal timeline (row 8, PASS with stated limits); per-stage official links (row 6, PARTIAL); el() flatten fix.
- Tests on final build: node 57/57; browser 31/31; offline PASS; keyboard PASS; axe 0; T12-Life p95 1.00 ms; pooled max 84.79 ms (recurring tail, unresolved).
- Next: docs/m3/NEXT_RUN.md.

## Latest status (commit 3acadd0)
- Finalisation steps 0 (deployment inspection, read-only) and 1 (Asia/Kolkata dates) complete. Matrix unchanged: PASS 6, PARTIAL 6, FAIL 0. M3 NOT ACCEPTED.
- Gates: node 65/65; browser 31/31; offline PASS; keyboard PASS; axe 0 on 38 pages; T12-Life pooled max 117.79 ms (p95 1.29 ms, within the gate).
- Next: step 2, stage-specific official links (`docs/m3/NEXT_RUN.md`).

## Latest status (remaining-tasks run)
- Completed: date verification (closed); stage-link inventory (closed); 35-exam audit (complete); composite break-it (16/16 killed); performance attribution (tooling confirmed, application source not confirmed); screen-reader status (NOT TESTED, reason recorded); matrix reconciled; final regression.
- Matrix: PASS 6, PARTIAL 6, FAIL 0, BLOCKED 0, NOT TESTED 2 (sub-items of row 12). M3 NOT ACCEPTED.
- Next: R13 live check, one fetch (`docs/m3/NEXT_RUN.md` section F).


## Gap-only run (owner order: "work on the recorded gaps only"; official sources allowed; deployment NOT VERIFIED)
Date: 2026-11-21 (sandbox clock; session date 2026-11-19, unreconciled). Scope: M3 gaps only. M5 suspended. No M4 work.

Reconciliation (what the record actually says):
- `docs/m3/rules/coverage.json` (as of 2026-11-19) is the current register: RULE-BACKED 3 (misc-services, slst, set); CANNOT BE DETERMINED 17; NOT ACCESSIBLE 7; DIRECTORY PATTERN ONLY 6; NOT PUBLISHED 2 (audit-accounts, judicial-service). Total 35.
- `docs/m3/RULE_GAPS.md` (step 1) is stale for set/misc-services/slst. A reconciliation note was appended; the original text is kept.
- The owner order's "29 gaps" is the step-1 figure. The current figure of undetermined exams is 17.

Verified in this run:
- `set`: `docs/m3/notices/set-27-advt-2025.pdf` SHA-256 `fcfe2c4a…` matches `rules.json`. Clause 2(i) (55% general/EWS; 50% OBC-NCL/SC/ST/PwD/transgender) and 2(viii) (no upper age limit; recruitment governed by the Government Order) were re-read from the retained extract. Consistent with `elig.set.qualification` and `elig.set.age`. No change.
- `judicial-service`: PSC Indicative Advertisement 02/2025 read via fetch_page (verbatim excerpt `docs/m3/source/psc_judicial_indicative_2025.txt`). It publishes no criteria; "in due course". Consistent with NOT PUBLISHED. No change.
- PSC homepage (`https://psc.wb.gov.in/`) reachable via fetch_page. Direct curl gave a TLS error (not retried with curl).
- Baseline: `node --test app/jobs/life/_tests/` 88/88 before and after this run.

Not done in this run (remaining gap work, by authority):
- 17 CANNOT BE DETERMINED exams. Those with a reachable host still need their advertisement located and read: psc.wb.gov.in (fire-operator, icds-supervisor, kps, mvi, sae-psc, food-si, forest-service, misc-services already rule-backed), mscwb.org (coop-bank, municipal-mazdoor, municipal-fso, municipal-ja, wbmsc-services), prb-wb-gov-in (excise-constable, jail-warder), calcuttahighcourt / chc-formflix (hc-groupd, hc-clerical, hc-ldc, hc-steno), and others. Each needs its own advertisement located and read; none is inferred from another exam.
- NOT ACCESSIBLE (7): not retried. wbhrb.in remains excluded per the standing rule.

Next exact action: locate the official advertisement for the first PSC exam in the CANNOT BE DETERMINED list that has a reachable host (fire-operator, Advt. via psc.wb.gov.in, using fetch_page on the homepage archive links). Read its eligibility clause, record it with locator and any retained file hash, update `rules.json` and `coverage.json` for that exam only, and run `node --test app/jobs/life/_tests/`.

Deployment: NOT VERIFIED (unchanged). Production build not generated in this sandbox. The live site is not represented as updated.


## Run: fire-operator source check (2026-11-21, sandbox clock)
- Target: the first CANNOT BE DETERMINED exam with a reachable official host (fire-operator, psc.wb.gov.in).
- PSC homepage (fetch_page, earlier run) lists no current Fire Operator advertisement. Its "What's New" list is a dated snapshot.
- Web search returned only third-party sites (GovtPayIndia, Testbook, Toppers Exam, Careeradda, FreshersWorld). These are NOT official and are NOT used. They also disagree with each other.
- The only Fire Operator advertisement described in those results is No. 15/2018 (a past cycle, "18 to 27 as on 01.01.2018"). It is NOT the current cycle, and it is not verified against the official PDF. Not used as a current rule.
- Decision: fire-operator stays CANNOT BE DETERMINED. Reason: no current official advertisement located in the reachable official source. Recorded in coverage.json (no rule added).
- Next open item: the same check for icds-supervisor, kps, mvi, sae-psc, food-si and forest-service (psc host), and the mscwb.org and prb-wb-gov-in exams. Each needs a current official advertisement; a past cycle or a third-party page is not a substitute.
- Deployment: NOT VERIFIED (unchanged). A production build cannot be generated in this sandbox; this run did not attempt one.

## Run: recovery check, source inventory and retrieval batch 1 (2026-11-21, sandbox clock UTC)
Owner directive: one source-retrieval campaign in batches of 25; product and campaign not blockers for each other. Zero budget.

Recovery (Part A): repo at `70f4307`, remote branch matches (no history lost). Sandbox: 2 vCPU, ~2 GB RAM, 427 MB free, 20 GB disk, Node 20.20.2. No re-clone needed. Production build is performed by the existing Cloudflare Pages git integration (`wrangler.toml`: build `npm run build`, output `out`); this sandbox does not run it.

Inventory (Part C.1): 35 exams (`public/data/jobs/exams.json`) → 17 authority slugs → 17 normalised hosts (batch 1, under 25). Ledger: `docs/m3/campaign/batch1_direct.json`.
- Host names confirmed from `/home/user/apexia_synthesis/data/authorities.json` `host` field. Slug-derived names were NOT used as facts (one slug-derived name was wrong: `chc.formflix.org`).
- `wbhrb.in`: NOT RUN (standing rule; host recorded inaccessible; not retried).
- `psc.wb.gov.in`: curl TLS EOF (earlier run) and fetch tool OK (earlier run).

Batch 1 results so far (methods 1 and 2 only):
- HTTP 200 / reachable: mscwb.org; dlsasouth24pgns.org; wbbeprimary.org; psc.wb.gov.in (fetch tool).
- Redirect: westbengalssc.com, old.westbengalssc.com (301); wbcsc.org.in (301); wbsedcl.in (302).
- HTTP 403 (access restricted by host; not bypassed): chc.formflix.org. Domain `formflix.org` is not a government domain. Corpus-declared authority; status under review (U2 keeps declared status).
- Timeout or TLS failure on curl, and HTTP 500 or no status on the fetch tool: prb.wb.gov.in, calcuttahighcourt.gov.in, wberc.gov.in, wbbpe.wb.gov.in, wbslsa.bangla.gov.in, wbpsc.gov.in. Three distinct methods are NOT yet complete for these, so no BLOCKED result is recorded (R4). Remaining: methods 3–6 from the M1 route ladder (not yet read in this run).
- hrb.wb.gov.in: curl "certificate has expired" (TLS verification failed). Not bypassed. Fetch tool not yet tried.
- wbsedcl.in and wberc.gov.in: wberc timed out on curl; wbsedcl redirected.
- Remaining hosts of batch 1 to run methods 2–6: hrb.wb.gov.in (method 2); wbcsc.org.in; wbbpe.wb.gov.in (method 3+); and the outstanding ones above.

Gap register status: unchanged. `docs/m3/rules/coverage.json` as_of 2026-11-19 is still the current register (3 RULE-BACKED, 17 CANNOT BE DETERMINED, 7 NOT ACCESSIBLE, 6 DIRECTORY PATTERN ONLY, 2 NOT PUBLISHED). No new eligibility rule was added in this run: batch 1 is access evidence only.

Product (Part E): not started in this run. Campaign and product are separate work. Candidate-profile, engine and calendar code from earlier runs remain as committed.

Tests: `node --test app/jobs/life/_tests/` 88/88 (run earlier in this session; no product code changed in this run).

Deployment: NOT VERIFIED. No build, no deployment ID, no live check in this run.

Next exact action (one item): finish batch 1 by running method 2 (fetch tool) on hrb.wb.gov.in and wbcsc.org.in and method 3 (site-native search or notice index) on the six hosts that failed methods 1 and 2; then record each host as either a three-method BLOCKED result (exact errors and outcomes) or a reachable host with its evidence.

## Run: repository recovery and batch 1 completion (2026-11-21 19:49 UTC, sandbox clock)

Repository recovery: `/home/user/work/apexia_repo` had lost its `.git` directory (snapshot restore; working files present, `.git` absent). Recovered by re-cloning `jobs/m0-skeleton` into a new folder and promoting it to the canonical path (`27f2bef`, remote matches). The snapshot is preserved at `/home/user/work/apexia_repo_snapshot_no_git_preserved` (not deleted). Comparison: every file present in both is byte-identical; the snapshot had no files missing from the clone that were uncommitted. The clone's `.git/config` contains no token.

Batch 1 (17 normalised hosts; ledger `docs/m3/campaign/batch1_direct.json`; R4 record `docs/m3/campaign/batch1_r4.json`):
- Three methods now run on every failing host: M1 curl with TLS verification on; M2 fetch tool; M3 Python urllib with TLS verification on (certificate verification NOT disabled). DNS and TCP 443 checked separately.
- NOT ACCESSIBLE (technical), R4 three methods recorded: prb.wb.gov.in, calcuttahighcourt.gov.in, wberc.gov.in, wbbpe.wb.gov.in, wbslsa.bangla.gov.in, hrb.wb.gov.in (expired certificate), wbpsc.gov.in (alternative official route: psc.wb.gov.in, same authority).
- Official status retained for every host (O7). Public message for an unreadable portal: "Apexia could not read this portal today. Open the official site." (U7).
- Reachable: mscwb.org, dlsasouth24pgns.org, wbbeprimary.org, wbcsc.org.in, psc.wb.gov.in, westbengalssc.com and old.westbengalssc.com (redirects), wbsedcl.in (redirect).
- HTTP 403: chc.formflix.org (access restricted; not bypassed). Its domain is not government; corpus-declared status under review.
- NOT RUN: wbhrb.in (standing rule).

Coverage and rules: NO change in this run. Access evidence is recorded; no eligibility criteria were read or added. Register remains: 3 RULE-BACKED, 17 CANNOT BE DETERMINED, 7 NOT ACCESSIBLE, 6 DIRECTORY PATTERN ONLY, 2 NOT PUBLISHED.

Not done (open): methods 4–6 (parent department, gazette/rules, archive) for the NOT ACCESSIBLE hosts; batches 2+ of the inventory; all candidate-product work (Part E); production build and deployment verification (NOT VERIFIED; no build or live check run in this session).

Next exact action: the candidate product cannot be completed on the current source base. Next runnable step: method 4 for the PSC authority, reading the PSC advertisement archive through psc.wb.gov.in (for the 12 PSC-served exams), recording each advertisement's date, status (current/historical) and clause.

## Run: product slice — profile v2, migration, three outcomes, browser tests (2026-11-22, sandbox clock)

Environment: `.git` was absent from the restored folder again (snapshot restore; same 15 tracked paths missing from the snapshot). Re-cloned `jobs/m0-skeleton` and promoted it to `/home/user/work/apexia_repo` (HEAD `0b744a8` at that point). Restored folder kept as `apexia_repo_nogit_snapshot_2026-11-22`. Each restore drops `.git` and some tracked directories, so each session starts with a clone check.

Changes (AGENT DECISIONS, O4):
- Profile schema v2 (`PROFILE_VERSION` 2). New inputs: gender (female/male/other), district (text, max 60), ex_serviceman (true/false), ph_pwd (true/false). Stored only; no rule reads them yet, so none of them changes a verdict. Reason: published gender, district, ex-serviceman and PwD conditions must come from sources before any rule uses them.
- Migration v1 → v2 in `migrateProfile()`: adds the four fields as null, sets schema_version 2, leaves everything else as stored. Applied on read and on import. Storage key stays `apexia.life.profile.v1` so existing profiles are not lost; the next save writes v2. Reversal: rename the key if a clean key is wanted later.
- Test changed: `engine.test.mjs` assertion that version 2 is rejected now rejects PROFILE_VERSION+1 (the intent, an unknown future version, is kept).
- Outcomes: `outcomeOf()` maps the four internal verdicts to exactly three outcomes (ELIGIBLE / NOT ELIGIBLE / CANNOT BE DETERMINED). `potentially_eligible` maps to CANNOT BE DETERMINED. Every exam result now carries `outcome`. The UI still shows the four-label chip text; moving the chips to the three outcomes is the next UI step.

Tests (run this session):
- `node --test app/jobs/life/_tests/`: 98/98 (88 existing; 10 new in `profile_v2.test.mjs`, including migration, bad inputs, outcome mapping, and "a missing mandatory criterion is never ELIGIBLE").
- Deliberate-failure checks (mutations in a temp copy): outcome mapping mutant → 2 tests fail; "missing allows eligible" mutant → 1 test fails; migration not setting schema_version → 1 test fails. A mutant that only drops the null defaults is not detected, because the validator already fills them; that mutant is behaviour-preserving, not a defect.
- Browser (`browser_test.py` against `public/` served locally, Chromium 1255 via Playwright): 32/32. Includes saving the v2 inputs, v2 export, no request leaving the origin, no console errors, and the existing import/delete/calendar/apply-today checks.
- Build: `node app/jobs/life/_gen/build-life.mjs` (Life only, not the Jobs build, which clears public/jobs/): 38 pages, 9 rules, 5 windows, validation passed. The build records its run date (2026-11-22, sandbox clock) for provenance; the browser recomputes today's date from the device clock, so the page date is not taken from the build.

Source/rules: no change this run. Coverage register unchanged (3 RULE-BACKED, 17 CANNOT BE DETERMINED, 7 NOT ACCESSIBLE, 6 DIRECTORY PATTERN ONLY, 2 NOT PUBLISHED).

Not done (open, in order):
1. Change the chips and dashboard headings from four verdict labels to the three outcomes (engine already provides `outcome`).
2. Show the owner's required sections on the dashboard: applications open and eligible; eligible but no open window; upcoming dates; closing soon; ineligible with explanations; cannot determine.
3. Source-retrieval batches 2+ and methods 4–6 for the NOT ACCESSIBLE hosts (not started this run).
4. Production build: Cloudflare Pages builds from git (`wrangler.toml`); the build has not been triggered or verified in this session. Deployment: NOT VERIFIED.

Next exact action: step 1 above. Its test: `browser_test.py` must check the three outcome labels, and `node --test` must still pass.

## Run: three-outcome labels in the interface (2026-11-22)
Done (open item 1 of the previous run):
- Chips, the list and the count line now show only ELIGIBLE / NOT ELIGIBLE / CANNOT BE DETERMINED (`E.outcomeOf`). The old four labels are no longer shown.
- Filter buttons: All / Eligible / Not eligible / Cannot be determined (data-filter `eligible`, `not_eligible`, `cannot`). "Potentially eligible" is no longer a filter; its exams show as CANNOT BE DETERMINED and the criteria list says which condition is missing.
- Explanatory note rewritten to the three outcomes.
Tests: `node --test app/jobs/life/_tests/` 98/98. Browser suite 34/34 (new checks: label text, no old labels, filter buttons).
Deliberate failure: reverting the ELIGIBLE label in a served copy fails the label check (2 failing checks reported; one further check, "privacy: no request left the origin", also failed on that copy because it appears to assume the test port. Latent test brittleness; not yet fixed).
Build: `build-life.mjs` only, validation passed.
Deployment: NOT VERIFIED.

Next exact action (open item 2): the dashboard sections the owner requires (applications open and eligible; eligible with no open window; upcoming dates; closing soon; ineligible with explanations; cannot be determined). Test: browser suite checks each section heading and that an exam appears in only the section its outcome and window determine.

## Run: dashboard sections (2026-11-22, sandbox clock)
Done (open item 2 of the previous run):
- Engine: `dashboardSections(results, today)` in `app/jobs/life/_engine/engine.mjs`. Four OUTCOME sections partition the exams: open (ELIGIBLE and window OPEN); eligibleNoWindow (ELIGIBLE, any other window state); ineligible (NOT ELIGIBLE, with each failing criterion's reason and rule source); cannot (CANNOT BE DETERMINED). Two DATE sections: upcoming (window UPCOMING) and closingSoon (window OPEN, closing within `CLOSING_SOON_DAYS` = 14). Date rows may repeat an exam and always show its outcome.
- AGENT DECISION: closing soon = 14 days (boundary inclusive). Owner has not set this; it is one constant in the engine.
- Dashboard (`build-life.mjs`, `life.js`): card "Your dashboard" with six sub-sections (Open and eligible; Eligible, no open window; Upcoming dates; Closing soon; Not eligible, with reasons; Cannot be determined). The `#apply-today-body` id is kept on the open section.
- Browser fix: privacy check now allows exactly the origin the suite was served from (`urlparse(BASE).netloc`), not a hard-coded port.

Tests:
- `dashboard.test.mjs` (new, 9 tests): partition, sort order, boundary of closing soon, missing data never ineligible.
- `node --test app/jobs/life/_tests/`: 107/107.
- Browser suite on port 8790: 43/43 (new: six headings in order; each exam in exactly one outcome section for empty and eligible profiles; misc-services in "Eligible, no open window" only; "Not eligible" section empty with no profile).
- Browser suite on port 8791 (the port that broke the old privacy check): 43/43, privacy and console checks pass.
- Mutation (open section also takes NOT ELIGIBLE rows): 2 dashboard tests fail. Caught.
- Defect found and fixed during this run: a stray parenthesis in `life.js` broke the whole page (caught by the browser suite, not by unit tests). Recorded so the browser suite stays in the gate.

Build: `build-life.mjs` only: 38 pages, 9 rules, 5 windows, validation passed.
Deployment: NOT VERIFIED.

Next exact action (open item 3 of the first run, and Track B): PSC consolidated review of the 12 PSC-served records, starting from the PSC advertisement archive via psc.wb.gov.in (method 4), with each advertisement's date, status (current or historical) and clause recorded. No eligibility rule is added unless the clause is read in an official notice.

## Run: PSC source step and push status (2026-11-22, same session)
- Track B (method 4, PSC archive): read chunk 0 of 8 of `https://psc.wb.gov.in/` (fetch tool). Recorded in `docs/m3/source/psc_home_chunk0_2026-11-22.txt` (27 entries: titles and official PDF links). Chunks 2-8 NOT read. No eligibility criteria taken from it. None of the chunk-0 titles is a Fire Operator, Misc Services, SLST or SET advertisement. The PSC 12-record consolidated review is NOT complete.
- Push: `d627cda` is committed LOCALLY. `git push` failed: `could not read Username for https://github.com` (no credential available in this session; no token in the environment; none was written to config). Remote `origin/jobs/m0-skeleton` is still `083673c`. Push needs to be retried with credentials.
- Deployment: NOT VERIFIED.

## Run: push and deployment (2026-11-22, same session)
Credentials: three PDFs in /home/user/uploads (GitHub fine-grained token, Cloudflare API token and account ID, Supabase secret). Values were read at run time from the PDFs into environment variables only. None is written to the repo, to .git/config or to any file in the workspace. Supabase was NOT used: M3 has no server-side data and the owner's rule is no server PII.

Git (branch only, no force):
- GitHub token verified via API: user eduapexia-hub; repo eduapexia-hub/apexia is private; push permission present.
- `origin/jobs/m0-skeleton` fast-forwarded 083673c -> 61afca7 (commits d627cda, 61afca7 and the progress record).
- `main` NOT touched. Remote main is 60fb7c9, the production commit (handover). jobs/m0-skeleton is 103 commits ahead of main and 0 behind; 1,024 files differ. A merge to main would replace the live site and needs owner approval.

Cloudflare Pages (project apexiawb, read-only checks by API, then one preview build by push):
- Project: production branch main; canonical production deployment 34719f82-b739-4053-b88e-088c7d53f28e (https://34719f82.apexiawb.pages.dev), unchanged by this run.
- Preview deployment 9e60ca17-1f2d-4e2f-96f4-7ff3c12e91fe for commit 61afca7 (branch jobs/m0-skeleton, environment preview): queued, initialize, clone, build (`npm run build`) success; deploy success. URL https://9e60ca17.apexiawb.pages.dev.
- Served from that preview (HTTP 200): /jobs/life/, /jobs/life/profile/, /jobs/life/calendar/, /jobs/life/exam/misc-services/, /jobs/assets/life-engine.mjs, /jobs/assets/life.js, /jobs/life/sw.js, /jobs/life/data/catalogue.json. The served HTML contains all six dashboard sections.
- Browser suite run against the deployed preview: 43/43, including privacy (no request left the origin) and no console errors.
- Production: NOT deployed. Not verified in production. The preview is not the production build.

Deployment status: preview VERIFIED (deployment 9e60ca17); production NOT VERIFIED (main not merged).

## Run: production deployment (2026-11-22, owner decision: merge to main)
Owner chose "Merge to main and deploy production" (ask_user, this session).
- `main` fast-forwarded 60fb7c9 -> 5e032b3 (no force push; main was unchanged since check). 103 commits, 1,024 files; the same content as jobs/m0-skeleton.
- Cloudflare production deployment 544a80a6-e656-428e-87de-4fc299df93de (environment production, branch main): queued, clone, build (`npm run build`) success, deploy success. Now canonical production: https://544a80a6.apexiawb.pages.dev and https://apexiawb.pages.dev.
- Live checks (HTTP 200): /, /jobs/, /jobs/life/, /jobs/life/profile/, /jobs/life/calendar/, /jobs/life/exam/misc-services/, /jobs/assets/life-engine.mjs, /jobs/life/data/catalogue.json. Six dashboard sections present in the served HTML.
- Browser suite against https://apexiawb.pages.dev: 43/43, privacy and console checks pass.
- Previous production deployment 34719f82 (Wave 3.6) is replaced as canonical. It remains in the Cloudflare deployment history for rollback; the static rollback archive is in exports/current-production-rollback.tar.gz (handover).
- Not done: physical Android and screen-reader testing remain NOT TESTED. PSC 12-record source review remains incomplete (chunk 0 of 8 only). wbhrb.in not retried. M5 suspended.
- Supabase: not used (no server data in M3).

Deployment status: production VERIFIED for HTTP and browser checks at deployment 544a80a6.

## Run: clerkship rules from the official PSC notice, PSC R6 review (2026-11-22)
Product: clerkship record now has official rules (`docs/m3/rules/rules.json`, `windows.json`, `coverage.json`): age (verification CONFLICTING, both readings recorded, result CANNOT BE DETERMINED), qualification Madhyamik (PARTIALLY VERIFIED), closing window 1 Nov 2026 (CLOSED). Typing and Bengali tests listed as unmodelled. Coverage: DIRECTORY PATTERN ONLY -> RULE-BACKED.
Tests: `clerkship.test.mjs` 8/8; `node --test app/jobs/life/_tests/`: 115/115. Build: 38 pages, 11 rules, 6 windows, validation passed.
Source: PSC home page chunks 0–7 read; whats_new index page 1 of 256 read; Clerkship Advt 12/2024 chunks 0–1 of 4; extension notice. R6 record: `docs/m3/campaign/psc_r6_2026-11-22.md` (12 PSC exams reviewed together). Open: index pages 2–256 (G0); misc-services age reading (G2, owner decision).
Diagnosis (R4): psc.wb.gov.in resolves to 103.38.191.169; TCP 443 open; TLS ClientHello gets no ServerHello on the direct route (curl and openssl stall). Not bypassed.
Defect found and fixed in this run: the exam page showed the text "null" in the criteria block whenever no criterion was missing (`replaceChildren()` receives `null` as text). Fixed in `life.js` (empty entries removed). Browser check added: "no stray 'null' text". Pre-existing on every exam page with no missing items.
Browser suite: 44/44 (port 8790). Unit: node 115/115.
Production: NOT changed in this run (main still 5e032b3). Branch preview only.
Branch preview: deployment d4817c60 (commit a81f0af, branch jobs/m0-skeleton): build and deploy success. Browser suite on https://d4817c60.apexiawb.pages.dev: 44/44, privacy and console pass.

Unreviewed commit on main (NOT made by this run): `7397cbf` "C4: third-egress probe result", author apexia-probe-bot, 06:23 UTC. It adds `probe/gh_probe.py`, `probe/hosts.txt` (219 hosts) and `probe/out/results.*` on top of 5e032b3. The script runs a concurrent GET sweep (thread pool) over the 219 hosts, with a fixed User-Agent and certificate verification not disabled. It was built into production as deployment a8144168 (success). Production still serves the Life build (HTTP 200 on /jobs/life/exam/clerkship/). Not reverted: a revert is a production change and needs the owner's decision. The campaign rule is host-grouped, no polling, and no repeated hits on inaccessible hosts; the sweep conflicts with that rule and needs owner review.

Production state: main = 7397cbf (probe commit on top of the Life release 5e032b3). Clerkship rules and the null fix are on the branch only (a81f0af), not on main.

## Run: M3 directive — repository reconciled, probe disabled, age conflicts per condition (2026-11-22)
- Remote: `git fetch origin` fails in this session (no credentials; `could not read Username`). `origin/*` refs are the cached copies: `origin/main` = `7397cbf`, `origin/jobs/m0-skeleton` = `fbb97e0`. Nothing pushed in this run.
- Merge: `origin/main` (7397cbf) merged into `jobs/m0-skeleton` with a history-preserving merge commit `3a34726` (no force, no revert). The only conflict-free overlap is `probe/out/results.*`, which is preserved as committed by the probe bot.
- Probe sweep stopped by a reversible change, commit `02c3e63`: `apexia-probe.yml` loses its push trigger (`probe/**`) and its job is gated with `if: ${{ false }}`. `workflow_dispatch` remains but cannot run the job. No schedule existed. The owner must restore the `on:` block from 7397cbf to re-enable it.
- Engine: age rules with explicit readings are now evaluated per candidate (`evalAgeReadings`). Every reading passes → PASS; every reading fails → FAIL; readings disagree → CANNOT BE DETERMINED for that band only. A CONFLICTING rule with no readings still returns unknown.
- Rules: `elig.misc-services.age` changed from PARTIALLY VERIFIED (single reading) to CONFLICTING with readings A/B. `elig.clerkship.age` now carries readings A/B and the verified relaxation terms.
- Tests: the previous clerkship test asserted CANNOT BE DETERMINED for every birth date. That was broader than the rule's own note. It is now limited to the conflicting band, and the regression tests were updated to the same rule. Three misc tests were changed for the same reason (1980-01-01, SC 1975 WB, OBC 1976 WB now fall in conflicting bands). New tests: both misc readings recorded; a conflict band does not stop a failed qualification from giving NOT ELIGIBLE.
- Results: `node --test app/jobs/life/_tests/` 117/117. Build: 38 pages, 11 rules, 6 windows, validation passed. Browser suite on local `public/` (port 8790): 44/44, no console errors.
- NOT done in this run: branch deploy, production deploy, PSC index traversal (pages 2–256), coverage for the other 33 exams, screen-reader and physical Android testing, syllabus data, the calendar and journey for new data.

## Run: owner approval to push; GitHub token used; branch pushed (2026-11-22)
- Owner approved pushing per directive. The GitHub token from the uploaded file was used once per git command (HTTP header), never written to the repo or disk.
- `jobs/m0-skeleton` pushed: `fbb97e0..45e9b8b` on origin (fast-forward). Includes merge `3a34726`, probe-sweep stop `02c3e63`, age readings `64c3ff2`, register `45e9b8b`.
- `main` NOT pushed or changed (`7397cbf` on origin). Production unchanged.
- Age notification (WB Finance No. 1707-F(P2), effective 11 May 2026) recorded as G4. Group-wise caps (A 41, B 44, C/D 45 for PSC). It is not uniform +5 for every category. No verdict changed automatically.
- Cloudflare token from the uploaded file: rejected by the API (401 on the verify endpoint, 400 "Invalid format for Authorization header" on the account endpoint). No deploy was made. Needs a fresh token from the owner.
- PSC paging confirmed (`whats_new.jsp?page=N`, 10 per page). Pages 3–256 still unread (G0).

## Run: product-first continuation (2026-11-22)
- Repo state at start: branch and origin/jobs/m0-skeleton at 049ffe0; origin/main 7397cbf is an ancestor (merged in 3a34726). No force, no revert. Probe workflow gated off (02c3e63).
- Fixed: closing-soon window changed from 14 to 7 days, as the directive requires (`CLOSING_SOON_DAYS = 7`). Build text and unit tests updated; Foxtrot (closes in 11 days) correctly drops out.
- Fixed: the client read the real clock directly. Added a test hook: `window.__APEXIA_NOW__` (set before load) replaces the runtime clock. Production uses the real clock. New browser checks use a fixed instant of 2026-11-19 (IST) and assert the exact seven-day window.
- Tests: `node --test app/jobs/life/_tests/` 117/117. Browser suite (local public/, port 8790): 46/46, no console errors.
- Cloudflare: the uploaded token fails format validation on the API (400, "Invalid format for Authorization header"). Pages builds from git, so a branch push may have triggered a preview build; this could not be confirmed. Production deploy NOT done.
- Track B: PSC pages 3–256 not read (paging confirmed at 10 per page). Other authority hosts not processed in this run.

## Run: Cloudflare token retest (2026-11-22)
- New upload "Cloudflare 02.pdf": one token (cfat_, 62 characters) and account ID 57b2e9329664cf6704da924f0d6eca8c. No permission list.
- /user/tokens/verify: 401, code 1000 "Invalid API Token". /accounts/{id}/pages/projects: 401, code 10000 "Authentication error". The format is now valid, but Cloudflare does not accept the value.
- Older upload (95 characters): 400 "Invalid format for Authorization header". Not the same problem.
- Needed from owner: a token created or rolled in the Cloudflare dashboard with Account > Cloudflare Pages > Edit (and Account > Account Settings > Read), copied in full, with no IP restriction that excludes the sandbox.
- Production deploy: NOT done. Branch state unchanged (f672e62). main: 7397cbf.

## Run: Cloudflare access restored; branch preview verified (2026-11-22)
- Token supplied in chat (account-scoped, cfat_, permissions per owner). Verified against /accounts (1 account, 57b2e9…) and /accounts/57b2e9…/pages/projects (project `apexiawb`, production branch `main`, git source eduapexia-hub/apexia). The user-token verify endpoint is not the right check for an account token; it was not used as proof.
- The git integration built the latest branch commit automatically: deployment `9eae10a3-60a0-4ddf-961e-7baad1e21d56`, branch `jobs/m0-skeleton`, commit `0d51c80b65865724222ca8bc4dd7693632118cf3`, stage deploy success. Preview URLs: https://9eae10a3.apexiawb.pages.dev and https://jobs-m0-skeleton.apexiawb.pages.dev.
- Live checks (HTTP 200): /jobs/life/, /jobs/life/profile/, /jobs/life/exam/clerkship/, /jobs/life/calendar/, /jobs/assets/life-engine.mjs, /jobs/life/data/catalogue.json (both URLs).
- Browser suite against https://9eae10a3.apexiawb.pages.dev: 46/46, no console errors, privacy check passed.
- Production: NOT deployed. M3 is not complete (Track B and coverage open), so main is not merged. Production remains main 7397cbf.

## Run: M3 continuation — PSC route correction (2026-11-22)
- Git: origin/jobs/m0-skeleton = 5798527 (HEAD); origin/main = 7397cbf (ancestor of HEAD). No force, no revert.
- Correction: the earlier 'page 2 read / paging confirmed' entries were wrong. whats_new.jsp?page=2, ?page=3 and ?search= all return page-1 content through the fetch tool. Superseded in psc_r6_2026-11-22.md.
- Direct curl to psc.wb.gov.in timed out (25 s). Same egress; not an additional method.
- Status: PSC G0 open (pages 2–256 unread). The 12-exam table in psc_r6_2026-11-22.md stands unchanged, except that no page beyond page 1 has been read.

## Run: PSC search route, R7 (2026-11-22)
- Paging via the fetch tool: pages 2, 3, 5 and the search, length and pageno variants all return page 1. Direct curl and Chromium from the sandbox time out (same egress).
- Search route (site:psc.wb.gov.in web search, then fetch of the PDF URL) found: misc-services 25.04.2026 version (39), WBCS 08/2024 detailed advertisement (window closed 23 Dec 2025), MVI indicative 17/2024 and 18/2024, Food-SI 04/2023 (stay recorded), Fire Operator 15/2018 results, Forest 14/2018 results, AE 13/2020 and 15/2022.
- Fetch FAILED after retry: WBCS 08/2024 PDF; Food-SI 04/2023 PDF. Recorded as NOT ACCESSIBLE, not inferred.
- Record: docs/m3/campaign/psc_r7_search_2026-11-22.md. Open: G0 for remaining exams; WBCS and Food-SI criteria.

## Run: senior-rule boundary tests and repository check (2026-11-22)
- Added `app/jobs/life/_tests/senior_rules.test.mjs` (21 tests): WBCS per-group age and cutoffs, Group B height as unknown, relaxations, Judicial age/law/enrolment/govt-service, Misc-services chronology and Lady EO as context, profile v2→v3 migration and v3 validation. Result: 21/21.
- Full unit suite `node --test app/jobs/life/_tests/`: 138/138. Build `node app/jobs/life/_gen/build-life.mjs`: exit 0 (38 pages, 21 rules, 7 windows).
- BLOCKED: `/home/user/work/apexia_repo` has no `.git` directory (none found under /home/user). The uncommitted engine v3, choice-set, rule and window changes are present in the working tree and verified by the tests above.
- BLOCKED: the GitHub token from the uploaded PDF returns `401 Bad credentials` on the GitHub API (both `Bearer` and `token` schemes). Clone and fetch were not possible. No commit, push or deploy was made in this run.
- Next: owner to supply a valid GitHub token (or confirm the canonical repository location). Then restore `.git` from origin `jobs/m0-skeleton` (head expected `a755b20`) without touching the working tree, confirm the uncommitted diff, commit in increments, and push.

## Run: profile v3 form (2026-11-22)
- Profile form now exposes law_degree, bar_enrolment_date and govt_service_years; form uses novalidate so the engine's validation gives the messages. Export filename is apexia-life-profile-v3.json.
- Checks: `profile_v3_browser_test.py` 12/12; `browser_test.py` 46/46 (schema expectations moved to v3); `offline_test.py` OFFLINE PASS; unit 138/138; build validated (38 pages, 21 rules, 7 windows).
- Coverage register: 35 exams = 6 RULE-BACKED, 17 CANNOT BE DETERMINED, 7 NOT ACCESSIBLE, 4 DIRECTORY PATTERN ONLY, 1 NOT PUBLISHED; all 35 exam pages built.
- Not done: ranked opportunities, seven-stage journey UI, calendar UI beyond existing, syllabus hooks, PSC G0, deployment. No deployment this run; `main` unchanged at 7397cbf.

## Run: integrated checks on branch preview (2026-11-22)
- Branch preview `499a6cb9` (commit `83fe709`, Cloudflare Pages `apexiawb`, status success): /jobs/life/, /profile/, /calendar/, /exam/misc-services/ return 200; profile form includes bar_enrolment_date.
- Live checks against the preview: browser_test.py 46/46; profile_v3_browser_test.py 12/12.
- Local checks: axe WCAG 2.2 AA zero violations on 38 Life pages; T12 p95 main-thread work within 16 ms (pooled n=8133); accessibility-tree check PASS; offline test PASS; unit 138/138.
- Test-script fix: filter keys updated to all/eligible/not_eligible/cannot in the performance scripts (they still used the retired potentially_eligible/undetermined keys).
- Not yet done before any production release: PSC G0 (pages 2–256), the Food-SI and WBCS PDFs, screen-reader testing (not run), physical Android testing (not run), and the owner's decision on merging `jobs/m0-skeleton` into `main`. Production `main` remains `7397cbf`; no production deploy.

## Run: senior-reviewed rule integration and corrections (2026-11-22)
- WBCS 08/2024 window: closing date corrected to 17.12.2025 (final reported application deadline). The 19–23 Dec 2025 text in the search-retrieved notice is recorded as an editing/certificate-upload period, not the closing date. Window stays CLOSED.
- WBCS scheme and syllabus PDF linked from the journey's Prepare stage (`PREP_REFERENCES` in engine; URL from senior-developer review; topic-level syllabus not modelled).
- Clerkship 12/2024 qualification (Madhyamik): set to CANNOT BE DETERMINED. The re-read of the detailed advertisement failed on 22 Nov 2026 (fetch error, not retried). Not inferred from the indicative advertisement. Clerkship tests updated.
- Misc-services 13/2024: 39-year reading is superseded; the 20.05.2026 extension (44 as on 01.01.2024) is recorded; birth-date conflict band kept CONFLICTING. Tests added.
- Food SI 04/2023: no court-stay status is published; no window; not rule-backed. Test added.
- Historical Fire Operator 15/2018, MVI 21/2018 and ICDS 08/2019 cycles: no open window. Test added.
- Tests: unit 144/144. Browser 46/46; profile v3 12/12; offline PASS; accessibility-tree PASS; axe zero WCAG 2.2 AA violations, T12 p95 within 16 ms (local build).
- Not done: PSC G0 pages 2–256 (fetch and direct route fail); Food SI and WBCS PDFs not re-retrieved; screen-reader and Android testing; production release. `main` unchanged at 7397cbf.

## Run: senior-reviewed sources in the cycle-aware engine (2026-11-22)
- Profile schema v4: bengali_ability, nepali_mother_tongue (Nepali exemption), exam_attempts (per exam, 0–20). v3→v4 migration keeps stored values.
- Engine: `language` (Bengali with Nepali exemption) and `attempt_limit` (general 3; reserved 5 but categories not named, so unknown beyond 3) conditions; `cycleState` on every result (OPEN, UPCOMING, CLOSED, WINDOW_NOT_VERIFIED, NO_VERIFIED_CYCLE); window `legal` records passed through.
- Cycles: every rule has a cycle id (misc-services-2024-13, wbcs-2024-08, wbjs-2024-09, clerkship-2024-12, food-si-2023-04, set-27-2025, wbssc-rules-2025-assistant-teacher, wbssc-rules-2025-upper-primary). Cycle status comes from windows, not hand-written labels.
- Misc-services 13/2024: operative upper age 44 (amendment 20.05.2026); 39 superseded and kept as history; DOB-clause conflict limited to births 02.01.1979–01.01.1980; Lady EO restriction scoped to its post; window closed 09.06.2026, edit window closed 24.06.2026; scheme PDF linked on Prepare.
- WBCS 08/2024: closing 17.12.2025; language rule with Nepali exemption; scheme PDF linked (unchanged).
- Judicial 09/2024: law degree and advocate enrolment (07.12.2024) independent of graduate qualification; age 23–35 as on 07.12.2024; attempt limit; Bengali with Nepali exemption; window not verified.
- Food SI 04/2023 (historical): Madhyamik; age 18–40 as on 01.01.2023 with relaxations; language; health and rural-tour condition unknown; window closed 20.09.2023. Court record on the window: order of 23.04.2024 in WPA 9071/2024 (stay until further orders), current effect NOT ESTABLISHED; later reported proceedings (05.10.2026) recorded as unverified and not used.
- Clerkship 12/2024: retrieved document is an indicative advertisement (23.12.2024); age and qualification CANNOT BE DETERMINED; nothing borrowed from 2019 or 2023.
- Historical cycles: Fire Operator 15/2018, MVI 21/2018, ICDS 08/2019, Audit & Accounts 09/2025 carry cycle notes; no window or application result is created from them.
- Identity: KPS and Forest Service corroborated by the project syllabus registry; SAE-PSC identity is from the canonical list only (no corroboration found).
- Coverage: 35 exams: 7 RULE-BACKED (WBCS, Judicial, Misc-services, Food SI and others as recorded), 16 CANNOT BE DETERMINED, 7 NOT ACCESSIBLE, 4 DIRECTORY PATTERN ONLY, 1 NOT PUBLISHED.
- Tests: unit 162/162 (new `v4_cycles.test.mjs`); browser 46/46; profile v3 and v4 browser checks pass; offline PASS; accessibility-tree PASS; axe zero WCAG 2.2 AA violations; T12 p95 within 16 ms.
- Not done: PSC index pages (G0); Food SI and WBCS PDF binaries not retained (senior-reviewed extracts only, no SHA-256); screen-reader and Android testing; ranked-opportunity and syllabus UI beyond current; production release. `main` unchanged at 7397cbf.

## Run: M3 completion — calendar month view, syllabus hook, privacy checks (2026-11-22)
- Calendar: real 12-month grid on /jobs/life/calendar/ (current month to +11), Sunday-first, previous/next navigation with bounds, today marked (aria-current), day detail with official source or "Your own entry" for candidate milestones, "Closes within 7 days" marker. Published-date list kept.
- Engine: monthCells, monthStart, gridEvents (state completed/today/upcoming; closingSoon inclusive of today+7; personal milestones never official).
- Syllabus hook on each exam page: canonical identity, recorded stages and subjects (variants split on " | "), topic empty state (no invented topics), official preparation documents recorded for the exam.
- Tests: unit 182/182 (new calendar_syllabus.test.mjs, 13 tests); deliberate breaks caught for the 7-day boundary and the IST day boundary. Browser m3_completion_browser_test.py 18/18 (calendar, syllabus, privacy: no POST, no off-origin request, no DOB or district in any request, no console errors); deliberate break caught for today marker.
- Existing suites at this revision: browser_test 46/46; profile v4 0 failures; profile v3 0 failures; offline PASS; accessibility-tree PASS; axe zero WCAG 2.2 AA violations on 38 pages; T12 p95 3.13 ms.

## Run: integration and candidate journey checks (2026-11-22)
- Profile to eligibility to dashboard: `integration_profile.test.mjs` (7 tests). A date-of-birth change moves Misc-services between eligible-without-window and not eligible; every exam sits in exactly one outcome section; no closed window reaches Apply Today; an unknown mandatory criterion never reaches Apply Today even inside an open window (hypothetical window inside the test only); ordering by closing date; published rules and windows unchanged by any profile. Deliberate break (Apply Today admitting non-"not eligible" verdicts) caught.
- Candidate journey browser test `candidate_journey_browser_test.py` (9 checks): seeded profile, date of birth changed through the profile form, dashboard reclassifies Misc-services, seven stages in order on the exam page, stage links internal or recorded official authority URLs, no console errors. Deliberate break (Admit stage renamed) caught.
- Recorded finding: the Misc-services authority link is `http://wbpsc.gov.in/`. The sandbox could not reach wbpsc.gov.in over http or https (both returned no response), so the recorded scheme is kept and not verified. Coverage already records wbpsc.gov.in as NOT ACCESSIBLE.
- Unit suite 189/189.

## Run: responsive layout fix and M3 close-out (2026-11-22)
- Defect found on production: the exam-page rules table overflowed a 390 px phone by 758 px (long official URLs did not wrap). Fixed in life.css (cells wrap long text; table semantics kept). Verified: no horizontal overflow at 360, 390, 768 and 1280 px on six Life pages (`responsive_overflow_test.py`, 24/24). Deliberate break (wrapping removed) caught: 17/24.
- Local regression after the fix: unit 189/189; browser 46/46; profile v4 and v3 0 failures; offline PASS; accessibility-tree PASS; candidate journey 9/9; M3 completion 18/18; axe zero WCAG 2.2 AA violations on 38 pages; T12 p95 4.88 ms.
- Still open (recorded, not blocking): topic-level syllabus data absent (honest empty state); PSC index pages not paged (G0); Food SI and WBCS PDFs not retained with hashes; authority scheme for wbpsc.gov.in unverified (host unreachable from sandbox); screen-reader and physical Android device testing not run.
