# B2 canonical population reconciliation — 268 records

**Status:** STRUCTURAL POPULATION CROSSWALK COMPLETE; identity/source-route adjudication remains OPEN  
**Date:** 2026-11-27 (Asia/Kolkata)  
**Development branch:** `jobs/m5-primary-recovery` at baseline SHA `271595d05963fc1414fd3edf3afd3d057475b30e`  
**Evidence branch:** `senior/m5-b2-identity-reconciliation-2026-11-27`

## 1. Canonical population and provenance

The current canonical `authorities.json` population is **268 records**. The B2 structural audit accounts for every canonical slug:

| Canonical origin | Rows | Reconciliation |
|---|---:|---|
| `corpus` | 214 | Exact slug/name/host/source URL/status comparison to recovered historic 214-row parser register |
| `named-no-URL` | 40 | Crosswalked to the recovered B0 non-corpus audit |
| `research-added` | 14 | Crosswalked to the recovered B0 non-corpus audit |
| **Total** | **268** | **268 unique canonical slugs; no population row left outside the structural audit** |

### Historic 214 comparison
- 214/214 historic records present.
- 214/214 exact name, host, source URL and status comparisons.
- 207/214 public-label values exact; seven public-label differences are preserved in the discrepancy register and adjudication register.
- All 268 records are explicitly marked **NOT INDEPENDENTLY ADJUDICATED** for legal authority/source identity.

### Non-corpus 54 comparison
- 54/54 canonical non-corpus records link to a B0 audit row by slug.
- 54/54 exact name, origin, host and source URL structural comparisons.
- 40 named-no-URL + 14 research-added.
- 38/54 have candidate URL leads in the B0 audit. These are leads only, not verified official hosts.
- Row-level provenance, evidence assessment, public evidence sources, note gaps and next verification are retained in `B2_NONCORPUS_54_RECONCILIATION.csv`.

## 2. P4 population crosswalk
- 145 P4 readiness hosts, all unique.
- 145/145 exact single matches to one canonical host and one historic host.
- 62 LIST-PARSEABLE rows align to the 62 M5 assignments; `family_p4` matches the readiness family 62/62.
- 83 remaining nonparseable readiness states are still structurally linked: 46 NO-ANSWER-HERE, 21 LIST-NOT-FOUND, 16 NEEDS-BROWSER.
- This proves the host join only; it does not prove legal identity, source route ownership, reader validity or whether an inaccessible page is broken.

## 3. Hostless population crosswalk
The 50 canonical hostless records are partitioned without promotion:
- 28 university identities have host candidates linked from the official WBSCHE directory.
- 20 have B1.3 candidate-name crosswalk links (19 Development Authorities + Chandannagore Municipal Corporation); individual authority hosts are not established by those matches.
- Two have neither host mapping in the above registers: High Court/district judiciary route and WBPHIDCL.
The groups are disjoint and sum to 50.

## 4. Route and discrepancy evidence
- 28 university route records: 13 direct recruitment/career/official-notice routes verified, 1 partial, 13 route-open, 1 separate domain/content integrity concern.
- 22 shared Municipal Service Commission route records: 21 UDMA-listed Development Authorities + Chandannagore Municipal Corporation; 13/21 DAs appear in 2026 Advertisement No. 02, eight do not (six hostless, two host-present).
- 70 discrepancy rows: 19 parser-family literal differences, 44 historical-vs-P4 listing route differences, 7 public-label differences.
- Conflict 001: MAKAUT vs Murshidabad host identity.
- Conflict 002: Municipal Service Commission vs Madrasah Service Commission acronym/domain collision.

## 5. Acceptance boundary
This report closes the **structural population accounting and crosswalk** for the current 268 canonical records and 145 P4 host population. It does **not** close B2 overall. Remaining work includes source-first legal identity/host recapture, direct host validation, recruitment-role/route adjudication, unresolved aliases and family mappings, reader disposition for all 145 states, and owner review of any proposed canonical edits.

No canonical data, application, parser/reader, database/schema/migration, security, Cloudflare or production changes were made. B3 remains unstarted and M6 remains closed.
