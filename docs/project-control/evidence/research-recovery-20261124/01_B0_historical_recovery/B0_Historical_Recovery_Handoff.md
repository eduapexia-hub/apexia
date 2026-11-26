# B0 Historical Recovery Handoff — 214-row Parser Register

**Prepared:** 24 November 2026 (Asia/Calcutta)  
**Audience:** Senior reviewer / B0 owner  
**Classification:** Historical evidence recovery and reconciliation only. **Not** an implementation, deployment, database seed, or owner-approved replacement.

## Executive result

**A substantial B0 recovery has now been made.** A preserved historical workspace ZIP contains `apexia_synthesis/data/authorities.json`, a generated **214-row, 214-unique-host** register with a populated `parser` field. It is not merely an inferred list: its archived generator, seed files, source-universe data, name-resolution data, original 20-file corpus, and per-file source manifest were also recovered. Running an isolated copy of that exact generator with redirected output reproduced `authorities.json` **byte-for-byte**.

The recovered historical host set is **exactly equal** to the 214 rows marked `origin=corpus` in the current 268-authority JSON. The current 214-row cohort no longer has the old `parser` field. This provides strong evidence that the recovered JSON is the historical register underlying that cohort and appears to fill the specific gap previously recorded as “historical 214-row authorities JSON not recovered.”

**Senior decision still required:** whether this recovered coarse parser assignment satisfies the precise B0 acceptance requirement called the “parser/family crosswalk.” In the recovered JSON the old labels are only `custom`, `nic`, and `s3waas`. Later P4 and M5 artifacts use more detailed page-family labels and have different provenance. Do not silently equate or merge them. On the evidence here, the historical 214-row register is recovered; detailed modern-family reconciliation is only partially represented by a later 62-row reconstructed set.

## Recovery result and reproducibility proof

| Evidence | Observed |
|---|---|
| Preserved source archive | `/var/tmp/apexia_scratch/drive_dump/workspace-01a20d08-4441-7443-a9de-306e8309c93b.zip`; 443,860,271 bytes; SHA-256 `d48e26bf2a7091a208e1b7cf39fc954f018fc82f267f0171282fa6aeda8fc7a9`; 14,081 entries; `ZipFile.testzip()` returned `None`. |
| Exact recovered output | `recovered_snapshot/apexia_synthesis/data/authorities.json`; 247,614 bytes; SHA-256 `14cafd6566535cfb0bb5aa563c4328b8c502407d9f79ed65ec4a0c7ac8ff3c27`; `generatedBy: gen_authorities.py`; `count: 214`. |
| Generator and inputs | Archived `gen_authorities.py`, four seed modules, `universe.json`, `name_resolutions.json`, and 20 raw corpus documents plus 20 extracted text files. |
| Reproduction | Exit code 0. A copy of the generator was placed under `/tmp` and only its hard-coded input/output roots were redirected. The generated output had the same 247,614 bytes and SHA-256 `14cafd6566535cfb0bb5aa563c4328b8c502407d9f79ed65ec4a0c7ac8ff3c27` as the archived JSON. Byte equality: **True**. No generator was run against an Apexia project path. |
| Current corpus-host cohort | Current `public/data/jobs/authorities.json`: 268 rows total; 214 rows with `origin=corpus`. The historical 214 host set and current `origin=corpus` host set are exactly equal (214/214); the current corpus records have no parser values populated. |
| Original corpus inputs | 20/20 raw source files match their own archived `corpus/manifest.json` SHA-256 values. All 20 historic Drive IDs match the later public Drive listing. `15` of 20 raw file bytes are identical to the later direct downloads. |
| Historical vs later Google Docs | The five non-byte-identical exports are preserved in both versions; their normalized text similarity is at least 0.9999 (four round to 1.000000 at six decimals). Exact byte equality is not claimed. |
| Later extra source document | The later public Drive folder includes an additional “Official West Bengal Government job-recruitment-related websites” Google Doc not listed among the historical 20 inputs. It is not silently folded into the 214 baseline. |

The original source archive has ZIP-level CRC validation. The selected recovered files have their own SHA-256 inventory in `recovery_source_manifest.json`. This old workspace snapshot is **not accompanied by the original Git commit/hash for `apexia_synthesis/data/authorities.json`**. The byte-identical regeneration and shared Drive IDs/corpus hashes establish strong internal provenance, but not an original repository commit or proof of senior approval.

## The recovered 214-row parser register

All 214 rows have unique slugs and unique hosts; all carry `provenance: corpus`. The file contains category, roles, corpus filenames/count, status/public label, confidence, entry URL, watch URL list, cadence, parser, notes, and source-derived URL/path fields. Parser labels are:

| Historical `parser` value | Rows |
|---|---:|
| `custom` | 101 |
| `nic` | 91 |
| `s3waas` | 22 |

Other useful fields from the same exact output:

- **Watch URLs:** 80 rows have a non-empty `watch[]`; 134 have no watch URL in that field.
- **Source confidence labels:** A=62, B=40, C=106, legacy=6. These are the generator’s source-count/confidence metadata, not parser families.
- **Categories:**

| Category | Rows |
|---|---:|
| commissions | 16 |
| departments | 46 |
| districts | 29 |
| education | 27 |
| health | 9 |
| judiciary | 9 |
| master | 5 |
| municipal | 15 |
| other | 15 |
| panchayat | 6 |
| police | 4 |
| power | 6 |
| psu | 20 |
| transport | 7 |

- The generator’s seed-file schema explicitly allows `s3waas | nic | wordpress | custom | none`, but the recovered emitted 214-row JSON actually uses only `custom`, `nic`, and `s3waas` (counts above). The recovered `parser` value is the original coarse seed assignment passed through by `gen_authorities.py`; it is not a runtime test result and must not be read as proof that every host had a finished or verified reader implementation.
- The JSON itself is preserved at `recovered_snapshot/apexia_synthesis/data/authorities.json`; `historical_214_parser_register.csv` is a derived, review-friendly export. Use the JSON for exact source fidelity.

## Do not collapse these three related datasets

### A. Historical 214-row authority/parser register — recovered

`apexia_synthesis/data/authorities.json`, generated by `gen_authorities.py` from the historical 20-file corpus and curated seed/name-resolution inputs. This is the newly recovered artifact most likely to resolve the old B0 provenance gap.

### B. P4 page-readiness and detailed family snapshot — 145 hosts

`apexia_synthesis/data/p4_parse.json` and `P4_PARSE_READINESS.md` are a later page-readiness pass. All 145 P4 hosts are exact members of the historical 214. Snapshot counts:

| P4 state | Hosts |
|---|---:|
| `LIST-NOT-FOUND` | 21 |
| `LIST-PARSEABLE` | 62 |
| `NEEDS-BROWSER` | 16 |
| `NO-ANSWER-HERE` | 46 |

Within the 62 `LIST-PARSEABLE` hosts, the detailed observed page-family counts are:

| Detailed P4 family among `LIST-PARSEABLE` | Hosts |
|---|---:|
| `custom-asp-jsp` | 14 |
| `custom-html` | 14 |
| `nic-portal` | 2 |
| `s3waas` | 25 |
| `wordpress` | 7 |

The other 69 historic hosts are not in this 145-host P4 snapshot. P4 is historical evidence (the recorded run is from 19 November 2026), not a fresh reachability or current-source check.

### C. Later M5 family-assignment reconstruction — 62 rows

The current M5 file `/var/tmp/apexia_scratch/junior-J-SOURCE-003/docs/m5/M5_FAMILY_ASSIGNMENTS.csv` contains 62 exact-host matches within the 214. It is explicitly a **P4-derived reconstruction**, not the original 214-row register. The file labels 58 profiles `RECONSTRUCTED_PROFILE_OPEN`; four have `VERIFIED_HTML_PROFILE`, but their decision status remains `PROFILE_VERIFIED_ASSIGNMENT_RECON_OPEN`. Its later `family` counts are:

| Later M5 `family` | Rows |
|---|---:|
| `custom` | 28 |
| `nic` | 2 |
| `s3waas` | 25 |
| `wordpress-rest` | 7 |

The cross-tab below is a literal host join only. It demonstrates that old parser labels and later M5 families are related but not interchangeable:

| Historical parser | Later `custom` | Later `nic` | Later `s3waas` | Later `wordpress-rest` | Total |
|---|---:|---:|---:|---:|---:|
| `custom` | 27 | 2 | 2 | 6 | 37 |
| `nic` | 1 | 0 | 7 | 1 | 9 |
| `s3waas` | 0 | 0 | 16 | 0 | 16 |

An exact string match between two labels is not a semantic approval. In 19 of these 62 rows, the literal old parser label differs from the M5 family label. The detailed P4 labels are another layer again (`custom-html`, `custom-asp-jsp`, `wordpress`, `nic-portal`, `s3waas`). The workbook preserves the per-host values, evidence paths, and capture hashes without selecting a replacement value.

The historical `source-routing.json` supplies a further 214-host routing/egress snapshot (`generatedBy: reach_lab.py`, 274 URLs probed, one stated egress, 214 hosts, 119 alternate-route ladder records; ladder generation timestamp `2026-11-19T15:29:35Z`). It is useful context, but it is a historical network observation—not a parser-family crosswalk or proof a site is dead/current.

## Project direction reconstructed from adjacent historical handoffs

The archived `APEXIA_JOBS_HANDOVER_FULL.md`, `APEXIA_MASTER_HANDOVER.md`, M0/M1/P4 reports, source code and research corpus show this staged direction:

1. **Blueprint before build:** the archived `wb-govt-jobs-portal/00_MASTER_BLUEPRINT.md` is marked “AWAITING OWNER APPROVAL — NO CODE WRITTEN YET” in its own 6 November 2026 header. It describes the wider exam-preparation platform; it is not the 214 mapping.
2. **M0 walking skeleton:** prove a notice route end-to-end—page → parser → database → public card—before populating the corpus.
3. **M1 data foundation:** read and reconcile the 20-file source corpus into a 214-host universe and source-aware authority rows, then expand counts in later work. The exact current 214 corpus-origin host set matches the recovered register.
4. **Source/watch expansion:** separate authority/site identity, watch URLs, cadence, source roles, parser metadata, and reachability. The historical 214-host `source-routing.json` and P4 145/62 data document this evolution.
5. **Later M5 reader work:** build family-specific reader contracts and detailed per-host assignments from the P4 subset. That work is explicitly a reconstruction, not the original 214-row baseline.

These records document historical project direction and data structure; they do not prove the old service remained deployed, that the exact files were on a particular Git commit, or that a senior approved them as the final B0 deliverable.

## Material not recovered / residual gap

- The newly found JSON recovers the full 214-row host register **and its coarse original `parser` field**.
- We have not established that the senior’s exact B0 acceptance criterion meant only that coarse `parser` field, rather than a separate fully detailed route/family map with per-host listing URL, parser implementation, and approval state.
- 134 historical rows have no `watch[]` URL; the file’s `parser` field alone cannot fill those gaps.
- The P4 snapshot has only 145 of the 214 hosts; 69 are absent from P4. The M5 assignments cover only 62 of the 214 and remain reconstructed/open as stated above.
- The complete archive has no verified original Git commit for the recovered JSON. Archive timestamps are not reliable commit chronology; the separate historical reports and byte reproduction are the provenance evidence retained here.

## Proposed senior decision (approval gate; no action taken)

1. **Confirm scope:** Does the recovered 214-row `authorities.json` plus its `parser` field satisfy the missing B0 artifact definition?
2. If yes, **accept it as the recovered historical baseline**, preserve the exact JSON/hash and source bundle, and separately decide how to migrate/compare its coarse labels to current parser families. Do not overwrite current 268 rows by inference.
3. If no, identify the additional required columns/meaning (e.g. one detailed reader family, listing URL, parser module, verification status, evidence source) and decide whether a replacement is permitted. Keep original parser values as a legacy field and log every adjudication.
4. Treat the M5 62 rows as a later reconstruction; keep exact host matches and evidence, but do not rename them “original B0” or silently propagate the 62 values to the remaining 152 hosts.
5. After acceptance, the senior can update the B0 gate/status. **This report itself does not unblock B0 or authorize code/DB writes, migration, seed, branch, PR, merge or deploy.**

## Deliverables in this folder

- `B0_Historical_Recovery_Handoff.md` — this senior-ready report.
- `B0_214_Parser_Recovery_Evidence.xlsx` — 9 audit sheets, including the recovered 214 rows, exact-host join, P4 145, later M5 62, source hashes, and disposition.
- `historical_214_parser_register.csv` — review-friendly CSV view of the exact 214-row recovered JSON.
- `recovered_snapshot/apexia_synthesis/data/authorities.json` — exact recovered output, original path retained.
- `recovered_snapshot/apexia_kit/tools/` — original generator/seed/parser-related source files used to explain/reproduce the output.
- `recovered_snapshot/apexia_synthesis/corpus/` — exact 20 historical raw input files, extracted text and manifest.
- `comparison/current_M5_reconstruction/M5_FAMILY_ASSIGNMENTS.csv` — separate later 62-row reconstruction.
- `recovery_source_manifest.json` — exact paths, sizes and SHA-256 for selectively recovered archive contents.
- `build_recovery_package.py` — workbook/report builder. It reads only the preserved evidence and current read-only source files.

Sensitive/unrelated files from the large source ZIP were not extracted. The source archive itself is not copied into this package.
