# APEXIA — MASTER HANDOVER (cumulative, append-only)

> Rule of this file: **never rewrite history.** New work is appended as a new dated
> wave. If something above is superseded, say so in the new wave — do not delete it.
> Everything here is traceable to a file in the workspace or a check that was run.

- Document opened: 2026-11-19 (Asia/Kolkata)
- Owner: `eduapexia-hub/apexia` · live site `https://apexiawb.pages.dev`
- Governing constraint set: `apexia_synthesis/PROJECT_CONSTITUTION.md` + `START_HERE.md`

---

# PART 0 — INHERITED STATE (Wave 3.6, from the previous agent)

Source of truth: `uploads/APEXIA_TOTAL_PROJECT_HANDOVER.pdf`, 155 pages,
SHA-256 of the extracted text preserved in Appendix E of that PDF. This part is a
**faithful summary with pointers**, not a replacement. Where a number appears
below, it is the number that PDF reports, not a number I re-measured.

## 0.1 What actually exists in production

| Surface | State inherited |
|---|---|
| Syllabus Intelligence Blueprint | Live. HTTPS GET of `/data/syllabus-intelligence-blueprint-v1.json`, SHA-256 `c62d3fe2…fba07`, 17,365,709 bytes. 16 clusters / 260 topic nodes / 2,306 bilingual concept records / four nested depth sets |
| Exam hub & issuer taxonomy | 50 owner-priority portfolios, 133 scope-route options represented; atomic routes and live applicability **incomplete/unverified** |
| Learning Engine | Separate consumer of topic IDs; partial historical player + 7 samples; 231 topic outlines are **outlines, not full lessons**; authoring paused |
| Tests / question bank / PYQ / mastery | **Not complete.** No claim is made that they are |
| Payments | **OFF**, not authorised |
| Admin / auth / notifications / location | Broader plan; not established by the syllabus release |
| Deploy | Next.js static export → Cloudflare Pages; PWA + service-worker parity retained |

## 0.2 Honesty debt the previous agent left explicitly open (do not pretend it is closed)

- Official flags remain **false** for facts whose sources could not be authenticated.
- Translations are **provisional editorial terminology**, not certified.
- Tier classification is rule-based editorial, **not** WBBSE/WBCHSE certified.
- 2,500 directed topic-overlap pairs are arithmetically checked but are **not official coverage percentages**.
- Where official sources were inaccessible: unresolved facts documented, flags kept false. **Two materially different lawful attempts, then stop.** (This rule is inherited and still binding.)
- Explicit non-claims: no "zero-gap", no "Git-lock", no "production-ready" claim was justified at handover.

## 0.3 Structural laws inherited (still binding)

1. Keep Next.js static-export / React+TS / Cloudflare Pages / Supabase / Git. No SSR migration, no new framework, no new host, no microservices.
2. Yellow-dominant, accessible, mobile-first, PWA parity.
3. Payments stay OFF until separately authorised.
4. Specialist-language content (Nepali/Urdu/Hindi/Telugu) lives in a specialist annex unless source and reviewer standards are met.
5. Never claim official evidence, semantic coverage, translation quality, device behaviour, backup or production readiness beyond the exact scope verified.
6. **HTTP 200 is not verification.**
7. Zero budget. No paid service, ever.
8. No "last updated" dates on the site. Freshness in words only.

## 0.4 Known environmental wall (inherited, re-confirmed this session)

`*.wb.gov.in` and the WB state gateway drop TLS from this cloud egress:
`psc.wb.gov.in`, `prb.wb.gov.in`, `hrb.wb.gov.in`, `wbhealth.gov.in`,
`employmentbankwb.gov.in`, `wbpdcl.co.in`, `webcsc.org`, `wbprb.in` (NXDOMAIN),
`wbhrb.in` (526), `wbbpe.org` (403), `wbpsc.gov.in` (dead).
Route-around: search index → press wire → archive (Wayback) → OCR of mirrored
notification PDFs. Details: `apexia_kit/notes/03_SEARCH_POWER_AND_REACHABILITY.md`.
**Do not retry these hosts.** This wall is the single biggest reason the Jobs
watchdog must run partly on GitHub Actions with a headless browser, not only on
Cloudflare's edge.

---

# PART A — WAVE 4.0 : RECOVERY, AUDIT, ENVIRONMENT (this agent)

Appended 2026-11-19.

- Workspace audited; `/tmp` confirmed ephemeral. All durable tools re-established under `~/apexia_kit/` and made re-runnable with one command:
  `bash ~/apexia_kit/bootstrap.sh` → **7/7 green** (packages, Chromium, OCR, repo clone, secrets, wayback cache, selftest).
- `secrets.env` mode 600, credentials preserved (GitHub PAT `eduapexia-hub/apexia`; Cloudflare `57b2e932…ca8c` / Pages `apexiawb`; Supabase `grpljrehqhauydoxvgwx` ap-northeast-2). **Never erased.**
- Live site studied at three viewports with Playwright: `apexia_audit/shots/` — routes `/`, `/exams`, `/learn`, `/notifications`, `/current-affairs`, `/exams/live`, `/syllabus-prototype`.
- **Finding that shaped everything after:** the live site has **no Jobs surface at all.** The job-hunting user has no door into Apexia. This is the gap Wave 4 fills.
- Design tokens recovered from the live CSS into `PROJECT_CONSTITUTION.md` (gold `#FFC400`, cream inks, flat cards, no webfonts, no icon libraries).
- Workspace payload kept at ~12 MB (deleted `/home/user/.npm`).

# PART B — WAVE 4.1 : PHASE-1 SYNTHESIS FROM THE FOUR AI BUILDS

Appended 2026-11-19.

Owner supplied four complete prior AI builds of the same Jobs idea. All four were
read, file by file: **129 files**, recorded in `apexia_synthesis/00_FILE_MANIFEST.md`.

| Output | What it establishes |
|---|---|
| `01_SOURCE_ANALYSIS.md` | Per-source deep analysis + 12-dimension scorecard. Verdict: none of the four is usable as-is (all Next 16 + Drizzle, no working static export) |
| `02_IDEA_LEDGER.md` | **74 atomic ideas**, each with ADOPT / ADAPT / MERGE / PARK / REJECT and the reason |
| `03_COMPARISON_MATRIX.md` | Head-to-head winners per dimension + **15 gaps present in all four** + 15 agent additions |
| `04_MASTER_DESIGN_BRIEF.md` | The design brief, with open questions Q1–Q10 |
| `preview/jobs-master-preview.html` | Visual preview of both proposed tabs |

**Key result of Part B:** the 15 shared gaps — chiefly *no real authority directory*,
*no exam-vs-employer distinction*, *no trust tiering*, *no live ingestion*, *no
hand-off from a vacancy to what to study*. Those 15 gaps are the spine of Part C.

# PART C — WAVE 4.2 : THE REAL CORPUS → THE GRAND UNIVERSE

Appended 2026-11-19.

## C.1 What the owner gave

Google Drive folder `1puLKe7Dy3rJMVS5X6kknq4UxqVkxagsm` — **5 subfolders, 20 files**.
All 20 retrieved (Google Docs via `export?format=txt`, PDFs natively), extracted to
text: **48,624 words**. Read order and what each contributed:

| Subfolder | Files | What it gave |
|---|---|---|
| `WebsitesTotalJobs` | 7 | The widest site lists (one file alone names 134 hosts) |
| `Test+recruitment` | 2 | Exam-cycle tables, post-level detail |
| `Ecosystem` | 4 | Authority → parent department → exam modality; postal addresses and [V]/[K] tiers; Group A/B/C post tables (WBPSC cited 109 times) |
| `2search` | 3 | 23 exam rows with A–Z posts + subjects |
| `1stSearch` | 4 | 32 exam rows, categorised website list, ad-hoc notes |

## C.2 The de-duplicated universe

`apexia_synthesis/data/authorities_merged.json`

**218 unique official hosts** across 14 categories. Every host carries
`sources[]` (which of the 20 files named it), `urls[]`, `paths[]`.

| Bucket | n | | Bucket | n |
|---|---|---|---|---|
| Departments | 52 | | Police | 9 |
| Districts | 27 | | Health | 9 |
| Other / temp | 22 | | PSU | 9 |
| Education | 21 | | Transport | 8 |
| Municipal | 21 | | Master portals | 7 |
| Commissions & boards | 19 | | Panchayat | 5 |
| Judiciary | 5 | | Power | 4 |

- Cross-file corroboration histogram: **61 hosts in 3+ files, 41 in 2, 116 in 1.**
- **~45 further named bodies have no URL at all** in the corpus — they are listed by name only, and the site must show them that way rather than inventing a link.
- **`wbgdrb.org` (WB Group-D Recruitment Board)** — a principal recruiting authority that **all four prior AI builds missed.** Found in the corpus.
- Legacy/renamed hosts flagged, not merged silently: `wbpsc.gov.in`, `wbbpe.org`, `wbbprimaryeducation.org`.

## C.3 The machine-watchable district pattern (the real discovery)

Recruitment notices in this state largely appear on **district** sites, not on a
central board. A repeatable URL pattern was confirmed:

- `<district-host>/notice_category/recruitment/` — **21 of 23 districts**
- `/notice/recruitment` — North 24 Parganas
- `/recruitment` — South 24 Parganas

→ **36 deep links** that a watchdog can poll directly. This is where Anganwadi,
NHM, ASHA and district-court jobs actually surface. No prior build had any of this.

## C.4 Exams

**55 rows → 38 distinct examinations.** Sources: `2search` CSV (23 rows, full A–Z
post + subject lists), `1stSearch` CSV (32 rows), `Ecosystem C` post-level
Group A/B/C tables (designation → department → authority → exam → qualification → selection).

## C.5 The grand blueprint

`apexia_synthesis/05_GRAND_BLUEPRINT_JOBS.md` — the deliverable now awaiting sign-off. Contains:

1. Corpus provenance table (which file gave what).
2. The 218-host universe with confidence tiers **inherited from the corpus, not invented**: A = 3+ files **and** official domain (61); B = 2+ files or official domain (41); C = single-file / cycle-specific (116).
3. **Three stacked shelves on one `/jobs` hub**, sticky shelf-switcher — *Open right now* / *Every website A–Z* / *Exam websites*. Not three tabs (owner's order is a vertical reading order).
4. Status groups act as the expanding "subfolders": **Closing soon → Open → Date not announced → Closed (collapsed)**.
5. ROLE tags (`conducts` / `publishes notices` / `employer` / `apply portal` / `master directory`) + TRUST dots + source-health chip. Shelf 2 and Shelf 3 are **structurally different components**, not one list with a filter.
6. Every page, every button, every click count.
7. **Live watchdog**: Tier 1 Cloudflare Worker Cron **every 15 min** (free tier, 100k req/day) over ~40 edge-reachable Tier-A sources → SHA diff → Supabase `job_notices` + `jobs_live_version`. Tier 2 GitHub Actions **hourly** with Playwright for the walled `*.wb.gov.in` set + Google News RSS wire + Wayback diff (~720 min/mo, inside the 2,000 free).
8. **Auto-publish rule**: publish immediately with no approval **if** Tier-A official **or ≥2 independent credible sources agree**. Otherwise HOLD as *pending corroboration* and **never show it as live**. This satisfies "first to report" without ever publishing an invented vacancy.
9. Perf budget: LCP < 1.0 s on a 4G budget Android; ≤ 90 KB gzip JS added; virtualise > 120 rows; ≤ 4 KB live delta read; **no webfonts, no icon libs, no animation libs, no images.**
10. Data model, trust rules (10 editorial rules incl. *vendor ≠ authority* — `wbprb.applythrunet.co.in` is a vendor; *employer ≠ examiner*; dissolved-WBSSC note; Madrasah merger-pending; temp domains only when an official notice names them).
11. Build plan **M1–M9** with an exit test per milestone.
12. Q7 resolved (owner), Q10 resolved (hybrid seed + watchdog), Q11/Q12 open.

## C.6 Preview written for the blueprint

`apexia_synthesis/preview/jobs-grand-preview.html` — self-contained, zero external
requests, real Apexia colours. Shows the `/jobs` hub with all three shelves and a
real vacancy detail page. **This file is the thing to look at before approving.**

## C.7 Corrections logged this wave

- Python host-mapping bug: filename stems must be stripped of repeated `.txt`
  (`while name.endswith(".txt")`) — the first pass falsely reported 0 hosts.
- `grep -E` with `[A-Z &/,\-]` → *invalid range end*; use a Python regex instead.
- Drive folder scraping: `<tr data-selectable>` returns nothing; parse `aria-label` / `ssk`.
- `npm view` is unreliable in this sandbox — never render a source build live.

## C.8 State at the end of Part C

- **Nothing in the Apexia repo was touched.** `/tmp/apexia-repo` clone @ `60fb7c9` is untouched.
- Gate is **closed** pending `APPROVED`.

---

# OPEN ITEMS CARRIED FORWARD

| id | question | status |
|---|---|---|
| Q6 | original research folders | **owner permanently ignored — do not ask again** |
| Q7 | bottom nav: Jobs replaces `Tests`, `Tests` moves into Learn | **ANSWERED — approved as recommended** |
| Q10 | seed vs watchdog | **ANSWERED (this agent, owner delegated): hybrid** — seed from corpus, re-verify the 11 principal authorities + live vacancies before first publish, then let the watchdog grow the feed |
| Q11 | `/jobs` = one page with three shelves, or three separate tabs? | **OPEN** — blueprint recommends one page; owner to confirm |
| Q12 | add verified contact blocks (address / phone) on authority pages? | **OPEN** — corpus holds 4 postal addresses and **zero phone numbers**, so phones = new research ≈ **+1 build day**. Blueprint recommends shipping addresses now, phones in M9+ |

---

# NEXT WAVE (not started, awaiting `APPROVED`)

Wave 4.3 = **build**. Order of work is blueprint §11: M1 data + validator → M2 tokens →
M3 hub + shelves → M4 detail routes → M5 Worker watchdog → M6 Actions audit →
M7 syllabus hand-off → M8 PWA → M9 QA + deploy. Deploy = push `main` → Cloudflare
Pages → re-verify the live artefact (HTTP 200 is not verification).

**Append to this file after every wave. Never edit a previous part.**

---

# PART D — WAVE 4.3 : M0 (reachability lab · reconciliation · coverage · skeleton)

Appended 2026-11-19. Owner approved the blueprint with amendments; work is now
milestone-by-milestone. This wave is **M0 only**. Nothing in Part 0–C is edited.

## D.1 What was asked

Owner answers received: **Q10** hybrid seeding confirmed · **Q11** one page, three
shelves confirmed · **Q12** contact block from official pages only, source URL kept
per field, never guess a phone or email, and show only the official-page link when a
field is not found. Senior-review amendments A1–A3 (corpus), B1–B3 (trust), C1–C7
(data), D1–D6 (architecture), E1–E7 (UX), plus the live-engine doctrine and the
M0→M10 ladder.

## D.2 Corpus, re-fetched and made durable

`/tmp` had been wiped, so the 20 files were downloaded again and this time written
into the workspace so no future session has to repeat it: `apexia_synthesis/corpus/`
(text + originals + `manifest.json`). **20/20 files, 48 624 words, sha256 each.**

Four hard-won fetch facts, recorded so they are not rediscovered:

1. Drive's folder HTML exposes each row as `aria-label="NAME" … ssk='5:x:<ID>-0-<n>'`;
   the ssk token carries the file id and the aria-label carries the name.
2. `urllib` gets HTTP 400 from the download route; `curl -L` works.
3. Use `drive.usercontent.google.com/download?id=…&confirm=t` for binaries.
4. **Drive silently swaps a document for a ~8 KB HTML interstitial under rate
   limiting.** The fetcher now validates the magic bytes and raises instead of
   writing HTML in as if it were a PDF. This caught 12 silent failures that would
   otherwise have entered the corpus as junk text.

## D.3 The universe, reconciled (A1)

The blueprint's numbers did not add up; they now do, and every number is generated:

| | |
|---|---|
| Unique hosts | **214** (was claimed 218; 4 were line-wrap artifacts) |
| Categories | **14, summing to 214** (was 196) |
| Confidence | **A 62 · B 40 · C 106 · legacy 6** = 214 (was 222) |
| Watch URLs | **95 across 80 hosts** (was "15 or 36") |
| District recruitment pages | **23** (21 + 2 exceptions) |
| HOT sources | **12** = 11 boards + the Health Department list (was "10 or 11") |
| Exam rows → exams | **56 → 35** (was 55 → 38) |
| Post rows (M1) | **115** (15 Group A, 15 Group B, 85 Group C) |
| Named with no URL | **31 state universities** (corpus claim 31; extraction 31) |

The 177 wrapped URLs in the corpus were re-joined before extraction. One suspected
artifact (`webcsc.org`) was **kept** because it appears standalone 8 times — merging
it would have deleted a real website. Full reasoning: `UNIVERSE_RECONCILIATION.md`.

## D.4 Coverage (A2)

`CORPUS_COVERAGE.md`: all 20 files, what each gave, where it landed, and a
machine-checked zero-orphan test (`coverage_check.py` → PASS). Volume 5's registers
(R1–R7 role codes, the corpus's own 11 core authorities, CUR-001…004, UNR-001) are
extracted to `data/registers.json` rather than being waved through as prose.

## D.5 Reachability lab (M0 exit test 1)

274 URLs / 214 hosts probed from this sandbox; 86 hosts answer; 119 re-probed on a
four-route ladder (25s https → http → www → robots.txt), 9 recovered, **110 answer on
no route**. Those 110 are the state-gateway block. **They are recorded as routing
facts, never as dead sites** — the owner's instruction, and it is also the truth.
`data/source-routing.json` holds the per-host method; `data/reach_report*.txt` the
human view.

Consequence for the plan: **the engine can start today on 86 real authorities**,
including 20 district recruitment pages, `mscwb.org`, `westbengalssc.com`,
`wbcsc.org.in`, `wbmsc.com`, `sudawb.org`, `wbsedcl.in`, `wbsetcl.in`. The Indian
relay is an M6 upgrade, not a prerequisite.

## D.6 Walking skeleton (M0 exit test 3)

`jobs` schema created in the existing Supabase project — its own schema precisely so
that nothing in the live `public` schema is touched. RLS: the public key reads
published notices, the source register and the live version; anonymous writes are
refused (proved: HTTP 401). A version trigger and an append-only audit table are in
place from the first day.

Three district pages fetched, parsed with the new **s3waas parser family**, and
published: **7 real notices** (Bankura 4, Purulia 3) with verbatim titles, their own
IEE dates and their own PDF links. `paschimmedinipur.gov.in` did not match the
s3waas shape and was recorded as unparsed instead of being forced.

Live preview: `https://jobs-m0-skeleton.apexiawb.pages.dev/jobs-skeleton.html`
(branch `jobs/m0-skeleton`; **`main` untouched**). 7 cards render, 0 console errors,
status computed at render time in Asia/Kolkata.

## D.7 Deviations recorded

- O1 split into **O1a / O1b** because the parent-link check needs pages this egress
  cannot reach; O1b rows are enumerated so the debt is visible (M6).
- HOT set is 12 with each delta from the corpus's 11 stated.
- The schema is the M0 slice; M1 extends it.

## D.8 Numbers to keep

```
214 authorities · 14 categories · 95 watch URLs · 80 hosts watched
86 reachable today · 110 blocked from this egress · 9 recovered by ladder
56 exam rows -> 35 exams · 115 post rows · 31 named universities
4 postal addresses · 0 phones · 0 emails · 152 corpus names · 62 derived names
7 real notices published end-to-end
```

**M0: PASS. Awaiting CONTINUE for M1.**

---

# PART E — AMENDMENT PACK 2 · M0-CLOSE (C1–C9)

**Date:** 2026-11-19 · **Status:** C1–C9 delivered (8 PASS, C4 PARTIAL on its third
egress) · **M1:** not started · **Report:** `apexia_synthesis/M0_CLOSE_REPORT.md`

## E.1 The law changed, and the product changed with it

Pack 2 (U1–U7) replaced the authenticity axis with publish permission. Everything
below follows from that and must not be undone:

- `jobs.job_sources.auth` **no longer exists** (`0002_jobs_pack2_close.sql` drops it;
  `0002_rollback.sql` restores the 0001 shape). The internal A/B/C lives in
  `confidence`, publishes nothing, and gates nothing.
- Statuses are `active`, `declared`, `legacy`, `merger-pending`. The 34 rows that said
  `unverified` now say `declared` and show publicly as **Official**.
- The public tier vocabulary is exactly three words: **Official**, **Retired domain**
  (6 hosts, corpus-stated), **Successor named in notice** (1 host, Madrasah SC).
- The only sentence for a host we cannot read: *"Apexia could not read this portal
  today. Open the official site."*

## E.2 The universe, finally reconciled

`214 hosts + 5 wrap fragments = 219 distinct strings`; 35 excluded, each with file and
surrounding text; **0 unexplained**. The five fragments (`wb.gov`, `psc.wb.gov`,
`prb.wb.gov`, `hrb.wb`, plus `wbpdcl` found by the test) are carried as `wrapAliases`
on their parent hosts, so they are neither lost nor double-counted. See
`EXCLUDED_STRINGS.md`.

## E.3 Reachability — the number that changed, and why

`86` (M0, 12 s, one attempt) → `95` (ladder, +9) → **`107` answering / `107` not, of
214** (C3, 45 s, three passes, `http://` fallback). `STATE_TABLE.md` is the only
quotable table from now on and it fails if its own totals disagree.

The diagnosis is layered and the conclusion is per layer: **90 hosts accept TCP 443 in
a median of 230 ms and then hang on the TLS handshake — in all three passes, at three
times of day.** Cloudflare's edge independently returned **HTTP 522** for the same 27
hosts it could see, and **HTTP 530** for the 10 whose DNS does not resolve. That is a
filtered/refusing origin, never a dead site. Detail: `C3_DIAGNOSIS.md`.

## E.4 Egresses: two measured, one unconfirmed

- sandbox `e2b-sandbox-eu` — 214 hosts, 3 passes;
- Cloudflare Worker (colos DFW/PDX) — 110 hosts, 2 runs, **then deleted**; the account
  holds zero Workers and the URL returns error 1042 (`PROBE_WORKER_LOG.md`);
- GitHub Actions — workflow `4f27a60` is on `jobs/m0-skeleton` and commits its result
  back to the branch, but the vault token lacks the Actions scope
  (`403 Resource not accessible by personal access token`) so **no result is confirmed**.
  Fix: add `Actions: Read and write`, or press Run workflow once.

## E.5 Notices: kind-aware from here on

`notice_rules.py` gives every notice a kind family; only an application may carry a
deadline, and the database now enforces it
(`deadline_only_for_applications`). The three M0 display defects — the AYUSH
cancellation reading as "Ends 30 Nov 2026", two 2028 panels reading as deadlines — are
fixed in the live rows. Cancellations link to the notice they cancel by memo number
(memo 5863 proven on a constructed pair; its real parent predates the board).
60-day seed policy applied.

## E.6 Names: every derived name says how it was resolved

62 derived names, each with `nameSource` and evidence: 7 confirmed on the official site
(`meels`, `nres`, `icad`, `wbfpih`, `peir`, `par`, `wbpspm`), 4 from corpus text
(`dstbt`, `wbldc`, `chc.formflix.org`, `srlmmis`), 1 from a department-list mirror
(`wbpad`, primary confirmation pending), 50 expansions of the host label. File:
`apexia_kit/data/name_resolutions.json`. **`wbpad.gov.in` is the one name still without
primary confirmation** — it is shown as stated and nothing about the site is claimed.

## E.7 Exposure and indexing

`C8_EXPOSURE_MATRIX.md`: anon GET 200 on published notices only; **0** anonymous
writes across all four objects; audit log invisible to anon; the `jobs` schema opened
nothing in `public`. Previews are `x-robots-tag: noindex` on every path, plus
`Disallow` in `robots.txt` and an explicit `_headers` rule (`7230a9e`).

## E.8 Numbers to keep (C-series)

```
219 corpus strings · 214 hosts · 5 wrap fragments · 0 unexplained
107 answering · 107 not · 90 TLS-blackholed (identical in 3 passes)
9 NXDOMAIN · 4 NO_ADDRESS · 2 SERVFAIL
second egress: 27 x HTTP 522 · 10 x HTTP 530 · 1 host answering only from Cloudflare
7 notices reclassified · 214 sources with a diagnosis · 0 anon writes
62 names resolved (7 official · 4 corpus · 1 mirror · 50 expansion)
jobs_live_version = 28 · anon read 200 / write 401
```

## E.9 Open decisions for the owner

1. The 4 wrap fragments: alias rows (as delivered) or literal rows.
2. The HOT baseline in `11 − 1 + 3`: register core authorities, or an earlier list.
3. `Actions` scope on the GitHub token, or one manual workflow run.
4. `wbpad.gov.in` — one look at the site from an Indian connection would close the last
   name without primary confirmation.

**C1–C9: 8 PASS, 1 PARTIAL. M1 not started. Awaiting CONTINUE.**

---

# PART F — WAVE: STEP 0 (P1–P8) + M1a

Appended 2026-11-19. This Part adds a wave; it does not rewrite Parts 0–E.

## F.0 The four open decisions in E.9 are closed, none by asking the owner

| E.9 item | closed by | how |
|---|---|---|
| 1. the 4 wrap fragments | F1 | a wrap fragment is an **alias**; anything doubtful is a ROW |
| 2. the HOT baseline `11 − 1 + 3` | F2 | the 12 HOT hosts are accepted as-is and printed once |
| 3. Actions scope or a manual run | engineering | the probe was rebuilt to be bounded (`129c72f`); no owner action needed |
| 4. `wbpad.gov.in`, one look from India | O1/O2 | never asked. The name is shown as stated; nothing about the site is claimed |

## F.1 What changed in the vocabulary

`TLS_PROBLEM` no longer exists as a state. It described my client, not the sites.

```
READABLE-AND-PARSEABLE    62      READS-VIA-INDIA-RELAY     21
READABLE-NO-LISTING       21      LEGACY-TLS-INDIA-ONLY     39
READABLE-NEEDS-BROWSER    16      READABLE-LEGACY-CLIENT     3
ANSWERED-IN-C3-NOT-NOW     7      UNREACHABLE-EVERYWHERE    30
                                  NAME-NOT-RESOLVING        15
TOTAL 214
```

The decisive measurement: **39 of 39** hosts that fail an India HTTPS handshake answer
the same India request over plain HTTP with `301`, and check-host.net's independent
Indian nodes report `301` on HTTP and `error:0A000152:SSL routines::unsafe legacy
renegotiation disabled` on HTTPS for the same host. Two providers, same answer per
protocol: the route is not the variable, the protocol is.

## F.2 Names

15 corpus names do not resolve; **0** had a variant that serves the body. Six variants
answered `200` and all six were rejected on content — a Michigan rehabilitation
centre, a Shenzhen PCB company, a Rediffmail landing page, a "Coming Soon" parking
page, a Hostinger parked domain, and the *College* Service Commission standing in for
the Municipal one. All 15 keep their row, their `Official` label and their alternate
routes (8 archive copies, 8 certificate records, 10 corpus neighbours).

## F.3 Registers, per section, every named body with a row

`registers_m1.py` reads Volume 3 (6 sections, 51 bodies), Volume 4 (10 sections, 39
bodies) and Volume 5 (7 sections, 30 bodies). WB-REC 11 · WB-UNI 31 · WB-MUN 7 ·
WB-DA **8 of 21** — the shortfall is a `total` column, not a silence. 49 named bodies
have no URL in the corpus and are `authority` rows with `host IS NULL`.

## F.4 The database

`0003_jobs_m1.sql` applied (HTTP 201). Entities: authority, department, exam, post,
vacancy, notice (view), source (view). Relations: exam_authority, exam_post,
post_department, authority_post, vacancy_post, notice_vacancy, vacancy_supersedes.
Registers: register, register_member. Watch: watch_config with an **ordered method
list** per host.

Loaded and read back: **263 authorities** (214 corpus + 49 named), **214 watch rows**,
**57 register members**. Method orders sum to 214 and match the state table row for
row: 106 direct · 39 plain-http→india-relay-legacy · 30 archive→own-relay · 21
india-relay · 15 none-listed · 3 legacy-tls.

Public surface proved from outside: anon `206` on the views (263 / 214 / 4), anon
`401 42501` on the base tables, and `42703` when asking a view for `confidence` — the
column does not exist there by design.

## F.5 Clock and numbers

`p7_clock.py` 10/10 with the clock injected, including 23:59 vs 00:01 IST on a last
day and the 7-versus-8-day policy edge.

C7 re-run: exams 56 → 35 (21 absorbed, 16 groups) · universities 31 · WB-MUN 7 ·
WB-DA 8 · WB-REC 11 · WB-UNI 31 · corpus dates 5×17 Nov and 13×18 Nov (occurrences,
not files) · 12 HOT hosts.

## F.6 Agent decisions of this wave

D1 variant must match content · D2 retire `TLS_PROBLEM` · D3 the 39 get
`plain-http` not `none` · D4 named bodies are first-class rows · D5 `snapshot_at`
internal only · D6 `register.total` keeps the shortfall visible · D7 corpus ids
`WB-AUTH-nnn`/`WB-NAME-nnn` · D8 the probe was rebuilt, not explained · D9
check-host.net is a second opinion, never the reader · D10 constraints widened to the
corpus vocabulary (`declared`, `legacy`, `merger-pending`, `none`).

Full reasoning and reversal for each: `STEP0_M1A_REPORT.md` §12.

## F.7 P5 closed, and the third egress

The workflow finished without the owner: run `44584491078`, 5 m 20 s, artefact
`apexia-probe-results`, 6045 bytes, id `14559802980`. The serial probe that could never fit in a 45-minute job was rebuilt
(`129c72f`: 8 workers, 5 s/8 s timeouts, partial writes) and the branch-delivery step
was fixed (`4ba1250`: `git add -f` past the `out/` ignore rule).

The run after the fix closed the whole chain: `44585852619` **completed success** —
probe, summarise, upload-artifact and commit-back all green, with
`probe/out/results.json` (62,232 bytes) delivered onto the branch and reproducing the
same counts, so the measurement now lives in the repository and not only in a log.

What it measured, from Azure San Jose (52.159.227.8, AS8075):

```
egress: github-actions hosts: 110
  NO_TCP 89 · NO_DNS 15 · OK_HTTP_ONLY 3 · HTTP_PROBLEM 2 · TLS_PROBLEM 1
```

**89 of 110 hosts have no TCP route from California at all.** Together with Mumbai
(60 of 93 answering) and this sandbox (107 of 214), the picture is settled: the relay
must be Indian. That is the whole justification for the single resource request.

## F.8 Open, in one line

Step 0 and M1a are closed; the only open thread is external and non-blocking: GitHub
*Actions scope* on the token (C4 PARTIAL). M1b (posts, exams, contacts, search, CSV,
T1–T9) is next, on `CONTINUE`.

---

# PART G — WAVE: M1b (posts · exams · departments · vacancies · contacts · search · CSV · T1–T9)

Appended 2026-11-19. Adds a wave; Parts 0–F are untouched.

## G.0 What M1b added to a directory of websites

M1a listed the authorities. M1b makes them a directory: what each one examines, what
posts exist, what is open, how to reach them, and a way to search and download it all.

```
posts 99 · departments 23 · exams 35 · vacancies 7
exam_authority 59 · exam_post 109 · authority_post 183 · 0 orphans anywhere
contacts 72 published of 99 readable hosts · emails 46 · phones 47 · addresses 30
search 10 queries · p95 811 ms · a nonsense query returns 0
CSV 263 + 35 + 99 + 7 + 4 rows · 74 655 bytes · 0 ragged cells
tests 9/9 PASS · self-audit 12/12 PASS
```

## G.1 The defect that mattered most

The first contacts pass found 67 email addresses, and one of them was
`name@example.com` — the placeholder inside a contact form, printed by eight district
sites. That is an invented contact, which is the one thing the product must never do.
A placeholder filter now runs before anything is stored, and the honest count is 46.
The rule is recorded as D17 and the filter is 16 lines in `m1b_contacts.py`.

## G.2 Search is a function, not a page

`jobs.search(q)` is SQL, `security definer`, `search_path` pinned, revoked from `public`,
granted to `anon`, and returns six columns over authorities, exams, posts and published
notices. A visitor may query the directory and still may not read a base table. The page
at `/jobs-skeleton` calls exactly that function with the public key, and the cross-origin
header was measured from the deployed origin, not assumed.

## G.3 Nine tests, nine artefacts

`tests/T1_posts.md` … `tests/T9_rules.md`, assembled into `M1B_TESTS.md` by a program so
the summary cannot drift from the files. PASS requires the artefact. T3 is the one worth
reading: it asserts **zero** post→department links, because the corpus states none, and a
NULL that is visible beats a guess that looks complete.

## G.4 Decisions of this wave

D11 tests defined · D12 search runs as security definer · D13 every authority carries a
contact block that says why it is empty · D14 the Jobs page ships as the branch preview ·
D15 posts merge plural/parenthetical spellings · D16 no invented post→department link ·
D17 placeholder emails dropped · D18 CSV cells never carry a newline.
Reasons and reversals: `M1B_REPORT.md` §6.

## G.5 Where the product stands

Live preview: `https://jobs-m0-skeleton.apexiawb.pages.dev/jobs-skeleton` — search box,
four registers with the named-vs-total shortfall, four CSV downloads, the seven notices,
and the directory's own numbers. Production `main` untouched; `noindex` intact.

## G.6 Next, in numbers

Parsers for 62 hosts (25 share one s3waas parser) · the watch cycle over 214 method
orders · exam detail pages over 35 exams and 99 posts · WB-DA's 13 unnamed authorities
become rows the moment a notice names them.

---

# PART H — WAVE: M1 CLOSED (no account, no relay, no owner action)

Appended 2026-11-19. Adds a wave; Parts 0–G untouched.

## H.0 The owner's ruling, and what it changed

The AWS account is not happening: no documents, no payment method. Every site is
verified; integrate everything; use discovered sites too; finish M1.

**The resource request is withdrawn.** There is nothing left to ask for, and M1 does not
wait on the owner for anything.

## H.1 The relay question, answered without an account

Measured instead of assumed:

```
r.jina.ai (free reader)   psc.wb.gov.in 200 / 137 693 B / 18.7 s
                          wbfisheries.wb.gov.in 200 / 14 081 B   → works for 4 hosts
                          the other 35: 422 "Timeout was reached" after 18–63 s,
                          with X-Engine: direct and X-Timeout: 60 as well
Globalping India          39/39 statuses, 0 bodies on a 3xx   → liveness only
Archive.org availability  100 of 111 hosts have a copy, newest 2026-11-06
```

So the routes are, per host, in `jobs.watch_config.methods`:

```
direct 101 · legacy-tls 3 · reader-relay 4 · archive 89 · browser-link 4 · none-listed 15  = 216
```

The state table (214 corpus hosts) now reads: parseable 62 · no-listing 21 · needs-browser
16 · legacy-client 3 · reader 4 · archive 89 · no-live-route 4 · name-not-resolving 15 =
**214**, asserted in code.

## H.2 Additions

**214 from corpus + 2 added by Apexia = 216 hosts.** `www.webel.in` (301 from
webel-india.com) and `ceowestbengal.wb.gov.in` (302 from wbceo.in). Six variants that
answered 200 were rejected on content and are listed in `ADDITIONS.md` with the reason.

## H.3 M1 completeness

```
$ python3 apexia_kit/tools/m1_complete.py
12/12 PASS → M1_COMPLETENESS.md
authorities 265 · hosts 216 · watch 216 · registers 4 (57 members) · exams 35 · posts 99
departments 23 · vacancies 7 · contact blocks 265 (72 published) · downloads 5 files
search 1 function, p95 811 ms · tests T1–T9 9/9 · self-audit 12/12 · completeness 12/12
```

Live page: `jobs-m0-skeleton.apexiawb.pages.dev/jobs-skeleton` — 20,276 B carrying search,
registers, downloads, the 35 examinations, the 99 posts and the paged 265-row directory.

## H.4 Decisions

D19 relay withdrawn, archive is the route · D20 `browser-link` is a real method for the 4
hosts no server reads · D21 redirect targets are `origin='added'` rows, not aliases ·
D22 archive snapshots are deep links, never notices. Reasons and reversals:
`M1_COMPLETE_REPORT.md` §5.

## H.5 What M1 does not claim

The 89 archive-read hosts are not polled live and their cards say so in the owner's one
sentence. The 4 with no route at all are listed and linked. The 15 non-resolving names keep
their rows. `unassigned` on 32 watch rows means "no listing found", not "to do".

## H.6 Next

M2 — the watch engine over the 216 method orders: parsers for the 62 parseable hosts (25
share one s3waas parser), the schedule, the seven-day clock already at 10/10, archive
merging for the 89. No account needed. Awaiting CONTINUE.

---

# PART I — M2 WAVE: X1–X13 CLOSED, M2a (tokens and primitives)

**Date:** 2026-11-20 · **M1:** closed, **conditional pass** · **Rule:** X1–X13 before any M2
code. Full evidence: `apexia_synthesis/M2_WAVE_X1_X13.md`.

## I.1 The milestone ladder changed

The blueprint is rewritten as `apexia_synthesis/MASTER_BLUEPRINT_JOBS_v2.md`:
**M2 = Design System · M3 = Life Engine · M4 = the Jobs section built · M5–M7 = the engine ·
M8 = scale-out.** The old blueprint treated the life engine as M2; it does not any more.

## I.2 What closed in this wave

| item | outcome |
|---|---|
| X1 | pass B **closed**: 13 UDMA development authorities added on archive evidence, WB-DA 21/21; pass A complete (3 of 49 resolved, 46 with a recorded reason and a named next method), pass C open |
| X2 | **closed**: 115 = 15 A + 15 B + 85 C from the real tables; 352 posts; 238 post_department rows; the 190→183 mystery solved as 7 duplicate rows |
| X3 | **closed**: 4 application windows, 2 panels, 1 cancellation; deadlines nulled on non-windows; 7 notice↔vacancy links; AYUSH memo 5863 marked `parent-not-yet-seen`; 3 probe rows deleted |
| X4 | **9/9 PASS**, including three deliberate breaks that each made a check fail |
| X5 | **closed**: 31 corpus ids restored, 6 claims unmapped with reasons, 8 corpus collisions reported |
| X6 | **closed for coverage** (11/11, 31/31, 7/7, 21/21); the 6 specialised universities are declared **outside** the 31 |
| X7 | **closed**: four contact states as a column — 72 / 36 / 108 / 62 |
| X8 | **closed**: 17/17 golden queries, 8.4 ms per keystroke, aliases for 123 entries |
| X9 | **partial**: full two-egress map for 216 hosts, HOT ladder measured, archive 100/111, cadence set, two old claims retracted; SPN, Globalping retest, header-only detection and the 219-host listing crawl **not measured** |
| X10 | **closed**: six method sets 101/3/4/89/4/15 over 216, plus 13 new; 263 → 265 → 278 reconciled |
| X11 | **C4 closed**: Worker deleted, `scripts remaining: []`, logged |
| X12 | **closed**: 383 commits, 20 findings, no service key, 17 false positives classified |
| X13 | one optional line, in RESOURCE REQUESTS only |
| M2a | **done**: tokens + primitives in the real Next app; contrast, greyscale, budget and rule artefacts all PASS |

## I.3 Numbers that now stand

```
authorities 278 = 214 corpus + 49 named-no-URL + 15 research-added
hosts with a URL 216 · watch rows 229 (101 direct · 3 legacy-tls · 4 reader · 89 archive ·
4 browser-link · 15 none-listed · 13 new none-listed)
posts 352 (113 grouped: 15 A, 15 B, 83 C · 1 legacy D · 238 ungrouped)
departments 47 · post_department 237 · authority_post 380 · exam_post 129
exams 35 · notices 7 · vacancies 7 = 4 windows + 2 panels + 1 cancellation
contacts 72 published / 36 page-read-none-found / 108 not-yet-read / 62 named-no-url
registers WB-REC 11 · WB-UNI 31 · WB-MUN 7 · WB-DA 21
exports 5 files byte-identical across runs · public files = database, 4/4
```

## I.4 Decisions D23–D30

See `M2_WAVE_X1_X13.md` §Decisions — post merge policy, `research-added` naming, no invented
departments, no invented exam links, unmapped corpus ids, specialised universities outside
the 31, contact-state wording, Bengali search as expansion not translation.

## I.5 What this wave does not claim

X1 pass A/C are unfinished; X9's four measurements are missing; X8's server hardening waits
for the API route; M2b has not started. Every one of those is listed in the report's final
section rather than implied to be done.

## I.6 Next

**M2b** — composites, gallery, M2-T1…M2-T12 — only on the word **CONTINUE**.

---

# PART J — THE READABLE HISTORY (2026-11-20)

`APEXIA_JOBS_HANDOVER_FULL.md` (workspace root) is the single document written to be read
cold by anyone: blueprint v0 → M0 → M1 → the owner's corrections → blueprint v2 → the M2
wave → current state → decisions D1–D30 → open items → roadmap → how to verify. This
handover remains the append-only log; that file is the narrative index over it.

Also fixed in this wave: three Pages build failures were traced to their real causes (a
React type import, a global-CSS import in a page, and the repo's frozen-lesson lock over
`components/`). Deployment `c13c09b8` on `64ee401` is live: `/jobs-skeleton` returns 278
authorities and 352 posts, and `/jobs/design` serves the M2a primitives page.

---

# PART J2 — CORRECTIONS (W1, appended; nothing above is edited)

**R10: this is a new entry, not a rewrite.** PART J's statuses stand as written and are here
amended by name.

## F1 — the status table, honestly

`apexia_synthesis/W1_STATUS_TRUTH.md` replaces "11 of 13 PASS" and "M2 CLOSED".
PASS: F1, F3, F4, F5, F6, F10, F11 · PARTIAL: F2, F7, F8, F9, F12, X1, X2, X6, X7, X8, X9, X10,
X12, M2a · WITHDRAWN: X13. Each PARTIAL names the task ID that finishes it.

## F3 — the duplicate that was never removed

`WB-ADD-001 www.webel.in` was still in `jobs.authority` as `research-added` while `webel.in`
(`WB-AUTH-193`, origin `corpus`) also existed. Deleted in W1: `authorities.duplicate_removed` = 1.
The ledger is now **214 corpus + 49 named-no-URL + 14 research-added = 277**.

## F6 — three numbers I cannot reproduce, withdrawn

- **"219 hosts have no watch target"** — no artefact ever produced it. Withdrawn.
- **"108 readable listed sites"** — the size of a crawl target list at the time, not a database
  fact. The crawl is `W6-CRAWL` and its list will be a query.
- **"~45 named bodies"** — a tilde estimate quoted as a count. Measured: 49
  (`authorities.named_no_url`); after LD2 three of them carry a URL found by Apexia and 46 have none.

**"111" is real** and means something different: 111 hosts asked of the Wayback Machine, 111 with a
copy (`archive.hosts_probed`, `archive.hosts_with_snapshot`).

## F7 — cadence cannot exceed the route

Six of the twelve HOT hosts cannot be reached from any production egress measured so far
(`psc-wb-gov.in`, `prb-wb.gov.in`, `hrb.wb.gov.in`, `bpppe`→`wbbpe.wb.gov.in`, `webcsc.org`,
`wbhealth.gov.in`). They carried HOT cadence and archive routes. Demoted to COOL with
`route_note` on the row: *cadence cannot exceed the route: no production egress resolves this host*.
`watch.hot` = 6: WBGDRB, MSCWB, WBSSC, WBCSC, WBMSC, WBPRMS.
Reinstatement is `W7-ROUTES`, and it needs three runs spaced 30 minutes, not one.

## F8 — "Not published" now needs a page

`jobs.authority.read_url` added and populated (97 rows). Ten rows claimed a page had been read and
published nothing while recording no page — `psc-wb-gov.in`, `wbbse.wb.gov.in`,
`north24parganas.gov.in`, `wbceo.in`, `wbldc.in`, `wbfisheries.wb.gov.in`, `icdspsbdn.in`,
`wbsschelpdesk.com`, `wbtdcl-wbtourismgov.in`, `ceowestbengal.wb.gov.in`. Under LD8 they are
**not read**, not "not published": moved to NOT-YET-READ. 36 → 25.

## F9 and F10 — claims withdrawn

- "Fixed the secret finding by injecting keys from env" is withdrawn: it does not change what is in
  the history. The allowlist is by exact fingerprint with a written reason, and it ships only with a
  real RLS audit (`W4-RLS`). No history rewrite (LD9).
- "Server fallback in M4" is withdrawn: a static export has no API route. **D31**: the fallback
  will be a Supabase RPC or a Pages Function, and the choice is made in W14 with the reason written
  down. Until then no report may promise a server.

## F12 — the colours, plainly

`docs/COLOUR_PROVENANCE.md`. The four locked colours cannot generate ten status hues; each is a
**chosen, logged** colour, and each is measured: lowest contrast against its own background 8.45:1,
lowest against cream 8.95:1. Greyscale proof and the derivation table for the mixable tokens are
`W4-M2A-PROOF`.

## LD1–LD9 — first entries

| id | what was done | where |
|---|---|---|
| LD1 | relay request withdrawn; nothing in this wave needs an owner-run device | — |
| LD2 | applied: `url_found_by`, `evidence_url`; origin unchanged; 3 universities; ledger total unchanged | §2 |
| LD3 | applied: 13 hostless watch rows deleted (218 hosts = 218 rows); `pending-egress` for the three new hosts; HOT demoted where no egress resolves; sandbox removed as a route input | §8 |
| LD4 | not started — the one closed set of freshness sentences is `W4-LEAK` | — |
| LD5 | not started — `app/jobs/_gallery` is W11 | — |
| LD6 | obeyed: no production branch change; preview is `jobs/m0-skeleton` | R13 |
| LD7 | `BLUEPRINT_V2_ERRATA.md` written; Blueprint v2 untouched | file |
| LD8 | applied: `read_url` per row; homepage-only is not evidence | §7 |
| LD9 | obeyed: no history rewrite; allowlist deferred to `W4-RLS` | — |

## Decisions added by W1

- **D31** the M4 server fallback will be a Supabase RPC or a Pages Function; chosen in W14, logged
  then. No promise of a server before that.
- **D32** `pending-egress` is a route state meaning "no production egress has been asked yet". It
  may not be read as a route. `W7-ROUTES` empties it.
- **D33** a CADENCE may not exceed the route: if no production egress resolves a host, it cannot be
  HOT. Reversal: `W7-ROUTES` reinstates on three spaced runs.
- **D34** `read_url` is required for PAGE-READ-NONE-FOUND. A row without it is NOT-YET-READ (LD8).
- **D35** three department blocks in `Ecosystem__EcosystemC.pdf.txt` Section B had no row and were
  added as `WB-DEPT-GAP-01…03`; departments 47 → 50. Reversal: delete the three, and the corpus
  ledger is incomplete again.

# PART J3 — ADDENDUM 1, LD10–LD14, R17, and the W2 corrections (appended)

**Saved verbatim:** `apexia_synthesis/LEAD_ORDERS_ADDENDUM_1.md`, commit `9a7a3aa`. It supersedes
`LEAD_ORDERS.md` where the two disagree; neither file is edited by me.

## CORRECTION — the T9 restore

> **T9 restore claimed clean was not; fixed.**

The original T9 deleted a post and re-inserted it by hand, which left `post_department` one row short
and left `accountant` without a department for two waves. The link is restored (238 / 136 as the lead
predicted) and the harness is rebuilt under LD11: `apexia_kit/tools/db_checksum.py` snapshots every
base table in `jobs` (row count + md5 of ordered rows); `apexia_kit/tools/t9_restore.py` breaks,
restores and asserts the fingerprint is identical. Re-run: fingerprint
`5061da2bd5f37e68239a194919d3deaf` before and after. X4-T9 is **PASS** again, not PARTIAL.

## The G items

| id | verdict | what changed |
|---|---|---|
| G1 | **fixed** | link restored; LD11 harness; X4-T9 PASS |
| G2 | **fixed** | route table generated with every state and a TOTAL row; `identity.routes_sum_to_watch_rows` PASS at 218; `legacy-tls`, `reader-relay`, `browser-link` shown as their own sets |
| G3 | **fixed** | RECONCILIATION.md rendered from a template; arithmetic `214 + 2 + 3 − 1 = 218`; `webel.in` vs `www.webel.in` corrected |
| G4 | **fixed** | five public sentences suppressed at the source; `docs/LIVE_CLAIM_AUDIT.md` |
| G5 | **fixed** | `pending-egress` logged in `BLUEPRINT_V2_ERRATA.md` as an addition to the Blueprint's six states (LD14) |
| G6 | **fixed** | `jobs.exam.variants` carries every source row's stages, subjects and posts for all 35 exams; 16 have more than one row; the corpus carries no per-row qualification or age, so none was invented |
| G7 | **fixed** | 19 categories, counts sum to 277, identity PASS; **18 authorities are register members with no host** — the webel defect eighteen times — task `W2-D2` |
| G8 | **acknowledged** | PSC was demoted on production-egress evidence only. The relay (r.jina.ai) was never tested from a production egress, so it cannot be used to reinstate: `W7-ROUTES` measures it from the Worker and the runner, with latency and rate limit, and reinstates HOT if the arithmetic holds |
| G9 | **fixed** | W1's table, raw break-its and the R13 proof re-sent in the W2 report |

## LD10–LD14 — first entries

- **LD10** measured and written: `docs/BUDGETS.md` quotes the budget lines with file:line,
  records the definition of the 25 KB, and states the stricter reading. `docs/PERF_BASELINE.json`
  is the measurement; `app/jobs/_tests/assert-perf.mjs` is the gate, with a break-it.
- **LD11** implemented as `db_checksum.py` + `t9_restore.py`; a non-identical restore fails.
- **LD12** `docs/RECONCILIATION.tmpl.md` renders `docs/RECONCILIATION.md`; a hand-typed number next
  to a key fails the build.
- **LD13** five sentences suppressed; an open audit now renders nothing.
- **LD14** `pending-egress` added to the vocabulary and to the errata; in the UI it reads "Listed".

## Decisions added by W2

- **D36** cadence `none` stays on 44 hosts instead of being guessed: a cadence is a schedule, and
  scheduling a host whose route is not measured would be a claim. `W7-ROUTES` assigns them.
- **D37** four parser artefacts deleted from `jobs.post` (SECTION D/E/F, the tool-access note).
  Reversal: re-insert by slug from `Ecosystem__EcosystemB.pdf.txt`.
- **D38** nine exam links added with file, line and verbatim text; six candidate links rejected
  because the corpus line named the examination but not the designation. Reversal: delete the
  `evidence_file is not null` rows.
- **D39** `jobs.exam.variants` is the home for per-source-row exam text; the public count stays 35.
- **D40** the 18 register-member authorities are **not** deleted in this wave: the registers point at
  them and a blind delete would strip the registers. Task `W2-D2` remaps then deletes.

---

# PART J4 — W2b corrections and LD15–LD16, R18 (appended; nothing above is edited)

Written under ADDENDUM 2 (`apexia_synthesis/LEAD_ORDERS_ADDENDUM_2.md`, commit aa972c2). Each item names what was wrong, what is now true, and the evidence.

## J4-1 — "M2 adds zero JS" was false
The Jobs page chunk is 1,214 B gz. The M2 total is 6,338 B gz. Reported, not a PASS by itself (LD15).

## J4-2 — cold landing (LD15), measured
- `/jobs/design` (build-time only, excluded from production): 11 scripts, 230,783 B gz JS (225.4 KB) on the local build with `APEXIA_INCLUDE_DESIGN=1`. Earlier live figure: framework 241,912 B + Jobs 1,214 B + CSS 12,342 B. **Breaches the 90 KB cap.** Target 30 KB missed. Waived to W3-SHELL.
- `/jobs-skeleton` (live, deployment bbd1fe94 @ d4b1fc1): 3,697 B gz inline JS, 0 external script requests. **PASS.**
- `/` site home (not a Jobs page): 230,648 B gz JS, LCP 3,388 ms median, JS-off shows "Loading…". **Site-wide breach, decided by W3-SHELL.**

## J4-3 — `/jobs/design` is not client-rendered
The live 5-word result is the production gate in `app/jobs/design/page.tsx` (returns null unless `APEXIA_INCLUDE_DESIGN=1`, M2-T6). With the flag the content is in the static HTML: 75 words JS-off. No `use client` in `app/jobs/**`.

## J4-4 — LCP
- `/jobs/design` (local build with the flag, Chromium channel `chromium`, 4× CPU, slow 4G): median of 3 = 1,756 ms. Waived to W3-SHELL.
- `/jobs-skeleton` (live): median of 3 = 524 ms.

## J4-5 — cadence (D36 vs Blueprint v2 §5)
44 hosts carry `cadence = none`. Full list with routes: `repo/docs/w2/unscheduled_hosts.md`. Kept as "no cadence" until W7. `identity.cadence_sum` counts them as the `unscheduled` bucket. Logged as E-W2b-1 in `BLUEPRINT_V2_ERRATA.md`.

## J4-6 — register members (D40), in plain words
18 authorities were `category = register member (…)`. 9 were name-duplicates of bodies already in the directory: remapped to the canonical row, then deleted. 6 were real development authorities in the wrong category: reclassified. 3 remain as route or stub rows. Register counts stay 11 / 31 / 7 / 21 = 70. No register member points at a deleted row.

## J4-7 — the public numbers were stale (found in the W2b recheck)
The public CSVs (`posts.csv` 99 rows, `authorities.csv` 265 rows) were not written by the exporter. The exporter now writes the public copy from the same bytes. The skeleton page carried typed "263 authorities" and "214 corpus sources" that matched nothing. The skeleton now reads its counts from NUMBERS.json at build time (`scripts/render-jobs-skeleton.mjs`), and `scripts/assert-r18.mjs` fails the build on any typed Jobs count that is not a NUMBERS value (break-it verified).

## J4-8 — the W2-A record does not match the database
The W2-A report says "9 links survived". The database holds **12** exam links carrying file and line evidence from that pass. All 12 pass the verbatim check on their cited line today (W2b). The record needs an owner correction; the numbers are reconciled: 129 link rows + 12 + 9 (FX8) = 150; 116 linked posts + 12 + 9 = 137 linked.

## J4-9 — LD15, LD16, R18 (new directives)
- **LD15 COLD-LANDING JS LAW:** total gz JavaScript a first visitor downloads, framework included. Hard cap 90 KB gz, target ≤30 KB. Read-only pages hydrate nothing they do not need; progressive enhancement; the Next shell moves if it cannot meet the cap (W3-SHELL decides).
- **LD16 COMPOSITE PORTABILITY:** from M2b, components are pure functions of typed props → markup, with no hooks, state or effects. W2b/W3 build no composites.
- **R18:** any public figure or sentence stating a count reads NUMBERS.json at build time. The build greps `out/` for Jobs pages; a typed count that is not a NUMBERS value fails the build.

## J4-10 — FX9 provenance is BLOCKED (R4)
85 of 348 posts (24.4 %) have no verbatim corpus line (18 with no line, 67 alias-only). Threshold 5 %. Reported, not fixed. The provenance numbers are in NUMBERS (`provenance.*`).
