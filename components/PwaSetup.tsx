"use client";
import { useEffect, useRef, useState } from "react";

/* Step 212 PWA: registers the service worker, shows a golden install pill
   and a warm offline notice. Offline fallback is limited to previously saved,
   signed and integrity-checked public resources; live services and update
   activation remain network/browser controlled. */
export default function PwaSetup() {
  const [deferred, setDeferred] = useState<any>(null);
  const [dismissed, setDismissed] = useState(false);
  const [offline, setOffline] = useState(false);
  const [offlineContentStatus, setOfflineContentStatus] = useState<{ state: string; checkedAt: number; kind: string } | null>(null);
  const [updateReady, setUpdateReady] = useState(false);
  const [updateActive, setUpdateActive] = useState(false);
  const [updateFailed, setUpdateFailed] = useState(false);
  const [registrationError, setRegistrationError] = useState(false);
  const [registrationRetry, setRegistrationRetry] = useState(0);
  const [updateBusy, setUpdateBusy] = useState(false);
  const [installError, setInstallError] = useState(false);
  const [statusStackHeight, setStatusStackHeight] = useState(0);
  const statusStackRef = useRef<HTMLDivElement | null>(null);
  const registrationRef = useRef<ServiceWorkerRegistration | null>(null);
  const updateRef = useRef(false);

  useEffect(() => {
    let active = true;
    let registration: ServiceWorkerRegistration | null = null;
    let installing: ServiceWorker | null = null;
    const onPrompt = (e: any) => { e.preventDefault(); setDeferred(e); setInstallError(false); };
    const onOnline = () => { setOffline(false); setOfflineContentStatus(null); };
    const onOffline = () => setOffline(true);
    const onWorkerMessage = (event: MessageEvent) => {
      const data = event.data;
      if (data?.type === "APEXIA_OFFLINE_CONTENT" && Number.isFinite(data.checkedAt)) {
        setOfflineContentStatus({ state: String(data.state || "saved"), checkedAt: Number(data.checkedAt), kind: String(data.kind || "public content") });
      }
    };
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
      navigator.serviceWorker.addEventListener("message", onWorkerMessage);
      navigator.serviceWorker.register("/sw.js").then((reg) => {
        if (!active) return;
        registration = reg;
        registrationRef.current = reg;
        setRegistrationError(false);
        if (reg.waiting && navigator.serviceWorker.controller) setUpdateReady(true);
        reg.addEventListener("updatefound", onUpdateFound);
        if (reg.installing) {
          installing = reg.installing;
          installing.addEventListener("statechange", onInstallingState);
          onInstallingState();
        }
      }).catch(() => { if (active) setRegistrationError(true); });
    }
    return () => {
      active = false;
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
      if ("serviceWorker" in navigator) {
        navigator.serviceWorker.removeEventListener("controllerchange", onControllerChange);
        navigator.serviceWorker.removeEventListener("message", onWorkerMessage);
      }
      registration?.removeEventListener("updatefound", onUpdateFound);
      installing?.removeEventListener("statechange", onInstallingState);
      if (registrationRef.current === registration) registrationRef.current = null;
    };
  }, [registrationRetry]);

  const install = async () => {
    if (!deferred) return;
    setInstallError(false);
    try {
      await deferred.prompt();
      await deferred.userChoice;
      setDeferred(null);
    } catch {
      setInstallError(true);
    }
  };

  const retryUpdate = async () => {
    if (updateRef.current) return;
    updateRef.current = true;
    setUpdateBusy(true);
    try {
      const reg = registrationRef.current ?? await navigator.serviceWorker.register("/sw.js");
      registrationRef.current = reg;
      await reg.update();
      setRegistrationError(false);
      // update() only completes a check; updatefound/installed/controllerchange
      // are the evidence that an update actually progressed. Keep failure visible otherwise.
    } catch {
      setUpdateFailed(true);
    } finally {
      updateRef.current = false;
      setUpdateBusy(false);
    }
  };

  const reloadForUpdate = () => window.location.reload();
  const dismiss = () => {
    setDismissed(true);
    try { localStorage.setItem("apexia-pwa-dismiss", "1"); } catch {}
  };

  // Measure dynamic banner heights (zoom, wrapping, text scaling) instead of guessed top offsets.
  const hasStatusNotice = offline || registrationError || updateReady || updateFailed || updateActive;
  useEffect(() => {
    const node = statusStackRef.current;
    if (!node || !hasStatusNotice) { setStatusStackHeight(0); return; }
    const measure = () => setStatusStackHeight(node.getBoundingClientRect().height);
    measure();
    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(measure);
      observer.observe(node);
      window.addEventListener("resize", measure);
      return () => { observer.disconnect(); window.removeEventListener("resize", measure); };
    }
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [hasStatusNotice, offline, registrationError, updateReady, updateFailed, updateActive]);

  return (
    <>
      {hasStatusNotice && <div ref={statusStackRef} style={{ position: "fixed", top: "max(8px, env(safe-area-inset-top, 0px))", left: 0, right: 0, zIndex: 9999, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, padding: "0 8px", boxSizing: "border-box", pointerEvents: "none" }}>
      {offline && (
        <div role="status" aria-live="polite" aria-atomic="true" style={{ pointerEvents: "auto", background: "linear-gradient(135deg,#FFF3C4,#FFD54F)", color: "#7A4d00", border: "2px solid #E8A100", borderRadius: 16, padding: "8px 14px", fontSize: 13, fontWeight: 700, boxShadow: "0 4px 14px rgba(180,120,0,.35)", width: "max-content", maxWidth: "100%", boxSizing: "border-box", whiteSpace: "normal", overflowWrap: "anywhere", textAlign: "center" }}>
          📴 You’re offline. Previously saved, integrity-checked public pages, lessons and seed mocks may be available on this device; live services and unsaved content need a connection.
        </div>
      )}
      {offline && offlineContentStatus && (
        <div role="status" aria-live="polite" aria-atomic="true" style={{ pointerEvents: "auto", background: "#FFFDF5", color: "#6D4C00", border: "1px solid #B28700", borderRadius: 12, padding: "7px 12px", fontSize: 12, fontWeight: 700, width: "max-content", maxWidth: "100%", boxSizing: "border-box", textAlign: "center" }}>
          {offlineContentStatus.state === "stale" ? "Stale saved content" : "Saved public content"} · Last checked {new Date(offlineContentStatus.checkedAt).toLocaleDateString()}
        </div>
      )}
      {registrationError && (
        <div role="region" aria-label="Service worker update status" aria-live="polite" aria-atomic="true" style={{ pointerEvents: "auto", background: "#FFFDF5", color: "#6D4C00", border: "1px solid #E8A100", borderRadius: 12, padding: "8px 12px", fontSize: 12, fontWeight: 700, width: "max-content", maxWidth: "100%", boxSizing: "border-box", overflowWrap: "anywhere", textAlign: "center" }}>
          <p>Apexia could not register its update manager. This does not affect whether the page or live services are reachable.</p>
          <button type="button" onClick={() => setRegistrationRetry((n) => n + 1)} style={{ marginTop: 8, border: "1px solid #B28700", borderRadius: 999, padding: "6px 12px", fontWeight: 900 }}>Retry update check</button>
        </div>
      )}
      {updateReady && (
        <div role="region" aria-label="Apexia update ready" aria-live="polite" aria-atomic="true" style={{ pointerEvents: "auto", background: "#FFFDF5", color: "#6D4C00", border: "2px solid #E8A100", borderRadius: 16, padding: "10px 14px", fontSize: 13, fontWeight: 700, boxShadow: "0 4px 14px rgba(180,120,0,.25)", width: "max-content", maxWidth: "100%", boxSizing: "border-box", whiteSpace: "normal", overflowWrap: "anywhere", textAlign: "center" }}>
          <p>An Apexia update is waiting. Save unfinished work and close other Apexia tabs, then reload this page so the browser can activate the update. Activation is browser-controlled; this action does not force it.</p>
          <button type="button" onClick={reloadForUpdate} style={{ marginTop: 8, background: "linear-gradient(180deg,#FFF8E1,#FFB300)", color: "#6D4C00", border: "2px solid #B28700", borderRadius: 999, padding: "6px 14px", fontWeight: 900, cursor: "pointer" }}>Reload page</button>
        </div>
      )}
      {updateFailed && !updateReady && (
        <div role="region" aria-label="Apexia update failure" aria-live="polite" aria-atomic="true" style={{ pointerEvents: "auto", background: "#FFFDF5", color: "#6D4C00", border: "1px solid #E8A100", borderRadius: 12, padding: "8px 12px", fontSize: 12, fontWeight: 700, width: "max-content", maxWidth: "100%", boxSizing: "border-box", overflowWrap: "anywhere", textAlign: "center" }}>
          <p>The browser could not complete the service-worker update. The current page remains open; retry the update check when ready.</p>
          <button type="button" disabled={updateBusy} onClick={retryUpdate} style={{ marginTop: 8, border: "1px solid #B28700", borderRadius: 999, padding: "6px 12px", fontWeight: 900 }}>{updateBusy ? "Checking…" : "Retry update check"}</button>
        </div>
      )}
      {updateActive && !updateReady && <div role="status" aria-live="polite" style={{ pointerEvents: "auto", background: "#FFFDF5", color: "#6D4C00", border: "1px solid #E8A100", borderRadius: 12, padding: "8px 12px", fontSize: 12, fontWeight: 700, width: "max-content", maxWidth: "100%", boxSizing: "border-box", overflowWrap: "anywhere", textAlign: "center" }}>The updated version is now active in this tab. Refresh visible content when it is safe to do so.</div>}
      </div>}
      {deferred && !dismissed && (
        <div
          role="group"
          aria-label="Install Apexia"
          style={{ position: "fixed", bottom: "calc(16px + env(safe-area-inset-bottom, 0px))", left: "50%", transform: "translateX(-50%)", zIndex: 9998, display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: 8, background: "linear-gradient(135deg,#FFE082,#FFC400)", color: "#6D4C00", border: "2px solid #E8A100", borderRadius: 20, padding: "10px 12px", boxShadow: "0 8px 24px rgba(180,120,0,.45)", width: "min(92vw, 34rem)", maxWidth: "calc(100vw - 24px)", boxSizing: "border-box", height: "max-content", maxHeight: hasStatusNotice ? `max(0px, calc(100vh - ${statusStackHeight}px - max(8px, env(safe-area-inset-top, 0px)) - env(safe-area-inset-bottom, 0px) - 28px))` : `calc(100vh - env(safe-area-inset-bottom, 0px) - 24px)`, overflowY: "auto", top: hasStatusNotice ? `calc(max(8px, env(safe-area-inset-top, 0px)) + ${statusStackHeight}px + 12px)` : undefined }}
        >
          <span style={{ flex: "1 1 100%", minWidth: 0, fontSize: 13, fontWeight: 800, whiteSpace: "normal", overflowWrap: "anywhere", textAlign: "center" }}>📲 Install Apexia — 50,000+ questions free</span>
          {installError && <span role="alert" style={{ flex: "1 1 100%", textAlign: "center" }}>Install prompt failed. Try again.</span>}
          <button type="button" onClick={install} style={{ minHeight: 44, background: "linear-gradient(180deg,#FFF8E1,#FFB300)", color: "#654000", border: "2px solid #654000", borderRadius: 999, padding: "8px 16px", fontWeight: 900, fontSize: 13, cursor: "pointer" }}>Install</button>
          <button type="button" onClick={dismiss} aria-label="Dismiss install prompt" style={{ minWidth: 44, minHeight: 44, display: "inline-flex", alignItems: "center", justifyContent: "center", background: "transparent", border: "1px solid #654000", borderRadius: 999, color: "#6D4C00", fontSize: 16, cursor: "pointer", padding: "2px 6px" }}>✕</button>
        </div>
      )}
    </>
  );
}
