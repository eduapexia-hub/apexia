/* Apexia seed data — STEP 1 ONLY.
   Later this exact shape moves to Supabase and becomes 100% Admin-editable.
   HONESTY RULE: no fabricated vacancies/dates. Statuses say "Check official update" until verified in Admin with a source. */

export type ExamFamily = {
  slug: string; icon: string; title: string; titleBn: string;
  short: string; exams: string[]; count: number;
};

export const examFamilies: ExamFamily[] = [
  { slug: "wbpsc", icon: "🏛️", title: "WBPSC & WBCS", titleBn: "WBPSC ও WBCS", short: "WBCS, Miscellaneous, Clerkship, Food SI & more", count: 18, exams: ["WBCS (Exe.) Gr A–D", "Miscellaneous Services", "Clerkship (LDA/LDC)", "Audit & Accounts", "Judicial Service", "IDO"] },
  { slug: "police", icon: "🛡️", title: "WB Police & Kolkata Police", titleBn: "পশ্চিমবঙ্গ পুলিশ", short: "Constable, SI, Sergeant, Wireless, Excise, Warder", count: 14, exams: ["WB Police Constable", "Kolkata Police Constable", "SI / Lady SI", "Sergeant", "Wireless Operator", "Excise Constable"] },
  { slug: "teaching", icon: "📚", title: "Teaching & Education", titleBn: "শিক্ষক নিয়োগ", short: "Primary TET, SLST IX–XII, Madrasah, College", count: 16, exams: ["WB Primary TET", "SLST IX–X", "SLST XI–XII", "Upper Primary", "Headmaster", "WB SET / Asst Professor"] },
  { slug: "health", icon: "🏥", title: "Health & Nursing", titleBn: "স্বাস্থ্য ও নার্সিং", short: "Staff Nurse, CHO, Pharmacist, Technologist", count: 12, exams: ["Staff Nurse GNM/B.Sc", "CHO (NHM)", "Pharmacist", "Medical Technologist", "ANM/GNM", "Food Safety Officer"] },
  { slug: "panchayat-municipal", icon: "🏘️", title: "Panchayat & Municipal", titleBn: "পঞ্চায়েত ও পৌরসভা", short: "Gram Panchayat, DLSC, KMC & urban bodies", count: 15, exams: ["Gram Panchayat Karmee", "Nirman Sahayak", "Executive Assistant", "MSCWB Clerk", "Sub-Asst Engineer", "Group C / D"] },
  { slug: "psu-court-others", icon: "⚖️", title: "PSU, Courts & Others", titleBn: "PSU, আদালত ও অন্যান্য", short: "Power, transport, co-operative, district courts", count: 13, exams: ["WBSEDCL Office Executive", "WBPDCL / WBSETCL", "District Court LDC", "Court Stenographer", "Co-operative Bank", "Transport (WBTC)"] },
  { slug: "contractual", icon: "📝", title: "Contractual & Scheme Jobs", titleBn: "চুক্তিভিত্তিক কাজ", short: "ICDS, NHM, MGNREGA, DEO — full info + guidance", count: 14, exams: ["ICDS Supervisor", "Anganwadi Worker", "ASHA Worker", "Gram Rozgar Sevak", "Data Entry Operator", "Anandadhara / NRLM"] },
  { slug: "voluntary", icon: "🤝", title: "Voluntary & Auxiliary", titleBn: "স্বেচ্ছাসেবী পদ", short: "Civic Volunteer, Village Police — how to join", count: 7, exams: ["Civic Volunteer", "Village Police Volunteer", "Green Police", "Disaster Volunteer", "SHG / CRP", "Urban Health Volunteer"] },
];

export const dailySteps = [
  { icon: "📰", title: "Today's Current Affairs", mins: "5 min", desc: "West Bengal + India, in simple words" },
  { icon: "⚡", title: "Daily Quiz — 10 Questions", mins: "7 min", desc: "Mixed GK, Maths, Reasoning, English" },
  { icon: "🎯", title: "One Small Lesson", mins: "10 min", desc: "One chapter, made super easy" },
  { icon: "🔁", title: "Revise Yesterday", mins: "5 min", desc: "So you never forget" },
];

export const subjects = [
  { icon: "🌍", name: "GK & WB Special", chapters: 42 }, { icon: "🔢", name: "Mathematics", chapters: 28 },
  { icon: "🧩", name: "Reasoning", chapters: 22 }, { icon: "🔤", name: "English", chapters: 30 },
  { icon: "✍️", name: "Bengali / বাংলা", chapters: 26 }, { icon: "🏺", name: "History", chapters: 24 },
  { icon: "🗺️", name: "Geography", chapters: 22 }, { icon: "🏛️", name: "Polity", chapters: 18 },
  { icon: "💰", name: "Economy", chapters: 14 }, { icon: "🔬", name: "General Science", chapters: 26 },
  { icon: "💻", name: "Computer", chapters: 10 }, { icon: "👶", name: "Child Pedagogy (TET)", chapters: 16 },
];
