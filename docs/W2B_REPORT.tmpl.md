# W2b REPORT (R17) — ADDENDUM 2, FX7–FX12, rechecked

Rendered from `docs/W2B_REPORT.tmpl.md` + `docs/NUMBERS.json` (LD12). Live measurements (bytes, LCP, CLS) are not NUMBERS keys and are marked "live".

## 1. Summary
1. FX7 receipts done. NUMBERS: 136 numbers, 10 identities (values from `docs/NUMBERS.json`), all PASS. Live R13 proof on deployment `bbd1fe94` at commit `d4b1fc1`.
2. Stale public data found and fixed: public CSVs carried 99 posts and 265 authorities; the skeleton carried a typed "263 authorities". Now 348 and 268, read from NUMBERS.
3. FX8: 220 zero-link posts enumerated. Exam link on {{posts.state_linked}} posts; NO-EXAM-NAMED {{posts.state_no_exam_named}}; UNRESOLVED {{posts.state_unresolved}}. Five LINK-ADDED rows demoted (not verbatim), one re-check corrected.
4. FX9 BLOCKED (R4): {{provenance.unverified}} of {{provenance.rows}} posts ({{provenance.unverified_pct}} %) unverified; bar 5 %.
5. FX10 done: 9 duplicate authorities remapped and deleted; register counts 11/31/7/21 = {{registers.members}}; no dangling member. FX11: `/jobs/design` is not client-rendered (content gated by the production flag); CLS on `/jobs-skeleton` fixed (0.1309 → 0, live 8/8 cold runs 0). FX12: PART J4 appended to the master handover; cold-landing breach recorded.
6. LD15 breaches recorded, not hidden: `/jobs/design` 225.4 KB gz (local build), site home 225.2 KB gz (live). Both go to W3-SHELL.

## 2. Task | Verdict | Artefact | Commit
| Task | Verdict | Artefact | Commit |
|---|---|---|---|
| FX7a — W2 report, 7 sections, template-rendered | PASS | `docs/W2_REPORT.md` (from `docs/W2_REPORT.tmpl.md`) | this commit |
| FX7b — NUMBERS values + queries; identities green; moves explained | PASS (136 numbers, 10 identities (values from `docs/NUMBERS.json`)) | `docs/NUMBERS.json`, section 3 | b5c3575, d4b1fc1 |
| FX7c — R13 live proof for the latest code push | PASS (live, section 3) | `apexia_synthesis/w2b/live/` | d4b1fc1 (bbd1fe94) |
| FX7d — T9 before/after checksums, assert-perf break-it | PASS | section 3 | 85e2a7e, 43499d7 |
| FX8 — zero-link enumeration, batches of 25, 100 % coverage | PASS with open items (OI-W2b-2, -3) | `docs/w2/zero_link_posts.csv` (220 rows) | e6b9a15, ca6f4a0, c268e81, b035d34, 8744fe6, 8d3e844, ff10c74, 876220d, b5c3575, 85e2a7e |
| FX8 — 25 seeded quotes (R14) | PASS, 22 verbatim (3 flagged) | `docs/w2/seeded_quotes.csv` | 85e2a7e, d4b1fc1 |
| FX8 — re-run X4, exports, index | PASS (exports rewritten, public CSVs match) | `m1c_exports.py` (public copy fixed) | c85ffa2 |
| FX9 — provenance, one row per post, internal fields | **BLOCKED (R4)** — {{provenance.unverified_pct}} % | `docs/w2/post_provenance.csv` | 85e2a7e |
| FX10 — register members explained, remapped, deleted; LD11; break-its | PASS | `apexia_kit/tools/w2b_register_fix.py`; section 3 | 85e2a7e |
| FX11a — JS-off content of `/jobs/design` and `/jobs-skeleton` | PASS for skeleton; design gated (section 3) | `docs/PERF_BASELINE.json` › live | 85e2a7e, 43499d7 |
| FX11b — LCP `/jobs/design` (method 1: Chromium new headless, buffered LCP) | MEASURED, breach waived to W3-SHELL | `docs/PERF_BASELINE.json`, `apexia_synthesis/w2b/lcp.json` | 85e2a7e |
| FX11 — assert-perf fails on LCP > 1.0 s | PASS (break-it: removing waivers → exit 1) | `app/jobs/_tests/assert-perf.mjs` | 85e2a7e |
| FX12 — handover PART J corrections | PASS (PART J4 appended) | `/home/user/APEXIA_MASTER_HANDOVER.md` (PART J4) | this commit (workspace) |
| FX12 — cold-landing numbers beside 90 KB, breach stated | PASS | `docs/BUDGETS.md`, `docs/PERF_BASELINE.json` | 85e2a7e, 43499d7 |
| FX12 — cadence: 44 hosts listed, `unscheduled` bucket, v2 conflict logged | PASS | `docs/w2/unscheduled_hosts.md`, `BLUEPRINT_V2_ERRATA.md` E-W2b-1 | 85e2a7e |
| R18 build gate (new) | PASS (break-it fails the build) | `scripts/assert-r18.mjs`, `scripts/render-jobs-skeleton.mjs` | d4b1fc1 |
| CLS on `/jobs-skeleton` (found in recheck) | FIXED (0.1309 → 0 live) | `scripts/jobs-skeleton.src.html` | d4b1fc1 |
| Stale public CSVs and typed "263" (found in recheck) | FIXED | `m1c_exports.py`, `scripts/jobs-skeleton.src.html` | c85ffa2, d4b1fc1 |
| W2-A2 records and seeded row corrected (found in recheck) | FIXED | `docs/w2/zero_link_posts.csv` | d4b1fc1 |

## 3. Evidence excerpts
**R13 — live proof, deployment `bbd1fe94-b322-4d18-8303-2f22e5a7675d`, commit `d4b1fc1` (live):**

| Live file | Bytes | Count |
|---|---|---|
| /data/jobs/authorities.json | 109,517 | 268 entries |
| /data/jobs/posts.json | 59,953 | 348 entries |
| /data/jobs/search-index.json | 62,840 | 658 entries |
| /data/jobs/exams.json | 17,583 | 35 entries |
| /data/jobs/registers.json | 2,794 | 4 entries |
| /data/jobs/authorities.csv | 44,915 | 268 rows |
| /data/jobs/posts.csv | 19,155 | 348 rows |
| /data/jobs/exams.csv | 13,298 | 35 rows |
| /data/jobs/notices.csv | 2,620 | 7 rows |
| /data/jobs/registers.csv | 2,469 | 4 rows |

Typed-stale grep on live HTML (`curl | grep`): `352`, `99 posts`, `265`, `263` — **0 matches** on `/`, `/jobs-skeleton.html`, `/about.html`, `/calendar.html`, `/jobs/design.html`. The live skeleton shows `s-src 268`, `of 268`.

**NUMBERS values and queries:** see `docs/W2_REPORT.md` section 3 (same keys).

**Moves since W1:** see `docs/W2_REPORT.md` section 3 (reconciled line by line).

**FX8 — how the verdicts were checked:** each LINK-ADDED row was checked for the designation on the cited line (verbatim, case-insensitive). 9 pass; 5 failed and were demoted; 1 seeded row was marked NO-EXAM-NAMED in error and is now AMBIGUOUS. The pre-FX8 exam links (12 with evidence, not in the W2-A text) all pass the same check (12 of 12).

**FX9 — BLOCKED:** {{provenance.rows}} rows; 18 with no corpus line; 67 alias-only; {{provenance.unverified}} unverified = {{provenance.unverified_pct}} %. Threshold 5 %. Reported under R4, not fixed.

**FX10 — the 18 register members, in plain words:** registry rows that hold a register's members. 9 duplicated a body already in the directory and were remapped, then deleted. 6 were real development authorities in a register-member category and were reclassified. 3 stay as route or stub rows. Register counts 11 / 31 / 7 / 21 = {{registers.members}}. Members pointing at a deleted row: 0.
- LD11 fingerprint: BEFORE `2ec3f6716421145bd3689e7726e2f2b2` → AFTER `1654c7fd30b3ef570b1d73bdf44ae83e`; tables changed: `authority`, `register_member` only.
- Break-it 1 (member → nothing): fails as it must (`pscwb → does-not-exist`).
- Break-it 2 (member → host-less body): fails as it must (`pscwb → burdwan-development-authority: no host`).

**FX11a — JS-off:**
- Live `/jobs/design.html`: 16,792 B, 0 words outside scripts. The page returns nothing by design: `app/jobs/design/page.tsx` returns `null` in production unless `APEXIA_INCLUDE_DESIGN=1` (M2-T6). Not client rendering; no `use client` in `app/jobs/**`.
- Local build with the flag: `out/jobs/design.html` 23,671 B, 75 words JS-off (primitives present).
- Live `/jobs-skeleton.html`: 20,432 B; JS-off 309 words; 0 external scripts (inline JS 3,697 B gz).
- Live home `/`: JS-off shows 6 words ("Loading…"). Site-wide, see OI-W2b-5.

**FX11b — LCP:**
- `/jobs/design` (local build with flag; Chromium 159, channel `chromium`, new headless, 390×844, 4× CPU, 1.6 Mbps / 150 ms RTT): median of 3 = **1,756 ms**. Breach of 1,000 ms; waived to W3-SHELL.
- `/jobs-skeleton` (live, same method): runs 556 / 524 / 452 ms, median **524 ms** (live).
- `/` (live): median 3,388 ms.

**Cold landing (LD15):**
- `/jobs/design` (local build): 11 scripts, {{perf.design_cold_landing_js_gz}} B gz = 225.4 KB. **Breach** (cap 90 KB).
- `/jobs-skeleton` (live): 3,697 B gz (inline). **PASS**, target 30 KB met.
- `/` (live): 230,648 B gz = 225.2 KB. **Breach** (site-wide, not a Jobs page).

**CLS (found in recheck):** before the fix, `/jobs-skeleton` CLS 0.1309 local (one live cold run 0.1332), caused by the "Open right now" list and the directory growing when the fetched rows arrived. Fix: fixed-height scrolling panels (`#list` 300 px, `#auth` 420 px). After: 8/8 local cold runs 0; 8/8 live cold runs 0.

**assert-perf break-it:** with the waivers removed: 2 breaches, exit 1 (`/jobs/design` cold landing 225.4 KB; LCP 1,756 ms). With waivers: PASS, exit 0. The fake "W2b-CLS" waiver from the first report is removed.

**R18 break-it:** planted `263` in the markup → `assert-r18` exit 1 (`"263 authorities" is not a NUMBERS value`); planted `of 263` in the script → exit 1; restored → PASS.

**Correction made in this recheck:** the first W2b report (commit e185b2f) said the public CSVs were fixed and the report was complete. The W2 table in it was built from guessed FX labels; the identities did not include provenance or exam states; the CLS waiver cited a task that did not exist; the R18 gate did not exist; and the handover was not appended. All five are now fixed, and the rows above show where.

## 4. AGENT DECISIONS
- AD-W2b-1: demote five LINK-ADDED rows to AMBIGUOUS (not verbatim, D38). Reversal: owner review of each row.
- AD-W2b-2: `assistant-teacher-secondary-school`: NO-EXAM-NAMED was wrong; linked to SLST, then reverted to AMBIGUOUS because the designation is not verbatim (same rule as AD-W2b-1).
- AD-W2b-3: waive the `/jobs/design` cold-landing breach (225.4 KB) and LCP breach (1,756 ms) to W3-SHELL. Reversal: if W3-SHELL cannot meet 90 KB, the Jobs read pages move to a lighter shell (LD15).
- AD-W2b-4: 44 no-cadence hosts counted as `unscheduled` (E-W2b-1). Reversal: W7.
- AD-W2b-5: CLS fix uses fixed-height scrolling panels on the skeleton. This changes the skeleton's UI (the lists scroll). Reversal: if the owner wants full-height lists, the layout must reserve height some other way.
- AD-W2b-6: R18 gate scans Jobs pages only (`out/jobs-skeleton.html`, `out/jobs/**`). Learning-lesson counts (e.g. "50 members" in a physics lesson) are lesson content, not directory counts. Reversal: owner decision (OI-W2b-7).
- AD-W2b-7: reports are rendered from templates (LD12); the renderer fails on an unknown key.
- AD-W2b-8: the 12 pre-FX8 exam links are accepted, because each passes the verbatim check today. The W2-A record is wrong and needs correcting (OI-W2b-2).

## 5. Open items
X4 re-run after the W2b changes: 9/9 PASS (`apexia_synthesis/X4_EXIT_TESTS.md`); public JSON and live pages contain no internal field, no UNRESOLVED state, and no "not named by the corpus" sentence.
- OI-W2b-1 — FX9 provenance BLOCKED ({{provenance.unverified_pct}} %). Needs a source-line recovery pass. Owner decision.
- OI-W2b-2 — W2-A record says 9 links; the database holds 12 from that pass. Owner to correct the W2-A record. All 12 pass the verbatim check.
- OI-W2b-3 — Seeded 25: 22 verbatim. `assistant-teacher-classes-ix-x-secondary` stays NO-EXAM-NAMED (its list line names no exam) — owner judgement. The {{posts.state_no_exam_named}} NO-EXAM-NAMED rows are spot-checked (25), not fully verified.
- OI-W2b-4 — W2-A stays PARTIAL; the public "exam not named" sentence stays hidden (LD13). W2-A2 is PASS with open items.
- OI-W2b-5 — Site-wide LD15 breach: `/` 230,648 B gz JS, LCP 3,388 ms (live), client-rendered (JS-off "Loading…"). Not a Jobs page; W3-SHELL decides. Not changed in W2b.
- OI-W2b-6 — `/jobs/design` cold landing 225.4 KB gz and LCP 1,756 ms are measured on a local build with the flag, because production excludes the route. Waived to W3-SHELL, expires W3.
- OI-W2b-7 — R18 scope decision: the public `index.html` says "Kolkata Police's 5,893 posts" (a news count, typed, not a NUMBERS key). Owner decides whether this must come from NUMBERS.
- OI-W2b-8 — The `/jobs/design` LCP is not measured live (the route is empty in production by design).
- OI-W2b-9 — X4 T5 (typed-number lint) passed while `public/jobs-skeleton.html` carried a typed "263 authorities": T5 does not scan `public/*.html`. R18 (`scripts/assert-r18.mjs`) now covers that case at build time. Owner decision: extend T5 to `public/**/*.html`, or keep R18 as the only gate.

## 6. PERF (P8)
Cold-landing JS: `/jobs-skeleton` (live) **3,697 B gz — PASS** (cap 90 KB, target 30 KB). `/jobs/design` (local build) **225.4 KB gz — BREACH, waived W3-SHELL**. Site home `/` (live) **225.2 KB gz — BREACH, site-wide, W3-SHELL**. Jobs chunk 1,214 B gz; M2 total 6,338 B gz; LCP `/jobs-skeleton` 524 ms (live), `/jobs/design` 1,756 ms (local), `/` 3,388 ms (live). CLS `/jobs-skeleton` 0 (live, 8/8 cold).

## 7. Phone links
- Live skeleton: https://bbd1fe94.apexiawb.pages.dev/jobs-skeleton.html
- Live home: https://bbd1fe94.apexiawb.pages.dev/

RESOURCE REQUESTS: none.
