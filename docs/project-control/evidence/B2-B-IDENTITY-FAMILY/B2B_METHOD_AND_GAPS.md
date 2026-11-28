# B2-B — Method and gaps (senior-led)

Date: 2026-11-28 (Asia/Kolkata)  
Branch: `senior/m5-b2-identity-reconciliation-2026-11-27`  
Frozen source SHA: `c21e887cfc31bc76e21f95f0a236a2b4610c255b`  
Execution: owner-authorised senior-only; no junior dependency.

## Population reconciliation

| Population | Required | Produced | Status |
|---|---:|---:|---|
| Canonical authorities | 268 | 268 | Structural coverage complete; identity adjudication qualified |
| P4 readiness hosts | 145 | 145 | Complete; states preserved |
| P4 assignments | 62 | 62 | Complete |
| Literal parser/M5 family differences | 19 | 19 | Individually represented |
| Original family + listing disputes | 13 + 2 | 13 + 2 | Unrecovered; separate |
| Non-corpus source reviews | 54 | 54 | Separate prior-evidence population |

P4 states remain 62 LIST-PARSEABLE, 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND, 16 NEEDS-BROWSER. The 83 non-parseable states do not mean the websites are absent.

## Method

Joined the canonical authority CSV to the B2 268-row structural audit and B1 candidate crosswalk by slug; joined P4 hosts by exact host; joined assignments by assignment ID; joined the 19 family discrepancies by record ID. Reused Session 30 row-level family adjudications and Session 41's M5-FA-055 recheck. Reused the 54-row Session 31–37 source-review coverage as prior evidence, not fresh capture. Original wording, normalized family dimensions, source paths, qualifications and next actions are retained separately.

## Evidence states

- VERIFIED: direct current first-party source capture supports the specific claim.
- PARTIALLY_VERIFIED: some source/identity facts exist but material qualifications remain.
- UNVERIFIED: only structural or historic continuity evidence supports the claim.
- BLOCKED: access restrictions prevent checking; no negative inference.
- CONTRADICTED: credible first-party sources conflict.
- NOT_APPLICABLE: field does not apply.

The 214 historic corpus rows are UNVERIFIED for current legal identity even when historical fields match. The 54 non-corpus rows are PARTIALLY_VERIFIED with their row-specific qualifications.

## Family taxonomy

Historical parser, P4 platform/readiness family and current M5 reader family remain distinct. Literal differences are review triggers, not automatic defects. No bulk mapping, reader dispatch or assignment change is approved. The 19 differences preserve row-level dispositions, confidence and next actions.

## Known conflict

M5-FA-023 / MAKAUT–Murshidabad remains high priority. Existing evidence supports an identity/host/route mismatch; canonical and assignment correction remain unapplied and require separate senior/owner approval.

## Original 13+2 disputes

Original dispute IDs, definitions and source values remain unrecovered in inspected text artefacts. The 19 family differences and 44 route deltas are not substitutes. This remains an open limitation.

## 54 non-corpus reviews

The 54-row population remains distinct from 268. Session 31–37 evidence and Session 48 coverage are reused with provenance and qualifications. Stale checks and unresolved current routes remain open.

## Manifest and capture limitations

The manifest indexes repository evidence artefacts inspected at the frozen SHA. GitHub contents responses exposed text but not independently hashable raw bytes, so new SHA-256 values were not fabricated. Existing source-capture hashes are carried only where a prior row supplied them. No new official-site fetch was made for all 268 authorities or 145 hosts in this B2-B pass. Unknown source dates remain unknown; repository inspection date is not presented as source publication date. No robots/authentication/rate-limit bypass occurred.

## Validation

Parsed source row counts: authorities 268; structural audit 268; P4 hosts 145; assignments 62; discrepancy register 70; family differences 19; non-corpus 54; historical validation 214. Output counts: identity 268; hosts 145; assignments 62; family differences 19; manifest 13. Joins use exact slug, host, assignment ID and discrepancy ID. Optional absent values remain blank. CSV output is UTF-8 with consistent RFC-4180 quoting and CRLF. No repository runtime, full test suite, application build, parser/reader runtime, pagination, security, deployment, persistence or production validation is claimed.

## Senior adjudication queue

1. M5-FA-023 / MAKAUT–Murshidabad identity/host/route conflict.
2. All 19 family differences, row by row; distinguish HTML profile from REST reader and hosting attribution.
3. 214 historical corpus identities: current first-party legal identity and host-link proof.
4. 54 non-corpus rows: refresh stale source evidence and unresolved host/routes.
5. 145 P4 hosts: route/pagination evidence in B2-C/D; preserve readiness states.
6. Original 13+2 disputes: recover original IDs/definitions or obtain owner disposition of irrecoverability.

## Boundary

No canonical identity, alias, host promotion, recruitment role, family label, reader dispatch, assignment, parser, application, DB, security, deployment or production change is made. B2 remains IN_PROGRESS / NOT ACCEPTED; B2-G/H and M5 acceptance remain separate.


## Validation addendum — post-generation checks

The final committed registers were re-fetched and checked: 268/268 unique canonical slugs (214 corpus + 54 non-corpus); 145/145 unique P4 hosts; readiness counts 62 LIST-PARSEABLE, 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND and 16 NEEDS-BROWSER; 62/62 unique assignment IDs; 19/19 literal family differences; 184 unique manifest capture IDs; zero CSV row-width defects; zero invalid evidence/readiness statuses; zero missing family keys; zero malformed nonblank URL values in URL-typed columns. Six synthetic negative fixtures were rejected: missing ID, invalid status, malformed URL, unlinked evidence, hash mismatch and cross-population mismatch. These are in-memory structural probes, not a repository test-suite run.

The identity, host and family registers now carry row-level evidence URLs and/or capture paths where those were present in the source registers. The 184-row manifest expands the core repository evidence index with 54-row source-review references, assignment-level source references and 19 family-difference evidence references. Reused evidence is explicitly labelled as prior evidence, not a fresh capture. New SHA-256 values remain unclaimed where raw bytes were unavailable.
