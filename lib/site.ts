/* Apexia Site Settings — STEP 8. Device-persisted now; same shape moves to
   Supabase `site_settings` table so Admin edits go live for every visitor. */
export type ThemePreset = { id: string; name: string; sunshine: string; gold: string; bronze: string; champagne: string };
export const themePresets: ThemePreset[] = [
  { id: "royal", name: "🟡 Royal Gold (Default)", sunshine: "#FFC400", gold: "#F59E0B", bronze: "#B45309", champagne: "#FDE68A" },
  { id: "sunshine", name: "☀️ Sunshine Bright", sunshine: "#FFD60A", gold: "#FACC15", bronze: "#A16207", champagne: "#FEF08A" },
  { id: "bronze", name: "🏆 Bronze Deep", sunshine: "#F59E0B", gold: "#D97706", bronze: "#92400E", champagne: "#FCD34D" },
  { id: "peach", name: "🍑 Peach Gold (Soft)", sunshine: "#FBBF24", gold: "#F59E0B", bronze: "#C2410C", champagne: "#FDE68A" },
];
export type SiteSettings = {
  announcementOn: boolean; announcement: string;
  heroTitle1: string; heroTitle2: string; heroSub: string;
  themeId: string; premiumOn: boolean;
  plans: { id: string; name: string; months: number; price: number; on: boolean }[];
};
export const defaultSettings: SiteSettings = {
  announcementOn: true,
  announcement: "🏆 50,000+ explained questions LIVE — practise free! · 🎂 WB age limit +5 years (A 41 · B 44 · C/D 45) — tap Eligibility ✅ to check yours!",
  heroTitle1: "Every West Bengal Govt Job.",
  heroTitle2: "One Golden Home.",
  heroSub: "WBCS, Police, Primary TET, SLST, Health, Panchayat, Courts — even contractual & voluntary posts. Syllabus, easy lessons, previous papers & mock tests, explained like a friend.",
  themeId: "royal", premiumOn: false,
  plans: [
    { id: "monthly", name: "Monthly", months: 1, price: 99, on: true },
    { id: "quarterly", name: "Quarterly", months: 3, price: 249, on: true },
    { id: "half", name: "Half-Yearly", months: 6, price: 399, on: true },
    { id: "yearly", name: "Yearly (Best Value)", months: 12, price: 599, on: true },
  ],
};
const KEY = "apexia-v1-site-settings";
export function loadSettings(): SiteSettings {
  try { const raw = localStorage.getItem(KEY); if (raw) return { ...defaultSettings, ...JSON.parse(raw) }; } catch {}
  return defaultSettings;
}
export function saveSettings(s: SiteSettings) { try { localStorage.setItem(KEY, JSON.stringify(s)); applyTheme(s); } catch {} }
export function applyTheme(s: SiteSettings) {
  const p = themePresets.find((t) => t.id === s.themeId) ?? themePresets[0];
  const r = document.documentElement.style;
  r.setProperty("--color-sunshine", p.sunshine); r.setProperty("--color-gold", p.gold);
  r.setProperty("--color-bronze", p.bronze); r.setProperty("--color-champagne", p.champagne);
}
