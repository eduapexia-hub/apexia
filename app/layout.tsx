import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Apexia — Our Efforts, Your Achievements | West Bengal Govt Job Preparation",
  description: "West Bengal's complete government job preparation home: every WB govt exam A–Z, syllabus, lessons, PYQs, mock tests & current affairs — in simple English, বাংলা & हिन्दी.",
  manifest: "/manifest.json",
  icons: { icon: "/brand/icon-192.png", apple: "/brand/icon-512.png" },
};
export const viewport: Viewport = { themeColor: "#FFC400", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased pb-24 md:pb-0">{children}</body>
    </html>
  );
}
