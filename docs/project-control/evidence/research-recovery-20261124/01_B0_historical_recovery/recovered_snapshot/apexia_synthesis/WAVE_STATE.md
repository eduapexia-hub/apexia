> **SUPERSEDED 2026-11-20 by `FINISH_BOARD.md` (RESET B1). Kept for history; do not update.**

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

## M5 checkpoint (in progress, branch jobs/m5-readers)
- Reconciliation: 62 assignments, 62 unique hosts, expected families 25/7/28/2 (custom 14 ASP/JSP + 14 HTML); synthesis disagrees on 13; P4 vs DB listing URL disagrees on 2. Evidence: docs/m5/evidence/cf-m5-07/family_reconciliation*.json.
- Shared contract, HTML profile reader (ASP.NET form no longer stripped as chrome), WordPress REST reader with live run evidence (docs/m5/evidence/wordpress/).
- Profile assignment (docs/m5/evidence/cf-m5-07/host_profiles.json): table 19, file-anchor 23, wp-rest 5, UNRECOGNISED 10 (each with measured reason), no capture 5.
- Archive set: watch config has 93 archive-route rows (not 89); 0 have listing_url; 4 also carry reader-relay (excluded as primary relay). Unverified against directive recalculation; open.
- Tests: app/jobs/_tests/m5 32 passed.
- Status: M5 NOT closed. Remaining: S3WaaS, NIC, discovery, Stage 1/2, archive, quota ledger, integration, final report.

## M5 checkpoint 2: S3WaaS batch (25 assignments) — commit on jobs/m5-readers
- Shared reader contract: app/jobs/_watch/family_reader.py (profile choice from first page: table -> file-anchor -> empty; discovery.discover traversal; attachment domain check with evidenced official host s3waas.gov.in).
- Live traversal (GET only, TLS verified, 1 s pause): docs/m5/evidence/s3waas/traverse_results.json; 40 pages hashed under docs/m5/evidence/s3waas/pages/.
- Results: docs/m5/evidence/s3waas/reader_results.json; per-host record docs/m5/evidence/s3waas/s3waas_profiles.json (table 19, file-anchor 5, no profile 1).
- Items: 184 across 25 hosts. Attachments: table rows now keep all file links (Darjeeling row has 4).
- Fixed: generic link label ("View") is not the title (Nalsa); title from item text, source recorded.
- Limitations recorded: 11 hosts declare more pages than the site's navigation reaches (e.g. Bankura declares 42, navigation ends at page 2); wbjeeb.nic.in homepage has no notice list (no profile); wbjeeb.in shows 'No Results Found'; 6 hosts EMPTY from site message.
- Tests: app/jobs/_tests/m5 49 passed; break-it evidence recorded for multi-attachment (4 failing) and generic labels (1 failing).
- Not done in this batch: classification unification (table rows use reader_table.classify_kind, file items use contract.classify; to be unified in Stage 2).

## M5 checkpoint 3 (branch jobs/m5-readers): S3WaaS, custom HTML/ASP, NIC, publication, archive, quota
- Commits: cc5ca2d (S3WaaS), 7e166cc (custom 28), 2bbe539 (NIC + publication + classification); archive, quota and status files committed in the next commit.
- Status register: docs/m5/M5_STATUS_CHECKPOINT.md (PASS / PARTIAL / OPEN / BLOCKED per area, R4 per failed host).
- Reader results: S3WaaS 184 items (25 hosts); custom 1331 items (28); NIC 50 items (2); total 1565 items with Stage 1 cards.
- Correction to earlier note: there is ONE classifier. contract.classify uses reader_table.RULES; the earlier "two classifiers" note was wrong.
- Classification false positives fixed: 'Panel Door' tender and 'Amendment Act' title. Tests: test_classification_cases.py.
- Archive: 93 archive-route rows (not 89); 96 targets read; 84 verified snapshots; live-failed hosts msduniv and wbmsc have archive listings (archive-only).
- Quota: base 2056 requests/day from the directive formula; recorded field sums to 920 (discrepancy recorded). Cloudflare free usage 8.1% avg, 16.9% worst case.
- Open: WordPress HTML path for 2 malformed-REST hosts; authority_id unavailable; corpus_id evidenced for 6/62; M5 not closed.
- Tests: app/jobs/_tests/m5: 98 passing.
- WordPress HTML fallback (2 malformed-REST hosts): both UNRECOGNISED with recorded reasons (commented-out vacancy PDFs; menu-only PDF links). Not counted as notices.

## M5 final repair pass (governing: APEXIA M5 FINAL REPAIR directive), checkpoint A
- Branch jobs/m5-readers; base fd4f229 (M4 closed); HEAD at this checkpoint recorded in the commit.
- §5 WBJEEB: "no list" finding WITHDRAWN; /wbjee/ (4) + /current-events/ (10) read; merged 11 unique, 0 rejected attachments (docs/m5/evidence/s3waas/wbjeeb/).
- §6 11 S3WaaS pagination: SOURCE_LIMITED_EVIDENCED x11 with three-method evidence (docs/m5/evidence/s3waas/pagination/). wbsedcl.in: READ_COMPLETE with LOOP recorded; 343 items.
- Still open: §7 WordPress, §8 custom 8 + 127 titleless, §9 R4 third methods, §11 classification audit, §12 archive recheck, §13 quota recompute, §14 break-it, §16 artefacts, §18 push/preview. M5 NOT CLOSED. M6 not started.

## M5 continuation checkpoint B (2026-11-23)
- Branch jobs/m5-readers, base HEAD 05ee8ee. M5 PARTIAL. Not pushed.
- WBJEEB live re-test reproduces 11 unique items (sha256 of /wbjee/ unchanged).
- 13 family + 2 listing disagreements adjudicated (adjudication_register.json; 8 AGENT_DECISION, 5 OPEN, 2 listing AGENT_DECISION).
- anagrasarkalyan.gov.in: transient reachability (side_menu 200; homepage unreachable on 4 attempts) -> OPEN.
- dpl.net.in and wbmsc.gov.in: TLS failures recorded; third method still owed.
- Remaining priorities 3-10 not started.

## M5 final-execution checkpoint C (2026-11-23)
- HEAD 5dc2a41 verified; M5 suite 114 passed; changed paths since fd4f229 all inside M5 areas.
- M4/M2B checks: 10/12 pass; T8 environmental (stale port) fixed; T9 OPEN at baseline (recorded).
- M5 PARTIAL. Not pushed. Production untouched.

## M5 checkpoint E (2026-11-23, FINAL_EXECUTION §4, partial)
- HEAD at start b1f3b2e (branch jobs/m5-readers, not pushed). Suite 128 passed.
- WBTDCC profile wbtdcc-notice resolves both routes (127 + 127 rows, titles from Description). 127 titleless traced to file-anchor on the current route.
- ISO date parsing and iterative HTML walker in shared contract (evidence-diffed; 1 selection change, 2 contract-diff pages).
- Eight unrecognised hosts: 2 DECIDED, 1 BROWSER_LINK, 5 OPEN (register: docs/m5/evidence/custom/unrecognised/host_register.json). Not closed.
- Remaining: see docs/m5/M5_STATUS_CHECKPOINT.md checkpoint E for the open IDs.

## M5 checkpoint G (23 Nov 2026) — workspace restore
- Workspace restored without .git. Original commit chain (05ee8ee..532e25d) not recoverable from the sandbox.
- New recovery chain on jobs/m5-readers: f955760 (baseline), 16d37c9 (restores; scertwb recaptured and re-pinned).
- Suite 103 passed / 5 errors (missing generated artefacts). Gate table: 0 PASS, 3 PARTIAL, 13 OPEN, 0 BLOCKED. M5 NOT closed; M6 not started; nothing pushed.
- Detail: docs/m5/evidence/final_repair_exec/GATE_TABLE_CHECKPOINT_G_2026-11-23.md
