# APEXIA · START HERE (three-minute primer)

**Last updated:** 2026-11-19, end of the M1 milestone (M1a + M1b + finalisation).

## Where the project stands

| | |
|---|---|
| **M0** (walking skeleton) | **PASS**, accepted by the owner |
| **Pack 2, C1–C9** (`M0-CLOSE`) | **delivered**: 8 PASS, C4 PARTIAL on its GitHub *Actions scope* only |
| **Step 0 (P1–P8)** | **CLOSED** — ledger, 15 names, TLS ladder, parse readiness, Actions leg, relay comparison, clock test, C7 |
| **M1a** (schema, authorities, registers, watch config) | **CLOSED and live** in project `grpljrehqhauydoxvgwx`, schema `jobs` |
| **Jobs preview** | `https://jobs-m0-skeleton.apexiawb.pages.dev/jobs-skeleton` — search, registers, CSV |
| **M1b** (posts, exams, contacts, search, CSV, T1–T9) | **CLOSED** — 9/9 tests, 12/12 self-audit |
| **M1 — the whole milestone** | **CLOSED** — 12/12 completeness, no account needed, nothing waiting on the owner |
| Production branch `main` | **untouched**. All work is on `jobs/m0-skeleton` |

## The four documents to open first

1. `apexia_synthesis/M1_COMPLETE_REPORT.md` — M1 closed, every number with its command.
2. `apexia_synthesis/M1B_TESTS.md` — T1–T9 with raw output, 9/9 PASS.
3. `apexia_synthesis/STEP0_M1A_REPORT.md` — the M1a wave behind it.
4. `APEXIA_MASTER_HANDOVER.md` — **PART G** is this wave; append, never rewrite.

## The numbers (all script-derived)

```
536 corpus strings = 214 row + 163 deeplink + 112 normalised + 42 not-a-site + 5 alias
214 hosts · 263 authority rows (214 corpus + 49 named) · 214 watch rows · 57 register members
99 posts · 35 exams · 23 departments · 7 vacancy windows · 183 authority→post links
contacts 72 published of 265 · search p95 811 ms · CSV 410 rows in 5 files
tests T1–T9 9/9 PASS · self-audit 12/12 PASS · M1 completeness 12/12 PASS
routes: direct 101 · legacy-tls 3 · reader 4 · archive 89 · browser 4 · none 15 = 216 hosts
214 from corpus + 2 added by Apexia = 216
READABLE-AND-PARSEABLE 62 · NO-LISTING 21 · NEEDS-BROWSER 16 · ANSWERED-EARLIER 7
READS-VIA-INDIA-RELAY 21 · LEGACY-TLS-INDIA-ONLY 39 · LEGACY-CLIENT 3 · DEAD 30 · NO-NAME 15
39/39 legacy hosts answer 301 from Mumbai · 89/110 hosts have no TCP from California
exams 56 → 35 (21 absorbed) · WB-REC 11 · WB-UNI 31 · WB-MUN 7 · WB-DA 8 of 21
clock test 10/10 · anon reads views 206/200 · anon on base tables 401 (42501)
```

## Standing rules that are easiest to break by accident

- **Owner Delegation Law:** every corpus site is official and active — never suspected,
  never re-verified, and **never** turned into a question for the owner. No
  "please verify", no "owner to check", no probe kit.
- An unreachable host is **my** engineering problem: change route, client, protocol,
  resolver or source — never downgrade the site, never hide it.
- Decide, and log it as `AGENT DECISION (owner reviews at final audit)` with the reason
  and how to reverse it.
- Only credentials I cannot create go in one `RESOURCE REQUESTS` block at the end of a
  report, with click-by-click steps and what I do meanwhile. Never blocking.
- Every corpus host shows as an official listed site; reachability changes only the
  freshness sentence: *"Apexia could not read this portal today. Open the official site."*
- Never show a date of update. Freshness in words only. `snapshot_at` exists in the
  database and in no public view.
- Publish permission = the host is in the universe. No confidence tiers, no badges.
- Append to `APEXIA_MASTER_HANDOVER.md`; never rewrite it.
- Long lists in batches of 25 with a checkpoint log. No "etc.", no "for brevity", no
  "TODO later". A test without an artefact is PARTIAL, and is reported as PARTIAL.
- A failure from one network is a fact about that network. Measure again from another.

## Waiting on the owner

**Nothing. The resource request is withdrawn** — the owner ruled the cloud account out,
and M1 is complete without it. The 89 hosts no server-side client can read are covered by
their archive copies and by the reader's own browser, recorded per host in
`jobs.watch_config.methods`.

## M2 wave (2026-11-20)

* Blueprint rewritten: `apexia_synthesis/MASTER_BLUEPRINT_JOBS_v2.md` — M2 Design System,
  M3 Life Engine, M4 section, M5–M7 engine.
* X1–X13: 11 closed, 1 partial (X9), 1 running (X1 pass A). Evidence:
  `apexia_synthesis/M2_WAVE_X1_X13.md`, `X4_EXIT_TESTS.md`, `M2A_CHECKS.md`, `X8_SEARCH.md`.
* M2a built in the real app: `app/jobs/design/tokens.css`, `primitives.css`,
  `components/jobs/design/Primitives.tsx`, page `/jobs/design`.
* Numbers: 278 authorities · 352 posts · 229 watch rows · 7 notices · 4 application windows.

## Read this first

**`APEXIA_JOBS_HANDOVER_FULL.md`** — the whole Jobs story in one readable file: what was
originally planned, what the owner corrected, what the corrected plan is, what was executed,
where it stands, what is open, and where it is going. Everything else in the workspace is
evidence for it.
