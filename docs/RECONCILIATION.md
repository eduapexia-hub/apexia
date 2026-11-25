# RECONCILIATION — rendered, never typed

<!-- generated from docs/RECONCILIATION.tmpl.md + docs/NUMBERS.json by gen_numbers.py (LD12) -->

**Every figure below is a placeholder filled from `docs/NUMBERS.json`.** The template
`docs/RECONCILIATION.tmpl.md` carries no figure of its own. The build test
`app/jobs/_tests/assert-numbers.mjs` fails if this file quotes a key next to a number that
disagrees with the data, and fails if any placeholder is left unfilled.

---

## 1. The research-added rows, and why the ledger said 13

There were **14** rows added by Apexia outside the corpus when W1
began — fifteen before the duplicate was found, because two of them were the same body written
twice: `www.webel.in` and `webel.in`.

| corpus id | host | what it is | verdict |
|---|---|---|---|
| WB-ADD-001 | www.webel.in | a second row for the same corporation | **duplicate — deleted** |
| WB-ADD-002 | ceowestbengal.wb.gov.in | CEO West Bengal | kept |
| WB-ADD-003 … WB-ADD-015 | — | the 13 UDMA development authorities | kept, host still unknown |

**214 corpus + 40 named + 14
research-added = 268 authorities.** The duplicate is counted, not hidden:
`authorities.duplicate_removed` = 1.

## 2. The three universities — found, and one wave late

| body | before W1 | after W1 |
|---|---|---|
| Alipurduar University | host NULL, named-no-URL, no watch row | `alipurduaruniversity.ac.in`, `url_found_by` = x1-pass-a |
| Rabindra Bharati University | same | `rbu.ac.in`, `url_found_by` = x1-pass-a |
| Rani Rashmoni Green University | same | `ranirashmonigreenuniversity.ac.in`, `url_found_by` = x1-pass-a |

Pass A found three university hosts and wrote them to its report; no row was ever updated, so the
database still said "no URL" and the ledger counted two. **Three found, zero applied.** Now the
count is a query: `authorities.named_with_url_found` = 3;
`authorities.named_still_no_url` = 37 still have no URL.

Under LD2 the `origin` stays `named-no-URL` and the addition is carried by `url_found_by` and
`evidence_url`; the ledger total is unchanged at 268.

## 3. Departments and the two link tables

| figure | value | what it counts |
|---|---|---|
| departments | 50 | rows in `jobs.department` |
| department blocks in the corpus | 37 | `Ecosystem__EcosystemC.pdf.txt` Section B |
| added in W1 | 3 | blocks that had no row |
| post → department links | 238 | rows in `jobs.post_department` |
| post → authority links | 380 | rows in `jobs.authority_post` |
| posts with no department link | 132 | of 348 posts |

- **196** was a hand tally in blueprint v0, not a count of anything. Withdrawn in W1.
- **37** is real: the numbered blocks of Section B. Three of them had
  no row and were added as `WB-DEPT-GAP-01…03`.
- **238** is the figure after FX2 restored the link the T9 break lost:
  `accountant` → `urban-development-municipal-affairs-department`. `132`
  posts have no department link, and that number is published rather than folded into a total.

## 4. Exam links — F5

`posts.with_exam_link` = 132 · `posts.without_exam_link` =
216 · sum = 348. `posts.exam_link_rows` =
145 is the link count, larger than the post count because a post can sit on
more than one examination. The "27" that broke the arithmetic was the number of links my X2
heuristic added, not a number of posts.

## 5. Examinations

`exams.corpus_rows` = 56 rows in the two search files; `exams.merged_rows` =
21 absorbed into a group; **35** examinations. The merge list is
enumerated row by row in `apexia_synthesis/RECONCILIATION_C7.md` §1. W2-C carries each source
row's own qualification, age/stage text and post list into `exam_variant`.

## 6. Hosts, and the numbers that never existed

| figure | value | what it counts |
|---|---|---|
| hosts now | 218 | distinct hosts in `jobs.authority` |
| from the corpus | 214 | origin `corpus` |
| added from outside | 4 | `webel.in` and `ceowestbengal.wb.gov.in` |
| named bodies | 40 | origin `named-no-URL` |
| still without a URL | 37 | host is still NULL |

**218 → 214.** Blueprint v0 said 218. Four were line-wrap artefacts of PDF text,
named in `UNIVERSE_RECONCILIATION.md` §2.

**214 → 218.** 214 corpus hosts + 4 added from
outside (`www.webel.in`, later deleted as a duplicate, and `ceowestbengal.wb.gov.in`) +
3 URLs found by Apexia − 1
duplicate = **218**. The identity `identity.watch_one_per_host` holds:
218 hosts, 218 watch rows.

**~45 → 40.** The tilde estimate was quoted as a count; it never was one.

**"219 hosts have no watch target"** — withdrawn. The measurable fact is
`watch.listing_url_missing` = 140: hosts with no listing page recorded.

**"111 vs 108".** `archive.hosts_probed` = 111 hosts were asked of the
Wayback Machine and 111 had a copy; "108" was the size of a crawl
target list, not a database fact. The crawl is `W6-CRAWL`.

## 7. Routes — every state, and every host

FX3 asked for the full table from the database. Every distinct `methods` set, with its count:

| route set | hosts | state named in Blueprint v2 |
|---|---|---|
| direct | 100 | yes |
| archive + browser-link | 89 | yes |
| none-listed | 15 | yes |
| browser-link | 4 | yes |
| reader-relay + archive | 4 | yes |
| legacy-tls + direct | 3 | yes |
| pending-egress | 3 | no — pending-egress (LD14) |
| **total** | **218** | equals `watch.rows` |

`identity.routes_sum_to_watch_rows` adds those sets to **218**, the watch-row count, and
`identity.cadence_sum` adds the cadences to the same number.

| cadence | hosts |
|---|---|
| COOL | 123 |
| none | 44 |
| WARM | 41 |
| HOT | 6 |
| COLD | 4 |
| **total** | **218** |

`legacy-tls`, `reader-relay` and `browser-link` were **not** merged away: they are sets of their
own and appear above with their hosts. Where a set is combined (`["archive","browser-link"]`) the
host is read from the archive and the browser link is how the page was opened for the reader —
both states are named, neither is implied.

`pending-egress` is not a Blueprint v2 state. LD14 adds it, and it is logged in
`BLUEPRINT_V2_ERRATA.md`. In the UI it reads "Listed", never "Watched live".

## 8. Egress facts

216 hosts were put to a Cloudflare Worker and a GitHub runner:
57 answered the Worker, 98 answered the runner,
100 answered either, 116 answered neither. A host
in the last group is the only place where "no route" is a true statement — and only until three
spaced runs say otherwise (`W7-ROUTES`).

## 9. Public files against the database

| file | rows | equals |
|---|---|---|
| `authorities.json` | 268 | `authorities.total` |
| `posts.json` | 321 | `files.posts_json` (listed); `posts.total` is 348 in the database; 27 of them are internal-only (RL1) |
| `exams.json` | 35 | `exams.total` |
| `notices.json` | 7 | `notices.total` |
| `registers.json` | 4 | `registers.total` |
| `search-index.json` | 631 | 631 implied by the data |
| five CSV downloads | 662 | sum of the five |

The old index held 406 entries = 265 +
99 + 35 + 7; the old downloads held
410. The owner's estimate of ~672 was right for a 278-row
authority table; with the duplicate gone the index is 631.

## 10. Contacts — what page was read

| contact state | rows | means |
|---|---|---|
| PUBLISHED | 72 | a phone, email or address was found and is shown |
| PAGE-READ-NONE-FOUND | 25 | a page was read, `read_url` records it, it published nothing |
| NOT-YET-READ | 121 | no contact page read; the page renders nothing |
| NAMED-NO-URL | 50 | the corpus names the body without a URL |

`contacts.read_url_recorded` = 97. Ten rows claimed a page had been
read with no page on record; under LD8 they are NOT-YET-READ, which is why this number is
25 and not 36. Until `W3-CONTACTS` is PASS the public page may not
say "Not published": see `docs/LIVE_CLAIM_AUDIT.md` and FX5.

## 11. Open, with task IDs

| task | what it will do |
|---|---|
| W2-A | exam-link audit; the "exam not named by the corpus" sentence waits for it |
| W2-B | post-junk audit; exports and the index regenerate afterwards |
| W2-C | exam variants carried per source row |
| W2-D | categories, counted and closed |
| W3-SEARCH | index built in the generator; browser latency at 4× throttle |
| W3-CONTACTS | read the pages, then "Not published" may return |
| W6-CRAWL | pass C in batches of 25, resumable |
| W7-ROUTES | three runs, DoH, relay measured from production, HOT reinstatement |
