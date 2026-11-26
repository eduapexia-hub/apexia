# 05 — GRAND BLUEPRINT: THE APEXIA JOBS UNIVERSE
## Page by page · button by button · click by click

**Source bible:** 20 files / 5 folders · 48,624 words · every page read
**Authority universe reconstructed:** 218 unique official hosts · 14 categories
**Exam→post mapping:** 55 exam rows across two independent CSV tables
**Production:** `https://apexiawb.pages.dev` · Next.js 15.1.6 static export · Cloudflare Pages · Supabase
**Mode:** GATED — awaiting `APPROVED`

---

## 0. Ingestion — nothing left unread

**Completeness gate: 20 files found / 20 read / 20 extracted = PASS.**

| Folder | File | Type | Pages | Words | What only it offers |
|---|---|---|---|---|---|
| **1stSearch** | `Adhoc.pdf` | PDF | 1 | 154 | "Specialized Departmental Notifications" concept; syllabus-revision disclaimer wording; the WBP Constable single-written-exam change |
| | `CSV.pdf` | PDF | 2 | 511 | 32-row exam→posts→stages→syllabus table (comma-quoted, clean) |
| | `WebsiteLists` | Doc | — | 922 | Categorised master site list; the "decentralised recruitment" framing; per-site post purposes |
| | `WB Competitive Exams List.md` | MD | — | 2,139 | Categorised breakdown of every WB competitive exam by umbrella body |
| **2search** | `CSV` | Doc | — | 882 | **Richest exam table:** 23 rows, full A–Z post coverage per exam, complete syllabus text |
| | `Competitive Examinations Directory.pdf` | PDF | 8 | 2,224 | Narrated exam directory |
| | `Competitive Exams Directory.md` | MD | — | 2,498 | Same, searchable |
| **Ecosystem** | `A` | PDF | 6 | 1,741 | Authority → parent department → exam modality table |
| | `B` | PDF | 9 | 2,310 | Authority ↔ exam ↔ post cross-index |
| | `C` | PDF | 39 | 7,168 | **Group A / B / C post-level tables:** designation → department → recruiting authority → exam → qualification → selection procedure |
| | `D` | PDF | 3 | 694 | **Postal addresses**; `[V]`/`[K]` verification tiers |
| **Test+recruitment** | `A` | Doc | — | 2,710 | **R1–R6 role taxonomy**; `WB-REC-001…010` IDs; post-by-post selection stage map; employer→exam-authority map; vendor-vs-authority rule; verified-open list |
| | `B(Best).pdf` | PDF | 9 | 2,443 | Reference directory + portal audit; Group B/C dissolution history |
| **WebsitesTotalJobs** | `BestOne` | Doc | — | 2,143 | **129 numbered bodies** with names + domains, A–M categorised |
| | `Nice` | Doc | — | 1,551 | **Most current & careful** (17 Nov 2026): 10 numbered sections, deep links, "do not get fooled" notes |
| | `Volume 1` | PDF | 22 | 5,585 | Ecosystem audit register; first-pass verified counts |
| | `Volume 2` | PDF | 12 | 4,711 | University sub-directory (31 state + 6 specialised); PSU expansion |
| | `Volume 3` | PDF | 5 | 2,406 | `WB-UNI-xxx` university register + recruitment matrix |
| | `Volume 4` | PDF | 9 | 3,298 | `WB-MUN-xxx` municipal corps, ULBs, NAs, `WB-DA-xxx` development authorities |
| | `Volume 5` | PDF | 7 | 2,534 | **The consolidation:** R1–R7 taxonomy, executive counts, evidence keys, master register |

**Nothing in the corpus contradicts the file manifest from the previous phase.** The four AI builds' 321-domain union is now superseded by this first-hand 218-host extraction plus named bodies that have no URL — exactly the upgrade Q6 was asking for.

### The three facts that change the design

1. **`wbgdrb.org` — West Bengal Group-D Recruitment Board** exists and appears in `BestOne`, which the four AI builds never listed.
2. **Every one of the 23 districts has a recruitment page at a predictable path** — `<district>/notice_category/recruitment/` (21 of 23), `/notice/recruitment` for North 24 Parganas, `/recruitment` for South 24 Parganas. That is a machine-watchable pattern, and it is where Anganwadi, NHM, ASHA, DM-office and district-court jobs actually appear. No AI build used it.
3. **The corpus is explicitly self-aware about its own limits.** Volume 5 names six unresolved candidates and states it is "not claimed to be 100% exhaustive". Ecosystem D tiers every authority `[V]` verified-live or `[K]` knowledge-based. **This is the trust model the product must inherit** — not a green tick on everything.

---

## 1. The merged universe

### 1.1 Websites — 218 unique hosts

| Category | Count | Examples |
|---|---|---|
| State departments & directorates | 52 | `finance.wb.gov.in`, `wbfisheries.wb.gov.in`, `wbtourism.gov.in` |
| District portals (all 23 + collectorate) | 27 | `purulia.gov.in`, `ddinajpur.nic.in`, `kolkatacollectorate.wb.gov.in` |
| Education boards & universities | 21 | `wbbpe.wb.gov.in`, `westbengalssc.com`, `wbjeeb.nic.in`, `webscte.co.in` |
| Municipal & urban bodies | 21 | `kmcgov.in`, `myhmc.in`, `siligurismc.in`, `mscwb.org`, `kmda.wb.gov.in` |
| Recruitment commissions & boards | 19 | `psc.wb.gov.in`, `prb.wb.gov.in`, `hrb.wb.gov.in`, `wbgdrb.org` |
| Police, fire, correctional | 9 | `wbpolice.gov.in`, `kolkatapolice.gov.in`, `wbfes.gov.in` |
| Health & family welfare | 9 | `wbhealth.gov.in`, `hr.wbhealth.gov.in`, `wbsapcs.wbhealth.gov.in` |
| PSUs & corporations | 9 | `wbidc.com`, `wbtdcc.org`, `wbstcb.bank.in`, `dpl.net.in` |
| Transport | 8 | `nbstc.in`, `sbstconline.co.in`, `calcuttatramways.com` |
| Master / umbrella portals | 7 | `wb.gov.in`, `igod.gov.in`, `westbengal.s3waas.gov.in`, `employmentbankwb.gov.in` |
| Panchayat & rural | 5 | `prd.wb.gov.in`, `wbprms.in`, `anandadhara.wb.gov.in` |
| Judiciary | 5 | `calcuttahighcourt.gov.in`, `ecourts.gov.in`, `westbengal.nalsa.gov.in` |
| Power | 4 | `wbsedcl.in`, `wbsetcl.in`, `wbpdcl.co.in`, `wberc.gov.in` |
| Named in the corpus but no URL yet | ~45 | 6 unresolved in Vol 5 + university/DA/mission cells |
| **Total reachable directory** | **218** | |

### 1.2 Confidence — inherited from the corpus, not invented

| Tier | Rule | Count |
|---|---|---|
| **A — Verified official** | Named in 3+ independent files **and** on a `.gov.in` / `.nic.in` / known official domain | 61 |
| **B — Official** | Named in 2+ files, or 1 file + official domain | 41 |
| **C — Cross-check only** | Single-file mention, or a temporary cycle-specific domain | 116 |
| Legacy / retired | `wbpsc.gov.in`, `wbbpe.org`, `wbbprimaryeducation.org` — kept visible and flagged, never linked as primary | 4 |

### 1.3 Exams — 55 rows, 38 distinct examinations

From the two CSVs plus Ecosystem C. Shape of every row:
`exam → conducting body → A–Z posts covered → selection stages in order → subjects`.

Coverage spans WBCS Groups A–D, Miscellaneous, Clerkship, Food SI, ICDS Supervisor, Audit & Accounts, Judicial Service, Fire Operator, KPS, WBP/KP SI, WBP/KP Constable, Excise Constable, Jail Warder, Primary TET, Upper Primary TET, SLST, School Group C/D, Panchayat/DLSC, Municipal Services, WBHRB Health, High Court clerical/Group D, WEBCSC co-operative — plus 12 more from the 1stSearch table.

### 1.4 Posts — Group A / B / C tables

Ecosystem C supplies post-level rows: **designation → department → recruiting authority → examination → qualification → selection procedure.** This is what answers the owner's requirement *"which website conducts for which exams and for which positions"* as a queryable relation rather than prose.

---

## 2. The grand information architecture

The owner's ordering, honoured exactly:

```
/jobs
  ┌─────────────────────────────────────────────────────────────┐
  │  1  OPEN RIGHT NOW          ← live engine, the headline shelf │
  │     grouped: Closing soon · Open · Date awaited · Closed     │
  │     every row: dates, posts, advt no., apply link            │
  ├─────────────────────────────────────────────────────────────┤
  │  2  EVERY WEBSITE A–Z       ← the register, all 218          │
  │     A–Z rail + 14 categories + role/trust/health badges      │
  ├─────────────────────────────────────────────────────────────┤
  │  3  EXAM WEBSITES           ← only bodies that conduct tests │
  │     body → exam → posts → stages → subjects                  │
  └─────────────────────────────────────────────────────────────┘
```

Three **shelves** stacked on one short hub page, each showing a preview and a count, each expanding in place into its full sub-listing. A sticky shelf-switcher at the top jumps between them. Nothing opens a new page just to change a filter.

### Why shelves and not tabs
The owner asked for a vertical order *and* for "subfolders that open up one by one". Tabs hide two thirds of the product behind a click and break the top-to-bottom story. Shelves keep the whole universe visible in one scroll, keep the URL stable, and let a first-time user see *there are three kinds of things here* in one glance.

---

## 3. Page by page, button by button, click by click

### 3.1 `/jobs` — the hub

**Above the fold (0–700 px)**

| Element | Behaviour on tap |
|---|---|
| Judge-strip: `218 official websites · 14 categories · 23 districts · N open vacancies` | numbers are live; tapping *open vacancies* scrolls to Shelf 1 |
| H1 `The whole West Bengal job universe.` / gold `One home.` | — |
| Search field (sticky on scroll) — searches **all three shelves at once** | results replace the shelves with a unified result list, grouped by shelf |
| Three shelf cards with live counts and a 1-line explainer | taps scroll to that shelf |

**Shelf 1 — OPEN RIGHT NOW**

| Element | Behaviour |
|---|---|
| Shelf header: `OPEN RIGHT NOW` + count + `See all N →` | expands the shelf to full list in place |
| Status groups (the "subfolders"): **Closing soon** (amber solid) · **Open** (green solid) · **Date awaited** (dashed outline) · **Closed** (muted, collapsed by default) | each group is a collapsible folder, open/closed state remembered |
| Vacancy row: authority + domain · title (EN + বাংলা) · `Advt. No.` · **posts (tabular)** · qualification · pay · last date · status pill · `☆` save | row tap → `/jobs/vacancy/[slug]` |
| Row buttons: `Apply ↗` (official domain, new tab, `rel="noopener"`) · `Notice ↗` · `☆ Save` | `Apply` never leaves Apexia until the last click |
| Empty state | "Nothing open matches that. Try `nurse`, `WBPSC`, `Purulia`." + `Clear filters` |
| Bottom of shelf: `Closed — kept for reference (N)` collapsed | expands; never deleted |

**Shelf 2 — EVERY WEBSITE A–Z**

| Element | Behaviour |
|---|---|
| Category chips (h-scroll): All · Commissions · Police · Health · Education · Municipal · Panchayat · Power · Transport · Courts · PSUs · Departments · Districts · Master portals | chip filters; count updates with `aria-live` |
| `⚙ Filters` button | opens bottom sheet: Role · Trust · Health · Has-URL · Verified tiers |
| Collapsible legend: **Conducts the exam** / **Publishes notices** / **Employer** / **Apply portal** / **Master directory**, plus the trust dots | explains the badges in one line each |
| `Start here` — 10 principal authorities as larger cards | tap → authority page |
| A–Z rail (sticky right edge on mobile → letter scrubber; horizontal row on desktop) | letters with no entries are muted and non-tappable |
| Authority row: name (EN) / নাম (BN) · host in mono · ROLE tag · TRUST dot · **source-health chip** · `›` | row tap → `/jobs/authority/[slug]` |
| `⬇ Download the full list (CSV)` | generates from the same JSON; includes tier + source count |

**Shelf 3 — EXAM WEBSITES**

| Element | Behaviour |
|---|---|
| Explainer: *"Some websites run the exam themselves. Some only publish the job. These below run the exam."* | — |
| Body card: emblem/initials · body name · `Conducts the exam` badge · exams it runs (chips) | tap → `/jobs/authority/[slug]#exams` |
| Grouping toggle: **By body** ⇄ **By exam** | one tap flips the same data |
| Exam row (when grouped by exam): exam name · body · posts covered (chips) · stages in order · subjects | tap → `/jobs/exam/[slug]` |

**Sticky bottom bar inside `/jobs`**: shelf switcher (3 dots + current label) + `Search` + `Saved ☆`

---

### 3.2 `/jobs/vacancy/[slug]` — one vacancy

```
Header      status pill · authority · Advt/Memo no. · ☆ Save · Print
Dates       4 tiles: Notification · Apply from · Last date · Exam date
            each with an explicit "Not announced" state
Posts       total + category split table + pay level
Eligibility qualification · age window · experience · domicile
Selection   stages in order, each with a test-type tag
WHAT TO STUDY  → links into the Syllabus Engine for this exam   ◀ the Apexia advantage
Official    Apply ↗ · Notification ↗ · Authority page
Honesty     source tier · corroboration count · "sources differ" note if any
```

Every date tile, every count, every fee renders `Not published` rather than a guess.

### 3.3 `/jobs/authority/[slug]` — one website

```
Identity    name EN/BN · host · address (where known) · role · trust tier
About       one plain sentence: what this body does
What it hires   cadres grouped by group (A/B/C/D) with qualification
Runs these exams   exam chips → exam pages
Open vacancies here   cross-linked, live
Its notices     kind-tagged: vacancy · admit card · result · schedule · interview
Official pages  homepage ↗ · recruitment page ↗ (the 36 deep links)
Source health   "read successfully moments ago" / "we could not read this portal today"
Report an error
```

### 3.4 `/jobs/exam/[slug]` — one examination

```
Body + competency      who runs it, R1/R2/R5
Posts you can get      A–Z, from the CSV tables
Stages in order        numbered, with test type per stage
Subjects               per stage, verbatim from the official scheme
Study this now         → Syllabus Engine deep link
Official notice ↗
```

### 3.5 `/jobs/saved`, `/jobs/policy`, `/jobs/offline`, `/jobs/not-found`

Saved (localStorage, works offline) · content & corrections policy · offline notice sheet · section 404.

---

## 4. The live engine — how "first to publish" actually works

The requirement: *continuous periodic checks · auto-publish the moment a posting is spotted on credible official sites · no approval step.*

Static export cannot run a server. Zero budget forbids always-on compute in the naive sense. So the watchdog uses three free tiers together, and the site reads whichever is freshest.

```
   ┌──────────────────────────────────────────────────────────┐
   │  TIER 1 — CLOUDFLARE WORKER  ·  Cron Trigger  ·  every 15 min │
   │  free plan · no build minutes · 100k req/day                 │
   └──────────────────────────────────────────────────────────┘
        │  reads a priority list (~40 Tier-A sources that are
        │  reachable from Cloudflare edge — AWS, Cloudflare,
        │  .nic.in, .co.in, .com hosts)
        ▼
   fetch → normalise → hash → diff vs D1/KV last-known
        │
        ├── unchanged ................ stop (cheap)
        └── changed / new notice .... write to Supabase `job_notices`
                                     (append-only, with source_url,
                                      fetched_at, sha, kind, tier)
                                     + bump `jobs_live_version`
        ▼
   ┌──────────────────────────────────────────────────────────┐
   │  TIER 2 — GITHUB ACTIONS  ·  hourly  ·  free 2,000 min/mo │
   │  (≈720 min/month at 1 min/run — well inside the quota)    │
   └──────────────────────────────────────────────────────────┘
        │  handles what a Worker cannot: the walled `*.wb.gov.in`
        │  family, and anything needing a real browser
        ▼
   Playwright/Chromium against the 15 deep-linked recruitment pages
   + Google News RSS wire for every unreachable authority
   + Wayback diff for hosts that refuse cloud egress
        │
        └── corroboration test (below) → Supabase, same table
        ▼
   ┌──────────────────────────────────────────────────────────┐
   │  PUBLISH GATE — automatic, no human approval                │
   └──────────────────────────────────────────────────────────┘
   AUTO-PUBLISH when EITHER
     (a) the notice is read from a Tier-A verified official domain, or
     (b) two or more independent credible sources agree
         (official page + press wire, or two official pages)
   HOLD (never shown as live) when
     only one unverified/aggregator source exists
     → stored as "pending corroboration", visible on /jobs/policy counts
        ▼
   ┌──────────────────────────────────────────────────────────┐
   │  THE SITE — static snapshot + live overlay                  │
   └──────────────────────────────────────────────────────────┘
   first paint   = baked JSON  (instant, offline, 0 requests)
   hydration     = one Supabase read for notices newer than the
                   baked version, stale-while-revalidate
   service worker = precaches the snapshot; last-good data survives
                    offline and on Supabase outage
```

**Why this beats a rebuild-per-notice approach.** Rebuilding Pages on every notice would mean dozens of deploys a day and a slow, jittery product. Instead the **editorial spine is static** (authorities, exams, posts — these change rarely) and the **volatile layer is a database read** (vacancies, notices — these change constantly). First paint never waits for the network.

**Speed of publication.** Worker cron at 15 minutes ⇒ worst-case detection lag 15 min, typical 7. Most candidates hear about a notice the next day through a newspaper or a Telegram channel. A 15-minute window is not "first" in theory but is first in practice — and it is free.

**Honesty built in.** Every notice carries `source_tier`, `corroboration_count` and `fetched_at`. The UI shows the tier; it never prints a date.

---

## 5. Data model

```ts
type Tier = "A" | "B" | "C" | "legacy";
type Role = "conducts" | "notices" | "employer" | "apply" | "master";
type Health = "live" | "archive" | "unreadable" | "unknown";

interface Authority {
  slug; nameEn; nameBn?; host; url; deepLinks: {label,url}[];
  category; role; tier; sources: string[]; sourceCount: number;
  address?; phones?: string[]; emails?: string[];
  hiringGroups: ("A"|"B"|"C"|"D"|"contractual")[];
  runsExams: string[];              // exam slugs
  health: Health; healthCheckedAt: string;   // internal only
  notes?; legacyOf?: string;
}

interface Vacancy {
  slug; titleEn; titleBn?; authoritySlug; examSlug?;
  advertisementNo?; memoNo?;
  vacancies: number | null;          // null = not published, never 0
  breakup?: {category, posts}[];
  qualification?; ageMin?; ageMax?; fee?; payLevel?;
  applyFrom?: string; lastDate?: string; examDate?: string;
  mode: "online"|"offline"|"walk-in";
  applyUrl; noticeUrl?;
  stage: "notification"|"applying"|"admit-card"|"result"|"cancelled";
  tier; corroboration: number; origin: "official"|"press"|"archive";
  conflictingDates?: {sourceA,sourceB,note};   // → rendered as "sources differ"
}

interface Exam {
  slug; name; authoritySlug; postGroups: string[];
  stages: {n, name, type}[];  subjects: {stage, list}[];
  qualification?; syllabusEngineSlug?;   // the hand-off
}

interface Notice {
  id; authoritySlug; kind: "vacancy"|"admit"|"result"|"schedule"|"interview"|"notice";
  title; url; foundAt; sourceTier; corroboration;
}
```

**Generator contract:** `scripts/gen-jobs-data.mjs` fails the build if any authority lacks `slug,nameEn,url,category,role,tier` or any vacancy lacks `slug,titleEn,authoritySlug,stage,applyUrl`. A record that cannot satisfy the schema cannot ship.

---

## 6. Performance — the standing priority

The owner's rule: optimum speed is the ultimate goal, and it must survive the data going dynamic and heavy.

| Budget | Target | Mechanism |
|---|---|---|
| First paint `/jobs` | **< 1.0 s** LCP on 4G, budget Android | static HTML + baked JSON; no blocking network |
| JS added by Jobs section | **≤ 90 KB gzip** | islands only; no data-fetching in the shell |
| Total rows renderable | 218 authorities + 300 vacancies | virtualised list above 120 rows; below that, plain DOM |
| Live overlay cost | 1 Supabase read, ≤ 4 KB delta | `jobs_live_version` row first; fetch deltas only if changed |
| Search latency | < 16 ms per keystroke | pre-built lowercase index string per record; 200 ms debounce |
| Sheets/modals | one component, lazy-loaded | only the filter sheet is a separate chunk |
| Images | none | pure CSS + inline SVG + emoji; zero image bytes |
| Offline | full snapshot + saved items | service worker precache with version bump per release |
| Repeat visits | instant | SW-served HTML + `localStorage` snapshot |

**Hard rules:** no webfont · no icon library · no animation library · no CSS-in-JS runtime · no client-side router replaced · no per-row component that isn't memoised.

---

## 7. Editorial and trust rules (carried into code)

1. Never invent a vacancy, count, date, fee or age. `null` renders as **Not published**.
2. Never print a "last updated" date. Freshness is words, never numbers.
3. Never call a legacy domain the official one. `wbpsc.gov.in`, `wbbpe.org`, `wbbprimaryeducation.org` stay flagged `legacy`.
4. **Temporary application domains** (`applythrunet.co.in`, `icdspsbdn.in`, `coochbeharwb.in`) are shown as valid **only when an official notice names them** — this is the corpus's own rule.
5. **Vendor ≠ authority.** `wbprb.applythrunet.co.in` is a technology portal; the authority is WBPRB. The UI says so.
6. **Employer ≠ examiner.** Every vacancy shows who actually selects.
7. When two official pages disagree on a date, show both and say "sources differ".
8. A body with no evidence of its recruitment role is shown as `Cross-check only`, never deleted.
9. Dissolved bodies stay listed with a note: **WB Staff Selection Commission, dissolved 1 Sep 2017, duties merged into WBPSC** — so nobody chases a dead commission.
10. Madrasah Service Commission carries its live merger-pending status.

---

## 8. Build plan

| M | Milestone | Exit test |
|---|---|---|
| M1 | Data foundation: 218 authorities + 55 exams + Group A/B/C posts + 26-field vacancy schema; generator + validator | build fails on any incomplete record |
| M2 | Design tokens & components in Apexia gold/cream; `.btn/.chip/.tag/.input`; status shapes; role/trust/health badges; 16-icon inline set | contrast AA; greyscale-legible statuses |
| M3 | `/jobs` hub + three shelves + sticky shelf-switcher + unified search | 218 rows at 60 fps on 4× CPU throttle |
| M4 | Detail routes: vacancy · authority · exam · policy · saved · offline · not-found | `generateStaticParams` covers every slug; zero 404 in sitemap |
| M5 | Watchdog Tier 1: Cloudflare Worker + Cron + Supabase notices table + publish gate | a real notice appears on the live site within 15 min, unattended |
| M6 | Watchdog Tier 2: GitHub Actions hourly audit for walled hosts + news wire | corroboration counts populate; unreachable hosts show honest health |
| M7 | Learning hand-off: `examSlug → syllabusEngineSlug` wired on every vacancy and exam | every exam shows "Study this now" or an explicit "syllabus not mapped yet" |
| M8 | PWA, offline sheet, saved items, SW version bump | cold offline read works |
| M9 | QA: axe, Lighthouse, cross-browser, screenshot matrix, then push → Pages → re-verify live | all §6 budgets met on the live URL |

---

## 9. My decisions on the open questions

| Q | Answer |
|---|---|
| **Q7** — bottom nav | **Owner approved.** `Tests` moves inside `Learn` as a sub-tab. Nav becomes **Home · Jobs · Learn · Exams · Progress**. Jobs takes the second slot — highest intent, one thumb-reach from launch. |
| **Q10** — seed vs re-research | **Hybrid, and this is my decision.** Seed Tab 1 from the corpus (218 authorities, tiered as the corpus tiers them), then **re-verify the principal 11 authorities and every vacancy before first publish.** From M5 onward the watchdog keeps them current. Re-researching 218 sites from zero would burn the build window and add nothing the corpus hasn't already sourced. |
| **Q6** | Ignored per instruction — now moot, the research folder has been supplied. |
| **New Q11** | Should the three shelves be one page (recommended, chosen) or three separate tabs? I have built the blueprint for one page. Say the word and I will split it. |
| **New Q12** | Addresses and phone numbers: the corpus supplies **4 postal addresses and no phone numbers**. I can add a verified contact block per authority by reading each site during M1–M2, but it will only be as complete as the sites are. Confirm you want that (it adds roughly one build day) or leave contact details as a link to the official page. |

---

## 10. Handover discipline

A single cumulative handover is being maintained at the workspace root:
**`APEXIA_MASTER_HANDOVER.md`** — every phase, every decision, every rejected
alternative, every credential reference, every verification result, from the
previous agent's Wave 3.6 through this synthesis and the build that follows.
It is appended, never rewritten. On request it will be exported to DOCX/PDF with
the complete history and a SHA-256 fingerprint index.

---

## APPROVAL

Reply **APPROVED** to build exactly this, with answers to **Q11** and **Q12** if
you have them, and I start at M1.
Visual preview of the three shelves: `preview/jobs-grand-preview.html`.
