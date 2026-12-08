import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = (path) => readFileSync(new URL(path, import.meta.url), "utf8");

test("PWA offline notice is announced and avoids claiming offline content", () => {
  const pwa = source("../../components/PwaSetup.tsx");
  assert.match(pwa, /role="status" aria-live="polite" aria-atomic="true"/);
  assert.match(pwa, /browser reports that you’re offline/i);
  assert.match(pwa, /no offline content is guaranteed/i);
});

test("practice retry copy does not claim browser cache guarantees", () => {
  const practice = source("../../app/practice/page.tsx");
  assert.match(practice, /offline availability is not guaranteed/i);
  assert.doesNotMatch(practice, /depends on what your device has cached/i);
});

test("daily quiz distinguishes request failure from empty content and retries", () => {
  const daily = source("../../app/daily-quiz/page.tsx");
  assert.match(daily, /setLoadError\(true\)/);
  assert.match(daily, /today(?:'|&apos;)s set is empty or saved offline/i);
  assert.match(daily, /setRetry\(\(n\) => n \+ 1\)/);
  assert.match(daily, /\[retry\]/);
});

test("owner resources expose request failure and retry instead of silently hiding it", () => {
  const db = source("../../components/DbPublic.tsx");
  assert.match(db, /fetchPublishedResources\(\).*catch/s);
  assert.match(db, /Owner-uploaded resources could not be reached/i);
  assert.match(db, /Retry resources/i);
});
