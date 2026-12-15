"use client";
/* 🔔 One-tap phone alerts (Step 531).
   Push subscription/heartbeat is an operation-specific service, not a proxy for
   page connectivity. Report its own failures and never claim a silent success. */
import { useEffect, useRef, useState } from "react";
import { PUSH_FN, VAPID_PUBLIC_KEY, urlB64ToUint8 } from "@/lib/push";
import { getProfile, profileTargets, getFollows } from "@/lib/student";

const DISMISS = "apexia-push-dismiss";

async function postPush(payload: Record<string, unknown>) {
  const response = await fetch(PUSH_FN, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) throw new Error("Push service request failed");
}

export default function PushSetup() {
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [status, setStatus] = useState("");
  const [heartbeatIssue, setHeartbeatIssue] = useState(false);
  const [heartbeatBusy, setHeartbeatBusy] = useState(false);
  const [manageAvailable, setManageAvailable] = useState(false);
  const [manageOpen, setManageOpen] = useState(false);
  const [removeBusy, setRemoveBusy] = useState(false);
  const [manageStatus, setManageStatus] = useState("");
  const [subscriptionRemoved, setSubscriptionRemoved] = useState(false);
  const heartbeatRef = useRef(false);
  const enableRef = useRef(false);
  const removeRef = useRef(false);

  const retryHeartbeat = async () => {
    if (heartbeatRef.current) return;
    heartbeatRef.current = true;
    setHeartbeatBusy(true);
    try {
      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.getSubscription();
      if (!sub) throw new Error("No active push subscription");
      await postPush({ mode: "heartbeat", endpoint: sub.endpoint, subscription: sub.toJSON() });
      setHeartbeatIssue(false);
    } catch {
      setHeartbeatIssue(true);
    } finally {
      heartbeatRef.current = false;
      setHeartbeatBusy(false);
    }
  };

  useEffect(() => {
    let active = true;
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      if (!("Notification" in window) || !("serviceWorker" in navigator) || !("PushManager" in window)) return;
      if (Notification.permission === "granted") {
        // Heartbeat status is tracked separately from navigator.onLine/page connectivity.
        void (async () => {
          try {
            const reg = await navigator.serviceWorker.ready;
            const sub = await reg.pushManager.getSubscription();
            if (!sub) { if (active) setShow(true); return; }
            if (active) setManageAvailable(true);
            await postPush({ mode: "heartbeat", endpoint: sub.endpoint, subscription: sub.toJSON() });
            if (active) setHeartbeatIssue(false);
          } catch {
            if (active) setHeartbeatIssue(true);
          }
        })();
        return () => { active = false; };
      }
      if (Notification.permission === "denied") return;
      const dismissedAt = Number(localStorage.getItem(DISMISS) ?? 0);
      if (dismissedAt && Date.now() - dismissedAt < 10 * 864e5) return;
      timer = setTimeout(() => { if (active) setShow(true); }, 25000);
    } catch {
      // Unsupported or unavailable browser capability; do not misreport as a network failure.
    }
    return () => { active = false; if (timer) clearTimeout(timer); };
  }, []);

  const removeSubscription = async () => {
    if (removeRef.current) return;
    removeRef.current = true;
    setRemoveBusy(true);
    setManageStatus("");
    try {
      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.getSubscription();
      if (!sub) {
        setManageAvailable(false);
        setManageStatus("No active browser subscription was found.");
        return;
      }
      // Remove the server-side registry record first. If this fails, retain the
      // browser subscription so the user can safely retry the same operation.
      await postPush({ mode: "unsubscribe", endpoint: sub.endpoint, subscription: sub.toJSON() });
      const browserRemoved = await sub.unsubscribe();
      setManageAvailable(false);
      setSubscriptionRemoved(true);
      setManageStatus(browserRemoved
        ? "This browser's push subscription has been removed from Apexia and this browser."
        : "Apexia's registry entry was removed. The browser reports that the subscription was already inactive.");
    } catch {
      setManageStatus("Apexia could not confirm removal. The browser subscription was kept where possible; please retry.");
    } finally {
      removeRef.current = false;
      setRemoveBusy(false);
    }
  };

  const enable = async () => {
    if (enableRef.current) return;
    enableRef.current = true;
    setBusy(true);
    setStatus("");
    setManageStatus("");
    try {
      if (!("Notification" in window) || !("serviceWorker" in navigator) || !("PushManager" in window)) {
        setStatus("Push alerts are not supported by this browser.");
        return;
      }
      const permission = Notification.permission === "granted"
        ? "granted"
        : await Notification.requestPermission();
      if (permission !== "granted") {
        setStatus("Browser notification permission was not granted. You can change it in this site's browser settings.");
        return;
      }
      const reg = await navigator.serviceWorker.ready;
      // Reuse an existing browser subscription after a failed server registration;
      // calling subscribe() again can otherwise fail with an existing subscription.
      const existing = await reg.pushManager.getSubscription();
      const sub = existing ?? await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlB64ToUint8(VAPID_PUBLIC_KEY) as BufferSource,
      });
      const targets = profileTargets(getProfile());
      const journeys = targets.length ? targets : getFollows();
      await postPush({ mode: "subscribe", subscription: sub.toJSON(), targets: journeys });
      setManageAvailable(true);
      setSubscriptionRemoved(false);
      setDone(true);
      setStatus("");
      setTimeout(() => setShow(false), 4000);
    } catch {
      setStatus("Apexia could not complete push-alert setup. Your page connectivity is separate from this alert-service result. Please retry; your selected exams and other page state are unchanged.");
    } finally {
      enableRef.current = false;
      setBusy(false);
    }
  };

  return (
    <>
      {heartbeatIssue && (
        <div className="fixed bottom-4 right-4 z-[9997] max-w-[320px] rounded-2xl border border-[var(--color-gold)] bg-[#FFFDF5] p-4 shadow-lg" role="status" aria-live="polite" aria-atomic="true">
          <p className="font-black text-[var(--color-cocoa)]">Exam-alert check could not be confirmed.</p>
          <p className="mt-1 text-sm">This affects push-alert registration only; it does not indicate whether the rest of Apexia is online.</p>
          <div className="mt-3 flex gap-2">
            <button type="button" onClick={retryHeartbeat} disabled={heartbeatBusy} className="btn-gold min-h-[44px] flex-1">{heartbeatBusy ? "Checking…" : "Retry alert check"}</button>
            <button type="button" onClick={() => setHeartbeatIssue(false)} className="btn-cream min-h-[44px]">Dismiss</button>
          </div>
        </div>
      )}
      {(manageAvailable || subscriptionRemoved) && !manageOpen && (
        <button type="button" onClick={() => { setManageStatus(""); setManageOpen(true); }} className="fixed bottom-4 left-4 z-[9997] rounded-xl border border-[var(--color-gold)] bg-[#FFFDF5] px-4 py-3 text-sm font-bold text-[var(--color-cocoa)] shadow-lg">
          {manageAvailable ? "Manage browser alerts" : "Register browser alerts"}
        </button>
      )}
      {manageOpen && (
        <div className="fixed bottom-4 left-4 z-[9998] max-w-[320px] rounded-2xl border border-[var(--color-gold)] bg-[#FFFDF5] p-4 shadow-xl" role="dialog" aria-label="Manage browser exam-alert registration">
          <p className="font-black text-[var(--color-cocoa)]">Browser alert registration</p>
          <p className="mt-1 text-sm">{manageAvailable ? "This browser has a registered push subscription. Apexia has scheduled push processing, but delivery to this browser is not verified or guaranteed. Do not rely on alerts for deadlines. Use Remove browser to request server-side removal; if the service cannot confirm it, the browser subscription is kept so you can retry." : "This browser’s previous push subscription was removed. Scheduled processing may occur, but delivery to a new subscription is not verified or guaranteed. Do not rely on alerts for deadlines."}</p>
          {manageStatus && <p className="mt-3 text-sm font-semibold" role="status" aria-live="polite">{manageStatus}</p>}
          <div className="mt-3 flex gap-2">
            {manageAvailable ? (
              <button type="button" onClick={removeSubscription} disabled={removeBusy} className="btn-gold min-h-[44px] flex-1 !px-3 !text-sm">{removeBusy ? "Removing…" : "Remove browser"}</button>
            ) : subscriptionRemoved ? (
              <button type="button" onClick={enable} disabled={busy} className="btn-gold min-h-[44px] flex-1 !px-3 !text-sm">{busy ? "Registering…" : "Register again"}</button>
            ) : null}
            <button type="button" onClick={() => setManageOpen(false)} className="btn-cream min-h-[44px] !px-3 !text-sm">Close</button>
          </div>
        </div>
      )}
      {show && (
        <div style={{ bottom: 156, zIndex: 9997 }} className="fixed right-4 max-w-[320px] rounded-[1.3rem] border border-[var(--color-gold)] bg-[#FFFDF5] p-4 shadow-[0_18px_40px_rgba(146,64,14,.35)]" role="dialog" aria-label="Turn on exam alerts" aria-describedby="push-setup-status">
          {done ? (
            <p className="font-black text-[var(--color-cocoa)]" role="status" aria-live="polite">🎉 Browser push subscription registered. Scheduled processing does not guarantee delivery to this browser; check official notices directly.</p>
          ) : (
            <>
              <p className="font-black text-[var(--color-cocoa)]">🔔 Register this browser for future exam alerts</p>
              <p className="mt-1 text-[.85rem] font-medium">Apexia can register this browser for push notifications. Scheduled push processing exists, but delivery to this browser is not verified or guaranteed. Registering stores the subscription; it does not itself send a notification. Do not rely on alerts for deadlines; check official notices directly.</p>
              {status && <p id="push-setup-status" className="mt-3 text-sm font-semibold" role="alert">{status}</p>}
              <div className="mt-3 flex gap-2">
                <button type="button" onClick={enable} disabled={busy} className="btn-gold flex-1 !min-h-[44px] !px-3 !text-[.85rem]">{busy ? "Setting up…" : status ? "Retry setup" : "Register browser"}</button>
                <button type="button" onClick={() => { try { localStorage.setItem(DISMISS, String(Date.now())); } catch {} setShow(false); }} className="btn-cream !min-h-[44px] !px-3 !text-[.85rem]">Later</button>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}
