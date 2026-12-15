# Senior Session 506 — M5-FA-023 approved five-URL read-only acquisition attempt

**Date:** 16 December 2026  
**Role:** Senior developer / M5 R10 continuation  
**Work ID:** `M5-B2-CF-M5-07-MSDUNIV-BOUNDED-ACQUISITION-506`  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/m5-r10-current-head-reconciliation-2026-12-15`  
**Starting HEAD:** `7829c09021be7bede31ed16a861a6048766ccab5`  
**PR:** #35 OPEN / DRAFT / UNMERGED; stacked on PR #32 at `0dcd939d3db6d1c286cfcd75b111690963c330db`.

## 1. Approval and frozen scope

The project owner explicitly approved one free, read-only acquisition attempt limited to these exact five URLs:

1. https://msduniv.ac.in/robots.txt
2. https://murshidabaduniversity.ac.in/robots.txt
3. https://msduniv.ac.in/Results-notice.aspx
4. https://msduniv.ac.in/General-notice.aspx
5. https://murshidabaduniversity.ac.in/

No other origin or path was requested or attempted. No retries, crawl, proxy, alternate host, login, CAPTCHA/access-control bypass, paid service or data mutation was used.

## 2. Acquisition results

### Direct raw HTTP attempt

A single Python standard-library `urllib.request.urlopen` attempt was made for each of the five exact URLs, with a 15-second timeout and no retry. **All five failed before HTTP** with:

`URLError: <urlopen error [Errno -3] Temporary failure in name resolution>`

Consequently no origin HTTP status, response headers, redirect chain, raw body, body length or SHA-256 could be recorded for any of the five URLs. This is an execution-environment DNS failure, not proof that the origins are down or that access is permitted/denied.

### Rendered retrieval cross-check (same exact URLs only)

- `https://msduniv.ac.in/robots.txt`: retrieval service reported URL not accessible; no robots body.
- `https://murshidabaduniversity.ac.in/robots.txt`: retrieval service reported URL not accessible; no robots body.
- `https://msduniv.ac.in/Results-notice.aspx`: rendered page retrieved. It is titled **Results Notice** and its visible entries are examination results, review results and marksheet distribution. This corroborates route scope only; it is not raw capture or a parser/reader test.
- `https://msduniv.ac.in/General-notice.aspx`: rendered page retrieved. It is titled **General Notice** and contains mixed university notices, including Guest Teacher interview/selection notices. This is a recruitment-bearing mixed-purpose candidate route, not a validated reader or proof of an open vacancy.
- `https://murshidabaduniversity.ac.in/`: retrieval service reported URL not accessible; no rendered page.

## 3. Evidence classification and conclusion

**SOURCE REVIEWED (rendered route content) / RAW CAPTURE BLOCKED.** The exact raw-capture objective was not achieved. No robots/access-policy decision, status/headers, redirect evidence, original bytes or SHA-256 exists. The two domain relationship (alias, redirect, transfer or separate control) remains unproven.

Keep Results Notice and General Notice separate. The current evidence does not support treating Results Notice as a recruitment reader. General Notice is only a candidate mixed-purpose recruitment-bearing surface pending policy-compliant raw capture, pagination/coverage and reader validation.

M5-FA-023 remains `NOT_ASSESSED / UNRESOLVED / RECONSTRUCTED_PROFILE_OPEN`. No canonical authority, family, assignment, host-profile, reader/app or production data changed. Conflict001, B2 and CF-M5-07 remain OPEN. Preserve distinct 214 historical authorities, 268 current authorities, 145 P4 hosts and 62 assignment rows; within the 62, 50 source dispositions remain NOT_ASSESSED and 58 profile IDs remain UNRESOLVED.

## 4. Milestone and validation truth

The exact tested application/workflow candidate remains `ca8ba7ec08af6ef6a0e194a5d00630b71aac08c7`, Actions 49611328100 SUCCESS 6/6 and standalone 49611328116 SUCCESS. This session changed no application/test/workflow inputs and dispatched no CI; those results are inherited candidate evidence only.

M5 remains NOT ACCEPTED; M6 remains CLOSED / NOT ELIGIBLE. O1/O2 PARTIAL; O3 representative accuracy OPEN; O4 bounded source meta-check; O5 PARTIAL / real DB blocked; O6 NOT IMPLEMENTED; O7 automated candidate evidence only. F9.3-007/011 OPEN; F9.3-010 remains hard blocker for production DDL/ACL/RPC/migrations; B2G-8.3 OPEN / NOT SEALED; B2-F G-11 DEFERRED / OPEN / NOT SEALED.

## 5. Next action and stop condition

Do not retry from this runtime and do not bypass DNS/access restrictions. The next action is to obtain these same exact raw captures in a network-enabled approved environment where site policy can be checked, then obtain first-party evidence of the two Murshidabad domains' formal relationship. Only after that should a dated reversible M5-FA-023 identity/route adjudication be prepared. No canonical change before the adjudication and reversal path are recorded.

## 6. Explicit non-actions

No canonical data edits, database/SQL/DDL/migration/ACL/RPC/API-setting changes, deployment, credentials/secrets, provider calls, billing, paid services, workflow dispatch, PR merge/close/rebase/retarget/ready transition or branch rewrite.
