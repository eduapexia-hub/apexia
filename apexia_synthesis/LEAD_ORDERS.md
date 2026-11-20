This SUPERSEDES my earlier

"M2-CLOSE" order. It never overrides the Constitution, the Handover,

U1–U7, O1–O7 or Blueprint v2; if it conflicts with them, they win and

you log the conflict.



STEP 0 (before anything else)

Save this whole message VERBATIM as apexia\_synthesis/LEAD\_ORDERS.md and

commit it. You may not edit it; only I supersede it. Create

apexia\_synthesis/WAVE\_STATE.md: a table {ID, status, artefact, commit}.

Re-read both files at the start of every session and every wave. If you

lose this message, LEAD\_ORDERS.md is the truth.



=== 1. VERDICT ON YOUR HANDOVER AND LAST REPORT ===

Good base. Your merge map, group sums, register sums, contact sums and

deployment-incident handling were sound. NOT closed. Fix these. If my

arithmetic is wrong on any, show your working and move on.

F1  "11 of 13 X closed" is inflated. Honest status now: X3 X4 X5 X11

    PASS; X2 X7 PARTIAL (audits pending); X1 X6 X8 X9 X10 X12 PARTIAL;

    X13 WITHDRAWN; M2a PARTIAL until its proof pack exists.

F2  Search index "406 entries" = 265+99+35+7, the OLD counts. Current

    data should give about 672. The index looks stale; X8's PASS is

    unproven. Also 8.4 ms was measured in Python, not a browser.

F3  Research-added = 15, but www.webel.in was removed and 265→278 adds

    only 13. List the 15 rows and explain. Also: pass A says "3 resolved"

    in one place and "2 resolved" in another.

F4  Departments: "196 department rows" (report) vs 47 (handover) vs 23

    and 37. post\_department 238 vs 237. authority\_post 379 vs 380.

F5  D26 "236 posts have no exam link" vs 129 exam\_post rows; 27+236=263

    is not 352.

F6  Exams: 55 rows/38 distinct (blueprint) vs 56 rows/35 distinct

    (handover). Hosts: 218 vs 214; no-URL 45 vs 49; "219 hosts with no

    watch target"; "111 unreadable" vs 108.

F7  Route state "none-listed" means two things (host does not resolve,

    15; body has no URL, 13) while the other 49 no-URL bodies have no

    watch row. Routes were moved from SANDBOX reads (v2 change #10

    broken). HOT hosts PSC/PRB/HRB/BPE sit on "archive", which cannot

    give 15-minute freshness. "No alternate route" was concluded from

    three HTTP 404s. The 15 non-resolving hosts were never retried with

    another resolver (O3 says change resolver).

F8  36 rows say "Not published on the page", but no record shows what

    page was read. A homepage-only read cannot support a negative claim.

F9  X12: a history scan can never become clean by moving keys to env

    injection. The report promised that. No RLS audit exists.

F10 Static export has no Next API route. "Server fallback in M4" has no

    home.

F11 Frozen-lesson lock covers app/learn, components/ and lib/. Your

    report's component path is stale (now under app/jobs/design/).

F12 "Everything else is derived from the four locked colours" — but

    status colours such as green are not derivable. Prove each one.

BANNED as closure language: "queued", "next sweep", "will be", "outside

this wave's window", "sandbox can't reach", "not completed inside this

window". There is no window. Never claim a limit you have not hit.



=== 2. RULES (every task) ===

R1  Status words only: PASS (artefact + raw output) · PARTIAL · OPEN ·

    BLOCKED · WITHDRAWN. A heading may say CLOSED only if every line

    under it is PASS.

R2  No hand-typed numbers. Generate docs/NUMBERS.json from the database

    and files (with the query that made each number). Every report and

    every UI figure reads from it. A build test fails on any mismatch.

R3  Evidence = command + raw output. In chat ≤15 lines per claim; full

    output in a committed file; give path + commit hash.

R4  BLOCKED requires: the exact error, 3 genuinely different methods

    tried (not tweaks) with outputs, and a new task ID in WAVE\_STATE.md.

    If your session is ending, write the checkpoint and stop.

R5  No loops. The same command with the same result more than twice is

    forbidden. 2 failures → change method. 3 methods → BLOCKED, move on.

R6  Enumerations run in batches of 25, commit + WAVE\_STATE after each.

R7  Every new test must be shown failing on a deliberate break, then

    restored clean (break → fail → restore, raw output).

R8  Ask the owner for nothing. Never mention a relay or probe kit.

    RESOURCE REQUESTS only for a credential/account you cannot create

    yourself, one block, ≤10 click steps. Default text: "none".

R9  The owner reads on an Android phone. Summary first, tables ≤4

    columns, no wide ASCII, link files by GitHub URL.

R10 The handover is append-only. Add PART J onward. Corrections are new

    entries, never edits.

R11 No new RUNTIME dependency. devDependencies for tests (Playwright,

    axe-core) are allowed only if they never enter the shipped bundle;

    prove it with build output.

R12 Do only the current wave. Stop at its end. Never start the next.

R13 Deployment truth: after any push that matters, report the deployment

    id, the commit SHA it built, and a live-bytes check (curl size +

    a grep for the new content). A green push is not a deployed page.

R14 Any claim about what the corpus says needs the verbatim line with

    file name and line number.

R15 All new code lives under app/jobs/\*\*. Never edit or weaken

    scripts/assert-preserved-lesson-source.mjs to pass. If a locked area

    must change, stop that task as BLOCKED and say why.

R16 Never reduce scope silently. Not done = PARTIAL + task ID.



=== 3. LEAD DIRECTIVES (log as LD1–LD9 in handover PART J) ===

LD1 Relay request WITHDRAWN. Design for no owner-run device.

LD2 A URL found for a corpus-named body attaches to the EXISTING row.

    origin stays 'named-no-URL'. Add columns url\_found\_by and

    evidence\_url. Ledger total is unchanged. Counts print "N from the

    corpus + M added by Apexia". Log as AGENT DECISION with reversal.

LD3 Split the route states. "none-listed" = host has a URL but resolves

    from no egress/resolver. A body without a URL has NO watch row; its

    contact\_state NAMED-NO-URL says so. Routes are judged only from

    production egress (Cloudflare Worker + GitHub Actions + any extra

    free egress you can create with no card/ID) plus reader/archive.

    The sandbox is a build fact, not a route fact.

LD4 Freshness sentences come from ONE closed set in ONE file, each

    mapped to its data source. A sentence containing "today" or

    "moments ago" may render only from a runtime check made within 24 h.

    Static build data may only say "Watched live" or "Listed". The

    unreadable sentence is the U7 sentence verbatim.

LD5 Next App Router treats "\_folder" as private (no route). The gallery

    uses app/jobs/%5Fgallery (or an equivalent that emits

    /jobs/\_gallery; if you must rename, log it). Prove the emitted

    route in out/ in preview and its absence in production.

LD6 Preview = the existing Pages branch deployment. /jobs/design and the

    gallery are noindex (meta + X-Robots-Tag via \_headers), absent from

    sitemap and robots, verified on the LIVE preview. Do not merge to

    the production branch until I say so.

LD7 Do not rewrite Blueprint v2. Create BLUEPRINT\_V2\_ERRATA.md: stale

    "99 posts", "265 rows", "265-row performance", "216 hosts" → values

    read from NUMBERS.json.

LD8 "Not published on the page" is legal only if a contact/footer/

    "contact us" page was actually read. Store read\_url per contact row.

    Homepage-only → NOT-YET-READ.

LD9 Secret scan: never rewrite git history. The publishable anon key is

    handled by an exact-fingerprint allowlist with a written reason

    (public by design), plus a real RLS audit proving anon cannot

    write. No blanket allowlists. Rotate only if the RLS audit fails.



=== 4. WAVE PLAN (one wave per CONTINUE) ===

W1  Records truth: reconcile every number

W2  Posts truth: exam-link audit + post-junk audit

W3  Search truth + contact truth

W4  Public safety + M2a proof pack

W5  X1 pass A + X6 + Vol-4 recheck

W6  X1 pass C crawl

W7  Engine truth redo from production egress (X9, X10)

W8  M2b batch 1: composites 1

W9  M2b batch 2: composites 2

W10 M2b batch 3: composites 3

W11 Gallery (real data, fixtures, production exclusion)

W12 M2-T1…T6

W13 M2-T7…T12

W14 M2 close report, errata, owner review package

M2b (W8) does not start until W1–W7 are each PASS or BLOCKED with R4

evidence.



=== 5. WAVE W1 — RECORDS TRUTH (start now) ===

W1-A  Bootstrap: LEAD\_ORDERS.md, WAVE\_STATE.md. Append handover PART J

      "CORRECTIONS" with the honest X1–X13 statuses from F1 and LD1–LD9.

W1-B  Create docs/NUMBERS.json and docs/RECONCILIATION.md. For each item

      give the query, the raw output, and the explanation or the fix:

      1  The 15 research-added rows: slug, host (or none), evidence,

         origin. Explain 265→278 given the webel removal. Where do

         alipurduaruniversity.ac.in, rbu.ac.in and

         ranirashmonigreenuniversity.ac.in live in the data? Apply LD2.

         Resolve "3 vs 2 resolved".

      2  Hosts: 214, 216, 218, 229 watch rows, "219 no watch target",

         "111 vs 108 unreadable". Define each term, recompute, fix.

         Apply LD3 to watch rows.

      3  Departments 196 / 47 / 23 / 37; post\_department 238 vs 237;

         authority\_post 379 vs 380.

      4  Exams 55 vs 56 rows and 38 vs 35 distinct. List every row

         merged or dropped with its source line.

      5  Hosts 218→214 and no-URL 45→49. Name the bodies that moved.

      6  Every public file's row count vs the database, including

         search-index.json, the CSVs and the exports (the "410" figure).

      Add the reconcile test to the build. Break-it per R7.

STOP after W1. Report in the format of section 7.



=== 6. LATER WAVES (read now so you plan right; do NOT start) ===

W2  Exam-link audit (D26): count exam\_post rows and distinct posts with

    ≥1 link. For each post list the corpus files that tie it to an

    exam (CSV 2search, CSV 1stSearch, Ecosystem B §C, Ecosystem C). For

    25 seeded-random zero-link posts quote the raw lines proving no exam

    is named. Fix missing links. The public sentence "exam not named by

    the corpus" is legal only where zero files link an exam. Post-junk

    audit: seeded 25 from the 256 inserted and 25 from the 76 kept: raw

    string → normalised designation → source file. List every post named

    under 4 characters or only "various/etc/other/posts/services". Fix.

    Re-run X4 and regenerate exports.

W3  Search: rebuild the index from the current data inside the

    generator; the reconcile test covers it. Write NEW golden queries

    BEFORE running: ≥12 on posts, the 13 development authorities, the 3

    universities, and Bengali. Measure latency in headless Chromium with

    4× CPU throttle on the real index: ≥200 simulated keystrokes, report

    p50/p95, limit 16 ms. Contacts: for the 72 published and 36

    none-found rows record read\_url and whether a contact/footer page

    was followed. Re-read 25 of the 36 through the site's own contact

    link. Apply LD8. Scan every public file for 10-digit numbers and

    prove each is labelled office/helpline on its page.

W4  Leak test over out/ and public data (JSON, CSV headers, HTML, RSS):

    fail on a 14-digit Wayback timestamp, web.archive.org, snapshot\_at,

    healthCheckedAt, source\_file, "tier", "confidence", and the words

    verified/unverified/unknown/dead/"last updated" — whole-word match on

    rendered text, so "Download" stays legal. Research-added rows show

    the LIVE official URL publicly. Exposure audit with the anon key:

    list grants for every table, view and function; really attempt

    INSERT/UPDATE/DELETE via REST; all denied; views security\_invoker;

    functions pin search\_path. Apply LD9 and re-run gitleaks. Update the

    freshness wording per LD4. M2a proof pack from a clean checkout: every

    contrast pair; derivation formula for every colour literal outside

    the four locked; greyscale PNGs of all 10 pills with a pairwise

    difference check; gzip bytes of CSS and sprite; \`next build\` route

    output for /jobs/design with First Load JS; verify or correct "adds

    no JavaScript". Fix m2a\_checks.py paths. Break-it ×4: lower a

    contrast, add @font-face, set tap to 40 px, make two pill shapes

    identical. Apply LD6.

W5  X1 pass A: first grep ALL 20 corpus files for each of the 46

    unresolved bodies (batches of 25). Then per body try: igod.gov.in

    directories; the Wikidata official-website property as a LEAD only

    (the candidate must still pass U4-R a, b, c); other archive copies of

    the higher-education department pages; footers of listed sites.

    Quote verbatim the lines in Volumes 2, 3 and 4 on the "6 specialised

    universities" and on ULBs and Notified Areas. If the files name them,

    add them as corpus-named rows; else add as research-added per U4-R.

W6  X1 pass C: walk readable listed sites in batches of 25; ≤1

    request/second/host; honour robots.txt; resumable state file. Collect

    official-pattern domains linked from their own pages. Apply U4-R.

    Sites not walkable get a BLOCKED entry with evidence.

W7  Engine truth: build a host × {sandbox, Worker, Actions} matrix from

    existing data. A temporary probe Worker is allowed (log it, delete

    it, log the deletion). Add ≥3 repeat runs per egress spaced ≥30 min.

    Re-resolve the 15 non-resolving hosts through ≥2 DNS-over-HTTPS

    resolvers from each egress. For the 12 HOT hosts measure the real

    notice/recruitment LISTING page (status, size, content hash across

    two runs, ETag/Last-Modified for headers-only detection). Measure

    extra free, no-card, no-ID egress you can create yourself — for

    example a Supabase Edge Function with a region header for Mumbai, or

    a Worker with Smart Placement — checking current docs; reject

    anything needing a card/ID. Measure Save Page

    Now with a modest, documented volume. Rebuild the route ladders and

    the "watched live" number from production egress only; produce a

    before/after table with a reason per moved host.



M2b RULES (W8–W14)

M1  All code under app/jobs/\*\*. Reuse M2a tokens/primitives. No new colour

    literal without a derivation. M2 JavaScript total ≤25 KB gzip,

    tracked per component in NUMBERS.json; a build test enforces it.

M2  Prefer native: &lt;details&gt;, &lt;dialog&gt; with showModal (Esc and focus

    handling, still tested), anchor-based A–Z rail, CSS sticky,

    content-visibility:auto for long lists instead of JS virtualisation.

    JS only for enhancement (scrubber, switcher state, toast). Every

    composite reads correctly with JavaScript off. Deviation = logged

    AGENT DECISION.

M3  Composites take props typed from the real M1 data. null renders "Not

    published", never 0 or blank. Status derives from today's date,

    never stored. Only application-window vacancies show a deadline or

    "Closing soon"; panels and cancellations never do. Contact block uses

    exactly the four-state wording; NOT-YET-READ renders nothing. Counts

    read "N from the corpus + M added by Apexia". Freshness text comes

    only from the LD4 set.

M4  Batches: W8 judge-strip, shelf card, shelf header, collapsible folder

    (aria-expanded), vacancy row, authority row, exam row. W9 post row,

    notice card, contact block, A–Z rail (empty letters muted,

    non-tappable), bottom sheet (focus trap, Esc, focus return). W10

    sticky shelf-switcher, empty/skeleton/error/offline/stale states,

    scam-shield line, toast, load-more.

M5  Each composite gets a break-it test (e.g. remove aria-expanded → a

    test fails). Each batch commits screenshots at 360/390/768/1280,

    deploys to preview, passes R13, and ends with the wave report.

W11 Gallery per LD5/LD6, rendered with real M1 data. States with no real

    example use a labelled \_\_fixture. A post-build assertion fails the

    PRODUCTION build if out/ contains the gallery or "\_\_fixture".

    Break-it: inject one into production → build fails.

W12–W13 M2-T1…T12, each with an artefact and a break-it:

    T1 contrast of every token pair used · T2 greyscale shapes + labels

    · T3 keyboard walk in Playwright · T4 axe zero serious/critical at

    two widths · T5 bytes + dependency diff · T6 CLS &lt;0.05 · T7 reduced

    motion · T8 Bengali lang="bn" and glyph rendering (state honestly

    that CI fonts differ from phone fonts) · T9 44 px by script at 360

    px · M2-T10 reflow 320 px/200% · M2-T11 print · M2-T12 list

    performance for N rows read from NUMBERS.json, p95 frame time under

    4× throttle.

W14 M2 close report, BLUEPRINT\_V2\_ERRATA.md final, owner review package

    (preview links, screenshots). Carry-forward notes: static export has

    no API route, so the M4 server search fallback must be a Supabase RPC

    or Pages Function (decide and log); the Supabase free project pauses

    when idle, so plan a keep-alive for M5.



=== 7. WAVE REPORT FORMAT (every wave) ===

1. Six-line plain-English summary.

2. Table: Task | Verdict | Artefact path | Commit.

3. Evidence excerpts (R3).

4. AGENT DECISIONS (reason + reversal).

5. Open items, each with an ID in WAVE\_STATE.md.

6. Phone links (preview URL, key files on GitHub).

7. RESOURCE REQUESTS: none.

End with exactly: "WAVE &lt;id&gt; COMPLETE — send CONTINUE". Then stop.



BEGIN W1 NOW. Start your reply with:

"W1 START — LEAD\_ORDERS.md committed at &lt;hash&gt;"
