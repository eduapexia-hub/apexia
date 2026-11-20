# W2b REPORT (R17) — ADDENDUM 2

## 1. Summary
- FX7 receipts: NUMBERS.json 132 numbers, 8 identities green; live R13 proof on deployment `c05dda5f` @ `c85ffa227`.
- Found and fixed: the **public CSVs were stale** (posts.csv 99 rows, authorities.csv 265) — H2 was a real defect. Now 348 / 268.
- FX8: 220 zero-link posts enumerated; 5 LINK-ADDED rows demoted to AMBIGUOUS after the verbatim check. Exam link on 137 posts.
- FX9: **BLOCKED** (R4) — 85/348 = 24.4 % unverified vs the 5 % bar.
- FX10: 9 duplicate authorities removed and remapped; register counts 11/31/7/21 = 70; LD11 checksum changed in `authority` and `register_member` only.
- FX11/FX12: `/jobs/design` is not client-rendered; the live 5-word result is the production gate. Cold landing breaches LD15 (225.4 KB JS gz vs 90 KB). LCP 1,756 ms vs 1,000 ms. Both waived to W3-SHELL.

## 2. Task | Verdict | Artefact | Commit
| Task | Verdict | Artefact | Commit |
|---|---|---|---|
| FX7 a — W2 report, 7 sections | DONE | docs/W2_REPORT.md | 7962810 / this commit |
| FX7 b — NUMBERS values + queries | DONE, 8/8 identities PASS | docs/NUMBERS.json, apexia_synthesis/w1/queries.txt | b5c3575 + this commit |
| FX7 c — R13 live proof | DONE (section 4) | apexia_synthesis/w2b/live/ | c85ffa227 |
| FX7 d — T9 checksums, assert-perf break-it | DONE (section 3) | assert-perf.mjs | this commit |
| FX8 — zero-link enumeration | PASS with 5 demotions | docs/w2/zero_link_posts.csv, docs/w2/seeded_quotes.csv | 9 batch commits + this commit |
| FX9 — provenance | **BLOCKED (R4)** | docs/w2/post_provenance.csv | 7962810 |
| FX10 — register members | PASS | docs/w2/unscheduled_hosts.md (see §3); DB fingerprint | 85e2a7e |
| FX11a — JS-off | PASS (cause found) | section 3 | 85e2a7e |
| FX11b — LCP | MEASURED; breach waived to W3-SHELL | docs/PERF_BASELINE.json | 85e2a7e |
| FX12 — handover PART J, BUDGETS, ERRATA | DONE | apexia_synthesis/HANDOVER_PART_J_W2B.md, BLUEPRINT_V2_ERRATA.md E-W2b-1, docs/BUDGETS.md | 85e2a7e |
| Public CSV staleness (found in FX7c) | FIXED | m1c_exports.py now writes public copies | c85ffa227 |

## 3. Evidence excerpts
**FX7 b — NUMBERS (value · query)**
| Key | Value | Query |
|---|---|---|
| posts.total | 348 | `select count(*) from jobs.post` |
| posts.with_exam_link | 137 | `select count(distinct post_slug) from jobs.exam_post` |
| posts.without_exam_link | 211 | `… where not exists (select 1 from jobs.exam_post e where e.post_slug=p.slug)` |
| posts.exam_link_rows | 150 | `select count(*) from jobs.exam_post` |
| posts.post_department | 238 | `select count(*) from jobs.post_department` |
| posts.without_department | 132 | posts with no post_department row |
| authorities.total | 268 | `select count(*) from jobs.authority` |
| posts.departments | 50 | `select count(*) from jobs.department` |
| files.search_index | 658 | `len(public/data/jobs/search-index.json)` |
| exports.*_csv | authorities 268 · posts 348 · exams 35 · notices 7 · registers 4 | `len(exports/*.csv)` |
| posts.state_no_exam_named / state_unresolved | 192 / 19 | `exam_link_state` column |

Identities (all PASS): authorities_by_origin 268 · posts_exam_links 348 · authorities_by_contact 268 · watch_one_per_host 218 · search_index 658 · routes_sum_to_watch_rows 218 · cadence_sum 218 (incl. `unscheduled` 44) · categories_sum_to_authorities 268.

**Moves since W1**
- posts 352 → 348: 4 junk rows removed (FX1).
- authorities 277 → 268: 9 name-duplicate register members removed (FX10).
- search index 667 → 658 = 268 + 348 + 35 + 7 (follows the two shrinks).
- posts with exam link: 142 → 137: the 5 LINK-ADDED rows demoted by the verbatim check (AD-W2b-1).
- exam_post rows: 152 (earlier note) → 150 now. The earlier 152 was not reconciled against the 5 deletes (which should give 147); open item OI-W2b-3.
- posts.csv 99 → 348 and authorities.csv 265 → 268: the public copies were stale (fixed).

**FX8 — seeded 25 (R14):** 22 of 25 have the designation verbatim on the cited line; 3 do not (`docs/w2/seeded_quotes.csv`): `group-a-b-c…` (AMBIGUOUS, expected), `assistant-teacher-classes-ix-x-secondary`, `assistant-teacher-secondary-school` (both NO-EXAM-NAMED). Those two are a risk: the NO-EXAM-NAMED verdict could be wrong for them.

**FX9 — BLOCKED:** 348 rows; 18 with no corpus line; 67 alias-only; 85/348 = 24.4 % unverified (threshold 5 %). Not fixed; reported per R4.

**FX10 — the 18 register members, in plain words:** they are registry rows created to hold a register's members. 9 were name-duplicates of bodies already in the directory (mapping and quote in `w2b_register_fix.py`) and were remapped then deleted. 6 are real development authorities mislabelled as register members; reclassified. 3 are route/stub rows that stay. Register counts: 11 / 31 / 7 / 21 = 70. No member points at a deleted row (0).
LD11 fingerprint: BEFORE `2ec3f6716421145bd3689e7726e2f2b2` → AFTER `1654c7fd30b3ef570b1d73bdf44ae83e`; tables changed: `authority`, `register_member`.
Break-it 1 (member → nothing): FAILED as it must — `pscwb → does-not-exist`.
Break-it 2 (member → host-less body): FAILED as it must — `pscwb → burdwan-development-authority: no host`.

**FX11a — JS-off:**
- Live `/jobs/design` (deployment c05dda5f): 16,792 B, 0 words outside `<script>`. The layout `<div class="apexia-design">` is empty. Cause: `app/jobs/design/page.tsx` returns null when `NODE_ENV=production` and `APEXIA_INCLUDE_DESIGN!=1` (M2-T6 exclusion). Not client rendering; no `use client` in `app/jobs/**`.
- Local build with the flag: `out/jobs/design.html` 23,671 B, 75 words JS-off (primitives present).
- Live `/jobs-skeleton`: 20,264 B, 446 words in markup, JS-off 309 words in a browser.

**FX11b — LCP:** Chromium 159 (channel `chromium`, new headless), 390×844, 4× CPU, 1.6 Mbps / 150 ms, buffered LCP observer, 3 runs, median: `/jobs/design` 1,756 ms; `/jobs-skeleton` 272 ms. Raw: `apexia_synthesis/w2b/lcp.json`.

**Cold landing (LD15), local export:** `/jobs/design` 11 script files = 230,783 B gz (225.4 KB) JS; CSS 2 files 12,352 B gz. `/jobs-skeleton` 0 B JS. Earlier live figure: framework 241,912 B + Jobs 1,214 B + CSS 12,342 B. Cap 90 KB → **breach**.

**assert-perf break-it:** with the waivers removed → 3 breaches, exit 1 (`cold-landing JS 225.4 KB gz > 90 KB`, `LCP 1756 ms > 1000 ms`, `CLS 0.1309 > 0.05`). With waivers → PASS, exit 0.

**CLS note:** the local export of `/jobs-skeleton` measured CLS 0.1309; the live page measured 0.000 earlier. Waived as a method question (OI-W2b-5).

## 4. R13 live proof — deployment `c05dda5f-9393-4c4d-b915-9fcfa7a1aec3`, commit `c85ffa227`, status `deploy success`
| File | Live bytes | Count |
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

Typed-count grep, live HTML: `/` 115,671 B; `/jobs-skeleton` 20,264 B; `/about` 26,653 B; `/calendar` 49,076 B; `/jobs/design` 16,792 B. Counts of `352`, `99 posts`, `265`: **0 in every page**. Local `out/` for the same strings in jobs pages: 0.

## 5. AGENT DECISIONS
- AD-W2b-1: demote 5 LINK-ADDED rows to AMBIGUOUS (D38: designation not verbatim on the cited line). Those posts go to UNRESOLVED, which renders nothing.
- AD-W2b-2: keep `/jobs/design` excluded from production; do not change M2-T6.
- AD-W2b-3: waive the cold-landing breach (225.4 KB) and the LCP breach (1,756 ms) to W3-SHELL. Reversal: if W3-SHELL cannot meet 90 KB, the Jobs read pages move to a lighter shell (LD15).
- AD-W2b-4: count the 44 no-cadence hosts as `unscheduled` (E-W2b-1). Reversal: W7.

## 6. Open items
- OI-W2b-1 FX9 provenance is BLOCKED; the identity is not yet in NUMBERS. Needs a source-line recovery pass.
- OI-W2b-2 two NO-EXAM-NAMED rows fail the seeded verbatim check (see §3).
- OI-W2b-3 exam_post count 152 vs 150 is not reconciled.
- OI-W2b-4 LCP/TBT/CLS for the `/jobs/design` route on the live deployment is not measured (the live route is empty by design).
- OI-W2b-5 CLS method: local 0.1309 vs live 0.000.
- OI-W2b-6 W2-A is not PASS, so the public "exam not named" sentence stays hidden (LD13).
- OI-W2b-7 `exam_link_state` exists in the DB and the zero-link CSV, but is not yet a public surface.

## 6a. PERF line (P8)
Cold-landing JS `/jobs/design` 225.4 KB gz (cap 90 KB, target 30 KB) — BREACH, waived W3-SHELL. Jobs chunk 1,214 B gz; M2 total 6,338 B gz; LCP 1,756 ms vs `/jobs-skeleton` 272 ms.

## 7. Phone links
- Live W2 skeleton: https://c05dda5f.apexiawb.pages.dev/jobs-skeleton
- Live home: https://c05dda5f.apexiawb.pages.dev/

RESOURCE REQUESTS: none.
