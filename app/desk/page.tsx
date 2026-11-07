"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

/* STEP 34: owner's private shortcut — apexiawb.pages.dev/desk
   Deliberately NOT linked anywhere in the UI, NOT in the sitemap.
   Students never see an "Admin" entry; the owner bookmarks this
   one short link and lands straight on the Admin Desk sign-in. */
export default function DeskShortcut() {
  const router = useRouter();
  useEffect(() => { router.replace("/admin"); }, [router]);
  return (
    <main className="flex min-h-[60vh] items-center justify-center px-4">
      <p className="font-black text-[var(--color-cocoa)]">🛠️ Opening your Admin Desk…</p>
    </main>
  );
}
