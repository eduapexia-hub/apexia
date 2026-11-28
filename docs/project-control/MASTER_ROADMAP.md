## Session 69 — B2-F schema reconstruction and isolated security candidate (2026-11-28)

**Disposition: B2-F IN_PROGRESS / BLOCKED / NOT ACCEPTED. B2-G/H NOT STARTED. Production unchanged.**

- Session start HEAD: `5f4576f4625d5a54cf91f237bd01cb02282c3cf9`; implementation/evidence HEAD before archive synchronization: `629c4c2a888f09b8b3247c15c803650116339ce3`. PR #10 remains OPEN / DRAFT / UNMERGED on the active senior branch, based on `jobs/m5-primary-recovery`.
- Read-only production catalog reconstruction captured 46 tables, 466 columns, 161 constraints, 87 indexes, 8 views, 9 functions, 4 triggers, 45 RLS policies and 7 sequences. Independent production/validation structural fingerprints matched exactly before staging hardening.
- The existing Free validation project received the schema-only baseline and a separately documented security-remediation candidate. Synthetic SQL role tests passed for anon, student, owner and service_role; test fixtures were removed. No production DDL, ACL, RLS, view/function, Auth or data changes were made.
- Staging fixes include anon DML removal; curated security-invoker jobs v2 views and column grants; invoker/guarded mail and push counters; published test-question read policy; apex-v1-only public settings; trigger-only function revokes; and postgres-owned public default-privilege tightening.
- Remaining gates: supabase_admin default ACLs cannot be altered by the connector role; no full production data backup/restore proof; Stage1/Stage2 persistence contract is not owner-approved and remains in-memory; no real PostgREST/browser JWT test; Auth leaked-password setting not changed; production migration ledger remains empty and historical provenance unresolved; exact production SQL approval still required.
- Schema snapshot and transaction rollback test are evidence, not a full data backup/restore drill. B2-G/H must not start until B2-F is formally accepted.

Detailed validation: `docs/project-control/evidence/B2-F-RUNTIME-DEPLOYMENT/B2F_STAGING_VALIDATION_RESULTS_2026-11-28.md`.
Session report: `docs/project-control/session-reports/SESSION-2026-11-28-69-senior-B2-F-schema-and-staging-security-validation.md`.

---

## B2 sub-milestone handover — Senior Session 60 (2026-11-28)

- B2-A: ACCEPTED_WITH_QUALIFICATIONS.
- B2-B: ACCEPTED_WITH_QUALIFICATIONS.
- B2-C: COMPLETE_WITH_QUALIFICATIONS.
- B2-D: COMPLETE_WITH_QUALIFICATIONS as bounded source-review/recovery-disposition evidence only.
- B2-E: COMPLETE_WITH_QUALIFICATIONS as bounded offline reader-security/technical validation; SEC-B2E-001 remains OPEN / HIGH.
- B2-F: IN_PROGRESS / BLOCKED — exact-SHA static export build, route/bank integrity, bundle gate and loopback HTTP smoke PASS (run 46159989223 on 7afc79a); actual Cloudflare preview runtime, deployed Supabase catalog/RLS, M5 persistence and backup/rollback evidence outstanding.
- B2-G: NOT STARTED; independent reviewer must be independent of A–F authors/implementers.
- B2-H: NOT STARTED; follows B2-G PASS and explicit owner seal/merge approval.

B2-F is the only active sub-milestone in this session. Do not start B2-G or B2-H. B2 overall remains IN_PROGRESS / NOT ACCEPTED; M5 NOT ACCEPTED; G-02 FAIL; CF-M5-07 OPEN; B3 NOT READY / NOT STARTED; M6 CLOSED.

---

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
| R1 | Official source universe | Independently sourced master inventory of West Bengal departments, districts, municipalities, boards, commissions, statutory/autonomous bodies, PSUs, universities, public institutions and relevant recruitment portals | B1 PHASE COMPLETE WITH QUALIFICATIONS (owner-directed 2026-11-27); 495 source observations consolidated and 13 gaps registered. Global R1 completeness remains PARTIAL / OPEN: PC-B-001 residual source/identity gaps and PC-B-005 central-government scope remain open. No exhaustive coverage claim. |
| R2 | Authority / host / route reconciliation | Distinct identities, aliases, shared hosts and evidence-backed route-to-authority mapping; recover historical source and adjudicate modern relationships | PARTIAL / OPEN — historical 214-row parser source recovered with qualifications (B0 complete); modern identity/host/route/family/reader mapping remains open under B2/CF-M5-07 and B6 |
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

## 2026-11-26 — Session 08 status and legacy carry-forward map

### Current dependency checkpoint
- B0 is BLOCKED because the original 214-authority parser/family crosswalk could not be recovered from accessible repository histories or Library sources. Do not use the 62-row P4 reconstruction as a replacement without explicit owner approval.
- B1.1–B1.6 evidence phase is now SEALED COMPLETE WITH QUALIFICATIONS by owner instruction on 2026-11-27. PC-B-001 and PC-B-005 remain open and unwaived; global R1 completeness is still partial.
- B2 cannot be adjudicated globally until the 268/145/62 populations are reconciled with provenance; portions of B1 discovery can proceed independently.
- B4 remains PARTIAL; B5 OPEN; B6 PARTIAL despite additional captures; B7 OPEN; B8 BLOCKED. B9 and B10 are terminal gates, not substitutes for upstream prerequisites.
- Current-head Cloudflare Pages preview verification is PASS on 8943cfb4. This does not pass the M5 regression gate and is not production deployment evidence.

### Legacy 23-Nov A–P directive — carry-forward mapping
The older M5 final execution directive is not silently dropped. These additional obligations must be mapped to current work and evidenced before their corresponding workstream can be claimed complete:

| Legacy requirement group | Current workstream | Session 08 status |
|---|---|---|
| 62-assignment reconciliation, 13 family and 2 listing adjudications | R2 / B0–B2 | OPEN / BLOCKED; original provenance missing |
| All 62 host outcomes, reader evidence and pagination across WordPress/custom/S3WaaS/NIC | R6 / B6 | PARTIAL; new captures are evidence only |
| Archive snapshot/live-route reconciliation (historical 89/93/96 counts), third-method treatment of live-failed hosts and freshness | R6 / B6 | NOT RECONCILED in this session |
| Historical 127 titleless and 1,180 unclassified populations; classification error analysis | R7 / B7 | NOT REVERIFIED; frozen representative sample and denominator required |
| Stage 1/Stage 2 totals, duplicate/idempotency and publication-state checks | R8 / R9 | BLOCKED pending contract and persistence design |
| Quota/cadence feasibility and resource arithmetic | R9 | NOT REVERIFIED; determine whether retained as M5 design evidence or superseded by approved scope |
| Break-it matrix, M4 .mjs regressions and T12 decision/evidence | R9 | NOT RUN/REVIEWED against current candidate in this session |
| Branch-preview and user-visible smoke checks | R9 | Preview check PASS on 8943cfb4; smoke checks NOT RUN |
| Separate M6 proposal/branch after accepted M5 | R11 / B11 | DEFERRED; M6 remains closed |

This is a continuity map, not a new acceptance standard. Keep each legacy item open until evidence is reviewed or the owner explicitly accepts a scope exception. Do not expand or reduce scope unilaterally.


### R1 update — 2026-11-26
J-SOURCE-002 is accepted with qualifications for its 21 direct IGOD Boards / Undertakings entries only. It does not close R1. The next B1 batch must use a distinct directory population and cross-check against J-SOURCE-001, J-SOURCE-002 and the 268-row identity corpus without adding canonical rows. B0 remains separately blocked; B2 must not infer the missing 214-row crosswalk.


### R1 next batch activated — 2026-11-26
J-SOURCE-003 is READY on `work/junior-m5-J-SOURCE-003`, based on exact development SHA `6278e65f4ea61181cd89db4b814994b060aa8af4`. Scope is limited to the IGOD West Bengal Statutory / Autonomous Bodies category (`E051`) and comparison against the accepted J-SOURCE-001/J-SOURCE-002 batches plus the 268-row corpus. No canonical changes are authorised. B1 remains IN PROGRESS; B0 remains BLOCKED and is not a dependency for this bounded discovery batch.


### R1 senior review complete — 2026-11-26 (Session 12)

J-SOURCE-003 is ACCEPTED_WITH_QUALIFICATIONS for the 18 direct IGOD E051 Statutory / Autonomous Bodies entries; PR #5 merged at `56d85cd127a41dfea307d94be6c065db01cd7056`. The senior review overlay records NKDA identity adjudication, supplemental official-route evidence and all unresolved fetch/date/source-integrity limitations. This is one bounded directory population and does not close R1/B1. The original 12 fetch-tool errors remain non-negative unresolved outcomes; no canonical data or family assignments changed. Under the owner's current direction, B0–B8 execution is senior-owned and no new junior assignments/rework are issued.


### B0 recovery audit complete — 2026-11-26 (Senior Session 13)

The senior independently searched all 19 reachable GitHub branch trees and relevant path histories. The original 214-authority `data/authorities.json` and associated crosswalk/adjudication artifacts were not found; the separate `jobs/m5-readers` recovery chain described in the 23 November PDF was local/unpushed and is not a reachable GitHub branch. The current 62-row P4 register maps by slug to 268 current authority identities but remains a reconstruction with no authority_id/corpus_id and unresolved family/listing conflicts. No replacement was created. B0 remains BLOCKED pending original provenance or explicit owner approval for a separately labelled 214-row replacement. Continue B1 official-source discovery independently; B2 remains open and cannot be closed while B0 is unresolved.


### B1 Batch 01 — WBSCHE State Universities (2026-11-26, Senior Session 14)

Senior matched the 31 WBSCHE-listed State Universities to the 31 current Apexia `state university` records. Twenty-eight records have `source_url = null`; three already have URLs. All 31 directory-linked website candidates and route/source qualifications are recorded in `docs/project-control/evidence/B1-UNIVERSITY-SOURCE-DISCOVERY/BATCH-01-WBSCHE-STATE-UNIVERSITIES.md`. Recruitment routes were verified or partially verified for CBPBU, Hindi University, RRGU, Bankura, Jadavpur and Darjeeling Hills. WBSCHE's RRGU link `rrgu.org` is unsafe/repurposed; Jadavpur and Darjeeling domain mismatches remain unresolved. No canonical data changed. B1 remains IN_PROGRESS; next batch is the six universities under departmental purview.


### B1 Batch 02 — six universities under departmental purview (2026-11-26, Senior Session 15)

WBSCHE lists BCKV, WBUAFS, WBNUJS, UBKV, WBUHS and Aliah University separately from the 31 State Universities. None has a matching record in the current 268-row corpus. First-party recruitment/employment routes were verified or partially verified for all six; domain/retrieval qualifications are documented in the B1 Batch 02 report. This is a source-universe gap, not permission to add canonical records before B0/B2 reconciliation.

### B2 high-priority identity conflict — M5-FA-023

The P4-derived assignment M5-FA-023 maps `msduniv.ac.in` to MAKAUT, but first-party evidence on that domain identifies Murshidabad University. The 268-row corpus separately contains MAKAUT and Murshidabad University rows without URLs/hosts, plus a third MAKAUT-labelled `msduniv-ac-in` row. The 62-row slug matches are therefore syntactic only, not verified real-world identity. Preserve the conflict; do not edit canonical or assignment data until B0 provenance and B2 adjudication are complete. Evidence: `docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/CONFLICT-001-MAKAUT-MURSHIDABAD.md`.


## Latest roadmap update — 2026-11-27 (Senior Session 18)

### B0 — historical baseline recovery
The recovered 214-row historical parser baseline is accepted with qualifications. It exactly maps to the 214 current `origin=corpus` rows on host, slug, name, entry/source_url and lifecycle fields; fourteen core recovered files match the source manifest's SHA-256 values. The original 443 MB source ZIP itself was not included, so its whole-archive hash/CRC remain manifest-reported. B0's historical source-recovery deliverable is COMPLETED WITH QUALIFICATIONS.

Do not equate that result with a completed modern family/route crosswalk. CF-M5-07 retains 13 family + 2 listing decisions; the recovered 3-value historic parser and later 4-value M5 family labels differ literally on 19 of the 62 P4-derived rows; seven public-label values differ; M5-FA-023 remains a high-priority identity conflict. B2 stays OPEN; B6 stays PARTIAL; G-02 stays FAIL.

### Historical B1 discovery plan — superseded by Senior Session 23
At the time of the earlier sessions, B1 remained IN_PROGRESS and senior-owned. The bounded batches listed here were subsequently consolidated into the 495-observation B1.6 master ledger and formally sealed with qualifications in Senior Session 23. No current vacancy or recruiter claim is inferred from website existence alone.

The separate 54-row non-corpus audit maps 54/54 to existing non-corpus records; 31 are name-only candidates and 19 are UDMA membership-only candidates. It is not a new 54-site set. Keep that denominator separate from the 25 additions.

### B5 — syllabus research starter
Twenty-one public syllabus-source rows are accepted as B5 discovery leads only. Continue issuer/session/version checks and extract published hierarchy with source page/file references. B5 remains OPEN; the source list is not a complete syllabus tree and does not close topic gaps for the 35 current exam rows.

### Guardrails and sequencing
- No junior assignments or junior rework; senior owns B0–B8.
- Do not edit canonical authorities, source URLs, aliases, roles, parser/family labels, exams or syllabus content until row-level B2 decisions and the relevant gates pass.
- Keep AB0/BB0 as design/evidence only. No code copy, SQL migration, database write, Worker/Cron or deployment.
- B3/B4/B5/B6/B7/B8 remain separate work packages. B9 remains gated by B3–B8, B10 requires explicit owner acceptance, and M6 remains CLOSED.



## Latest verification update — 2026-11-27 (Senior Session 19)

- B0 historical-source recovery is COMPLETED WITH QUALIFICATIONS. The recovered 214-row historical parser baseline and its generator/seeds/manifests are preserved as immutable evidence. Session 19 independently confirmed 214/214 current corpus row matches across five fields and 14/14 core file hash matches.
- The old blocked-search reports remain in the append-only archive as historical evidence. The B0 recovery audit contains a dated supersession note; the historical blocked conclusion is not silently deleted.
- This completion does not resolve CF-M5-07/B2/B6: 13+2 disputes, 19 literal legacy-parser/M5-family differences, seven historical/current label differences and M5-FA-023 remain open. G-02 remains FAIL.
- **Historical status before Session 23:** B1 was IN_PROGRESS and senior-owned. This line is superseded by the Session 23 B1 phase seal. The 495 observations remain evidence inputs, not a summed website denominator; do not present 495 as a verified website count.


**R1 / B1 update (pre-Session 23 snapshot, 2026-11-27):** B1.1–B1.6 evidence stages were complete and consolidated in a 495-observation master ledger. R1 remains PARTIAL / OPEN under PC-B-001: 8 IGOD Academy/Institution and 18 IGOD Others results are not individually exposed in the static capture; P&RD lower-tier selectors remain unenumerated; Finance's 29 SPU entries are not a complete PSU census; and 186 primary plus 44 secondary observations still require identity adjudication. PC-B-005 central-government scope remains an owner decision. No canonical data was added and no exhaustive coverage claim is made.


### R1 / B1 formal phase closeout — 2026-11-27 (Senior Session 23)

B1.1–B1.6 are formally sealed as COMPLETE WITH QUALIFICATIONS under the owner's explicit instruction. The phase delivers the 154-row prior-source consolidation, 232 primary official-index candidates, 105 secondary IGOD observations, 15 shared-route observations, 40 PSU/SPSE route observations, 232-row first-pass identity crosswalk, 24-row alias/shared-host/non-merge register, 495-row master source ledger and 13-row known-gap register. J-SOURCE-001 source normalization and master-ledger provenance corrections are included.

The phase seal does not waive PC-B-001 (26 IGOD rows not exposed, incomplete Panchayat enumeration, non-exhaustive Finance PSU index, unmatched identity observations) or PC-B-005 (central-government scope decision). G-01 remains NOT PASSED for global source-universe completeness. B2 is the next dependent workstream but remains OPEN / NOT STARTED; no B2 execution was performed in Session 23.


### B2 execution update — 2026-11-27 (Senior Session 24)

B2 is now **IN PROGRESS** under owner-authorised senior-only execution. No junior work is involved and B3 is not started. The evidence branch `senior/m5-b2-identity-reconciliation-2026-11-27` is based on development HEAD `271595d05963fc1414fd3edf3afd3d057475b30e`; draft PR #10 is open and unmerged.

Initial structural baseline: canonical 268; historical 214; current inspected P4 readiness/M5 assignments 62 (the referenced 145-host snapshot was not found in the inspected file/tree); 214/214 historical rows exact against current corpus on host/name/entry/source_url/status; 62/62 assignment hosts match canonical and historic. Deltas: 19 historic parser/M5 family differences, 44 historic-entry/P4 listing URL literal differences (43 after simple normalization), and seven historical/current public-label differences. 50 canonical records lack hosts and 42 lack source URLs. These are evidence targets, not automatically defects.


B2 artifacts include the 268-row canonical structural audit, enriched 62-row assignment crosswalk, 70-row discrepancy register and README. The separate 13 family + 2 listing carry-forward adjudications remain open; original row definitions/IDs are not recovered. M5-FA-023 remains high priority. B2 will not close until identity, alias, host, route and family distinctions are evidenced and audited; no canonical edits have been made. M5 remains NOT ACCEPTED; M6 remains CLOSED.


**P4 population correction — Session 24:** The recovered P4 readiness file confirms 145 hosts checked (62 LIST-PARSEABLE, 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND, 16 NEEDS-BROWSER). The 62 assignment rows are the parseable subset; the 145 population was recovered. This supersedes Session 24's interim note that the 145 snapshot was not located.


### B2 expanded evidence checkpoint — Senior Session 24
B2 remains **IN_PROGRESS**. Additional senior-only registers now cover all 50 hostless canonical records (28 WBSCHE university host candidates; 20 B1 candidate-name matches; two unmatched), all 28 hostless university recruitment routes (13 direct routes verified, one partial, 13 open), 54 non-corpus records structurally linked to the recovered B0 audit (38 candidate URL leads remain unverified), and a 22-row shared Municipal Service Commission route register covering all 21 UDMA-listed Development Authorities plus Chandannagore Municipal Corporation. The 2026 Ad #02 specifically names 13/21 DAs; eight are not named in that advertisement (two hosted and six hostless). Conflict 002 prevents confusion between Municipal Service Commission (`www.mscwb.org`) and Madrasah Service Commission (`wbmsc.com`). Conflict 001 has a directory-host evidence addendum. No canonical host/source/route edits; no application/reader/DB/security/deployment changes. PR #10 remains draft/unmerged; B3 not started; M6 closed.


### P4 crosswalk result — Session 24
The complete 145-host P4 readiness population has now been crosswalked: 145 unique P4 hosts, 145/145 exact single matches to current canonical hosts and recovered historic hosts. The 62 LIST-PARSEABLE rows align with the 62 assignments; 83 nonparseable rows (46 no-answer, 21 list-not-found, 16 needs-browser) also link structurally by host. This closes the P4 population-to-canonical/historic structural join, not source ownership, authority identity, recruitment-route correctness or reader validity.


### Family taxonomy result — Session 24
P4 platform family, historical parser enum and M5 reader family are separate dimensions. The 145-host snapshot shows 17 exact P4/historic labels, 82 nonblank taxonomy differences and 46 missing P4 labels; 62 assignment `family_p4` values match readiness 62/62. Literal M5/historic and M5/P4 comparisons are documented, not treated as defect counts. See `B2_FAMILY_TAXONOMY_RECONCILIATION.md` before any mapping or reader-family change.


### Canonical population accounting — Session 24
The 268-row canonical population is structurally accounted: 214 corpus records exact against recovered historical data (name/host/source URL/status; public label 207 exact and seven differences) plus 54 non-corpus records exact to the recovered B0 audit (40 named-no-URL, 14 research-added). All records remain not independently adjudicated for legal identity. See `B2_CANONICAL_POPULATION_RECONCILIATION.md`; B2 remains open for source-first identity/host/route adjudication.

### Senior Session 25 — B2 independent recheck and adjudication checkpoint (2026-11-27)

B2 remains IN_PROGRESS. Independent crosswalks revalidated 268 unique canonical slugs; 214/214 historic host/name/entry-source/status matches (blank/null normalized); 54/54 non-corpus matches to B0 audit; 145/145 P4 hosts to canonical hosts; and 62/62 assignment slug/host/name concordance. The 62 assignments are exactly the P4 parseable subset; 83 other P4 records are nonparseable readiness states.

Candidate association analysis: 46 unique B1 matches map to 51 canonical-row associations. Five candidate observations map to two canonical host records each; row-level role/host disposition is recorded and no merge is applied. 186 primary and 44 secondary unmatched observations remain carry-forward. The 24 alias/shared-host groups have row-level review (19 high, four medium, one low).

Route discrepancy correction: 44 register rows normalize to 36 different, one equivalent and seven no-current-route; all 44 status values match independent normalization. Session 24's '43 normalized' count is superseded.

Conflict 001 upgraded to high-confidence identity/host mismatch with current official source capture: `msduniv.ac.in` is Murshidabad University and its General Notice page includes recruitment notices; MAKAUT is separately linked to `makautwb.ac.in`. M5-FA-023's Results-notice route is not the recruitment index. Canonical changes remain deferred.

Exact 13-family + 2-listing dispute IDs/definitions remain unrecovered; 19 family and 44 route deltas remain separate populations. No canonical/app/reader/DB/migration/deployment change; PR #10 remains draft/unmerged; B3 not started; M6 closed.

### Senior Session 28 — B2 final closeout disposition (2026-11-27)
The closeout package and 20-register independent CSV audit passed (1,756 rows; zero failures). This does not close B2: the original 13-family + 2-listing IDs/definitions remain unrecovered; legal identity/host/route/family adjudication remains incomplete and no owner-approved exception exists. B2 remains IN_PROGRESS / NOT ACCEPTED; G-02/CF-M5-07 FAIL/OPEN; M5 NOT ACCEPTED. B3 is not ready/not started; M6 closed. Preserve PR #10 as open draft pending owner review.


## B2 submilestone map — 2026-11-28 (Senior Session 52)

| Package | Scope | Dependency / exit evidence | Current status |
|---|---|---|---|
| B2-A | Session49 recovery and complete requirement/evidence inventory | Senior-reviewed provenance, distinct denominators, gap matrix and selective integration | ACCEPTED WITH QUALIFICATIONS |
| B2-B | Identity and family evidence reconciliation | Senior-led evidence dossier: 268/145/62/19 populations; original 13+2 and separate 54 retained; no canonical/family/reader writes | ACCEPTED WITH QUALIFICATIONS (evidence package only) |
| B2-C | Route, pagination and lifecycle reconciliation | A plus B identity anchors; 44-row route dispositions and permitted terminal-pagination evidence | ACCEPTED WITH QUALIFICATIONS — Session 56 evidence deliverable only |
| B2-D | Source-review and evidence-integrity closure | 54-row provenance integrity; recovered historical 214 register; owner-approved bounded 15-case replacement recovery-disposition | COMPLETE_WITH_QUALIFICATIONS — original 13+2 substantive contents remain unknown and R-001/R-002 carry forward |
| B2-E | Security and technical validation closure | A–D outputs, final candidate diff, security and exact-SHA regression evidence | COMPLETE_WITH_QUALIFICATIONS — 291 tests and production dependency audit pass; Wrangler dev-tool findings remain open |
| B2-F | Runtime/deployment acceptance | E plus separately owner-authorised environment, persistence and operational evidence | BLOCKED |
| B2-G | Independent final audit | A–F accepted/frozen; exact final SHA; independent read-only audit and closed findings | BLOCKED |
| B2-H | PR integration and official B2 sealing | G PASS; exact PR #10 head/base/checks/reviews; explicit owner authorisation for consequential merge/seal | BLOCKED |

B2-A acceptance is task-level only. B2 remains IN_PROGRESS / NOT ACCEPTED; M5 remains NOT ACCEPTED. B2-G reviewer must be independent of all B2-A–F authors/material implementers; the senior coordinates but cannot self-certify its own work as the independent audit. The owner remains final authority for M5 acceptance. B2-H final B2 seal is separate from M5 acceptance.



**B2-B disposition (Senior Session 54):** Senior-only B2-B evidence dossier is ACCEPTED WITH QUALIFICATIONS. The junior branch was not used. Structural row coverage is complete (268/145/62/19) and 184 source-manifest references are indexed; current legal identity and all-row fresh-source verification remain qualified. No canonical/family/reader changes. B2 acceptance, B2-G independent audit, B2-H seal and M5 acceptance remain separately gated.


## B2-C kickoff — Senior Session 55 (2026-11-28)

B2-C is IN PROGRESS under owner-directed senior-only execution. The 44-row route/pagination/lifecycle register, method/gap report, offline validator, seven tests and dedicated GitHub Actions workflow are committed to the active senior branch under PR #10. Exact validation run 46148577338 PASS on e2d617829dd41500a99427b6c108deb7db742a8a; existing PR validation 46148581894 PASS on the same SHA. The first B2-C run 46148535946 failed on WBSIDCL terminal-state classification and remains preserved; the corrected classification is covered by the passing run.

The register preserves 44 unique route discrepancies (30 prior-evidence overlays, 14 baseline-only), 28 Session31 capture rows (9 fetched/19 robots-policy skips), and the two later robots-204 skips. Thirteen new robots.txt attempts from the web access tool returned tool-level inaccessible errors without HTTP status/body; no route GET occurred. B2-C remains incomplete: route correctness, permitted current-source recapture, lifecycle, pagination and terminal/archive completeness are open. No canonical/assignment changes. B2-D/E/F/G/H are not started; B2 overall remains NOT ACCEPTED; M5 NOT ACCEPTED; B3 NOT STARTED / NOT READY; M6 CLOSED.


## B2-D kickoff and evidence-integrity checkpoint — Senior Session 57 (2026-11-28)

B2-D is now IN_PROGRESS / BLOCKED under senior-only execution on the existing B2 branch and PR #10. The 54 non-corpus source-review integrity audit reconciles 54/54 canonical rows and 54/54 session rows, 53 exact joins plus one explicit Kalyani mapping, 183 prior evidence URL references across 72 hosts, and 54/54 date/primary-evidence/next-action/confidence/no-change records. Exact-head workflow 46153820568 PASS on 9b0c26bd1c3da0836cdaf93c8bad01b3fcc72c1f; eight focused tests PASS.

The targeted B0 recovery workbook and files establish that the historical 214 parser register is now recovered: JSON/CSV 214/214, exact SHA-256 reproduction, exact current origin=corpus slug/host cohort, and B2-B historical host/name/source-URL comparisons 214/214. Current legal identity remains UNVERIFIED for all 214; parser values are coarse historical labels and do not create a detailed P4/M5 family mapping. Earlier workbook notes that the 214 register itself was missing are superseded only for this source artifact.

Four original dispute/configuration files remain absent: family_reconciliation.json, adjudication_register.json, db_watch_config.json and host_profiles.json. The original 13 family + 2 listing dispute IDs/definitions/compared values/decisions remain unrecovered. The 19 family and 44 route discrepancy populations are separate and are not substitutes. No canonical/assignment changes.

B2-D is not accepted. The 54-row evidence-integrity sub-deliverable is verified with qualifications; final closure is blocked pending owner-supplied original dispute artifacts or explicit owner approval for a bounded replacement adjudication method. R-001/R-002 remain BLOCKED; R-003 NOT_ADJUDICATED; R-005 SOURCE_REVIEW_COMPLETE_WITH_QUALIFICATIONS. B2-E must not begin until B2-D is accepted. B2 overall remains NOT ACCEPTED; G-02 FAIL; CF-M5-07 OPEN; M5 NOT ACCEPTED; B3 NOT READY / NOT STARTED; M6 CLOSED.


## B2-D completion — Senior Session 58 (2026-11-28)

B2-D is COMPLETE_WITH_QUALIFICATIONS as a bounded evidence/recovery-disposition deliverable under owner-approved Option 2. The 15-row register uses new IDs (13 family, 2 listing) and explicitly leaves original IDs, definitions, compared values, source pointers and individual decisions unrecovered/unknown. No substitution from 19 family or 44 route differences. Final exact-head Actions run 46155905479 PASS on 54d9735572aa2c4e696a13e7274f7d1d48888c07: source-review validator and 8 tests PASS; replacement validator 15/15 and 5 tests PASS. Earlier implementation run 46155561898 also PASS. R-001/R-002 remain unresolved historical-source risks; R-003 NOT_ADJUDICATED; R-005 qualified. B2-E is NOT STARTED and is the next separate package; no B2-E work began. B2 overall NOT ACCEPTED; G-02 FAIL; CF-M5-07 OPEN; M5 NOT ACCEPTED; B3 NOT READY / NOT STARTED; M6 CLOSED.


## B2-E security and technical validation — Senior Session 59 (2026-11-28)

B2-E is COMPLETE_WITH_QUALIFICATIONS as a bounded offline M5 reader security/technical deliverable. Exact candidate 9a027855c7c98dc3de0a01ee4f0aef61dbe9e440 passed Actions run 46157736831: security/change-boundary validator, compileall, 291 M5 tests, B2-C validator + 10 tests, B2-D source-review audit + 8 tests, and 15-case replacement validator + 5 tests. Production-only npm audit found zero vulnerabilities at high threshold. Full npm audit reported 8 development-toolchain findings (1 moderate, 7 high) in the Wrangler dependency chain; Wrangler 4 is a major upgrade and was not forced. SEC-B2E-001 remains open for owner/B2-G review. No runtime, persistence, Supabase, deployment or production work; B2-F/G/H remain NOT STARTED. B2 overall remains NOT ACCEPTED; G-02 FAIL; CF-M5-07 OPEN; M5 NOT ACCEPTED; B3 NOT READY / NOT STARTED; M6 CLOSED.
