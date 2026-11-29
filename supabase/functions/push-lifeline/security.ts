export const MAX_PUSH_BODY_BYTES = 8 * 1024;
export const MAX_PUSH_TARGETS = 12;

export type PushSubscription = {
  endpoint: string;
  expirationTime: number | null;
  keys: { p256dh: string; auth: string };
};

export type ParsedPushBody =
  | { ok: true; value: Record<string, unknown> }
  | { ok: false; status: number; message: string };

const ALLOWED_PUSH_HOSTS = new Set([
  "fcm.googleapis.com",
  "updates.push.services.mozilla.com",
  "push.services.mozilla.com",
  "web.push.apple.com",
]);

export function isAllowedPushEndpoint(value: unknown): value is string {
  if (typeof value !== "string" || value.length < 20 || value.length > 2048) return false;
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase();
    const hostAllowed = ALLOWED_PUSH_HOSTS.has(host) || host.endsWith(".notify.windows.com");
    return url.protocol === "https:" &&
      hostAllowed &&
      !url.username &&
      !url.password &&
      (url.port === "" || url.port === "443") &&
      !url.hash;
  } catch {
    return false;
  }
}

export function normalizePushSubscription(value: unknown): PushSubscription | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const candidate = value as Record<string, unknown>;
  if (!isAllowedPushEndpoint(candidate.endpoint)) return null;
  const keys = candidate.keys;
  if (!keys || typeof keys !== "object" || Array.isArray(keys)) return null;
  const keyRecord = keys as Record<string, unknown>;
  if (typeof keyRecord.p256dh !== "string" || keyRecord.p256dh.length < 32 || keyRecord.p256dh.length > 256 || !/^[A-Za-z0-9_-]+$/.test(keyRecord.p256dh)) return null;
  if (typeof keyRecord.auth !== "string" || keyRecord.auth.length < 16 || keyRecord.auth.length > 256 || !/^[A-Za-z0-9_-]+$/.test(keyRecord.auth)) return null;
  const expirationTime = candidate.expirationTime;
  if (expirationTime !== undefined && expirationTime !== null &&
      (typeof expirationTime !== "number" || !Number.isFinite(expirationTime) || expirationTime <= 0)) return null;
  return {
    endpoint: candidate.endpoint,
    expirationTime: typeof expirationTime === "number" ? expirationTime : null,
    keys: { p256dh: keyRecord.p256dh, auth: keyRecord.auth },
  };
}

export function normalizePushTargets(value: unknown): string[] | null {
  if (value === undefined || value === null) return [];
  if (!Array.isArray(value) || value.length > MAX_PUSH_TARGETS) return null;
  const targets: string[] = [];
  for (const raw of value) {
    if (typeof raw !== "string") return null;
    if (/[\u0000-\u001f\u007f]/.test(raw)) return null;
    const target = raw.trim().replace(/\s+/g, " ");
    if (!target || target.length > 80) return null;
    if (!/^[a-z0-9][a-z0-9 _()./&+-]{0,79}$/i.test(target)) return null;
    if (!targets.some((existing) => existing.toLowerCase() === target.toLowerCase())) targets.push(target);
  }
  return targets;
}

export async function parsePushRequest(req: Request): Promise<ParsedPushBody> {
  if (req.method !== "POST") return { ok: false, status: 405, message: "method not allowed" };
  const contentType = req.headers.get("content-type") ?? "";
  if (!/^application\/json(?:\s*;|$)/i.test(contentType)) {
    return { ok: false, status: 415, message: "application/json required" };
  }
  const declaredLength = req.headers.get("content-length");
  if (declaredLength !== null) {
    const length = Number(declaredLength);
    if (!Number.isSafeInteger(length) || length < 0) return { ok: false, status: 400, message: "invalid content length" };
    if (length > MAX_PUSH_BODY_BYTES) return { ok: false, status: 413, message: "request too large" };
  }
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  let reader: ReadableStreamDefaultReader<Uint8Array> | null = null;
  try {
    if (!req.body) return { ok: false, status: 400, message: "invalid request body" };
    reader = req.body.getReader();
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;
      // Enforce the cap while streaming; never buffer more than the accepted
      // request budget, even when Content-Length is absent or inaccurate.
      if (value.byteLength > MAX_PUSH_BODY_BYTES - totalBytes) {
        try {
          await reader.cancel("request too large");
        } catch {
          // The size rejection remains authoritative if the producer errors on cancellation.
        }
        return { ok: false, status: 413, message: "request too large" };
      }
      chunks.push(value);
      totalBytes += value.byteLength;
    }
  } catch {
    return { ok: false, status: 400, message: "invalid request body" };
  } finally {
    try {
      reader?.releaseLock();
    } catch {
      // A cancelled/errored stream may already have released its reader.
    }
  }
  const bytes = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
  } catch {
    return { ok: false, status: 400, message: "invalid JSON" };
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return { ok: false, status: 400, message: "JSON object required" };
  }
  return { ok: true, value: parsed as Record<string, unknown> };
}

export function getTrustedClientIp(req: Request): string | null {
  const value = req.headers.get("cf-connecting-ip")?.trim();
  if (!value || value.length > 64 || /[\s,\u0000-\u001f]/.test(value)) return null;
  return value;
}


export type PublicPushMode = "subscribe" | "heartbeat" | "unsubscribe";
export type ConsumeRateLimit = (
  bucketKey: string,
  maxRequests: number,
  windowSeconds: number,
) => Promise<{ data: unknown; error: unknown | null }>;

/**
 * Apply both the shared and operation-specific public buckets. The injected
 * RPC keeps the fail-closed behavior independently testable without a live DB.
 */
export async function enforcePublicRateLimit(
  req: Request,
  mode: PublicPushMode,
  consume: ConsumeRateLimit,
): Promise<Response | null> {
  const ip = getTrustedClientIp(req);
  if (!ip) return new Response("client address unavailable", { status: 503 });
  const ipHash = await sha256Hex(ip);
  const limits = [
    { suffix: "all", max: 120 },
    { suffix: mode, max: mode === "heartbeat" ? 60 : 5 },
  ];
  for (const limit of limits) {
    const bucket = await sha256Hex(`${ipHash}|${limit.suffix}`);
    let result: { data: unknown; error: unknown | null };
    try {
      result = await consume(bucket, limit.max, 600);
    } catch {
      return new Response("temporarily unavailable", { status: 503 });
    }
    if (result.error) return new Response("temporarily unavailable", { status: 503 });
    if (result.data !== true) return new Response("rate limit exceeded", { status: 429 });
  }
  return null;
}

export async function sha256Hex(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export function sameSubscriptionKeys(a: PushSubscription, b: PushSubscription): boolean {
  return a.endpoint === b.endpoint && a.keys.p256dh === b.keys.p256dh && a.keys.auth === b.keys.auth;
}

export const PUSH_APP_ORIGINS = {
  production: "https://apexiawb.pages.dev",
  validation: "https://senior-b2f-r018-hardening-20.apexiawb.pages.dev",
} as const;

export type PushAppEnvironment = keyof typeof PUSH_APP_ORIGINS;
export const PUBLIC_APP_ORIGIN = PUSH_APP_ORIGINS.production;

/**
 * Require an exact environment/origin pair. A validation function must never
 * emit production-site links or grant CORS to the production website.
 */
export function resolvePushAppOrigin(
  configuredOrigin: string | undefined | null,
  environment: string | undefined | null,
): string | null {
  if (environment !== "production" && environment !== "validation") return null;
  if (!configuredOrigin || configuredOrigin !== PUSH_APP_ORIGINS[environment]) return null;
  return configuredOrigin;
}

export function corsHeadersForOrigin(
  origin: string | null,
  allowedOrigin: string | null = PUBLIC_APP_ORIGIN,
): Record<string, string> | null {
  if (!origin) return {};
  if (!allowedOrigin || origin !== allowedOrigin) return null;
  return {
    "Access-Control-Allow-Origin": allowedOrigin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Vary": "Origin",
  };
}
