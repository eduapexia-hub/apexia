#!/usr/bin/env node
// Verify that the 88 historically preserved reasoning URLs are now generated
// from editable Next.js source. The archive is read-only: compare rendered main
// content, but never copy archived HTML, RSC payloads or hashed assets into out.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createRequire } from "node:module";

const root = process.cwd();
const require = createRequire(import.meta.url);
const ts = require("typescript");
const deepReasoningPath = path.join(root, "lib/deepLessonsReasoning1.ts");
const deepReasoningSource = fs.readFileSync(deepReasoningPath, "utf8");
const deepReasoningModule = { exports: {} };
const deepReasoningCode = ts.transpileModule(deepReasoningSource, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;
vm.runInNewContext(deepReasoningCode, deepReasoningModule, { filename: deepReasoningPath });
const deepReasoningLessons = deepReasoningModule.exports.DEEP_REASONING_LOGIC;
if (!deepReasoningLessons || typeof deepReasoningLessons !== "object") {
  throw new Error("Could not load the editable deep-reasoning source records.");
}
const manifest = JSON.parse(fs.readFileSync(path.join(root, "preserved-production/manifest.json"), "utf8"));
const entries = Object.entries(manifest.files).filter(([url]) => url.endsWith(".html"));
if (manifest.lessonHtmlCount !== 88 || entries.length !== 88) {
  throw new Error(`Expected exactly 88 archived reasoning HTML routes; manifest declares ${manifest.lessonHtmlCount}, found ${entries.length}.`);
}

const oldLayoutAssets = Object.keys(manifest.files).filter((url) =>
  /^\/_next\/static\/chunks\/app\/layout-[^/]+\.js$/.test(url)
);
if (oldLayoutAssets.length !== 1) {
  throw new Error(`Expected one archived root-layout chunk, found ${oldLayoutAssets.length}.`);
}
const oldLayoutAsset = oldLayoutAssets[0];

function mainMarkup(html, label) {
  const mains = [...html.matchAll(/<main\b[\s\S]*?<\/main>/gi)].map((match) => match[0]);
  // app/loading.tsx contributes a transient <main>. Select the stable,
  // source-owned landmark for either archived route type: subject index
  // (max-w-6xl) or individual lesson (max-w-3xl).
  const contentMain = mains.find((main) =>
    main.startsWith('<main class="mx-auto max-w-6xl px-4 pt-6 pb-16">') ||
    main.startsWith('<main class="mx-auto max-w-3xl px-4 pt-6 pb-16">')
  );
  if (!contentMain) {
    throw new Error(`No recognized reasoning content main element found in ${label}; found ${mains.length} main element(s).`);
  }
  return contentMain;
}

function escapeHtmlText(value) {
  return value.replace(/[&<>"\']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "\'": "&#x27;",
  })[character]);
}

function assertDeepLessonMarkup(main, lesson, url) {
  // Assert every field rendered visibly before interaction; hidden answer
  // explanations are intentionally excluded from this static-export check.
  const expectedText = [
    ...lesson.objectives, lesson.whyItMatters, lesson.foundation,
    ...lesson.steps.flatMap((step) => [step.h, step.body]),
    lesson.visual.title, ...lesson.visual.head, ...lesson.visual.rows.flat(), lesson.visual.note,
    ...lesson.examples.flatMap((example) => [example.title, ...example.steps, example.answer]),
    ...lesson.misconceptions, lesson.memory, lesson.examLens, ...lesson.recap,
    ...lesson.checks.flatMap((question) => [question.q, ...question.options]),
  ];
  for (const expected of expectedText) {
    if (typeof expected !== "string" || !expected.length) throw new Error("Deep lesson source contains an empty or invalid rendered field: " + url);
    if (!main.includes(escapeHtmlText(expected))) throw new Error("Generated deep lesson is missing source-owned rendered content on " + url + ": " + JSON.stringify(expected.slice(0, 140)));
  }
}

let deepRouteCount = 0;
let parityRouteCount = 0;

for (const [url] of entries) {
  if (!/^\/learn\/reasoning(?:\/|\.html$)/.test(url) || url.includes("..") || url.includes("\\")) {
    throw new Error(`Unexpected archived lesson route: ${url}`);
  }
  const relative = url.slice(1);
  const archivedPath = path.join(root, "preserved-production/site", relative);
  const generatedPath = path.join(root, "out", relative);
  if (!fs.existsSync(archivedPath)) throw new Error(`Missing archived comparison page: ${url}`);
  if (!fs.existsSync(generatedPath)) throw new Error(`Editable source export did not generate: ${url}`);

  const archived = fs.readFileSync(archivedPath, "utf8");
  const generated = fs.readFileSync(generatedPath, "utf8");
  const archivedMain = mainMarkup(archived, archivedPath);
  const generatedMain = mainMarkup(generated, generatedPath);

  const deepKey = relative.replace(/^learn\//, "").replace(/\.html$/, "");
  const deepLesson = deepReasoningLessons[deepKey];
  if (deepLesson) {
    // Deep lessons intentionally replace legacy tuple/reader markup with
    // editable Master-Lesson-Standard records. Verify every visible source
    // field instead of comparing unlike renderers or waiving the route.
    assertDeepLessonMarkup(generatedMain, deepLesson, url);
    deepRouteCount += 1;
  } else {
    let comparableArchivedMain = archivedMain;
    let comparableGeneratedMain = generatedMain;

    // Exact Number Series copy revisions are documented by source commit
    // cae1afd453d5a6ed827cd063983f9373742ad8a4. Each old string must occur
    // exactly once; the current source remains untouched.
    const documentedNumberSeriesEdits = [
      ["A number series is just a hidden rule. First check differences, then multiplication, then squares/cubes. 90% of exam series use only these three ideas.", "A number series may follow different rules. Try differences, multiplication or squares, then check your candidate against every given term."],
      ["Mixed patterns like ×2+1 are very common: 2, 5, 11, 23 (×2+1) → next 47.", "One possible mixed pattern is ×2+1: 2, 5, 11, 23 (×2+1) → next 47."],
      ["💡 Trick: Growth slow = add. Growth fast = multiply. Numbers exploding = squares/cubes. Decide in 3 seconds!", "💡 Try differences, multiplication or powers as candidates. Growth alone does not prove a rule; check every term and take the time you need."],
    ];
    if (url === "/learn/reasoning/number-series/number-series-basics.html") {
      for (const [oldText, approvedText] of documentedNumberSeriesEdits) {
        const occurrences = comparableArchivedMain.split(oldText).length - 1;
        if (occurrences !== 1) throw new Error("Expected exactly one archived occurrence of a documented Number Series content revision on " + url + "; found " + occurrences + ".");
        comparableArchivedMain = comparableArchivedMain.replace(oldText, approvedText);
      }
    }

    // The shadow/clock/facing legacy lesson received exact, source-backed
    // editorial revisions in a40c442aff80212d8ad201287d76ebd37ac5ca9d.
    // The hook is intentionally rendered twice (inShort + first Hook section).
    // The Idea and Example are rendered once; the Golden Rule is rendered twice
    // (Golden Rule + One-Line Revision). Guard every archived occurrence before
    // normalizing. Strict full-main equality below remains the acceptance test.
    const documentedShadowFacingEdits = [
      {
        oldText: "Morning shadows fall west, evening east — free marks if the compass is already in your head.",
        newText: "If the horizontal light-source direction is stated, the shadow points in the opposite direction under the idealised model.",
        expectedOccurrences: 2,
        label: "hook",
      },
      {
        oldText: "At sunrise, shadows point west; a person&#x27;s shadow falls to their left/right depending on facing. Clock-direction hybrids: at 3 pm the hour hand points east-style mappings as stated. Solve by placing the compass first, then the person.",
        newText: "Use the problem’s stated or idealised source direction. A shadow is horizontally opposite the source; left and right depend on the person’s facing. Clock-direction mappings must also be stated.",
        expectedOccurrences: 1,
        label: "Idea",
      },
      {
        oldText: "Shadow direction is opposite the Sun: morning Sun in east → shadow west.",
        newText: "Under the explicit assumption that the Sun is due east, the horizontal shadow points west.",
        expectedOccurrences: 2,
        label: "Golden Rule / One-Line Revision",
      },
      {
        oldText: "📌 In the morning, Ram&#x27;s shadow falls to his left. Shadow = west, left = west → he faces south? Left of a south-facing person is east; left of north-facing is west ✔ — he faces north.",
        newText: "📌 If the Sun is specified due east and a shadow lies on a person’s left, the shadow points west and the person faces north.",
        expectedOccurrences: 1,
        label: "Solved Example",
      },
    ];
    if (url === "/learn/reasoning/rx-blood-direction/shadow-clock-facing-puzzles-r4.html") {
      for (const edit of documentedShadowFacingEdits) {
        const occurrences = comparableArchivedMain.split(edit.oldText).length - 1;
        if (occurrences !== edit.expectedOccurrences) {
          throw new Error("Expected exactly " + edit.expectedOccurrences + " archived occurrence(s) of the source-backed shadow/facing " + edit.label + " revision on " + url + "; found " + occurrences + ".");
        }
        comparableArchivedMain = comparableArchivedMain.split(edit.oldText).join(edit.newText);
      }
    }

    // The subject index has one known additive lesson absent from the archive.
    // Remove only that exact card from the generated comparison; require one.
    const additiveLessonPattern = /<a class="card-gold flex items-center gap-3 p-4" href="\/learn\/reasoning\/rx-nonverbal-lab\/counting-squares-and-line-segments-r8">[\s\S]*?<\/a>/g;
    if (url === "/learn/reasoning.html") {
      const additiveMatches = [...generatedMain.matchAll(additiveLessonPattern)];
      if (additiveMatches.length !== 1) throw new Error("Expected exactly one documented additive Counting Squares lesson card on " + url + "; found " + additiveMatches.length + ".");
      comparableGeneratedMain = generatedMain.replace(additiveLessonPattern, "");
    }

    if (comparableArchivedMain !== comparableGeneratedMain) {
      let offset = 0;
      while (offset < comparableArchivedMain.length && offset < comparableGeneratedMain.length && comparableArchivedMain[offset] === comparableGeneratedMain[offset]) offset++;
      const context = (value) => value.slice(Math.max(0, offset - 180), Math.min(value.length, offset + 260));
      const generatedMains = [...generated.matchAll(/<main\b[\s\S]*?<\/main>/gi)].map((match) => match[0]);
      const exactArchivePresent = generated.includes(archivedMain);
      throw new Error([
        "Rendered lesson content differs from the preserved production baseline after exact documented content deltas: " + url,
        "First differing character in comparable main: " + offset + "; normalized archived length: " + comparableArchivedMain.length + "; comparable generated length: " + comparableGeneratedMain.length + "; rendered generated length: " + generatedMain.length + ".",
        "Generated document length: " + generated.length + "; main elements found: " + generatedMains.length + "; main lengths: " + generatedMains.map((main) => main.length).join(", ") + ".",
        "Unmodified archived main occurs verbatim in full generated document: " + exactArchivePresent + ".",
        "Generated main opening tags: " + generatedMains.map((main) => main.slice(0, 180)).join(" | ") + ".",
        "NORMALIZED ARCHIVED MAIN: " + JSON.stringify(context(comparableArchivedMain)),
        "COMPARABLE GENERATED MAIN: " + JSON.stringify(context(comparableGeneratedMain)),
      ].join("\n"));
    }
    parityRouteCount += 1;
  }
  if (!generated.includes("apexia-mobile-wrap")) {
    throw new Error(`Reasoning page is missing its source-owned narrow-screen header treatment: ${url}`);
  }
  if (generated.includes(oldLayoutAsset)) {
    throw new Error(`Generated page still references the frozen root-layout bundle: ${url}`);
  }
  const layoutRef = generated.match(/src="([^"]*\/_next\/static\/chunks\/app\/layout-[^"]+\.js)"/);
  if (!layoutRef) throw new Error(`Generated page has no current root-layout bundle reference: ${url}`);
  const assetUrl = new URL(layoutRef[1], "https://apexia.invalid");
  const assetPath = path.join(root, "out", decodeURIComponent(assetUrl.pathname).replace(/^\//, ""));
  if (!fs.existsSync(assetPath)) throw new Error(`Current root-layout bundle is missing for ${url}: ${assetUrl.pathname}`);
}

const cssRoot = path.join(root, "out/_next/static/css");
if (!fs.existsSync(cssRoot)) throw new Error("Next.js exported CSS directory is missing.");
const cssFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (entry.isFile() && entry.name.endsWith(".css")) cssFiles.push(file);
  }
}
walk(cssRoot);
const css = cssFiles.map((file) => fs.readFileSync(file, "utf8")).join("\n");
if (!css.includes("apexia-mobile-wrap") || !css.includes("480px")) {
  throw new Error("The source-owned narrow-screen header CSS was not found in the exported stylesheet.");
}

if (deepRouteCount !== 85 || parityRouteCount !== 3) {
  throw new Error("Expected 85 source-verified deep lessons and 3 baseline-parity routes; found " + deepRouteCount + " deep and " + parityRouteCount + " parity routes.");
}

console.log("Editable reasoning export: PASS — 88/88 URLs generated; 85 deep lessons verified field-by-field against editable source and 3 legacy/baseline routes parity-checked with exact documented deltas; current root-layout assets and source-owned mobile header fix verified.");
