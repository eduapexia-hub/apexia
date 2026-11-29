/* 🔔 Web Push (Step 531) — VAPID public key is safe in code (it is the PUBLIC
   half). The private half lives only in the Supabase secret VAPID_PRIVATE_KEY. */
import { getPushFunctionUrl } from "./endpoint";
export { getPushFunctionUrl };

export const VAPID_PUBLIC_KEY = "BJffTsg7bi5sMk0rMGOvVKAMAdpr9iXSAbkJGTj0WNt0UbzJgF9_gg7lHft86N-MMwrlbNH_FUWYNeDvEJWxJvo";

/**
 * Resolve on demand so the browser's actual origin is checked as well as the
 * explicit build-time environment. Never fall back to the production URL.
 */

export function urlB64ToUint8(base64: string): Uint8Array {
  const pad = "=".repeat((4 - (base64.length % 4)) % 4);
  const raw = atob((base64 + pad).replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from([...raw].map((c) => c.charCodeAt(0)));
}

/** Remove the server-side subscription first, then revoke it in this browser. */
export async function disablePushNotifications(): Promise<boolean> {
  const pushFn = getPushFunctionUrl();
  if (!pushFn || typeof window === "undefined" || !("serviceWorker" in navigator)) return false;
  try {
    const registration = await navigator.serviceWorker.ready;
    const subscription = await registration.pushManager.getSubscription();
    if (!subscription) return true;
    const response = await fetch(pushFn, {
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
