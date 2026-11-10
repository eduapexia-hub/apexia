/* WB Age-Relaxation Rules 2026 — verified against official Finance Department
   Notification 1707-F(P2) dated 16 May 2026 (effective 11 May 2026), amending the
   West Bengal Services (Raising of Age-limit) Rules, 1981. Sources cross-checked
   with ANI, Moneycontrol and Times of India reports of the Chief Secretary's press note.
   Category relaxations (SC/ST +5, OBC +3) continue "as per prevailing rules" per the
   same government statement. Always confirm the final post-wise rule in the official
   recruitment notification — Apexia marks that clearly everywhere this data is used. */

export interface AgeGroupRule {
  group: string;
  label: string;
  examples: string;
  minAge: number;
  maxAge: number; // General category, after May 2026 revision
  oldMaxAge: number;
  channel: string;
}

export const AGE_REVISION = {
  effectiveFrom: "11 May 2026",
  notificationNo: "1707-F(P2)",
  notificationDate: "16 May 2026",
  department: "Finance Department (Audit Branch), Government of West Bengal",
  rule: "West Bengal Services (Raising of Age-limit) Rules, 1981 (amended)",
};

export const AGE_GROUPS: AgeGroupRule[] = [
  { group: "A", label: "Group A (via WBPSC)", examples: "WBCS Executive & allied Group A services", minAge: 21, maxAge: 41, oldMaxAge: 36, channel: "Recruitment through WBPSC" },
  { group: "B", label: "Group B (via WBPSC)", examples: "WBCS Group B — West Bengal Police Service & allied", minAge: 20, maxAge: 44, oldMaxAge: 39, channel: "Recruitment through WBPSC" },
  { group: "C", label: "Group C (via WBPSC)", examples: "WBCS Group C, Miscellaneous Services & clerical cadres", minAge: 18, maxAge: 45, oldMaxAge: 40, channel: "Recruitment through WBPSC" },
  { group: "D", label: "Group D (via WBPSC)", examples: "WBCS Group D & Group D staff recruitments", minAge: 18, maxAge: 45, oldMaxAge: 40, channel: "Recruitment through WBPSC" },
  { group: "S", label: "Statutory bodies / Govt companies / Local bodies", examples: "College Service Commission, municipalities, panchayat & PSU recruitments (non-WBPSC)", minAge: 18, maxAge: 45, oldMaxAge: 40, channel: "Recruitment otherwise than through WBPSC — uniform ceiling" },
];

export const CATEGORY_RELAX: { id: string; label: string; addYears: number; note: string }[] = [
  { id: "GEN", label: "General (Unreserved)", addYears: 0, note: "Base upper age limit applies." },
  { id: "SC", label: "SC (West Bengal)", addYears: 5, note: "+5 years relaxation continues as per prevailing rules." },
  { id: "ST", label: "ST (West Bengal)", addYears: 5, note: "+5 years relaxation continues as per prevailing rules." },
  { id: "OBC", label: "OBC — Non-Creamy Layer (West Bengal)", addYears: 3, note: "+3 years relaxation continues as per prevailing rules." },
  { id: "PWD", label: "Persons with Disabilities (PwD)", addYears: 0, note: "Special relaxation applies as per prevailing rules & the post notification — you may be eligible beyond the meter's reading. Always check the official notice." },
  { id: "ESM", label: "Ex-Servicemen", addYears: 0, note: "Age concession as per prevailing government rules (service period based) — check the official notice for your exact benefit." },
];

export const AGE_SOURCES = [
  { label: "ANI — West Bengal govt raises upper age limit for government jobs (official notification quoted)", url: "https://www.aninews.in" },
  { label: "Moneycontrol — West Bengal raises age limit for government jobs by 5 years (Chief Secretary press note)", url: "https://www.moneycontrol.com" },
  { label: "Republic World — West Bengal Raises Upper Age Limit for Recruitment in Govt Jobs By 5 Years", url: "https://www.republicworld.com" },
];

/* Reported 7 Nov 2026 announcement — official WBPRB notification awaited.
   Numbers differ slightly between news portals (10,544 / 10,554), so Apexia
   shows the conservative figure and the verification status, never a guess. */
export const LATEST_REPORTED = {
  date: "7 November 2026",
  headline: "10,544+ new Police & Fire posts announced — official notification coming soon",
  detail:
    "The Hon'ble Chief Minister announced 10,544+ fresh posts across West Bengal Police, Kolkata Police and WB Fire & Emergency Services (Constable, Lady Constable, SI, Sergeant, Fire Operator & more), as reported by Bengali and national news portals on 7–9 Nov 2026. Kolkata Police's 5,893 posts were separately approved on 27 Oct 2026.",
  status: "REPORTED — official WBPRB notification awaited. Do not pay or apply anywhere until the notice appears on prb.wb.gov.in.",
  portal: "prb.wb.gov.in",
};
