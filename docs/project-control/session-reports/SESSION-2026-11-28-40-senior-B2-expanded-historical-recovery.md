# Senior Session 40 — expanded historical 13+2 recovery audit

- Date: 2026-11-28 (Asia/Kolkata)
- Repository: eduapexia-hub/apexia
- Branch: senior/m5-b2-identity-reconciliation-2026-11-27
- Starting SHA: 1bb6dcaf6bddfb88952dbe6f2fb66bf2638d7955
- Ending SHA: 5527d2e745251f550003c05e1a49399e94728834
- Existing PR #10 remains open/draft/unmerged.
- Scope: B2 only; read-only archive scan; no original source bytes modified.

## 1. Why Session 40 was opened

A recursive repository tree audit found four ZIP files, whereas the prior Session 31/33 scan inventoried only the three archives under the configured scan base. The fourth was the sibling archive:
docs/project-control/evidence/research-recovery-20261124.zip
- Git blob SHA: ece4e3319d260a6042824e47d23b0df22887d893
- Size: 5,585,596 bytes
- New recursive scan SHA-256: 0dc8db963532c53717b0b115c538870a1b69a2ade8bb3986b24050c7df4598a7
- ZIP entries: 120

A new isolated script and workflow scanned that archive in addition to the three previously scanned archives. The old Session 33 report and script were not overwritten.

## 2. Scan result

GitHub Actions [run 46069703033](https://github.com/eduapexia-hub/apexia/actions/runs/46069703033) succeeded and committed the read-only report:
docs/project-control/evidence/B2-IDENTITY-RECONCILIATION/B2_SESSION40_HISTORICAL_DEEP_SCAN.md

- Recursive archive layers: 7 (outer ZIP, three nested ZIPs and their independently present counterparts).
- Candidate artifact/member paths: 73.
- Matching text/worksheet lines: 800 (scanner cap reached).
- Errors: 0.
- The outer archive contains copies of the same B0 Historical Recovery Package, AB0.zip and BB0.zip already present under the scan base. It is a wrapper/duplicate, not a fourth independent original evidence source.
- The outer archive did not surface original row-level 13+2 records.

## 3. What the archive does and does not establish

The recovered B0 handoff and Recovery Ledger preserve:
- Historical statement: 13 family disputes, comprising 8 AGENT_DECISION and 5 OPEN.
- Historical statement: 2 listing disputes, both AGENT_DECISION.
- References to family_reconciliation*.json and to adjudication_register.json, db_watch_config.json and host_profiles.json.
- The Recovery Ledger explicitly records those original JSON artifacts as NOT FOUND in the selected recovery.

The AB0 handoff refers to wbssc-group-d.revisionNote and wbcs-exe.revisionNote, but those revisionNote files are not present in any of the four repository ZIP files or the checked branch trees.

The scan did find WAVE_STATE aggregate statements and current/reconstructed registers. Those are not row-level originals. The original IDs, old/new compared values, source pointers and decisions are not recoverable from aggregate counts alone.

## 4. Branch and Library search

Checked repository trees for:
- senior/m5-b0-preserve-original-handoff-zip
- senior/m5-b0-recovered-baseline-review
- senior/session-2026-11-27-20-b0-final-handoff
- jobs/m5-primary-recovery
- senior/m5-b1-3-4-verification-2026-11-27

No additional ZIP files or original named dispute artifacts were present. Repository-wide tree audit finds only four ZIP files; the extra wrapper is the one scanned in Session 40.

The ChatGPT Library contains ApexJobMasterGPT.md and B2last.txt only; the original 443 MB workspace archive is not in the Library. Google Drive connector discovery reports the Drive connector is disabled by administrator and unavailable for connection in this environment.

## 5. Material remaining source lead

The manifest at:
docs/project-control/evidence/research-recovery-20261124/01_B0_historical_recovery/recovery_source_manifest.json
records an original source archive:
- path in prior scratch environment: /var/tmp/apexia_scratch/drive_dump/workspace-01a20d08-4441-7443-a9de-306e8309c93b.zip
- size: 443,860,271 bytes
- SHA-256: d48e26bf2a7091a208e1b7cf39fc954f018fc82f267f0171282fa6aeda8fc7a9
- 14,081 ZIP entries; CRC check passed
- only 89 files were selectively extracted into the repository recovery package

This original 443 MB archive is not present in the current repository branch, the other checked branches or the ChatGPT Library. The selective 89-file extraction may have omitted the exact original cf-m5-07 dispute JSON/revisionNote artifacts. This is now the only identified direct recovery path that could plausibly contain unextracted original rows.

## 6. Adjudication boundary and disposition

- Do not mark the original 13+2 as recovered.
- Do not substitute the later 19 family differences or 44 route differences.
- Do not invent historical IDs, compared values, URLs or decisions.
- R-001/R-002 remain BLOCKED; R-003 remains OPEN / NOT ADJUDICATED.
- Owner-approved replacement methodology remains an approval gate, not a unilateral developer action.
- No canonical/assignment/route/reader/database/production changes.
- B2 remains IN_PROGRESS / NOT ACCEPTED; M5 NOT ACCEPTED; B3 NOT READY / NOT STARTED; M6 CLOSED.

## 7. Next action

The original 443,860,271-byte workspace ZIP or the selectively omitted cf-m5-07 source files must be supplied from the prior source location, or the owner must explicitly approve a bounded replacement-scope methodology. Meanwhile, continue independent B2 work that does not depend on the original 13+2.
