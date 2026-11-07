import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import TestPlayer from "@/components/TestPlayer";
import { mockTests, testBySlug } from "@/lib/tests";

export function generateStaticParams() { return mockTests.map((t) => ({ slug: t.slug })); }

export default async function TestPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const test = testBySlug(slug);
  if (!test) notFound();
  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 pt-6 pb-16">
        <Link href="/tests" className="chip">← All Tests</Link>
        <div className="mt-4"><TestPlayer test={test} /></div>
      </main>
      <BottomNav />
    </>
  );
}
