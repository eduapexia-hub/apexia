# SESSION-2026-11-25-05 — Senior second review of J-SOURCE-001

- **Date:** 2026-11-25
- **Role:** Senior Project Controller / independent reviewer
- **Task:** J-SOURCE-001 corrected resubmission
- **Repository:** `eduapexia-hub/apexia`
- **Development branch at PR base:** `jobs/m5-primary-recovery@0239c14c597f840345b99c860277a2b4395ecb97`
- **PR:** [#3](https://github.com/eduapexia-hub/apexia/pull/3)
- **Reviewed head:** `8a8e662adbabd3af00218b7019b1ba02c0ee2eb7`
- **Junior branch:** `work/junior-m5-J-SOURCE-001`
- **PR state:** OPEN / UNMERGED; mergeable; 3 changed files
- **Decision:** **REWORK_REQUIRED — NOT ACCEPTED**

## Scope and repository verification

GitHub PR metadata confirms base `jobs/m5-primary-recovery@0239c14c597f840345b99c860277a2b4395ecb97`, head `8a8e662adbabd3af00218b7019b1ba02c0ee2eb7`, OPEN / UNMERGED, mergeable, exactly three changed files. Changed paths are the expected three. No canonical data or application files changed.

## Independent structural checks

Parsed the exact submitted CSV:
- 53 data rows;
- 18 header columns and 18 fields in every row;
- zero duplicate identical rows;
- counts match README:
  - match types: EXACT 34, ALIAS 9, AMBIGUOUS 5, NO_MATCH 5;
  - roles: NO_EVIDENCE_IN_REVIEWED_PATHS 26, ROLE_UNVERIFIED 22, PUBLISHES_RECRUITMENT_NOTICE 3, DIRECT_RECRUITMENT 2;
  - evidence status: PARTIALLY_VERIFIED 30, BLOCKED 17, UNVERIFIED 3, VERIFIED 2, CONTRADICTED 1.
- Every EXACT/ALIAS slug in the CSV exists in the 268-row base corpus.

These are structural and referential checks, not proof that every alias relationship or source claim is correct.

## Corrections that substantially pass

- Chief Electoral Officer now matches the existing `wbceo-in` identity; stale IGOD host is separately recorded.
- MEELS is no longer incorrectly treated as staff recruitment based only on an Advertisements heading.
- Transport, P&RD, Health and UDMA issuer/employer distinctions have been materially improved; I&CA direct recruitment is tied to the notice text.
- Blocked/no-page cases use ROLE_UNVERIFIED rather than treating inaccessible pages as negative evidence.
- Wayback replay URLs have been removed from observed_canonical_url.
- The 17 BLOCKED breakdown now reconciles to the CSV.
- Minorities Affairs wording is correctly time-bounded to a 2024-06-09 archive capture, with live status unverified.
- Self-contained CSV validation is present in the README.

## Remaining material defects

### 1. Food Processing Industries and Horticulture is already in the 268-row corpus

The exact base corpus `public/data/jobs/authorities.json` at `0239c14c597f840345b99c860277a2b4395ecb97` contains:
- slug `wbfpih-gov-in`
- name `Department of Food Processing Industries and Horticulture`
- host `wbfpih.gov.in`

The README repeatedly says this entity is absent from the 268-row corpus (§4.2, §10). It is absent from IGOD but **not** absent from the Apexia authority corpus. Correct every occurrence and do not recommend it as a missing corpus addition.

### 2. A↔B crosswalk is not complete at row level

The arithmetic 49 A → 52 mapped B + 2 B-only = 54 is coherent. Three 1:2 splits, nine aliases, one label/scope difference and two B-only entries are named. However, the 36 exact A↔B pairs are not listed. The README's “row-level crosswalk” currently provides only a count for exact matches.

Add one complete row per A entry, mapping it to the corresponding B entry/entries and relation type. Each B entry must appear exactly once, with the two B-only entries separately identified. Keep three true splits separate from the P&AR label/scope difference.

### 3. Alias identity evidence remains insufficient

All nine slugs exist in the corpus, but existence of a slug does not prove that the IGOD-linked site is an alias of that body. The following relationships need first-party cross-link/redirect evidence or a more cautious match classification:
- Animal Resources Development — linked host returns 403; different corpus host.
- Backward Classes Welfare — IGOD points to a service portal, not demonstrably the canonical department website.
- Disaster Management and Planning — IGOD has no link.
- Housing — archive capture is only a wrapper stub.
- Minorities Affairs — only available capture is compromised historical content.
- P&AR and Technical Education — linked hosts are blocked/unverified.

Provide official identity evidence for each alias, or downgrade unsupported matches to an uncertainty category. Do not infer domain relationships from similar labels alone.

### 4. PR description is stale

PR body still records the first submission SHA `d8d81ca...`, old counts (33 EXACT / 6 NO_MATCH; 6 direct / 1 publish / 45 no-evidence / 1 unverified), six corpus gaps and old current-tense security wording. Update the PR body to head `8a8e662...`, corrected counts and accurate time-bounded security wording. Keep status SUBMITTED and clearly state senior review pending.

## Communication and decision

Posted detailed senior review comment [#7170111227](https://github.com/eduapexia-hub/apexia/pull/3#issuecomment-7170111227).

Decision: **REWORK_REQUIRED — NOT ACCEPTED**. PR #3 must remain open and unmerged. The original three-path allowlist remains unchanged. Updating PR metadata/body is permitted and is not a fourth changed repository file.

## Tests and limitations

- CSV structure and count checks independently run and passed.
- Exact/alias slug existence checked against the base 268-row corpus.
- No full independent re-fetch of all 53 department websites performed in this review.
- No application tests run; no application code changed.
- No canonical data, parser, DB, migration, architecture or deployment work performed.

## Next steps

1. Correct Food Processing corpus statements.
2. Add the complete 49-row A↔B mapping.
3. Evidence or downgrade all nine ALIAS relationships.
4. Update the PR description and resubmit with exact new SHA.
5. Senior repeats review before any acceptance.

M5 remains NOT ACCEPTED. M6 remains CLOSED.
