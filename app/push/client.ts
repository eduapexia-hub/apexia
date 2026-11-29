/* 🔔 Web Push (Step 531) — VAPID public key is safe in code (it is the PUBLIC
   half). The private half lives only in the Supabase secret VAPID_PRIVATE_KEY. */
import { resolvePushFunctionUrl } from "./endpoint";

export const VAPID_PUBLIC_KEY = "BCNHfnzcf5hUO5jiF70y76lzkuo0j-klvXP5zQBN_cnlzrliLR3XZYrcIuoHlqUgp6hZDms_5srAw8z6YtUY744";

/**
 * Build-time, environment-scoped endpoint. Missing, malformed or cross-project
 * configuration returns null and disables every browser request; never fall
 * back to the production Supabase URL.
 */
export const PUSH_FN = resolvePushFunctionUrl(
  process.env.NEXT_PUBLIC_PUSH_FUNCTION_URL,
  process.env.NEXT_PUBLIC_APEXIA_ENV,
);

export function urlB64ToUint8(base64: string): Uint8Array {
  const pad = "=".repeat((4 - (base64.length % 4)) % 4);
  const raw = atob((base64 + pad).replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from([...raw].map((c) => c.charCodeAt(0)));
}

/** Remove the server-side subscription first, then revoke it in this browser. */
export async function disablePushNotifications(): Promise<boolean> {
  if (!PUSH_FN || typeof window === "undefined" || !("serviceWorker" in navigator)) return false;
  try {
    const registration = await navigator.serviceWorker.ready;
    const subscription = await registration.pushManager.getSubscription();
    if (!subscription) return true;
    const response = await fetch(PUSH_FN, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode: "unsubscribe", subscription: subscription.toJSON() }),
    });
    if (!response.ok) return false;
    return await subscription.unsubscribe();
  } catch {
    return false;
  }
}
