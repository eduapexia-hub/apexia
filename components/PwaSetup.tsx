"use client";
import { useEffect, useState } from "react";

/* Step 212 PWA: registers the service worker, shows a golden install pill
   (Android beforeinstallprompt) and a warm offline notice. No black, no blue. */
export default function PwaSetup() {
  const [deferred, setDeferred] = useState<any>(null);
  const [dismissed, setDismissed] = useState(false);
  const [offline, setOffline] = useState(false);
  const [updateReady, setUpdateReady] = useState(false);
  const [updateActive, setUpdateActive] = useState(false);
  const [updateFailed, setUpdateFailed] = useState(false);

  useEffect(() => {
    let active = true;
    let registration: ServiceWorkerRegistration | null = null;
    let installing: ServiceWorker | null = null;
    const onPrompt = (e: any) => { e.preventDefault(); setDeferred(e); };
    const onOnline = () => setOffline(false);
    const onOffline = () => setOffline(true);
    const onControllerChange = () => { setUpdateReady(false); setUpdateFailed(false); setUpdateActive(true); };
    const onInstallingState = () => {
      if (installing?.state === "installed" && navigator.serviceWorker.controller) setUpdateReady(true);
      if (installing?.state === "redundant") setUpdateFailed(true);
    };
    const onUpdateFound = () => {
      if (!registration) return;
      setUpdateFailed(false);
      installing = registration.installing;
      installing?.addEventListener("statechange", onInstallingState);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    setOffline(!navigator.onLine);
    try { setDismissed(localStorage.getItem("apexia-pwa-dismiss") === "1"); } catch {}
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.addEventListener("controllerchange", onControllerChange);
      navigator.serviceWorker.register("/sw.js").then((reg) => {
        if (!active) return;
        registration = reg;
        if (reg.waiting && navigator.serviceWorker.controller) setUpdateReady(true);
        reg.addEventListener("updatefound", onUpdateFound);
        if (reg.installing) {
          installing = reg.installing;
          installing.addEventListener("statechange", onInstallingState);
          onInstallingState();
        }
      }).catch(() => {});
    }
    return () => {
      active = false;
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
      if ("serviceWorker" in navigator) navigator.serviceWorker.removeEventListener("controllerchange", onControllerChange);
      registration?.removeEventListener("updatefound", onUpdateFound);
      installing?.removeEventListener("statechange", onInstallingState);
    };
  }, []);

  const install = async () => {
    if (!deferred) return;
    deferred.prompt();
    try { await deferred.userChoice; } catch {}
    setDeferred(null);
  };
  const reloadForUpdate = () => window.location.reload();
  const dismiss = () => {
    setDismissed(true);
    try { localStorage.setItem("apexia-pwa-dismiss", "1"); } catch {}
  };

  return (
    <>
      {offline && (
        <div role="status" aria-live="polite" aria-atomic="true" style={{ position: "fixed", top: 8, left: "50%", transform: "translateX(-50%)", zIndex: 9999, background: "linear-gradient(135deg,#FFF3C4,#FFD54F)", color: "#7A4d00", border: "2px solid #E8A100", borderRadius: 16, padding: "8px 14px", fontSize: 13, fontWeight: 700, boxShadow: "0 4px 14px rgba(180,120,0,.35)", width: "max-content", maxWidth: "92vw", whiteSpace: "normal", textAlign: "center" }}>
          📴 Your browser reports that you’re offline. Live requests may fail; no offline content is guaranteed.
        </div>
      )}
      {updateReady && (
        <div role="status" aria-live="polite" aria-atomic="true" style={{ position: "fixed", top: offline ? 64 : 8, left: "50%", transform: "translateX(-50%)", zIndex: 9998, background: "#FFFDF5", color: "#6D4C00", border: "2px solid #E8A100", borderRadius: 16, padding: "10px 14px", fontSize: 13, fontWeight: 700, boxShadow: "0 4px 14px rgba(180,120,0,.25)", width: "max-content", maxWidth: "92vw", whiteSpace: "normal", textAlign: "center" }}>
          <p>An Apexia update is waiting. Save unfinished work and close other Apexia tabs, then reload this page so the browser can activate the update. Activation is browser-controlled; this action does not force it.</p>
          <button type="button" onClick={reloadForUpdate} style={{ marginTop: 8, background: "linear-gradient(180deg,#FFF8E1,#FFB300)", color: "#6D4C00", border: "2px solid #B28700", borderRadius: 999, padding: "6px 14px", fontWeight: 900, cursor: "pointer" }}>Reload page</button>
        </div>
      )}
      {updateFailed && !updateReady && <div role="status" aria-live="polite" style={{ position: "fixed", top: offline ? 64 : 8, left: "50%", transform: "translateX(-50%)", zIndex: 9998, background: "#FFFDF5", color: "#6D4C00", border: "1px solid #E8A100", borderRadius: 12, padding: "8px 12px", fontSize: 12, fontWeight: 700, maxWidth: "92vw", textAlign: "center" }}>The update could not be installed. This version remains available; you can keep working and check again later.</div>}
      {updateActive && !updateReady && <div role="status" aria-live="polite" style={{ position: "fixed", top: offline ? 64 : 8, left: "50%", transform: "translateX(-50%)", zIndex: 9998, background: "#FFFDF5", color: "#6D4C00", border: "1px solid #E8A100", borderRadius: 12, padding: "8px 12px", fontSize: 12, fontWeight: 700, maxWidth: "92vw", textAlign: "center" }}>The updated version is now active in this tab. Refresh visible content when it is safe to do so.</div>}
      {deferred && !dismissed && (
        <div style={{ position: "fixed", bottom: 92, left: "50%", transform: "translateX(-50%)", zIndex: 9998, display: "flex", gap: 8, alignItems: "center", background: "linear-gradient(135deg,#FFE082,#FFC400)", color: "#6D4C00", border: "2px solid #E8A100", borderRadius: 999, padding: "8px 10px 8px 16px", boxShadow: "0 8px 24px rgba(180,120,0,.45)", maxWidth: "92vw" }}>
          <span style={{ fontSize: 13, fontWeight: 800, whiteSpace: "nowrap" }}>📲 Install Apexia — 50,000+ questions free</span>
          <button onClick={install} style={{ background: "linear-gradient(180deg,#FFF8E1,#FFB300)", color: "#6D4C00", border: "2px solid #B28700", borderRadius: 999, padding: "6px 14px", fontWeight: 900, fontSize: 13, cursor: "pointer", boxShadow: "0 3px 0 #B28700" }}>Install</button>
          <button onClick={dismiss} aria-label="Dismiss" style={{ background: "transparent", border: "none", color: "#6D4C00", fontSize: 16, cursor: "pointer", padding: "2px 6px" }}>✕</button>
        </div>
      )}
    </>
  );
}
