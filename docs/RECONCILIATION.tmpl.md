# RECONCILIATION — rendered, never typed

<!-- generated from docs/RECONCILIATION.tmpl.md + docs/NUMBERS.json by gen_numbers.py (LD12) -->

**Every figure below is a placeholder filled from `docs/NUMBERS.json`.** The template
`docs/RECONCILIATION.tmpl.md` carries no figure of its own. The build test
`app/jobs/_tests/assert-numbers.mjs` fails if this file quotes a key next to a number that
disagrees with the data, and fails if any placeholder is left unfilled.

---

## 1. The research-added rows, and why the ledger said 13

There were **{{authorities.research_added}}** rows added by Apexia outside the corpus when W1
began — fifteen before the duplicate was found, because two of them were the same body written
twice: `www.webel.in` and `webel.in`.

| corpus id | host | what it is | verdict |
|---|---|---|---|
| WB-ADD-001 | www.webel.in | a second row for the same corporation | **duplicate — deleted** |
| WB-ADD-002 | ceowestbengal.wb.gov.in | CEO West Bengal | kept |
| WB-ADD-003 … WB-ADD-015 | — | the {{hist.das_added}} UDMA development authorities | kept, host still unknown |

**{{authorities.corpus}} corpus + {{authorities.named_no_url}} named + {{authorities.research_added}}
research-added = {{authorities.total}} authorities.** The duplicate is counted, not hidden:
`authorities.duplicate_removed` = {{authorities.duplicate_removed}}.

## 2. The three universities — found, and one wave late

| body | before W1 | after W1 |
|---|---|---|
| Alipurduar University | host NULL, named-no-URL, no watch row | `alipurduaruniversity.ac.in`, `url_found_by` = x1-pass-a |
| Rabindra Bharati University | same | `rbu.ac.in`, `url_found_by` = x1-pass-a |
| Rani Rashmoni Green University | same | `ranirashmonigreenuniversity.ac.in`, `url_found_by` = x1-pass-a |

Pass A found three university hosts and wrote them to its report; no row was ever updated, so the
database still said "no URL" and the ledger counted two. **Three found, zero applied.** Now the
count is a query: `authorities.named_with_url_found` = {{authorities.named_with_url_found}};
`authorities.named_still_no_url` = {{authorities.named_still_no_url}} still have no URL.

Under LD2 the `origin` stays `named-no-URL` and the addition is carried by `url_found_by` and
`evidence_url`; the ledger total is unchanged at {{authorities.total}}.

## 3. Departments and the two link tables

| figure | value | what it counts |
|---|---|---|
| departments | {{posts.departments}} | rows in `jobs.department` |
| department blocks in the corpus | {{departments.corpus_blocks}} | `Ecosystem__EcosystemC.pdf.txt` Section B |
| added in W1 | {{departments.added_in_w1}} | blocks that had no row |
| post → department links | {{posts.post_department}} | rows in `jobs.post_department` |
| post → authority links | {{posts.authority_post}} | rows in `jobs.authority_post` |
| posts with no department link | {{posts.without_department}} | of {{posts.total}} posts |

- **196** was a hand tally in blueprint v0, not a count of anything. Withdrawn in W1.
- **{{departments.corpus_blocks}}** is real: the numbered blocks of Section B. Three of them had
  no row and were added as `WB-DEPT-GAP-01…03`.
- **{{posts.post_department}}** is the figure after FX2 restored the link the T9 break lost:
  `accountant` → `urban-development-municipal-affairs-department`. `{{posts.without_department}}`
  posts have no department link, and that number is published rather than folded into a total.

## 4. Exam links — F5

`posts.with_exam_link` = {{posts.with_exam_link}} · `posts.without_exam_link` =
{{posts.without_exam_link}} · sum = {{posts.total}}. `posts.exam_link_rows` =
{{posts.exam_link_rows}} is the link count, larger than the post count because a post can sit on
more than one examination. The "27" that broke the arithmetic was the number of links my X2
heuristic added, not a number of posts.

## 5. Examinations

`exams.corpus_rows` = {{exams.corpus_rows}} rows in the two search files; `exams.merged_rows` =
{{exams.merged_rows}} absorbed into a group; **{{exams.total}}** examinations. The merge list is
enumerated row by row in `apexia_synthesis/RECONCILIATION_C7.md` §1. W2-C carries each source
row's own qualification, age/stage text and post list into `exam_variant`.

## 6. Hosts, and the numbers that never existed

| figure | value | what it counts |
|---|---|---|
| hosts now | {{hosts.total}} | distinct hosts in `jobs.authority` |
| from the corpus | {{hosts.corpus}} | origin `corpus` |
| added from outside | {{hosts.added_from_outside}} | `webel.in` and `ceowestbengal.wb.gov.in` |
| named bodies | {{authorities.named_no_url}} | origin `named-no-URL` |
| still without a URL | {{authorities.named_still_no_url}} | host is still NULL |

**218 → 214.** Blueprint v0 said {{hist.hosts_v0}}. Four were line-wrap artefacts of PDF text,
named in `UNIVERSE_RECONCILIATION.md` §2.

**214 → {{hosts.total}}.** {{hosts.corpus}} corpus hosts + {{hosts.added_from_outside}} added from
outside (`www.webel.in`, later deleted as a duplicate, and `ceowestbengal.wb.gov.in`) +
{{authorities.named_with_url_found}} URLs found by Apexia − {{authorities.duplicate_removed}}
duplicate = **{{hosts.total}}**. The identity `identity.watch_one_per_host` holds:
{{hosts.total}} hosts, {{watch.rows}} watch rows.

**~45 → {{authorities.named_no_url}}.** The tilde estimate was quoted as a count; it never was one.

**"219 hosts have no watch target"** — withdrawn. The measurable fact is
`watch.listing_url_missing` = {{watch.listing_url_missing}}: hosts with no listing page recorded.

**"111 vs 108".** `archive.hosts_probed` = {{archive.hosts_probed}} hosts were asked of the
Wayback Machine and {{archive.hosts_with_snapshot}} had a copy; "108" was the size of a crawl
target list, not a database fact. The crawl is `W6-CRAWL`.

## 7. Routes — every state, and every host

FX3 asked for the full table from the database. Every distinct `methods` set, with its count:

{{route_table}}

`identity.routes_sum_to_watch_rows` adds those sets to **{{watch.rows}}**, the watch-row count, and
`identity.cadence_sum` adds the cadences to the same number.

{{cadence_table}}

`legacy-tls`, `reader-relay` and `browser-link` were **not** merged away: they are sets of their
own and appear above with their hosts. Where a set is combined (`["archive","browser-link"]`) the
host is read from the archive and the browser link is how the page was opened for the reader —
both states are named, neither is implied.

`pending-egress` is not a Blueprint v2 state. LD14 adds it, and it is logged in
`BLUEPRINT_V2_ERRATA.md`. In the UI it reads "Listed", never "Watched live".

## 8. Egress facts

{{egress.hosts_measured}} hosts were put to a Cloudflare Worker and a GitHub runner:
{{egress.resolved_worker}} answered the Worker, {{egress.resolved_actions}} answered the runner,
{{egress.resolved_either}} answered either, {{egress.resolved_nowhere}} answered neither. A host
in the last group is the only place where "no route" is a true statement — and only until three
spaced runs say otherwise (`W7-ROUTES`).

## 9. Public files against the database

| file | rows | equals |
|---|---|---|
| `authorities.json` | {{files.authorities_json}} | `authorities.total` |
| `posts.json` | {{files.posts_json}} | `files.posts_json` (listed); `posts.total` is {{posts.total}} in the database; {{provenance.unverified}} of them are internal-only (RL1) |
| `exams.json` | {{files.exams_json}} | `exams.total` |
| `notices.json` | {{files.notices_json}} | `notices.total` |
| `registers.json` | {{files.registers_json}} | `registers.total` |
| `search-index.json` | {{files.search_index}} | {{files.search_index_expected}} implied by the data |
| five CSV downloads | {{exports.rows_total}} | sum of the five |

The old index held {{hist.index_entries}} entries = {{hist.authorities_old}} +
{{hist.posts_old}} + {{hist.exams_old}} + {{hist.notices_old}}; the old downloads held
{{hist.exports_rows}}. The owner's estimate of ~672 was right for a {{hist.authorities_old_plus_one}}-row
authority table; with the duplicate gone the index is {{files.search_index}}.

## 10. Contacts — what page was read

| contact state | rows | means |
|---|---|---|
| PUBLISHED | {{contacts.published}} | a phone, email or address was found and is shown |
| PAGE-READ-NONE-FOUND | {{contacts.page_read_none_found}} | a page was read, `read_url` records it, it published nothing |
| NOT-YET-READ | {{contacts.not_yet_read}} | no contact page read; the page renders nothing |
| NAMED-NO-URL | {{contacts.named_no_url}} | the corpus names the body without a URL |

`contacts.read_url_recorded` = {{contacts.read_url_recorded}}. Ten rows claimed a page had been
read with no page on record; under LD8 they are NOT-YET-READ, which is why this number is
{{contacts.page_read_none_found}} and not 36. Until `W3-CONTACTS` is PASS the public page may not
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
