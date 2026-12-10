import { assertEquals } from "https://deno.land/std@0.224.0/assert/mod.ts";
import { canClaimExistingStatus, deliveryStatus, hasDailyCapacity } from "./lifecycle.ts";

Deno.test("successful provider response is recorded as sent", () => {
  assertEquals(deliveryStatus(true), "sent");
});

Deno.test("provider rejection or transport failure is recorded as failed", () => {
  assertEquals(deliveryStatus(false), "failed");
});

Deno.test("only failed rows are eligible for a retry claim", () => {
  assertEquals(canClaimExistingStatus("failed"), true);
  assertEquals(canClaimExistingStatus("sent"), false);
  assertEquals(canClaimExistingStatus("pending"), false);
  assertEquals(canClaimExistingStatus("unknown"), false);
});

Deno.test("daily-cap accounting permits the final available slot but not the next send", () => {
  assertEquals(hasDailyCapacity(274, 275), true);
  assertEquals(hasDailyCapacity(275, 275), false);
  assertEquals(hasDailyCapacity(276, 275), false);
  assertEquals(hasDailyCapacity(-1, 275), false);
});
