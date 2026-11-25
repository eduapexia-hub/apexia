/* Step 578: PYQ archive metadata — split out of questionbank.ts so the
   /pyq page no longer imports (and downloads) the entire question bank. */
export type PyqExam = { examSlug: string; examName: string; body: string; status: string; modelPaperSlug?: string };
export const pyqExams: PyqExam[] = [
  { examSlug: "wb-police-constable", examName: "WB Police Constable", body: "WBPRB", status: "Paper archive opens with official-paper verification. Till then, train with the PYQ-pattern model paper — questions written to the official syllabus & pattern style, honestly labelled ORIGINAL (not claimed as real PYQ).", modelPaperSlug: "wb-police-free-mock-1" },
  { examSlug: "wbpsc-clerkship", examName: "WBPSC Clerkship", body: "WBPSC", status: "Paper archive opens with official-paper verification. Till then, train with the PYQ-pattern model paper — honestly labelled ORIGINAL.", modelPaperSlug: "clerkship-free-mock-1" },
  { examSlug: "primary-tet", examName: "WB Primary TET", body: "WBBPE", status: "Archive in preparation — papers will be added year-wise with exam, year & official source on every question." },
  { examSlug: "slst-ix-x", examName: "SLST IX–X", body: "WBSSC", status: "Archive in preparation — subject-wise papers with explained solutions." },
  { examSlug: "wbcs", examName: "WBCS Preliminary", body: "WBPSC", status: "Archive in preparation — year-wise prelims papers with detailed explanations." },
  { examSlug: "food-si", examName: "Food SI", body: "WBPSC", status: "Archive in preparation — papers added after official source verification." },
];
