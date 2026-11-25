/* Apexia Exam Directory — STEP 2 seed.
   Moves to Supabase + Admin Studio later (same shape, nothing hardcoded then).
   HONESTY RULE: no fabricated vacancy/date/salary. Unverified official fields show
   "To be published from official notification" until Admin verifies with source. */

export type ExamType = "FULL_PREP" | "SCREENING_PREP" | "INFO_ONLY";
export type Exam = {
  slug: string; family: string; name: string; nameBn: string; body: string;
  qualification: string; type: ExamType; model?: boolean;
  inShort: string; whoCanApply: string[]; selectionSteps: string[];
  pattern: { part: string; detail: string }[];
  syllabus: { subject: string; icon: string; chapters: string[] }[];
  strategy: string[];
};

const genericSyllabus = [
  { subject: "General Knowledge & WB Special", icon: "🌍", chapters: ["Indian History", "Geography of India & WB", "Polity Basics", "WB Culture & Heritage"] },
  { subject: "Mathematics", icon: "🔢", chapters: ["Number System", "Percentage & Ratio", "Profit-Loss & Interest", "Time, Speed & Work"] },
  { subject: "Reasoning", icon: "🧩", chapters: ["Series & Analogy", "Coding-Decoding", "Blood Relation", "Direction & Puzzles"] },
  { subject: "English / Bengali", icon: "🔤", chapters: ["Grammar Basics", "Vocabulary", "Comprehension", "Error Spotting"] },
];

export const exams: Exam[] = [
  {
    slug: "wb-police-constable", family: "police", name: "WB Police Constable", nameBn: "পশ্চিমবঙ্গ পুলিশ কনস্টেবল",
    body: "West Bengal Police Recruitment Board (WBPRB)", qualification: "Madhyamik (Class 10) pass", type: "FULL_PREP", model: true,
    inShort: "One of West Bengal's biggest police recruitments. If you passed Madhyamik and dream of the uniform, this is your exam. We prepare you for every step — written, physical and interview.",
    whoCanApply: ["Passed Madhyamik (Class 10) from a recognised board", "Age, height & physical standards: exactly as in the official notification (linked below when live)", "Must be able to read, write & speak Bengali/Nepali as specified officially", "Indian citizen — full conditions verified from official notice only"],
    selectionSteps: ["Written Examination (MCQ)", "Physical Measurement Test (PMT)", "Physical Efficiency Test (PET)", "Interview", "Document Verification & Medical"],
    pattern: [
      { part: "Written Exam", detail: "MCQ questions from GK, Maths, Reasoning & language — exact marks/negative marking published from official notification in Admin before the test series opens." },
      { part: "PMT + PET", detail: "Height/chest measurement, then running & physical tasks as per official standards." },
      { part: "Interview", detail: "Personality & awareness round. Apexia interview guidance module prepares you." },
    ],
    syllabus: genericSyllabus,
    strategy: ["Start with Maths + Reasoning daily — they carry the fastest score gains", "Read Today's Current Affairs on Apexia every morning (5 minutes)", "Give 1 free mock every Sunday; note weak chapters; revise them Monday", "Begin light physical practice early — PET is qualifying and eliminative"],
  },
  {
    slug: "wbpsc-clerkship", family: "wbpsc", name: "WBPSC Clerkship (LDA / LDC)", nameBn: "WBPSC ক্লার্কশিপ",
    body: "West Bengal Public Service Commission (WBPSC)", qualification: "Madhyamik (Class 10) pass + basic computer knowledge", type: "FULL_PREP", model: true,
    inShort: "The most loved clerical gateway into West Bengal government offices — Secretariats, Directorates & district offices. Typing skill matters, and Apexia trains you for both the written exam and the typing stage.",
    whoCanApply: ["Passed Madhyamik or equivalent from a recognised board", "Basic computer operation knowledge (as officially specified)", "Age limit & relaxations: exactly per official notification (verified in Admin with source)", "Typing eligibility for the final stage as per official rules"],
    selectionSteps: ["Part-I: Objective Written Exam (MCQ)", "Part-II: Conventional Written Exam", "Typing Test (qualifying, on computer)", "Document Verification"],
    pattern: [
      { part: "Part-I (MCQ)", detail: "English, Mathematics & General Studies — exact syllabus/marks published from the official notification before course activation." },
      { part: "Part-II (Written)", detail: "Descriptive English/Bengali — report, précis & translation practice in Apexia lessons." },
      { part: "Typing Test", detail: "Timed typing practice module (coming in the Practice step) builds speed + accuracy." },
    ],
    syllabus: [
      { subject: "English", icon: "🔤", chapters: ["Grammar & Usage", "Vocabulary & Idioms", "Comprehension", "Report & Précis Writing"] },
      { subject: "Mathematics", icon: "🔢", chapters: ["Arithmetic", "Algebra Basics", "Geometry & Mensuration", "Data Interpretation"] },
      { subject: "General Studies", icon: "🌍", chapters: ["History & Freedom Movement", "Geography", "Polity & Economy", "Science & Current Affairs"] },
      { subject: "Bengali / Hindi / Urdu (Part-II)", icon: "✍️", chapters: ["Translation", "Report Writing", "Grammar", "Composition"] },
    ],
    strategy: ["English is the rank-decider — do one English lesson daily", "Practise typing 15 minutes/day from the start, not after Part-I", "Solve previous Clerkship-style questions chapter by chapter", "Weekly full mock + mistake notebook revision every Sunday evening"],
  },
];

const familyExams: Record<string, [string, string, string, string][]> = {
  // slug, name, bn, qualification  (type decided by family default below)
  police: [["kolkata-police-constable","Kolkata Police Constable","কলকাতা পুলিশ কনস্টেবল","Madhyamik pass"],["wb-police-si","WB Police Sub-Inspector (SI)","পুলিশ সাব-ইনস্পেক্টর","Graduate"],["kp-si-sergeant","Kolkata Police SI / Sergeant","কলকাতা পুলিশ SI","Graduate"],["excise-constable","Excise Constable","আবকারি কনস্টেবল","Madhyamik / HS (per notice)"],["wireless-operator","Wireless Operator","ওয়্যারলেস অপারেটর","HS with Science (per notice)"],["warder","Warder / Female Warder","কারারক্ষী","Madhyamik pass"]],
  wbpsc: [["wbcs","WBCS (Executive) Gr A–D","WBCS","Graduate"],["miscellaneous","WBPSC Miscellaneous Services","বিবিধ পরিষেবা","Graduate"],["food-si","Food SI (WBPSC)","খাদ্য SI","Madhyamik / Graduate (per notice)"],["audit-accounts","Audit & Accounts Service","অডিট ও অ্যাকাউন্টস","Commerce Graduate (per notice)"],["judicial-service","WB Judicial Service","বিচার বিভাগীয় পরিষেবা","Law Graduate"],["ido","Industrial Development Officer","শিল্প উন্নয়ন অফিসার","Graduate"]],
  teaching: [["primary-tet","WB Primary TET","প্রাথমিক TET","HS + D.El.Ed (per notice)"],["slst-ix-x","SLST Assistant Teacher IX–X","SLST IX–X","Graduate + B.Ed (per notice)"],["slst-xi-xii","SLST Assistant Teacher XI–XII","SLST XI–XII","PG + B.Ed (per notice)"],["upper-primary","Upper Primary Teacher VI–VIII","উচ্চ প্রাথমিক","Graduate + B.Ed (per notice)"],["wb-set","WB SET / Assistant Professor","WB SET","PG (per notice)"],["madrasah-slst","Madrasah SLST (WBMSC)","মাদ্রাসা SLST","Graduate/PG + B.Ed (per notice)"]],
  health: [["staff-nurse","Staff Nurse (GNM / B.Sc)","স্টাফ নার্স","GNM / B.Sc Nursing"],["cho","Community Health Officer (CHO)","CHO","Nursing/AYUSH (per notice)"],["pharmacist","Pharmacist Grade-III","ফার্মাসিস্ট","Pharmacy Diploma/Degree"],["medical-technologist","Medical Technologist","মেডিকেল টেকনোলজিস্ট","HS + Diploma (per notice)"],["anm-gnm","ANM / GNM Posts","ANM / GNM","HS (per notice)"]],
  "panchayat-municipal": [["gram-panchayat-karmee","Gram Panchayat Karmee","গ্রাম পঞ্চায়েত কর্মী","Madhyamik / HS (per notice)"],["nirman-sahayak","Nirman Sahayak","নির্মাণ সহায়ক","Diploma in Civil (per notice)"],["executive-assistant","Executive Assistant (GP)","নির্বাহী সহায়ক","Graduate (per notice)"],["mscwb-clerk","MSCWB Junior Assistant / Clerk","MSCWB ক্লার্ক","Madhyamik / HS (per notice)"],["sub-asst-engineer","Sub-Assistant Engineer (Municipal)","উপ-সহকারী প্রকৌশলী","Diploma in Engineering"]],
  "psu-court-others": [["wbsedcl-office-executive","WBSEDCL Office Executive","WBSEDCL","Graduate (per notice)"],["district-court-ldc","District Court LDC / Clerk","জেলা আদালত ক্লার্ক","Madhyamik / HS (per notice)"],["court-stenographer","Court Stenographer","স্টেনোগ্রাফার","HS + Steno skill"],["cooperative-bank","Co-operative Bank Assistant (WEBCSC)","সমবায় ব্যাংক","Graduate (per notice)"],["transport-wbtc","WBTC Driver / Conductor","পরিবহন","Class 8/Madhyamik + Licence (Driver)"]],
  contractual: [["icds-supervisor","ICDS Supervisor","ICDS সুপারভাইজার","Graduate (Women, per notice)"],["anganwadi","Anganwadi Worker / Helper","অঙ্গনওয়াড়ি কর্মী","HS / Madhyamik (Women, per notice)"],["asha","ASHA Worker","আশা কর্মী","Madhyamik (Women, per notice)"],["gram-rozgar-sevak","Gram Rozgar Sevak (MGNREGA)","গ্রাম রোজগার সেবক","HS (per notice)"],["deo-scheme","Data Entry Operator (Schemes)","ডেটা এন্ট্রি অপারেটর","HS + Computer (per notice)"]],
  voluntary: [["civic-volunteer","Civic Volunteer (KP / WBP)","সিভিক ভলান্টিয়ার","Class 8 / Madhyamik (per notice)"],["village-police","Village Police Volunteer","গ্রাম পুলিশ","Madhyamik (per notice)"],["green-police","Green Police / Traffic Auxiliary","গ্রিন পুলিশ","Per local notice"]],
};
const typeByFamily: Record<string, ExamType> = { police: "FULL_PREP", wbpsc: "FULL_PREP", teaching: "FULL_PREP", health: "SCREENING_PREP", "panchayat-municipal": "FULL_PREP", "psu-court-others": "FULL_PREP", contractual: "SCREENING_PREP", voluntary: "INFO_ONLY" };
const bodyByFamily: Record<string, string> = { police: "WBPRB / Kolkata Police", wbpsc: "WBPSC", teaching: "WBSSC / WBBPE / WBCSC / WBMSC", health: "WBHRB / NHM / Dept. of Health", "panchayat-municipal": "DLSC / PRD / WBMSC", "psu-court-others": "PSUs / District Courts", contractual: "ICDS / NHM / MGNREGA / ULBs", voluntary: "KP / WBP / Municipalities" };

for (const [family, list] of Object.entries(familyExams)) {
  for (const [slug, name, nameBn, qualification] of list) {
    exams.push({
      slug, family, name, nameBn, body: bodyByFamily[family], qualification,
      type: typeByFamily[family],
      inShort: `${name} is part of Apexia's complete A–Z West Bengal coverage. Its full Exam Hub — eligibility in simple words, syllabus, lessons, previous papers and tests — is being built from the official notification, in our step-by-step build.`,
      whoCanApply: ["Qualification: " + qualification, "Age, category relaxations & other conditions: published here exactly from the official notification (with source link) — never guessed", "District/state domicile rules as officially specified"],
      selectionSteps: ["As per official notification — stages published here with source when recruitment opens"],
      pattern: [{ part: "Official Pattern", detail: "Exam pattern, marks & negative marking will be published from the official notification before any test series opens. Apexia never fabricates pattern details." }],
      syllabus: genericSyllabus,
      strategy: ["Master the common core first: GK, Maths, Reasoning & language (shared across most WB exams)", "Follow this exam to get notified the day the official notice arrives", "Build the daily 27-minute habit now — Today's Study Plan on the home page"],
    });
  }
}
export const examBySlug = (slug: string) => exams.find((e) => e.slug === slug);
