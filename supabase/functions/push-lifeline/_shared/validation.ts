export type PushSubscription = { endpoint: string; keys: { p256dh: string; auth: string } };

const ALLOWED_HOSTS = new Set([
  "fcm.googleapis.com",
  "updates.push.services.mozilla.com",
  "web.push.apple.com",
]);

export function validEndpoint(value: unknown): value is string {
  if (typeof value !== "string" || value.length < 32 || value.length > 2048) return false;
  try {
    const u = new URL(value);
    const host = u.hostname.toLowerCase();
    return u.protocol === "https:" && !u.username && !u.password && !u.port &&
      !u.hash && (ALLOWED_HOSTS.has(host) || host.endsWith(".notify.windows.com"));
  } catch { return false; }
}

export function validKey(value: unknown): value is string {
  return typeof value === "string" && value.length >= 16 && value.length <= 200 &&
    /^[A-Za-z0-9_-]+$/.test(value);
}

export function parseSubscription(value: unknown): PushSubscription | null {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  const v = value as Record<string, unknown>;
  if (!validEndpoint(v.endpoint) || typeof v.keys !== "object" || v.keys === null || Array.isArray(v.keys)) return null;
  const keys = v.keys as Record<string, unknown>;
  if (!validKey(keys.p256dh) || !validKey(keys.auth)) return null;
  return { endpoint: v.endpoint, keys: { p256dh: keys.p256dh, auth: keys.auth } };
}

export function parseTargets(value: unknown): string[] | null {
  if (value === undefined || value === null) return [];
  if (!Array.isArray(value) || value.length > 12) return null;
  const out: string[] = [];
  for (const item of value) {
    if (typeof item !== "string" || item.length > 64 || !/^[a-z0-9][a-z0-9._-]{0,63}$/i.test(item)) return null;
    if (!out.includes(item)) out.push(item);
  }
  return out;
}

export function sameSubscriptionKeys(stored: unknown, incoming: PushSubscription): boolean {
  if (typeof stored !== "object" || stored === null || Array.isArray(stored)) return false;
  const s = stored as Record<string, unknown>;
  if (typeof s.keys !== "object" || s.keys === null || Array.isArray(s.keys)) return false;
  const keys = s.keys as Record<string, unknown>;
  return keys.p256dh === incoming.keys.p256dh && keys.auth === incoming.keys.auth;
}
