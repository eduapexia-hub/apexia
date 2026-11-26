# HANDOVER PART J — W2b corrections and new directives

## Corrections to earlier claims

**J-W2b-1 — "M2 adds zero JS" is false.** The Jobs page chunk is 1,214 B gz. The total M2 is 6,338 B gz.

**J-W2b-2 — Cold-landing numbers (LD15).** A first visit to `/jobs/design` downloads:
framework 241,912 B gz + Jobs chunk 1,214 B gz + site CSS 12,342 B gz (earlier live measure).
Local export measure: 11 script files, 230,783 B gz JS, CSS 12,352 B gz.
The 90 KB cap is **breached** (225.4 KB measured JS, 2.5× the cap). Target ≤30 KB is also missed.
The breach is waived to W3-SHELL (`docs/PERF_BASELINE.json` › waivers).

**J-W2b-3 — `/jobs/design` "client-rendered" was wrong.** The live 5-word text is the production gate
in `app/jobs/design/page.tsx` (returns null unless `APEXIA_INCLUDE_DESIGN=1`). With the flag,
the content is server-rendered: 75 words with JavaScript off. No `use client` in `app/jobs/**`.

**J-W2b-4 — LCP.** Previously unmeasured. New headless Chromium, mobile 4× CPU, median of 3:
`/jobs/design` 1,756 ms; `/jobs-skeleton` 272 ms. Both measured on the local export.

**J-W2b-5 — Cadence (D36 vs v2 §5).** 44 hosts carry no cadence. Full list with routes:
`docs/w2/unscheduled_hosts.md`. Kept as "no cadence" until W7. `identity.cadence_sum` counts them
as `unscheduled`. Conflict logged in `BLUEPRINT_V2_ERRATA.md` (E-W2b-1).

**J-W2b-6 — Register members (D40).** 18 register-member authorities were not deleted in D40 and not explained.
Plain words: 9 were name-duplicates of bodies already in the directory (they pointed to a row
with no host, or a copy of the same body). They are deleted and remapped (FX10).
6 are development authorities with a mislabelled category (reclassified). 3 are route or stub rows
kept for their own reasons. Register counts stay 11 / 31 / 7 / 21 = 70.

## New directives logged

- **LD15 COLD-LANDING JS LAW** — total gz JS a first visitor downloads, framework included. Cap 90 KB, target ≤30 KB. Progressive enhancement only. W3-SHELL decides the lighter shell.
- **LD16 COMPOSITE PORTABILITY** — from M2b, components are pure functions of typed props → markup. No hooks, state or effects.
- **R18** — public counts read `NUMBERS.json` at build time; a typed count matching a NUMBERS key fails the build.
