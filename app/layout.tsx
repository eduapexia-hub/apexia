import type { Metadata, Viewport } from "next";
import "./globals.css";
import PwaSetup from "../components/PwaSetup";
import LegacyPushSetup from "../components/PushSetup";
import PushSetup from "./push/PushSetup";
import { R018_PUSH_ENABLED } from "./push/config";

export const metadata: Metadata = {
  title: { default: "Apexia — Our Efforts, Your Achievements | West Bengal Govt Job Preparation", template: "%s | Apexia" },
  description: "West Bengal's complete government job preparation home: every WB govt exam A–Z, syllabus, lessons, PYQs, mock tests & current affairs — in simple English, বাংলা & हिन्दी.",
  metadataBase: new URL("https://apexiawb.pages.dev"),
  manifest: "/manifest.json",
  icons: { icon: "/brand/icon-192.png", apple: "/brand/icon-512.png" },
  openGraph: { title: "Apexia — Our Efforts, Your Achievements", description: "Every West Bengal Govt Job. One Golden Home. Free lessons, mock tests, PYQs & current affairs in simple words.", url: "https://apexiawb.pages.dev", siteName: "Apexia", type: "website", images: [{ url: "/brand/icon-512.png", width: 512, height: 512, alt: "Apexia — two students over an open book" }] },
  twitter: { card: "summary", title: "Apexia — WB Govt Job Preparation", description: "Every West Bengal Govt Job. One Golden Home.", images: ["/brand/icon-512.png"] },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  keywords: ["West Bengal govt jobs", "WBCS", "WB Police", "Primary TET", "SLST", "WBPSC", "mock test", "PYQ", "Apexia"],
};

/* STEP 50 launch polish: search-engine structured data */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", name: "Apexia", url: "https://apexiawb.pages.dev", slogan: "Our efforts, your achievements", description: "Complete West Bengal government job preparation: exams, lessons, PYQs, mock tests & current affairs in English, Bengali and Hindi." },
    { "@type": "WebSite", name: "Apexia", url: "https://apexiawb.pages.dev", inLanguage: ["en", "bn", "hi"] },
  ],
};
export const viewport: Viewport = { themeColor: "#FFC400", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Speed Fortress (Step 529): warm the Supabase connection before the Live Board asks for data */}
        <link rel="preconnect" href="https://grpljrehqhauydoxvgwx.supabase.co" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://grpljrehqhauydoxvgwx.supabase.co" />
      </head>
      <body className="antialiased pb-24 md:pb-0">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
        <PwaSetup />
        {R018_PUSH_ENABLED ? <PushSetup /> : <LegacyPushSetup />}
      </body>
    </html>
  );
}
