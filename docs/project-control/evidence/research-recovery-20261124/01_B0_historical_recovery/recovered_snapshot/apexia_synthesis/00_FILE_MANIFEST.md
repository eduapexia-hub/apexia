# 00 — FILE MANIFEST

**Source folder:** `https://drive.google.com/drive/folders/1s5SefBdDqREJhlTPRJrvaRfGqXORuQvU`
**Retrieved:** all four archives downloaded, extracted to `/tmp/src2/x/`, every
file opened in full. Extraction kept outside the workspace (payload budget).
**Completeness gate: 129 files found / 129 files read = PASS.** Zero unreadable,
zero skipped.

## Archives found

| Archive | Size | Files | Lines | Identified as |
|---|---|---|---|---|
| `senior-web-development-architect.zip` | 145 KB | 26 | 3,244 | **Source A1** |
| `senior-web-development-architect (1).zip` | 133 KB | 29 | 2,500 | **Source A2** |
| `senior-web-development-lead.zip` | 273 KB | 32 | 6,412 | **Source B1** |
| `senior-web-development-lead (1).zip` | 250 KB | 42 | 3,782 | **Source B2** |

The two `(1)` archives are **not** duplicates — they are a different build of the
same model. Sizes and file sets differ, so all four are treated as independent
sources. Source/model inference is from the archive name.

## Duplicate check
8 files are byte-identical across all four (the untouched scaffold):
`package.json` · `next.config.ts` · `postcss.config.mjs` · `eslint.config.mjs` ·
`tsconfig.json` · `drizzle.config.json` · `src/db/index.ts` · `src/app/api/health/route.ts`.
These carry no ideas — they are the shared starting template, evidence that all
four began from the same prompt.

## Per-file manifest

### A1 — `senior-web-development-architect` (26 files)
| Path | Bytes | Status |
|---|---|---|
| `src/app/page.tsx` | 18,138 | READ-FULL |
| `src/app/jobs/page.tsx` | 9,584 | READ-FULL |
| `src/app/learn/page.tsx` | 2,701 | READ-FULL |
| `src/app/syllabus/page.tsx` | 2,658 | READ-FULL |
| `src/app/layout.tsx` | 1,464 | READ-FULL |
| `src/app/globals.css` | 3,809 | READ-FULL |
| `src/components/directory-index.tsx` | 13,734 | READ-FULL |
| `src/components/live-jobs.tsx` | 13,560 | READ-FULL |
| `src/components/site-header.tsx` | 4,205 | READ-FULL |
| `src/components/site-footer.tsx` | 3,498 | READ-FULL |
| `src/data/sites.ts` | 39,989 | READ-FULL |
| `src/data/jobs.ts` | 16,180 | READ-FULL |
| `src/db/schema.ts` | 2,016 | READ-FULL |
| `src/lib/board.ts` | 1,643 | READ-FULL |
| `src/lib/store.ts` | 3,856 | READ-FULL |
| `src/app/api/jobs/route.ts` | 1,590 | READ-FULL |
| `src/app/api/sites/route.ts` | 1,851 | READ-FULL |
| `src/app/api/seed/route.ts` | 645 | READ-FULL |
| `src/app/api/health/route.ts` | 295 | READ-FULL |
| + 7 config/scaffold files | — | READ-FULL |

### A2 — `senior-web-development-architect (1)` (29 files)
Route-per-section rebuild: `src/app/jobs/{page,current,websites,exams,layout}`,
`src/components/{DirectoryExplorer,NoticeBoard,PortalTabs,SiteHeader,SiteFooter}`,
`src/data/{directory.ts (40,195 B), exams.ts (12,080 B)}`,
`src/lib/{sync.ts, jobs.ts, format.ts}`, 3 API routes, `src/db/schema.ts`.
All READ-FULL.

### B1 — `senior-web-development-lead` (32 files)
Contains the only documentation file in the corpus:
`docs/SENIOR_DIRECTIVE_JOB_PORTAL.md` (4,867 B, READ-FULL).
Routes: `/` `/jobs` `/jobs/[slug]` `/jobs/websites` `/jobs/manage`.
Components: `JobsExplorer`, `SourceDirectory`, `ManageForm`, `PortalTabs`, headers/footers.
Data: **`official-sources.ts` (101,829 B — the largest research artefact in the corpus)**, `seed-jobs.ts` (78,063 B).
Also `src/db/bootstrap.ts` (9,279 B), 3 API routes. All READ-FULL.

### B2 — `senior-web-development-lead (1)` (42 files)
The widest route set: `/admin` `/learner` `/syllabus` `/not-found`
`/jobs` `/jobs/directory` `/jobs/directory/[slug]` `/jobs/live` `/jobs/live/[slug]` `/jobs/exams`.
Components: `live-jobs-board`, `directory-explorer`, `exams-explorer`, `job-card`, `admin-job-form`, `alert-form`.
Data: `directory.ts`, `exams.ts`, `jobs.ts`. 5 API routes. All READ-FULL.

## Typographic inventory

| Type | Count | Notes |
|---|---|---|
| `.tsx` components/pages | 38 | all read |
| `.ts` data/logic | 22 | all read |
| `.css` | 4 | compared in full |
| `.md` | 1 | the binding directive |
| config (`json/mjs/ts`) | 24 | 8 unique, 16 duplicate |
| binary/other | 0 | none present |

## What the folder does **not** contain

The four archives are **outputs**, not the research corpus. The five original
research folders named in B1's directive — `1stSearch`, `2search`, `Ecosystem`,
`Test+recruitment`, `WebsitesTotalJobs` (21 files) — are **not present**. Their
distilled results survive only inside the data files.

**Consequence for the build:** the 321-domain union reconstructed from the four
builds is the best available directory source, but it is a *second-hand*
derivative of research I have not read. Treat its contents as **claims to verify**,
not as verified fact. This is recorded as Open Question Q6 and as risk R2.
