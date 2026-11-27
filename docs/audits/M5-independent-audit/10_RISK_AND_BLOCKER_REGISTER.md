# 10 — Risk and Blocker Register

Likelihood and impact are qualitative engineering assessments, not measured probabilities. Severity uses CRITICAL, HIGH, MEDIUM and LOW. Evidence states use the dossier vocabulary.

| Risk ID | Risk | Severity | Likelihood | Impact | Evidence state | Affected area | Owner role | Mitigation / closure criteria |
|---|---|---|---|---|---|---|---|---|
| R-001 | Source universe incomplete or populations conflated | CRITICAL | High | Critical | UNVERIFIED | Source registry | Senior + junior | Independently discover and reconcile authority, host and route populations |
| R-002 | Original 214-authority crosswalk missing | CRITICAL | High | Critical | VERIFIED | Family mapping | Senior | Recover provenance or owner-approve replacement row-level adjudication |
| R-003 | 62-row M5 register reconstructed and mostly open | HIGH | High | High | VERIFIED | Assignment register | Senior + junior | Preserve reconstruction labels; reconcile every row |
| R-004 | Historical P4 readiness treated as current source health | HIGH | High | High | VERIFIED | Source freshness | Junior batch / senior review | Dated robots/source capture and freshness policy |
| R-005 | Alipurduar P4 sample count not reproduced | HIGH | Medium | High | VERIFIED | S3WaaS | Junior capture / senior parser | Item-bearing capture or EMPTY-only disposition |
| R-006 | Bankura 42-page declaration conflicts with page-two evidence | HIGH | High | High | VERIFIED | Pagination | Senior | Explain discrepancy or keep completeness unverified |
| R-007 | Four WordPress profiles mistaken for all seven readers | HIGH | Medium | High | PARTIALLY VERIFIED | WordPress | Senior + junior | Keep four profile states and three non-reader states distinct |
| R-008 | Custom-family reader coverage overstated | HIGH | High | High | PARTIALLY VERIFIED | Custom HTML/ASP/JSP | Senior | Disposition remaining 23; prove any parser end-to-end |
| R-009 | WBCSC postback pagination incomplete | HIGH | High | High | VERIFIED | ASP.NET | Senior | Safe deterministic ViewState/event-validation traversal or retain PARTIAL |
| R-010 | NIC assignments uninspected | HIGH | Medium | High | UNVERIFIED | NIC | Junior capture / senior | Inspect both endpoints; reader or explicit disposition |
| R-011 | Classifier real-world false-positive/false-negative rate unknown | HIGH | High | High | VERIFIED | Classification | Senior + junior | Independent labelled sample and per-class metrics |
| R-012 | Stage 1/Stage 2 not persisted | CRITICAL | High | Critical | VERIFIED | Persistence | Senior | Approved contract, schema and integration tests |
| R-013 | Deployed Supabase schema unknown | CRITICAL | Medium | Critical | PARTIALLY VERIFIED | Database | Senior / owner | Read-only catalog and migration inventory |
| R-014 | Legacy feed-fetcher confused with M5 path | HIGH | Medium | High | VERIFIED | Integration | Senior | Explicitly document separation; design adapter only after approval |
| R-015 | Live lifecycle not demonstrated | CRITICAL | High | Critical | VERIFIED | Operations | Senior / owner | Separate approved lifecycle scope after M5 acceptance |
| R-016 | 211-test result attributed to wrong SHA | HIGH | Medium | High | VERIFIED | CI/acceptance | Senior QA | Attribute run to 5a63b1ec; run final commit gate |
| R-017 | Offline tests mistaken for live coverage | HIGH | High | High | VERIFIED | Validation | Senior QA | Separate fixture/capture/live/persisted evidence |
| R-018 | Syllabus and examination mapping incomplete | CRITICAL | High | Critical | PARTIALLY VERIFIED | Learning coverage | Senior + junior | Official examination and syllabus crosswalk |
| R-019 | M5 criteria/owner acceptance unresolved | CRITICAL | Medium | Critical | VERIFIED | Governance | Owner + senior | Confirm criteria and record M5 acceptance |
| R-020 | Historical captures may no longer represent current source | MEDIUM | High | Medium | VERIFIED | Source evidence | Junior / senior | Re-probe under approved freshness schedule |
| R-021 | Local working-tree state not visible remotely | LOW | Unknown | Medium | UNVERIFIED | Audit scope | Local operator | Record local git status before local work |
| R-022 | Capture artifact retention is temporary | MEDIUM | High | Medium | VERIFIED | Evidence retention | Senior QA | Preserve committed raw outputs; record artifact expiry |
| R-023 | All 35 exam records lack record-level official source URLs | HIGH | High | High | VERIFIED | Examination provenance | Senior + junior | Verify each route's official scheme/notification/syllabus URL or retain explicit unresolved state |

## Critical blockers

- R-001 / R-002: source universe and family crosswalk.
- R-012 / R-013: Stage 1/Stage 2 persistence contract and deployed schema.
- R-015: full lifecycle is not demonstrated; keep within later approved scope.
- R-018: examination and syllabus completeness.
- R-019: owner-approved M5 acceptance criteria and acceptance record.

## Risk handling rules

1. Do not downgrade severity because a workaround is inconvenient.
2. Do not turn blocked or inaccessible sources into empty listings.
3. Do not infer source-family mapping from target totals.
4. Do not count a partial reader as a verified reader.
5. Do not use a green offline test suite as evidence of source-universe completeness.
6. Do not begin schema work or live writes without an approved contract.
7. Do not merge or deploy the audit branch.
