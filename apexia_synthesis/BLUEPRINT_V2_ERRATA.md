# BLUEPRINT V2 — ERRATA (LD7)

Blueprint v2 is **not rewritten**. This file lists every sentence in it that a measurement has
since contradicted. Read Blueprint v2 with this file open beside it.

| stale text in Blueprint v2 | the measured value | source |
|---|---|---|
| "216 hosts" (line 92) | **218** hosts | `hosts.total` |
| "265 authority rows" (line 92) | **277** | `authorities.total` |
| "265-row performance" (line 117) | a 352-row posts table and a 277-row directory | `posts.total`, `authorities.total` |
| "99 posts" | **352** posts | `posts.total` |
| search index of 406 entries | **671** entries | `files.search_index` |
| "45 named bodies" | **49** named-no-URL bodies, 46 still without a URL | `authorities.named_no_url` |
| "196 category rows" | withdrawn; **50** departments exist as rows | `posts.departments` |
| "219 hosts have no watch target" | withdrawn; 140 hosts have no listing page recorded | `watch.listing_url_missing` |
| "55 examinations, 38 distinct" | **35** examinations from 56 corpus rows | `exams.total` |
| "12 HOT hosts at 15-minute freshness" | **6** HOT hosts; six were demoted because no production egress resolves them | `watch.hot`, D33 |

Every value above is read from `docs/NUMBERS.json` at generation time. Re-run
`apexia_kit/tools/gen_numbers.py` and this table re-renders.

## E-W2b-1 — cadence on 44 hosts (D36 vs Blueprint v2 §5)

- **v2 §5:** archive-read and quiet bodies are COLD (daily).
- **D36:** 44 hosts have `watch_config.cadence = none` (no schedule) until W7 measures their routes.
- **Resolution (W2b):** keep "no cadence" until W7. `identity.cadence_sum` counts the 44 as an explicit `unscheduled` bucket (sum 218 = 218). Host list with routes: `repo/docs/w2/unscheduled_hosts.md`.
- **Status:** conflict logged; v2 §5 is not changed by this entry. Decision to schedule these hosts belongs to W7.
