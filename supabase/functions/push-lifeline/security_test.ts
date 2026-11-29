import {
  getTrustedClientIp,
  corsHeadersForOrigin,
  PUBLIC_APP_ORIGIN,
  isAllowedPushEndpoint,
  normalizePushSubscription,
  normalizePushTargets,
  parsePushRequest,
  sha256Hex,
  sameSubscriptionKeys,
} from "./security.ts";

const validSub = {
  endpoint: "https://fcm.googleapis.com/fcm/send/abcdefghijklmnopqrstuvwxyz0123456789",
  expirationTime: null,
  keys: { p256dh: "A".repeat(87), auth: "B".repeat(22) },
};

Deno.test("accepts known HTTPS push service endpoints", () => {
  if (!isAllowedPushEndpoint(validSub.endpoint)) throw new Error("expected FCM endpoint to pass");
  if (!isAllowedPushEndpoint("https://updates.push.services.mozilla.com/wpush/v2/abcdefghijklmnop")) throw new Error("expected Mozilla endpoint to pass");
  if (!isAllowedPushEndpoint("https://web.push.apple.com/abcdefghijklmnop")) throw new Error("expected Apple endpoint to pass");
  if (!isAllowedPushEndpoint("https://wns2-example.notify.windows.com/w/?token=abc")) throw new Error("expected Windows endpoint to pass");
});

Deno.test("rejects non-HTTPS, unknown hosts, credentials and invalid ports", () => {
  for (const endpoint of [
    "http://fcm.googleapis.com/fcm/send/abcdefghijklmnop",
    "https://evil.example/fcm/send/abcdefghijklmnop",
    "https://user:pass@fcm.googleapis.com/fcm/send/abcdefghijklmnop",
    "https://fcm.googleapis.com:444/fcm/send/abcdefghijklmnop",
  ]) {
    if (isAllowedPushEndpoint(endpoint)) throw new Error(`unexpectedly accepted ${endpoint}`);
  }
});

Deno.test("normalizes valid subscriptions and rejects malformed key material", () => {
  const normalized = normalizePushSubscription(validSub);
  if (!normalized || normalized.endpoint !== validSub.endpoint || normalized.keys.auth !== validSub.keys.auth) throw new Error("valid subscription rejected");
  if (normalizePushSubscription({ ...validSub, keys: { p256dh: "short", auth: "short" } }) !== null) throw new Error("short keys accepted");
});

Deno.test("validates bounded, normalized and unique targets without rejecting exam names", () => {
  const targets = normalizePushTargets(["WBCS (Executive)", "WB Police", "wbcs (executive)"]);
  if (!targets || targets.join(",") !== "WBCS (Executive),WB Police") throw new Error("targets were not normalized/deduplicated");
  if (normalizePushTargets(new Array(13).fill("WBCS")) !== null) throw new Error("too many targets accepted");
  if (normalizePushTargets(["bad\ntarget"]) !== null) throw new Error("control characters accepted");
});

Deno.test("enforces request method, media type, declared and actual body size, JSON shape", async () => {
  const wrongMethod = await parsePushRequest(new Request("https://local.test", { method: "GET" }));
  if (wrongMethod.ok || wrongMethod.status !== 405) throw new Error("GET should be rejected");
  const wrongType = await parsePushRequest(new Request("https://local.test", { method: "POST", body: "{}", headers: { "content-type": "text/plain" } }));
  if (wrongType.ok || wrongType.status !== 415) throw new Error("non-JSON should be rejected");
  const declaredTooLarge = await parsePushRequest(new Request("https://local.test", { method: "POST", body: "{}", headers: { "content-type": "application/json", "content-length": "9000" } }));
  if (declaredTooLarge.ok || declaredTooLarge.status !== 413) throw new Error("oversized declared length should be rejected");
  const tooLarge = await parsePushRequest(new Request("https://local.test", { method: "POST", body: "x".repeat(8193), headers: { "content-type": "application/json" } }));
  if (tooLarge.ok || tooLarge.status !== 413) throw new Error("oversized body should be rejected");
  const invalid = await parsePushRequest(new Request("https://local.test", { method: "POST", body: "[1]", headers: { "content-type": "application/json" } }));
  if (invalid.ok || invalid.status !== 400) throw new Error("array JSON should be rejected");
  const valid = await parsePushRequest(new Request("https://local.test", { method: "POST", body: JSON.stringify({ mode: "subscribe" }), headers: { "content-type": "application/json" } }));
  if (!valid.ok || valid.value.mode !== "subscribe") throw new Error("valid JSON rejected");
});

Deno.test("stops and cancels a chunked oversized body without Content-Length", async () => {
  let cancelled = false;
  const stream = new ReadableStream<Uint8Array>({
    pull(controller) {
      controller.enqueue(new Uint8Array(4096));
    },
    cancel() {
      cancelled = true;
    },
  });
  const request = new Request("https://local.test", {
    method: "POST",
    body: stream,
    headers: { "content-type": "application/json" },
  });
  if (request.headers.has("content-length")) throw new Error("test must exercise missing Content-Length");
  const result = await parsePushRequest(request);
  if (result.ok || result.status !== 413) throw new Error("chunked oversized body should be rejected");
  if (!cancelled) throw new Error("oversized request stream should be cancelled immediately");
});

Deno.test("uses only the trusted Cloudflare client-IP header", () => {
  const trusted = new Request("https://local.test", { headers: { "cf-connecting-ip": "203.0.113.7", "x-forwarded-for": "198.51.100.8" } });
  if (getTrustedClientIp(trusted) !== "203.0.113.7") throw new Error("trusted header not selected");
  const untrusted = new Request("https://local.test", { headers: { "x-forwarded-for": "198.51.100.8" } });
  if (getTrustedClientIp(untrusted) !== null) throw new Error("untrusted fallback accepted");
});

Deno.test("hashes rate-limit keys deterministically and compares subscription ownership material", async () => {
  const a = await sha256Hex("client|subscribe");
  const b = await sha256Hex("client|subscribe");
  const c = await sha256Hex("client|heartbeat");
  if (a !== b || a === c || a.length !== 64) throw new Error("hash behavior incorrect");
  const normalized = normalizePushSubscription(validSub)!;
  if (!sameSubscriptionKeys(normalized, normalized)) throw new Error("same subscription should match");
  const other = normalizePushSubscription({ ...validSub, keys: { p256dh: "C".repeat(87), auth: validSub.keys.auth } })!;
  if (sameSubscriptionKeys(normalized, other)) throw new Error("different keys should not match");
});

Deno.test("allows browser CORS only from the canonical application origin", () => {
  const allowed = corsHeadersForOrigin(PUBLIC_APP_ORIGIN);
  if (!allowed || allowed["Access-Control-Allow-Origin"] !== PUBLIC_APP_ORIGIN) throw new Error("canonical origin should be allowed");
  if (corsHeadersForOrigin("https://attacker.example") !== null) throw new Error("foreign origin should be rejected");
  if (corsHeadersForOrigin(null) === null) throw new Error("non-browser request should remain allowed");
});
