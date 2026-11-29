"use client";
/* 🔔 One-tap phone alerts (Step 531). Browsers only allow push after the
   student taps "allow" — that is the law of the web, so we ask at a value
   moment with a clear promise. Subscribers also get the gentle 5-day win-back. */
import { useEffect, useState } from "react";
import { getPushFunctionUrl, VAPID_PUBLIC_KEY, urlB64ToUint8 } from "./client";
import { R018_PUSH_ENABLED } from "./config";
import { getProfile, profileTargets, getFollows } from "@/lib/student";

const DISMISS = "apexia-push-dismiss";

export default function PushSetup() {
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const pushFn = getPushFunctionUrl();
    if (!R018_PUSH_ENABLED || !pushFn) return;
    let t: ReturnType<typeof setTimeout>;
    try {
      if (!("Notification" in window) || !("serviceWorker" in navigator) || !("PushManager" in window)) return;
      if (Notification.permission === "granted") {
        // Send the browser's full subscription so the server can bind the
        // heartbeat to the stored endpoint and key material, not a bare URL.
        void (async () => {
          const reg = await navigator.serviceWorker.ready;
          const sub = await reg.pushManager.getSubscription();
          if (sub && pushFn) {
            await fetch(pushFn, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ mode: "heartbeat", subscription: sub.toJSON() }),
            });
          }
        })().catch(() => {});
        return;
      }
      if (Notification.permission === "denied") return;
      const dismissedAt = Number(localStorage.getItem(DISMISS) ?? 0);
      if (dismissedAt && Date.now() - dismissedAt < 10 * 864e5) return;
      t = setTimeout(() => setShow(true), 25000);
    } catch { /* unsupported device — silent */ }
    return () => clearTimeout(t);
  }, []);

  const enable = async () => {
    const pushFn = getPushFunctionUrl();
    if (!pushFn) { setShow(false); return; }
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
      } else {
        await sub.unsubscribe().catch(() => false);
        setShow(false);
      }
    } catch { setShow(false); }
    setBusy(false);
  };

  if (!R018_PUSH_ENABLED || !getPushFunctionUrl() || !show) return null;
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
