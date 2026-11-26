# 04 — MASTER DESIGN BRIEF
## Apexia · Jobs Section · "The Employment Register"

**Prepared for:** the owner · **Mode:** GATED — awaiting `APPROVED`
**Basis:** 129 files from 4 builds, fully read · 321-domain union · 15 measured
authority domains · the live production site · the locked Constitution

---

## 1. Executive summary

Apexia already tells a visitor what it is: *every West Bengal government job, one
golden home.* What it does not yet have is the place where that promise is kept.

The **Jobs section** becomes that place: a single warm-gold door with **two tabs**.

**Tab 1 — "Every Official Website"** is a complete, A–Z register of every West
Bengal recruitment authority, education board, department, district, municipal
body, PSU, court, health board and application portal — plus a clearly separated
All-India group. Every entry says **what the site is** (Role) and **how far to
trust it** (Trust). It is searchable, filterable, exportable, grouped A–Z, and
navigable one-handed on a ₹6,000 phone.

**Tab 2 — "Open Right Now"** is the live vacancy board. Every posting carries its
authority, advertisement or memo number, vacancy count with category split,
qualification, age, fee, pay level, application window, last date, exam date,
direct apply link and the official notification link — with a status you can read
without seeing colour. Where a number is not published, the row says so instead of
inventing one.

The synthesis insight: **the four source builds all built a jobs microsite and
stopped.** Apexia's advantage — the Syllabus Engine and the Learning Engine it
already owns — is only realised if every vacancy row ends with *"here is what this
exam asks you to study"*. So the Jobs section is not a dead end. It is the front
door into the rest of the product.

Three things make this better than any input:

1. **It uses Apexia's own face.** Warm gold `#FFC400`, cream `#FFFDF5`, ink
   `#451A03`, bold system sans, emoji marks, pill buttons. All four sources
   invented a navy-and-serif brand. That craft is harvested; that palette is not.
2. **It carries the union, not the best single.** 321 authorities against a
   previous best of 232, and 25 researched vacancy records with real advertisement
   numbers against a previous best of one.
3. **It is honest by construction.** Role, Trust, Data-quality and Source-health
   are fields in the schema, not sentences in a disclaimer. A figure that cannot
   be sourced cannot reach the screen.

---

## 2. Constitution compliance statement

| Locked directive | How this brief honours it | Phase-5 result |
|---|---|---|
| Gold `#FFC400` / cream / ink `#451A03` palette only | Every token comes from the recovered Apexia ramp. Navy, teal and serif from the sources are explicitly rejected (S02–S04). | **PASS** |
| Bold system sans, no webfont | Font stack unchanged from production; zero font files loaded. | **PASS** |
| Premium, expensive feel | Two-axis badges, tabular figures, tracked small-caps eyebrows, 44 px rows, considered empty states — craft borrowed from the best of the four. | **PASS** |
| No invented fact | 26-field record; `null` is a first-class value rendered as "Not published"; data-quality state gates every figure (D07, X13). | **PASS** |
| No "last updated" on screen | Freshness phrased, never dated (X06); internal `verified_at` never rendered. | **PASS** |
| Two tabs exactly | `?tab=websites` and `?tab=openings` on one route (I06). Route-per-section rejected (I07). | **PASS** |
| Static export must survive | JSON generated at build; detail pages via `generateStaticParams`; no server, no DB, no API route (T01–T03). | **PASS** |
| Zero budget | No dependency added; no icon library, no font file, no paid API. | **PASS** |
| Never ask for app connections | Content curated in-repo; owner tokens only. | **PASS** |
| Existing routes keep working | `/exams`, `/learn`, `/tests`, `/notifications`, `/syllabus-prototype` untouched; `/jobs` is additive and slotted into the existing bottom nav. | **PASS** |
| No dark pattern | No pop-up, no countdown, no pulse-dot (S14), no fake live badge (I23), no forced login. | **PASS** |
| Workspace < 50 MB | Data ships as generated JSON in the repo, not in the agent workspace. | **PASS** |
| Bilingual readiness | Every authority/post/status carries `en` + `bn`; un-authored Bengali degrades to English with the slot intact (X05). | **PASS** |

---

## 3. What was taken from whom — traceability

| Element in the master | From | Idea IDs | Why it won |
|---|---|---|---|
| Status engine (`closing→open→awaiting→closed`) | A1 | I01 | Only server-free, testable, honouring editorial priority |
| "Date awaited" / "Not published" | A1, B2 | I02, D07 | Rule expressed as a type and a string |
| A–Z rail with dead letters disabled + mobile scrubber | A1, A2, B1 + **X11** | I03, X11 | Universal, and mobile-corrected |
| `--header-h` deterministic offset | A1 | I04, S15 | Fixes a real Apexia defect |
| Stats strip | A1, B2 | I05 | Instant "is anything happening?" |
| Two tabs on one route | A1, B1 | I06 | Exactly the brief |
| Per-vacancy detail route keeping the official link | B1 | I08 | The only conversion that matters |
| CSV export of the directory | A2, B1 | I09 | Makes completeness auditable |
| `aria-live` result count | A2 | I10 | Accessibility leader |
| Skip link, gold focus ring | B1, A1 | I12, I13 | Cheap and correct |
| `.btn/.chip/.tag/.input` class layer | B2 | I14 | Reusable; re-skinned to gold/cream |
| Job card with status pill + "Minimum study" | B2 | I15 | Best single card in the corpus |
| "Closes in N days" | B2 | I16 | Factual urgency |
| "Start here — the principal exam authorities" | B1 | I18 | Directly answers the lost-user fear |
| Trust legend | B1 | I19 | A badge needs a key |
| Inline-SVG icons, no library | B2 | I20, X15 | Zero KB |
| 26-field vacancy record | A1 fields + B1 provenance | D05, D06, D07 | Union of the two best schemas |
| ROLE × TRUST authority model | A2 `role` + B1 `trust` + A1/A2/B1 `conductsExam` | D01–D04, X02 | Three sources each solved half |
| 15 deep-linked recruitment pages | A2, B2 | D11 | Jumps past homepages |
| Corrected domains (`hrb.wb.gov.in`, `wbbpe.wb.gov.in`…) | A2 | D12 | Fixes wrong URLs carried elsewhere |
| Notice kinds (admit / result / schedule…) | A2 | D08 | Matches what users actually hunt for |
| Exam anatomy (6 parts) | B2 | D09 | The bridge to the Syllabus Engine |
| `scope` WB / All-India / private | A1 | D13 | Keeps the WB count honest |
| District portals as a category | A1, A2, B1 | D14 | Where real hiring happens |
| Directory data | **union of all four** | — | 321 authorities vs 232 best |
| Vacancy data | A1 primarily | — | 25 researched records vs 1 |
| Bengali second line | A1 pattern + **X05** | C10, X05 | Bilingual promise |
| House editorial rules | B1 directive | C01–C03, C08, X12 | Written down once, enforced everywhere |
| Design tokens | **Apexia production** | S01, S07, S16, S17 | Only constitutionally valid source |

---

## 4. `[AGENT-ADDITION]`s in the final design

All fifteen from `03_COMPARISON_MATRIX.md` §4 are carried. The five that change
the product's shape:

- **X01 Three-intent opener** — the whole complexity problem solved with one
  question the user can answer about themselves rather than about our data model.
- **X03 `examsThisOpens`** — every vacancy hands off into the Syllabus Engine.
  This is Apexia's structural advantage and no source had it.
- **X04 Source-health chip** — turns my measured infrastructure limit into visible
  honesty instead of a green dot that lies.
- **X07 Saved + offline notice sheet** — the most useful free feature for a phone
  user on patchy data; needs no server.
- **X08 Status by shape + text + colour** — accessibility that costs nothing.

---

## 5. What was rejected, briefly

| Rejected | Why |
|---|---|
| Navy / indigo / teal palettes (S02, S04) | Directly contradicts the owner's colour lock |
| Serif display voice (S03) | Would break every existing Apexia page |
| Glassmorphism blur (S11) | Real GPU cost on the exact target device |
| Pulse-dot "live" indicator (S14) | Implies a live socket the product does not have |
| Marquee/gazette stamp & grain (I25, S09) | Charming, wrong brand temperature — parked |
| Route-per-section IA (I07) | Fragments the two-tab instruction |
| Postgres + Drizzle + API routes (T01) | Undeployable on static export; not zero-cost |
| Owner curator form (I22), alerts API (I24) | Need a server the owner does not have |
| "Est. Kolkata" masthead (C11) | Invents an institution and a founding fact |
| "Last verification: 18 Nov 2026" (C12) | Prints a date; violates rule 2 |
| 63-record "live board" (B1) as-is | 40+ duplicates of one feed; overstates breadth |

---

## 6. Design system

### 6.1 Colour tokens (added to the existing Tailwind v4 `@theme`)

```css
--color-gold:        #FFC400;  /* brand, primary CTA, active tab */
--color-gold-hi:     #FFE066;
--color-gold-mid:    #F59E0B;
--color-amber-600:   #D97706;
--color-amber-700:   #B45309;
--color-amber-800:   #92400E;
--color-ink:         #451A03;   /* headlines, primary text */
--color-ink-soft:    #78350F;   /* body */
--color-cream:       #FFFDF5;   /* page */
--color-cream-2:     #FFFBEB;   /* card */
--color-cream-3:     #FFF7D6;   /* inset / raised */
--color-cream-4:     #FFE9C7;   /* card border */
--color-cream-5:     #FDE68A;   /* hairline */
--color-open:        #65A30D;
--color-open-tint:   #A3C585;
--color-closing:     #D97706;
--color-awaiting:    #92400E;
--color-closed:      #9A8A78;
```

Gradient (existing, reused): `linear-gradient(180deg,#FFE066 0%,#FFC400 55%,#F59E0B 100%)`.

### 6.2 Semantic status — colour **and** shape **and** word (X08)

| Status | Shape | Fill | Border | Text |
|---|---|---|---|---|
| Closing soon | solid pill | `#D97706` | none | "Closes in 3 days" (white) |
| Open | solid pill | `#65A30D` | none | "Open" (white) |
| Awaiting date | **dashed** outline pill | transparent | `1.5px dashed #92400E` | "Date not announced" |
| Closed | muted pill | `#FFF7D6` | `1px solid #E8D9BE` | "Closed" (`#9A8A78`) |
| Official notice | **square** tag | `#FFF7D6` | `1px solid #FDE68A` | "Notice ↗" (`#92400E`) |

Shape differs per state, so the board is fully readable in greyscale.

### 6.3 Role × Trust badges (X02)

**Role** (what the site *is*) — small square tag, cream-3 fill:
`Conducts the exam` · `Publishes notices` · `Employer` · `Apply portal` · `Master directory`

**Trust** (how far to go) — 5 levels, shown as a filled/half/outline dot + word:
`Verified official` (solid gold dot) · `Official` (solid amber dot) ·
`Application portal` (half dot) · `Legacy / alternate` (outline dot) ·
`Cross-check only` (hollow, muted)

### 6.4 Typography

| Role | Size / weight | Notes |
|---|---|---|
| Page H1 | 32 / 34 px, 800 | ink; second line gold |
| Section H2 | 22 px, 800 | ink |
| Eyebrow | 11 px, 700, `.16em` tracking, uppercase | amber-800 (S06) |
| Row title | 15.5 px, 700 | ink, `line-clamp-2` |
| Meta | 13 px, 500 | ink-soft |
| Figure | 13–15 px, 700, **tabular-nums** (S07) | dates, counts, fees |
| Bengali | 14 px | Noto Sans Bengali from system stack |

### 6.5 Spacing, grid, radius

- 4-pt scale, mobile-first, 16 px gutters, 412 px comfortable well (S16).
- Cards `1.25rem` radius; pills `9999px`; inputs `1rem`.
- Two-column stat grid on mobile, four on ≥ 640 px.
- Detail pages: single column ≤ 640 px, definition-list at ≥ 768 px.

### 6.6 Iconography

One inline-SVG set, 16 icons, 1.75 px stroke, `currentColor` (X15). No library.
Emoji reserved for section marks only (S17), exactly as production does.

### 6.7 Motion

- 180–220 ms, `transform` / `opacity` only.
- Card hover lift `translateY(-2px)` (S12); touch devices get no hover state.
- Sheet slide-up 220 ms.
- Full kill-switch under `prefers-reduced-motion` (S13).
- **No** pulsing, no shimmer loops, no parallax.

### 6.8 Layered architecture

```
Tab shell                two tabs, gold underline
 ├─ Intent opener       X01 — three questions
 ├─ Result summary      "247 authorities · 18 open vacancies"
 ├─ Filter bar          search + chips + filter sheet trigger
 ├─ Grouped list        A–Z rail (X11) / status groups
 └─ Row                 role·trust badge, title en+bn, meta, status, actions
Detail views             /jobs/vacancy/[slug] · /jobs/authority/[slug]
```

---

## 7. Information architecture

```
Bottom nav (existing, 5 slots — unchanged in count)
  Home · Exams · Learn · Tests · Progress
  → "Jobs" replaces nothing; it is added as the 6th slot on desktop
    and as the second slot (after Home) in the mobile nav's overflow sheet
  → preferred: swap "Tests" into "Learn" as a sub-tab and give West Bengal
    its own Jobs slot. OPEN QUESTION Q7 — owner decides.

/jobs                          Jobs hub · tabs
     ?tab=websites   (default) Tab 1 — Every Official Website
     ?tab=openings             Tab 2 — Open Right Now
/jobs/vacancy/[slug]          one vacancy, child-simple
/jobs/authority/[slug]        one authority: what it is, what it hires, its notices
/jobs/policy                  content & corrections policy (X14)
/jobs/offline                 saved vacancies + offline notice sheet (X07)
/jobs/404                     not-found inside the section (G07)
```

**User flows**

1. *"I need a job soon"* → Intent opener → Tab 2, pre-filtered `status=open`,
   sorted closing-first → row → detail → **Apply on the official site ↗** or
   **What this exam asks →** (Syllabus Engine).
2. *"Which body hires nurses?"* → Tab 1 → chip `Health` → row → authority page →
   its notices + deep-linked official recruitment page.
3. *"I have a B.Sc. What can I apply for?"* → search `B.Sc` → matches qualification
   text across both tabs.
4. *"Is the Panchayat portal real?"* → search `panchayat` → role chip
   `Conducts the exam` vs `Publishes notices` + trust dot + source-health chip.
5. *"Show me the notice PDF"* → row → detail → `Official notification ↗` (never a
   mirrored copy).

---

## 8. Page-by-page blueprint

### 8.1 `/jobs` — Tab 1: Every Official Website

| # | Section | Content | CTA |
|---|---|---|---|
| 1 | Section header | eyebrow `JOBS · WEST BENGAL` · H1 **"Every Official Website."** / gold **"A to Z."** · one trust line (non-dated) | — |
| 2 | **Intent opener (X01)** | "What do you need right now?" → `A job soon` · `I'm preparing for an exam` · `I just need the official site` | 3 large gold-outline buttons |
| 3 | Stats strip | `321 authorities` · `14 categories` · `23 districts` · `18 with open vacancies` (tabular) | — |
| 4 | Search + filter | full-width search; chips: All · Commissions · Police · Health · Education · Municipal · Panchayat · Power · Transport · Courts · PSUs · Departments · Districts · All-India; `Filters` button → bottom sheet (X09) | — |
| 5 | **Trust legend + role key (I19, X02)** | collapsible, one line each, plain words | "How to read this" |
| 6 | **Start here (I18)** | 8 principal exam authorities, larger cards, gold top-rule | row tap |
| 7 | A–Z directory | sticky letter scrubber (X11), grouped rows | row tap → authority page |
| 8 | Export | "Download the full list (CSV)" (I09) | — |
| 9 | Safety note | "Check the last date in the official notice before you apply." (C08) | — |

**Authority row anatomy** — 72 px, full-width tap:
`[gold left rule] · Name (en) / নাম (bn) · host in mono · ROLE tag · TRUST dot ·
source-health chip · →`

### 8.2 `/jobs?tab=openings` — Tab 2: Open Right Now

| # | Section | Content | CTA |
|---|---|---|---|
| 1 | Section header | eyebrow `JOBS · OPEN RIGHT NOW` · H1 **"Apply Before It Closes."** / gold **"Nothing Missed."** | — |
| 2 | Stats strip | `18 open` · `12,765 posts on the board` · `3 closing this week` · `checked moments ago` (X06 — no date) | — |
| 3 | Search + sort | search; sort `Closing first` / `Newest` / `Most posts` | segmented control |
| 4 | Grouped list | `Closing soon` → `Open` → `Date not announced` → `Closed` (collapsed) | — |
| 5 | Vacancy row | authority + host · title (en/bn) · `Advt. No.` · **posts (tabular)** · qualification · pay · last date + shape-coded status · `Saved ☆` | `View ↗` |
| 6 | Empty / offline state | "Nothing open matches that. Try `nurse`, `WBPSC`, `Purulia`." + `Clear filters` (I11, G06) | — |

### 8.3 `/jobs/vacancy/[slug]`

Header (title, authority, status) → **Dates** (published / apply window / last
date / exam date, each with "not announced" fallback) → **Posts & pay** (count,
category split, pay level) → **Who can apply** (qualification, age window) →
**Selection** (stages in order) → **What this exam asks you to study** (X03 →
Syllabus Engine, 6-part anatomy per D09) → **Official links** (apply ↗, notice ↗,
authority page) → **Sources & honesty** (X12 "sources differ" note when relevant,
data-quality chip, non-dated freshness) → footer actions: `Save`, `Print notice
sheet` (X07).

### 8.4 `/jobs/authority/[slug]`

What it is (role + trust + one plain sentence) → **What it hires** (cadres
grouped) → **Its open vacancies** (cross-linked) → **Its notices** (kind-tagged,
D08) → **Official recruitment page ↗** (deep link, D11) → **Source health** (X04)
→ "Is this the right body?" (role explainer).

### 8.5 `/jobs/policy` (X14)
What we do · what we never do · how we source · how to report an error · how
corrections work. Plain language. No date fields.

---

## 9. Final content — headlines, copy, microcopy, SEO

**H1 (Tab 1)** — `Every Official Website.` / gold `A to Z.`
**H1 (Tab 2)** — `Apply Before It Closes.` / gold `Nothing Missed.`
**Section intro** — "Every West Bengal recruitment authority, education board,
department, district, municipal body, PSU, court and application portal — kept in
one honest list. If a site belongs to the Government of West Bengal, it is here."

**Trust line (non-dated, X06)** — "Checked against official sources. When a
number is not published, we say so — we never guess."

**Intent opener** — "What do you need right now?"
`A job I can apply for` · `The exam I have to prepare for` · `Just the official website`

**Microcopy**
- Empty: "Nothing matches that yet. Try `nurse`, `WBPSC` or `Purulia`."
- Missing date: "Date not announced" · "Waiting for the official notice"
- Missing count: "Posts not published — see the notice"
- Closed: "Closed. The notice stays here for reference."
- Wall: "We could not read this portal today. The official link still works."
- Safety: "Always check the last date in the official notice before you pay or apply."
- Save: "Saved. It will be here even without internet."

**SEO**
- Title (Tab 1): `All West Bengal Government Recruitment Websites, A to Z — Apexia`
- Title (Tab 2): `West Bengal Government Jobs Open Now — Apexia`
- Description (Tab 1): `A complete A–Z directory of every West Bengal government recruitment website — commissions, police, health, education, courts, PSUs, districts and application portals. Every link traced to an official domain.`
- Description (Tab 2): `West Bengal government vacancies open for application, with advertisement numbers, post counts, qualifications, last dates and direct official links. Nothing invented, nothing guessed.`
- `JobPosting` schema on each vacancy (X10); `Organization` on each authority.

---

## 10. Technical architecture

**Stack** — unchanged and locked: Next.js 15.1.6 · React 19 · TypeScript ·
Tailwind v4 · `output: "export"` · Cloudflare Pages `apexiawb` · Supabase
`grpljrehqhauydoxvgwx` (optional, unused this phase).

**Why not the sources' stack:** Drizzle + `pg` + API routes need a long-running
Node server. Static export has none. Zero budget forbids a managed DB tier. The
sources were unbuildable as delivered; adopting them would break the live site.

**Folder structure (additive only)**
```
src/app/jobs/page.tsx                 tab shell (?tab=)
src/app/jobs/vacancy/[slug]/page.tsx  generateStaticParams
src/app/jobs/authority/[slug]/page.tsx
src/app/jobs/policy/page.tsx
src/app/jobs/offline/page.tsx
src/app/jobs/not-found.tsx
src/components/jobs/                  TabShell, IntentOpener, AuthorityRow,
                                      VacancyRow, StatusPill, RoleTrustBadge,
                                      FilterSheet, AzRail, SaveButton, StatStrip
src/data/jobs/                        authorities.json  vacancies.json
                                      categories.json   sources-health.json
scripts/gen-jobs-data.mjs             validated → public/data/
public/data/jobs-*.json               static, hashed, SW-precached
```

**Data flow**
```
research (repo Markdown/CSV, human-verified)
   → scripts/gen-jobs-data.mjs  (schema validation, error on missing required field)
   → public/data/jobs-authorities.json + jobs-vacancies.json
   → next build (static export)
   → push main → Cloudflare Pages → verify live JSON hash + SW version
```

**Refresh discipline (I23 adapted).** No server sync. Content is refreshed by
running the generator and pushing — which is how the owner's other content already
works — and the UI states freshness in words, never a date. A per-authority
`source-health.json` carries the last measured reachability result (X04), so the
page can say honestly that a portal was unreadable today.

---

## 11. Quality targets

| Area | Target | How it will be evidenced |
|---|---|---|
| Accessibility | WCAG 2.2 AA | axe-core run on every route; 0 critical; status never colour-only (X08); 44 px targets; `aria-live` counts; skip link; keyboard-only pass |
| Core Web Vitals | LCP < 2.5 s (4G, budget Android emulation) · CLS < 0.05 · INP < 200 ms | Lighthouse CI on `/jobs` both tabs + one detail page |
| Bundle | ≤ 120 KB gzip JS added by the Jobs section | `next build` output diff |
| Data | 100 % of authority records have `name, url, role, trust, category, letter`; 100 % of vacancies have `title, authority, status` and an official URL | generator fails the build otherwise |
| SEO | unique title + description per route; `JobPosting` + `Organization`; canonical; sitemap entry | crawl of the exported `out/` |
| Responsive | 360 · 390 · 412 · 768 · 1024 · 1440 | screenshot matrix |
| Browsers | Chrome, Firefox, Safari (iOS), Samsung Internet | Playwright + device emulation |
| Offline | `/jobs/offline` + saved vacancies read with the network off | cold-offline emulation |
| Security | no secret in bundle, no inline event handlers, CSP-compatible headers | `grep` of `out/` + `_headers` review |

---

## 12. Build plan

| Milestone | Content | Exit test |
|---|---|---|
| **M1 — Data foundation** | 26-field vacancy schema, authority schema, merge 321 domains + 36 deep links, generator script, validation | generator passes; every record complete; JSON hashed |
| **M2 — Design tokens** | gold/cream tokens into `@theme`, `.btn/.chip/.tag/.input` layer re-skinned, tabular numerals, status shapes, Role×Trust badges, icon set | token page renders; contrast AA verified |
| **M3 — Tab shell + Tab 1** | `/jobs` with `?tab=`, intent opener, stats, search, chips, filter sheet, A–Z scrubber, authority rows, CSV | 321 rows scroll at 60 fps on 4× CPU throttle |
| **M4 — Tab 2** | vacancy board, status grouping + sort, vacancy rows, save, empty/offline states | all four status shapes readable in greyscale |
| **M5 — Detail pages** | vacancy + authority + policy + not-found | `generateStaticParams` covers all slugs; no 404 in the sitemap |
| **M6 — Handoff to learning** | `examsThisOpens` wiring into the Syllabus Engine | every vacancy shows a study link or an explicit "no syllabus mapped yet" |
| **M7 — PWA + offline** | SW precache of jobs JSON, offline page, saved items | network-off cold read works |
| **M8 — QA + release** | axe, Lighthouse, cross-browser, screenshot matrix, then build → verify → push `main` → re-verify live | all §11 targets met on the live URL |

Each milestone: build → lint → typecheck → test → fix, before the next begins.

---

## 13. Risks, assumptions, open questions

**Risks**

| # | Risk | Mitigation |
|---|---|---|
| R1 | `*.wb.gov.in` is unreachable from this cloud server, so live figures for WBPSC/WBPRB/Police/Panchayat/Health cannot be re-verified directly | Four-channel retrieval (search index → news wire → Wayback → OCR of mirrored PDFs); per-row source-health chip (X04); figures that cannot be sourced render as "not published" rather than guessed |
| R2 | The 321-domain union is a **second-hand** derivative — the five original research folders were not in the supplied Drive folder | Treat every entry as a claim; verify the 8 principal authorities by hand first; mark unverified ones with the `Cross-check only` trust level instead of deleting them |
| R3 | Merging four dictionaries produces near-duplicates (`mscwb.org` vs `wbmsc.com`, `wbbpe.org` vs `wbbpe.wb.gov.in`) | Explicit alias/legacy field (B1's `legacy` trust level) instead of silent dedupe — the owner asked that nothing be dropped |
| R4 | The bottom nav has 5 slots and Jobs would be a 6th | Q7 below; until decided, Jobs is reached from `Exams` and the home hero, with no nav change |
| R5 | Bilingual authoring is a large, human task | Slots are rendered and populated incrementally; nothing waits on it |
| R6 | Vacancy freshness decays the moment the build ships | Generator is re-run on every update; status is computed from dates at render, so a row closes itself correctly with no rebuild |

**Assumptions (flagged, not hidden)**
1. The owner wants the directory A–Z *and* grouped by category — both are provided.
2. Closed vacancies stay visible behind a toggle (Q2).
3. All-India/central authorities are included but never counted in the WB total (Q4).
4. The five original research folders will be supplied later; the union is a placeholder until then (Q6).

**Open questions for the owner**

| # | Question |
|---|---|
| **Q6** | The Drive folder contained only the four *outputs*. Can you share the five original research folders (`1stSearch`, `2search`, `Ecosystem`, `Test+recruitment`, `WebsitesTotalJobs`)? They would replace the second-hand union with first-hand coverage. |
| **Q7** | Where should **Jobs** live in the bottom nav? (a) replace `Tests` and move Tests inside Learn · (b) 6th slot, scrollable · (c) keep 5 slots and reach Jobs from the home hero + Exams. My recommendation: **(a)** — Jobs is the highest-intent action for a visitor. |
| **Q8** | Should the Delhi/central authorities be shown by default or behind an "All-India" toggle? Default-on is more complete; default-off is cleaner. |
| **Q9** | Do you want a Bengali-first mode (Bengali headline, English second) as the default for the Jobs section on the live site? |
| **Q10** | Should the 25 researched vacancies from the strongest source be treated as the seed set, or would you rather I re-research all live WB vacancies from scratch before the first build? |

---

## APPROVAL GATE

Per `EXECUTION_MODE = GATED`, I stop here.

Reply **APPROVED** to build exactly this, or give edits — in particular your
answers to **Q6–Q10** and to **Q7** (bottom-nav placement), which changes the
first milestone. A visual preview of Tab 1 and Tab 2 in Apexia's real colours is
at `preview/jobs-master-preview.html` — open it before deciding.
