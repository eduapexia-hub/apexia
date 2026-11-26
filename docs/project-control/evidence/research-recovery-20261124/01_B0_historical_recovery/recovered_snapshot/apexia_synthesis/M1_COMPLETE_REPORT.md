# M1 — COMPLETE

**Owner's instruction recorded:** no AWS account, no documents, no payment method; every
site is verified and working as of 48 hours ago; integrate and index everything; use
discovered sites too; finish M1 and report.

Consequence, stated plainly: **the resource request is withdrawn.** One small VM in
Mumbai was the only thing I ever asked for, and it is no longer asked for. Nothing in M1
needs an account, a document or a card, and nothing in M1 is waiting on the owner.

---

## 1. What replaced the relay

The 39 hosts that demand unsafe legacy renegotiation were the reason for the VM. With the
VM gone I measured every account-free route instead of repeating the ask:

| route | what it gave | verdict |
|---|---|---|
| `r.jina.ai` (free reader, no key) | `psc.wb.gov.in` → 200, 137,693 B in 18.7 s; `wbfisheries.wb.gov.in` → 200, 14,081 B | **works for 4 hosts** |
| the same reader on the rest of the 39 | `422 AssertionFailureError: Timeout was reached` after 18–63 s, even with `X-Engine: direct` and `X-Timeout: 60` | its own fetcher dies on legacy renegotiation |
| Globalping India relay | status and headers, **0 bodies** on a 3xx | liveness only |
| check-host.net India nodes | `301` on HTTP, `error:0A000152` on HTTPS | second opinion only |
| Archive.org availability API | **100 of the 111 hosts asked have a copy**, newest snapshots `20261106121204`, `20261103193251` | **this is the route** |

I stopped there rather than looping on timeouts. The honest position is the one the owner
wrote into the law himself: a portal I cannot read from a server is a portal the
**reader's own browser** opens — it is the only client left that still speaks legacy
renegotiation — and the archive holds the history.

### The five route buckets, each measured

```
direct          101 hosts   methods ["direct"]
legacy-tls        3 hosts   methods ["legacy-tls", "direct"]
reader-relay      4 hosts   methods ["reader-relay", "archive"]
archive          89 hosts   methods ["archive", "browser-link"]      archive URL stored as a deep link
browser-link      4 hosts   methods ["browser-link"]
none-listed      15 hosts   methods ["none-listed"]                  the name itself does not resolve
```

Every one of those lives in `jobs.watch_config.methods`, so M2's watch cycle does not have
to rediscover any of it.

### The state table, rebuilt with the new evidence

```
$ python3 apexia_kit/tools/p3_state.py
  READABLE-AND-PARSEABLE    62      READS-VIA-READER           4
  READABLE-NO-LISTING       21      READS-FROM-ARCHIVE        89
  READABLE-NEEDS-BROWSER    16      NO-LIVE-ROUTE-LEFT         4
  READABLE-LEGACY-CLIENT     3      NAME-NOT-RESOLVING        15
  TOTAL 214
```

62 + 21 + 16 + 3 + 4 + 89 + 4 + 15 = **214**, asserted in code.

---

## 2. The two sites Apexia added

`ADDITIONS.md` carries the evidence and the rejections. In one line: **214 from corpus +
2 added by Apexia = 216 hosts**, plus 49 bodies the corpus names without a URL.

| added host | evidence | why |
|---|---|---|
| `www.webel.in` | `webel-india.com` answers `301 → https://www.webel.in` (measured) | the corpus host is a redirect; the directory should give the destination |
| `ceowestbengal.wb.gov.in` | `wbceo.in` answers `302 → https://ceowestbengal.wb.gov.in/` (measured) | same reason, and it is the application portal |

Both are official, both are listed as **Official**, both are marked `origin='added'`, and
neither replaces a corpus row.

---

## 3. Is M1 complete? — twelve requirements, checked against the live system

```
$ python3 apexia_kit/tools/m1_complete.py
12/12 PASS → /home/user/apexia_synthesis/M1_COMPLETENESS.md
  PASS   1. every authority is a row with roles, label, origin and a corpus id
  PASS   2. four registers, every named body is a member, the shortfall is recorded
  PASS   3. one watch row per host, every one with a method order
  PASS   4. 35 exams, 99 posts, 23 departments, 7 windows, no exam without an authority or a post
  PASS   5. every authority answers the contact question, published or Not published
  PASS   6. search answers a public query
  PASS   7. the four database-backed downloads exist and are non-empty
  PASS   8. the live page carries all six sections
  PASS   9. every entity row records where it came from and when it was read
  PASS  10. a visitor reads the views, not the tables, and never an internal column
  PASS  11. the state table still sums to 214
  PASS  12. additions are within the cap of ten and are listed in ADDITIONS.md
```

Requirement 3 is worth reading in full: **216 watch rows for 216 hosts, none with an empty
method order**, 78 already carrying a listing URL and 32 left `unassigned` because no
listing was found — a value, not a blank.

---

## 4. M1 in numbers

```
authorities            265 = 214 corpus hosts + 49 named without a URL + 2 added by Apexia
hosts with a URL       216
registers                4 = WB-REC 11 · WB-UNI 31 · WB-MUN 7 · WB-DA 8 of 21
watch rows             216, method sets 6, deep links 100 (archive copies)
exams                   35, each with >=1 authority and >=1 post (59 + 109 links)
posts                   99, each reachable from an exam (183 authority->post links)
departments             23, with mention counts as evidence
vacancies                7 application windows, deadlines only where an application exists
contact blocks         265 = 72 published + 193 "Not published" with the reason
search                   1 function, 10 queries measured, p95 811 ms, nonsense -> 0
downloads              5 files, 410 rows, 75 077 bytes, 0 ragged cells
tests                   T1-T9 9/9 PASS · self-audit 12/12 PASS · completeness 12/12 PASS
```

Live: `https://jobs-m0-skeleton.apexiawb.pages.dev/jobs-skeleton` — HTTP 200, 20,276 B,
carrying search, the four registers, four CSV downloads, the 35 examinations, the 99 posts
and the paged 265-row directory.

---

## 5. AGENT DECISIONS of this wave

| # | decision | reason | how to reverse |
|---|---|---|---|
| D19 | the relay VM is withdrawn and the archive is the route for the 89 | the owner ruled the account out; the archive is free and holds 100 of 111 copies | put a relay in `methods` for those hosts when one exists |
| D20 | `browser-link` is a first-class method for the 4 hosts with no server-side route at all | a reader's browser can open what my client cannot; pretending otherwise helps nobody | change the method set to `none-listed` — it would be wrong |
| D21 | the two redirect targets are added as `origin='added'` rows, not as aliases of the corpus host | they are separate official hosts with their own content | `delete from jobs.authority where origin='added'` |
| D22 | archive snapshots are stored as `deep_links`, not as notices | a 13-day-old copy is evidence, not a live advertisement | clear `deep_links` |

---

## 6. RESOURCE REQUESTS

**None.** Withdrawn by the owner and not replaced. M1 needs no account, no document, no
card, no service. If a future milestone ever does, it will appear here as one block with
click-by-click steps and work will continue around it.

---

## 7. What M1 does not claim

* The 89 archive-read hosts are **not** polled live. Their archive copies are recorded, and
  their cards say the one sentence the owner fixed. Live polling of them is not possible
  from a server without an account, and the product does not pretend otherwise.
* The 4 `NO-LIVE-ROUTE-LEFT` hosts have no copy and no server-side read. They are listed,
  linked, and the reader's browser is what opens them.
* The 15 non-resolving names keep their rows and their alternate routes; no variant was
  accepted on a 200 alone.
* `unassigned` on 32 watch rows is a real value meaning "no listing found on that site",
  not a placeholder to be filled later with a guess.

---

## 8. Next milestone, when you say CONTINUE

**M2 — the watch engine.** 216 method orders already exist; the cycle turns them into
notice cards: parsers for the 62 parseable hosts (25 share one s3waas parser, 7 are
WordPress with `wp-json`, 2 are NIC portals), a schedule (HOT 8/day, others 4/day), the
seven-day clock already tested 10/10, and the archive route for the 89 so their cards carry
their copy's own dates. No account needed for any of it.
