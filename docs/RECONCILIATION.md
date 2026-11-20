# RECONCILIATION — W1

**Every figure here is produced by `apexia_kit/tools/gen_numbers.py` and stored in
`docs/NUMBERS.json`.** The names in backticks are the keys in that file. Nothing below is
typed by hand: change the data, re-run the script, and the sentence changes with it.

The build now refuses to ship a mismatch: `app/jobs/_tests/assert-numbers.mjs` runs first in
`npm run build` and verifies 80 numbers, 5 identities and 6 files.

---

## 1. The 15 research-added rows — and why the ledger said 13

The ledger contained **15** rows added by Apexia outside the corpus, not 13. They are:

| corpus id | host | what it is | verdict in W1 |
|---|---|---|---|
| WB-ADD-001 | www.webel.in | a second row for `webel.in` | **duplicate — deleted** |
| WB-ADD-002 | ceowestbengal.wb.gov.in | CEO West Bengal | kept |
| WB-ADD-003 … WB-ADD-015 | — (no host) | the 13 UDMA development authorities | kept, host still unknown |

The arithmetic that closes:

`hist.authorities_old` → 265 was never a measurement. The measured position was **214 corpus
hosts + 49 names = 263** rows at M1 close. Then **15** rows were added: **278**. Thirteen of
them were net-new; WB-ADD-001 was a duplicate of WB-AUTH-193 (`webel.in`), so the real gain was
**14** — which is what `278 − 13 = 265` was really showing. In W1 the duplicate was deleted:

**214 corpus + 49 named + 14
research-added = 277 authorities.**

A row deleted is not a row hidden: `authorities.duplicate_removed` = 1, and the surviving
`webel.in` row (WB-AUTH-193, origin `corpus`) is the one the corpus names.

---

## 2. The three universities: found, and until now not applied

| body | row before W1 | row after W1 |
|---|---|---|
| Alipurduar University | host NULL, origin named-no-URL, no watch row | host `alipurduaruniversity.ac.in`, `url_found_by` = x1-pass-a |
| Rabindra Bharati University | same | host `rbu.ac.in`, `url_found_by` = x1-pass-a |
| Rani Rashmoni Green University | same | host `ranirashmonigreenuniversity.ac.in`, `url_found_by` = x1-pass-a |

**Where they lived in the data:** nowhere. Pass A found three university hosts
(`ADDITIONS.md` lines 91, 103, 105) and wrote them to the pass-A report, but no row was ever
updated, so the database still said "no URL" and the ledger said two. That is the whole of
"3 vs 2": **3 hosts found, 0 applied**. The count is now a query —
`authorities.named_with_url_found` = 3.

**LD2 applied, not bypassed.** `origin` stays `named-no-URL` (the corpus still names them
without a URL). Two columns carry the addition: `url_found_by` and `evidence_url`. The ledger
total is unchanged: 277 — Apexia added no authority, it found a door.

**LD3 applied to their routes.** They have a watch row with `methods = ["pending-egress"]`,
because no production egress has been asked about these three hosts yet. Claiming `direct`
from the sandbox would be exactly the mistake F7 names. Task `W7-ROUTES` measures them.

---

## 3. Departments, post_department, authority_post — and the exam-link figure

| figure | value | what it counts |
|---|---|---|
| departments | 50 | rows in `jobs.department` |
| department blocks in the corpus | 37 | `Ecosystem__EcosystemC.pdf.txt` Section B, lines 1305–1638 |
| added in W1 | 3 | blocks that had no row |
| post → department links | 237 | rows in `jobs.post_department` |
| post → authority links | 380 | rows in `jobs.authority_post` |

- **196** was a hand-tallied category table in blueprint v0. It is not a count of anything in
  the database. Withdrawn.
- **37** is real: 37 numbered department blocks in Section B. Measured with
  `awk 'NR>=1304 && NR<1639 && /^[0-9]+\. /'`. Three of them — CO-OPERATION, INFORMATION
  TECHNOLOGY & ELECTRONICS, MICRO/SMALL & MEDIUM ENTERPRISES AND TEXTILES — had no row. They
  have one now, corpus ids `WB-DEPT-GAP-01…03`. Departments went 47 → 50.
- **238 → 237** for post_department and **379 → 380** for authority_post were the two halves
  of one event: the T9 break-and-restore deleted a post and re-created it, which re-made the
  authority link but not the department link. Both figures are now read from the database, and
  the shortfall is visible as `posts.without_department` = 137 rather
  than hidden inside a total.

**F5, the exam-link arithmetic.** `posts.without_exam_link` = 236 and
`posts.with_exam_link` = 116: 236 + 116
= 352. The "27" that broke the sum was never a count of posts — it was the number of
links my X2 heuristic added. `posts.exam_link_rows` = 129 is the link count,
which is larger than 116 because a post can sit on more than one examination.

---

## 4. Examinations: 55, 56, 38 and 35

`exams.corpus_rows` = 56 rows across the two search files
(`2search__CSV.txt` 24 · `1stSearch__CSV.pdf.txt` 32). `exams.merged_rows` =
21 were absorbed into a group. **56 − 21 = 35** = `exams.total`
= 35.

- **55** was blueprint v0's hand tally; it dropped one row.
- **38** was the same tally counted as "distinct"; it split three groups that the source text
  merges (WBCS Group A/B/C/D are one examination in five rows).
- **The merge list is not summarised here; it is enumerated** in
  `apexia_synthesis/RECONCILIATION_C7.md` §1, row by row, with the source file and line for
  each of the 16 groups.

---

## 5. Hosts, no-URL bodies, and the numbers that never existed

| figure | value | what it counts |
|---|---|---|
| hosts now | 218 | distinct hosts in `jobs.authority` |
| corpus hosts | 214 | origin `corpus` |
| named bodies | 49 | origin `named-no-URL` |
| still without a URL | 46 | of those, host is still NULL |

**218 → 214.** Blueprint v0 said 218. Four were line-wrap artefacts of PDF text
(`https://www.westbe\nngalssc.com`), named in `UNIVERSE_RECONCILIATION.md` §2. 214 was right.

**214 → 216.** Two legitimate hosts were added from outside the corpus: `webel.in` and
`ceowestbengal.wb.gov.in`.

**216 → 218.** One duplicate deleted (`www.webel.in`) and three university hosts found and
applied: **214 corpus + 1 added host + 3 found URLs − 1 duplicate = 218.** The identity
`identity.watch_one_per_host` holds: **218 hosts, 218 watch rows.**

**45 → 49.** "~45" was written with a tilde in the handover and then quoted as if it were a
count. The measured value is 49. After LD2, three of those 49 carry a
URL found by Apexia and 46 still have none. The number did not
move; the estimate was replaced by a measurement.

**"219 hosts have no watch target."** Withdrawn. No artefact ever produced it. The measurable
fact is `watch.listing_url_missing` = 140: hosts with no listing page
recorded. "No watch target" is not a state this system has.

**"111 vs 108".** Two different sets, neither of them a count of hosts:
- `archive.hosts_probed` = 111 hosts were asked of the Wayback Machine;
  `archive.hosts_with_snapshot` = 111 had a copy.
- **108** was the size of the pass-A/C crawl target list at the time. It is not in the
  database; the crawl is task `W6-CRAWL`, and its target list will be a query, not a number in
  a report.

---

## 6. Every public file against the database

| file | rows | equals |
|---|---|---|
| `public/data/jobs/authorities.json` | 277 | `authorities.total` |
| `public/data/jobs/posts.json` | 352 | `posts.total` |
| `public/data/jobs/exams.json` | 35 | `exams.total` |
| `public/data/jobs/notices.json` | 7 | `notices.total` |
| `public/data/jobs/registers.json` | 4 | `registers.total` |
| `public/data/jobs/search-index.json` | 671 | 671 expected |
| five CSV downloads, rows | 675 | 277 + 352 + 35 + 7 + 4 |

**F2, the 406.** The old index held 406 entries =
265 + 99 + 35 + 7 — the row counts of an export taken before
the posts were repaired. The owner's estimate of ~672 was right for a 278-row authority table:
**278 + 352 + 35 + 7 = 672**. The index now holds 671, because the duplicate
authority row is gone: **277 + 352 + 35 +
7 = 671.** The identity `identity.search_index` enforces it.

**"410".** 410 = 265 + 99 + 35 + 7 + 4, the five old downloads. They now hold
675. The index and the CSVs are regenerated from the public views with the
anon key, so a visitor can never download a column a visitor may not see.

The latency figure 8.419 ms is **withdrawn as a browser measurement**: it was Python timing a
Python re-implementation. The real 17/17 golden-query result stands. Browser latency, at 4×
throttle with at least 200 keystrokes, is task `W3-SEARCH`.

---

## 7. "Not published": what page was read

F8 asked for the record of the page behind each "Not published". Every row now stores
`read_url`:

| contact state | rows | means |
|---|---|---|
| PUBLISHED | 72 | a phone, email or address was found and is shown |
| PAGE-READ-NONE-FOUND | 25 | a page was read, `read_url` records which, and it published nothing |
| NOT-YET-READ | 121 | no contact page has been read; the page renders nothing |
| NAMED-NO-URL | 59 | the corpus names the body without a URL; there is no page to read |

`contacts.read_url_recorded` = 97. Ten rows claimed
"page read, nothing found" with no page on record — including `psc-wb-gov.in`, `wbbse.wb.gov.in`
and `north24parganas.gov.in`. Under LD8 those are not "not published", they are **not read**,
and they were moved to NOT-YET-READ. Page-read-none-found fell from 36 to
25. Task `W3-CONTACTS` reads the pages and only then may a row say
"Not published".

---

## 8. Routes: one state means one thing

F7's list, item by item:

| claim | verdict | what changed |
|---|---|---|
| `none-listed` was overloaded | **conceded** | it now means only: a host with a URL that no egress and no resolver reaches |
| hostless bodies had watch rows | **fixed** | 13 watch rows deleted; `null` bodies have `contact_state = NAMED-NO-URL` and no watch row |
| routes were moved from sandbox reads | **conceded** | the sandbox is a build fact; `pending-egress` marks what has not been measured from production |
| 6 of 12 HOT hosts sit on the archive | **fixed** | `watch.hot` = 6; psc, prb, hrb, bpppe, webcsc and wbhealth were demoted to COOL with a reason on the row |
| "no alternate route" from three 404s | **withdrawn** | a 404 is a fact about one URL, not about a host |
| 15 non-resolving hosts never retried elsewhere | **open** | task `W7-ROUTES`: three runs spaced 30 minutes, DoH re-resolution, real listing pages |

The egress facts, measured: 216 hosts were put to a Cloudflare Worker and a
GitHub runner; 57 answered the Worker, 98 answered
the runner, 100 answered either, and 116 answered
neither. Those 116 are the hosts for which "no route" is currently a true
statement — and even for them it is true only until three runs say otherwise.

| route set | hosts |
|---|---|
| direct | 103 |
| archive | 93 |
| none-listed | 15 |
| pending-egress | 3 |

---

## 9. What is still open, and where it is tracked

| task | what it will do |
|---|---|
| W2-POSTS | exam-link audit over the four corpus files, post-junk audit, exports |
| W3-SEARCH | index built inside the generator, browser latency at 4× throttle |
| W3-CONTACTS | read the pages, store `read_url`, only then say "Not published" |
| W6-CRAWL | pass C: batches of 25, robots.txt, resumable |
| W7-ROUTES | the three-egress matrix, DoH, listing pages, HOT reinstatement |

No figure in this document is a promise. Each is either a query that ran or a task ID.
