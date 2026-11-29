// Apexia B2F validation-only push subscription lifeline.
// subscribe / heartbeat / unsubscribe only. All push-delivery modes are disabled.
// Request throttling uses a digest of the subscription endpoint. No client IP header
// (including cf-connecting-ip or x-forwarded-for) is trusted or used.

import { createClient } from "npm:@supabase/supabase-js@2";
import { parseSubscription, parseTargets, sameSubscriptionKeys, type PushSubscription } from "../_shared/validation.ts";

const URL = Deno.env.get("SUPABASE_URL") ?? "";
const SERVICE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
const SITE_ORIGIN = "https://apexiawb.pages.dev";
const BODY_LIMIT = 8192;
const db = createClient(URL, SERVICE_KEY, { auth: { autoRefreshToken: false, persistSession: false } });

function reply(status: number, payload: Record<string, unknown>, origin?: string | null): Response {
  const headers = new Headers({
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
  });
  if (origin === SITE_ORIGIN) {
    headers.set("access-control-allow-origin", SITE_ORIGIN);
    headers.set("vary", "Origin");
  }
  return new Response(JSON.stringify(payload), { status, headers });
}

async function boundedText(req: Request): Promise<string> {
  const length = Number(req.headers.get("content-length") ?? "0");
  if (Number.isFinite(length) && length > BODY_LIMIT) throw new Error("BODY_TOO_LARGE");
  if (!req.body) return "";
  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const part = await reader.read();
    if (part.done) break;
    size += part.value.byteLength;
    if (size > BODY_LIMIT) {
      await reader.cancel();
      throw new Error("BODY_TOO_LARGE");
    }
    chunks.push(part.value);
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}

async function rateLimit(mode: string, endpoint: string): Promise<boolean> {
  const input = new TextEncoder().encode("apexia-push-v1:" + mode + ":" + endpoint);
  const digest = await crypto.subtle.digest("SHA-256", input);
  const key = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
  const { data, error } = await db.rpc("consume_push_rate_limit", {
    p_bucket_key: key,
    p_max_requests: mode === "subscribe" ? 5 : 30,
    p_window_seconds: 60,
  });
  if (error) {
    console.error("rate-limit RPC failed", error.message);
    throw new Error("RATE_LIMIT_UNAVAILABLE");
  }
  return data === true;
}

async function findExisting(endpoint: string): Promise<{ subscription: unknown } | null> {
  const { data, error } = await db.from("push_subscriptions")
    .select("subscription").eq("endpoint", endpoint).maybeSingle();
  if (error) throw new Error("SUBSCRIPTION_LOOKUP_FAILED");
  return data;
}

async function subscribe(sub: PushSubscription, targets: string[], origin: string | null): Promise<Response> {
  const old = await findExisting(sub.endpoint);
  if (old && !sameSubscriptionKeys(old.subscription, sub)) {
    return reply(409, { ok: false, error: "endpoint_ownership_conflict" }, origin);
  }
  const now = new Date().toISOString();
  if (old) {
    const { error } = await db.from("push_subscriptions").update({
      targets, alerts: true, last_seen_at: now,
    }).eq("endpoint", sub.endpoint);
    if (error) throw new Error("SUBSCRIPTION_UPDATE_FAILED");
  } else {
    const { error } = await db.from("push_subscriptions").insert({
      endpoint: sub.endpoint, subscription: sub, targets, alerts: true, last_seen_at: now,
    });
    if (error) {
      if (error.code !== "23505") throw new Error("SUBSCRIPTION_INSERT_FAILED");
      const raced = await findExisting(sub.endpoint);
      if (!raced || !sameSubscriptionKeys(raced.subscription, sub)) {
        return reply(409, { ok: false, error: "endpoint_ownership_conflict" }, origin);
      }
      const retry = await db.from("push_subscriptions").update({
        targets, alerts: true, last_seen_at: now,
      }).eq("endpoint", sub.endpoint);
      if (retry.error) throw new Error("SUBSCRIPTION_UPDATE_FAILED");
    }
  }
  return reply(200, { ok: true }, origin);
}

async function heartbeat(sub: PushSubscription, origin: string | null): Promise<Response> {
  const old = await findExisting(sub.endpoint);
  if (!old || !sameSubscriptionKeys(old.subscription, sub)) {
    return reply(404, { ok: false, error: "subscription_not_found" }, origin);
  }
  const { error } = await db.from("push_subscriptions")
    .update({ last_seen_at: new Date().toISOString() }).eq("endpoint", sub.endpoint);
  if (error) throw new Error("HEARTBEAT_UPDATE_FAILED");
  return reply(200, { ok: true }, origin);
}

async function unsubscribe(sub: PushSubscription, origin: string | null): Promise<Response> {
  const old = await findExisting(sub.endpoint);
  if (!old || !sameSubscriptionKeys(old.subscription, sub)) {
    return reply(200, { ok: true }, origin); // idempotent; do not reveal endpoint existence
  }
  const { error } = await db.from("push_subscriptions").delete().eq("endpoint", sub.endpoint);
  if (error) throw new Error("UNSUBSCRIBE_FAILED");
  return reply(200, { ok: true }, origin);
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin");
  if (origin && origin !== SITE_ORIGIN) return reply(403, { ok: false, error: "origin_not_allowed" }, origin);
  if (req.method === "OPTIONS") {
    const h = new Headers({
      "access-control-allow-methods": "POST, OPTIONS",
      "access-control-allow-headers": "content-type",
      "access-control-max-age": "600",
      "vary": "Origin",
    });
    if (origin === SITE_ORIGIN) h.set("access-control-allow-origin", SITE_ORIGIN);
    return new Response(null, { status: 204, headers: h });
  }
  if (req.method !== "POST") return reply(405, { ok: false, error: "method_not_allowed" }, origin);
  if (!URL || !SERVICE_KEY) return reply(503, { ok: false, error: "service_unavailable" }, origin);

  try {
    let body: unknown;
    try { body = JSON.parse(await boundedText(req)); }
    catch (e) {
      if (e instanceof Error && e.message === "BODY_TOO_LARGE") throw e;
      return reply(400, { ok: false, error: "invalid_json" }, origin);
    }
    if (typeof body !== "object" || body === null || Array.isArray(body)) {
      return reply(400, { ok: false, error: "invalid_body" }, origin);
    }
    const b = body as Record<string, unknown>;
    const mode = typeof b.mode === "string" ? b.mode : "";
    if (mode === "news" || mode === "reengage" || mode === "test") {
      return reply(503, { ok: false, error: "push_delivery_disabled" }, origin);
    }
    if (mode !== "subscribe" && mode !== "heartbeat" && mode !== "unsubscribe") {
      return reply(400, { ok: false, error: "unknown_mode" }, origin);
    }
    const rawSub = mode === "subscribe" ? b.subscription : {
      endpoint: b.endpoint,
      keys: typeof b.subscription === "object" && b.subscription !== null
        ? (b.subscription as Record<string, unknown>).keys : undefined,
    };
    const sub = parseSubscription(rawSub);
    if (!sub) return reply(400, { ok: false, error: "invalid_subscription" }, origin);
    const targets = mode === "subscribe" ? parseTargets(b.targets) : [];
    if (targets === null) return reply(400, { ok: false, error: "invalid_targets" }, origin);
    if (!await rateLimit(mode, sub.endpoint)) return reply(429, { ok: false, error: "rate_limited" }, origin);

    if (mode === "subscribe") return await subscribe(sub, targets, origin);
    if (mode === "heartbeat") return await heartbeat(sub, origin);
    return await unsubscribe(sub, origin);
  } catch (e) {
    const message = e instanceof Error ? e.message : "UNKNOWN_ERROR";
    if (message === "BODY_TOO_LARGE") return reply(413, { ok: false, error: "body_too_large" }, origin);
    if (message === "RATE_LIMIT_UNAVAILABLE") return reply(503, { ok: false, error: "rate_limit_unavailable" }, origin);
    console.error("push-lifeline request failed", message);
    return reply(500, { ok: false, error: "internal_error" }, origin);
  }
});
