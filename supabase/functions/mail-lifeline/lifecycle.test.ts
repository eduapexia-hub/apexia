import { canClaimExistingStatus, deliveryStatus, hasDailyCapacity } from "./lifecycle.ts";

function equal(actual: unknown, expected: unknown): void {
  if (actual !== expected) throw new Error("expected " + expected + ", received " + actual);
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
});

Deno.test("daily-cap accounting permits the final available slot but not the next send", () => {
  equal(hasDailyCapacity(274, 275), true);
  equal(hasDailyCapacity(275, 275), false);
  equal(hasDailyCapacity(276, 275), false);
  equal(hasDailyCapacity(-1, 275), false);
});
