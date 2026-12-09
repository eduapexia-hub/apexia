import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = (path) => readFileSync(new URL(path, import.meta.url), "utf8");

test("PWA offline notice is announced and accurately scopes signed saved content", () => {
  const pwa = source("../../components/PwaSetup.tsx");
  assert.match(pwa, /role="status" aria-live="polite" aria-atomic="true"/);
  assert.match(pwa, /You’re offline/i);
  assert.match(pwa, /Previously saved, integrity-checked public pages, lessons and seed mocks may be available/i);
  assert.match(pwa, /live services and unsaved content need a connection/i);
});

test("PWA lifecycle UX is driven by browser-confirmed worker states without forced activation", () => {
  const pwa = source("../../components/PwaSetup.tsx");
  assert.match(pwa, /reg\.waiting && navigator\.serviceWorker\.controller/);
  assert.match(pwa, /addEventListener\("updatefound"/);
  assert.match(pwa, /addEventListener\("controllerchange"/);
  assert.match(pwa, /installing\?\.state === "installed"/);
  assert.match(pwa, /installing\?\.state === "redundant"/);
  assert.match(pwa, /close other Apexia tabs/i);
  assert.match(pwa, /window\.location\.reload\(\)/);
  assert.doesNotMatch(pwa, /skipWaiting|clients\.claim/);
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
  assert.match(daily, /const \[dailyDate\] = useState\(\(\) =>/);
  assert.match(daily, /const \{ dayKey, label \} = dailyDate;/);
});

test("owner resources expose request failure and retry instead of silently hiding it", () => {
  const db = source("../../components/DbPublic.tsx");
  assert.match(db, /fetchPublishedResources\(\).*catch/s);
  assert.match(db, /Owner-uploaded resources could not be reached/i);
  assert.match(db, /Retry resources/i);
});

test("live exam route distinguishes fetch failure from successful missing and retries same slug", () => {
  const exam = source("../../app/exams/live/page.tsx");
  assert.match(exam, /"missing" \| "error"/);
  assert.match(exam, /fetchDbExam\(slug\).*catch/s);
  assert.match(exam, /does not confirm the exam is missing or unpublished/i);
  assert.match(exam, /\[slug, retry\]/);
  assert.match(exam, /Retry this exam/i);
});

test("live test route distinguishes fetch failure from successful missing and retries slug lookup", () => {
  const liveTest = source("../../app/tests/live/page.tsx");
  assert.match(liveTest, /"missing" \| "error"/);
  assert.match(liveTest, /fetchDbTests\(\).*catch/s);
  assert.match(liveTest, /does not mean your requested test is unpublished or missing/i);
  assert.match(liveTest, /\[slug, retry\]/);
  assert.match(liveTest, /Retry this test/i);
});

test("syllabus prototype retry re-fetches without resetting selection or filters", () => {
  const syllabus = source("../../app/syllabus-prototype/page.tsx");
  assert.match(syllabus, /\[retry\]/);
  assert.match(syllabus, /Retry blueprint data/i);
  for (const state of ["primary", "target", "segment", "lang", "query", "libraryQuery", "levelFilter"]) {
    assert.match(syllabus, new RegExp("\\[" + state + ",\\s*set" + state[0].toUpperCase() + state.slice(1) + "\\]"));
  }
  const retryEffect = syllabus.match(/useEffect\(\(\)=>\{([\s\S]*?)\},\[retry\]\);/);
  assert.ok(retryEffect, "retry must re-run the data-fetch effect");
  assert.doesNotMatch(retryEffect[1], /set(?:Primary|Target|Segment|Lang|Query|LibraryQuery|LevelFilter)\s*\(/,
    "the retry effect must not reset the user's selections or filters");
  assert.match(syllabus, /onClick=\{\(\)=>setRetry\(n=>n\+1\)\}/);
});


test("learning journey retries lookup without discarding device-local progress", () => {
  const journey = source("../../components/LearnJourney.tsx");
  assert.match(journey, /allProgress\(\)/);
  assert.match(journey, /lastOpenedKey\(\)/);
  assert.match(journey, /\[items, retry\]/);
  assert.match(journey, /Retry lesson lookup/i);
  assert.match(journey, /setRetry\(\(n\) => n \+ 1\)/);
  assert.match(journey, /Your saved progress has not been removed/i);
});

test("live board distinguishes live-feed failure from system fallback and retries", () => {
  const board = source("../../components/LiveBoard.tsx");
  assert.match(board, /setLiveError\(true\)/);
  assert.match(board, /system fallback and may not include the latest live updates/i);
  assert.match(board, /Retry live updates/i);
  assert.match(board, /\[retry\]/);
  assert.match(board, /short-lived copy held in this tab(?:'|&apos;)s session only/i);
  assert.match(board, /not an offline-saved copy/i);
});

test("public database sections distinguish unavailable from empty and provide retries", () => {
  const db = source("../../components/DbPublic.tsx");
  assert.match(db, /fetchDbLearnTree\(true\)/);
  assert.match(db, /fetchDbQuestions\(true\)/);
  assert.match(db, /fetchExamHubData\(slug, true\)/);
  assert.match(db, /dbPublishedStrict\("current_affairs"/);
  assert.match(db, /Retry lesson library/i);
  assert.match(db, /Retry verified PYQs/i);
  assert.match(db, /Retry mock tests/i);
  assert.match(db, /Retry current affairs/i);
  assert.match(db, /Retry exam updates/i);
});

test("live strips use strict reads and preserve empty versus unavailable distinction", () => {
  const strips = source("../../components/LiveStrips.tsx");
  assert.match(strips, /dbPublishedStrict\("notifications_posts"/);
  assert.match(strips, /dbPublishedStrict\("exams"/);
  assert.match(strips, /Retry live notices/i);
  assert.match(strips, /Retry live exams/i);
  const bridge = source("../../lib/bridge.ts");
  assert.match(bridge, /export async function dbPublishedStrict/);
  assert.match(bridge, /if \(!r\.ok\) throw new Error/);
  assert.match(bridge, /fetchPublishedResources[\s\S]*dbPublishedStrict\("resources"/);
});

test("livepool strict reads propagate request failures without changing legacy fallback callers", () => {
  const pool = source("../../lib/livepool.ts");
  assert.match(pool, /fetchDbQuestions\(strict = false\)/);
  assert.match(pool, /if \(strict\) throw error/);
  assert.match(pool, /fetchDbLearnTree\(strict = false\)/);
  assert.match(pool, /fetchExamHubData\(slug: string, strict = false\)/);
  assert.match(pool, /if \(strict && noticesRes\.error\)/);
});

test("blueprint inspector exposes retry for failed static data request", () => {
  const inspector = source("../../components/BlueprintInspector.tsx");
  assert.match(inspector, /\[retry\]/);
  assert.match(inspector, /Retry blueprint data/i);
  assert.match(inspector, /request failed; this does not mean the dataset is empty/i);
});

test("livepool propagates exam/test transport errors so UI can distinguish failure from empty", () => {
  const livepool = source("../../lib/livepool.ts");
  assert.match(livepool, /fetchDbExam\(slug: string\)[\s\S]*if \(error\) throw error/);
  assert.match(livepool, /fetchDbTests\(\)[\s\S]*if \(testError\) throw testError/);
  assert.match(livepool, /if \(links\.error\) throw links\.error/);
  assert.match(livepool, /if \(qs\.error\) throw qs\.error/);
  assert.doesNotMatch(livepool.match(/export async function fetchDbExam[\s\S]*?export type ExamHubData/)?.[0] ?? "", /catch\s*\{\s*return null/);
  assert.doesNotMatch(livepool.match(/export async function fetchDbTests[\s\S]*?export type DbLesson/)?.[0] ?? "", /catch\s*\{\s*return \[\]/);
});

test("onboarding separates device-local profile save from confirmed account sync", () => {
  const wizard = source("../../components/OnboardingWizard.tsx");
  assert.match(wizard, /saveProfile\(profile\)/);
  assert.match(wizard, /profileSyncError/);
  assert.match(wizard, /setFinishStatus\(syncStatus\)/);
  assert.match(wizard, /Profile saved on this device/i);
  assert.match(wizard, /account sync request failed/i);
  assert.match(wizard, /Continue to dashboard/i);
  assert.match(wizard, /disabled=\{syncBusy\}/);
  assert.match(wizard, /finishing\.current/);
});

test("daily quiz keeps its original IST date key for retries across midnight", () => {
  const daily = source("../../app/daily-quiz/page.tsx");
  assert.match(daily, /const \[dailyDate\] = useState\(\(\) =>/);
  assert.match(daily, /seededPick\(dayKey, 10, sampler\)/);
  const retryEffect = daily.match(/useEffect\(\(\) => \{([\s\S]*?)\}, \[retry\]\);/);
  assert.ok(retryEffect, "retry must re-fetch the sampler");
  assert.doesNotMatch(retryEffect[1], /new Date\(|dayKey\s*=/, "retry must not recalculate the date key");
});

test("push heartbeat and subscription failures stay operation-specific and retryable", () => {
  const push = source("../../components/PushSetup.tsx");
  assert.match(push, /if \(!response\.ok\) throw new Error\("Push service request failed"\)/);
  assert.match(push, /mode: "heartbeat"/);
  assert.match(push, /setHeartbeatIssue\(true\)/);
  assert.match(push, /Retry alert check/i);
  assert.match(push, /mode: "subscribe"/);
  assert.match(push, /getSubscription\(\)/);
  assert.match(push, /existing \?\? await reg\.pushManager\.subscribe/);
  assert.match(push, /Retry setup/i);
  assert.match(push, /page connectivity is separate from this alert-service result/i);
  assert.match(push, /disabled=\{busy\}/);
  assert.match(push, /heartbeatRef\.current\) return/);
  assert.match(push, /enableRef\.current\) return/);
  assert.match(push, /role="alert"/);
  assert.doesNotMatch(push, /\.catch\(\(\) => \{\}\)/);
});

test("login email-link request preserves local profile and exposes busy, failure and retry states", () => {
  const login = source("../../app/login/page.tsx");
  assert.match(login, /emailSubmitting\.current\) return/);
  assert.match(login, /setEmailBusy\(true\)/);
  assert.match(login, /disabled=\{emailBusy\}/);
  assert.match(login, /signInWithOtp\(\{ email: address \}\)/);
  assert.match(login, /catch \{/);
  assert.match(login, /device profile remains saved/i);
  assert.match(login, /role="status" aria-live="polite" aria-atomic="true"/);
  assert.match(login, /htmlFor="login-email"/);
  assert.match(login, /type="button"/);
});

test("live refresh failures are strict and retained data is explicitly labelled stale", () => {
  const board = source("../../components/LiveBoard.tsx");
  assert.match(board, /dbPublishedStrict\("notifications_posts"/);
  assert.match(board, /feedPublishedStrict\(30\)/);
  assert.match(board, /Previously loaded live items remain visible and may be out of date/i);
  assert.match(board, /if \(dbItems === null\) setDbItems\(\[\]\)/);
  const feed = source("../../lib/feed.ts");
  assert.match(feed, /export async function feedPublishedStrict/);
  assert.match(feed, /if \(!sb\) throw new Error/);
  assert.match(feed, /if \(error\) throw error/);
  const db = source("../../components/DbPublic.tsx");
  for (const label of ["Previously loaded lessons", "Previously loaded questions", "Previously loaded tests", "Previously loaded updates", "Previously loaded files"]) {
    assert.match(db, new RegExp(label));
  }
  const strips = source("../../components/LiveStrips.tsx");
  assert.match(strips, /Previously loaded notices remain visible and may be out of date/i);
  assert.match(strips, /Previously loaded exam entries remain visible and may be out of date/i);
});

test("mock series catalogue and question shards distinguish failures and permit real retries", () => {
  const series = source("../../components/AutoSeries.tsx");
  assert.match(series, /fetchBankManifest\(\)[\s\S]*\.catch\(\(\) => \{ if \(active\) setError\(true\); \}\)/);
  assert.match(series, /Retry question-bank catalogue/i);
  assert.match(series, /Promise\.all\(subjects\.map\(\(subject\) => fetchSubjectShard\(subject\)\)\)/);
  assert.match(series, /setError\(true\)/);
  const bank = source("../../lib/bankClient.ts");
  assert.match(bank, /if \(manifestP === request\) manifestP = null/);
  assert.match(bank, /if \(shardCache\.get\(subject\) === request\) shardCache\.delete\(subject\)/);
  const auto = source("../../app/tests/auto/page.tsx");
  assert.match(auto, /if \(error\)/);
  assert.match(auto, /Retry question-bank load/i);
  const index = source("../../app/tests/series/page.tsx");
  assert.match(index, /\{error \?/);
  assert.match(index, /Retry catalogue/i);
});

test("owner authentication distinguishes service failure from access denial and guards OTP retry", () => {
  const gate = source("../../components/OwnerGate.tsx");
  assert.match(gate, /"denied" \| "unavailable"/);
  assert.match(gate, /if \(error\) \{ setState\("unavailable"\)/);
  assert.match(gate, /profile\.error\) \{ setState\("unavailable"\)/);
  assert.match(gate, /Retry owner check/i);
  assert.match(gate, /sendingRef\.current\) return/);
  assert.match(gate, /disabled=\{sending\}/);
  assert.match(gate, /signInWithOtp/);
  assert.match(gate, /role="status" aria-live="polite" aria-atomic="true"/);
  assert.match(gate, /email remains in the field/i);
});

test("practice completion is duplicate-guarded and preserves answers if local save fails", () => {
  const practice = source("../../components/Practice.tsx");
  assert.match(practice, /finishRef\.current\) return/);
  assert.match(practice, /finishRef\.current = true/);
  assert.match(practice, /recordResult\(key, score, questions\.length\)/);
  assert.match(practice, /finishRef\.current = false/);
  assert.match(practice, /Your answers are still on this page/i);
  assert.match(practice, /role="alert"/);
});
test("question-bank loader uses credential-free requests eligible for the signed worker cache", () => {
  const bank = source("../../lib/bankClient.ts");
  const worker = source("../../public/sw.js");
  assert.equal((bank.match(/credentials: "omit"/g) || []).length, 3);
  assert.match(bank, /signed, integrity-checked offline cache/i);
  assert.match(worker, /request\\.credentials !== "omit"/);
  assert.match(worker, /validateQuestionRows/);
  assert.match(worker, /bank_manifest_unavailable_or_invalid/);
  assert.doesNotMatch(bank, /caches\\.(?:open|put|delete)/);
});

test("admin question-bank count reports unavailable and offers a same-operation retry", () => {
  const admin = source("../../app/admin/page.tsx");
  assert.match(admin, /\[bankError, setBankError\]/);
  assert.match(admin, /fetchBankManifest\(\)[\s\S]*\.catch\(\(\) => \{ if \(active\) setBankError\(true\); \}\)/);
  assert.match(admin, /bankError \? "Unavailable"/);
  assert.match(admin, /count is unavailable, not zero/i);
  assert.match(admin, /Retry question-bank count/i);
});

test("service-worker registration and update failures are visible and retryable without forced activation", () => {
  const pwa = source("../../components/PwaSetup.tsx");
  assert.match(pwa, /setRegistrationError\(true\)/);
  assert.match(pwa, /Retry update check/i);
  assert.match(pwa, /await reg\.update\(\)/);
  const retryUpdate = pwa.match(/const retryUpdate = async \(\) => \{([\s\S]*?)\n  \};/);
  assert.ok(retryUpdate);
  assert.doesNotMatch(retryUpdate[1], /setUpdateFailed\(false\)/, "an update check alone is not proof that the worker advanced");
  assert.match(pwa, /updateRef\.current\) return/);
  assert.match(pwa, /service-worker update/);
  assert.match(pwa, /role="region" aria-label="Apexia update ready"/);
  assert.doesNotMatch(pwa, /skipWaiting|clients\.claim/);
});

test("exam mock route distinguishes shard failure from an empty blueprint and retries", () => {
  const exam = source("../../app/tests/exam/page.tsx");
  assert.match(exam, /const \{ pool, error, loading, supplementError, retry \} = useShardPool/);
  assert.match(exam, /if \(error\)/);
  assert.match(exam, /does not mean the exam paper is empty/i);
  assert.match(exam, /Retry exam question-bank load/i);
});

test("static mock bank remains usable but discloses unavailable live question supplements", () => {
  const series = source("../../components/AutoSeries.tsx");
  assert.match(series, /fetchDbQuestions\(true\)/);
  assert.match(series, /setSupplementError\(true\)/);
  assert.match(series, /supplementError/);
  for (const path of ["../../app/tests/auto/page.tsx", "../../app/tests/exam/page.tsx"]) {
    const page = source(path);
    assert.match(page, /Live admin-published questions could not be reached/i);
    assert.match(page, /static question bank only/i);
  }
});
