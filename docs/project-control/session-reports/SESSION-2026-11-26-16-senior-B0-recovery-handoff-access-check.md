# Senior Session 16 — B0 Recovery Handoff Access Check

**Date:** 2026-11-26 (Asia/Kolkata)  
**Role:** Senior Project Controller / B0 reviewer  
**Repository:** `eduapexia-hub/apexia`  
**Development branch:** `jobs/m5-primary-recovery`  
**Verified development HEAD at start of review:** `ebd789039da8d156bdf23fa5004d9aef6dc35b05`  
**B0 status:** BLOCKED — new owner-reported handoff not yet accessible for inspection  
**M5:** IN PROGRESS / NOT ACCEPTED; M6 remains CLOSED

## 1. Owner instruction

The owner reported that a junior agent had assembled a recovery handoff under:

- Folder: `/var/tmp/apexia_scratch/junior-J-SOURCE-003/docs/project-control/evidence/research-recovery-20261124/`
- ZIP: `/var/tmp/apexia_scratch/junior-J-SOURCE-003/docs/project-control/evidence/research-recovery-20261124.zip`
- Review instructions: `SENIOR_REVIEW_PROMPT.md` in that folder.

The owner described the package as containing:
- the historical 214-row recovery;
- a separate 54-row audit (not 54 verified additions);
- AB0/BB0 review material and original ZIPs;
- 25 separately described verified additions;
- syllabus research files;
- a note that three prior CAG files could not be found.

The owner asked for independent senior review, provenance/identity validation, gap-filling, senior corrections, possible B0 reinstatement and an exhaustive session record. The owner also instructed that the populations and evidence sets remain separate.

## 2. Access check — handoff package not present in this session

The exact folder and ZIP paths were checked in the current execution container. Neither the folder nor the ZIP was present. A bounded search of mounted `/var/tmp` and `/mnt/data` also found no `research-recovery-20261124` file or `SENIOR_REVIEW_PROMPT.md`.

The current conversation's Files surface contains only one Apexia ZIP: the older `APEXIA_M5_RECONCILIATION_PACKAGE.zip` (40,883 bytes, Library creation date 2026-11-24). The connected Library's recursive listing also surfaced that older package, but not the newly reported `research-recovery-20261124.zip`, its folder, or its senior review prompt. GitHub code search and exact repository-path checks likewise did not find the new handoff folder on the current development branch.

**Important:** the path supplied by the owner refers to a different agent/workspace. It is not automatically mounted into this senior session. The handoff has not been inspected merely because its path was provided.

## 3. Distinguish the older Library ZIP from the newly reported handoff

The older `APEXIA_M5_RECONCILIATION_PACKAGE.zip` was materialized and inspected. It contains seven entries:
- `apexia-m5-recovery-1c7276b78b12.bundle` (37,614 bytes);
- its SHA-256 sidecar;
- `APEXIA_M5_WORKSPACE_RECONCILE_REPORT.txt`;
- `README.txt`;
- three checksum sidecars for other large bundle files that did not survive the old workspace save.

The bundle's SHA-256 is `132e29afb83f2397f861c847249b477bc4f89186af8a3e4f8635b7038ecd6fdf`, matching its adjacent sidecar. `git bundle list-heads` identifies one ref: `refs/heads/jobs/m5-readers` at `1c7276b78b12c27570519dab64507440c9820939`. Its bundle header requires base commit `39f0929b5b389dfee6036e9c20e69b67d5449327`.

The same head commit is readable through GitHub. Its commit metadata shows that its three changed paths are only:
- `docs/m5/M5_DECISIONS.md`;
- `docs/m5/M5_PROGRESS.md`;
- `docs/m5/M6_FREE_TIER_FEASIBILITY.md`.

At that commit, GitHub returned NOT_FOUND for:
- `data/authorities.json`;
- `docs/m5/evidence/cf-m5-07/crosswalk_v2.json`;
- `family_reconciliation.json`;
- `adjudication_register.json`;
- `host_profiles.json`;
- `db_watch_config.json`;
- `docs/m5/M5_STATUS_CHECKPOINT.md`;
- `docs/m5/M5_PROGRESS_REPORT.md`.

Therefore this older ZIP is a small five-commit M5 documentation delta bundle, not the newly reported recovery package and not proof of recovery of the original 214-row crosswalk. It must not be substituted for the absent `research-recovery-20261124.zip`.

The old report also refers to a different 159 MB all-history bundle that did not survive the 128 MB workspace cap. Its three sidecar files remain only checksums; they are not bundle contents.

## 4. Current GitHub/project-control truth

The live development branch was verified at `ebd789039da8d156bdf23fa5004d9aef6dc35b05`. The latest project-control state and work register still record:
- B0 — BLOCKED;
- B1 — IN PROGRESS;
- B2 — OPEN;
- B3 — OPEN;
- B4 — PARTIAL;
- B5 — OPEN;
- B6 — PARTIAL;
- B7 — OPEN;
- B8 — BLOCKED;
- B9 — OPEN and gated by B3–B8;
- B10 — NOT_STARTED;
- B11 — DEFERRED.

PR #5 / J-SOURCE-003 has already been accepted with qualifications and merged at `56d85cd127a41dfea307d94be6c065db01cd7056`. It is a separate E051 Statutory / Autonomous Bodies discovery batch and does not contain the reported B0 recovery package. It does not resolve B0.

The existing B0 recovery audit remains at `docs/project-control/evidence/B0-ORIGINAL-CROSSWALK-RECOVERY/RECOVERY_AUDIT.md`. Its 2026-11-26 Session 15 correction says the 62/268 slug matches are syntactic, not proof of real-world identity; M5-FA-023 is a specific MAKAUT/Murshidabad University mismatch. This reinforces the need to treat the 268, 145 and 62 populations separately.

## 5. B0 decision in this session

**B0 is not reinstated as recovered and remains BLOCKED.** This is not a rejection of the junior's reported work. The new handoff has not been delivered into an accessible surface, so the senior cannot verify its bytes, internal structure, checksums, source provenance, 214-row denominator, 54-row audit, AB0/BB0 review, original ZIP lineage, 25 additions or syllabus files.

No B0 artifacts were copied, edited, merged or uploaded. No canonical authority data, P4 assignments, host, family, parser, source URL, alias, role, exam or syllabus record was changed. No replacement crosswalk was created. No claim is made that the new package is invalid; its contents remain unreviewed.

### Evidence populations to preserve separately at the next review

1. **214-row historical recovery:** must be validated for row count, schema, parser/family field coverage, original source provenance, archive/commit lineage, hash and whether it is byte-identical or a defensible faithful copy of the historical source.
2. **54-row audit:** a separate audit population. It must not be described as 54 verified additions; the audit's unit, selection method, overlap and conclusion must be read from its own source files.
3. **AB0/BB0 review:** must be treated as separate named evidence sets until their schemas, lineage and relationship are demonstrated.
4. **Original ZIPs:** list every archive, size, SHA-256, internal file inventory and source location. Verify nested archives and preserve original bytes.
5. **25 additions:** keep separate from the 214 recovered rows and the 54-row audit. Each proposed addition needs a unique identity, first-party official evidence, date, host/URL state, inclusion rationale, duplicate/alias check and status. They are candidates until senior adjudication; do not append to canonical data.
6. **Syllabus research:** separate from authority identity/source reconciliation. Preserve exam, cycle, stage, paper, subject and topic provenance; no syllabus content is promoted merely because it accompanies a recovered source bundle.
7. **Three missing CAG files:** remain explicitly missing. No fabricated substitute or inferred file is permitted. The package's note is preserved; exact filenames/paths or actual files are required before a completeness claim can be made.

## 6. Smallest next action

The owner needs to attach the actual `research-recovery-20261124.zip` to the conversation, or upload its contents to an accessible GitHub branch/Library location and provide the exact link. Include `SENIOR_REVIEW_PROMPT.md` if it is not inside the ZIP. The three missing CAG items can remain listed as unresolved; they do not justify inventing files or silently substituting unrelated records.

Once accessible, the senior will:
- compute and verify the archive SHA-256 before extraction;
- inventory all nested ZIPs and files without overwriting originals;
- compare the 214 rows against the stated historic source and the current 268-row identity corpus;
- re-run the 54-row audit as a separate population;
- validate AB0/BB0 and ZIP relationships, row counts and hash manifests;
- independently assess all 25 candidate additions;
- cross-check source URLs and recruitment evidence where material;
- determine which syllabus outputs are evidence, candidates or actual verified records;
- report the three CAG files as unresolved unless recovered;
- prepare a senior-only B0 reconciliation overlay and explicit acceptance/blocker decision;
- update B0 and dependent B2 only when the acceptance evidence passes.

## 7. Session boundary

This session performed repository/library recovery, checked the provided external path, inspected the older Library reconciliation ZIP and its Git bundle, verified the bundle's sole ref and M5 documentation-only commit, and re-read the current M5 control position. It did not inspect the new recovery package because it is not accessible here.

**Final status:** B0 remains BLOCKED pending delivery and independent inspection of the new recovery handoff. M5 remains NOT ACCEPTED; M6 remains CLOSED.
