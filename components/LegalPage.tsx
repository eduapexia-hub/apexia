import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
export default function LegalPage({ icon, title, updated, children }: { icon: string; title: string; updated: string; children: React.ReactNode }) {
  return (<><Header /><main className="mx-auto max-w-3xl px-4 pt-8 pb-16">
    <span className="chip">{icon} Apexia Trust Centre</span>
    <h1 className="mt-4 text-3xl font-black text-[var(--color-cocoa)]">{title}</h1>
    <p className="mt-1 text-[.85rem] font-bold text-[var(--color-toffee)]">Last updated: {updated} · Applies to the Apexia website & app</p>
    <div className="card-gold mt-6 space-y-4 p-6 font-medium leading-[1.75] [&_h2]:text-lg [&_h2]:font-black [&_h2]:text-[var(--color-cocoa)]">{children}</div>
  </main><BottomNav /></>);
}
