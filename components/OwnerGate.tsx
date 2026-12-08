"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { getSupabase } from "@/lib/supabase";

// Interface gate only. Database and API permissions remain the security boundary.
export default function OwnerGate({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<"checking" | "owner" | "denied" | "unavailable">("checking");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const sendingRef = useRef(false);

  const check = useCallback(async () => {
    setState("checking");
    try {
      const sb = getSupabase();
      if (!sb) { setState("unavailable"); return; }
      const { data, error } = await sb.auth.getUser();
      if (error) { setState("unavailable"); return; }
      if (!data.user) { setState("denied"); return; }
      const profile = await sb.from("profiles").select("role").eq("id", data.user.id).maybeSingle();
      if (profile.error) { setState("unavailable"); return; }
      setState(profile.data?.role === "owner" ? "owner" : "denied");
    } catch {
      setState("unavailable");
    }
  }, []);

  useEffect(() => {
    void check();
    const sb = getSupabase();
    const subscription = sb?.auth.onAuthStateChange(() => {
      setState("checking");
      setTimeout(() => { void check(); }, 0);
    }).data.subscription;
    return () => subscription?.unsubscribe();
  }, [check]);

  const sendLink = async () => {
    if (sendingRef.current) return;
    const address = email.trim();
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(address)) {
      setMessage("Enter a valid owner email address.");
      return;
    }
    const sb = getSupabase();
    if (!sb) { setMessage("The sign-in service is unavailable. Retry when it can be reached."); return; }
    sendingRef.current = true;
    setSending(true);
    setMessage("Requesting a secure owner sign-in link…");
    try {
      const { error } = await sb.auth.signInWithOtp({
        email: address,
        options: { emailRedirectTo: `${window.location.origin}/admin`, shouldCreateUser: false },
      });
      if (error) throw error;
      setMessage("If this account can sign in as the owner, check its email for a secure link.");
    } catch {
      setMessage("The owner sign-in request could not be completed. Your email remains in the field; check it and retry.");
    } finally {
      sendingRef.current = false;
      setSending(false);
    }
  };

  if (state === "checking") return <main className="mx-auto max-w-md p-6" role="status" aria-live="polite">Checking owner session…</main>;
  if (state !== "owner") return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="text-2xl font-black">Owner sign-in required</h1>
      {state === "unavailable" ? (
        <div className="mt-3 rounded-xl bg-[#FFF7D6] p-3" role="alert">
          <p>The owner session could not be verified because the authentication or profile service did not respond successfully.</p>
          <button type="button" className="btn-cream mt-2 !min-h-[44px]" onClick={() => { void check(); }}>Retry owner check</button>
        </div>
      ) : <p className="mt-3">Only the owner account can open this interface. Database security rules independently protect privileged operations.</p>}
      <label htmlFor="owner-email" className="mt-4 block">Owner email
        <input id="owner-email" className="mt-2 w-full rounded-xl border p-3" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <button type="button" className="btn-gold mt-4 !min-h-[44px]" disabled={sending} onClick={sendLink}>{sending ? "Sending…" : "Send sign-in link"}</button>
      <p role="status" aria-live="polite" aria-atomic="true" className="mt-3">{message}</p>
    </main>
  );
  return <>{children}</>;
}
