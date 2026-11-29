import { resolvePushFunctionUrl } from "../../../app/push/endpoint.ts";
import {
  getTrustedClientIp,
  enforcePublicRateLimit,
  corsHeadersForOrigin,
  resolvePushAppOrigin,
  PUSH_APP_ORIGINS,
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


Deno.test("fails closed without the trusted client-IP header and never calls the RPC", async () => {
  let calls = 0;
  const response = await enforcePublicRateLimit(
    new Request("https://local.test", { headers: { "x-forwarded-for": "198.51.100.8" } }),
    "subscribe",
    async () => { calls++; return { data: true, error: null }; },
  );
  if (response?.status !== 503 || calls !== 0) throw new Error("missing trusted IP must fail closed before RPC");
});

Deno.test("fails closed when the rate-limit RPC errors or throws", async () => {
  const request = new Request("https://local.test", { headers: { "cf-connecting-ip": "203.0.113.7" } });
  const returnedError = await enforcePublicRateLimit(request, "subscribe", async () => ({ data: null, error: new Error("db unavailable") }));
  if (returnedError?.status !== 503) throw new Error("RPC error must return 503");
  const thrownError = await enforcePublicRateLimit(request, "subscribe", async () => { throw new Error("network unavailable"); });
  if (thrownError?.status !== 503) throw new Error("RPC throw must return 503");
});

Deno.test("rejects a denied rate-limit bucket and stops before later buckets", async () => {
  let calls = 0;
  const response = await enforcePublicRateLimit(
    new Request("https://local.test", { headers: { "cf-connecting-ip": "203.0.113.7" } }),
    "unsubscribe",
    async () => { calls++; return { data: false, error: null }; },
  );
  if (response?.status !== 429 || calls !== 1) throw new Error("denied bucket must stop the request");
});

Deno.test("uses shared and operation-specific buckets with the intended limits", async () => {
  const calls: Array<{ key: string; max: number; window: number }> = [];
  const response = await enforcePublicRateLimit(
    new Request("https://local.test", { headers: { "cf-connecting-ip": "203.0.113.7" } }),
    "heartbeat",
    async (key, max, window) => { calls.push({ key, max, window }); return { data: true, error: null }; },
  );
  if (response !== null || calls.length !== 2) throw new Error("both rate-limit buckets should pass");
  if (calls[0].max !== 120 || calls[1].max !== 60 || calls.some((call) => call.window !== 600)) throw new Error("unexpected rate-limit caps/window");
  if (calls[0].key === calls[1].key) throw new Error("shared and heartbeat buckets must be distinct");
});


Deno.test("resolves only the exact push function for the declared Apexia environment", () => {
  const validation = "https://pvrkpqtajiitmogvorwz.supabase.co/functions/v1/push-lifeline";
  const production = "https://grpljrehqhauydoxvgwx.supabase.co/functions/v1/push-lifeline";

  if (resolvePushFunctionUrl(validation, "validation") !== validation) throw new Error("validation endpoint should resolve");
  if (resolvePushFunctionUrl(validation, "validation", "https://senior-b2f-r018-hardening-20.apexiawb.pages.dev") !== validation) throw new Error("validation runtime origin should resolve");
  if (resolvePushFunctionUrl(production, "validation") !== null) throw new Error("validation build must reject production endpoint");
  if (resolvePushFunctionUrl(production, "production") !== production) throw new Error("production endpoint should resolve only in production");
  if (resolvePushFunctionUrl(production, "production", "https://senior-b2f-r018-hardening-20.apexiawb.pages.dev") !== null) throw new Error("validation browser origin must reject production endpoint even with production build variables");
  if (resolvePushFunctionUrl(validation, "validation", "https://apexiawb.pages.dev") !== null) throw new Error("production browser origin must reject validation endpoint");
  if (resolvePushFunctionUrl(validation, "production") !== null) throw new Error("production build must reject validation endpoint");
  if (resolvePushFunctionUrl(undefined, "validation") !== null) throw new Error("missing endpoint must fail closed");
  if (resolvePushFunctionUrl(validation, undefined) !== null) throw new Error("missing environment must fail closed");
  if (resolvePushFunctionUrl("http://pvrkpqtajiitmogvorwz.supabase.co/functions/v1/push-lifeline", "validation") !== null) throw new Error("non-HTTPS endpoint must be rejected");
  if (resolvePushFunctionUrl(validation + "?override=1", "validation") !== null) throw new Error("query-bearing endpoint must be rejected");
});


Deno.test("push app origin and CORS are isolated by environment", () => {
  const production = PUSH_APP_ORIGINS.production;
  const validation = PUSH_APP_ORIGINS.validation;

  if (resolvePushAppOrigin(validation, "validation") !== validation) throw new Error("validation origin should resolve");
  if (resolvePushAppOrigin(production, "validation") !== null) throw new Error("validation function must reject production origin");
  if (resolvePushAppOrigin(production, "production") !== production) throw new Error("production origin should resolve only in production");
  if (resolvePushAppOrigin(validation, "production") !== null) throw new Error("production function must reject validation origin");
  if (resolvePushAppOrigin(undefined, "validation") !== null) throw new Error("missing origin must fail closed");
  if (resolvePushAppOrigin(validation, undefined) !== null) throw new Error("missing environment must fail closed");

  const validationCors = corsHeadersForOrigin(validation, validation);
  if (!validationCors || validationCors["Access-Control-Allow-Origin"] !== validation) throw new Error("validation origin should be allowed when explicitly configured");
  if (corsHeadersForOrigin(production, validation) !== null) throw new Error("validation function must reject production-site CORS");
  if (corsHeadersForOrigin(validation, null) !== null) throw new Error("missing configured origin must reject browser CORS");
});
