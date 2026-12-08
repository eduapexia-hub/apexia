"use client";
import { useEffect, useState } from "react";

/* Step 212 PWA: registers the service worker, shows a golden install pill
   (Android beforeinstallprompt) and a warm offline notice. No black, no blue. */
export default function PwaSetup() {
  const [deferred, setDeferred] = useState<any>(null);
  const [dismissed, setDismissed] = useState(false);
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
    const onPrompt = (e: any) => { e.preventDefault(); setDeferred(e); };
    const onOnline = () => setOffline(false);
    const onOffline = () => setOffline(true);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    setOffline(!navigator.onLine);
    try { setDismissed(localStorage.getItem("apexia-pwa-dismiss") === "1"); } catch {}
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);

  const install = async () => {
    if (!deferred) return;
    deferred.prompt();
    try { await deferred.userChoice; } catch {}
    setDeferred(null);
  };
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
