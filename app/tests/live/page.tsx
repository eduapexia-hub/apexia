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
  const [state, setState] = useState<"loading" | "ready" | "missing">("loading");
  useEffect(() => {
    let on = true;
    fetchDbTests().then((all) => {
      if (!on) return;
      const found = all.find((t) => t.slug === slug || t.slug === `db-${slug}`) ?? null;
      setTest(found); setState(found ? "ready" : "missing");
    }).catch(() => { if (on) setState("missing"); });
    return () => { on = false; };
  }, [slug]);
  if (state === "loading") return <main className="mx-auto max-w-xl px-4 pt-16 pb-16 text-center"><p className="text-4xl">🏆</p><p className="mt-3 font-black text-[var(--color-cocoa)]">Loading your test from the database…</p></main>;
  if (state === "missing" || !test) return (
    <main className="mx-auto max-w-xl px-4 pt-16 pb-16 text-center">
      <p className="text-4xl">🔍</p>
      <h1 className="mt-3 text-xl font-black text-[var(--color-cocoa)]">This test is not available right now</h1>
      <p className="mt-2 font-medium">It may be unpublished or still being built by Admin. Try a ready mock instead:</p>
      <Link href="/tests" className="btn-gold mt-5">🏆 See All Mock Tests</Link>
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
