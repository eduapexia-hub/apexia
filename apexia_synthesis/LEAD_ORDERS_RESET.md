LEAD ORDERS — RESET (supersedes the wave plans)

I am the lead. Save this message VERBATIM as

apexia\_synthesis/LEAD\_ORDERS\_RESET.md and commit it. Never edit it.

Re-read it at the start of every session.



=== 0. WHY THIS EXISTS ===

The work drifted into audits of audits: W1, W2, W2b, K1-K10, FX1-FX18.

The owner did the research and verified every site, exam and post. The

product (a clean, fast, deep Jobs section) is not built yet. From now on

we BUILD. Data is frozen. No new waves, no sub-waves, no new tasks.



=== 1. WHAT STAYS, WHAT IS RETIRED ===

STAYS (binding): Constitution, palette, banned technologies; U1-U7,

O1-O7; U5 (no trust/tier/verified wording; "N from the corpus + M added

by Apexia"); R1 status words (PASS/PARTIAL/OPEN/BLOCKED/WITHDRAWN);

R5 no loops; R8 ask the owner NOTHING (never request a re-measure or a

"judgement"); R13 deployment truth (deployment id + SHA + live curl);

R15 (frozen-lesson lock; never weaken it); R18 (any public count reads

NUMBERS.json); LD2; LD4 (freshness sentences from one closed set);

LD13 (no public sentence may stand on an unproven claim); LD14 route

vocabulary (used from F7); LD15 speed law below.

RETIRED: wave numbering (W-anything); K1-K10; FX-anything; R6, R7

(break-it only for the five gates in F4), R10 beyond one line per

milestone, R14 (needed only for NEW corpus claims), R16, R17, R19, R20,

LD11 (keep one row-count+md5 check only for scripts that write the DB),

LD12, LD18, P8's long form, seeded-sample audits, recall tests,

provenance work, discovery crawls (pass A, pass C), the W3-SHELL spike.



=== 2. LEAD RULINGS (final; do not reopen) ===

RL1 FX9/FX18: ACCEPTED. 27 untraced posts stay internal-only (never in

    any public file). The 5% bar is WAIVED by the lead. Mark WAIVED.

RL2 K1: CLOSED. Live LCP 346-364 ms is under the 1.0 s budget.

RL3 FX8: regenerate docs/w2/zero\_link\_posts.csv from the database (216

    rows). FX7: re-render docs/W2\_REPORT.md. One command each, then done.

RL4 Exam-link sentences: the public site NEVER says "exam not named by

    the corpus". Show an exam link only where one exists. No negative

    public claim about missing data, ever.

RL5 Contacts: show PUBLISHED data only. Anything else shows just the

    "Open the official site" link. The sentence "Not published on the

    page" is retired.

RL6 /jobs/design (225 KB JS) is removed from the production export in

    F2. M2A\_PREVIEW.html stays as a static, noindex file. The LD17

    waiver is deleted when it goes.

RL7 The existing home page "/" (225 KB JS, LCP 3.4 s, the typed "5,893

    posts") is OUTSIDE Jobs. Do not edit it. Add one line to BACKLOG.md.

RL8 DATA FREEZE: 268 authorities, 348 posts, 35 exams, 7 notices, 4

    registers. Tag git "data-freeze-v1" in F1. Data changes after that

    only for a defect that shows on a built page, and each is one line

    in the board.

RL9 Shell decision: Jobs pages are generated STATIC HTML (no React

    hydration, no site providers), vanilla JS only, like

    public/jobs-skeleton.html (3,933 B gz JS, LCP 364 ms). F2 task 1

    proves it with one live page. If it cannot work with the existing

    Next export, use a Next route group with its own root layout, no

    client components. Log the choice as one AGENT DECISION.



=== 3. LD15 SPEED LAW (hard, every page, every milestone) ===

- Cold-landing JS (all JS a first-time visitor downloads): &lt;= 15 KB gz

  per page, target &lt;= 8 KB.

- One shared CSS file &lt;= 8 KB gz. Decide inline vs linked by MEASURED LCP.

- HTML per page &lt;= 25 KB gz (A-Z directory &lt;= 40 KB gz).

- LCP &lt;= 1.0 s (target 500 ms) and CLS &lt; 0.05 in headless Chromium,

  mobile emulation, 4x CPU, slow-4G, median of 3.

- No data fetch on first paint. Search index lazy-loaded on search

  focus. No third-party requests. System fonts only.

- Long lists use &lt;details&gt;, anchors, content-visibility:auto.

- Every page works with JavaScript OFF for reading.

- A page over budget is a defect fixed in the same milestone. Only the

  lead waives, and none is granted now.



=== 4. HOW WORK RUNS ===

B1  Replace WAVE\_STATE.md with apexia\_synthesis/FINISH\_BOARD.md: the

    milestones F1-F9, each with its fixed task list from section 5.

    Archive the old WAVE\_STATE.md as WAVE\_STATE\_ARCHIVE.md.

B2  YOU MAY NOT ADD TASKS to a milestone. A new idea or non-blocking

    defect goes as ONE LINE in apexia\_synthesis/BACKLOG.md and you move

    on. Only these may be fixed immediately: a breach of U/O laws, a

    breach of the speed law, or a broken page.

B3  TIME-BOX: a milestone gets at most 2 CONTINUE sessions. If it would

    overrun, cut scope using that milestone's CUT LIST. Never extend.

B4  Report &lt;= 40 lines: (1) 5-line summary, (2) task table: Task |

    Status | Evidence path | Commit, (3) PERF line per new page type,

    (4) phone links, (5) blockers (exact error + 3 different methods

    tried, or "none"). No long evidence dumps; evidence goes in files.

B5  Build only what a page uses. No unused components, no gallery, no

    design lab. The real pages are the gallery.

B6  All new code under app/jobs/\*\* (a private underscore folder such as

    app/jobs/\_gen/ is fine; it creates no route). Never edit

    components/, lib/, app/learn, or the lock script.

B7  Keep the build chain green: assert-numbers, assert-perf, assert-r18,

    the trust-word guard. Do not bypass them.

B8  Deploy to the preview branch each milestone, prove R13, and give the

    phone link. Production (main) is touched only in F5.

B9  Handover: one appended entry per milestone, &lt;= 15 lines.



=== 5. THE LADDER ===



F1 — FREEZE AND READINESS (do now)

 1 Apply RL1-RL3, RL8. Re-render the two docs, regenerate the CSV, close

   the old board. Write DATA\_FREEZE.md (the NUMBERS.json values and the

   git tag).

 2 apexia\_kit/tools/display\_ready.py -&gt; docs/DISPLAY\_READY.md. For every

   authority, exam and post: which display fields are filled and which

   are empty. Counts only, one table per entity.

 3 CONDUCTS SPLIT. Define the flag "conducts exams" from the existing

   exam\_authority links plus the corpus role. Output two lists (CSV):

   sites that conduct exams, and sites that publish jobs but do not

   conduct exams. Identity: conducts + does-not-conduct = authorities

   total (268). State the rule in one paragraph. Named-no-URL bodies are

   classified too and shown as "named; official site not provided".

 4 SYLLABUS COMPLETENESS for the 35 exams, in 2 batches (25 + 10). For

   each exam: stages, subjects per stage, and syllabus topics present

   or missing. Fill gaps ONLY from the 20 corpus files (the corpus

   already has subjects and topics for many exams). Anything still empty

   simply renders nothing. Keep the source file:line internal.

 5 Regenerate public data and the search index. Every identity green.

   Tag data-freeze-v1. R13 for the push.

 CUT LIST: none. F1 is small; finish it.



F2 — LIGHT SHELL, COMPONENTS, JOBS HOME

 1 Shell proof (RL9): one generated page live on preview. JS-off check.

   Measure against LD15. Log the decision.

 2 Shared CSS from the M2a tokens and primitives (no new colours

   without a derivation). Remove /jobs/design from production (RL6).

 3 Components as pure template functions of typed props (no hooks, no

   state), only those the pages need: header with breadcrumb, judge-

   strip, shelf card, shelf header, folder (&lt;details&gt;), authority row,

   exam row, post row, notice card, contact block, A-Z rail, role tag,

   "Retired domain" badge, scam-shield line, empty state, footer.

   Status pills keep the ten distinct shapes. Nothing says tier,

   verified, or confidence.

 4 /jobs/ home: judge-strip from NUMBERS.json; search box (wired in

   F4); three shelf cards: (1) websites that CONDUCT exams, (2) EVERY

   job website A-Z, (3) EXAMS and their subjects; plus a small recent-

   notices block built from the 7 notices. Mobile-first at 360 px, 44 px

   taps, calm layout, gold/cream/ink palette. Counts read

   "N from the corpus + M added by Apexia" where relevant.

 5 Deploy preview; screenshots at 360/390/768/1280 committed; PERF line;

   phone link.

 CUT LIST: recent-notices block.



F3 — EVERY PAGE (the actual product)

 Navigation rule: any fact is reachable in &lt;= 3 taps from /jobs/, every

 page has a breadcrumb and a "where next" link row, nothing feels

 crowded (fold long lists with &lt;details&gt;, group, use anchors).

 1 /jobs/sites/ directory: two clearly separated sections, "Websites

   that conduct exams (N)" and "Job websites that do not conduct exams

   (M)", each with an A-Z rail (empty letters muted, non-tappable) and

   category chips as links; the combined count equals the total.

 2 /jobs/authority/&lt;slug&gt;: all 268. Name (English, and Bengali only if

   the corpus has it), official link, role, category, what it hires,

   exams it runs (linked), registers, contacts (published only), its

   notices, and the retired-domain / Madrasah / vendor-vs-authority

   flags exactly as the corpus states them.

 3 /jobs/exams/ index and /jobs/exam/&lt;slug&gt;: all 35. Conducting body

   (linked), stages in order, subjects per stage, syllabus topics where

   present, posts (linked), official link.

 4 /jobs/posts/ index grouped by Group A / B / C and department, plus

   /jobs/post/&lt;slug&gt; for all 348 (short pages: designation, group,

   department, qualification where known, authority and exam links).

 5 /jobs/registers/ (universities 31, municipal 7, development

   authorities 21, core recruitment authorities 11) and /jobs/notices/

   with the 7 notices as cards (status shape + text, deadline only for

   application windows). Plus /jobs/about/ (content and corrections

   policy) and a section 404.

 6 Link crawl script: zero broken internal links, zero orphan pages,

   max depth 3. PERF line per page type (authority, exam, post,

   directory). Deploy preview; screenshots; phone links.

 CUT LIST: individual post pages (keep the grouped posts index);

 notices detail.



F4 — SEARCH, DOWNLOADS, GATES

 1 Search: client-side, lazy-loaded index (about 658 entries, &lt;= 13 KB

   gz), aliases, Bengali-to-English expansion, results grouped by

   shelf. Browser latency measured at 4x CPU (&gt;= 200 keystrokes),

   p95 &lt;= 16 ms. Golden queries: the existing 17 plus 10 new on posts,

   universities, development authorities.

 2 Five CSV downloads, sitemap.xml, robots.txt, RSS for notices.

   Private pages (preview artefacts) are noindex.

 3 ONE UI gate suite on 6 representative pages (home, directory,

   authority, exam, post, notices): contrast, greyscale, keyboard walk,

   axe (zero serious/critical), 44 px targets at 360, reflow at 320 px

   and 200%, CLS, reduced motion, print stylesheet, Bengali lang

   attribute. Its results go in one file.

 4 FIVE break-it proofs only: numbers mismatch, perf over budget, stale

   typed count, banned trust word, a data leak (Wayback timestamp,

   snapshot\_at, source\_file, internal columns in a public file).

 5 One-time database exposure check with the anon key: attempt

   INSERT/UPDATE/DELETE through REST; all denied. Run gitleaks on the

   working tree; the allowlist is only the one public anon key, with a

   reason.

 CUT LIST: RSS; Bengali expansion beyond the existing 12 terms.



F5 — LAUNCH

 1 Regression: every existing site route returns the same status as

   before (list and compare). Record the rollback (previous production

   deployment id).

 2 Prepare the minimal diff (&lt;= 10 lines) that links Jobs from the app

   navigation, as a patch file only. Do NOT edit locked folders. Report

   the file list; the lead decides.

 3 Merge jobs/m0-skeleton to main only if F4 gates are green and the

   regression is clean. R13 proof on production: deployment id, SHA,

   live curl of 10 URLs, production PERF line. If anything regresses,

   redeploy the previous deployment and report BLOCKED.

 4 Handover entry.



F6 — LIFE ENGINE (brief now; the agent starts it only after F5)

 Local-only candidate profile (age, qualification, category, district,

 gender, ex-serviceman/PH flags) in localStorage/IndexedDB with JSON

 export; no account, no server PII. Eligibility per exam and post with

 the corpus rule and the printed reason. FIRST task: a coverage report of

 how many exams have structured age and qualification limits in the

 corpus. Where the corpus has no limit, the engine says so and links the

 official notice; it NEVER invents a limit. Journey spine (Discover,

 Qualify, Prepare, Apply, Admit, Result, Next step) and a calendar from

 published dates only. JS &lt;= 25 KB gz, loaded only on its pages.



F7 — WATCH ENGINE (readers and the machine, combined)

 Cloudflare Worker cron + GitHub Actions within free-tier arithmetic

 (shown before switching on). Parsers per site family, two-stage publish,

 notice kind classification, dedupe by content signature, state machine,

 parent links by memo number. Routes judged from production egress only

 (LD14 vocabulary). The "Watched live" count is derived from data.

 No card, no ID, no new accounts.



F8 — HARDENING

 Route fallback chains, detection-lag number per watched source (public),

 incident log for flapping sources, supabase keep-alive, backfill.



F9 — BENGALI, ACCESSIBILITY, FINAL AUDIT

 Bengali voice pass (only corpus Bengali; no invented translations),

 accessibility certification run, budgets enforced in CI, final

 owner-facing handover document (short, plain language), final

 production verification.



=== 6. START ===

Do F1 now. Stop at the end of F1 with the B4 report, ending exactly:

"F1 COMPLETE — send CONTINUE". Do not start F2.

Start your reply with: "F1 START — RESET committed at &lt;hash&gt;".
