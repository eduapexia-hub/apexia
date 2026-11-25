// Apexia Step 72 — Content Batch 46: time-distance advanced / seating / reported speech / WB dams / Mughal admin / FD-DPSP / digestion / Indian sport / Piaget-Vygotsky / internet / RBI / Madhusudan / Premchand. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch45Questions: BankQ[] = [
// ── Time, Speed & Distance Advanced ──
Q("Convert 72 km/h to m/s.", ["20 m/s", "18 m/s", "25 m/s", "15 m/s"], 0, "×5/18: 72×5/18 = 20 m/s.", "Maths", "Speed Conversion", 1),
Q("A train crosses a pole in 9 s at 90 km/h. Train length?", ["200 m", "225 m", "250 m", "180 m"], 1, "90 km/h = 25 m/s; 25×9 = 225 m.", "Maths", "Trains", 2),
Q("Two trains 120 m & 80 m approach at 60 & 40 km/h. Time to cross each other?", ["5.4 s", "7.2 s", "6 s", "8 s"], 1, "Relative 100 km/h = 250/9 m/s; distance 200 m → 200×9/250 = 7.2 s.", "Maths", "Trains", 3),
Q("A man rows 12 km downstream in 2 h, upstream in 3 h. Stream speed?", ["0.5 km/h", "1 km/h", "1.5 km/h", "2 km/h"], 1, "Down 6, up 4; stream = (6−4)/2 = 1 km/h.", "Maths", "Boats & Streams", 2),
Q("Walking at 3/4 speed, a man is 20 min late. Usual time?", ["40 min", "50 min", "60 min", "80 min"], 2, "Time ratio inverse 4:3; extra 1 part = 20 → usual 3 parts = 60 min.", "Maths", "Time & Distance", 3),
Q("A 270 m train at 120 km/h crosses a platform in 18 s. Platform length?", ["300 m", "330 m", "360 m", "270 m"], 1, "Speed 100/3 m/s; in 18 s = 600 m; platform = 600−270 = 330 m.", "Maths", "Trains", 3),
Q("Average speed for 60 km at 30 km/h then 60 km at 60 km/h?", ["45 km/h", "40 km/h", "48 km/h", "42 km/h"], 1, "Harmonic: total 120 km / (2+1) h = 40 km/h.", "Maths", "Average Speed", 2),
Q("Sound travels 332 m/s. Thunder heard 3 s after flash: cloud distance?", ["996 m", "664 m", "1,328 m", "110 m"], 0, "332×3 = 996 m ≈ 1 km.", "Maths", "Time & Distance", 1),

// ── Seating Arrangement Reasoning ──
Q("P, Q, R sit in a row. P is left of Q, R is right of Q. Who is in the middle?", ["P", "Q", "R", "Cannot say"], 1, "Order P–Q–R; Q is middle.", "Reasoning (বুদ্ধিমত্তা)", "Seating", 1),
Q("In a circle, A faces centre, B is right of A, C is left of A. Opposite A sits D. Who is between B and D if order is A-B-D-C clockwise?", ["B itself", "No one — B and D are adjacent", "C", "A"], 1, "Clockwise A-B-D-C: B sits next to D.", "Reasoning (বুদ্ধিমত্তা)", "Seating", 2),
Q("Five friends: M is taller than N but shorter than O; P is tallest; Q is shortest. Who is second tallest?", ["M", "N", "O", "Q"], 2, "P > O > M > N > Q; second = O.", "Reasoning (বুদ্ধিমত্তা)", "Ranking", 2),
Q("In a row of 40, Ravi is 12th from left. His rank from right?", ["28th", "29th", "27th", "30th"], 1, "40−12+1 = 29th.", "Reasoning (বুদ্ধিমত্তা)", "Ranking", 1),
Q("Six people sit facing north: A at an end, B next to A, C in middle pair... If order is A-B-C-D-E-F, who is 4th from left?", ["C", "D", "E", "B"], 1, "Positions: A1 B2 C3 D4 E5 F6.", "Reasoning (বুদ্ধিমত্তা)", "Seating", 1),
Q("X is brother of Y; Y is mother of Z. X is Z's:", ["Father", "Maternal uncle", "Grandfather", "Cousin"], 1, "Mother's brother = maternal uncle (মামা).", "Reasoning (বুদ্ধিমত্তা)", "Seating", 1),
Q("A queue: S is ahead of T, T ahead of U, V is behind U but ahead of W. Who is last?", ["U", "V", "W", "T"], 2, "S-T-U-V-W; last = W.", "Reasoning (বুদ্ধিমত্তা)", "Seating", 2),
Q("Interchanging ranks: a boy 10th from left & 15th from right in a row — total boys?", ["24", "25", "23", "26"], 0, "10+15−1 = 24.", "Reasoning (বুদ্ধিমত্তা)", "Ranking", 2),

// ── Reported Speech ──
Q("Direct: He said, 'I am busy today.' Reported:", ["He said that he was busy that day.", "He said that he is busy today.", "He said he had busy that day.", "He says he was busy."], 0, "Present→past, today→that day.", "English", "Reported Speech", 2),
Q("She said, 'I will come tomorrow.' →", ["She said she will come tomorrow.", "She said that she would come the next day.", "She said she would came next day.", "She says she would come."], 1, "Will→would, tomorrow→the next day.", "English", "Reported Speech", 2),
Q("Reported: The teacher said that the Earth revolves round the Sun. This stays present because:", ["Grammar error", "Universal truth", "Past event", "Habit of teacher"], 1, "Universal truths don't backshift.", "English", "Reported Speech", 2),
Q("Direct: 'Open the door,' he said to me. Reported:", ["He told me to open the door.", "He said me open door.", "He told that open the door.", "He asked door open."], 0, "Imperative → told + to-infinitive.", "English", "Reported Speech", 1),
Q("Direct: Ram said, 'Did you see the film?' Reported:", ["Ram asked if I had seen the film.", "Ram asked did I see film.", "Ram said if I saw film.", "Ram asked that I seen film."], 0, "Yes/no question → if/whether + past perfect.", "English", "Reported Speech", 3),
Q("Direct: She said, 'Alas! I have lost my purse.' Reported:", ["She exclaimed sadly that she had lost her purse.", "She said alas she loses purse.", "She exclaimed purse lost.", "She told alas lost."], 0, "Alas → exclaimed sadly/with sorrow.", "English", "Reported Speech", 3),
Q("Direct: Mother said to me, 'Don't waste time.' Reported:", ["Mother advised me not to waste time.", "Mother said me don't waste.", "Mother told not waste time me.", "Mother asked waste not."], 0, "Negative imperative → advised/told + not to.", "English", "Reported Speech", 2),
Q("Choose correct: He asked me where ___ going.", ["was I", "I was", "am I", "I am going was"], 1, "Reported question = statement order: I was.", "English", "Reported Speech", 2),

// ── West Bengal Rivers, Dams & Projects ──
Q("Farakka Barrage (1975) mainly helps:", ["Generate hydel power only", "Flush silt & improve Kolkata Port navigability", "Irrigate Darjeeling tea", "Supply drinking water to Siliguri"], 1, "Diverts Ganga water into Bhagirathi-Hooghly to flush silt from Kolkata port.", "West Bengal GK", "Dams & Projects", 2),
Q("DVC (1948) — India's first multipurpose river valley project — is on river:", ["Damodar", "Subarnarekha", "Kangsabati", "Mayurakshi"], 0, "Damodar Valley Corporation, modelled on the Tennessee Valley Authority.", "West Bengal GK", "Dams & Projects", 2),
Q("Maithon & Panchet dams are part of:", ["Mayurakshi project", "DVC system on Barakar-Damodar", "Kangsabati project", "Teesta project"], 1, "Maithon on Barakar, Panchet on Damodar — DVC flood control + power.", "West Bengal GK", "Dams & Projects", 2),
Q("Kangsabati (Kansai) project with Mukutmanipur dam serves mainly:", ["North Bengal tea", "Bankura-Purulia-Medinipur irrigation", "Kolkata water supply", "Sundarbans fisheries"], 1, "Mukutmanipur (Bankura) — among India's longest earthen dams.", "West Bengal GK", "Dams & Projects", 3),
Q("Mayurakshi project (Massanjore Dam, 'Canada Dam') is in:", ["Birbhum (dam in Jharkhand border area)", "Darjeeling", "Cooch Behar", "Howrah"], 0, "Massanjore on Mayurakshi, built with Canadian aid — hence 'Canada Dam'.", "West Bengal GK", "Dams & Projects", 3),
Q("Teesta Barrage project (Gajoldoba) benefits:", ["South 24 Parganas", "North Bengal districts", "Purulia plateau", "Kolkata suburbs"], 1, "Gajoldoba barrage on Teesta irrigates Jalpaiguri-Cooch Behar-North Dinajpur belt.", "West Bengal GK", "Dams & Projects", 2),
Q("'Sorrow of Bengal' before DVC control was river:", ["Hooghly", "Damodar", "Ichhamati", "Rupnarayan"], 1, "Damodar's devastating floods earned it the name 'Sorrow of Bengal'.", "West Bengal GK", "Dams & Projects", 1),
Q("Subarnarekha rises and flows through WB mainly in district:", ["Jhargram", "Darjeeling", "Malda", "Nadia"], 0, "Subarnarekha skims Jhargram/West Medinipur border toward Odisha coast.", "West Bengal GK", "Dams & Projects", 2),

// ── Mughal Administration ──
Q("The Mansabdari system was introduced by:", ["Babur", "Akbar", "Jahangir", "Aurangzeb"], 1, "Akbar organised nobles by zat (rank) & sawar (cavalry) ranks.", "History (ভারতের ইতিহাস)", "Mughal Administration", 1),
Q("'Zabt' revenue system of Akbar was systematised by:", ["Birbal", "Todar Mal", "Abul Fazl", "Man Singh"], 1, "Raja Todar Mal, finance minister — land measured, average produce taxed.", "History (ভারতের ইতিহাস)", "Mughal Administration", 2),
Q("Akbar abolished the jizya tax in:", ["1556", "1564", "1582", "1605"], 1, "Jizya on non-Muslims abolished 1564; pilgrimage tax 1563.", "History (ভারতের ইতিহাস)", "Mughal Administration", 2),
Q("'Din-i-Ilahi' (1582) was proclaimed by:", ["Akbar", "Humayun", "Shah Jahan", "Dara Shikoh"], 0, "Akbar's syncretic order — part of his Sulh-i-Kul (peace with all) policy.", "History (ভারতের ইতিহাস)", "Mughal Administration", 1),
Q("The Mughal court chronicle 'Ain-i-Akbari' was written by:", ["Badauni", "Abul Fazl", "Faizi", "Gulbadan Begum"], 1, "Abul Fazl — Ain-i-Akbari is part of the Akbarnama.", "History (ভারতের ইতিহাস)", "Mughal Administration", 1),
Q("Shah Jahan shifted the Mughal capital to:", ["Agra permanently", "Delhi (Shahjahanabad)", "Fatehpur Sikri", "Lahore"], 1, "Shahjahanabad (Old Delhi) with Red Fort & Jama Masjid (1648).", "History (ভারতের ইতিহাস)", "Mughal Administration", 2),
Q("Aurangzeb reimposed jizya in:", ["1658", "1679", "1681", "1707"], 1, "Reimposed 1679 — a factor in Rajput/Maratha discontent.", "History (ভারতের ইতিহাস)", "Mughal Administration", 2),
Q("Mughal land revenue demand under zabt was generally:", ["One-half of produce", "One-third of produce", "One-sixth", "One-tenth"], 1, "State demand ~ one-third of average produce, cash preferred.", "History (ভারতের ইতিহাস)", "Mughal Administration", 3),

// ── Fundamental Duties & DPSP ──
Q("Fundamental Duties were added by which amendment?", ["42nd (1976)", "44th (1978)", "52nd (1985)", "73rd (1992)"], 0, "42nd Amendment on Swaran Singh Committee — Part IVA, Art 51A.", "Polity (সংবিধান)", "Fundamental Duties", 1),
Q("Originally Fundamental Duties numbered 10; the 11th (parent's duty for child's education) came via:", ["86th Amendment (2002)", "91st (2003)", "97th (2011)", "101st (2016)"], 0, "86th Amendment added 51A(k) with RTE-era Art 21A.", "Polity (সংবিধান)", "Fundamental Duties", 2),
Q("Fundamental Duties are borrowed from the constitution of:", ["USA", "USSR (Russia)", "Japan only", "Ireland"], 1, "Duties concept from USSR; DPSP from Ireland; rights from USA.", "Polity (সংবিধান)", "Fundamental Duties", 2),
Q("DPSPs are contained in Part:", ["III", "IV (Art 36-51)", "IVA", "V"], 1, "Directive Principles of State Policy — Part IV, non-justiciable.", "Polity (সংবিধান)", "DPSP", 1),
Q("'The State shall strive to promote the welfare of the people...' — this DPSP essence is in Article:", ["38", "39", "40", "44"], 0, "Art 38 — social order with justice: social, economic, political.", "Polity (সংবিধান)", "DPSP", 2),
Q("Uniform Civil Code for citizens is directed by Article:", ["42", "43", "44", "45"], 2, "Art 44 — UPSC favourite DPSP.", "Polity (সংবিধান)", "DPSP", 1),
Q("Organisation of village panchayats is in Article:", ["40", "39A", "43", "47"], 0, "Art 40 — realised through 73rd Amendment (1992).", "Polity (সংবিধান)", "DPSP", 2),
Q("In Minerva Mills (1980), the Supreme Court held FRs & DPSPs:", ["FRs always supreme", "Must be read in harmony — balance is basic structure", "DPSPs supreme", "DPSPs void"], 1, "Harmonious balance between Parts III & IV is part of basic structure.", "Polity (সংবিধান)", "DPSP", 3),

// ── Human Digestive System ──
Q("Digestion of starch begins in the mouth by enzyme:", ["Pepsin", "Salivary amylase (ptyalin)", "Lipase", "Trypsin"], 1, "Ptyalin converts starch → sugars; that's why chewed rice tastes sweet.", "Science (বিজ্ঞান)", "Digestion", 1),
Q("The stomach's HCl is secreted by:", ["Chief cells", "Parietal (oxyntic) cells", "Goblet cells", "G-cells only"], 1, "Parietal cells secrete HCl; chief cells secrete pepsinogen.", "Science (বিজ্ঞান)", "Digestion", 3),
Q("Maximum absorption of nutrients occurs in:", ["Stomach", "Small intestine (villi)", "Large intestine", "Liver"], 1, "Villi & microvilli give huge surface area in the ileum.", "Science (বিজ্ঞান)", "Digestion", 1),
Q("Bile is produced by liver and stored in:", ["Pancreas", "Gall bladder", "Spleen", "Appendix"], 1, "Gall bladder stores & concentrates bile; bile emulsifies fats.", "Science (বিজ্ঞান)", "Digestion", 1),
Q("Which juice contains enzymes for ALL food types (carbs, protein, fat)?", ["Gastric juice", "Pancreatic juice", "Bile", "Saliva"], 1, "Pancreatic juice — 'complete digestive juice'.", "Science (বিজ্ঞান)", "Digestion", 2),
Q("The enzyme pepsin acts best in:", ["Alkaline medium", "Acidic medium (pH ~2)", "Neutral pH 7", "Any pH"], 1, "Pepsin needs stomach acid; trypsin later needs alkaline medium.", "Science (বিজ্ঞান)", "Digestion", 2),
Q("Water and mineral absorption mainly happens in:", ["Ileum", "Colon (large intestine)", "Duodenum", "Oesophagus"], 1, "Colon absorbs water → semi-solid faeces.", "Science (বিজ্ঞান)", "Digestion", 2),
Q("Villi absorb fatty acids & glycerol mainly into:", ["Blood capillaries directly", "Lacteals (lymph)", "Hepatic portal vein", "Bile duct"], 1, "Fats enter lacteals (lymph); sugars/amino acids enter blood capillaries.", "Science (বিজ্ঞান)", "Digestion", 3),

// ── Indian Sport ──
Q("India's first individual Olympic gold medallist:", ["Leander Paes", "Abhinav Bindra (2008 shooting)", "Karnam Malleswari", "Neeraj Chopra"], 1, "Abhinav Bindra, 10 m air rifle, Beijing 2008.", "General Knowledge", "Indian Sport", 1),
Q("Neeraj Chopra won India's first Olympic athletics gold in:", ["Javelin, Tokyo 2020", "Shot put, Rio", "Javelin, Paris only", "Discus, Tokyo"], 0, "Neeraj's 87.58 m javelin gold, Tokyo 2020 — first track-&-field gold.", "General Knowledge", "Indian Sport", 1),
Q("India has won most Olympic hockey golds — total:", ["5", "6", "8", "9"], 2, "8 hockey golds (1928–1980), the world record for a team.", "General Knowledge", "Indian Sport", 2),
Q("'Flying Sikh' Milkha Singh finished 4th in 400 m at Olympics:", ["Rome 1960", "Tokyo 1964", "Melbourne 1956", "London 2012"], 0, "Milkha Singh's famous 4th place, Rome 1960.", "General Knowledge", "Indian Sport", 2),
Q("P.V. Sindhu is the first Indian woman to win:", ["World championship & two Olympic medals (badminton)", "Chess world title", "Wimbledon title", "Boxing world title"], 0, "Sindhu: Rio silver, Tokyo bronze, 2019 World Champion.", "General Knowledge", "Indian Sport", 2),
Q("India's first cricket World Cup win captain:", ["Sunil Gavaskar", "Kapil Dev (1983)", "M.S. Dhoni", "Sourav Ganguly"], 1, "Kapil Dev's Devils beat West Indies at Lord's, 1983.", "General Knowledge", "Indian Sport", 1),
Q("Viswanathan Anand became India's first chess Grandmaster in:", ["1988", "1995", "2000", "1980"], 0, "Anand, first Indian GM (1988), five-time World Champion.", "General Knowledge", "Indian Sport", 3),
Q("'Dhing Express' Hima Das is famous in:", ["Boxing", "Sprint (400 m)", "Wrestling", "Shooting"], 1, "Hima Das, Assam sprinter — U-20 World 400 m champion 2018.", "General Knowledge", "Indian Sport", 2),

// ── Piaget & Vygotsky (Pedagogy) ──
Q("In Piaget's stages, 'object permanence' develops in:", ["Sensorimotor (0–2 y)", "Pre-operational", "Concrete operational", "Formal operational"], 0, "Infants learn objects exist even when hidden (~8 months).", "Pedagogy (शिक्षाशास्त्र)", "Piaget & Vygotsky", 2),
Q("A 5-year-old thinks a tall thin glass has 'more' water than a short wide one with same water. Piaget calls this lack of:", ["Egocentrism", "Conservation", "Reversibility only speech", "Scaffolding"], 1, "Conservation develops in concrete operational stage (7–11).", "Pedagogy (शिक्षाशास्त्र)", "Piaget & Vygotsky", 2),
Q("Vygotsky's ZPD means:", ["Zone of strict discipline", "Gap between what a child does alone vs with help", "Zero practice day", "Zone of perfect development"], 1, "Zone of Proximal Development — teach just above independent level.", "Pedagogy (शिक्षाशास्त्र)", "Piaget & Vygotsky", 1),
Q("A senior student hints step-by-step until a junior solves the sum. This is Vygotsky '__' called:", ["Assimilation", "Scaffolding", "Equilibration", "Seriation"], 1, "Scaffolding — support withdrawn as competence grows.", "Pedagogy (शिक्षाशास्त्र)", "Piaget & Vygotsky", 2),
Q("Piaget's term for fitting new experience into an existing schema:", ["Accommodation", "Assimilation", "Adaptation organ", "Maturation"], 1, "Assimilation = fit in; accommodation = change the schema.", "Pedagogy (शिक्षाशास्त्र)", "Piaget & Vygotsky", 3),
Q("Hypothetical-deductive reasoning ('if…then' abstract thought) marks Piaget's:", ["Sensorimotor", "Pre-operational", "Formal operational (11+)", "Concrete operational"], 2, "Formal operational — abstract, scientific reasoning.", "Pedagogy (शिक्षाशास्त्र)", "Piaget & Vygotsky", 2),
Q("According to Vygotsky, the primary tool of learning is:", ["Textbook", "Language & social interaction", "Punishment", "Silent study"], 1, "Learning is social first, individual later — language is the master tool.", "Pedagogy (शिक्षाशास्त्र)", "Piaget & Vygotsky", 1),
Q("A teacher pairs a weak reader with a slightly stronger peer for guided reading. Theory applied?", ["Piaget stages", "Vygotsky ZPD via MKO (more knowledgeable other)", "Skinner only", "Thorndike law"], 1, "Peer as MKO working inside the weak reader's ZPD.", "Pedagogy (शिक्षाशास्त्र)", "Piaget & Vygotsky", 3),

// ── Internet & Browsers ──
Q("'WWW' was invented by:", ["Bill Gates", "Tim Berners-Lee (1989, CERN)", "Steve Jobs", "Vint Cerf alone"], 1, "Tim Berners-Lee at CERN — first website 1991.", "Computer & ICT", "Internet Basics", 1),
Q("A website's unique address like www.apexia.in is called:", ["IP only", "URL", "HTML", "HTTP"], 1, "URL = Uniform Resource Locator.", "Computer & ICT", "Internet Basics", 1),
Q("Which protocol secures website data transfer (padlock icon)?", ["FTP", "HTTPS", "SMTP", "POP3"], 1, "HTTPS encrypts browser–server traffic.", "Computer & ICT", "Internet Basics", 1),
Q("'Cookies' in a browser are:", ["Virus files", "Small data files storing site preferences/logins", "Image files", "Antivirus updates"], 1, "Cookies remember logins/settings; clear them to fix some login issues.", "Computer & ICT", "Internet Basics", 2),
Q("Incognito/private mode mainly:", ["Makes you invisible to ISP fully", "Doesn't save history/cookies on that device", "Blocks all ads", "Speeds internet"], 1, "It limits local traces; ISP/sites can still see activity.", "Computer & ICT", "Internet Basics", 2),
Q("DNS works like the internet's:", ["Post office", "Phone book — converts names to IP addresses", "Bank locker", "Search engine"], 1, "Domain Name System translates names (apexia.in) to numbers.", "Computer & ICT", "Internet Basics", 2),
Q("Which is a search engine?", ["Chrome", "Google Search", "Gmail", "Windows"], 1, "Chrome is a browser; Google Search is the search engine inside it.", "Computer & ICT", "Internet Basics", 1),
Q("Downloading a file 'from cloud' means it is stored:", ["In the sky", "On remote servers accessed via internet", "In RAM only", "On a CD"], 1, "Cloud = data centres; accessible anywhere with login.", "Computer & ICT", "Internet Basics", 1),

// ── RBI & Banking ──
Q("The Reserve Bank of India was established in:", ["1935", "1947", "1950", "1969"], 0, "RBI Act 1934; RBI began 1 April 1935; nationalised 1949.", "Economy (অর্থনীতি)", "RBI & Banks", 1),
Q("Bank rate / Repo rate is decided by RBI's:", ["Board of Governors", "Monetary Policy Committee (MPC)", "Finance Ministry", "SEBI"], 1, "6-member MPC (2016) sets repo rate by majority vote.", "Economy (অর্থনীতি)", "RBI & Banks", 2),
Q("Raising CRR by RBI will generally:", ["Increase bank lending capacity", "Reduce money available with banks", "Lower inflation instantly to zero", "Increase exports"], 1, "Higher Cash Reserve Ratio locks more funds with RBI.", "Economy (অর্থনীতি)", "RBI & Banks", 2),
Q("14 major banks were nationalised in India in:", ["1955", "1969", "1980 only", "1991"], 1, "1969 (14 banks); 6 more in 1980.", "Economy (অর্থনীতি)", "RBI & Banks", 1),
Q("'Banker to the Government' and 'lender of last resort' is:", ["SBI", "RBI", "NABARD", "SEBI"], 1, "RBI manages govt debt & rescues banks in crisis.", "Economy (অর্থনীতি)", "RBI & Banks", 1),
Q("DICGC insures bank deposits (2020 onwards) up to:", ["₹1 lakh", "₹5 lakh per depositor per bank", "₹10 lakh", "Unlimited"], 1, "Deposit insurance raised to ₹5 lakh in Budget 2020.", "Economy (অর্থনীতি)", "RBI & Banks", 2),
Q("The ₹ symbol for Indian Rupee was designed by:", ["D. Udaya Kumar", "Nandan Nilekani", "Raghuram Rajan", "A team at RBI"], 0, "D. Udaya Kumar's design adopted 2010 — Devanagari र + Roman R.", "Economy (অর্থনীতি)", "RBI & Banks", 3),
Q("Priority sector lending target for domestic banks is mainly aimed at:", ["Large corporates", "Agriculture, MSME, weaker sections", "Foreign banks", "Stock markets"], 1, "PSL ensures credit flows to neglected but vital sectors.", "Economy (অর্থনীতি)", "RBI & Banks", 2),

// ── Michael Madhusudan Dutt ──
Q("Michael Madhusudan Dutt introduced blank verse (অমিত্রাক্ষর) in Bengali through:", ["Tilottamasambhab (1860)", "Meghnad Badh Kabya", "Brajanagana", "Birangana"], 0, "Tilottamasambhab Kabya first used amitrakshar chhanda.", "Bengali (বাংলা)", "Madhusudan Dutt", 2),
Q("'মেঘনাদবধ কাব্য' (1861) retells the Ramayana from the viewpoint of:", ["Rama as hero", "Meghnad/Ravana's side with sympathy", "Sita's exile only", "Hanuman's journey"], 1, "Madhusudan's epic makes Meghnad tragic-heroic — a daring reversal.", "Bengali (বাংলা)", "Madhusudan Dutt", 1),
Q("Madhusudan's farces (প্রহসন) include:", ["'একেই কি বলে সভ্যতা' ও 'বুড় সালিকের ঘাড়ে রোঁ'", "'কৃষ্ণকুমারী' only", "'শর্মিষ্ঠা' only", "'চৈতন্যলীলা'"], 0, "His two farces satirise Young Bengal & old hypocrisy.", "Bengali (বাংলা)", "Madhusudan Dutt", 3),
Q("'বীরাঙ্গনা কাব্য' is written in the form of:", ["Dramatic letters from heroines", "A novel", "Folk ballads", "Sonnets only"], 0, "Epistles of mythological heroines (modelled on Ovid's Heroides).", "Bengali (বাংলা)", "Madhusudan Dutt", 3),
Q("Madhusudan also pioneered the Bengali:", ["Novel", "Sonnet (চতুর্দশপদী)", "Detective story", "Essay"], 1, "He introduced the sonnet form into Bengali poetry.", "Bengali (বাংলা)", "Madhusudan Dutt", 2),
Q("His first Bengali play was:", ["শর্মিষ্ঠা (1859)", "পদ্মাবতী", "কৃষ্ণকুমারী", "মায়াকানন"], 0, "Sharmistha (1859) — first Bengali play in Western dramatic style.", "Bengali (বাংলা)", "Madhusudan Dutt", 3),
Q("Madhusudan wrote his early works in which language before Bengali?", ["French", "English ('The Captive Ladie', 1849)", "Sanskrit", "Persian"], 1, "He first aspired to fame as an English poet.", "Bengali (বাংলা)", "Madhusudan Dutt", 2),
Q("The famous line 'জন্মভূমি' sonnet 'বঙ্গভূমির প্রতি' expresses Madhusudan's:", ["Hatred of Bengal", "Deep love/longing for motherland from abroad", "Travel diary", "Religious hymn"], 1, "'রেখো, মা, দাসেরে মনে' — exile's plea to Bengal.", "Bengali (বাংলা)", "Madhusudan Dutt", 2),

// ── Premchand Deep Dive ──
Q("प्रेमचंद का असली नाम था:", ["धनपत राय श्रीवास्तव", "जयशंकर प्रसाद", "सुदर्शन राय", "मुंशी हरदयाल"], 0, "धनपत राय — पहले 'नवाब राय' नाम से उर्दू में लिखते थे।", "Hindi / हिन्दी", "प्रेमचंद", 1),
Q("'गोदान' (1936) के नायक किसान का नाम:", ["होरी", "गोबर", "धनिया", "मातादीन"], 0, "होरी-धनिया की त्रासदी — हिंदी उपन्यास की सर्वोच्च कृतियों में।", "Hindi / हिन्दी", "प्रेमचंद", 1),
Q("कहानी 'ईदगाह' का बालक हामिद बाज़ार से खरीदता है:", ["मिठाई", "खिलौना", "चिमटा (दादी के लिए)", "कपड़े"], 2, "हामिद ने दादी के जलते हाथों के लिए चिमटा खरीदा — प्रेम, त्याग का प्रतीक।", "Hindi / हिन्दी", "प्रेमचंद", 1),
Q("'कफ़न' कहानी के पात्र घीसू-माधव हैं:", ["अमीर ज़मींदार", "अत्यंत गरीब, काम से बचने वाले मजदूर", "सिपाही", "पंडित"], 1, "कफ़न — गरीबी में मानवीय संवेदना के क्षरण की कठोर कहानी।", "Hindi / हिन्दी", "प्रेमचंद", 2),
Q("प्रेमचंद ने किस पत्रिका का संपादन किया?", ["सरस्वती", "हंस व जागरण", "धर्मयुग", "कादम्बिनी"], 1, "हंस (1930) प्रेमचंद की प्रसिद्ध पत्रिका — प्रगतिशील मंच।", "Hindi / हिन्दी", "प्रेमचंद", 2),
Q("'प्रेमाश्रम', 'सेवासदन', 'रंगभूमि', 'निर्मला' — ये सभी हैं प्रेमचंद के:", ["नाटक", "उपन्यास", "कविता-संग्रह", "निबंध"], 1, "सेवासदन (1918) उनका पहला प्रमुख हिंदी उपन्यास।", "Hindi / हिन्दी", "प्रेमचंद", 2),
Q("प्रेमचंद को किस उपाधि से जाना जाता है?", ["कथा-सम्राट / उपन्यास-सम्राट", "महाकवि", "राष्ट्रकवि", "युग-चारण"], 0, "'उपन्यास-सम्राट' — किसानों-मजदूरों की आवाज़।", "Hindi / हिन्दी", "प्रेमचंद", 1),
Q("कहानी 'नमक का दारोगा' में देशभक्ति/ईमानदारी का प्रतीक पात्र:", ["वंशीधर", "अलोपीदीन", "बदलू सिंह", "मुंशी जी"], 0, "पंडित वंशीधर — धन पर कर्तव्य की विजय।", "Hindi / हिन्दी", "प्रेमचंद", 2),
];
