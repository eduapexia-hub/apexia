import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Apexia — Our Efforts, Your Achievements | West Bengal Govt Job Preparation", template: "%s | Apexia" },
  description: "West Bengal's complete government job preparation home: every WB govt exam A–Z, syllabus, lessons, PYQs, mock tests & current affairs — in simple English, বাংলা & हिन्दी.",
  metadataBase: new URL("https://apexiawb.pages.dev"),
  manifest: "/manifest.json",
  icons: { icon: "/brand/icon-192.png", apple: "/brand/icon-512.png" },
  openGraph: { title: "Apexia — Our Efforts, Your Achievements", description: "Every West Bengal Govt Job. One Golden Home. Free lessons, mock tests, PYQs & current affairs in simple words.", url: "https://apexiawb.pages.dev", siteName: "Apexia", type: "website", images: [{ url: "/brand/icon-512.png", width: 512, height: 512, alt: "Apexia — two students over an open book" }] },
  twitter: { card: "summary", title: "Apexia — WB Govt Job Preparation", description: "Every West Bengal Govt Job. One Golden Home.", images: ["/brand/icon-512.png"] },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: "#FFC400", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased pb-24 md:pb-0">{children}</body>
    </html>
  );
}
