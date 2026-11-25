// Apexia Step 87 — Content Batch 61: EMI consumer maths / floor puzzles / reading comprehension skill / Darjeeling hills / Home Rule / amendment-appointment scenarios / waste management / UNESCO India / parent partnership / digital footprint / cooperatives / Leela Majumdar / Nai Kavita. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch60Questions: BankQ[] = [
// ── EMI & Consumer Maths ──
Q("A ₹12,000 phone bought with 20% down-payment: loan amount?", ["₹2,400", "₹9,600", "₹10,000", "₹12,000"], 1, "80% financed = ₹9,600.", "Maths", "Consumer Maths", 1),
Q("Flat interest trick: ₹10,000 loan, 10% flat for 1 year repaid monthly — interest charged:", ["₹1,000 flat on full principal whole year", "Less than ₹1,000", "₹100", "No interest"], 0, "Flat rate charges on original sum even as balance falls — costlier than reducing balance.", "Maths", "Consumer Maths", 3),
Q("Credit card unpaid bill's biggest danger:", ["Colour fade", "Very high interest (36-42% p.a. typical) + late fees spiral", "Card melts", "Bank gifts"], 1, "Pay full amount by due date.", "Maths", "Consumer Maths", 2),
Q("'No-cost EMI' offers usually hide cost in:", ["Free gift real", "Product price/discount loss & processing fee/GST on interest", "Bank charity", "Zero profit shops"], 1, "Read total payable, compare cash price.", "Maths", "Consumer Maths", 2),
Q("An item costs ₹20,000 cash. On EMI you pay ₹2,000 × 12 months. Extra paid over cash price?", ["₹4,000", "₹2,000", "Nil", "₹24,000"], 0, "Total paid = 24,000; extra = 24,000 − 20,000 = ₹4,000.", "Maths", "Consumer Maths", 2),
Q("Down-payment more means EMI burden:", ["More", "Less (smaller principal)", "Same", "Double"], 1, "Save first, borrow less.", "Maths", "Consumer Maths", 1),
Q("Loan tenure longer (5 yr vs 3 yr same loan) generally:", ["Less total interest", "Lower EMI but MORE total interest paid", "Free loan", "No change"], 1, "Time costs money in interest.", "Maths", "Consumer Maths", 2),
Q("CIBIL/credit score improves by:", ["Missing EMIs", "Paying EMIs/bills on time & low credit usage", "Many loan enquiries daily", "Closing oldest card only trick"], 1, "750+ considered good generally.", "Maths", "Consumer Maths", 3),

// ── Floor & Order Puzzles ──
Q("5-storey building: A lives above B, C below B, D at top, E between B & D... If D=5th, A=4th (above B), who is 3rd if B=2nd & C=1st? E must sit 3rd between B(2) & D(5) but A is 4 — E:", ["3rd floor (consistent)", "Ground", "5th", "1st"], 0, "Order C-B-E-A-D bottom to top.", "Reasoning (বুদ্ধিমত্তা)", "Floor Puzzles", 3),
Q("In a row, P is 7th from left & 12th from right. Total persons?", ["19", "18", "17", "20"], 1, "7+12−1 = 18.", "Reasoning (বুদ্ধিমত্তা)", "Order Puzzles", 1),
Q("Four friends heights: Arun > Bina > Chotu > Deepa... wait Arun taller than Bina, Bina taller than Deepa, Chotu tallest. Shortest?", ["Deepa", "Bina", "Arun", "Chotu"], 0, "Deepa is shortest in given chain.", "Reasoning (বুদ্ধিমত্তা)", "Order Puzzles", 1),
Q("Queue puzzle: M ahead of N, O behind N but ahead of P, Q last. Who is second?", ["M order M-N-O-P-Q: second N", "O", "P", "M is first so N second"], 0, "Position 2 = N.", "Reasoning (বুদ্ধিমত্তা)", "Order Puzzles", 2),
Q("Books are stacked: Hindi is above Maths, Maths is above English, English is above History, History is above Science. Which book is on top?", ["Hindi", "Maths", "English", "History"], 0, "Chain from top: Hindi → Maths → English → History → Science.", "Reasoning (বুদ্ধিমত্তা)", "Floor Puzzles", 2),
Q("Exam ranks: Suman scored more than Rita, Rita more than Gita, Mina more than Suman. Topper?", ["Mina", "Suman", "Rita", "Gita"], 0, "Chain Mina>Suman>Rita>Gita.", "Reasoning (বুদ্ধিমত্তা)", "Order Puzzles", 1),
Q("Five poles: A taller than C, C taller than E, B tallest, D shorter than E. Shortest?", ["D", "E", "A", "C"], 0, "D below E chain end.", "Reasoning (বুদ্ধিমত্তা)", "Order Puzzles", 2),
Q("In a row, positions run A – X – B – C in that order. Who is the immediate neighbour of A on the inner side?", ["X", "B", "C", "No one"], 0, "X sits right next to A in the chain A-X-B-C.", "Reasoning (বুদ্ধিমত্তা)", "Order Puzzles", 2),

// ── Reading Comprehension Skills ──
Q("Passage: 'Trees give shade, fruit & clean air. Yet we cut them for roads and rarely plant new ones. A city without trees grows hotter every year.' Main idea:", ["Trees give fruit", "Cutting trees without replanting harms cities", "Roads are bad", "Cities need cars"], 1, "Central message, not a detail.", "English", "Reading Comprehension", 1),
Q("Same passage: 'Yet' signals:", ["Addition", "Contrast", "Example", "Conclusion end"], 1, "Benefit vs human action contrast.", "English", "Reading Comprehension", 2),
Q("Same passage, word 'rarely' means:", ["Often", "Seldom/almost never", "Daily", "Happily"], 1, "Vocabulary in context.", "English", "Reading Comprehension", 1),
Q("RC strategy: questions with 'according to the passage' must be answered:", ["From your opinion", "Only from passage evidence", "From general knowledge contrary to text", "Guess"], 1, "Text-bound answers.", "English", "Reading Comprehension", 1),
Q("Inference question differs from fact question because inference needs:", ["Copy line", "Reading between lines (conclusion from clues)", "Dictionary only", "Title"], 1, "Implied meaning.", "English", "Reading Comprehension", 2),
Q("Skimming a passage first helps in:", ["Memorising all", "Getting gist & structure before detail questions", " Skipping exam", "Copying"], 1, "2-pass method: skim → scan for answers.", "English", "Reading Comprehension", 2),
Q("Tone of author in tree passage is:", ["Celebratory", "Concerned/warning", "Comic", "Angry at trees"], 1, "Concern for environment.", "English", "Reading Comprehension", 3),
Q("'Title' question: best title for the passage:", ["'Fruits of Trees'", "'Save Trees, Save Cities'", "'Roads of India'", "'Hot Summers only'"], 1, "Title covers whole passage.", "English", "Reading Comprehension", 2),

// ── Darjeeling & Hills Deep ──
Q("Darjeeling Himalayan Railway (Toy Train) UNESCO status year:", ["1999 (World Heritage)", "2005", "1981", "2010"], 0, "Mountain Railways of India listing began with DHR 1999.", "West Bengal GK", "Darjeeling & Hills", 1),
Q("Darjeeling tea gardens were started commercially after:", ["Dr. Archibald Campbell planted Chinese seeds (1840s)", "British gifted gardens 1900", "Nepal king order", "Mughal era"], 0, "Campbell's 1841 experiments → commercial gardens by 1850s-60s.", "West Bengal GK", "Darjeeling Hills", 2),
Q("Gorkhaland Territorial Administration (GTA) formed (2011) by agreement among:", ["Centre only", "Centre, WB Govt & Gorkha Janmukti Morcha (tripartite)", "Nepal-India", "Sikkim-WB"], 1, "Semi-autonomous hill council replacing DGHC.", "West Bengal GK", "Darjeeling Hills", 2),
Q("Tiger Hill (Darjeeling) is famous for:", ["Tea factory", "Sunrise over Kanchenjunga (Everest visible on clear days)", "Skiing", "Airport"], 1, "2590 m viewpoint near Ghoom.", "West Bengal GK", "Darjeeling Hills", 1),
Q("The 'Queen of the Hills' Darjeeling was summer capital of:", ["Nepal", "Bengal Presidency (British)", "Bhutan", "Sikkim permanently gifted 1947"], 1, "From Sikkim lease (1835) to hill station capital.", "West Bengal GK", "Darjeeling Hills", 2),
Q("Sandakphu (3,636 m) in Singalila is WB's:", ["Lowest point", "Highest peak — view of Everest-Kanchenjunga-Makalu-Lhotse (4 of top 5)", "Tea estate", "Port"], 1, "'Sleeping Buddha' Kanchenjunga view.", "West Bengal GK", "Darjeeling Hills", 2),
Q("Mirik & Kurseong are hill towns of district:", ["Darjeeling region (Kurseong in Darjeeling district, Mirik too)", "Kalimpong only both", "Jalpaiguri plain", "Alipurduar"], 0, "Kurseong 'Land of White Orchids'.", "West Bengal GK", "Darjeeling Hills", 3),
Q("Neora Valley National Park is in:", ["Kalimpong district", "Darjeeling town", "Siliguri", "Cooch Behar"], 0, "Virgin Himalayan forest, red panda habitat.", "West Bengal GK", "Darjeeling Hills", 2),

// ── Home Rule & Later Movements ──
Q("Home Rule League (1916) was launched by Tilak at:", ["Poona (April 1916) & Annie Besant at Madras (Sept)", "Kolkata", "Lucknow only joint", "Delhi"], 0, "Two leagues worked parallel.", "History (ভারতের ইতিহাস)", "Home Rule Movement", 2),
Q("Annie Besant's newspapers aiding Home Rule:", ["New India & Commonweal", "Kesari Hindi only", "Young India Gandhi's later", "Harijan"], 0, "Besant interned 1917 → released amid protests.", "History (ভারতের ইতিহাস)", "Home Rule Movement", 3),
Q("'Swaraj is my birthright' slogan associated with:", ["Tilak", "Gandhi first coined", "Bose", "Nehru"], 0, "Lokmanya Tilak's thunder.", "History (ভারতের ইতিহাস)", "Home Rule Movement", 1),
Q("Lucknow Session 1916 also saw return of:", ["Gandhi to India year before", "Extremists to Congress (reunion)", "Muslim League merger into Congress permanent", "INC split again"], 1, "After Surat split 1907.", "History (ভারতের ইতিহাস)", "Home Rule Movement", 2),
Q("Montagu Declaration (Aug 1917) promised:", ["Immediate purna swaraj", "Gradual responsible government in India", "Partition", "No reforms"], 1, "Secretary of State Edwin Montagu's pledge.", "History (ভারতের ইতিহাস)", "Home Rule Movement", 2),
Q("Rowlatt Act (1919) opposed as 'Black Act' because it allowed:", ["Free press", "Detention without trial", "Voting all", "Indian judges only"], 1, "Sparked nationwide hartal & Jallianwala path.", "History (ভারতের ইতিহাস)", "Home Rule Movement", 1),
Q("Jallianwala Bagh (13 April 1919) General responsible:", ["Dyer (Reginald Dyer)", "O'Dwyer governor who backed; shooter Dyer", "Irwin", "Reading"], 0, "Dyer ordered firing on unarmed Baisakhi crowd.", "History (ভারতের ইতিহাস)", "Home Rule Movement", 1),
Q("Hunter Commission enquired into:", ["Famine only", "Punjab disturbances/Jallianwala", "Salt law", "Railways"], 1, "Official whitewash angered India; Congress had own committee.", "History (ভারতের ইতিহাস)", "Home Rule Movement", 3),

// ── Amendment & Appointment Scenarios ──
Q("Scenario: Parliament passes amendment deleting basic feature of Constitution. Court may:", ["Do nothing", "Strike it down (Kesavananda basic structure)", "President veto only twice", "Automatically valid"], 1, "Basic structure inviolable.", "Polity (সংবিধান)", "Constitutional Scenarios", 2),
Q("Scenario: A state bill reserved by Governor for President (Art 201). President may:", ["Must sign in 7 days", "Give/withhold assent; can return (state), no time limit set", "Send to SC automatically", "Convert to ordinance"], 1, "Pocket delay possible at reservation stage.", "Polity (সংবিধান)", "Constitutional Scenarios", 3),
Q("Scenario: Collegium recommends judge; government can:", ["Reject forever silently", "Return once for reconsideration; if reiterated, appointment follows", "Appoint CM instead", "Election call"], 1, "Memorandum of Procedure convention.", "Polity (সংবিধান)", "Constitutional Scenarios", 3),
Q("Scenario: Money Bill passed by LS, RS suggests big changes, LS rejects all & resends — result:", ["Bill dead", "Bill deemed passed in LS form (President assent sought)", "Joint sitting", "Governor decides"], 1, "LS supremacy in money matters.", "Polity (সংবিধান)", "Constitutional Scenarios", 2),
Q("Scenario: President's Rule state assembly kept in suspended animation means:", ["Assembly dissolved forever", "Assembly alive but inactive; can be revived if proclamation revoked", "MLAs dismissed", "Elections banned 6 years"], 1, "Dissolution later only after Parliament approval per Bommai safeguards.", "Polity (সংবিধান)", "Constitutional Scenarios", 3),
Q("Scenario: Ordinance re-promulgated again & again without legislature approval — SC in Krishna Kumar Singh held:", ["Always fine", "Re-promulgation is fraud on Constitution (ordinance must be laid)", "President absolute", "State only bar"], 1, "Ordinance is emergency, temporary power.", "Polity (সংবিধান)", "Constitutional Scenarios", 3),
Q("Scenario: A fundamental right law is challenged; court severability doctrine means:", ["Whole law always falls", "Only bad part struck if separable ('doctrine of severability')", "Law saved always", "Court rewrites budget"], 1, "Valid remainder survives.", "Polity (সংবিধান)", "Constitutional Scenarios", 3),
Q("Scenario: Amendment needs state ratification when it touches:", ["Only tax rate yearly", "Federal features (e.g., 7th Schedule, representation, Art 368 itself list)", "Municipality tax", "University act"], 1, "Half states ratify for entrenched provisions.", "Polity (সংবিধান)", "Constitutional Scenarios", 2),

// ── Waste Management & Pollution Control ──
Q("The 3R principle in waste:", ["Read, Write, Repeat", "Reduce, Reuse, Recycle", "Remove, Run, Rest", "Red, Round, Right"], 1, "Reduce first — best waste is no waste.", "Science (বিজ্ঞান)", "Waste Management", 1),
Q("E-waste (old phones) is hazardous mainly due to:", ["Plastic only", "Heavy metals (lead, mercury, cadmium) inside", "Paper", "Glass"], 1, "Give to authorised e-waste recyclers only.", "Science (বিজ্ঞান)", "Waste Management", 2),
Q("Composting kitchen waste mainly produces:", ["Plastic", "Humus-rich manure & cuts landfill methane", "Smoke", "Pure water"], 1, "Wet waste → compost, not dustbin mixing.", "Science (বিজ্ঞান)", "Waste Management", 1),
Q("Segregation at source in India (SWM Rules 2016): wet, dry &:", ["Only glass", "Domestic hazardous (sanitary/medical) streams", "Rivers direct", "Burning category"], 1, "3-way household segregation duty.", "Science (বিজ্ঞান)", "Waste Management", 3),
Q("'Biomedical waste' from hospitals must be:", ["Mixed with home dustbin", "Colour-coded bag treatment (yellow/red/white/blue categories)", "Buried in playgrounds", "Thrown in ponds"], 1, "BMW Rules protect health workers & public.", "Science (বিজ্ঞান)", "Waste Management", 2),
Q("Burning plastic waste openly is harmful because it releases:", ["Oxygen", "Toxic fumes (dioxins etc.)", "Perfume", "Fertiliser ash safe"], 1, "Never burn plastic/leaves in cities.", "Science (বিজ্ঞান)", "Waste Management", 1),
Q("Sewage treatment's purpose before river discharge:", ["Colour it", "Remove solids, germs & nutrients to protect water bodies", "Add chemicals taste", "Make drinking directly stage 1"], 1, "STP stages: screening → biological → disinfection.", "Science (বিজ্ঞান)", "Waste Management", 2),
Q("'Plastic carry bag below standard thickness' bans aim at:", ["Shops profit only", "Reducing litter & drain blockage (single-use plastic phase-out 2022)", "Paper promotion forever", "Export"], 1, "SUP items banned from July 2022.", "Science (বিজ্ঞান)", "Waste Management", 2),

// ── UNESCO Heritage in India ──
Q("Taj Mahal, Agra Fort & Fatehpur Sikri UNESCO year batch Mohra: Taj inscribed:", ["1983", "1986", "2007", "1972 first list"], 0, "1983 class with Agra Fort/Ajanta-Ellora same year.", "General Knowledge", "UNESCO India", 2),
Q("Sundarbans & Kaziranga both inscribed UNESCO in decade:", ["1970s", "1980s (Kaziranga 1985, Sundarbans 1987)", "2000s", "1960s"], 1, "Natural heritage giants.", "General Knowledge", "UNESCO India", 2),
Q("Kolkata's Durga Puja was inscribed (2021) on UNESCO's:", ["World Heritage Site", "Intangible Cultural Heritage list", "Memory of World", "Biosphere"], 1, "Celebration of art & community, not a monument.", "General Knowledge", "UNESCO India", 1),
Q("'Ramappa Temple' & 'Dholavira' added (2021) are in states:", ["Telangana & Gujarat", "WB both", "TN & Kerala", "UP & MP"], 0, "Kakatiya temple & Harappan city.", "General Knowledge", "UNESCO India", 3),
Q("Santiniketan became World Heritage in:", ["2023 (Tagore's abode)", "2011", "1999", "Never"], 0, "India's 41st site then.", "General Knowledge", "UNESCO India", 2),
Q("Hoysala temples (2023) — Belur, Halebid, Somanathapura — in:", ["Karnataka", "Tamil Nadu", "Andhra", "Kerala"], 0, "'Sacred Ensembles of the Hoysalas'.", "General Knowledge", "UNESCO India", 3),
Q("India's first UNESCO sites (1983) included:", ["Only Taj", "Agra Fort, Ajanta, Ellora & Taj Mahal", "Red Fort 2007 pair", "Hampi 86"], 1, "Four founding inscriptions.", "General Knowledge", "UNESCO India", 3),
Q("'Moidams' of Ahom (Assam, 2024) are:", ["Forts", "Royal burial mounds (pyramid-like)", "Temples", "Gardens"], 1, "Charaideo Moidams — India's listing grows.", "General Knowledge", "UNESCO India", 3),

// ── Parent-Teacher Partnership ──
Q("Parent-Teacher Meetings work best when focused on:", ["Only complaints", "Child's progress, strengths first & joint action plan", "Fees only", "Comparing children"], 1, "Partnership, not blame session.", "Pedagogy (शिक्षाशास्त्र)", "Parent Partnership", 1),
Q("A simple home support for weak reader parents can do:", ["Buy costly tuition only", "15-min daily reading aloud & talk in home language", "Punish mistakes", "Stop stories"], 1, "Talk-rich home builds literacy.", "Pedagogy (शिक्षাশাস্ত্র)", "Parent Partnership", 2),
Q("School Management Committee (SMC) in government schools includes majority:", ["Officials", "Parents (75%) with mother representation", "Teachers only", "Students"], 1, "RTE community ownership.", "Pedagogy (शिक्षाशास्त्र)", "Parent Partnership", 2),
Q("Communicating bad news (child failed) to parent, teacher should:", ["Blame home", "Present work evidence + support plan & hope path", "Hide report", "Compare with topper"], 1, "Solution-focused honesty.", "Pedagogy (शिक्षाशास्त्र)", "Parent Partnership", 2),
Q("Home visit by teacher most useful for:", ["Inspection fear", "Understanding child's context (work, language, care) for support", "Fees collection only", "Punishment threat"], 1, "Context explains behaviour & absence.", "Pedagogy (शिक्षাশাস্ত্র)", "Parent Partnership", 3),
Q("Parent volunteering in school (story telling, skill day) builds:", ["Chaos only", "School-community trust & real-world learning", "Teacher load proof", "Fees"], 1, "Community as resource (NEP spirit).", "Pedagogy (शिक्षাশাস্ত্র)", "Parent Partnership", 1),
Q("For migrant parents at brick kilns, school continuity best ensured by:", ["Refusing admission mid-year", "Seasonal hostels/worksite schools & transfer records (RTE right anywhere)", "Waiting return village year end", "No records"], 1, "Education follows the child.", "Pedagogy (शिक्षाशাস্ত्र)", "Parent Partnership", 3),
Q("Digital PTM caution: sharing all children's marks in WhatsApp group:", ["Best practice", "Violates privacy — share individually", "Required by RTE", "Speed trick"], 1, "Individual confidential communication.", "Pedagogy (शिक्षাশাস্ত্র)", "Parent Partnership", 2),

// ── Digital Footprint ──
Q("'Digital footprint' means:", ["Shoe size online order", "Trail of data you leave (posts, likes, searches, location)", "Wi-Fi speed", "Screen time only"], 1, "Active (posts) + passive (tracking) footprints.", "Computer & ICT", "Digital Footprint", 1),
Q("Employers checking public social profiles before hiring teaches students to:", ["Post anything", "Keep public posts respectful & professional", "Delete all internet", "Fake accounts"], 1, "Think before you post.", "Computer & ICT", "Digital Footprint", 1),
Q("Deleted posts may still live on internet via:", ["Nowhere", "Screenshots, archives & backups", "Only memory", "Print only"], 1, "Internet rarely forgets fully.", "Computer & ICT", "Digital Footprint", 2),
Q("Location tagging every photo publicly:", ["Safe always", "Reveals home/school routine — risky for children", "Improves quality", "Mandatory"], 1, "Turn off geotags for minors.", "Computer & ICT", "Digital Footprint", 2),
Q("Right to be forgotten in India relates to:", ["Exam memory", "Data protection concept (DPDP & court rulings on de-listing)", "School attendance", "Password reset"], 1, "Privacy jurisprudence evolving.", "Computer & ICT", "Digital Footprint", 3),
Q("Oversharing personal data in quizzes ('mother's maiden name, pet, birthdate') is risky because these are often:", ["Fun only", "Password-recovery security answers (identity theft raw material)", "Marks", "Nicknames"], 1, "Guard security-question facts.", "Computer & ICT", "Digital Footprint", 3),
Q("A positive digital footprint can be built by:", ["Trolling", "Sharing learning work, certificates & kind contributions", "Fake likes", "Copying content"], 1, "Student portfolio reputation.", "Computer & ICT", "Digital Footprint", 1),
Q("Incognito mode leaves which footprint still?", ["None anywhere", "ISP/network & visited sites can log; local history only hidden", "Only ads", "Police proof total"], 1, "Private ≠ invisible.", "Computer & ICT", "Digital Footprint", 2),

// ── Cooperatives & Amul Model ──
Q("Amul model (Anand pattern) has how many tiers?", ["1", "3 (village society → district union → state federation)", "5", "2"], 1, "Farmer-owned milk miracle structure.", "Economy (অর্থনীতি)", "Cooperatives", 1),
Q("Father of India's White Revolution:", ["Verghese Kurien", "M.S. Swaminathan Green", "Norman Borlaug India lead", "Hiralal"], 0, "Kurien & Sardar Patel-inspired Kaira union.", "Economy (অর্থনীতি)", "Cooperatives", 1),
Q("Operation Flood (1970) made India:", ["Flood prone plan", "World's largest milk producer nation in later decades", "Butter importer forever", "Only Gujarat scheme small"], 1, "Milk grid from villages to cities.", "Economy (অর্থনীতি)", "Cooperatives", 2),
Q("'One person one vote' in cooperatives means:", ["Rich decide by shares", "Democratic control regardless of capital", "Govt decides", "Manager hereditary"], 1, "Cooperative principle (ICA).", "Economy (অর্থনীতি)", "Cooperatives", 1),
Q("Primary Agricultural Credit Societies (PACS) work at:", ["Village level (short-term farm credit)", " RBI HQ", "District only courts", "State bank branches replacement full"], 0, "Last-mile rural credit since 1904 Act era.", "Economy (অর্থনীতি)", "Cooperatives", 2),
Q("IFFCO & KRIBHCO are major Indian cooperatives in:", ["Textiles", "Fertilisers", "Films", "Airlines"], 1, "Farmer-owned fertiliser giants.", "Economy (অর্থনীতি)", "Cooperatives", 3),
Q("WB's famous 'Balaramapur? — Bengal's cooperative milk brand of West Bengal Cooperative Milk Producers' Federation is:", ["Mother Dairy Bengal only safal", "'Benmilk'", "Amul Bengal state brand claim", "Metro Dairy private first"], 1, "Benmilk — WB state milk federation brand.", "Economy (অর্থনীতি)", "Cooperatives", 3),
Q("Cooperative weakness often discussed:", ["Member apathy & political/government interference", "Too much democracy by design problem", "No audit legally", "Profits to farmers is weakness framing wrong"], 0, "Professional management reforms needed.", "Economy (অর্থনীতি)", "Cooperatives", 3),

// ── Leela Majumdar ──
Q("'পদি পিসির বর্মিবাক্স' এর লেখিকা:", ["লীলা মজুমদার", "মহাশ্বেতা দেবী", "আশাপূর্ণা", "সুনীল"], 0, "শিশু-কিশোর রহস্য-হাস্যের প্রিয় বই।", "Bengali (বাংলা)", "Leela Majumdar", 1),
Q("লীলা মজুমদার কোন বিখ্যাত পরিবারের (রায় পরিবার)?", ["উপেন্দ্রকিশোর তাঁর কাকা; সুকুমার-সত্যজিৎ আত্মীয়", "বন্দ্যোপাধ্যায় পরিবার", "ঠাকুরবাড়ি", "ঘোষ পরিবার শুধু বিবাহে"], 0, "রায়চৌধুরী শিল্পী-সাহিত্যিক পরিবারের কন্যা।", "Bengali (বাংলা)", "Leela Majumdar", 2),
Q("'হলদে পাখির পালক' লীলার কোন ধারার বই?", ["শিশু-উপন্যাস/কিশোর কাহিনি", "ঐতিহাসিক গবেষণা", "কবিতা", "জীবনী"], 0, "প্রকৃতি-ঘেঁষা কিশোর গদ্য।", "Bengali (বাংলা)", "Leela Majumdar", 3),
Q("লীলা মজুমদার সন্দেশ পত্রিকার সঙ্গে:", ["কখনও যুক্ত নন", "সম্পাদনা/লেখায় দীর্ঘদিন যুক্ত (সত্যজিৎ যুগেও)", "শুধু পাঠক", "বিরোধী"], 1, "শিশুসাহিত্যের প্রাণ-পত্রিকা সন্দেশে তাঁর অবদান গভীর।", "Bengali (বাংলা)", "Leela Majumdar", 2),
Q("তাঁর রচনায় শিশুদের প্রতি দৃষ্টিভঙ্গি:", ["ভয়ের", "শিশুকে সম্মানিত বুদ্ধিমান পাঠক হিসেবে দেখা", "শুধু উপদেশ", "অবজ্ঞা"], 1, "হাস্য ও বুদ্ধির মিশেলে শিশু-সম্মান।", "Bengali (বাংলা)", "Leela Majumdar", 2),
Q("'মণিকাঞ্চন' ও স্মৃতিকথা 'আর কোনোখানে' লীলার:", ["আত্মস্মৃতি (শৈশব-পরিবার)", "গোয়েন্দা", "কবিতা", "নাটক"], 0, "'আর কোনোখানে' তাঁর স্মৃতিচারণের রত্ন।", "Bengali (বাংলা)", "Leela Majumdar", 3),
Q("লীলা মজুমদারের ইংরেজি শিক্ষা ও রবীন্দ্র-সান্নিধ্য:", ["কোনো নয়", "সান্তিনিকেতনে পড়া ও রবীন্দ্রনাথের স্নেহধন্যা", "বিলেতে ডিগ্রি মাত্র", "শুধু কলকাতা কলেজ"], 1, "সান্তিনিকেতনের শৈশব তাঁর গদ্যে ছাপ।", "Bengali (বাংলা)", "Leela Majumdar", 3),
Q("'বাঁশবাগানের ভূত' ধরনের লেখায় লীলার ভূতেরা:", ["শুধু ভয়ংকর", "হাস্য-মাখা বন্ধুসুলভ (শিশু-মনে ভয় ভাঙানো)", "রক্তপিপাসু", "অনুপস্থিত"], 1, "মজার ভূত — তাঁর ট্রেডমার্ক।", "Bengali (বাংলা)", "Leela Majumdar", 2),

// ── Nai Kavita Poets ──
Q("'तार सप्तक' (1943) से शुरू प्रयोगवाद के बाद 'नई कविता' का प्रमुख मंच-पत्र:", ["'निकष' व 'नई कविता' पत्रिका (धर्मवीर भारती-रघुवंश संपादन परंपरा)", "सरस्वती केवल", "हंस केवल कथा", "चाँद"], 0, "नई कविता आंदोलन 1950 के दशक में स्फुटित।", "Hindi / हिन्दी", "नई कविता", 3),
Q("रघुवीर सहाय की कविता की पहचान:", ["मिथकीय महाकाव्य", "आम आदमी की भाषा, राजनीतिक व्यंग्य ('हँसो हँसो जल्दी हँसो')", "केवल प्रेम", "भक्ति"], 1, "पत्रकार-कवि की सामाजिक चेतना।", "Hindi / हिन्दी", "नई कविता", 2),
Q("'अंधा युग' धर्मवीर भारती का:", ["उपन्यास गुनाहों का देवता उनका उपन्यास", "काव्य-नाटक (महाभारत पश्चात नैतिक संकट)", "आत्मकथा", "कहानी संग्रह ठंडा लोहा"], 1, "अंधा युग — आधुनिक हिंदी नाट्य-शिखर।", "Hindi / हिन्दी", "नई कविता", 2),
Q("कुँवर नारायण की कविता 'आत्मजयी' आधारित है:", ["नचिकेता कथा (कठोपनिषद)", "राम कथा", "कृष्ण", "महाभारत युद्ध केवल"], 0, "आत्मजयी — ज्ञानपीठ (1995) सम्मानित कवि।", "Hindi / हिन्दी", "नई कविता", 3),
Q("सर्वेश्वर दयाल सक्सेना की प्रसिद्ध कृति:", ["'कविताएँ' से अधिक 'खूँटियों पर टंगे लोग' साठोत्तरी स्वर", "केवल बाल कविता दिनमान संपादन छवि", "मधुशाला", "यामा"], 0, "सक्सेना — व्यंग्य व साठोत्तरी संवेदना।", "Hindi / हिन्दी", "नई कविता", 3),
Q("धूमिल की कविता ('संसद से सड़क तक') का स्वर:", ["शांत भक्ति", "तीखा राजनीतिक प्रतिरोध व व्यवस्था-व्यंग्य", "प्रेम-लिरिक", "प्रकृति"], 1, "सुदामा पाण्डेय 'धूमिल' — अकविता-युग का विस्फोट।", "Hindi / हिन्दी", "नई कविता", 2),
Q("अज्ञेय के बाद प्रयोगधर्मिता के कवि शमशेर बहादुर सिंह की शैली:", ["सरल घोषणा", "बिम्ब-घनत्व व चित्रकला-सी अमूर्तता", "दोहा-चौपाई", "केवल गीत"], 1, "'कवियों के कवि' कहे गए शमशेर।", "Hindi / हिन्दी", "नई कविता", 3),
Q("'नई कविता' सामान्यतः छायावाद से भिन्न है क्योंकि:", ["छंद अनिवार्य", "बौद्धिकता, यथार्थ, आम जीवन व मुक्त अभिव्यक्ति", "केवल प्रकृति", "पौराणिक निर्भरता"], 1, "आधुनिक बोध ही नई कविता की धुरी है।", "Hindi / हिन्दी", "नई कविता", 1),
];
