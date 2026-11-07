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

/* STEP 23 — WB CA-READY PACKS (evergreen, verified static facts that WB exams
   repeatedly convert into "current affairs" MCQs). NOT daily news: no dates of
   events are invented; every point is a long-established, checkable fact. */
export type WbPack = { icon: string; title: string; points: string[]; why: string };
export const wbCaPacks: WbPack[] = [
  { icon: "🌊", title: "Rivers, Dams & Projects of Bengal", points: [
    "Farakka Barrage on the Ganga (commissioned 1975) diverts water into the Bhagirathi–Hooghly to flush silt from Kolkata Port.",
    "Damodar Valley Corporation (DVC, 1948) — independent India's first multipurpose river valley project, modelled on the Tennessee Valley Authority (USA).",
    "Teesta Barrage at Gajoldoba (Jalpaiguri) is North Bengal's biggest irrigation project.",
    "Subarnarekha, Kangsabati (Mukutmanipur dam) and Mayurakshi (Massanjore dam) water the western districts.",
  ], why: "River/project questions appear in almost every WBCS, Clerkship, WB Police and Food SI paper." },
  { icon: "🏵️", title: "State Symbols & Firsts", points: [
    "State animal: Fishing Cat · State bird: White-throated Kingfisher · State tree: Chatim · State flower: Shefali (Shiuli).",
    "Rabindranath Tagore (1913) — first non-European and first Asian to win the Nobel Prize in Literature, for Gitanjali.",
    "Satyajit Ray received an Honorary Oscar (1992) for lifetime achievement and the Bharat Ratna (1992).",
    "Kolkata Metro (1984) was India's first metro railway; Kolkata's tram (1873) is India's oldest operating tram system.",
  ], why: "'First in India/from Bengal' is a permanent favourite of WB exam setters." },
  { icon: "🗺️", title: "Districts, HQs & Superlatives", points: [
    "West Bengal has 23 districts in 5 divisions; newest include Paschim Bardhaman, Jhargram, Kalimpong, Alipurduar.",
    "Largest district by area is South 24 Parganas; Kolkata is the smallest district by area.",
    "Sandakphu (3,636 m, Darjeeling district) is the highest point of West Bengal.",
    "The Sundarbans (UNESCO World Heritage, 1987) is the world's largest mangrove forest and a Biosphere Reserve.",
  ], why: "District/HQ/superlative MCQs are guaranteed easy marks in WB Police, TET and Clerkship." },
  { icon: "🎭", title: "Culture, Festivals & Heritage", points: [
    "Durga Puja of Kolkata was inscribed on UNESCO's Representative List of Intangible Cultural Heritage (2021).",
    "Bishnupur (Bankura) terracotta temples were built by the Malla kings; Charida (Purulia) is famous for Chhau masks.",
    "Shantiniketan, founded by Debendranath Tagore and developed by Rabindranath Tagore (Visva-Bharati, 1921), became a UNESCO World Heritage Site in 2023.",
    "Darjeeling tea was the first Indian product to receive a Geographical Indication (GI) tag (2004).",
  ], why: "UNESCO/GI/culture facts bridge Current Affairs and static GK — a rising trend in WB papers." },
  { icon: "🏛️", title: "Landmark WB Schemes (know the purpose)", points: [
    "Kanyashree Prakalpa encourages girls' education and delays early marriage (UN Public Service Award winner, 2017).",
    "Lakshmir Bhandar provides monthly financial assistance to women heads of households in WB.",
    "Swasthya Sathi is WB's cashless health coverage smart-card scheme; Krishak Bondhu supports farmers with income assistance and death benefit.",
    "Duare Sarkar takes government services to doorstep camps; Sabuj Sathi gives bicycles to school students (Classes IX–XII).",
  ], why: "Scheme-purpose questions ('Which scheme gives…?') are standard in Miscellaneous, Food SI and Panchayat exams." },
  { icon: "🏆", title: "Sports & Persons in News (timeless anchors)", points: [
    "Sourav Ganguly (the 'Prince of Kolkata') captained India to the 2003 World Cup final and later became BCCI President (2019).",
    "Kolkata's Eden Gardens (est. 1864) is among the world's most iconic cricket stadiums, often called the 'Mecca of Indian cricket'.",
    "Mohun Bagan (1889) — one of Asia's oldest football clubs; its 1911 IFA Shield win over East Yorkshire Regiment is a freedom-era legend.",
    "Leander Paes, born in Kolkata, is regarded as India's greatest doubles player with 18 Grand Slam titles.",
  ], why: "Sports GK from Bengal is asked constantly in Constable and SI papers." },
];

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
