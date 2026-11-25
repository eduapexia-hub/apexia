# Apexia Jobs — Master Roadmap

**Planning status:** Senior working plan derived from the independent M5 audit; owner approval remains required for scope changes and M5 exit criteria.  
**Milestone:** M5 remains open. M6 is closed until explicit owner acceptance.

## Product outcome

Create a dependable West Bengal government-job discovery and examination-preparation service. A candidate must be able to find the relevant official body, open its genuine recruitment route, understand whether recruitment is direct or examination-based, read the original notice and move to the correct preparation material without being misled.

The public catalogue should eventually present two clear primary entry points:

1. **All government job websites** — the verified in-scope government/public bodies and their official websites and recruitment/notice routes, whether or not they conduct competitive exams.
2. **Competitive exam jobs** — the distinct examination/recruitment routes and the official body responsible for each, linked back to the relevant body and official notice.

Do not force these two views into the same dataset. Also preserve a separately labelled path for direct recruitment/merit-based hiring where there is no competitive examination.

## Workstreams

| ID | Workstream | Required outcome | Status |
|---|---|---|---|
| R0 | Project control and continuity | Permanent records, task governance, acceptance gates | COMPLETE — PR #2 merged; ongoing maintenance is part of every session |
| R1 | Official source universe | Independently sourced master inventory of West Bengal departments, districts, municipalities, boards, commissions, statutory/autonomous bodies, PSUs, universities, public institutions and relevant recruitment portals | NOT STARTED — DISCOVERY LEADS ONLY |
| R2 | Authority / host / route reconciliation | Distinct identities, aliases, shared hosts and evidence-backed route-to-authority mapping; recover missing 214 crosswalk or obtain owner-approved replacement | BLOCKED / PARTIAL |
| R3 | Recruitment-role classification | For each body/route, evidence whether it conducts exams, directly recruits, publishes notices, accepts applications or has no verified recruitment role | NOT STARTED |
| R4 | Competitive-examination inventory | One record per distinct exam/recruitment route, post, cycle and stage as appropriate, with official source references | PARTIAL — 35 EXISTING RECORDS, NOT OFFICIALLY SOURCED |
| R5 | Official syllabus handoff | Preserve official scheme/syllabus documents and map stage → paper → subject → topic/subtopic for the separate syllabus engine | NOT STARTED — EXISTING SUBJECT TEXT UNVERIFIED |
| R6 | Reader-family and capture completion | Evidence-backed dispositions and readers for applicable S3WaaS, WordPress, custom, NIC and archive routes, with pagination proof | PARTIAL |
| R7 | Classifier ground truth | Independently labelled representative real notices and metrics; uncertain titles remain unclassified | BLOCKED |
| R8 | Stage 1 / Stage 2 persistence | Actual deployed schema inventory and owner-approved immutable/additive persistence contract; non-production integration proof | BLOCKED — NO SCHEMA DESIGN/WRITE AUTHORISED |
| R9 | Integration and regression | Reproducible final-candidate tests, source evidence, operational boundary and regression checks | NOT STARTED |
| R10 | M5 acceptance | Gate-by-gate evidence report, risks and owner acceptance record | NOT STARTED |
| R11 | M6 proposal | Separate scope, architecture, cost/safety and owner approval after M5 acceptance | CLOSED / NOT ELIGIBLE |

## Dependency order

```text
R0 project controls
  └─ R1 official source discovery
       ├─ R2 authority/host/route reconciliation
       │    ├─ R3 recruitment-role classification
       │    ├─ R4 competitive examination inventory
       │    │    └─ R5 official syllabus handoff
       │    └─ R6 reader-family assignment and captures
       └─ R7 classifier sample (requires real source notices)
R2 + R4 + R5 + R6 + R7
  └─ R8 approved persistence contract and integration
       └─ R9 final regression and operational-boundary review
            └─ R10 M5 acceptance by owner
                 └─ R11 M6 proposal (separate authorisation)
```

Some evidence collection can run in parallel after source populations and file ownership are partitioned. Senior-only decisions remain senior-owned: canonical identity, family adjudication, taxonomy, contracts, ASP.NET postback design, persistence, security, integration and acceptance.

## Phase plan

### Phase 0 — Recover and reconcile

- Keep the audit dossier immutable.
- Establish the project-control centre on the development branch.
- Recover original source/authority files, the 214-record parser crosswalk and historical handover artifacts; inspect git history and approved archives.
- Build a discrepancy matrix connecting 268 identity records, 145 P4 hosts and 62 reconstructed M5 assignments without forcing equivalence.
- Identify owner decisions only where historical evidence cannot resolve the question.

### Phase 1 — Discover every in-scope government/public source

Use official primary directories as discovery indexes, not as the final truth. Enumerate:
- State departments and directorates.
- 23 districts and district-level recruitment routes.
- Municipal corporations, municipalities, panchayat bodies and development authorities.
- Boards, commissions, statutory/autonomous bodies and recruitment boards.
- State PSUs and public corporations.
- State and publicly governed universities, education boards and service bodies.
- Official application portals and vendor portals only as linked application destinations, not as government authorities.
- A separate, explicitly scoped lane for central-government employers/recruitment routes located in or recruiting for West Bengal; do not mix these into the West Bengal state-government authority count.
- Historical, duplicate, renamed, merged, closed or no-longer-official sites as distinct dispositions, not silent deletions.

Every candidate is retained with source directory, discovery date, official canonical URL, organisation identity, route URL, recruitment role, evidence and disposition. Keep missing, inaccessible and disputed entries visible.

### Phase 2 — Separate websites from exam routes

For each verified organisation, establish:
- Official website and exact recruitment/career/notice route.
- Whether it itself conducts competitive exams.
- Whether it directly hires without a competitive exam.
- Whether it only publishes notices issued by another body.
- Whether it only hosts applications or exam administration.
- Which other organisation actually conducts/owns the selection.
- Linked examinations, posts and recruitment cycles.

Never infer a conducting role from an authority name, general notices page, shared application vendor or membership in a public register.

### Phase 3 — Build the exam inventory and syllabus handoff

Create one exam/recruitment-route row per distinct official process, not one generic row per department. Capture official notification/scheme links, posts, qualification, age rules, selection stages, paper pattern, language and dates only when supported.

Store subjects and syllabus evidence separately:
- exam / route;
- recruitment cycle where syllabus changes;
- stage;
- paper;
- subject;
- topic;
- subtopic;
- exact official wording;
- page/section evidence;
- source URL and capture/check date;
- editorial normalisation and language variants.

Do not place the syllabus into the job-portal identity file. Pass an evidence-linked crosswalk to the dedicated syllabus engine.

### Phase 4 — Complete M5 reader and quality foundations

Proceed by family and actual page structure, not by assumed total:
- Reconcile S3WaaS Alipurduar and Bankura pagination states.
- Preserve four verified WordPress profiles and three non-reader/open states.
- Complete or explicitly disposition all custom assignments; keep WBCSC partial until ASP.NET pages 2–4 and terminal state are proven.
- Inspect both NIC endpoints and determine reader or explicit unsupported disposition.
- Decide archive/browser-only boundaries through approved evidence.
- Build a frozen, representative labelled title sample and report per-class precision/recall/confusion where supported.
- Keep the Stage 1/Stage 2 in-memory contract intact while persistence remains blocked.

### Phase 5 — Persistence, integration and acceptance

Before persistence:
- inspect deployed Supabase schema/migration ledger read-only through an authorised connection;
- design immutable Stage 1 capture and additive Stage 2 enrichment contracts;
- review identity, idempotency, permissions/RLS, rollback and non-production tests;
- obtain owner approval before DDL/migrations/live writes.

Run the final tests on the final candidate commit, reconcile all evidence and present every acceptance gate as PASS/PARTIAL/FAIL/NOT APPLICABLE with reasons. Obtain explicit owner acceptance of M5 and record it before any M6 work.

## UI and accessibility principles

The existing yellow/gold and warm-cream token system is owner-locked. Keep it. The future public experience must have plain labels, clear headings, one obvious action per row, accessible contrast, 44px or greater touch targets where required, phone-first layout, fast search and short explanations. Offer bilingual/low-English support through carefully translated labels and explanations after the source model is stable. Do not add category complexity that makes the first two choices harder.

## Priority rule

Prefer work that removes a high-severity uncertainty or unlocks several dependent workstreams. Never prioritise row volume over source quality. When a source cannot be verified, record a truthful state and the smallest next action.
