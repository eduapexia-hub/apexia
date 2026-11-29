// Apexia Lightning Push (Step 531) — free, unlimited Web Push via VAPID.
// Public modes: subscribe, heartbeat and unsubscribe. They are bounded by
// strict input validation and an atomic database rate limiter.
// Send modes remain guarded by x-apexia-key. Never deploy before the
// companion validation migration creates consume_push_rate_limit().
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
// @ts-ignore npm specifier (Supabase Edge runtime)
import webpush from "npm:web-push@3.6.7";
import {
  getTrustedClientIp,
  corsHeadersForOrigin,
  normalizePushSubscription,
  normalizePushTargets,
  parsePushRequest,
  sameSubscriptionKeys,
  sha256Hex,
  type PushSubscription,
} from "./security.ts";

const KEY = Deno.env.get("APEXIA_FEED_KEY") ?? "";
const sb = createClient(Deno.env.get("SUPABASE_URL") ?? "", Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "");
const SITE = "https://apexiawb.pages.dev";
webpush.setVapidDetails("mailto:edu.apexia@gmail.com", Deno.env.get("VAPID_PUBLIC_KEY") ?? "", Deno.env.get("VAPID_PRIVATE_KEY") ?? "");

interface Sub {
  id?: string;
  endpoint: string;
  subscription: Record<string, unknown>;
  targets: string[] | null;
  last_notified_at: string | null;
}

function slugWords(slug: string): string[] {
  const extra: Record<string, string[]> = {
    wbcs: ["wbcs", "civil service"], psc: ["psc", "wbcs", "clerkship", "miscellaneous"],
    police: ["police", "constable", "sub-inspector"], kp: ["kolkata police"],
    primary: ["primary", "tet", "d.el.ed"], slst: ["slst", "school service", "ssc"],
    ssc: ["school service", "slst"], health: ["health", "nurse", "medical", "wbhrb"],
    panchayat: ["panchayat"], court: ["court", "judiciary"],
    municipal: ["municipal", "kmc", "municipality"], fire: ["fire"],
  };
  const words = slug.replace(/-/g, " ").toLowerCase().split(/[^a-z.]+/).filter((w) => w.length > 3);
  for (const [k, v] of Object.entries(extra)) if (slug.includes(k)) words.push(...v);
  return [...new Set(words)];
}

async function publicRateLimit(req: Request, mode: "subscribe" | "heartbeat" | "unsubscribe"): Promise<Response | null> {
  const ip = getTrustedClientIp(req);
  if (!ip) return new Response("client address unavailable", { status: 503 });
  const ipHash = await sha256Hex(ip);
  const limits = [
    { suffix: "all", max: 120 },
    { suffix: mode, max: mode === "heartbeat" ? 60 : 5 },
  ];
  for (const limit of limits) {
    const bucket = await sha256Hex(`${ipHash}|${limit.suffix}`);
    const { data, error } = await sb.rpc("consume_push_rate_limit", {
      p_bucket_key: bucket,
      p_max_requests: limit.max,
      p_window_seconds: 600,
    });
    if (error) {
      // Fail closed: public service-role writes must never proceed without the limiter.
      console.error("push rate limiter unavailable");
      return new Response("temporarily unavailable", { status: 503 });
    }
    if (data !== true) return new Response("rate limit exceeded", { status: 429 });
  }
  return null;
}

async function loadOwnedSubscription(subscription: PushSubscription): Promise<{ id: string } | null> {
  const { data, error } = await sb.from("push_subscriptions")
    .select("id,subscription")
    .eq("endpoint", subscription.endpoint)
    .maybeSingle();
  if (error || !data) return null;
  const stored = normalizePushSubscription(data.subscription);
  if (!stored || !sameSubscriptionKeys(stored, subscription)) return null;
  return { id: data.id as string };
}

async function sendTo(subs: Sub[], payload: object): Promise<number> {
  let sent = 0;
  const body = JSON.stringify(payload);
  for (const s of subs.slice(0, 3000)) {
    const subscription = normalizePushSubscription(s.subscription);
    if (!subscription || subscription.endpoint !== s.endpoint) continue;
    try {
      await webpush.sendNotification(subscription, body, { TTL: 86400 });
      sent++;
      await sb.from("push_subscriptions").update({ last_notified_at: new Date().toISOString() }).eq("endpoint", s.endpoint);
    } catch (e) {
      const code = (e as { statusCode?: number }).statusCode;
      if (code === 404 || code === 410) await sb.from("push_subscriptions").delete().eq("endpoint", s.endpoint);
    }
  }
  return sent;
}

async function handlePushRequest(req: Request): Promise<Response> {
  const parsed = await parsePushRequest(req);
  if (!parsed.ok) return new Response(parsed.message, { status: parsed.status });
  const body = parsed.value;
  const mode = typeof body.mode === "string" ? body.mode : "";

  if (mode === "subscribe") {
    const subscription = normalizePushSubscription(body.subscription);
    const targets = normalizePushTargets(body.targets);
    if (!subscription || !targets) return new Response("invalid subscription or targets", { status: 400 });
    const limited = await publicRateLimit(req, "subscribe");
    if (limited) return limited;
    const { error } = await sb.from("push_subscriptions").upsert({
      endpoint: subscription.endpoint,
      subscription,
      targets,
      alerts: true,
      last_seen_at: new Date().toISOString(),
    }, { onConflict: "endpoint", ignoreDuplicates: true });
    if (error) return new Response("subscription could not be saved", { status: 503 });
    // Never let knowledge of an existing endpoint replace its browser keys.
    const owned = await loadOwnedSubscription(subscription);
    if (!owned) return new Response("subscription conflict", { status: 409 });
    const { error: updateError } = await sb.from("push_subscriptions").update({
      targets,
      alerts: true,
      last_seen_at: new Date().toISOString(),
    }).eq("id", owned.id);
    if (updateError) return new Response("subscription could not be updated", { status: 503 });
    return Response.json({ ok: true });
  }

  if (mode === "heartbeat" || mode === "unsubscribe") {
    const subscription = normalizePushSubscription(body.subscription);
    if (!subscription) return new Response("valid subscription required", { status: 400 });
    const limited = await publicRateLimit(req, mode);
    if (limited) return limited;
    const owned = await loadOwnedSubscription(subscription);
    if (!owned) return new Response("subscription not found", { status: 404 });
    if (mode === "heartbeat") {
      const { error } = await sb.from("push_subscriptions")
        .update({ last_seen_at: new Date().toISOString() })
        .eq("id", owned.id);
      if (error) return new Response("heartbeat could not be saved", { status: 503 });
      return Response.json({ ok: true });
    }
    const { error } = await sb.from("push_subscriptions").delete().eq("id", owned.id);
    if (error) return new Response("unsubscribe could not be saved", { status: 503 });
    return Response.json({ ok: true });
  }

  if (req.headers.get("x-apexia-key") !== KEY || !KEY) return new Response("forbidden", { status: 403 });

  if (mode === "test") {
    const { data: subs } = await sb.from("push_subscriptions").select("endpoint,subscription,targets,last_notified_at").eq("alerts", true).limit(5);
    const sent = await sendTo((subs ?? []) as Sub[], {
      title: "🔔 Apexia Lightning Push is LIVE", body: "Exam alerts will now arrive on your phone — tap to open the Live Board.", url: SITE + "/daily", tag: "apexia-test",
    });
    return Response.json({ ok: true, sent });
  }

  if (mode === "news") {
    const { data: items } = await sb.from("feed_items").select("id,title,item_type,created_at")
      .eq("status", "published").gte("created_at", new Date(Date.now() - 40 * 6e4).toISOString())
      .order("created_at", { ascending: false }).limit(10);
    const { data: subs } = await sb.from("push_subscriptions").select("endpoint,subscription,targets,last_notified_at").eq("alerts", true).limit(3000);
    let total = 0;
    for (const it of items ?? []) {
      const ref = `news:${it.id}`;
      const { error } = await sb.from("push_log").insert({ kind: "news", ref_key: ref });
      if (error) continue;
      const title = String(it.title ?? "");
      const audience = ((subs ?? []) as Sub[]).filter((s) =>
        !s.targets?.length || s.targets.some((slug) => slugWords(slug).some((w) => title.toLowerCase().includes(w))));
      const n = await sendTo(audience, {
        title: `⚡ ${String(it.item_type ?? "Update")} — Apexia first`,
        body: title.slice(0, 140), url: SITE + "/daily", tag: ref,
      });
      await sb.from("push_log").update({ sent: n }).eq("ref_key", ref);
      total += n;
    }
    return Response.json({ ok: true, mode, sent: total, items: items?.length ?? 0 });
  }

  if (mode === "reengage") {
    const now = Date.now();
    const { data: subs } = await sb.from("push_subscriptions").select("endpoint,subscription,targets,last_notified_at")
      .eq("alerts", true).limit(3000);
    const dueSubs = ((subs ?? []) as Sub[]).filter((s) => {
      if (!s.last_notified_at) return true;
      const silentDays = (now - new Date(s.last_notified_at).getTime()) / 864e5;
      return s.targets?.length ? silentDays >= 5 : silentDays >= 10;
    });
    const today = new Date().toISOString().slice(0, 10);
    const soon = new Date(now + 14 * 864e5).toISOString().slice(0, 10);
    const { data: deadline } = await sb.from("feed_items").select("title,apply_last")
      .eq("status", "published").not("apply_last", "is", null)
      .gte("apply_last", today).lte("apply_last", soon).order("apply_last").limit(1);
    const { data: fresh } = await sb.from("feed_items").select("title")
      .eq("status", "published").order("created_at", { ascending: false }).limit(1);
    let title = "🟡 Apexia — WB exam news in 2 minutes";
    let message = "Today's Exam-Probable current affairs + every open deadline, in one golden board. One tap catches you up.";
    let url = SITE + "/daily";
    if (deadline?.length) {
      title = "🚨 A deadline is closing — don't be the one who missed it";
      message = `${String(deadline[0].title).slice(0, 90)} — last date ${String(deadline[0].apply_last).slice(0, 10)}. Apexia spotted it first.`;
    } else if (fresh?.length) {
      title = "⚡ Just published for WB aspirants";
      message = `${String(fresh[0].title).slice(0, 110)} — see it before the coaching crowds do.`;
    }
    const sent = await sendTo(dueSubs, { title, body: message, url, tag: "apexia-reengage" });
    return Response.json({ ok: true, mode, sent, due: dueSubs.length });
  }

  return new Response("unknown mode", { status: 400 });
}

function withCors(req: Request, response: Response): Response {
  const cors = corsHeadersForOrigin(req.headers.get("origin"));
  if (cors === null) return new Response("forbidden origin", { status: 403 });
  const headers = new Headers(response.headers);
  for (const [key, value] of Object.entries(cors)) headers.set(key, value);
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

Deno.serve(async (req) => {
  const origin = req.headers.get("origin");
  if (origin && corsHeadersForOrigin(origin) === null) return new Response("forbidden origin", { status: 403 });
  if (req.method === "OPTIONS") return withCors(req, new Response(null, { status: 204 }));
  const response = await handlePushRequest(req);
  return withCors(req, response);
});
