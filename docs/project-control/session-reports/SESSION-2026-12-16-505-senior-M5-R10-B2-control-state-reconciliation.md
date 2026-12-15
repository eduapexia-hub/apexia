# Senior Session 505 — M5 R10 / B2 takeover and control-state reconciliation

**Date:** 16 December 2026 (Asia/Kolkata) · **Role:** Senior developer · **Work ID:** `M5-R10-CONTROL-STATE-RECONCILIATION-505`

Repository: `eduapexia-hub/apexia` · Branch: `senior/m5-r10-current-head-reconciliation-2026-12-15`  
Starting branch / PR #35 HEAD: `f819884941c949441c7916afbfcaea57a5cbfeb8`  
PR #35: OPEN / DRAFT / UNMERGED · base branch is PR #32 head `0dcd939d3db6d1c286cfcd75b111690963c330db`  
PR #32: OPEN / DRAFT / UNMERGED

## 1. Takeover and scope

Continued directly from Session504. Read the canonical repository-root `ApexJobMasterGPT.md` v3.0 and the current project-control records. The Library copy is an older v2 mirror; the repository-root manual remains controlling. No historical source-population audit was restarted.

Session505 was limited to (a) exact live branch/PR reconciliation, (b) current-source corroboration of the bounded M5-FA-023 case, (c) a second raw robots.txt policy-preflight attempt from this runtime, and (d) correction of stale R10/roadmap control summaries. It did not change application code, reader data, canonical assignments, production systems or PR lifecycle.

## 2. Live repository checkpoint

- Fetched PR #35 and PR #32 independently. Both remain OPEN / DRAFT / UNMERGED. PR #35 still targets PR #32's exact head `0dcd939d3db6d1c286cfcd75b111690963c330db`; the stacked relationship is preserved.
- Re-fetched the branch ref and PR metadata. Both identify starting HEAD `f819884941c949441c7916afbfcaea57a5cbfeb8`; no stale PR/ref mismatch remained at takeover.
- Compared tested application/workflow candidate `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7` to the starting head: 37 commits ahead, 0 behind, 25 changed paths, all documentation/project-control files. No application source, tests, workflow, fixture, dependency, schema or runtime input is part of this descendant comparison.
- Reused exact candidate evidence only: integrated Actions [49611328100](https://github.com/eduapexia-hub/apexia/actions/runs/49611328100) SUCCESS, 6/6; standalone row-free probe [49611328116](https://github.com/eduapexia-hub/apexia/actions/runs/49611328116) SUCCESS. These results belong to `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`. No CI was dispatched or rerun in Session505.

## 3. Owner criteria and R10 control-state correction

The owner decision `D-M5-R10-OWNER-CRITERIA-502` confirms O1–O7 exactly as written, without amendments. CF-M5-13 is closed as a criteria-selection / owner-decision dependency only. This does **not** pass any criterion, waive evidence, accept M5 or authorize M6.

The evidence-backed status remains:

- O1 PARTIAL; O2 PARTIAL.
- O3 implementation and automated contract evidence exist; representative adjudicated accuracy, balance and per-class metrics remain OPEN.
- O4 is a bounded source-state meta-check only.
- O5 PARTIAL; real database persistence, schema compatibility and recovery validation remain blocked/open.
- O6 OPEN / NOT IMPLEMENTED.
- O7 has automated exact-candidate evidence at `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7` (6/6 integrated plus standalone PASS); final M5 test inventory, manual/device/deployed/privacy checks and exact final-candidate closeout remain outstanding.

The R10 working matrix, roadmap and execution-plan summaries contained stale pre-Session502 statements that O1–O7 were still proposals awaiting owner confirmation. Those current summaries have been reconciled to the recorded decision. Dated historic Session487/501 snapshots are retained as historical records, not silently rewritten.

The 53/53 R10 joins remain traceability joins only: A–P 16/16; R0–R9 10/10; B0–B8 9/9; B2G-5…9 5/5 parent rows; G-01…G-13 13/13. They do not imply acceptance.

## 4. Current official-source recheck — Conflict001 / M5-FA-023

Current rendered official sources remain consistent with Session504:

- West Bengal Act VI of 2026, published 1 April 2026, renamed Murshidabad University to Murshidabad Maharaja Krishnanath University and came into force at once: [Kolkata Gazette PDF](https://ccmshed.wb.gov.in/act_download_pdf?actName=MURSHIDABAD_UNIVERSITY_AMENDMENT_2026.pdf).
- Department of Higher Education lists Murshidabad Maharaja Krishnanath University at `msduniv.ac.in`: [university campuses](https://banglaruchchashiksha.wb.gov.in/university_campuses).
- WBSCHE still lists “Murshidabad University” at `murshidabaduniversity.ac.in` and separately lists MAKAUT at `makautwb.ac.in`: [universities](https://wbsche.wb.gov.in/universities).
- The exact P4 route `/Results-notice.aspx` currently presents results, review-result and marksheet notices, including 2026 items. It is not the recruitment listing route: [Results Notice](https://msduniv.ac.in/Results-notice.aspx).
- The separate `/General-notice.aspx` is mixed-purpose and currently includes the 15-Dec-2026 Guest Teacher selection list, an 11-Dec interview-schedule corrigendum and a 9-Dec walk-in interview notice: [General Notice](https://msduniv.ac.in/General-notice.aspx). The linked selection item is completed selection content, not proof of an open vacancy.

This strengthens the current institutional/route-scope evidence but does not establish the technical relationship (alias, redirect, transfer or separate control) between the two Murshidabad domains.

## 5. Raw-capture blocker revalidated

A fresh robots.txt-only preflight from this runtime attempted:

- `https://msduniv.ac.in/robots.txt`
- `https://murshidabaduniversity.ac.in/robots.txt`

Both failed before HTTP with curl exit code 6: “Could not resolve host”. The web retrieval service also did not return either robots.txt body. No origin status, response headers, robots policy, redirect chain, route response bytes or SHA-256 hash was obtained. This is an environment/DNS limitation, not proof that either university site is unavailable and not permission to bypass access controls.

**Evidence class remains SOURCE REVIEWED.** It is not raw-byte captured, parser/reader verified, pagination-tested, or DEPLOYED VERIFIED.

## 6. Canonical disposition and non-actions

M5-FA-023 remains exactly as recorded: the MAKAUT-labelled row points to `msduniv.ac.in` and historical P4 `/Results-notice.aspx`; source disposition NOT_ASSESSED; profile UNRESOLVED; decision RECONSTRUCTED_PROFILE_OPEN. No edit was made to `authorities.json`, `M5_FAMILY_ASSIGNMENTS.csv`, family assignments, host profiles, reader code or canonical source data.

Conflict001 / B2 / CF-M5-07 remain OPEN. Keep the historical 214, current 268, P4 145 and assignment 62 populations distinct; within the 62, 50 source dispositions remain NOT_ASSESSED and 58 profile IDs remain UNRESOLVED.

No production database, SQL/DDL, migration, ACL/RPC, API exposure, deployment, credential, provider, paid-service, billing or data mutation occurred. No workflow dispatch, PR merge/close/rebase/retarget/ready-for-review action or history rewrite occurred.

## 7. Current milestone position and next action

M5 remains NOT ACCEPTED. M6 remains CLOSED / NOT ELIGIBLE. F9.3-007 and F9.3-011 remain OPEN; F9.3-010 remains the production DDL/ACL/RPC/migration hard blocker. B2G-8.3 remains OPEN / NOT SEALED; B2-F G-11 remains DEFERRED / OPEN / NOT SEALED.

**Next action:** obtain a policy-compliant raw capture of both exact Murshidabad routes in a network-enabled approved environment, after the site's access policy can actually be checked; preserve retrieval time, robots decision, HTTP status, redirect chain, headers, original bytes and SHA-256. Obtain first-party evidence of the relationship between the two domains. Then prepare a dated reversible M5-FA-023 identity/route adjudication, keeping Results Notice and General Notice separate. Until then, do not edit canonical authority/assignment/profile fields or close B2 / CF-M5-07.
