# APEXIA · JOBS — THE FULL HANDOVER
### From the first blueprint to this minute: every change, every reason, every number

**Written:** 2026-11-20 · **For:** the owner, and for any engineer or reviewer who has to
pick this up cold · **Rule of the document:** no claim without the file that proves it.

---

## 0. Read this first — the 60-second version

We are building **one section of Apexia: Jobs** — every West Bengal government recruitment,
from every official body, with the syllabus attached and the candidate's own path through it.

The work has gone through **five states**, and this document walks them in order:

| # | state | what changed | why |
|---|---|---|---|
| 1 | **Blueprint v0** — one long ladder, M1→M9 | the first plan: data, tokens, hub, routes, two watchdog tiers, learning hand-off, PWA, QA | it was written from the corpus, before a single page was built |
| 2 | **M0 — walking skeleton** | one notice travelled page → parser → database → public card | prove the pipe before filling it |
| 3 | **M1 — data foundation** | 214→216 hosts, 35 exams, 99 posts, registers, watch routes, search, CSV, tests | the corpus became a database |
| 4 | **the owner's corrections** | design system before engine · life engine is M3 · no cap on research additions · honest states · a fresh blueprint | the owner read the result and corrected the order of work |
| 5 | **Blueprint v2 + the M2 wave** | M2 = design system, M3 = life engine, engine M5–M7 · X1–X13 all run · M2a built and deployed | this wave |

**Where it stands right now:** M0 and M1 closed (M1 as a **conditional pass**), the blueprint
rewritten, **11 of 13 X items closed**, one partial (X9), one unfinished (X1's crawl), and
**M2a — design tokens and primitives — built, tested, committed and live** at
`jobs-m0-skeleton.apexiawb.pages.dev/jobs/design`.

**What is next:** M2b (composites, gallery, twelve exit tests) — only on the word **CONTINUE**.

---

## 1. The brief, as it arrived — and how it changed

The owner's requirements did not arrive in one message. They arrived in four waves, and each
wave left marks on the plan. This is the history in the owner's own terms.

### 1.1 The original brief (before M0)

> Build the Jobs section of Apexia: every West Bengal government job, every authority, every
> exam, every post, every open window — linked to the page that published it — with the
> syllabus and the learning attached. It must look like a ₹500-crore product. Do not invent
> anything. Never ask the owner to verify a site.

Concretely, at that stage the corpus supplied:

* **20 corpus files** across five source documents (site lists, exam directories, an
  ecosystem report in three sections, register volumes 3/4/5).
* **218 unique hosts** claimed, **55 exam rows**, Group A/B/C post tables.
* A set of brand rules: gold `#FFC400`, cream `#FFFDF5`, ink `#451A03`, amber800 `#92400E`;
  no webfonts, no icon libraries, no animation libraries, no CSS-in-JS runtime; a 90 KB gzip
  JavaScript budget for Jobs.

### 1.2 The standing constraints (they never changed, and they shaped every decision)

1. **No account that needs a government ID, a card, or personal documents.** No VM, no AWS,
   no Oracle. The owner will never ask again and I will never ask again.
2. **The owner verified every corpus site.** Never question it publicly; never ask the owner
   to test or check anything; "no response" is my engineering problem, not theirs.
3. **No trust tiers, no "verified" badge, no "unverified/unknown/dead/down" wording.** A
   corpus site is *Official*, always. Freshness is stated in words, never as a date of update.
4. **No "etc.", no "for brevity", no "similar for the rest".** Enumerate. Batches of 25 with
   checkpoints. A PASS needs an artefact, and I do not grade myself.
5. **Append a new wave to the handover; never rewrite an earlier part.**
6. **Do not re-plan aloud. Do the work.** If something cannot be done as specified, say
   exactly what and why, then do the closest strong version.

---

## 2. The corpus and the laws

### 2.1 What the corpus is

| document | what it gives | how it was used |
|---|---|---|
| Website lists (1stSearch, 2search) | host names, some URLs, categories | the universe of bodies |
| Exam directories (CSV, PDF, MD) | 56 exam rows → 35 distinct | the exam backbone |
| Ecosystem A/B/C | organisation blocks, department-wise post lists, three Group A/B/C post **tables** | the post and department truth |
| Register volumes 3, 4, 5 | state universities, municipal corporations, development authorities, core recruitment authorities | the four registers |

**20 of 20 corpus files were read** (`CORPUS_COVERAGE.md`). Nothing was skipped, and every
row in the database carries `source_file` naming the file it came from.

### 2.2 The Universe Law (U1–U7, U4 as amended by the owner to U4-R)

* **U1** every corpus site is official as declared; never doubted in public.
* **U2** the universe is what the files contain **after normalisation** — `www.x` is `x`.
* **U3** a body named without a URL gets a row now; its URL is searched for, never invented.
* **U4-R (rewritten by the owner)** **no cap** on research additions. An addition requires
  all three: **(a)** an official domain (`gov.in` / `nic.in` / `wb.gov.in` / `ac.in` /
  `edu.in`) or a domain linked from an already-listed official page; **(b)** the P2 content
  test — the page reads as that West Bengal body, not parked, not foreign, not unrelated;
  **(c)** recruitment / exam / notice / career relevance. Evidence URL and test result are
  stored per addition. Counts always read **"N from the corpus + M added by Apexia"**.
* **U5** every corpus host shows as **Official**; no tier, no confidence, no cross-check badge.
* **U6** additions are reported separately, never blended into corpus counts.
* **U7** "cannot read it from here" is never doubt. The only sentence allowed is *"Apexia could
  not read this portal today. Open the official site."*

### 2.3 The Owner Delegation Law (O1–O7)

O1 the owner's verification stands · O2 zero verification requests to the owner · O3 an
unreachable host is my problem, never a downgrade · O4 I decide and log **AGENT DECISION
(owner reviews at final audit)** with a reason and a reversal · O5 only credentials I cannot
create go in one `RESOURCE REQUESTS` block, ≤10 steps, never blocking · O6 the old "probe
kit" for the owner is retired · O7 every corpus host is listed as official; reachability only
changes the freshness sentence.

---

## 3. Blueprint v0 — what was originally planned

File: `apexia_synthesis/05_GRAND_BLUEPRINT_JOBS.md` (405 lines, still in the workspace,
never edited).

### 3.1 The v0 ladder

| M | v0 said | exit test |
|---|---|---|
| M1 | Data foundation: 218 authorities + 55 exams + Group A/B/C posts + a 26-field vacancy schema | build fails on any incomplete record |
| M2 | Design tokens & components in gold/cream; `.btn/.chip/.tag/.input`; status shapes; role **/trust/** health badges; 16-icon set | contrast AA; greyscale-legible statuses |
| M3 | `/jobs` hub, three shelves, sticky shelf-switcher, unified search | 218 rows at 60 fps on 4× CPU throttle |
| M4 | Detail routes: vacancy · authority · exam · policy · saved · offline · not-found | static params cover every slug; zero 404 |
| M5 | Watchdog Tier 1: Worker + Cron + Supabase + publish gate | a real notice appears live within 15 min, unattended |
| M6 | Watchdog Tier 2: hourly Actions audit + news wire | corroboration counts populate |
| M7 | Learning hand-off: `examSlug → syllabusEngineSlug` | every exam shows "Study this now" or an explicit "not mapped yet" |
| M8 | PWA, offline sheet, saved items | cold offline read |
| M9 | QA: axe, Lighthouse, screenshots, then push to Pages | all budgets met on the live URL |

### 3.2 What was wrong in v0 — four assumptions the measurements later killed

| # | v0 assumed | reality | how it was fixed |
|---|---|---|---|
| 1 | **218 hosts**, all reachable | 20+ hosts are legacy-TLS, 15 do not resolve at all, 89 are only readable from the archive | the **route ladder** — six method sets, 216 hosts, every one with a reason (M1) |
| 2 | **55 exams, 99 posts** from the directories | 56 rows → **35** distinct exams; the 99 posts came from a search-result column, not a table | exams deduped in M1b; posts re-derived from the real tables in **X2** → **352** |
| 3 | a **trust/tier badge** was acceptable | U5 forbids it: no tier, no "verified", no doubt about a corpus site | removed from the component list; only role, "Retired domain", and source health **in words** |
| 4 | the engine could be **M5–M6** and "first to publish in 15 min" | a scheduled Worker cannot poll 216 hosts inside free-tier limits, and 89 of them cannot be polled at all | cadence became **data** (HOT 15 min · WARM 60 · COOL 6 h · COLD daily) with an honest **watched-live vs listed** split |

---

## 4. What M0 and M1 actually measured

This section exists because the plan was corrected by measurement, not by opinion.

### 4.1 M0 — the walking skeleton (closed, accepted)

One notice travelled **page → parser → database → public read → card**, and the page went
live. Everything after this was widening that pipe rather than inventing a new one.

### 4.2 M1a — the universe and the watch configuration (closed)

* 214 corpus hosts + 2 redirect targets measured; the "263 / 265 / 218" family of numbers
  reconciled into one table.
* **Four registers** written, with the shortfall kept visible rather than hidden
  (`register.total` vs members).
* **State table** per host: parseable 62 · no-listing 21 · needs-browser 16 · reader 4 ·
  archive 89 · no-live-route 4 · legacy-client 3 · name-not-resolving 15.
* A **temporary Cloudflare Worker** (the "C4 probe") measured a second egress; it was deleted
  and the deletion logged (`PROBE_WORKER_LOG.md`).

### 4.3 M1b — the data foundation (closed)

* 56 exam rows → **35 canonical exams**, stages carried verbatim.
* **99 posts** (later proven wrong by X2), 23 departments, **7 "vacancies"** (later proven to
  be 4 windows + 2 panels + 1 cancellation), contact blocks for every authority, a search
  function, and 5 CSV downloads.
* Nine tests written and passed (T1–T9) — later **replaced** by the owner's exit tests (X4),
  because tests I write to grade my own work are weaker than tests the owner defines.

### 4.4 M1 close — the relay was withdrawn, the archive took its place (closed)

The reader relay (`r.jina.ai`) read 4 hosts and timed out on the legacy-TLS ones. The Wayback
Availability API answered for **100 of 111** unreadable hosts, newest snapshot 2026-11-06.
So the relay was **withdrawn as the primary route** and archive became the documented route
for 89 hosts. Two additions were made with evidence (`ceowestbengal.wb.gov.in` from a measured
302; `www.webel.in` — **later removed as a U2 duplicate**, see §5).

M1 closed at: 265 authorities · 35 exams · 99 posts · 23 departments · 7 vacancies · 12/12
completeness checks · 9/9 tests · deployed.

---

## 5. The owner's corrections — every one, and what it changed

This is the heart of the document: **what the owner said, what I had wrong, what I did.**

| # | the owner's correction | what I had wrong | what changed | artefact |
|---|---|---|---|---|
| C1 | **M1 is a conditional PASS**: X1–X13 must close before any M2 code | I had closed M1 and moved on | a 13-item rework list was created and worked in order | this wave, §7 |
| C2 | **M2 is the design system, not the engine** | the working plan after M1 said "M2 — the watch engine" | M2 split into **M2a tokens/primitives** and **M2b composites/gallery**; engine moved to **M5–M7**; its measurements pulled forward into **X9** because they change the data | `MASTER_BLUEPRINT_JOBS_v2.md` |
| C3 | **the life engine is M3**, and the blueprint must be rewritten in that order | v0 put design at M2/M3 and the learning hand-off at M7 | **M3 = Life Engine** (profile, eligibility, journey, calendar), M4 = the section built, M5–M7 = engine, M8 = scale-out | `MASTER_BLUEPRINT_JOBS_v2.md` §3 |
| C4 | **U4-R: no cap** on research additions; verify them myself against three tests | U4 had a cap of ten, and `m1_complete.py` had a *"cap of ten"* check | the check was **deleted**, replaced by the three U4-R tests; `origin='research-added'` is now a real column value with a widened constraint; **13** authorities were added under it | `ADDITIONS.md`, X1 |
| C5 | **`www.webel.in` is a duplicate** of `webel.in` under U2 normalisation — remove it, don't argue | I had added it as a redirect target | removed; the corpus row kept; the removal is logged instead of defended | `ADDITIONS.md` |
| C6 | **vacancy ≠ notice**: "7 vacancies" contains three that are not | I called every notice-with-a-date a vacancy | each row classified: **4 application windows, 2 panels, 1 cancellation**; `deadline` nulled on non-windows; notices linked by memo number; the AYUSH cancellation's unseen parent recorded as **`parent-not-yet-seen`** | X3 |
| C7 | **posts must come from the real tables**, with departments and authorities | 99 posts came from a search CSV column; departments were mostly NULL; D16 said "the corpus states no departments" | the **115 = 15 A + 15 B + 85 C** row counts were extracted from the three group tables; **352 posts**, 216 with a department, 237 post↔department links, 380 authority↔post links; **D16 overturned** | X2 |
| C8 | **my nine checks are not the exit tests** — D11 reversed; the owner's T1–T9 stand | I had defined T1–T9 myself | the owner's exit suite was implemented — ledger arithmetic, orphan counts, seven relation queries, byte-identical generator, hard-typed-number lint, migration+rollback, independent counts, status clock, **break-it** — and it **passes 9/9** | `X4_EXIT_TESTS.md` |
| C9 | **real corpus IDs** (`WB-REC/UNI/MUN/DA`) belong in `corpus_id`; D7 corrected | every row had a minted `WB-AUTH-`/`WB-NAME-` number | **31 real ids restored**, 6 claims left unmapped with reasons, **8 collisions that exist inside the corpus itself** reported | `X5_CORPUS_IDS.csv` |
| C10 | **registers must be complete**, and say whether the 6 specialised universities are inside the 31 | the WB-DA register had 8 of 21 | **21/21** after X1; the specialised universities are declared **outside** the 31, on the corpus's own words | X1, X6 |
| C11 | **contacts need four states**; "Not published" only where a page was read; D13 corrected | every authority carried a contact block saying published true/false | four states as a column: **72 published · 36 page-read-none-found · 108 not-yet-read · 62 named-no-url**; no negative claim about an unread page | X7 |
| C12 | **search must be measured against golden queries defined first**, in Bengali too, client-side, <16 ms | search was a server function with no golden set | 17 golden queries written first, **17/17 hold**, **8.4 ms per keystroke** over 406 entries; two real gaps found and fixed (no aliases, no Bengali route) | `X8_SEARCH.md` |
| C13 | **engine truth may only be measured** — production egress for *all* hosts, route ladders, no proxies, no CAPTCHA solving | I had made claims from a single sandbox | two-egress map for **all 216 hosts** (Worker + GitHub Actions), HOT ladder measured, archive coverage counted, **two of my old claims retracted**, four measurements declared missing rather than implied | X9 |
| C14 | **watch methods before/after, with a reason per move**, and 263/265/later in one table | the move history was scattered | six method sets **101/3/4/89/4/15**, plus 13 new; **263 → 265 → 278** reconciled in one line | X10 |
| C15 | **C4 closed**, secret scan over the full history, one optional relay line | C4 was open; history unscanned | Worker deleted (`scripts remaining: []`); **gitleaks over 383 commits**, 20 findings, **no service key**, 17 false positives classified | X11, X12, X13 |
| C16 | **the Jobs design must be premium, token-locked, and built in the real app** | design existed only as a plan | M2a shipped in the Next app: tokens, primitives, 10 shaped status pills, contrast and greyscale artefacts, 5,178 B gzip CSS | `M2A_CHECKS.md` |

---

## 6. Blueprint v2 — the corrected plan

File: `apexia_synthesis/MASTER_BLUEPRINT_JOBS_v2.md`.

### 6.1 The three ladders side by side

| v0 (original) | v0.5 (working plan after M1) | **v2 (current)** |
|---|---|---|
| M1 data foundation | M1 data foundation ✅ | **M1 data foundation ✅ (conditional pass)** |
| M2 tokens & components | **M2 the watch engine** | **M2 design system** — M2a tokens/primitives ✅, M2b composites/gallery |
| M3 hub + shelves + search | M3 engine parsers | **M3 the Life Engine** (profile, eligibility, journey, calendar) |
| M4 detail routes | M4 the section | **M4 the Jobs section, built** on M2 components over M1 data |
| M5 watchdog tier 1 | M5 scheduling | **M5 engine part 1: readers** |
| M6 watchdog tier 2 | M6 dedupe/state | **M6 engine part 2: the machine** |
| M7 learning hand-off | M7 polish | **M7 engine hardening and truth** |
| M8 PWA/offline | M8 launch | **M8 scale-out and launch** |
| M9 QA | — | (absorbed into M2-T1…T12, M4 and M8 gates) |

### 6.2 Why the life engine is M3 (the owner's argument, adopted)

The candidate, not the directory, is the unit of the product. A directory answers "what
exists"; the life engine answers **"what can *you* do, this month, with your qualifications"**.
That answer needs the data (M1) and the interface (M2) first — and the engine that *watches*
sites only matters once there is something worth watching. Putting the scraper at M2 would
have produced a fast pipe feeding an interface nobody had designed yet.

### 6.3 What M3 will actually contain

* A candidate profile **with no account**: age, qualification, category, district, gender,
  ex-serviceman/PH flags — stored locally (IndexedDB/localStorage), exportable as JSON. No
  login, no email, **zero PII on the server**.
* **The eligibility engine**: for each of the 35 exams and 352 posts, answer *can this
  candidate apply*, cite the rule from the corpus, and print the reason ("age 18–40 on
  01.01.2026; you are 41").
* **The journey spine**: Discover → Qualify → Prepare → Apply → Admit → Result → Next step.
* **The calendar**: every published date becomes an event; "closes in 7 days", "result
  awaited" — built only from published dates.
* **Syllabus hooks** so "what is asked" and "what is open" sit on one screen.

Exit: a candidate with a profile gets a ranked, explained list of exams they can apply for
today, each with the official link and the sentence that justifies the judgement.

---

## 7. The M2 wave — X1 to X13, one line each, with the surprise

| item | outcome | the surprise / correction found while doing it |
|---|---|---|
| **X1** discovery | **pass B closed**: 13 UDMA development authorities added on archive evidence → WB-DA **21/21**. Pass A ran all 49: **3 hosts resolved, 46 with a recorded reason**. Pass C **open** | host guessing cannot find contracted domains (`caluniv.ac.in`); the fix is to read the page that lists them, not to guess harder. Search engines were unusable: DuckDuckGo 202 challenge, Mojeek 403 |
| **X2** posts from tables | **115 = 15 A + 15 B + 85 C** is a *row count* of the corpus tables, not an estimate; **352 posts**; 10 raw rows prove departments are stated | **D16 was simply wrong** — the corpus does state departments (73 of 115 rows). Also: "190 authority_post built vs 183 loaded" was **7 duplicate rows inside my own generator**, not 7 losses |
| **X3** vacancy ≠ notice | 4 windows · 2 panels · 1 cancellation; deadlines nulled on non-windows; 7 memo links; AYUSH 5863 `parent-not-yet-seen` | three `exposure probe` test rows had leaked into `job_notices` — removed |
| **X4** exit tests | **9/9 PASS**, including three deliberate breaks that each failed a check | two real defects surfaced: `0002_rollback.sql` could not drop two columns (dependent views), and **two panels carried application deadlines** |
| **X5** corpus ids | 31 real ids restored; 6 unmapped; **8 collisions inside the corpus** | the corpus reuses `WB-REC-007` for two different bodies in two different volumes |
| **X6** registers | 11/11 · 31/31 · 7/7 · **21/21** | the corpus says the **6 specialised universities are outside the 31** — so they are declared a gap, not folded into a number |
| **X7** contacts | 72 / 36 / 108 / 62 | "Not published" is only legal where a page was actually read |
| **X8** search | 17/17 golden queries, 8.4 ms/keystroke | the index had **no aliases and no Bengali path** — `wbssc`, `anganwadi`, `si` and all five Bengali queries failed until fixed |
| **X9** engine truth | full two-egress map for 216 hosts; HOT ladder; archive 100/111; cadence set; **two old claims retracted** | Cloudflare: 57 OK / 63×522 / 73 unreachable; Actions: 92 OK / 91 no-TCP / 15 no-DNS — the same host behaves differently per egress, so "down" is never a fact about a site |
| **X10** watch methods | 101 / 3 / 4 / 89 / 4 / 15 (+13) | **263 → 265 → 278** reconciled: source sheet → +2 redirect targets → +13 UDMA authorities |
| **X11** C4 | **closed** — Worker deleted, `scripts remaining: []` | — |
| **X12** secrets | 383 commits, 20 findings, **no service key** | 17 of 20 were false positives (`lessonKey` strings, minified bundles); the one JWT is a publishable anon key |
| **X13** relay | one optional line, in RESOURCE REQUESTS only | — |
| **M2a** design | tokens + primitives in the real app, **all checks PASS** | Next forbids global CSS import from a page; the repo's frozen-lesson lock covers `components/` — both cost a build (see §8) |

Full evidence: `apexia_synthesis/M2_WAVE_X1_X13.md`, `X4_EXIT_TESTS.md`, `M2A_CHECKS.md`,
`X8_SEARCH.md`, `X5_CORPUS_IDS.csv`, `ADDITIONS.md`, `tests/X4_T*.md`.

---

## 8. The deployment incident (told in full, because it is how the work is done)

While finishing M2a I pushed to `jobs/m0-skeleton`. The site stayed stale — still showing 265
authorities and "99 posts". I checked rather than assumed, and found:

1. `4769ac7` → **preview build failure**. First cause: `React.ButtonHTMLAttributes` used
   without importing React types.
2. `031f7a3` → **build failure again**. Second cause, found by reading the build log rather
   than guessing: **Next.js does not allow a global stylesheet import from a page** — it must
   come from a layout.
3. `64ee401` → **deploy success**. Third cause, also from the log:
   `scripts/assert-preserved-lesson-source.mjs` — the repo has a **frozen-lesson source lock**
   covering `app/learn`, `components/` and `lib/`. My new `components/jobs/design/…` file
   tripped it. Moved under `app/jobs/design/`, out of the locked roots.

**Result:** deployment `c13c09b8` live on `64ee401` — `/jobs-skeleton` 200 (20,267 B, no
"99 posts" text), `/jobs/design` 200 (16,792 B), `authorities.json` **278**, `posts.json`
**352**.

The lesson recorded for the team: **a green push is not a deployed page**; the deployment API
and the live bytes are the only proof.

---

## 9. Current state — the exact numbers, today

### 9.1 Database (Supabase project, schema `jobs`)

| entity | rows | note |
|---|---|---|
| authorities | **278** | = 214 corpus + 49 named-no-URL + 15 research-added |
| …with a host | 216 | |
| watch config | 229 | six method sets + 13 new none-listed |
| posts | **352** | 15 A + 15 B + 83 C + 1 legacy D + 238 ungrouped |
| post ↔ department | 237 | across 47 department rows |
| authority ↔ post | 380 | |
| exam ↔ post | 129 | 27 linked by the table's own "Examination" cell |
| exams | 35 | stages verbatim |
| exam ↔ authority | 59 | |
| notices | 7 | 6 real + 1 cancellation, all with slugs and `WB-NOTICE-nnn` |
| vacancies | 7 | **4 windows + 2 panels + 1 cancellation** |
| notice ↔ vacancy | 7 | linked by memo number |
| registers | 4 | WB-REC 11 · WB-UNI 31 · WB-MUN 7 · WB-DA 21 = 70 members |

Contact states: **72 published · 36 page-read-none-found · 108 not-yet-read · 62 named-no-url**.

### 9.2 Public artefacts and the live site

| artefact | state |
|---|---|
| `jobs-skeleton` page | live, 200, 20,267 B — search, registers, downloads, 35 exams, 352 posts, 278-row directory |
| `/jobs/design` | live, 200, 16,792 B — the M2a primitives page |
| `public/data/jobs/*.json` | 278 / 352 / 35 / 7 — **equal to the database**, verified in X4-T7 |
| `public/data/jobs/search-index.json` | 406 entries, 123 with aliases |
| CSV downloads | 5 files, byte-identical across runs |
| exports | 410 → now 278/352/35/7/4 rows, 0 ragged |

### 9.3 Design system (M2a)

Locked palette · 8-pt spacing · type scale from 12 px · radii · hairlines · restrained warm
shadows · system font stack + Bengali fallback (`Noto Sans Bengali, Nirmala UI, Kohinoor
Bangla, Bangla Sangam MN, Siyam Rupali`) · tabular numerals · motion 120/160/200 ms on
transform and opacity only, `prefers-reduced-motion` respected · breakpoints 360/390/768/1024/1280 ·
44 px targets · `.btn` ×5 variants ×7 states · `.chip` · `.tag` · `.input` · `.card` · links ·
**10 status pills, each with its own shape** so they survive greyscale · 3 badges (role,
"Retired domain", source health **in words**) · **no trust badge (U5)** · 16-symbol SVG
sprite, 734 B gzip · CSS 5,178 B gzip · **zero JavaScript added**.

---

## 10. Decision register

Every decision is reversible in one line. **D1–D22** live in earlier documents (indexed here);
**D23–D30** are this wave's.

| # | decision | status today |
|---|---|---|
| D1–D10 | M1a: variant must match content; `TLS_PROBLEM` retired; the 39 get `plain-http`; named bodies are first-class rows; `snapshot_at` internal only; `register.total` keeps the shortfall; corpus ids minted; the probe was rebuilt; check-host is a second opinion; constraints widened | D2, D3, D4, D5, D6 stand · **D7 corrected by X5** · D8, D9, D10 stand |
| D11–D18 | M1b: my T1–T9; `security definer` search; contact block with a published flag; preview-only deploy; posts merge spellings; no invented post→department; placeholder emails dropped; CSV cells never carry a newline | **D11 reversed by the owner (C8)** · **D13 corrected by X7 (C11)** · **D16 overturned by X2 (C7)** · D12, D14, D15, D17, D18 stand |
| D19–D22 | M1 close: relay withdrawn; `browser-link` is a real method; redirect targets are additions; archive snapshots are deep links, never notices | stand |
| **D23** | post set = 276 corpus-defined posts merged onto the old rows; debris dropped, not kept | this wave |
| **D24** | `origin='added'` renamed `research-added`, constraint widened | this wave (U4-R) |
| **D25** | 42 group-table posts keep **no** department (cell says "Multiple" or is blank) | this wave |
| **D26** | 236 posts carry no exam link; the page says "exam not named by the corpus" | this wave |
| **D27** | six corpus-id claims unmapped; eight collisions reported, not resolved by fiat | this wave |
| **D28** | the 6 specialised universities are **outside** the 31, declared a gap | this wave |
| **D29** | `contact_state` is a column; "Not published" only for page-read-none-found | this wave |
| **D30** | Bengali search is **expansion**, not translation — a body's Bengali name is corpus data I may not invent | this wave |

---

## 11. What is open — stated plainly, no rounding up

| item | state | why | next action |
|---|---|---|---|
| **X1 pass A** | 3 of 49 resolved | contracted domains cannot be guessed | read the WBSCHE universities page through the archive route |
| **X1 pass C** | not run | 108 readable sites to crawl; the first run hit a type error after the walk | re-run `x1_discover.py` (query fixed) |
| **X9** | partial | Save Page Now, Globalping status retest, headers-only change detection, the 219-host listing crawl | each is a measurement run, not a design question |
| **X9 cadence quotas** | designed, not derived | the numbers must come from current free-tier documents | M5 |
| **X8 server fallback** | client side done | the API route does not exist yet | M4 |
| **X6 specialised universities** | declared gap | outside the 31 by the corpus's own words | add as a sixth register |
| **X7 archive fill** | queued | 36 page-read-none-found rows | M4, with snapshot URL + date internally |
| **M2b** | not started | waits for **CONTINUE** | composites, gallery, M2-T1…T12 |
| **`name_bn`** | mostly empty | Bengali names are corpus data, not inventions | M4 |

**Risks and their standing answers:** a host dies → it stays listed, the sentence changes, the
archive carries the history · an engine route blocks → per-host ladder, measured · free tiers
shrink → cadence is data, re-derivable without a rebuild · additions pollute counts → `origin`
is a column and both numbers are printed · the interface drifts from the palette → contrast
and greyscale artefacts gate it · a test passes without doing anything → T9 breaks the data
on purpose.

---

## 12. Where the project is heading

| milestone | what it delivers | exit test |
|---|---|---|
| **M2b** (next, on CONTINUE) | composites on the M2a primitives: judge-strip, shelf card/header, collapsible folder, vacancy/authority/exam/post/notice rows, contact block (4 states), A–Z rail, bottom sheet with focus trap, sticky shelf-switcher, empty/skeleton/error/offline/stale states, scam-shield line, toast, load-more; **gallery `/jobs/_gallery`** (noindex, excluded from production, `__fixture` fails the build if leaked); screenshots 360/390/768/1280 | **M2-T1…T12**: contrast table · greyscale · keyboard walk (Playwright) · axe zero serious/critical · byte budget + dependency diff · CLS < 0.05 · reduced motion · Bengali `lang="bn"` with no tofu · 44 px by script · 320 px / 200 % reflow · print stylesheet · 265-row list at 60 fps under 4× throttle |
| **M3** | the Life Engine (§6.3) | a real candidate gets a ranked, explained list and a 12-month calendar |
| **M4** | the Jobs section built on both | every page works with JavaScript off; zero 404 in the sitemap; server search fallback hardened |
| **M5–M7** | the engine: readers, the machine, hardening and truth | detection lag published per HOT source; watched-live vs listed enforced in the UI |
| **M8** | Bengali voice pass, accessibility certification, budgets in CI, launch | the public release |

---

## 13. How to check any of this yourself

```bash
# 1. the data is what this document says
curl -s https://jobs-m0-skeleton.apexiawb.pages.dev/data/jobs/authorities.json | python3 -c "import json,sys;print(len(json.load(sys.stdin)))"   # 278
curl -s https://jobs-m0-skeleton.apexiawb.pages.dev/data/jobs/posts.json         | python3 -c "import json,sys;print(len(json.load(sys.stdin)))"   # 352

# 2. the exit tests, with the break-it proof
python3 apexia_kit/tools/x4_exit_tests.py        # 9/9, writes tests/X4_T*.md

# 3. the design system artefacts
python3 apexia_kit/tools/m2a_checks.py           # contrast, greyscale, budget, rules

# 4. the golden search set
python3 apexia_kit/tools/x8_search.py            # 17/17, latency per keystroke

# 5. the corpus → posts extraction (prints 10 raw rows)
python3 apexia_kit/tools/x2_posts.py extract
```

Everything is in `apexia_kit/tools/`; every report it writes lands in `apexia_synthesis/`.

---

## 14. Document index — where each thing lives

| need | file |
|---|---|
| **this document** | `APEXIA_JOBS_HANDOVER_FULL.md` |
| the corrected plan | `apexia_synthesis/MASTER_BLUEPRINT_JOBS_v2.md` |
| the original plan (untouched) | `apexia_synthesis/05_GRAND_BLUEPRINT_JOBS.md` |
| the constitution and laws | `apexia_synthesis/PROJECT_CONSTITUTION.md` |
| every wave, appended, never rewritten | `APEXIA_MASTER_HANDOVER.md` (PARTs 0–I) |
| M1 close | `apexia_synthesis/M1_COMPLETE_REPORT.md`, `M1_COMPLETENESS.md` |
| this wave | `apexia_synthesis/M2_WAVE_X1_X13.md` |
| exit tests | `apexia_synthesis/X4_EXIT_TESTS.md`, `tests/X4_T*.md` |
| design system | `apexia_synthesis/M2A_CHECKS.md`, `M2A_PREVIEW.html` |
| search | `apexia_synthesis/X8_SEARCH.md` |
| additions and their evidence | `apexia_synthesis/ADDITIONS.md` |
| corpus ids | `apexia_synthesis/X5_CORPUS_IDS.csv` |
| code that writes the data | `apexia_kit/tools/` (x1…x13, m1*, p3/p4, q.py) |
| schema | `apexia_kit/sql/0001…0005` + rollbacks |
| live page | `jobs-m0-skeleton.apexiawb.pages.dev/jobs-skeleton` · `/jobs/design` |

---

## 15. Timeline

| when | what happened |
|---|---|
| corpus read | 20 of 20 files; 5 source documents |
| M0 | walking skeleton; one notice end-to-end; live page |
| M1a | universe 214→216; registers; watch configs; egress probe (C4); state table |
| M1b | 56→35 exams; 99 posts; departments; contacts; search; CSV; T1–T9 |
| M1 close | relay withdrawn → archive route (100/111); 2 additions; 12/12 completeness; deployed |
| **owner: M1 conditional pass** | X1–X13 + rewrite the blueprint |
| M2 wave | blueprint v2 · X1–X13 (11 closed, 1 partial, 1 open) · M2a built, tested, deployed |

---

*Written to be read cold. If any sentence here disagrees with the workspace, the workspace
wins — and the disagreement is a defect in this document, not in the data.*
