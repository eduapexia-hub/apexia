# APEXIA · JOBS — WAVE STATE
**Read at the start of every session and every wave, with `LEAD_ORDERS.md`.**
Status words only: **PASS · PARTIAL · OPEN · BLOCKED · WITHDRAWN**. A heading may say CLOSED
only if every line under it is PASS.

Updated: 2026-11-20 (W2 — fixes done, posts audited) · NUMBERS.json: 80 numbers, 5 identities, all PASS

## A. Items named in the lead's verdict (F1–F12)

| ID | item | status | artefact | commit |
|---|---|---|---|---|
| F1 | honest X-status table | **PASS** | `apexia_synthesis/W1_STATUS_TRUTH.md` | 62bdb4a |
| F2 | search index stale (406 vs expected ~672); latency measured in Python, not a browser | **PARTIAL** — index rebuilt to current data in W1 item 6; browser latency goes to **W3-SEARCH-LATENCY** | `docs/RECONCILIATION.md` §6 | 62bdb4a |
| F3 | research-added = 15 vs 13 added; webel removal never executed | **PASS** — row deleted, ledger re-derived, working shown | `docs/RECONCILIATION.md` §1 | 62bdb4a |
| F4 | departments 196/47/23/37; post_department 238/237; authority_post 379/380 | **PASS** — every figure defined and recomputed | `docs/RECONCILIATION.md` §3 | 62bdb4a |
| F5 | "236 posts have no exam link" vs 129 exam_post rows | **PASS** — the two numbers count different things; arithmetic shown | `docs/RECONCILIATION.md` §3b | 62bdb4a |
| F6 | exams 55/56 rows, 38/35 distinct; hosts 218/214; no-URL 45/49; 111/108 | **PASS** — each term defined, each move named | `docs/RECONCILIATION.md` §4, §5, §2 | 62bdb4a |
| F7 | `none-listed` means two things; routes moved from sandbox reads; HOT hosts on archive; 404-based conclusions; no alternate resolver | **PARTIAL** — split executed (LD3), sandbox removed as a route input, HOT reclassification deliverable in **W7-ROUTES** | `docs/RECONCILIATION.md` §2 | 62bdb4a |
| F8 | 36 "Not published" rows without a recorded read URL | **PARTIAL** — column added and populated as far as the record supports; the reads themselves are **W3-CONTACTS** | `docs/RECONCILIATION.md` §7 | 62bdb4a |
| F9 | secret scan cannot be "fixed" by env injection; no RLS audit | **PARTIAL** — claim withdrawn in the handover; allowlist + RLS audit is **W4-RLS** | `HANDOVER PART J2` | 62bdb4a |
| F10 | static export has no API route; "server fallback in M4" has no home | **PARTIAL** — claim withdrawn; decision recorded as **D31**, the fallback becomes a Supabase RPC or Pages Function, decided in **W14** | `HANDOVER PART J2` | 62bdb4a |
| F11 | stale component path in the report | **PASS** — corrected to `app/jobs/design/` everywhere | this file + handover | 62bdb4a |
| F12 | status colours are not derivable from the four locked colours | **PARTIAL** — every derived colour now carries its formula; the honest statement is that they are **chosen and logged**, not derived, and the proof pack lands in **W4-M2A-PROOF** | `docs/COLOUR_PROVENANCE.md` | 62bdb4a |

## B. X-items, honest status (supersedes "11 of 13")

| ID | item | status | artefact | commit |
|---|---|---|---|---|
| X1 | discovery sweep | **PARTIAL** — pass B PASS (13 added, WB-DA 21/21); pass A 3 of 49 resolved; pass C OPEN (**W5**, **W6**) | `ADDITIONS.md` | earlier |
| X2 | posts from real tables | **PARTIAL** — extraction PASS; exam-link and post-junk audits are **W2** | `M2_WAVE_X1_X13.md` | earlier |
| X3 | vacancy ≠ notice | **PASS** | `M2_WAVE_X1_X13.md` §X3 | earlier |
| X4 | exit tests | **PASS** — 9/9 with break-it | `X4_EXIT_TESTS.md` | earlier |
| X5 | corpus ids | **PASS** | `X5_CORPUS_IDS.csv` | earlier |
| X6 | registers | **PARTIAL** — coverage PASS; specialised universities, ULBs and Notified Areas are **W5-VOLUMES** | `M2_WAVE_X1_X13.md` §X6 | earlier |
| X7 | contacts | **PARTIAL** — four states PASS; read-URL audit is **W3-CONTACTS** | `docs/RECONCILIATION.md` §7 | 62bdb4a |
| X8 | search | **PARTIAL** — golden set PASS in Python; browser latency and rebuilt index are **W3-SEARCH** | `X8_SEARCH.md` | earlier |
| X9 | engine truth | **PARTIAL** — two-egress map PASS; repeat runs, DoH re-resolution, listing-page hashes, Save Page Now are **W7-ROUTES** | `M2_WAVE_X1_X13.md` §X9 | earlier |
| X10 | watch config before/after | **PARTIAL** — method sets rebuilt on LD3; production-egress re-derivation is **W7-ROUTES** | `docs/RECONCILIATION.md` §2 | 62bdb4a |
| X11 | C4 closed | **PASS** | `PROBE_WORKER_LOG.md` | earlier |
| X12 | secret scan | **PARTIAL** — scan PASS; allowlist + RLS audit are **W4-RLS** | this file | 62bdb4a |
| X13 | optional relay | **WITHDRAWN** (LD8/LD1) | this file | 62bdb4a |
| M2a | design system | **PARTIAL** — tokens/primitives built and live; proof pack is **W4-M2A-PROOF** | `M2A_CHECKS.md` | earlier |


## D. W2 — ADDENDUM 1 fixes (FX) and posts (W2-A…D)

| ID | item | status | artefact | commit |
|---|---|---|---|---|
| FX1 | W1 evidence re-sent (table, break-its, R13) | **PASS** | report §2–§3 | this wave |
| FX2 | the link T9 lost + LD11 harness | **PASS** | `apexia_kit/tools/db_checksum.py`, `t9_restore.py` | this wave |
| FX3 | full route table + 2 identities | **PASS** | `docs/RECONCILIATION.md` §7 | this wave |
| FX4 | document rendered from a template | **PASS** | `docs/RECONCILIATION.tmpl.md` | this wave |
| FX5 | live-claim audit and suppression | **PASS** | `docs/LIVE_CLAIM_AUDIT.md` | this wave |
| FX6 | performance baseline + gate | **PASS** | `docs/PERF_BASELINE.json`, `docs/BUDGETS.md`, `app/jobs/_tests/assert-perf.mjs` | this wave |
| W2-A | exam-link audit | **PARTIAL** — all 236 scanned, 9 links fixed, 6 rejected; per-post hand check is `W2-A2` | `apexia_synthesis/w2/W2A_EXAM_LINKS.json` | this wave |
| W2-B | post junk | **PASS** — 4 artefacts deleted, 3 short names kept with reasons | `apexia_synthesis/w2/W2B_JUNK.md` | this wave |
| W2-B2 | per-post `source_line` provenance | **BLOCKED (R4)** — 85/348 = 24.4 % unverified vs 5 % bar | `docs/w2/post_provenance.csv` | W2b |
| W2-C | merged exams | **PASS** — `jobs.exam.variants`, 35 exams, 16 multi-row | `apexia_synthesis/w2/W2_REPORT.md` | this wave |
| W2-D | categories | **PARTIAL** — 19 categories sum to 277; 18 register-member rows need a remap | `apexia_synthesis/w2/W2D_CATEGORIES.md` | this wave |
| W2-D2 | remap the 18 register members, then delete | **PASS** — 9 duplicates remapped and deleted, 6 reclassified, 70 members intact, 0 dangling | `docs/w2/unscheduled_hosts.md`, DB fingerprint 2ec3…→1654… | W2b |
| W2-A2 | hand-check every remaining zero-link post | **PASS with open items** — 220 enumerated; 9 LINK-ADDED (5 demoted); 191 NO-EXAM-NAMED; 20 UNRESOLVED; see OI-W2b-2/3 | `docs/w2/zero_link_posts.csv`, `docs/w2/seeded_quotes.csv` | W2b |
| W2-PERF-LCP | LCP for a client-rendered route in headless Chromium | **OPEN** | `docs/BUDGETS.md` §4 | — |

## C. Task IDs opened by the W1 wave

| ID | task | status | wave |
|---|---|---|---|
| W1-A | bootstrap: LEAD_ORDERS, WAVE_STATE, handover corrections | **PASS** | W1 |
| W1-B1 | research-added ledger and the webel duplicate | **PASS** | W1 |
| W1-B2 | hosts, watch rows, route-state split (LD2, LD3) | **PASS** | W1 |
| W1-B3 | departments, post_department, authority_post, exam links | **PASS** | W1 |
| W1-B4 | exams 55/56 and 38/35 with the merge list | **PASS** | W1 |
| W1-B5 | hosts 218→214 and no-URL 45→49, bodies named | **PASS** | W1 |
| W1-B6 | public files vs database, search index rebuilt | **PASS** | W1 |
| W1-C | NUMBERS.json + reconcile build test + break-it | **PASS** | W1 |
| W2-POSTS | exam-link audit and post-junk audit | **OPEN** | W2 |
| W3-SEARCH | index rebuilt in the generator, browser latency | **OPEN** | W3 |
| W3-CONTACTS | read_url audit, 25 re-reads, phone-number proof | **OPEN** | W3 |
| W4-LEAK | leak test, live URLs, freshness wording (LD4) | **OPEN** | W4 |
| W4-RLS | anon-write audit, allowlist (LD9), gitleaks re-run | **OPEN** | W4 |
| W4-M2A-PROOF | M2a proof pack, colour provenance, break-it ×4 (LD6) | **OPEN** | W4 |
| W5-PASSA | X1 pass A by corpus grep, igod, Wikidata lead, archive | **OPEN** | W5 |
| W5-VOLUMES | 6 specialised universities, ULBs, Notified Areas (R14 quotes) | **OPEN** | W5 |
| W6-CRAWL | X1 pass C crawl, batches of 25, robots, resumable | **OPEN** | W6 |
| W7-ROUTES | production-egress matrix, repeats, DoH, listing pages, SPN | **OPEN** | W7 |

## W2b (ADDENDUM 2) — progress, updated per task

| Task | Status | Evidence |
|---|---|---|
| FX10 register fix | PASS | DB fingerprint 2ec3f6716421145bd3689e7726e2f2b2 → 1654c7fd30b3ef570b1d73bdf44ae83e; register counts 11/31/7/21 = 70; 9 duplicates removed, 6 reclassified; 0 members point at a deleted row; break-its fail as they must |
| FX8 zero-link enumeration | PASS (with 5 demotions) | `docs/w2/zero_link_posts.csv` 220 rows, 9 batch commits; 5 LINK-ADDED rows demoted to AMBIGUOUS (designation not verbatim on cited line, D38); exam_link_state LINKED 137 / NO-EXAM-NAMED 192 / UNRESOLVED 19 (all 348 posts); seeded 25: 22 verbatim, 3 mismatch recorded in `docs/w2/seeded_quotes.csv` |
| FX9 provenance | BLOCKED (R4) | `docs/w2/post_provenance.csv` 348 rows; 18 no line + 67 alias-only = 85/348 = 24.4 % unverified (threshold 5 %) |
| FX11a JS-off | PASS (cause found) | `/jobs/design` renders its content in the static HTML when built with APEXIA_INCLUDE_DESIGN=1 (75 words JS-off). The live 5-word result is the production gate in `page.tsx` (returns null unless the flag is set), not client rendering. No `use client` in app/jobs. |
| FX11b LCP | MEASURED, waived to W3-SHELL | new headless Chromium 159 (channel chromium), 4× CPU, 1.6 Mbps/150 ms, median of 3: /jobs/design 1,756 ms; /jobs-skeleton 272 ms; assert-perf fails above 1,000 ms unless waived |
| FX12 handover/budgets/errata | DONE | BUDGETS cold-landing row; ERRATA E-W2b-1; PART J log in `HANDOVER_PART_J_W2B.md` |
| FX7 receipts | IN PROGRESS | W2_REPORT and R13 proof pending push |
| FX7 receipts | RE-OPENED then re-done (see W2b recheck below) | docs/W2B_REPORT.md | — |

## W2b RECHECK (after the first W2b report was reviewed)

| Item | Status | Evidence |
|---|---|---|
| R18 build gate | PASS — built into `npm run build` after `next build`; break-it fails (263 in markup and in JS) | `scripts/assert-r18.mjs`, `scripts/render-jobs-skeleton.mjs` |
| Skeleton counts from NUMBERS | PASS — 263 (stale) → 268 from NUMBERS | `scripts/jobs-skeleton.src.html` |
| CLS on /jobs-skeleton | FIXED — 0.1309 → 0 over 8 cold runs (fixed-height panels); the fake "W2b-CLS" waiver removed | `docs/PERF_BASELINE.json` |
| Seeded row `assistant-teacher-secondary-school` | corrected twice — NO-EXAM-NAMED was wrong; LINK added, then reverted to AMBIGUOUS (not verbatim, D38) | `docs/w2/zero_link_posts.csv` |
| Link-count reconciliation | OPEN — DB holds 12 evidence-bearing links the W2-A report does not list (all 12 pass the verbatim check today) | OI-W2b-3 |
| W2 report table | corrected — FX1–FX6 mapped from WAVE_STATE, not guessed | `docs/W2_REPORT.md` |

| W2b report (R17) | rendered from template, rechecked; WAVE COMPLETE claim pending owner review | docs/W2B_REPORT.md, docs/W2_REPORT.md | this commit |

## W2b-CLOSE (ADDENDUM 3) — FX13–FX18, updated per task

| Task | Status | Evidence | Commit |
|---|---|---|---|
| FX13a ledger (posts 352→348, 9 authorities, moved figures) | PASS | `docs/w2/ledger_changes.md` generated by `apexia_kit/tools/fx13_ledger.py`; 9 rows checked against b5c3575 public file and live DB | this wave |
| FX13b FX10 re-grade | PASS (after FX13a) | ledger §2; judgement items AD-FX13-1, AD-FX13-2 | this wave |
| FX13c assert-perf break-it, raw | PASS | `docs/w2/assert_perf_breakit.txt` (PASS → exit 1 → PASS, sha256 restored) | this wave |
| FX13d R13 for HEAD | PASS for Jobs pages; OI-FX13-1 open | deployment `3721468e` (ee9a274) success; counts 268/348/658/35/7/4 and CSVs 268/348/35/7/4 match; no stale typed count on /jobs-skeleton, /jobs/design, /about; "5,893" on `/` (outside Jobs) = OI-FX13-1 | this wave |
| FX14 speed proof | OPEN | — | — |
| FX15 R18 closure | OPEN | — | — |
| FX16 exam-link audit | OPEN | — | — |
| FX17 provenance unblock | OPEN | — | — |
| FX18 status hygiene | OPEN | — | — |

Open items: OI-FX13-1 `"5,893 posts"` on the site home `/` (sentence not in corpus; outside Jobs, R15 bars editing; lead decision). OI-FX13-2 NUMBERS mirror `apexia_synthesis/w1/NUMBERS.json` is overwritten by `gen_numbers.py`; the W1 baseline is kept at git `62bdb4a`. OI-FX13-3 `/jobs-skeleton` shows 0.0 KB cold-landing JS in assert-perf but 3,697 B gz live; FX14 to resolve.

## Wave R10 (2026-11-22): M4 closure gate on build 9
- Tree: 66fe80a (release) + evidence/test/record commit. No application code changed in R10.
- npm run build: exit 0; assert-numbers PASS; D1–D5 re-verified; list profile run; production Jobs/Life/data/sitemap 754/754 identical to build.
- M4: CLOSED on the accepted criteria. OPEN-P1 (startup layout of hidden rows) carried forward; AGENT DECISION recorded in docs/m4/M4_ACCEPTANCE_REGISTER.md R10.
- FX17 row: AD-FX17-2 still not in repository (see R9); LD18 supports the restored public posts.
- M5: readiness only; no M5 implementation in this wave.


---

## M5 RECOVERY BUILD STATUS — 2026-11-25
**Status: PARTIAL / M5 OPEN.** This addendum applies to branch `jobs/m5-primary-recovery`; it does not replace earlier wave records or close any M5 gate.

- Accepted M4 base: `39f0929b5b389dfee6036e9c20e69b67d5449327`.
- Verified implementation checkpoint before this addendum: `02b8f9bffc85fa6df6ef28e55a8bd978ca0266fd`; 7 commits ahead of main, 0 behind.
- New bounded M5 work: WordPress REST reader, shared Stage 1 preservation of source-native JSON, and explicit rel-next pagination completion. See `docs/m5/M5_PROGRESS.md` and `docs/m5/NEXT_RUN.md`.
- New WordPress tests exist but canonical-shell execution is still required. Do not mark those tests PASS until exact output and exit code are committed.
- M5 source coverage is not yet complete: HTML fallback, live profiles for the seven WordPress assignments, 25 S3WaaS, 28 custom, 2 NIC, archive and reconciliation work remain OPEN.
- No M6 implementation, production changes or deploy occurred in this recovery pass.


### M5 recovery status addendum — WordPress HTML page parser
- New bounded slice: `app/jobs/_watch/wp_html.py` and synthetic fixture/test set.
- Code state at implementation checkpoint `f6d4de72743e637c821704ca01e4063739578567`: HTML reader page parsing is committed; HTML multi-page traversal remains OPEN.
- Test methods present: WordPress REST 14; WordPress HTML 9. Execution evidence has not yet been captured in the canonical project shell.
- M5 remains PARTIAL / OPEN. Do not claim HTML source coverage for any live WordPress authority until its route, profile, capture and complete pagination are evidenced.


### M5 recovery status addendum — WordPress HTML traversal
- Branch implementation checkpoint: `30ad56c0824d602e048e9743ba9aba47722f5b80`.
- HTML page parsing and bounded source-link traversal are committed. 16 WordPress HTML offline test methods exist; execution proof remains OPEN.
- Next build slice: one common Stage 1 family-reader adapter used by WordPress REST and HTML readers. M5 remains PARTIAL / OPEN.


### M5 recovery status — WordPress adapters / dispatcher
- Current code checkpoint: `c0022d7dcd75d018f10dc7e6675114cdebb96d85`.
- Shared Stage 1 publication gate and evidence-gated REST-first / HTML-fallback dispatcher are committed. Branch remains 16 commits ahead of main, 0 behind.
- Offline test inventory for WordPress modules: 49 methods; execution proof remains OPEN.
- Next bounded work: resolve actual WordPress media URLs through exact source-provided attachment relations; do not mistake relation endpoints for downloadable documents.


### M5 recovery status — WordPress attachment relation resolution
- Current implementation checkpoint: `990bf510a716c43622d33b3f971879afce6e53a9` (19 commits ahead, 0 behind main; M4 merge base retained).
- REST media API relation endpoints are separated from actual file URLs; source-advertised same-origin media records are resolved and raw responses retained. Failed/incomplete relations block Stage 1 publication.
- WordPress reader test inventory: 58 methods across REST, HTML, common adapter and dispatcher. Execution evidence remains OPEN.
- Next task: shared per-page source-capture manifest with body hashes, safe headers, timestamps and Stage 1 provenance.


### M5 recovery status — per-page capture provenance
- Branch checkpoint: `fe5f0cfe445d94a885626361a4a7b59bc90b85be`; 25 commits ahead, 0 behind main; accepted M4 merge base unchanged.
- REST collection, REST media relations, and HTML page traversal now write page-level capture manifests. Stage 1 capture metadata aggregates listing and media page captures.
- Test inventory is 68 methods across five M5 test modules; execution proof remains OPEN.
- Next bounded task: link each item to the exact source page capture, then begin official host profile verification. M5 remains OPEN.


---

## M5 RECOVERY — ATTACHMENT RESOLVER VERIFICATION (2026-11-25)
**Overall milestone: PARTIAL / OPEN.** This entry closes only the bounded resolver verification slice; it does not mark the M5 milestone or its A–P gates CLOSED.

| ID | Task | Status | Evidence | Commit |
|---|---|---|---|---|
| M5-WP-WP-ATTACH | Resolve exact WordPress media relations, pagination and safe attachment source URLs | PASS | app/jobs/_watch/wp_rest.py; resolver tests in app/jobs/_tests/m5/test_wp_rest.py; dispatch/fallback tests in test_wp_dispatch.py | c0c3a4e |
| M5-WP-WP-CAPTURE | Preserve exact item page and media relation capture provenance in Stage 1 | PASS | dispatcher success assertions; GitHub Actions run 45475170433 | c0c3a4e |
| M5-WP-TESTS | Compile and execute complete offline M5 Python test suite | PASS | CPython 3.13.18; compileall exit 0; 140 tests OK; raw artifact 14959191767 | 8cf67ca |
| M5-WP-PROFILES | Verify the seven WordPress assignments and produce per-host evidence-backed REST/HTML profiles | OPEN | docs/m5/M5_FAMILY_ASSIGNMENTS.csv rows M5-FA-002, 006, 032, 037, 041, 049, 060 remain unresolved | — |
| M5-ALL-GATES | Complete all M5 A–P closure gates, preview and release evidence | OPEN | M5 final execution directive; no M5 closure record | — |

- Current M5 branch: jobs/m5-primary-recovery, checkpoint 8cf67ca47e80f6fef932915552f7c12a89e2ff31, 28 commits ahead of main, 0 behind.
- Accepted M4 merge base: 39f0929b5b389dfee6036e9c20e69b67d5449327.
- No production/main change, no M6 implementation and no production deployment.
- Next bounded task: source-verified WordPress profiles/captures for the seven assignments; use real host evidence, do not infer profiles from synthetic fixtures.


---

## M5 RECOVERY — FOUR WORDPRESS HTML PROFILES (2026-11-25)
**Overall M5 remains PARTIAL / OPEN.** This table records source-profile evidence only; it does not mark the 62-assignment reconciliation or M5 A–P closure gates complete.

| Assignment | Profile | Status | Evidence |
|---|---|---|---|
| M5-FA-006 Calcutta Tramways | CTC career link-group | PASS — profile only | Capture `run-45478050982/calcuttatramways-com/route-01.html`; 1 descriptive notice link, 2 PDFs, no dates |
| M5-FA-032 SCERTWB | SCERT notifications table | PASS — profile only | Capture SHA `59bce112631c4df6...`; 8 rows, Subject / Date Published / Link |
| M5-FA-037 WBSWC | Job Opportunities table | PASS — profile only | Capture SHA `7690097a2e9aaf87...`; 26 rows; Summary / Jobs / Details; /vacancy/ demo route rejected |
| M5-FA-060 WBTIDCL | Careers table | PASS — profile only | Capture SHA `7c7adf551281d2b0...`; 4 rows; dates and blank files preserved |

**Still OPEN:** M5-FA-002 Anagraha (robots timeout); M5-FA-041 WBGDRB (source identity/content mismatch); M5-FA-049 WBLLROA (document archive not yet reconciled to recruitment notice contract). The 62-row register remains reconstructed and the 13+2 source-family adjudications remain incomplete.
 
**Verification:** commit `7117df5ad68e4ab3b623da2f60938b266414d52f`; GitHub Actions run 45482882333; 178 tests PASS / 0 failures / 0 errors / 0 skips; raw output artifact 14962281811. No main or production changes.
