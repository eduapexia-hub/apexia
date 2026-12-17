# Senior Session 503 — M5 B2 / CF-M5-07 direct route-scope and legal-identity evidence

**Date:** 16 December 2026 (Asia/Kolkata) · **Role:** Senior developer · **Work ID:** `M5-B2-CF-M5-07-MSDUNIV-ROUTE-SCOPE-503`

**Repository:** `eduapexia-hub/apexia` · **Branch:** `senior/m5-r10-current-head-reconciliation-2026-12-15` · **PR #35:** OPEN / DRAFT / UNMERGED, child of PR #32  
**Starting HEAD:** `20827593fc551e651eef58a7c217e89524a35f63` · **PR #32 base/head:** `0dcd939d3db6d1c286cfcd75b111690963c330db`  
**Reused application/workflow candidate:** `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7` · Integrated Actions [49611328100](https://github.com/eduapexia-hub/apexia/actions/runs/49611328100) SUCCESS 6/6 · Standalone row-free probe [49611328116](https://github.com/eduapexia-hub/apexia/actions/runs/49611328116) SUCCESS

## 1. Purpose and frozen scope

Continue the recorded B2 / CF-M5-07 identity-to-family reconciliation, limited to the existing high-priority Conflict001 / M5-FA-023 case. Re-review the exact P4 `Results-notice.aspx` route, separately inspect the candidate `General-notice.aspx` route, and reconcile newly available Government evidence about the institution's legal name and official website.

This session does **not** change the canonical authority identity, assignment register, family labels, source profiles, application, workflow, database, production settings or milestone acceptance. It does not close Conflict001, B2 or CF-M5-07.

## 2. Bootstrap and reused baselines

- Re-fetched PR #35 and PR #32. PR #35 remains OPEN / DRAFT / UNMERGED on the existing R10 branch, based on PR #32's exact head `0dcd939d3db6d1c286cfcd75b111690963c330db`. PR #32 remains OPEN / DRAFT / UNMERGED.
- Repository permissions expose push access. The current branch head was `20827593fc551e651eef58a7c217e89524a35f63`; writes were planned as one fast-forward documentation-only commit with an expected-head lease.
- Reused the current assignment/corpus baseline rather than repeating the authority or host audit. The 62-row assignment register at this checkpoint has blob SHA `2aaeb9702e14429ed59f6ecdbd9350867e99b9f7`; Conflict001 baseline SHA `52b0fec4781f9699a893fe1bc8c625b08210eeae`.
- Preserve distinct populations: 214 historical authorities; 268 current authority records; 145 P4 readiness hosts; 62 parseable assignment rows. Within the 62, 50 source dispositions remain `NOT_ASSESSED`, 58 profile IDs remain `UNRESOLVED`, and four have named/verified profiles while assignment reconciliation remains open. P4-family and M5 implementation-family labels are separate dimensions.
- Reused the prior exact application/workflow validation. The tested candidate `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7` has integrated Actions 49611328100 SUCCESS 6/6 and standalone probe 49611328116 SUCCESS. The compare from that candidate to this session's starting head reported 31 commits ahead, 0 behind and documentation/control paths only. No new CI run was necessary or claimed for this documentation-only session.

## 3. New official legal-identity evidence

1. The West Bengal Gazette published **West Bengal Act VI of 2026**, the Murshidabad University (Amendment) Act, on **1 April 2026**. Its long title and operative amendments substitute **Murshidabad Maharaja Krishnanath University, Berhampore** for “Murshidabad University”; section 1(2) states that the Act comes into force at once. Official Gazette: https://ccmshed.wb.gov.in/act_download_pdf?actName=MURSHIDABAD_UNIVERSITY_AMENDMENT_2026.pdf
2. The Department of Higher Education's current university-campuses directory lists **Murshidabad Maharaja Krishnanath University** and gives `https://msduniv.ac.in/` as its website, with institutional contact details: https://banglaruchchashiksha.wb.gov.in/university_campuses
3. WBSCHE's current state-university directory separately lists MAKAUT with `www.makautwb.ac.in`, and an entry still named Murshidabad University with `www.murshidabaduniversity.ac.in`: https://wbsche.wb.gov.in/universities

**Identity finding:** the legal rename and the Government Department's current listing strengthen the conclusion that `msduniv.ac.in` belongs to the Murshidabad institution, not MAKAUT. MAKAUT remains separately identified by the Government directory at `makautwb.ac.in`.

**Still unresolved:** the precise relationship between `msduniv.ac.in` and WBSCHE's `murshidabaduniversity.ac.in` is not established. The Gazette proves the legal name change; it does not prove a domain transfer, alias, redirect, ownership continuity or migration date. No redirect or formal domain-transition notice was captured in this session.

## 4. Exact source-route review

### 4.1 P4-assigned Results Notice

The exact P4 URL https://msduniv.ac.in/Results-notice.aspx was opened and its rendered page reviewed. It is titled **Results Notice**. Its navigation distinguishes General Notice, Examination Notice, Results Notice, Tender Notice, Government Notice, Office Order, Event and Archive as separate surfaces. The displayed table entries are exam results, review-result distribution and hardcopy marksheet distribution (including current entries from October–November 2026).

**Bounded assessment:** this is a non-recruitment/results surface and is not suitable as the recruitment-listing route implied by the historical P4 assignment. This is direct rendered-page source review, stronger than the previous search-index-only observation.

### 4.2 Separate General Notice

The separate URL https://msduniv.ac.in/General-notice.aspx was opened and its rendered page reviewed. It is titled **General Notice** and is a mixed university notice stream. Current displayed items include Guest Teacher selection lists, a revised Walk-in Interview schedule and a Walk-in Interview for Guest Teacher engagement, alongside class suspension, student and other administrative notices. The rendered page also shows a long notice table extending into older 2024 entries.

**Bounded assessment:** General Notice is a recruitment-bearing mixed-purpose candidate surface that should be assessed separately from the Results Notice route. The page review does not prove a parser, pagination/stop behavior, complete coverage, ITEMS/EMPTY semantics or a verified reader profile.

## 5. Evidence class and limitations

- Classification: **SOURCE REVIEWED** by direct page rendering, not a raw-byte capture, automated reader test, manual reader pass or DEPLOYED VERIFIED result.
- The page retrieval view did not provide response headers/status or the original HTML bytes. A local raw HTTP retrieval attempt failed because the execution environment could not resolve `msduniv.ac.in`. No body checksum/SHA-256, redirect chain, byte-preservation record or pagination interaction test is available.
- Therefore no SHA-256 is invented, and the existing P4 capture/reader fields are not promoted to verified states.
- The Gazette and Government directory pages are official legal/administrative evidence; they strengthen institutional identity but do not establish the two Murshidabad domains' technical relationship.

## 6. Canonical-data and status disposition

The current `M5-FA-023` row remains unchanged: authority slug `msduniv-ac-in`; MAKAUT-named authority; host `msduniv.ac.in`; historical P4 URL `/Results-notice.aspx`; `source_disposition=NOT_ASSESSED`; profile `UNRESOLVED`; decision `RECONSTRUCTED_PROFILE_OPEN`. The canonical `authorities.json` entries remain unchanged.

This is deliberate. The new evidence supports a proposed route-scope rejection and a high-confidence identity correction, but a reversible adjudication still needs a raw/traceable capture and a separately recorded mapping decision. No edits were made to `public/data/jobs/authorities.json`, `docs/m5/M5_FAMILY_ASSIGNMENTS.csv`, source-family assignments, host profiles or application code.

Conflict001 remains OPEN. B2 / CF-M5-07 remains OPEN and in progress; one case does not settle the remaining family conflicts or complete the 62-row crosswalk. O1 remains PARTIAL.

## 7. Changes and validation

Documentation/control-only updates:
- Added this Session503 report.
- Added §6.7 to `CONFLICT-001-MAKAUT-MURSHIDABAD.md`.
- Updated the B2 work-register status and evidence pointer.
- Refreshed CURRENT_STATE, BLOCKERS, EVIDENCE_INDEX, SESSION_LOG, project-control README, session-report index and canonical repository-root `ApexJobMasterGPT.md`.

Validation:
- Source findings cross-checked against the Gazette, Department of Higher Education, WBSCHE, and the two exact official notice routes.
- Git branch update uses a non-force fast-forward with `expected_sha=20827593fc551e651eef58a7c217e89524a35f63`; post-write PR metadata, commit and candidate-to-head diff are fetched back.
- No CI was dispatched or rerun because no application/test/workflow/build input changed. The reused 6/6 result remains bound to `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`, not a new Session503 run.

## 8. Remaining decisions and exact next action

1. Obtain policy-compliant raw captures of both exact routes from a network-enabled approved capture environment, preserving retrieval time, HTTP status, redirect chain, headers and original response-body SHA-256. Respect robots/access policy; do not bypass a denied route.
2. Establish the formal relationship, if any, between `msduniv.ac.in` and `murshidabaduniversity.ac.in` through an official cross-link/order or verifiable redirect/domain-history record.
3. Prepare the reversible M5-FA-023 authority/route mapping decision, keeping the Results Notice route and General Notice candidate distinct. Do not change canonical rows until the decision and reversal path are recorded.
4. Continue the remaining B2 family/identity and alias conflicts with the existing denominators; do not infer B2 completion.

**Stop condition:** until raw route custody and the domain relationship/mapping decision are evidenced, keep the assignment's formal reader/source-disposition states unresolved and make no canonical authority/family/profile change.

## 9. Milestone truth and explicit non-actions

- O1 PARTIAL; O2 PARTIAL; O3 representative classifier accuracy OPEN; O4 bounded source meta-check only; O5 PARTIAL / real DB validation unverified; O6 OPEN / NOT IMPLEMENTED; O7 automated candidate CI evidence only.
- R10's 53 first-pass joins are traceability joins, not criterion passes.
- F9.3-007 and F9.3-011 remain OPEN; F9.3-010 remains OPEN / HARD BLOCKER for production DDL/SQL/migration/ACL/RPC. B2G-8.3 remains OPEN / NOT SEALED; B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.
- **M5 remains NOT ACCEPTED. M6 remains CLOSED / NOT ELIGIBLE.**

No production database/schema/data/privilege/API setting/migration/deployment/provider/secret/billing change; no workflow dispatch; no PR merge/close/retarget/rebase/ready-for-review transition; no branch/history rewrite; no M5 acceptance or M6 kickoff.
