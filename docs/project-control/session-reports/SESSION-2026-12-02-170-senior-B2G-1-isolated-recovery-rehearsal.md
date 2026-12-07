# Senior Session 170 — B2G-1 isolated snapshot-manifest recovery rehearsal

**Date:** 2026-12-02  
**Repository:** `eduapexia-hub/apexia`  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Tested implementation SHA:** `2e694e281915941b1afcb5e1fda5f452c238538c`  
**Disposition:** Isolated manifest integrity/restoration rehearsal PASS; B2G-1 remains NOT ACCEPTED / NOT SEALED.

## 1. Scope and safety

Owner supplied the complete Termux output from a disposable clone created with `gh repo clone`, detached at the exact SHA above. The command used a temporary directory under the Termux home directory and an EXIT trap to remove it. No package installation, production access, database/Supabase access, canonical data write, secret handling, commit, push, or branch-ref update occurred.

The pasted terminal input contains some visible line-wrap/paste corruption around the `cp` and restore commands, but the actual output confirms the intended sequence completed: clean check, tamper rejection, restoration, second clean check, clean status and final PASS. Do not represent the malformed echo as an ideal command transcript; rely on the successful observed outcomes.

## 2. Exact observed results

1. Clone completed and detached checkout reported:
   `HEAD is now at 2e694e28 docs(b2g): record Session 168 branch hygiene correction`.
2. **TEST 1 — clean checkout:** PASS; all 10 committed artifacts matched the exact Git blob hashes in the snapshot manifest.
3. **TEST 2 — deliberate disposable corruption:** PASS; the manifest validator rejected the altered `public/data/jobs/authorities.json`.
   - Expected Git blob SHA-1: `49b08381ec2af26409c3714860d9a094c4295b2d`
   - Actual altered-file Git blob SHA-1: `150dbce5b5959b384b5d632b62a5bfd2695c18d0`
4. **TEST 3 — restoration:** PASS; restoring the tracked file returned the 10-artifact manifest check to PASS.
5. **TEST 4 — repository cleanliness:** PASS; `git status --porcelain` was empty. Output explicitly confirms no commit or remote branch change.
6. Final result: `B2G-1 RECOVERY REHEARSAL: PASS`.

## 3. Gate disposition

- Isolated manifest integrity/tamper detection: **PASS / CLOSED**.
- Tracked-file restoration in a disposable clean clone: **PASS / CLOSED**.
- Atomic source-data snapshot: **OPEN / NOT PROVEN**.
- Clean-checkout data-generation reproducibility: **OPEN / NOT REPRODUCIBLE**.
- Historical database restore / disaster recovery: **NOT TESTED**.
- Provenance, remaining F03/F07 and data-contract gates, external consumer inventory, independent review and owner acceptance: **OPEN**.
- B2G-1: **IN PROGRESS / NOT ACCEPTED / NOT SEALED**.
- B2G-2: **BLOCKED**.
- B2F G-11: **DEFERRED / OPEN / NOT SEALED**.
- M5: **NOT ACCEPTED**.

The test establishes that the committed manifest detects a changed artifact and that a tracked artifact can be restored in an isolated disposable clone. It does not establish that all public data was generated from one atomic database snapshot, that the exporters can be rebuilt from a clean repository, or that a historical production database can be restored.

## 4. Next bounded work

Do not repeat the completed manifest rehearsal. Preserve the successful Session 169 Cloudflare exact-head evidence and this Session 170 owner-run rehearsal. Next work should address the still-open reproducibility/source-snapshot design and the remaining B2G-1 acceptance gates using bounded evidence; do not invent evidence, alter canonical data merely to silence warnings, or reopen already completed broad reviews without new evidence.

## 5. Change-control boundary

This report and project-control updates are documentation-only. No app code, canonical data, schema, database, production, deployment configuration, billing, secrets, paid service, GitHub Actions run, merge or PR closure was changed.
