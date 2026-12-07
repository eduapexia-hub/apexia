\n\n## 6. Superseding runtime validation — Session 169

The owner supplied the completed Cloudflare log for exact branch HEAD `2e694e281915941b1afcb5e1fda5f452c238538c`. Both pre-build and post-build invocations of `check:b2g1-snapshot` passed for all ten artifacts, and both emitted the explicit `NOT_PROVEN_NON_ATOMIC` limitation. The complete Next.js build/export, R18, gallery, editable reasoning 88/88, asset validation and branch deployment also passed. This supersedes the runtime-pending statement in Sections 3–4; implementation details and limitations above remain valid. Full evidence is recorded in Session 169 report.\n# Senior Session 168 — B2G-1 snapshot integrity guard

**Date:** 2026-12-02  
**Role:** Sole Senior Developer  
**Branch:** `senior/b2g-1-data-foundation-2026-12-01`  
**Implementation checkpoint:** `29adb73df30886555cc1fba5c58b7d43612f851f`  
**PR #15:** OPEN / DRAFT / UNMERGED.  
**Scope:** Repository-local integrity guard for the currently committed public Jobs data snapshot. No database or external credentials.

## 1. Why this step

Session 167 established that the committed relations export and NUMBERS file have different historical generation dates and no shared atomic snapshot identifier. The old relations exporter imports an untracked external helper and writes directly; the referenced NUMBERS generator is not tracked. Re-running either against an unknown or live database would be unsafe and would not be reproducible from a clean checkout.

## 2. Implemented

Added `docs/b2g/B2G-1_SNAPSHOT_MANIFEST_2026-12-02.json` with exact Git blob SHA-1 identities for ten committed public data artifacts: authorities JSON/CSV; exams JSON/CSV; posts JSON/CSV; notices JSON; registers JSON; relations JSON; and `docs/NUMBERS.json`.

The manifest explicitly labels consistency `NOT_PROVEN_NON_ATOMIC` and generation `NOT_REPRODUCIBLE_FROM_CLEAN_REPOSITORY`. It records historical exporter limitations and does not claim a shared database snapshot.

Added `scripts/assert-b2g1-snapshot-manifest.mjs`:
- computes Git's canonical blob SHA-1 framing over raw bytes;
- includes a known Git-object self-test;
- requires the exact ten-path inventory (no omissions or duplicates);
- rejects path traversal and malformed hashes;
- fails on missing or byte-different files;
- prints the non-atomic limitation on success.

Added `npm run check:b2g1-snapshot` and integrated it at both the beginning and end of `npm run build`. This checks that the checked-in data bundle is intact before generation/build and was not changed during build. It is not a data generator and does not prove source-database atomicity.

## 3. Validation status

**Implementation committed; runtime validation PENDING.** No local Node runtime was available in this GitHub-only execution context, and no Cloudflare log for the new build checkpoint has yet been supplied. The Cloudflare preview build triggered by these branch commits must prove:
1. the pre-build manifest check passes all ten artifacts;
2. the post-build manifest check also passes;
3. all previously passing build gates remain green;
4. the deployed preview SHA corresponds to the final branch head used for the run.

No runtime PASS is claimed yet.

## 4. Safety and remaining gaps

No database, Supabase, production, secret, external credential, canonical data, or billing access/change occurred. No generation script was executed. No rollback rehearsal was performed. The integrity manifest is an immutable byte baseline, not an atomic export manifest; clean-checkout generation and restore rehearsal remain OPEN.

**Next action:** obtain the exact Cloudflare preview log for the implementation commit. If the manifest checks pass, freeze application changes and proceed to a separately planned isolated-checkout rollback/recovery rehearsal. Do not claim B2G-1 acceptance until remaining data semantics, provenance, consumer, rollback, independent review and owner gates are resolved.


## 5. Repository hygiene note

A first report-file creation request omitted the target branch and briefly placed the same documentation-only report on the repository default branch. This was detected during branch verification and immediately removed using its exact blob SHA. The intended report is present on the B2G-1 working branch. No application, data, deployment, database or production configuration files were changed on the default branch; the add/delete sequence leaves no net file-content change there.
