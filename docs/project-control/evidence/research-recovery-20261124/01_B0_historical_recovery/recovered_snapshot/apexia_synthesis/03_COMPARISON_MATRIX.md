# 03 — COMPARISON MATRIX & GAP ANALYSIS

## 1. Head-to-head, dimension by dimension

| Dimension | A1 gazette | A2 routed | B1 lead | B2 wide | **Winner** | Why |
|---|---|---|---|---|---|---|
| Brand / visual identity | Newsprint + red seal + brass + indigo + serif — beautiful, wrong brand | Navy + gold + ivory + serif | Navy + teal + gold + glass | Navy + ivory + sand + serif | **none — Apexia wins** | All four invented a new brand. Only Apexia's own gold/cream is constitutionally valid. Craft is borrowed; palette is not. |
| Information architecture | 2 tabs on 1 route (**correct**) | 3 routes (fragmented) | 2 routes (**correct**) | 3 routes + admin | **A1 + B1** | Both honour the owner's two-tab instruction. A1 keeps one URL; B1 keeps a detail page. |
| Directory coverage | 156–185 | 210 | 223 | **232** | **B2** | Raw count. Union of all four = **321**, which is what the master will carry. |
| Directory data model | `cat` + `exam` bool + `scope` | `role` (5) + `trust` (3) | `conductsExams` + `trust` (5) + `featured` | `role` (5) + `inTransition` | **B1 + B2** | B1 has the deepest provenance; B2 has the sharpest role vocabulary. Merged. |
| Vacancy depth | **25 records / 12,765 posts / real advt. numbers** | 0 (feed only) | 63 records / 247 posts / 40 dupes | 14 records / 0 posts | **A1, decisively** | Only A1 did editorial research on vacancies. |
| Vacancy schema | 24 fields incl. advt/memo/pay/edit window | thin | **18 fields incl. origin / verifiedOn / verification** | ~12 fields | **A1 fields + B1 provenance** | Merged into one 26-field record. |
| Interaction design | Status ordering, A–Z rail, sticky offset | Notice kinds, aria-live | Trust legend, "Start here" | Best card, urgency text | **split — all four contribute** | See ledger §B. |
| Copywriting | "A vacancy and an examination are two different things." | generic | **"Two tabs. Zero confusion."** + a written directive | "No rumours, no fake links" | **B1** | B1 wrote the house rules nobody else wrote down. |
| Code quality | **Pure `lib/board.ts`, zero coupling** | Good, DB-coupled | Moderate | Moderate | **A1** | Only A1 kept logic server-free and testable. |
| Accessibility | 4 `aria-*`, reduced-motion | **15 `aria-*`, `role`, aria-live** | skip link, focus ring | 4 `aria-*` | **A2** | Clear leader. |
| Performance | No webfont, no icon lib, procedural grain | No webfont | `backdrop-filter` blur | No webfont | **A1** | B1's blur is a real cost on budget Android. |
| SEO | 2 — no metadata found | 3 | **4** — canonical + metadata | 3 | **B1** | Only B1 structured metadata properly. |
| Originality | **5** — the gazette conceit is genuinely new | 3 | 4 | 4 | **A1** | |
| **Deployability to Apexia** | 1 | 1 | 1 | 1 | **tie: all fail** | Next 16 + Drizzle + `pg`. None is statically exportable, none is zero-cost at runtime. |
| **Constitution fit** | 3 | 2 | 3 | 2 | **A1** | A1 is closest on typographic discipline and honesty; all four fail the palette. |

## 2. What each source is missing

| Source | Missing |
|---|---|
| A1 | Coverage (156 vs 232); per-authority and per-vacancy detail pages; any Bengali; SEO metadata; a working data layer under static export |
| A2 | Per-vacancy schema and detail page; a real vacancy board; accessibility polish outside one component; SEO |
| B1 | Honest breadth — 63 rows are mostly one feed's duplicates; production-viable sync; a mobile-curator path for an owner with no laptop |
| B2 | Vacancy substance (14 records, 0 counts); coherent IA (three job routes + admin + learner scaffolds); finished `not-found`/`learner` |

## 3. What is missing in **ALL FOUR** — the real gap list

This is the most important table in this document. Everything here is an
uncontested gap, and all of it lands in the master design.

| # | Gap | Why it matters here |
|---|---|---|
| G01 | **Bengali / Hindi beyond one string** | Apexia's core promise is bilingual. The audience reads Bengali first. |
| G02 | **Handoff to the Syllabus and Learning engines** | The entire reason Apexia exists. All four treat jobs as a standalone microsite — a vacancy that doesn't say "here is what to study" wastes Apexia's one structural advantage. |
| G03 | **Source health / reachability state per authority** | My audit proved `*.wb.gov.in` is unreachable from the server. None of the four models this, so all four would ship broken "live" claims. |
| G04 | **Per-record data-quality state** (`verified` / `press-only` / `stale`) | B1 has a free-text `verification`; nobody has a machine-checkable state that drives rendering. |
| G05 | **Print / offline view of a vacancy** | This is a PWA with a service worker and a phone-first audience. A printable notice sheet is an obvious, free win. |
| G06 | **Empty / loading / error states beyond a string** | All four have an empty-state sentence; none has a skeleton, a retry, or an offline state. |
| G07 | **404 page in the Jobs section** | Only B2 has any `not-found`, and it is outside `/jobs`. |
| G08 | **Schema.org / structured data for vacancies** | Zero across the corpus. `JobPosting` would be the single biggest free SEO win. |
| G09 | **Performance budget / measured CWV** | All four assert quality; none states a budget. |
| G10 | **Sticky-summary vs long-list solution** | With 321 authorities, none solves "where am I / how do I get back". No breadcrumbs, no section index. |
| G11 | **Accessibility statement / content policy page** | A product that curates government notices needs a stated policy. |
| G12 | **Saved / bookmarked vacancies** | The single most-wanted feature for a phone user, and it needs no server (`localStorage`). |
| G13 | **Deadline-aware sorting the user can trust across timezones** | All four compare `YYYY-MM-DD` strings against a client `new Date()`. Correct, but none handles the IST boundary explicitly. |
| G14 | **Colour-blind-safe status encoding** | All four encode status by colour alone. WCAG 1.4.1 failure. |
| G15 | **Migration/compatibility with the existing Apexia routes** | All four are standalone apps. None plans how `/jobs` coexists with the live `/exams`, `/learn`, `/tests` nav. |

## 4. `[AGENT-ADDITION]` — my own improvements

Each is tagged, reasoned, and checked against the Constitution.

| # | Addition | Reasoning | Benefit | CF |
|---|---|---|---|---|
| **X01** | **"What do you need right now?" three-intent opener** — *A job soon* / *Preparing for an exam* / *I need the official website* | The owner's single stated fear is that a normal user gets lost in a vast, complex list. Four quick filters ask the user to understand the data model. **One question asks them to understand themselves.** Each answer lands pre-filtered on the right tab. | Removes the biggest drop-off point; makes a 321-row directory feel small. | 5 |
| **X02** | **Two-axis ROLE × TRUST badge with an inline legend** (merges D01–D04) | Three of four sources each solved half of this. Merged, one badge answers both "what is this site" and "how much should I trust it". | Eliminates the #1 confusion in this domain: *PSC runs the exam, the department owns the post.* | 5 |
| **X03** | **`examsThisOpens` — every vacancy links into the Syllabus Engine** | Unique to Apexia. A vacancy row that ends at "Apply" wastes the two engines already built. | Turns a jobs board into a preparation funnel — the product's whole thesis. | 5 |
| **X04** | **Per-authority source-health chip: `reachable` / `archive-only` / `unverified`** | My measured finding, unavailable to the other four. Rendering "we could not read this portal today — here is the official link" is more trustworthy than a green dot that lies. | Converts a hidden infrastructure limit into visible honesty. | 5 |
| **X05** | **Bengali second line on every authority and post name, with a graceful slot when not yet authored** | G01. Nothing else in the corpus does it. | Serves the actual audience; keeps the bilingual promise. | 5 |
| **X06** | **No-date freshness language** — "checked a few moments ago" / "checked earlier" instead of any printed date | Reconciles I05 with never-change rule 2. Keeps the trust signal, drops the date. | Satisfies both the owner's instruction and the audit need. | 5 |
| **X07** | **Saved vacancies + offline notice sheet (`localStorage` + service worker)** | G05, G12. Needs no server; perfectly matched to a phone user with patchy data. | The single most useful free feature for this audience. | 5 |
| **X08** | **Status encoded by shape + text + colour** (pill shape differs: filled / outlined / dashed / muted) | G14. Colour alone fails WCAG 1.4.1 and fails the ~8% of men with red-green deficiency. | Accessibility without visual compromise. | 5 |
| **X09** | **Mobile bottom-sheet filter instead of a filter wall** | Four sources put 4–8 filter controls in the page flow; on a 360 px phone that is a third of the screen before the first result. | Keeps results above the fold on the cheapest device. | 5 |
| **X10** | **`JobPosting` + `Organization` structured data** | G08. Zero cost, real SEO. | Discoverability for exactly the queries this product wants. | 5 |
| **X11** | **A–Z rail that becomes a sticky letter scrubber on mobile** | G10. The rail exists in A1/A2/B1 as a desktop row; on mobile it needs to be a thumb-reachable scrubber. | 321 rows become navigable one-handed. | 5 |
| **X12** | **"Sources differ" note when two official pages disagree on a date** | Makes B1's directive rule (C02) a rendered component, not a comment. | Trust through visible honesty. | 5 |
| **X13** | **Data-quality pipeline state on every record, never rendered as a date** | G04. Drives ordering, warning chips and the "not published" state. | Prevents an unsourced figure from ever reaching the screen. | 5 |
| **X14** | **`/jobs/policy` — a plain-language content & corrections policy** | G11. A curated government-notice product must state what it does, what it does not do, and how to report an error. | Legal and reputational cover; also strong SEO/trust. | 5 |
| **X15** | **Zero-dependency iconography: one 16-icon inline SVG set** | Matches Apexia's existing no-webfont stance (S02/C11 context); avoids an icon library entirely. | ~0 KB added, perfectly consistent stroke weight. | 5 |

Nothing in §4 adds a runtime dependency, a paid service, a font file, or a pixel
that violates the palette.
