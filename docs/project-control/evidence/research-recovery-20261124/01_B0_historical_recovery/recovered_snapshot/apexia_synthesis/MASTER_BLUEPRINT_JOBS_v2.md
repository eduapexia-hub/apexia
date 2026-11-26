# APEXIA JOBS — MASTER BLUEPRINT v2 (supersedes v1 of the Jobs blueprint)

**Written:** 2026-11-20 · **Authority order:** owner's latest message > Constitution +
Handover > Pack 2 and earlier directives > this blueprint > agent ideas.

This document replaces the milestone ladder in `05_GRAND_BLUEPRINT_JOBS.md`. It does not
replace the Constitution, the Universe Law (U1–U7), the Owner Delegation Law (O1–O7), or
anything already accepted in the Handover. Where they disagree, they win.

---

## 0. What changed from v1, and why

| # | v1 said | v2 says | why |
|---|---|---|---|
| 1 | M2 = the scraping/ingestion engine | **M2 = the design system** | the owner's correction: the interface must exist and be premium before an engine fills it |
| 2 | M3 = ingestion, scheduling, dedupe | **M3 = the Life Engine** | the candidate's journey is the product; the pipeline is plumbing |
| 3 | engine at M2–M3 | **engine at M5–M7** | three milestones of interface and life-engine work come first |
| 4 | M4 = "site assembly" implied inside M2 | **M4 = the Jobs section, built** on M2 components over M1 data | separates "what a component is" from "how a page composes it" |
| 5 | research additions capped at 10 (U4) | **no cap (U4-R)** — every genuine site found is added, verified by the agent | the owner's correction: completeness beats caution, and the work of verifying is mine |
| 6 | owner asked to verify sites / run a probe kit | **never** — O1–O7 | verification of a corpus site is the owner's final audit, not a task |
| 7 | "TLS_PROBLEM" as a state | retired; **route states** per host | measurement showed it described my client, not the site |
| 8 | freshness by cadence only | **watched-live vs listed** are different states in the UI | archive-only hosts must never be counted as live |
| 9 | status by colour | **status by shape + text**, legible in greyscale | colour alone fails colour-blind readers and greyscale screens |
| 10 | measurements assumed from a sandbox | **production-egress map** measured from Worker + Actions | the sandbox is not where the engine runs |

---

## 1. What the product is

One trusted home for every West Bengal government recruitment: **every authority**, **every
exam**, **every post**, **every open window**, each linked to the page that published it,
with the syllabus and preparation attached. Three pillars — **Jobs**, **Syllabus**,
**Learning** — and this programme builds Pillar 1 in full, with the Life Engine as the
spine that connects them for one candidate.

**Never:** an invented vacancy, an invented date, an invented fee, a "last updated" stamp,
a confidence badge, a dark pattern, a paid dependency.

---

## 2. The laws that govern every milestone

**Universe Law (U1–U7, as amended by U4-R)**

* **U1** every corpus site is official as declared; it is never doubted in public.
* **U2** the universe is what the files contain after normalisation (`www.x` = `x`).
* **U3** a body named without a URL gets a row now; its URL is searched for, not invented.
* **U4-R (rewritten)** **no cap** on research additions. An addition needs all three:
  (a) an official domain (`gov.in` / `nic.in` / `wb.gov.in` / `ac.in` / `edu.in`, or a
  domain linked from an already-listed official site's own page); (b) content that reads
  as that West Bengal body under the P2 content test — not parked, not foreign, not
  unrelated; (c) recruitment / exam / notice / career relevance. Evidence URL and test
  result stored per addition. Counts always read **"N from the corpus + M added by
  Apexia"**.
* **U5** every corpus host is shown as **Official**; no tier, no confidence, no
  cross-check badge. Corpus-stated flags survive (6 retired domains, Madrasah dissolution,
  vendor-vs-authority).
* **U6** additions are reported, never mixed into corpus counts.
* **U7** "cannot read it from here" is never doubt. The only public sentence: *"Apexia
  could not read this portal today. Open the official site."*

**Owner Delegation Law (O1–O7)**

* **O1** the owner verified every corpus site. Never question, never re-verify publicly.
* **O2** zero verification requests to the owner, ever, in any wording.
* **O3** an unreachable host is my engineering problem: change route, client, protocol,
  resolver, source — and never stop, downgrade or hide.
* **O4** I decide, and log **AGENT DECISION (owner reviews at final audit)** with reason
  and reversal.
* **O5** only credentials/accounts I cannot create go in one `RESOURCE REQUESTS` block at
  the end, ≤10 click-by-click steps, never blocking, never verification-flavoured.
* **O6** the owner probe kit is retired; files stay, name never mentioned.
* **O7** every corpus host is shown as an official listed site; reachability changes only
  the freshness sentence.

**Owner constraint (this wave):** no account requiring a government ID, a card, or personal
documents will ever be created. No VM, no AWS, no Oracle. Never ask again.

**ANTHI-SHALLOW LAW:** enumerate, never summarise away. Batches of 25 with checkpoints.
PASS only with an artefact. Splitting work is allowed; thinning it is not.

---

## 3. The milestone ladder (v2)

### M0 — Walking skeleton ✅ closed
One notice travels page → parser → database → public read → card. Done, accepted.

### M1 — Data foundation ✅ closed (conditional pass, X1–X13 patched in the M1-CLOSE wave)
Authorities, registers, watch configuration, posts, exams, departments, vacancies,
contacts, search, CSV, and the tests that prove them. **216 hosts · 265 authority rows ·
35 exams · 99 posts → recounted under X2 · 23 departments · 4 registers.**

### M2 — Design system ← **this milestone**
The interface language, built in the real Next.js app, locked to the Constitution palette.

* **M2a — tokens and primitives.** Colour tokens (locked), 8-pt spacing, radii, hairlines,
  restrained shadows, type scale on the system stack, Bengali fallback stack, tabular
  numerals, motion tokens (transform/opacity only, ≤200 ms, `prefers-reduced-motion`),
  breakpoints 360/390/768/1024/1280, 44 px targets. Primitives: `.btn` (primary /
  secondary / ghost / icon × default, hover, focus-visible, active, disabled, loading),
  `.chip`, `.tag`, `.input`, `.card`, links. **Status pills with distinct shape + text**,
  legible in greyscale: Closing soon · Open · Date awaited · Closed · Cancelled · Panel
  published · Reported · Extended · Corrigendum · Postponed. Badges: role, "Retired
  domain", source health **in words only**. An inline SVG sprite ≤16 icons, ≤3 KB gzip.
* **M2b — composites and gallery.** judge-strip, shelf card, shelf header with count,
  collapsible folder (aria-expanded), vacancy row, authority row, exam row, post row,
  notice card, contact block (four states), A–Z rail (mobile scrubber, desktop
  horizontal; empty letters muted and non-tappable), bottom sheet (focus trap, Esc),
  sticky shelf-switcher, empty/skeleton/error/offline/stale states, scam-shield line,
  toast, "load more". Gallery at `/jobs/_gallery`, noindex, **excluded from production
  builds**, rendered with real M1 data; states without a real example use a labelled
  `__fixture` that fails the production build if it leaks.

**Exit tests:** M2-T1…T12 (contrast, greyscale, keyboard, axe, bytes, CLS, reduced motion,
Bengali, touch targets, reflow, print, 265-row performance).

### M3 — The Life Engine ← *the milestone the owner asked to be recognised*
The candidate, not the directory, becomes the unit.

* **A candidate profile with no account:** eligibility inputs (age, qualification, category,
  district, gender, ex-serviceman/PH flags) stored **locally** (IndexedDB / localStorage,
  exportable JSON). No login, no email, no password, zero PII on the server.
* **The eligibility engine:** for each of the 35 exams and 99 posts, answer *can this
  candidate apply*, with the rule cited from the corpus and the reason printed
  ("age 18–40 on 01.01.2026; you are 41").
* **The journey spine:** Discover → Qualify → Prepare → Apply → Admit → Result →
  Next step. Every exam is a card on that spine; every stage links to the official page.
* **The calendar:** every published date becomes an event; a personal timeline shows what
  closes in 7 days, what opened, what result is awaited — all from data, never invented.
* **Syllabus and preparation hooks:** the syllabus pillar attaches to the same exam object,
  so "what is asked" and "what is open" are one screen.
* **Life Engine exit:** a candidate with a profile gets a ranked, explained list of exams
  they can apply for today, each with the official link and the sentence that justifies
  the judgement; and a 12-month calendar built only from published dates.

**No server account. No PII. No login. Offline-first.**

### M4 — The Jobs section, built
Pages on M2 components over M1 data: home (shelves + judge-strip), A–Z directory,
authority page (roles, registers, contacts in four states, its notices), exam page
(stages, syllabus, posts, authorities), post page, vacancy card and detail, search,
CSV downloads, sitemap, RSS. Static export; every page works with JavaScript disabled
for reading, and enhances with it.

### M5 — The watch engine, part 1: readers
Parsers per family (s3waas ×25, WordPress ×7 via `wp-json`, custom HTML/ASP ×28, NIC ×2),
listing discovery, notice extraction, the two-stage publish (verbatim card first), kind
classification (application / cancellation / panel / result / admit card / corrigendum),
and the archive reader for hosts no server-side client can reach.

### M6 — The watch engine, part 2: the machine
Scheduling to the measured cadence (HOT 15 min, WARM 60 min, COOL 6 h, COLD daily) inside
free-tier quotas; dedupe by content signature; the state machine (published → demoted →
archived); parent links by memo number; "parent not yet seen" as an explicit state;
correction propagation.

### M7 — Engine hardening and truth
The production-egress map at run time, route fallback chains per host, detection-lag
monitoring per HOT source published as a public number, the "watched live" vs "listed"
split enforced in the UI, backfill, and an incident log for every source that flaps.

### M8 — Scale-out and launch
Bengali voice pass, accessibility certification, performance budget enforcement in CI,
the first public release of the Jobs section, and the analytics that never track a person.

---

## 4. The data model (as built, M1)

```
authority ─┬─< watch_config           ordered method list per host
           ├─< authority_post >── post ──< post_department >── department
           ├─< exam_authority >── exam ──< exam_post >── post
           └─< vacancy ──< vacancy_post >── post
notice (view over job_notices) ──< notice_vacancy >── vacancy
register ──< register_member >── authority
```

Every entity carries `corpus_id`, `slug`, `origin` (`corpus` | `named-no-URL` |
`research-added`), `source_file[]`, `source_url`, `snapshot_at` (**internal only**).

**States a host can be in** (route truth, not trust): `direct` · `legacy-tls` ·
`reader-relay` · `archive` · `browser-link` · `none-listed`. The UI shows **watched live**
only for the first two plus reader-relay; archive and browser-link are **listed**.

**States a notice can be in:** `open` · `closing-soon` · `date-awaited` · `closed` ·
`cancelled` · `panel-published` · `reported` (news only, never official) · `extended` ·
`corrigendum` · `postponed`.

---

## 5. Cadence and quotas (to be re-derived from current free-tier docs in M5)

| class | target | why |
|---|---|---|
| HOT (12 hosts) | 15 min | PSC, PRB, BPE: a window that opens and closes in days |
| WARM | 60 min | district portals and commissions with steady flow |
| COOL | 6 h | low-volume boards |
| COLD | daily | archive-read and quiet bodies |

Quotas must be shown as arithmetic (Worker subrequests, cron triggers, public-repo Actions
minutes, Supabase free tier) before a schedule is switched on.

---

## 6. What the interface must never do

No colour-only status. No badge that implies doubt about a corpus site. No date of update.
No "verified/unverified". No invented count. No empty state that looks like a bug. No
modal that traps without Esc. No text below 12 px on mobile. No tap target under 44 px.
No webfont, no icon library, no animation library, no CSS-in-JS runtime. No Bengali-only
essential information.

---

## 7. How work is judged

1. Every claim carries a command and its raw output.
2. Every test carries an artefact; no artefact → PARTIAL, and PARTIAL is reported.
3. Counts must reconcile across documents; a mismatch fails the build.
4. Tests must be able to fail: a test that cannot fail grades nothing.
5. The owner is asked for nothing except, once, the optional relay in `RESOURCE REQUESTS`.

---

## 8. Risks and their standing answers

| risk | answer |
|---|---|
| a host dies mid-year | it stays listed; the sentence changes; the archive carries the history |
| an engine route is blocked | route ladder per host, measured; never a downgrade of the site |
| free tiers shrink | cadence is data, not code; it can be re-derived without a rebuild |
| additions pollute the corpus count | `origin` is a column and the UI prints both numbers |
| the interface drifts from the palette | tokens are locked and tested by contrast and greyscale artefacts |
| a test passes without doing anything | break-it tests (X4-T1) must fail the build on demand |
