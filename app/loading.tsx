/* STEP 34: instant navigation feedback — a tap never looks "dead"
   while the next page streams in. Gold palette only. */
export default function Loading() {
  return (
    <main className="flex min-h-[55vh] flex-col items-center justify-center gap-3 px-4" aria-busy="true">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#FDE68A] border-t-[#D97706]" />
      <p className="font-black text-[var(--color-cocoa)]">Loading…</p>
      <p className="text-[.8rem] font-bold text-[var(--color-toffee)]">Our efforts · Your achievements</p>
    </main>
  );
}
