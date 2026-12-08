import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const editors = readFileSync("components/AdminEditors.tsx", "utf8");
const bridge = readFileSync("lib/bridge.ts", "utf8");

test("editor action lock sets its synchronous ref before awaiting the operation", () => {
  const start = editors.indexOf("function useActionLock()");
  const end = editors.indexOf("\nfunction RowItem", start);
  assert.notEqual(start, -1);
  const hook = editors.slice(start, end);
  assert.match(hook, /if \(lock\.current\) return/);
  assert.match(hook, /lock\.current = true;[\s\S]*?await action\(\)/);
  assert.match(hook, /finally \{ lock\.current = false; setBusy\(false\); \}/);
});

test("all seven editor save operations are wired through guarded actions", () => {
  assert.equal((editors.match(/const saveAction = useActionLock\(\);/g) ?? []).length, 7);
  assert.equal((editors.match(/onClick=\{\(\) => void saveAction\.run\(save\)\}/g) ?? []).length, 7);
});

test("row deletion is guarded and disabled while pending", () => {
  assert.match(editors, /const deleteAction = useActionLock\(\);/);
  assert.match(editors, /deleteAction\.run\(onDel\)/);
  assert.match(editors, /onClick=\{handleDelete\} disabled=\{deleteAction\.busy\}/);
});

test("nested subject and chapter creation have independent guards", () => {
  assert.match(editors, /const addSubjectAction = useActionLock\(\);/);
  assert.match(editors, /const addChapterAction = useActionLock\(\);/);
  assert.match(editors, /addSubjectAction\.run\(addSubject\)/);
  assert.match(editors, /addChapterAction\.run\(addChapter\)/);
});

test("partial CSV imports retain only failed rows for safe retry", () => {
  assert.match(editors, /const failedRows: string\[\]\[\] = \[\]/);
  assert.match(editors, /failedRows\.push\(c\)/);
  assert.match(editors, /setCsv\(\[parsed\[0\], \.\.\.failedRows\]/);
  assert.match(editors, /Successful rows were removed from the retry payload/);
  assert.match(editors, /else \{\s*setCsv\(""/);
  assert.match(editors, /importAction\.run\(bulkImport\)/);
});

test("bulk generation is guarded and compensates a failed question-link write", () => {
  assert.match(editors, /generateAction\.run\(bulkGenerate\)/);
  assert.match(editors, /const cleanup = await sb\.from\("tests"\)\.delete\(\)\.eq\("id", testId\)/);
  assert.match(editors, /Cleanup failed for test IDs/);
  assert.match(editors, /Published question bank unavailable/);
});

test("question attach/detach operations are serialised and disabled while pending", () => {
  assert.match(editors, /const toggleAction = useActionLock\(\)/);
  assert.match(editors, /await toggleAction\.run\(async \(\) =>/);
  assert.match(editors, /disabled=\{toggleAction\.busy(?: \|\| linkedLoading)?\}/);
});

test("storage cleanup failures are returned rather than swallowed", () => {
  assert.match(bridge, /export async function deleteResourceFile\(path: string\): Promise<BridgeResult<null>>/);
  assert.match(bridge, /if \(error\) return \{ ok: false, error: error\.message \}/);
  assert.match(bridge, /return \{ ok: true, data: null \}/);
});

test("resource upload cleanup has an explicit retry path", () => {
  assert.ok(editors.includes("const [cleanupPath, setCleanupPath] = useState<string | null>(null)"));
  assert.match(editors, /const cleanup = await deleteResourceFile\(up\.data\.path\)/);
  assert.match(editors, /Retry file cleanup/);
  assert.match(editors, /cleanupAction\.run\(async/);
});

test("resource deletion checks storage cleanup before deleting its database row", () => {
  const start = editors.indexOf('title={String(r.title)}');
  const end = editors.indexOf("</RowItem>", start);
  const row = editors.slice(start, end);
  assert.ok(row.indexOf("await deleteResourceFile") >= 0);
  assert.ok(row.indexOf("await dbDelete(\"resources\"") > row.indexOf("await deleteResourceFile"));
});

test("all seven editors distinguish unavailable lists from genuine empty results", () => {
  assert.equal(editors.split('const [loadError, setLoadError] = useState("");').length - 1, 6);
  assert.equal((editors.match(/<LoadRetry message=\{loadError\}/g) ?? []).length, 5, "five editors use the single-list error; TestsEditor combines its list and attached-question errors below");
  assert.ok(editors.includes('message={[subjectLoadError, chapterLoadError, lessonLoadError].filter(Boolean).join(" ")}'));
  assert.equal((editors.match(/<EmptyNotice empty=/g) ?? []).length, 7);
  assert.equal(editors.split('const [loaded, setLoaded] = useState(false);').length - 1, 7);
  assert.ok(editors.includes("lessonsLoaded && less.length === 0"));
  assert.ok(editors.includes("Could not load chapters:"));
  assert.ok(editors.includes("Could not load lessons:"));
  assert.ok(editors.includes("Could not load attached questions:"));
  const emptyConditions = [...editors.matchAll(/<EmptyNotice empty=\{([^}]+)\}/g)].map((match) => match[1]);
  assert.equal(emptyConditions.length, 7);
  assert.ok(emptyConditions.every((condition) => /(?:loaded|Loaded)/.test(condition)), "every editor empty state must wait for its initial read to complete");
});

test("operation feedback and load failures are announced accessibly", () => {
  assert.match(editors, /role="status" aria-live="polite"/);
  assert.match(editors, /role="alert" aria-live="assertive"/);
});

test("nested subject and chapter reads ignore responses after selection changes", () => {
  const lessonsStart = editors.indexOf("function LessonsEditor()");
  const lessonsEnd = editors.indexOf("/* ============ ", lessonsStart + 1);
  const lessons = editors.slice(lessonsStart, lessonsEnd < 0 ? undefined : lessonsEnd);
  assert.equal((lessons.match(/let active = true;/g) ?? []).length, 2, "chapter and lesson effects each own a request lifecycle");
  assert.equal((lessons.match(/return \(\) => \{ active = false; chapterRequestRef\.current\+\+; \};/g) ?? []).length, 2, "chapter cleanup invalidates active reads and pending retries");
  assert.equal((lessons.match(/return \(\) => \{ active = false; lessonRequestRef\.current\+\+; \};/g) ?? []).length, 2, "lesson cleanup invalidates active reads and pending retries");
  assert.equal(lessons.split("if (!active || requestId !== ").length - 1, 3, "late success/error continuations cannot overwrite the current selection");
  assert.ok(lessons.includes("if (active && requestId === chapterRequestRef.current) setChapterLoadError"));
  assert.ok(lessons.includes("if (!active || requestId !== lessonRequestRef.current) return;"));
});

test("nested subject, chapter and lesson failures clear only their own error state", () => {
  const start = editors.indexOf("function LessonsEditor()");
  const end = editors.indexOf("/* ============ ", start + 1);
  const lessons = editors.slice(start, end < 0 ? undefined : end);
  for (const key of ["subjectLoadError", "chapterLoadError", "lessonLoadError"]) {
    assert.ok(lessons.includes(`const [${key}, set${key[0].toUpperCase()}${key.slice(1)}] = useState("")`));
  }
  assert.match(lessons, /setChas\(r\.data \?\? \[\]\); setChapterLoadError\(""\)/);
  assert.match(lessons, /setLess\(r\.data \?\? \[\]\); setLessonLoadError\(""\)/);
  assert.match(lessons, /!lessonLoadError && Boolean\(chaId\)/);
  assert.match(lessons, /\[subjectLoadError, chapterLoadError, lessonLoadError\]\.filter\(Boolean\)/);
});

test("manual nested-list retries are invalidated by newer selections and requests", () => {
  const start = editors.indexOf("function LessonsEditor()");
  const end = editors.indexOf("/* ============ ", start + 1);
  const lessons = editors.slice(start, end < 0 ? undefined : end);
  assert.ok(lessons.includes('const selectionRef = useRef({ subjectId: "", chapterId: "" });'));
  assert.ok(lessons.includes("const chapterRequestRef = useRef(0);"));
  assert.ok(lessons.includes("const lessonRequestRef = useRef(0);"));
  assert.ok(lessons.includes("set={changeSubject}"));
  assert.ok(lessons.includes("set={changeChapter}"));
  const retryStart = lessons.indexOf("const retryLoad = async () =>");
  const retryEnd = lessons.indexOf("  const addSubjectAction", retryStart);
  const retry = lessons.slice(retryStart, retryEnd);
  assert.ok(retry.includes("requestedSubjectId = selectionRef.current.subjectId"));
  assert.ok(retry.includes("requestedChapterId = selectionRef.current.chapterId"));
  assert.equal(retry.split("requestId !== chapterRequestRef.current").length - 1, 1);
  assert.equal(retry.split("requestId !== lessonRequestRef.current").length - 1, 1);
  assert.ok(retry.includes("selectionRef.current.subjectId !== requestedSubjectId"));
  assert.ok(retry.includes("selectionRef.current.chapterId !== requestedChapterId"));
});

test("attached-question reads are isolated from list errors and stale test selections", () => {
  const start = editors.indexOf("function TestsEditor()");
  const end = editors.indexOf("/* ============ ", start + 1);
  const tests = editors.slice(start, end < 0 ? undefined : end);
  assert.ok(tests.includes('const [linkedLoadError, setLinkedLoadError] = useState("")'));
  assert.ok(tests.includes("const linkedRequestRef = useRef(0)"));
  assert.ok(tests.includes("const loadLinked = useCallback(async (testId: string) =>"));
  assert.ok(tests.includes("if (requestId !== linkedRequestRef.current) return"));
  assert.ok(tests.includes("return () => { linkedRequestRef.current++; };"));
  assert.ok(tests.includes("setLinkedLoadError(`Could not load attached questions:"));
  assert.ok(tests.includes("message={[loadError, linkedLoadError].filter(Boolean).join(\" \")}"));
  assert.equal((tests.match(/<LoadRetry message=\{\[loadError, linkedLoadError\]/g) ?? []).length, 1, "TestsEditor exposes exactly one retry control for both list and attached-question errors");
  assert.ok(tests.includes("if (id) void loadLinked(id)"));
  assert.ok(tests.includes('const [linkedLoading, setLinkedLoading] = useState(false)'));
  assert.ok(tests.includes('if (nextId !== id) { setLinked(new Set()); setLinkedLoadError(""); setLinkedLoading(true); }'));
  assert.ok(tests.includes('disabled={toggleAction.busy || linkedLoading}'));
  assert.ok(tests.includes('linkedLoading ? "Loading attached questions…"'));
  assert.ok(tests.includes('setLinked(new Set()); setLinkedLoadError(""); setLinkedLoading(false)'));
});
