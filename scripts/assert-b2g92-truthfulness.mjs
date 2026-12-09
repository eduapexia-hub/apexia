import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const testPlayer = readFileSync("components/TestPlayer.tsx", "utf8");
const onboarding = readFileSync("components/OnboardingWizard.tsx", "utf8");
const testsPage = readFileSync("app/tests/page.tsx", "utf8");
const adminPage = readFileSync("app/admin/page.tsx", "utf8");
const privacyPolicy = readFileSync("app/privacy/page.tsx", "utf8");

assert.match(testPlayer, /Answers are held in this test session only/);
assert.match(testPlayer, /They are not saved to device storage/);
assert.doesNotMatch(testPlayer, /Your answers auto-save as you tap/);
assert.match(onboarding, /does not guarantee that every update will be detected/);
assert.doesNotMatch(onboarding, /ipapi\.co\/json|signup_city|signup_region/);
assert.match(onboarding, /district: district \|\| null/);
assert.match(onboarding, /Email alert delivery is not active yet/);
assert.match(onboarding, /saved alert preferences only/);
assert.doesNotMatch(onboarding, /No spam, ever\. One-tap unsubscribe in every email/);
assert.match(testsPage, /Timed Practice/);
assert.match(testsPage, /inspired by exam conditions/);
assert.match(testsPage, /history is saved on this device only/);
assert.doesNotMatch(testsPage, /Real Exam Hall Experience/);
assert.doesNotMatch(testsPage, /Write in the exam hall/);

const pushSetup = readFileSync("components/PushSetup.tsx", "utf8");
assert.match(pushSetup, /Register this browser for future exam alerts/);
assert.match(pushSetup, /exam-alert delivery is currently disabled/i);
assert.match(pushSetup, /Registering now will not send exam updates/);
assert.doesNotMatch(pushSetup, /Never miss your exam/);
assert.doesNotMatch(pushSetup, /Free phone alerts when your followed exam publishes an update/);
assert.match(adminPage, /convenience PIN for this browser/);
assert.match(adminPage, /not a security boundary/);
assert.match(adminPage, /server-side authorization protect privileged operations/);
assert.doesNotMatch(adminPage, /it protects this desk on this device/i);
assert.match(pushSetup, /mode: "unsubscribe"/);
assert.match(pushSetup, /await sub\.unsubscribe\(\)/);
assert.match(pushSetup, /Manage browser alerts/);
assert.match(pushSetup, /You can remove this browser's subscription at any time/);
assert.match(pushSetup, /await postPush\(\{ mode: "unsubscribe"[\s\S]*?const browserRemoved = await sub\.unsubscribe\(\)/);
assert.match(pushSetup, /setManageAvailable\(true\);[\s\S]*?setDone\(true\)/);
assert.match(adminPage, /Local convenience PIN/);
assert.doesNotMatch(adminPage, /Owner PIN/);
assert.match(privacyPolicy, /not automatically synced to your account by the current app flow/);
assert.doesNotMatch(privacyPolicy, /bookmarks/);
assert.match(privacyPolicy, /does not yet have a verified, monitored data-rights request channel/);
assert.doesNotMatch(privacyPolicy, /You may view, correct, export or delete your account data at any time/);

console.log("B2G-9.2/9.3 truthfulness copy assertions: PASS (35 assertions)");
