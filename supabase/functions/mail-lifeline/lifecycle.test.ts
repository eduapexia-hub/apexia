import { canClaimExistingStatus, deliveryStatus, hasDailyCapacity, parseSentCount } from "./lifecycle.ts";

function equal(actual: unknown, expected: unknown): void {
  if (actual !== expected) throw new Error("expected " + expected + ", received " + actual);
}

function throws(action: () => unknown): void {
  let didThrow = false;
  try { action(); } catch { didThrow = true; }
  equal(didThrow, true);
}

Deno.test("successful provider response is recorded as sent", () => {
  equal(deliveryStatus(true), "sent");
});

Deno.test("provider rejection or transport failure is recorded as failed", () => {
  equal(deliveryStatus(false), "failed");
});

Deno.test("only failed rows are eligible for a retry claim", () => {
  equal(canClaimExistingStatus("failed"), true);
  equal(canClaimExistingStatus("sent"), false);
  equal(canClaimExistingStatus("pending"), false);
  equal(canClaimExistingStatus("unknown"), false);
  equal(canClaimExistingStatus(null), false);
});

Deno.test("daily-cap count accepts only a non-negative safe integer", () => {
  equal(parseSentCount(0), 0);
  equal(parseSentCount(274), 274);
  throws(() => parseSentCount(null));
  throws(() => parseSentCount("0"));
  throws(() => parseSentCount(-1));
  throws(() => parseSentCount(1.5));
  throws(() => parseSentCount(Number.NaN));
  throws(() => parseSentCount(Number.MAX_SAFE_INTEGER + 1));
});

Deno.test("daily-cap accounting permits the final available slot but not the next send", () => {
  equal(hasDailyCapacity(274, 275), true);
  equal(hasDailyCapacity(275, 275), false);
  equal(hasDailyCapacity(276, 275), false);
  equal(hasDailyCapacity(-1, 275), false);
});
