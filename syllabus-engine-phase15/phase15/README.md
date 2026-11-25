# Phase 1.5 owner-directed editorial build

This directory provides a reproducible, hash-pinned editorial bundle build. Run from this package root:

```
node scripts/build-full-blueprint.mjs
node scripts/build-full-blueprint.mjs --apply
```

The first command is a dry run. The second writes the canonical blueprint and export only if existing files are absent or have known baseline/approved hashes. Both commands retain the build directory and any prior files; they do not publish or upload. The baseline, source proposals and 16 additional bilingual concepts are explicit inputs. The owner has certified all seven topics, the 41 initial concepts, 16 supplemental concepts, bilingual translations and cumulative level slices. This is owner certification, not independent subject or translation review, and it does not establish official syllabus coverage. Wave 2 mapping expansions remain editorial.

The strict verifier's complete 12-gate mode additionally requires retained source-evidence artifacts and a matching web build proof. A reproducible editorial export or a passing local build is not a production release, evidence certification, or evidence of current official coverage. The owner has unconditionally authorized Phase 2; release safety and honest content status still apply. Use reviewed source records and retain historical evidence separately. Legacy fixed-count population scripts are not this build path.
