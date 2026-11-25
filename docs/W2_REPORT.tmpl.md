# W2 REPORT (R17) — fixes FX1–FX6 and posts W2-A … W2-D

Rendered from `docs/W2_REPORT.tmpl.md` + `docs/NUMBERS.json` (LD12). Every count below is a NUMBERS key.

## 1. Summary
- Posts {{posts.total}} · posts with an exam link {{posts.state_linked}} · exam link rows {{posts.exam_link_rows}} · posts with no exam link {{posts.without_exam_link}}.
- Exam-link states: LINKED {{posts.state_linked}} · NO-EXAM-NAMED {{posts.state_no_exam_named}} · UNRESOLVED {{posts.state_unresolved}}.
- Provenance: WAIVED by lead ruling RL1 — {{provenance.unverified}} of {{provenance.rows}} posts ({{provenance.unverified_pct}} %) unverified against a 5 % bar; the {{provenance.unverified}} UNTRACED posts stay internal-only and never appear in a public file.
- Authorities {{authorities.total}} · registers {{registers.total}} with {{registers.members}} members (11/31/7/21) · departments: count withheld (unreconciled: DB 50, category 46, handover 47; see DATA_FREEZE.md).
- W2 is complete as a report. Open items are listed in section 5; W2-A stays PARTIAL, so the public "exam not named" sentence stays hidden (LD13).

## 2. Task | Verdict | Artefact | Commit
Verdicts for FX1–FX6 and W2-A…W2-D come from `apexia_synthesis/WAVE_STATE.md` and `apexia_synthesis/w2/W2_REPORT.md` (not reconstructed). Commits are from `git log`.

| Task | Verdict | Artefact | Commit |
|---|---|---|---|
| FX1 — W1 evidence re-sent (table, break-its, R13) | PASS | W1 status truth, `apexia_synthesis/W1_STATUS_TRUTH.md` | 62bdb4a, 08011a1 |
| FX2 — the link T9 lost (accountant) + LD11 harness | PASS | `apexia_kit/tools/db_checksum.py`, `t9_restore.py` (workspace) | 6119aea |
| FX3 — full route table + 2 identities | PASS | `docs/RECONCILIATION.md` §7 | 6119aea |
| FX4 — document rendered from a template | PASS | `docs/RECONCILIATION.tmpl.md` | 6119aea |
| FX5 — live-claim audit and suppression (FX5b: last contact claim) | PASS | `docs/LIVE_CLAIM_AUDIT.md` | 6119aea, c039b7e |
| FX6 — performance baseline, budgets, gate | PASS | `docs/PERF_BASELINE.json`, `docs/BUDGETS.md`, `app/jobs/_tests/assert-perf.mjs` | 6119aea |
| W2-A — exam-link audit (116 linked at scan; 9+ links added) | PARTIAL (LD13) | `apexia_synthesis/w2/W2A_EXAM_LINKS.json`, `W2A_VERDICTS.json` | 6119aea |
| W2-A2 — hand-check every zero-link post | PASS with open items | `docs/w2/zero_link_posts.csv` (220 rows), `docs/w2/seeded_quotes.csv` | e6b9a15 … b5c3575, 85e2a7e, 43499d7 |
| W2-B — post junk (4 artefacts deleted) | PASS | `apexia_synthesis/w2/W2B_JUNK.md` | 6119aea |
| W2-B2 — per-post source-line provenance | WAIVED (lead RL1) | `docs/w2/post_provenance.csv` ({{provenance.rows}} rows) | 85e2a7e |
| W2-C — merged examinations (variants) | PASS | `jobs.exam.variants`, `apexia_synthesis/w2/W2_REPORT.md` | 6119aea |
| W2-D — categories sum to authorities | PASS | `apexia_synthesis/w2/W2D_CATEGORIES.md` | 6119aea |
| W2-D2 — remap 18 register members, then delete 9 duplicates | PASS | DB fingerprint 2ec3…→1654…; `w2b_register_fix.py` | 85e2a7e |

## 3. Evidence excerpts
**NUMBERS values, with the query that produced each** (`docs/NUMBERS.json`, `apexia_synthesis/w1/queries.txt`):

| Key | Value | Query |
|---|---|---|
| posts.total | {{posts.total}} | `select count(*) from jobs.post` |
| posts.with_exam_link | {{posts.with_exam_link}} | `select count(distinct post_slug) from jobs.exam_post` (distinct linked posts; equals the LINKED state, {{posts.state_linked}}) |
| posts.without_exam_link | {{posts.without_exam_link}} | posts with no `exam_post` row |
| posts.exam_link_rows | {{posts.exam_link_rows}} | `select count(*) from jobs.exam_post` |
| posts.post_department | {{posts.post_department}} | `select count(*) from jobs.post_department` |
| posts.without_department | {{posts.without_department}} | posts with no `post_department` row |
| authorities.total | {{authorities.total}} | `select count(*) from jobs.authority` |
| posts.departments | withheld | `select count(*) from jobs.department` = 50; not published until reconciled with category 46 and handover 47 |
| files.search_index | {{files.search_index}} | `len(public/data/jobs/search-index.json)` |
| exports.posts_csv / authorities_csv | {{exports.posts_csv}} / {{exports.authorities_csv}} | rows in the CSV exports |
| exports.exams_csv / notices_csv / registers_csv | {{exports.exams_csv}} / {{exports.notices_csv}} / {{exports.registers_csv}} | rows in the CSV exports |
| posts.state_linked / no_exam_named / unresolved | {{posts.state_linked}} / {{posts.state_no_exam_named}} / {{posts.state_unresolved}} | `select count(*) from jobs.post where exam_link_state=…` |
| provenance.rows / unverified / unverified_pct | {{provenance.rows}} / {{provenance.unverified}} / {{provenance.unverified_pct}} % | `docs/w2/post_provenance.csv` |

**Identities (all PASS):** authorities_by_origin, posts_exam_links, authorities_by_contact, watch_one_per_host, search_index, routes_sum_to_watch_rows, cadence_sum, exam_link_states ({{posts.total}} = {{posts.state_linked}} + {{posts.state_no_exam_named}} + {{posts.state_unresolved}}), provenance_rows ({{posts.total}} = {{provenance.rows}}), categories_sum_to_authorities.

**Moves since W1, reconciled line by line:**
- Posts 352 → 348: 4 junk rows deleted (W2-B). They had no exam link and no department: `without_department` 136 → 132 and `search-index` −4.
- Authorities 277 → 268: 9 duplicate register members deleted (FX10). `search-index` 671 → 658 = −9 authorities −4 posts. CSV rows 675 → 662 = −9 −4.
- `post_department` 237 → 238 (FX2 restored `accountant`); `without_department` 137 → 136 (FX2) → 132 (junk).
- Linked posts: 116 at the W2-A scan + 12 evidence-bearing links from that pass + 9 LINK-ADDED in FX8 = 137. Exam-link rows: 129 + 12 + 9 = 150. Without exam link: 236 − 4 − 12 − 9 = 211.
- Categories 19 → 18: the 6 development authorities in `register member (WB-DA)` were reclassified to `development authority`, which already existed. The distinct count drops by one; the sum is still 268.

**FX8 — seeded 25 (R14):** 22 of 25 carry the designation verbatim on the cited line. Three do not (`docs/w2/seeded_quotes.csv`): `group-a-b-c-services…` (AMBIGUOUS, as designed), `assistant-teacher-secondary-school` (first marked NO-EXAM-NAMED in error, now AMBIGUOUS), and `assistant-teacher-classes-ix-x-secondary` (the list names no exam; kept NO-EXAM-NAMED).

**FX9 — WAIVED (lead RL1):** {{provenance.unverified}} of {{provenance.rows}} = {{provenance.unverified_pct}} % against the 5 % bar. The breakdown of these rows is in `docs/w2/untraced_posts.csv`.

## 4. AGENT DECISIONS
- AD-W2-1: five FX8 LINK-ADDED rows demoted to AMBIGUOUS, because the designation is not verbatim on the cited line (D38).
- AD-W2-2: `assistant-teacher-secondary-school` marked NO-EXAM-NAMED in error; moved to AMBIGUOUS in the W2b recheck. Reversal: owner review.
- AD-W2-3: the W2 table now uses WAVE_STATE's FX1–FX6 definitions. The first draft invented them and was corrected.

## 5. Open items
- OI-W2-1 — FX9 provenance WAIVED by RL1 ({{provenance.unverified_pct}} %). No recovery pass; untraced posts stay internal-only.
- OI-W2-2 — W2-A record says 9 links survived; the database holds 12 from that pass (all verbatim today). Owner to correct the W2-A record.
- OI-W2-3 — 25 seeded quotes: 22 verbatim. The NO-EXAM-NAMED bucket ({{posts.state_no_exam_named}}) is only spot-checked.
- OI-W2-4 — W2-A stays PARTIAL, so the "exam not named" sentence stays hidden (LD13).

## 6. PERF (P8)
Cold-landing JS `/jobs/design` {{perf.design_cold_landing_js_gz}} B gz (225.4 KB; cap 90 KB; target 30 KB) — breach, waived to W3-SHELL. LCP `/jobs/design` {{perf.design_lcp_ms}} ms (local build) vs `/jobs-skeleton` {{perf.skeleton_lcp_ms}} ms (local). Live `/jobs-skeleton`: 3,697 B gz JS, LCP 524 ms — see W2B_REPORT.

## 7. Phone links
- Live skeleton (deployment bbd1fe94): https://bbd1fe94.apexiawb.pages.dev/jobs-skeleton.html
- Live home: https://bbd1fe94.apexiawb.pages.dev/

RESOURCE REQUESTS: none.
