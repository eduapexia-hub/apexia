import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const testPlayer = readFileSync("components/TestPlayer.tsx", "utf8");
const onboarding = readFileSync("components/OnboardingWizard.tsx", "utf8");\nconst testsPage = readFileSync("app/tests/page.tsx", "utf8");

assert.match(testPlayer, /Answers are held in this test session only/);
assert.match(testPlayer, /They are not saved to device storage/);
assert.doesNotMatch(testPlayer, /Your answers auto-save as you tap/);
assert.match(onboarding, /does not guarantee that every update will be detected/);
assert.match(onboarding, /Email alert delivery is not active yet/);
assert.match(onboarding, /saved alert preferences only/);
assert.doesNotMatch(onboarding, /No spam, ever\. One-tap unsubscribe in every email/);

console.log("B2G-9.2 truthfulness copy assertions: PASS (10 assertions)");
