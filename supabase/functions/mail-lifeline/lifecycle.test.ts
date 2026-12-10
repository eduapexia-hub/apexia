import { canClaimExistingStatus, deliveryStatus, finalDeliveryStatus, hasDailyCapacity, parseSentCount } from "./lifecycle.ts";

function equal(actual: unknown, expected: unknown): void {
  if (actual !== expected) throw new Error("expected " + expected + ", received " + actual);
}

function throws(action: () => unknown): void {
  let didThrow = false;
  try { action(); } catch { didThrow = true; }
  equal(didThrow, true);
}

Deno.test("successful provider response is recorded as sent", () => {
  equal(deliveryStatus({ kind: "response", ok: true, status: 201 }), "sent");
});

Deno.test("definitive provider 4xx rejection is recorded as failed", () => {
  equal(deliveryStatus({ kind: "response", ok: false, status: 400 }), "failed");
  equal(deliveryStatus({ kind: "response", ok: false, status: 429 }), "failed");
});

Deno.test("ambiguous HTTP outcomes are quarantined and not retryable", () => {
  for (const status of [408, 409, 425, 500, 502, 503]) {
    equal(deliveryStatus({ kind: "response", ok: false, status }), "unknown");
  }
  equal(deliveryStatus({ kind: "transport_error" }), "unknown");
});

Deno.test("mail-log finalization failure converts any provider outcome to unknown", () => {
  equal(finalDeliveryStatus("sent", false), "unknown");
  equal(finalDeliveryStatus("failed", false), "unknown");
  equal(finalDeliveryStatus("unknown", false), "unknown");
  equal(finalDeliveryStatus("sent", true), "sent");
  equal(finalDeliveryStatus("failed", true), "failed");
  equal(finalDeliveryStatus("unknown", true), "unknown");
});

Deno.test("only definitively failed rows are eligible for a retry claim", () => {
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
