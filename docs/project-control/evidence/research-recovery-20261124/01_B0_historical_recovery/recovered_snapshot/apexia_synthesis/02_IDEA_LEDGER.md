# 02 — IDEA LEDGER

Every idea, judged individually on merit. A strong idea is never dropped because
its source was weak; a weak idea is never kept because its source was strong.
Verdicts: **ADOPT** · **ADAPT** · **MERGE** · **PARK** · **REJECT**.
`CF` = Constitution fit (1–5).

---

## A. Data model & taxonomy

| ID | Idea | Source | Cat | Q | CF | Verdict | Reason |
|---|---|---|---|---|---|---|---|
| D01 | `conductsExams: boolean` — separate the body that *runs the written test* from the body that *publishes vacancies* | A1 `sites.ts`, A2 `directory.ts`, B1 `official-sources.ts` | data | 5 | 5 | **MERGE→D03** | All three converged on it independently. Strongest shared insight in the corpus. Becomes one axis of the merged model. |
| D02 | 5-value `role`: `conducts / notices / employer / apply / directory` | B2 `directory.ts` | data | 5 | 5 | **MERGE→D03** | More precise than a boolean. Merged with D01. |
| D03 | **Two-axis authority model: ROLE × TRUST** (merged D01+D02+D04) | A1+A2+B1+B2 | data | 5 | 5 | **ADOPT** | `role ∈ {conducts, notices, employer, apply, umbrella}`; `trust ∈ {verified-official, official, application, legacy, cross-check}`. Explains *what a site is* and *how much to trust it* in one glance. |
| D04 | 5-value trust ladder `official / official-reference / application / legacy / cross-check` | B1 | data | 4 | 5 | **MERGE→D03** | Best trust vocabulary. Kept, but relabelled for a person, not an auditor. |
| D05 | 18-field vacancy schema with `verification`, `origin`, `verifiedOn` provenance | B1 `seed-jobs.ts` | data | 5 | 5 | **ADOPT** | Governance in the schema, not in a comment. The only way to keep the no-invention rule honestly. |
| D06 | 24-field vacancy schema with advertisement no., memo no., pay level, edit window, per-record note | A1 `jobs.ts` | data | 5 | 5 | **MERGE→D05** | Its *fields* are richer than B1's; B1's *provenance* is better. Merged into one 26-field record. |
| D07 | `vacancies: number \| null` — null means "not published", never 0 | A1, B1 | data | 5 | 5 | **ADOPT** | Exactly the no-invention rule, expressed so the compiler enforces it. |
| D08 | Notice-kind taxonomy `vacancy/admit/result/schedule/interview/notice` | A2 `sync.ts` | data | 5 | 4 | **ADOPT** | A user hunts for a result far more often than a vacancy. Free richness. |
| D09 | Exam anatomy in 6 parts: posts → subjects → stages → eligibility → about → syllabus | B2 `exams-explorer.tsx` | data | 5 | 5 | **ADOPT** | The natural bridge from Jobs to the Syllabus Engine. |
| D10 | 24 exams with ordered stages + syllabus summary + qualification level | A2 `exams.ts` | data | 4 | 4 | **ADAPT** | Keep the data shape; it overlaps Apexia's existing `/exams`, so it is demoted to a *link* from a vacancy rather than a new exam library. |
| D11 | 15 deep-linked official **recruitment pages** (not homepages) | A2 `sync.ts`, B2 | data | 5 | 5 | **ADOPT** | `/advertisement.jsp`, `/recruitments`, `/notice/recruitment_notice`… leaps past a homepage. Highest-value research artefact in the corpus. |
| D12 | Corrected authority domains (`hrb.wb.gov.in`, `wbbpe.wb.gov.in`, `prb.wb.gov.in`, `mscwb.org`) | A2 | data | 5 | 5 | **ADOPT** | Fixes wrong domains carried by other builds (`wbhrb.in`, `wbbpe.org`, `wbprb.in`). |
| D13 | Distinct `scope`: WB / All-India / private portal | A1 `sites.ts` | data | 4 | 5 | **ADOPT** | Lets a WB aspirant see central jobs without polluting the WB count. |
| D14 | District portals as a first-class category (all 23) | A1, A2, B1 | data | 4 | 5 | **ADOPT** | Where ICDS/NHM/contractual hiring actually happens. Nobody should have to guess. |
| D15 | `letter` precomputed on each record for A–Z grouping | B1 | data | 3 | 5 | **ADOPT** | Cheapest possible win for a 320-row grouped list. |

## B. Interaction & components

| ID | Idea | Source | Cat | Q | CF | Verdict | Reason |
|---|---|---|---|---|---|---|---|
| I01 | **Pure status engine**: `jobStatus()` → `awaiting/open/closing/closed`, `STATUS_ORDER` (closing→open→awaiting→closed), `daysLeft()` | A1 `lib/board.ts` | logic | 5 | 5 | **ADOPT** | Best code in the corpus. Static-export-safe, testable, and it encodes editorial priority. |
| I02 | "Date awaited" / "Dates not announced yet" instead of a guessed date | A1, B2 | copy | 5 | 5 | **ADOPT** | The rule made visible. |
| I03 | A–Z rail with `presentLetters` — dead letters disabled | A1, A2, B1 | UI | 5 | 5 | **ADOPT** | Prevents a dead-end tap on a 320-row list. |
| I04 | Sticky control bar offset by `--header-h` CSS var | A1 | UI | 5 | 5 | **ADOPT** | Fixes Apexia's real overlap defect. |
| I05 | Stats strip: open now · total vacancies · closing in 7 days · last verified | A1, B2 | UI | 5 | 4 | **ADAPT** | Adopt the first three. **Replace "last verified" with a non-dated freshness phrase** — a visible date violates never-change rule 2. |
| I06 | Two tabs on one route via `?tab=` | A1, B1 | UX | 5 | 5 | **ADOPT** | Exactly the owner's "two tabs". One canonical URL, one back-button, static-export friendly. |
| I07 | Route-per-section instead of tabs (`/jobs/current`, `/jobs/websites`) | A2, B2 | UX | 3 | 3 | **REJECT** | Fragments the owner's explicit two-tab instruction; costs a navigation step on every switch. |
| I08 | Per-vacancy detail route that "never loses the official link" | B1 | UX | 5 | 5 | **ADOPT** | The apply link is the only conversion that matters. |
| I09 | CSV export of the directory | A2, B1 | feature | 4 | 5 | **ADOPT** | Free, offline-useful, and it makes "nothing missed" auditable by the owner. |
| I10 | `aria-live` result-count announcement while filtering | A2 | a11y | 5 | 5 | **ADOPT** | The a11y detail almost everyone skips. |
| I11 | Empty state with a helpful hint ("Try 'nurse', 'WBPSC', 'Purulia'") | A1, A2, B1, B2 | UX | 4 | 5 | **ADOPT** | Turns a dead end into a next step. |
| I12 | Skip-to-content link | B1 | a11y | 4 | 5 | **ADOPT** | Cheap, correct. |
| I13 | Focus-visible ring in brand gold | A1, A2, B1 | a11y | 5 | 5 | **ADOPT** | Accessibility in brand colour rather than browser blue. |
| I14 | Reusable `.btn/.chip/.tag/.input/.select` class layer | B2 `globals.css` | code | 5 | 4 | **ADAPT** | Adopt the pattern; **re-skin every token to Apexia gold/cream** and merge into the existing Tailwind v4 `@theme`. |
| I15 | `JobCard` with status pill + "Minimum study" + "See official notice for dates" | B2 `job-card.tsx` | UI | 5 | 5 | **ADAPT** | Best card in the corpus; re-skinned and extended with the Bengali slot. |
| I16 | "Closing in N days" urgency text | B2 `DeadlineText` | UI | 4 | 5 | **ADAPT** | Keep it factual ("Closes in 3 days"). **Reject** any colour-flashing or countdown-clock treatment as a dark pattern. |
| I17 | Horizontal `no-scrollbar` chip rows for filters | All four | UI | 4 | 5 | **ADOPT** | The correct mobile pattern; matches Apexia's existing chip idiom. |
| I18 | "Start here — the principal exam authorities" featured block | B1 | UX | 5 | 5 | **ADOPT** | Directly answers the owner's fear of the user getting lost. |
| I19 | Trust legend ("Read the badges") | B1 | UX | 4 | 5 | **ADOPT** | A badge without a legend is decoration. |
| I20 | Inline-SVG select chevron (no icon library) | B2 | perf | 4 | 5 | **ADOPT** | Zero-dependency iconography; matches Apexia's existing no-webfont stance. |
| I21 | `line-clamp-2/3` utilities | B2 | CSS | 3 | 5 | **ADOPT** | Prevents ragged rows on a 320-item list. |
| I22 | Owner curator form `/jobs/manage` writing to Postgres | B1, B2 | feature | 3 | 1 | **REJECT** | Needs a server and a DB. The owner has a phone and no server. Content is curated in the repo instead. |
| I23 | Server-side feed sync (`/api/jobs/refresh`, `sync.ts`) auto-checking every 30 min | A2, B1 | feature | 4 | 2 | **ADAPT** | The *intent* (never a fake "Live" badge) is adopted. The *mechanism* cannot run on static export → replaced by a build-time refresh + honest on-demand check (see M08). |
| I24 | Alert/notification signup endpoint | B2 | feature | 3 | 2 | **PARK** | Useful, but needs a backend. Belongs with the future push work, not this phase. |
| I25 | Gazette "verification seal" stamp motif | A1 | visual | 4 | 2 | **REJECT** | Charming, but a rotated stamp in Apexia's warm-gold softness reads as a novelty sticker. The *idea* of visibly marking verified records survives as a small gold check, not a stamp. |

## C. Design system

| ID | Idea | Source | Cat | Q | CF | Verdict | Reason |
|---|---|---|---|---|---|---|---|
| S01 | Apexia gold `#FFC400` + cream `#FFFDF5` + ink `#451A03` as the whole palette | Apexia production | brand | 5 | 5 | **ADOPT** | The locked identity. Everything else conforms to this, not the reverse. |
| S02 | Navy/indigo primary surface (`#0b1b3a`, `#071a31`, `#1c2e4a`) | A1, B1, B2 | visual | 3 | 1 | **REJECT** | Direct collision with the owner's explicit "close to Apexia's colour codes". |
| S03 | Serif display voice (Fraunces / Iowan / Palatino) | A1, B2 | visual | 4 | 1 | **REJECT** | Beautiful in isolation, wrong for Apexia's bold system-sans headline. Would break every existing page. |
| S04 | Teal accent (`#0b756d`, `#0f766e`) | B1, B2 | visual | 3 | 1 | **REJECT** | Third hue in a system that must stay two-tone warm. |
| S05 | Green as the "open/live" signal | B2, A1 | visual | 5 | 5 | **ADAPT** | Keep the semantic, use Apexia's own `#65A30D` rather than a foreign green. |
| S06 | Tracked small-caps eyebrow labels (`.smallcaps`, `.eyebrow`, 0.16–0.18em) | A1, B1, B2 | type | 5 | 4 | **ADAPT** | The single best typographic idea in the corpus. **Re-skinned to amber-800 on cream**, not grey on white. |
| S07 | `font-variant-numeric: tabular-nums` for all figures | A1 | type | 5 | 5 | **ADOPT** | Mandatory for a page of dates and counts. Apexia currently lacks it. |
| S08 | Gold text via `background-clip: text` gradient | A2, B2 | visual | 4 | 5 | **ADAPT** | Already Apexia's existing headline treatment; keep it consistent with production, not with these builds. |
| S09 | Procedural SVG noise/grain, zero runtime fetch | A1 | visual | 4 | 3 | **PARK** | Good craft, but a paper-grain overlay fights Apexia's clean gradient gold. Revisit in the polish pass if the owner wants more texture. |
| S10 | Double-rule / hairline rule dividers | A1 | visual | 4 | 3 | **PARK** | Editorial and elegant; too print-like for a soft gold card language. Available if we later build a "notice sheet" view. |
| S11 | Glassmorphism (`backdrop-filter: blur(18px)`) | B1 | visual | 3 | 2 | **REJECT** | Expensive on budget Android GPUs — the exact audience. Real performance cost, no information gain. |
| S12 | Card hover lift (`translateY(-2px)` + shadow) ≤ 220 ms | A1, B2 | motion | 4 | 5 | **ADOPT** | Subtle, cheap, and mobile-safe (no hover on touch). |
| S13 | `prefers-reduced-motion` global kill-switch | All four | a11y | 5 | 5 | **ADOPT** | Non-negotiable. |
| S14 | Pulse-dot "live" indicator | A1, B2 | motion | 3 | 2 | **REJECT** | A pulsing dot implies a socket this product does not have. It is theatre, and the corpus's own directive forbids a "static Live badge". |
| S15 | Deterministic `--header-h` token | A1 | layout | 5 | 5 | **ADOPT** | See I04. |
| S16 | 412 px comfortable content well, generous gutters | Apexia production | layout | 5 | 5 | **ADOPT** | Matches the owner's audience and the live site. |
| S17 | Emoji as section marks | Apexia production + A2 `CATEGORIES` | visual | 5 | 5 | **ADOPT** | Existing Apexia idiom; A2's category→emoji map is reusable as-is. |

## D. Copy & editorial

| ID | Idea | Source | Cat | Q | CF | Verdict | Reason |
|---|---|---|---|---|---|---|---|
| C01 | "Never invent a vacancy count; use 'See official notice'" | B1 `directive` | copy/rule | 5 | 5 | **ADOPT** | House law. Encode it in the schema (D07) and the UI (I02). |
| C02 | "When official sources disagree on a deadline, show the notice and state the discrepancy" | B1 `directive` | copy/rule | 5 | 5 | **ADOPT** | Honesty that builds more trust than false certainty. Rendered as a small "sources differ" note. |
| C03 | "A vacancy and an examination are two different things." | A1 home | copy | 5 | 5 | **ADOPT** | The clearest one-line explanation of the whole two-tab concept. |
| C04 | "Every notice. Every website. One register." | A1 home | copy | 4 | 4 | **ADAPT** | Strong, but "register" is gazette-speak. Adapted to Apexia's warmer voice. |
| C05 | "Two tabs. Zero confusion." | B1 home | copy | 5 | 5 | **ADOPT** | Says the IA out loud. Exactly what the owner worried about. |
| C06 | "No rumours, no fake links — only notices traced to official domains" | B2 home | copy | 5 | 5 | **ADOPT** | Perfect trust copy. |
| C07 | "explained so simply that anyone can use it" | B2 home | copy | 4 | 5 | **ADAPT** | Keep the promise, tighten to "simple enough for a first-time user". |
| C08 | "Child-simple safety rule" / "Check the last date inside the official notice before you apply" | B1, A2 | microcopy | 5 | 5 | **ADOPT** | The right level of protective, non-patronising advice. |
| C09 | "Who actually conducts the test" | A1 home | microcopy | 5 | 5 | **ADOPT** | Explains the role axis in five words. |
| C10 | Bengali second line under the hero headline | A1 home | copy | 4 | 5 | **ADOPT** | Apexia is bilingual-ready; this is the pattern to keep everywhere. |
| C11 | "Est. Kolkata" / "Education & Employment Board" masthead furniture | A1 | copy | 3 | 1 | **REJECT** | Invents an institution and a founding fact that the owner never stated. |
| C12 | "Compiled from 21 independent research files… Last verification: 18 Nov 2026" | B2 home | copy | 4 | 1 | **REJECT** | Two violations: it exposes methodology the user doesn't need, and it prints an update date. Replaced by a non-dated trust line. |
| C13 | "Every government job. Every exam. Every official website. One trusted place." | B2 home | copy | 4 | 4 | **ADAPT** | Good rhythm; must not double-promise two of the three engines in the Jobs section. |

## E. Technical

| ID | Idea | Source | Cat | Q | CF | Verdict | Reason |
|---|---|---|---|---|---|---|---|
| T01 | Next 16 + Drizzle + `pg` + API routes + Postgres | All four | arch | 3 | 1 | **REJECT** | Cannot deploy to Cloudflare Pages as static export; not zero-cost at runtime; breaks Apexia's locked stack. |
| T02 | Build-time JSON generated into `public/data/` | Apexia production | arch | 5 | 5 | **ADOPT** | The only architecture that satisfies all constraints at once. |
| T03 | `generateStaticParams` for `/jobs/[slug]` and `/jobs/authority/[slug]` | inferred | arch | 5 | 5 | **ADOPT** | Detail pages with no server. |
| T04 | `dynamic = "force-dynamic"` on refresh routes | B1 | arch | 2 | 1 | **REJECT** | Meaningless and impossible under `output: "export"`. |
| T05 | Honest unreachable-site handling: record it and show a direct official link | A2 `sync.ts` | arch | 5 | 5 | **ADOPT** | Proven necessary by my own reachability audit (`*.wb.gov.in` is walled). Becomes a per-row source-health field. |
| T06 | Precomputed `letter` + `host` per record to avoid client work | B1, A1 | perf | 4 | 5 | **ADOPT** | 320 rows must stay instant on a budget phone. |
| T07 | `useDeferredValue` / debounce on search | A1, B2 | perf | 3 | 5 | **ADAPT** | Adopt debounce at 200 ms; the dataset is small enough that `useDeferredValue` is unnecessary complexity. |
| T08 | Content-addressed build manifest with SHA per data file | Apexia production | arch | 5 | 5 | **ADOPT** | Keeps the project's verified-release discipline. |

---

## Ledger totals

| Verdict | Count |
|---|---|
| **ADOPT** | 38 |
| **ADAPT** | 14 |
| **MERGE** | 4 (→D03, D05) |
| **PARK** | 3 (I24, S09, S10) |
| **REJECT** | 15 |

Nothing good was discarded for belonging to a weak source: B2 scored lowest on
vacancy depth yet contributes the best card, the best CSS layer and the best exam
anatomy. A1 scored lowest on coverage yet contributes the status engine, the A–Z
rail and the whole numeric-typography stance.
