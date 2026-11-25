/* 🔔 Web Push (Step 531) — VAPID public key is safe in code (it is the PUBLIC
   half). The private half lives only in the Supabase secret VAPID_PRIVATE_KEY. */
export const VAPID_PUBLIC_KEY = "BCNHfnzcf5hUO5jiF70y76lzkuo0j-klvXP5zQBN_cnlzrliLR3XZYrcIuoHlqUgp6hZDms_5srAw8z6YtUY744";
export const PUSH_FN = "https://grpljrehqhauydoxvgwx.supabase.co/functions/v1/push-lifeline";

export function urlB64ToUint8(base64: string): Uint8Array {
  const pad = "=".repeat((4 - (base64.length % 4)) % 4);
  const raw = atob((base64 + pad).replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from([...raw].map((c) => c.charCodeAt(0)));
}
