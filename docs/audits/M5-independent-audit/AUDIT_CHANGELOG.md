# Audit Changelog

## 2026-11-25 — Initial independent M5 audit dossier preservation

### Repository snapshot

- Repository: eduapexia-hub/apexia
- Audited branch: jobs/m5-primary-recovery
- Audited HEAD: 362ca5939d7d1e3e086837abc5cf0c3972450c0c
- Main HEAD: 39f0929b5b389dfee6036e9c20e69b67d5449327
- Merge base: 39f0929b5b389dfee6036e9c20e69b67d5449327
- M5 branch comparison: 87 commits ahead, 0 behind
- Latest full M5 test run: 45579528522 on 5a63b1ec60efd0ba5731af57358a314fe0cf5a8

### Existing evidence reviewed

- docs/m5/M5_BASELINE.md
- docs/m5/M5_CARRY_FORWARD.md
- docs/m5/M5_DECISIONS.md
- docs/m5/M5_FAMILY_ASSIGNMENTS.csv
- docs/m5/M5_PROGRESS.md
- docs/m5/M5_STAGE2_SCHEMA_RECONCILIATION.md
- docs/m5/NEXT_RUN.md
- docs/m5/evidence/register_source/
- docs/m5/evidence/wordpress_host_captures/
- docs/m5/evidence/custom_host_captures/
- app/jobs/_watch/
- app/jobs/_tests/m5/
- public/data/jobs/authorities.json
- docs/f1/syllabus_completeness.csv
- supabase SQL inventory and supabase/functions/feed-fetcher/index.ts
- M5 GitHub Actions runs 45568302334, 45570508473, 45578045492, 45579037204 and 45579528522

### Corrections and clarifications preserved

1. The 268-record authority corpus, 145-host P4 readiness snapshot and 62-row M5 assignment register are different populations.
2. The original 214-authority parser crosswalk is absent from the audited branch tree; the 62-row register is reconstructed.
3. Four WordPress HTML profiles are verified; three WordPress assignments are non-reader/open dispositions.
4. Five custom-host assignments have dispositions, but no custom reader is verified end-to-end.
5. WBCSC is a partial first-page parser; it does not traverse ASP.NET DataPager pages 2–4.
6. The 211-test result is on 5a63b1ec, not the exact audited HEAD 362ca593. The intervening commit is documentation-only.
7. The M5 Stage 1/Stage 2 contract is in memory; deployed Supabase schema remains unverified.
8. M4 owner acceptance authorises M5 but is not M5 acceptance.
9. The prior conversational audit's wider examination/syllabus claims are not treated as independently proven unless backed by repository evidence.

### Additional examination/syllabus verification correction

- Inspected docs/f1/F1_VERIFICATION.md, conducts_only.csv, conducts_split.csv, publishes_only.csv and public/data/jobs/exams.json.
- Confirmed F1 split: 28 conducting authorities + 240 publishes-only authorities = 268 records; 37 named-no-URL flags.
- Confirmed public/data/jobs/exams.json has 35 records and all 35 source_url values are null.
- Confirmed F1 verification reports 17 PASS / 18 PARTIAL per-stage subject checks and topics missing for 35/35.
- Added finding F-023 and updated the findings/risk/open-question registers. This corrects and strengthens the earlier conversational observation about missing official exam source URLs.

### New verification performed

- Confirmed repository identity and default branch.
- Confirmed M5 branch ref and exact HEAD.
- Compared M5 branch to main and compared tested SHA to audited HEAD.
- Retrieved recursive tree (3,683 entries, not truncated).
- Counted 268 authority JSON records and confirmed no parser field in the record schema.
- Counted 62 M5 assignment CSV rows and source disposition distribution.
- Verified P4 snapshot totals and family split.
- Retrieved workflow run metadata, job steps, job log and artifact metadata for run 45579528522.
- Inspected core reader modules, fixtures, source disposition ledgers, SQL reconciliation and F1 syllabus completeness CSV.
- Confirmed docs/audits/ and audit/m5-independent-dossier did not exist before dossier creation.

### Known limitations

- GitHub remote API does not expose local working-tree status.
- No deployed Supabase schema/catalog query.
- No live database writes.
- No exhaustive official-source discovery.
- No exhaustive examination or official syllabus verification.
- No end-to-end persisted publication test.
- No M5 owner acceptance.

### Dossier branch and commit

- Dossier branch: audit/m5-independent-dossier
- Base SHA: 362ca5939d7d1e3e086837abc5cf0c3972450c0c
- Initial full-dossier content commit: 5f509a9e00ac4d2d2eb00f87e1fb5281522d7417
- Owner-review pull request: https://github.com/eduapexia-hub/apexia/pull/1
- This follow-up updates the findings-count summary and records the PR. The current branch ref is the authoritative final dossier tip; a commit cannot embed its own SHA.
- Merge status: NOT MERGED
