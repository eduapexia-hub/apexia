"use client";
/* Apexia · Live database test player (STEP 16). Plays a mock test the owner
   built in the Admin Test Editor — fetched from Supabase at open time. */
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import TestPlayer from "@/components/TestPlayer";
import { fetchDbTests } from "@/lib/livepool";
import type { MockTest } from "@/lib/tests";

function LiveTestInner() {
  const sp = useSearchParams();
  const slug = sp.get("slug") ?? "";
  const [test, setTest] = useState<MockTest | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "missing" | "error">("loading");
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    let on = true;
    setState("loading");
    fetchDbTests().then((all) => {
      if (!on) return;
      const found = all.find((t) => t.slug === slug || t.slug === `db-${slug}`) ?? null;
      setTest(found); setState(found ? "ready" : "missing");
    }).catch(() => { if (on) { setTest(null); setState("error"); } });
    return () => { on = false; };
  }, [slug, retry]);
  if (state === "loading") return <main className="mx-auto max-w-xl px-4 pt-16 pb-16 text-center"><p className="text-4xl">🏆</p><p className="mt-3 font-black text-[var(--color-cocoa)]">Loading your test from the database…</p></main>;
  if (state === "error") return (
    <main className="mx-auto max-w-xl px-4 pt-16 pb-16 text-center" role="status" aria-live="polite">
      <p className="text-4xl">⚠️</p>
      <h1 className="mt-3 text-xl font-black text-[var(--color-cocoa)]">Test request failed</h1>
      <p className="mt-2 font-medium">The live test list could not be fetched. This does not mean your requested test is unpublished or missing. The slug is retained; retry to look it up again.</p>
      <button onClick={() => setRetry((n) => n + 1)} className="btn-gold mt-5 !min-h-[44px]">↻ Retry this test</button>
    </main>
  );
  if (state === "missing" || !test) return (
    <main className="mx-auto max-w-xl px-4 pt-16 pb-16 text-center">
      <p className="text-4xl">🔍</p>
      <h1 className="mt-3 text-xl font-black text-[var(--color-cocoa)]">This test was not found</h1>
      <p className="mt-2 font-medium">The request succeeded, but no test matched this slug. It may be unpublished or still being built by Admin.</p>
      <Link href="/tests" className="btn-gold mt-5">🏆 See All Mock Tests</Link>
      <button onClick={() => setRetry((n) => n + 1)} className="btn-cream mt-3 !min-h-[44px]">↻ Check again</button>
    </main>
  );
  return <TestPlayer test={test} />;
}

export default function LiveTestPage() {
  return (
    <>
      <Header />
      <Suspense fallback={<main className="mx-auto max-w-xl px-4 pt-16 pb-16 text-center font-black text-[var(--color-cocoa)]">Loading…</main>}>
        <LiveTestInner />
      </Suspense>
      <BottomNav />
    </>
  );
}
