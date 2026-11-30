import { parseSubscription, parseTargets, validEndpoint, validKey } from "../_shared/validation.ts";

Deno.test("accepts approved HTTPS push endpoints", () => {
  if (!validEndpoint("https://fcm.googleapis.com/fcm/send/" + "a".repeat(40))) throw new Error("valid FCM endpoint rejected");
  if (!validEndpoint("https://updates.push.services.mozilla.com/wpush/v2/" + "a".repeat(40))) throw new Error("valid Mozilla endpoint rejected");
});

Deno.test("rejects non-HTTPS, unapproved hosts and URL tricks", () => {
  const bad = [
    "http://fcm.googleapis.com/" + "a".repeat(40),
    "https://127.0.0.1/" + "a".repeat(40),
    "https://attacker.example/" + "a".repeat(40),
    "https://user:pass@fcm.googleapis.com/" + "a".repeat(40),
    "https://fcm.googleapis.com:8443/" + "a".repeat(40),
    "https://fcm.googleapis.com/" + "a".repeat(40) + "#fragment",
  ];
  for (const endpoint of bad) if (validEndpoint(endpoint)) throw new Error("unsafe endpoint accepted: " + endpoint);
});

Deno.test("validates key format and subscription shape", () => {
  if (!validKey("A".repeat(40))) throw new Error("valid key rejected");
  if (validKey("short") || validKey("bad+/key")) throw new Error("invalid key accepted");
  const valid = parseSubscription({ endpoint: "https://fcm.googleapis.com/" + "a".repeat(40), keys: { p256dh: "A".repeat(40), auth: "B".repeat(20) } });
  if (!valid) throw new Error("valid subscription rejected");
  if (parseSubscription({ endpoint: "https://attacker.example/" + "a".repeat(40), keys: { p256dh: "A".repeat(40), auth: "B".repeat(20) } })) throw new Error("unsafe subscription accepted");
});

Deno.test("bounds and validates target lists", () => {
  if (parseTargets(Array.from({ length: 13 }, (_, i) => "target" + i))) throw new Error("too many targets accepted");
  if (parseTargets(["ok", "has spaces"])) throw new Error("invalid target accepted");
  if (parseTargets(["ok", "ok"])?.length !== 1) throw new Error("duplicate target was not collapsed");
});
