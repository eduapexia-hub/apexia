# F1 requirement-by-requirement verification

Checked 2026-11-20 against `apexia_synthesis/LEAD_ORDERS_RESET` (F1 task list, lines 195–235; RL1–RL3, RL8).
Data state: `0563cda` (F1 data), `1308b25` (F1 evidence), tag `data-freeze-v1` → `0563cda`.

| # | Requirement (RESET F1) | Evidence | Result |
|---|---|---|---|
| 1a | RL1: 27 untraced posts stay internal-only, in no public file | Exact-token scan of all 681 files under `public/` for the 27 slugs in `docs/w2/untraced_posts.csv`: 0 hits. `posts.json` 321 rows; `search-index.json` 631; `relations.json` has no untraced slug (the two "…-officers" matches are published posts, not the untraced `…-officer` slugs). | PASS |
| 1b | RL2: K1 live LCP closed | `docs/DATA_FREEZE.md` (waivers): CLOSED under the 1.0 s budget; `docs/f1/PERF_F1.json` LCP 461 ms on `0563cda`. | PASS |
| 1c | RL3: regenerate `docs/w2/zero_link_posts.csv` from the database (216 rows); re-render `docs/W2_REPORT.md` | CSV 216 data rows (equals `posts.without_exam_link` 216 in `NUMBERS.json`). `W2_REPORT.md` re-rendered; its ledger line corrected to 216 in M2B close-out. | PASS |
| 1d | RL8: write `DATA_FREEZE.md` (NUMBERS values + git tag) | `docs/DATA_FREEZE.md`: every number is a `NUMBERS.json` key; tag `data-freeze-v1` exists (annotated) on `0563cda`, pushed. The stale "NOT TAGGED" status was corrected in M2B close-out. | PASS |
| 1e | Close the old board | `apexia_synthesis/BACKLOG.md` holds the RL7 line; the M0 board was superseded by the F1 report. | PASS (see note) |
| 2 | `apexia_kit/tools/display_ready.py` → `docs/DISPLAY_READY.md`; per authority, exam, post: filled vs empty; counts only, one table per entity | `docs/DISPLAY_READY.md` has three tables (authorities n=268, exams n=35, posts n=321). Recounted independently from `public/data/jobs/*.json`: all counts match (for example, authority `phone` 47, `email` 46, `address` 30; post `group_code` 91, `department_slug` 202). | PASS |
| 3 | Conducts split: rule paragraph; CSV of conducting sites and of publishes-only sites; identity conducts + not = 268; named-no-URL classified as "named; official site not provided" | `docs/f1/CONDUCTS_RULE.md` (rule paragraph); `conducts_only.csv` 28; `publishes_only.csv` 240; `conducts_split.csv` 268 rows; 28 + 240 = 268 (`identity.authorities_by_origin` and the build's `conducts + publishes-only` assertion). Named-no-URL: 37 rows flagged `named_no_url = yes`, now labelled "named; official site not provided" in the `label` column (M2B close-out). | PASS |
| 4 | Syllabus completeness for the 35 exams in 2 batches (25 + 10): stages, subjects per stage, topics present or missing; fill only from the 20 corpus files; file:line internal | `docs/f1/syllabus_completeness.csv`: 35 rows, batch 1 = 25, batch 2 = 10 (batch column added in M2B close-out). Per exam: stages, subject groups, per-stage subject check (17 PASS, 18 PARTIAL), topics MISSING for 35 of 35. Corpus file:line references are kept out of the repo. The working copy's blanket "PASS subjects" status was checked and rejected: it contradicts the per-stage check for 18 exams. | PASS (topics 0/35 recorded as missing, not invented) |
| 5 | Regenerate public data and search index; every identity green; tag `data-freeze-v1`; R13 for the push | `assert-numbers` PASS (136 numbers, 10 identities, 6 files agree); tag created on `0563cda`; push verified on the remote (`refs/heads/jobs/m0-skeleton` at `06e2d4b` contains F1). R13 for the F1 deployment: `532f4520` at `0563cda`. | PASS |

## Recorded, non-blocking
- The conduct counts 28 and 240 are not `NUMBERS.json` keys, so the NUMBERS identity check does not cover them. The build asserts `conducts + publishes-only = authorities total` on every run, which is the check in force. Adding keys would change the frozen F1 output, so this stays recorded.
- Department count is withheld (database 50, category 46, handover 47). It is not published (`DEPTS_PUBLISHED=false`).
- Syllabus topics: no topic field in `exams.json`; 0 of 35 exams have topics. Recorded as missing; no Syllabus work started.

## Verdict
Every F1 requirement above has evidence checked in this session. No requirement is missing.

**F1 CONTINUE — OWNER AUTHORISED, EVIDENCE VERIFIED**
