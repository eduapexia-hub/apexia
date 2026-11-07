/* Apexia Updates — STEP 5 seed. HONESTY ARCHITECTURE:
   - Current Affairs facts are published ONLY by Admin with source + date. The items below are
     FORMAT SAMPLES (clearly labelled) so students see how every real item will look.
   - Notifications show conducting bodies & official portals. Active posts appear only after
     Admin verifies them against the official notification (publish blocked without source). */

export type CAItem = { category: string; icon: string; title: string; points: string[]; why: string; sample: boolean };
export const caSamples: CAItem[] = [
  { category: "West Bengal Special", icon: "🟡", sample: true, title: "[Format Sample] A West Bengal government scheme update",
    points: ["What happened — in 3 simple bullet points, plain words only.", "Key numbers/dates written exactly as officially announced.", "One line on who benefits and how to apply, if relevant."],
    why: "Why it matters for your exam: WB Special GK & Current Affairs questions appear in WB Police, Clerkship, Miscellaneous, Food SI and TET papers." },
  { category: "National", icon: "🇮🇳", sample: true, title: "[Format Sample] A national award / appointment / record",
    points: ["Who, what, where — no opinion, only verified facts.", "Background in one line so even a beginner connects it.", "Previous similar facts linked for revision."],
    why: "Why it matters: Awards & appointments are favourite MCQ material in every WB exam." },
  { category: "Science & Environment", icon: "🔬", sample: true, title: "[Format Sample] A science/environment development",
    points: ["The discovery/event in simple language.", "The organisation/person behind it.", "One connected static-GK fact to lock it in memory."],
    why: "Why it matters: Science CA + static GK together cover a large share of the GK section." },
];
export const caCategories = ["West Bengal Special", "National", "International", "Economy & Schemes", "Science & Environment", "Sports", "Awards & Persons", "Books & Reports"];

export type NoticeBoard = { body: string; icon: string; portal: string; watches: string[] };
export const noticeBoards: NoticeBoard[] = [
  { body: "WBPSC", icon: "🏛️", portal: "psc.wb.gov.in", watches: ["WBCS", "Miscellaneous", "Clerkship", "Food SI", "Audit & Accounts"] },
  { body: "WBPRB (WB Police)", icon: "🛡️", portal: "wbpolice.gov.in · prb.wb.gov.in", watches: ["Constable", "SI", "Wireless", "Excise", "Warder"] },
  { body: "Kolkata Police", icon: "🚓", portal: "kolkatapolice.gov.in", watches: ["Constable", "SI / Sergeant", "Civic Volunteer (info)"] },
  { body: "WBSSC (SLST)", icon: "📚", portal: "westbengalssc.com", watches: ["SLST IX–X", "SLST XI–XII", "Group C / D"] },
  { body: "WBBPE (Primary)", icon: "✏️", portal: "wbbpe.wb.gov.in", watches: ["Primary TET", "Primary Teacher"] },
  { body: "WBHRB (Health)", icon: "🏥", portal: "wbhrb.in", watches: ["Staff Nurse", "Pharmacist", "Technologist", "MO"] },
  { body: "WBMSC (Municipal)", icon: "🏘️", portal: "mscwb.org", watches: ["SAE / AE", "Clerk", "Conservancy", "Group D"] },
  { body: "District Courts & DLSC", icon: "⚖️", portal: "District court / DLSC websites", watches: ["Court LDC", "Steno", "Panchayat posts"] },
];

export type NoticeType = "Notification" | "Admit Card" | "Answer Key" | "Result";
export const noticeTypes: NoticeType[] = ["Notification", "Admit Card", "Answer Key", "Result"];
