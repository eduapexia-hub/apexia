# Apexia Jobs — Senior Session 17: external B0 recovery link retrieval check

- **Date/timezone:** 2026-11-26, Asia/Kolkata.
- **Agent role:** Senior owner / independent reviewer.
- **Milestone:** M5, B0 historical 214-authority crosswalk recovery intake.
- **Repository / branch:** `eduapexia-hub/apexia`, `jobs/m5-primary-recovery`.
- **Verified starting development HEAD:** `6ee557a563fa951298172a3382d9b7dfa025c724`, read live from `refs/heads/jobs/m5-primary-recovery` before this session's repository updates.
- **Ending SHA:** see final control-record commit after this report and its index/bookkeeping updates.

## 1. Owner request and context

The owner clarified that the junior's claimed recovery package was created locally, not uploaded to GitHub, after the junior reportedly lost GitHub access. The owner supplied:
- ZIP URL: https://8766-ibperpyuasgd8ztf6t0g6.e2b.app/research-recovery-20261124.zip
- Expected SHA-256: `0dc8db963532c53717b0b115c538870a1b69a2ade8bb3986b24050c7df4598a7`
- A `curl -fL` download command followed by `sha256sum -c -` and unzip.
- Description of the claimed contents: historical 214-row corpus, separate 54-row audit, AB0/BB0 review, original ZIPs, 25 candidate additions and syllabus research. Owner estimates that around 40 of the 54 may already have been validated; exact status remains unverified.

Senior scope was to retrieve the exact bytes, verify the supplied checksum, inspect the inventory and prompt, then independently assess source provenance, row populations, crosswalks, audit findings, 25 proposed additions and syllabus files. The 214 corpus, 54-row audit, 25 additions and syllabus research were not to be combined or treated as interchangeable.

## 2. Repository baseline

The Git reference endpoint returned:
- `refs/heads/jobs/m5-primary-recovery`
- Commit `6ee557a563fa951298172a3382d9b7dfa025c724`

This matches the previously recorded Session 16 ending SHA. No new junior recovery branch or package contents were located in GitHub during this intake check.

## 3. Retrieval attempts and exact outcomes

The following retrieval routes were attempted:

1. **Container shell / supplied curl command:** attempted `curl -fL --retry 2 --connect-timeout 20 '<owner URL>' -o research-recovery-20261124.zip`. All retries failed before receiving a response with `curl: (6) Could not resolve host: 8766-ibperpyuasgd8ztf6t0g6.e2b.app`.
2. **Container download route:** attempted a direct download of the same URL to `/mnt/data/apexia_recovery_20261124/research-recovery-20261124.zip`; it returned `download failed`.
3. **Direct web open:** the supplied ZIP URL returned a fetch/cache-miss error; no file content was returned.
4. **Web search for exact host:** no search results were returned. This is not evidence that the file does not exist; it only failed to provide an alternate retrieval route.
5. **Local runtime inventory:** `/mnt/data/apexia_recovery_20261124` remained empty; no matching `research-recovery-20261124.zip`, `SENIOR_REVIEW_PROMPT.md`, 214-row file or 54-row audit was mounted in this session.

The owner supplied the expected SHA-256, but **the checksum was not verified** because no archive bytes were obtained. No unzip, archive integrity test, file inventory or content inspection could be performed.

## 4. Decision

**B0 remains BLOCKED — new package reported, but inaccessible and unreviewed.**

This is an evidence-access blocker, not a negative finding about the junior's recovery and not a rejection of the claimed results. Do not mark the archive as hash-verified, recovered, reviewed or accepted. Do not reinstate B0 as completed or progress into dependent B2 reconciliation on the strength of the description alone.

The reported counts and status claims remain provisional:
- 214 historical records: uninspected.
- 54 audit rows and the owner's estimate of around 40 validated: uninspected; numerator, criteria and evidence not established.
- AB0/BB0 reviews: uninspected.
- 25 candidate additions: uninspected and not added to any canonical population.
- Syllabus research: uninspected and not imported.
- Original ZIPs: uninspected.
- Three previously reported missing CAG files remain unresolved unless present in the still-unseen archive; no substitute is permitted.

Preserve the distinct populations already recorded in project control: 268 current authority identities, 145 historical P4 hosts, 62 reconstructed P4-derived assignments, and the claimed 214/54/25 package populations. No equivalence or overlap is assumed.

## 5. Changes and non-changes

- Added this Session 17 report and updated project-control continuity records to record the external-link retrieval attempt.
- No canonical authority data, host, source_url, identity, family, role, aliases, exams, syllabus content, reader/parser, application, database, migration or deployment was changed.
- No junior task was issued and no junior rework requested.
- No application tests were run; this was an intake/access and documentation-only session.
- No Cloudflare or production status is asserted.

## 6. Owner's smallest required next action

Please attach the exact `research-recovery-20261124.zip` directly as a file in this chat. A URL alone is currently not retrievable from the senior review environment. Include `SENIOR_REVIEW_PROMPT.md` separately only if it is not inside the ZIP.

On receipt, senior review starts with archive SHA-256 verification against `0dc8db963532c53717b0b115c538870a1b69a2ade8bb3986b24050c7df4598a7`, ZIP integrity and full manifest inventory. Only then proceed to row-level provenance, the 54-row audit denominator and validation evidence, AB0/BB0, additions, syllabus research and the three missing CAG files.
