"use client";
/* 🔔 One-tap phone alerts (Step 531). Browsers only allow push after the
   student taps "allow" — that is the law of the web, so we ask at a value
   moment with a clear promise, never on first page load. Subscribers also
   get the gentle 5-day win-back if they drift away. */
import { useEffect, useState } from "react";
import { PUSH_FN, VAPID_PUBLIC_KEY, urlB64ToUint8 } from "@/lib/push";
import { getProfile, profileTargets, getFollows } from "@/lib/student";

const DISMISS = "apexia-push-dismiss";

export default function PushSetup() {
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    try {
      if (!("Notification" in window) || !("serviceWorker" in navigator) || !("PushManager" in window)) return;
      if (Notification.permission === "granted") {
        // heartbeat: keeps the 5-day re-engagement rule honest
        void (async () => {
          const reg = await navigator.serviceWorker.ready;
          const sub = await reg.pushManager.getSubscription();
          if (sub) {
            void fetch(PUSH_FN, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ mode: "heartbeat", endpoint: sub.endpoint, subscription: sub.toJSON() }),
            }).catch(() => {});
          }
        })().catch(() => {});
        return;
      }
      if (Notification.permission === "denied") return;
      // Owner's 10-day respect rule: a dismissed ask may return once per 10
      // days (never sooner, never nagging) — the only lawful way to win back
      // a visitor who has not subscribed yet.
      const dismissedAt = Number(localStorage.getItem(DISMISS) ?? 0);
      if (dismissedAt && Date.now() - dismissedAt < 10 * 864e5) return;
      t = setTimeout(() => setShow(true), 25000); // ask only after they have seen real value
    } catch { /* unsupported device — silent */ }
    return () => clearTimeout(t);
  }, []);

  const enable = async () => {
    setBusy(true);
    try {
      const perm = await Notification.requestPermission();
      if (perm !== "granted") { setShow(false); return; }
      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: urlB64ToUint8(VAPID_PUBLIC_KEY) as BufferSource });
      const targets = profileTargets(getProfile());
      const journeys = targets.length ? targets : getFollows();
      const res = await fetch(PUSH_FN, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "subscribe", subscription: sub.toJSON(), targets: journeys }),
      });
      if (res.ok) {
        setDone(true);
        setTimeout(() => setShow(false), 4000);
      } else setShow(false);
    } catch { setShow(false); }
    setBusy(false);
  };

  if (!show) return null;
  return (
    <div style={{ bottom: 156, zIndex: 9997 }} className="fixed right-4 max-w-[320px] rounded-[1.3rem] border border-[var(--color-gold)] bg-[#FFFDF5] p-4 shadow-[0_18px_40px_rgba(146,64,14,.35)]" role="dialog" aria-label="Turn on exam alerts">
      {done ? (
        <p className="font-black text-[var(--color-cocoa)]">🎉 You&apos;re in! Exam alerts will now reach your phone — first, always.</p>
      ) : (
        <>
          <p className="font-black text-[var(--color-cocoa)]">🔔 Never miss your exam&apos;s news</p>
          <p className="mt-1 text-[.85rem] font-medium">Free phone alerts the moment your exam publishes anything — even before email. Tap one and you land exactly on that update.</p>
          <div className="mt-3 flex gap-2">
            <button onClick={enable} disabled={busy} className="btn-gold flex-1 !min-h-[44px] !px-3 !text-[.85rem]">{busy ? "Turning on…" : "⚡ Turn On — Free"}</button>
            <button onClick={() => { try { localStorage.setItem(DISMISS, String(Date.now())); } catch {} setShow(false); }} className="btn-cream !min-h-[44px] !px-3 !text-[.85rem]">Later</button>
          </div>
        </>
      )}
    </div>
  );
}
