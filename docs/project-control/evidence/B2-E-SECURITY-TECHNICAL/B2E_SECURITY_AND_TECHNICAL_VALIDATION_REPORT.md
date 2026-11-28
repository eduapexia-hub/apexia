# Senior Session 59 — B2-E security and technical validation closure

Date: 2026-11-28 (Asia/Kolkata)  
Repository: eduapexia-hub/apexia  
Active branch: senior/m5-b2-identity-reconciliation-2026-11-27  
PR #10: OPEN / DRAFT / UNMERGED; base jobs/m5-primary-recovery  
Implementation candidate SHA: 9a027855c7c98dc3de0a01ee4f0aef61dbe9e440  
Exact-SHA validation: GitHub Actions run 46157736831 — SUCCESS  
B2-E disposition: COMPLETE_WITH_QUALIFICATIONS — bounded offline security and technical validation only

## 1. Authority, prerequisites and scope

B2-E began only after B2-D was accepted as a bounded recovery/disposition deliverable with qualifications under the owner's Option 2 approval (Session 58). B2-A and B2-B remain accepted with qualifications; B2-C and B2-D remain accepted with qualifications as evidence-only packages.

This session covers B2-E only:
- Review and harden the M5 reader security boundary.
- Run the complete offline M5 regression suite on one exact candidate SHA.
- Revalidate B2-C and B2-D evidence validators and focused tests.
- Audit the locked npm dependency graph and distinguish production dependencies from development tooling.
- Preserve exact-run evidence, findings and qualifications for the next senior.

No B2-F, B2-G or B2-H work was started. No canonical identity, alias, host, route, assignment, source-family, database, Supabase, authentication, RLS, secret, Cloudflare configuration, deployment or production change was made.

## 2. Security review and implementation

The review identified and corrected these reader-boundary weaknesses:

1. Credential-bearing and malformed URLs. The shared family-reader publication gate and WordPress dispatcher now reject embedded URL usernames/passwords and malformed ports before a fetcher receives the URL.
2. Origin comparison. WordPress HTML origin checks now use normalized HTTP origin keys, including effective ports, and reject credential-bearing origins. Invalid credential-bearing start URLs fail closed without a fetch.
3. Intermediate redirects. WordPress HTML and REST readers now reject any cross-origin redirect hop, even if the reported final URL returns to the original host. The response body is not parsed after such a redirect.
4. REST endpoint construction. WordPress API roots with embedded credentials are rejected. REST base paths are limited to safe path segments; traversal, query and fragment injection are rejected. Collection pagination is capped at 200 pages.
5. Exception disclosure. Fetch exception output now records the exception type rather than echoing arbitrary exception text that could contain credentials or tokens.

The new focused regression module is app/jobs/_tests/m5/test_b2e_security_technical.py (11 tests). Changes are limited to:
- app/jobs/_watch/family_reader.py
- app/jobs/_watch/wp_dispatch.py
- app/jobs/_watch/wp_html.py
- app/jobs/_watch/wp_rest.py

The B2-E validator checked the implementation diff boundary and 11 pure M5 reader modules. It confirmed no prohibited direct network/process imports, dynamic execution, disabled TLS verification or unsafe pickle loading in those modules. The B2-E workflow requests contents: read only and does not use pull_request_target.

## 3. Exact-SHA technical validation

Run 46157736831 checked out candidate SHA 9a027855c7c98dc3de0a01ee4f0aef61dbe9e440. All gating steps passed:

| Check | Result |
|---|---|
| B2-E security and change-boundary validator | PASS — 7 changed paths; 11 reader modules checked |
| Python compileall for M5 readers and tests | PASS |
| Complete offline M5 unittest discovery | PASS — 291 tests |
| B2-C route/lifecycle validator | PASS |
| B2-C focused tests | PASS — 10 tests |
| B2-D 54-row source-review integrity validator | PASS — 54/54 rows; 183 recorded URLs; historical 214/214; 4 workbooks / 110 candidate rows |
| B2-D source-review focused tests | PASS — 8 tests |
| B2-D replacement disposition validator | PASS — 15/15 cases (13 family + 2 listing) |
| B2-D replacement disposition focused tests | PASS — 5 tests |
| Production dependency audit (npm audit --omit=dev --audit-level=high) | PASS — 0 vulnerabilities at the requested severity threshold |

The full M5 suite includes the 11 new B2-E security tests. B2-C and B2-D populations retain their existing denominators and qualifications; these validations do not convert unresolved routes, identities or historical disputes into accepted decisions.

## 4. Dependency security finding — remains open

The full locked dependency audit reported 8 vulnerabilities: 1 moderate and 7 high. The audit trace places the findings in the existing Wrangler development-tool dependency chain, including Wrangler / Miniflare / Undici and transitive packages @fastify/busboy, sharp, ws, zod and esbuild.

Advisory references reported by npm include:
- GHSA-x8mw-p69m-v3mx and GHSA-gxm5-99cw-xjw9 — @fastify/busboy
- GHSA-67mh-4wv8-2f99 — esbuild
- GHSA-f88m-g3jw-g9cj, GHSA-rgj7-g3m4-5g8c and GHSA-wq5f-xc86-pv6w — sharp
- GHSA-58qx-3vcg-4xpx and GHSA-96hv-2xvq-fx4p — ws
- GHSA-mrhx-c7xc-m3w5 — zod

The current direct development dependency is Wrangler ^3.114.17. npm indicates remediation through Wrangler 4.169.0, which is a major, potentially breaking toolchain upgrade. No npm audit fix --force, package upgrade or lockfile rewrite was performed. The production-only audit passed with zero findings at the high-severity threshold; this is not a claim that the complete development dependency graph is clean.

Finding SEC-B2E-001 remains OPEN / HIGH for owner and B2-G review. A Wrangler 3-to-4 compatibility plan and validation are required before upgrading. Do not silently waive this finding or treat the production-only audit as a full dependency clearance.

The exact npm output is retained in the GitHub Actions artifact for run 46157736831. The B2-E workflow also preserves the full JSON audit report as an artifact.

## 5. Failed-run chronology preserved

The following failed attempts were not deleted or overwritten:
- Run 46157209115: full test discovery initially could not import the historical PDF extraction test because pypdf was not installed.
- Run 46157327076: the B2-E validator workflow-SHA assertion did not match the corrected PR-head checkout expression.
- Run 46157492746 (and the corresponding PR run): the full npm audit surfaced the 8 development-toolchain vulnerabilities. The workflow was changed to retain the full audit as an informational finding while gating the production dependency audit separately.
- Run 46157631964: two historical PDF/OCR tests lacked pdftoppm. The workflow was corrected to install the already-pinned pypdf==5.3.0 test dependency plus Poppler and Tesseract tooling.

The final run 46157736831 passed all gating checks on the exact implementation candidate SHA.

## 6. Qualifications and exclusions

- This is a bounded review of the M5 reader code and locked dependency audit, not a complete application or infrastructure security certification.
- No full Next.js production build, browser/runtime test, live source fetch, Supabase schema/policy inspection, RLS/authentication test, secret rotation, Cloudflare deployment or production write was performed.
- Owner-reserved authentication, RLS, permissions and secrets decisions remain untouched.
- Existing GitHub Actions are referenced by major-version tags rather than immutable commit SHAs; action pinning remains a supply-chain hardening opportunity.
- The original 13 family and 2 listing dispute contents remain unknown under the B2-D replacement disposition. R-001/R-002 remain open; R-003 remains not adjudicated; R-010/R-011 and R-022 remain open/partial as previously recorded.
- The 19 family differences, 44 route differences, 54 source reviews, 214 historical parser rows and 268 canonical identities remain distinct populations.

## 7. B2-E decision and milestone boundary

B2-E is COMPLETE_WITH_QUALIFICATIONS as an offline security and technical validation deliverable. The reader-boundary corrections and exact-SHA regression checks passed. The unresolved Wrangler development dependency findings are explicitly carried forward for owner review and B2-G.

This does not accept B2 overall or M5, close G-02 or CF-M5-07, authorize runtime/deployment work, or establish production readiness. B2-F, B2-G and B2-H remain NOT STARTED. B3 remains NOT READY / NOT STARTED; M6 remains CLOSED.

## 8. Relay handover

- Continue to use only senior/m5-b2-identity-reconciliation-2026-11-27 and existing PR #10.
- The implementation candidate tested by run 46157736831 is 9a027855c7c98dc3de0a01ee4f0aef61dbe9e440. This Session59 report/control synchronization is documentation-only; no M5 source or test code changed after that run.
- Re-fetch PR #10's live head, base and status before any later action. At the start of this report sync it was OPEN / DRAFT / UNMERGED, head 9a027855c7c98dc3de0a01ee4f0aef61dbe9e440, base 271595d05963fc1414fd3edf3afd3d057475b30e.
- Do not begin B2-F, B2-G or B2-H in this session. Await the owner's next explicit instruction. B2-F also requires separate authorization for any staging/runtime, Supabase, permissions or deployment action.
