// Apexia Step 75 — Content Batch 49: interest advanced / coding advanced / one-word advanced / Bengal food culture / British Acts timeline / Panchayati Raj deep / sound / UN & world bodies / RTE inclusive / email etiquette / MSP agriculture / Jibanananda / Maithilisharan Gupt & modern Hindi poets. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch48Questions: BankQ[] = [
// ── Interest Advanced ──
Q("Difference between CI & SI for 2 years at 10% on ₹5,000:", ["₹25", "₹50", "₹100", "₹75"], 1, "Difference = P(r/100)² = 5000×0.01 = ₹50.", "Maths", "Interest Advanced", 2),
Q("A sum doubles in 5 years at simple interest. Rate?", ["10%", "20%", "25%", "15%"], 1, "Interest = principal: r = 100/5 = 20%.", "Maths", "Interest Advanced", 2),
Q("₹8,000 at 5% CI for 2 years amounts to:", ["₹8,820", "₹8,800", "₹8,840", "₹9,000"], 0, "8000×1.05² = 8000×1.1025 = ₹8,820.", "Maths", "Interest Advanced", 1),
Q("SI on ₹12,000 at 8% for 2.5 years:", ["₹2,400", "₹2,200", "₹2,600", "₹1,920"], 0, "12000×8×2.5/100 = ₹2,400.", "Maths", "Interest Advanced", 1),
Q("At what rate will ₹6,250 become ₹7,840 in 2 years (CI)?", ["10%", "12%", "8%", "15%"], 1, "7840/6250 = 1.2544 = 1.12² → 12%.", "Maths", "Interest Advanced", 3),
Q("A loan of ₹10,000 repaid in 2 equal annual instalments at 10% CI — each instalment approx:", ["₹5,762", "₹5,500", "₹6,050", "₹5,238"], 0, "x/1.1 + x/1.21 = 10000 → x(0.909+0.826)=10000 → x ≈ ₹5,762.", "Maths", "Interest Advanced", 3),
Q("Half-yearly compounding: ₹10,000 at 10% p.a. for 1 year (CI, half-yearly) gives:", ["₹11,000", "₹11,025", "₹11,050", "₹10,500"], 1, "10000×(1.05)² = ₹11,025.", "Maths", "Interest Advanced", 2),
Q("If CI for 3rd year alone is ₹242 at 10%, principal was:", ["₹2,000", "₹2,200", "₹1,800", "₹2,420"], 0, "Year-3 interest = P×0.1×1.21 = 0.121P = 242 → P = ₹2,000.", "Maths", "Interest Advanced", 3),

// ── Coding-Decoding Advanced ──
Q("If CAT = 3120 (letter positions joined), then DOG =", ["4157", "4158", "467", "4156"], 0, "D=4, O=15, G=7 → joined '4157' style as 3-1-20 gives 3120.", "Reasoning (বুদ্ধিমত্তা)", "Coding Advanced", 2),
Q("In a code, MANGO → NZOHP (+1 each). Then APPLE →", ["BQQMF", "ZOOKD", "BPPLE", "AQQMF"], 0, "Each letter +1: B Q Q M F.", "Reasoning (বুদ্ধিমত্তা)", "Coding Advanced", 1),
Q("If 'water' is called 'blue', 'blue' is called 'sky', where do fish live (in code language)?", ["Water", "Blue", "Sky", "Sea"], 1, "Fish live in water; water is called 'blue'.", "Reasoning (বুদ্ধিমত্তা)", "Coding Advanced", 2),
  Q("In a code: '5 3 9' means 'very hot day', '3 6 8' means 'hot summer day', '9 7' means 'very good'. What is the code for 'hot'?", ["3", "5", "9", "6"], 0, "Statements 1 & 3 share 'very' → 9. Statements 1 & 2 share 'hot/day' → digits 5,3; statement 2 has hot with 6,8 extra, and the common digit with 1 is 3, so hot = 3.", "Reasoning (বুদ্ধিমত্তা)", "Coding Advanced", 3),
Q("Z → 1, Y → 2 ... A → 26 code. Then 'B' codes to:", ["25", "2", "24", "1"], 0, "Reverse positions: B = 27−2 = 25.", "Reasoning (বুদ্ধিমত্তা)", "Coding Advanced", 2),
Q("If BOOK = 43 (sum of positions 2+15+15+11), PEN =", ["35", "32", "30", "31"], 0, "16+5+14 = 35.", "Reasoning (বুদ্ধিমত্তা)", "Coding Advanced", 2),
Q("Pattern code: A1, C3, F6, J10 ... next:", ["O15", "N14", "O14", "P16"], 0, "Letters skip +2,+3,+4,+5; numbers 1,3,6,10,15 (triangular).", "Reasoning (বুদ্ধিমত্তা)", "Coding Advanced", 3),
  Q("If DELHI is coded as EFMIJ (+1 to each letter), KOLKATA codes to:", ["LPLLBUB", "LPLMBUB", "KPLKATA", "LPLKAUA"], 1, "Shift every letter +1: K→L, O→P, L→M, K→L, A→B, T→U, A→B = LPLMBUB.", "Reasoning (বুদ্ধিমত্তা)", "Coding Advanced", 2),

// ── One-Word Substitution Advanced ──
Q("One word: 'A person who speaks many languages'", ["Linguist only books", "Polyglot", "Bilingual", "Orator"], 1, "Polyglot; bilingual = two languages.", "English", "One Word", 1),
Q("'Government by the wealthy' is:", ["Democracy", "Plutocracy", "Aristocracy", "Oligarchy"], 1, "Pluto = wealth; oligarchy = few; aristocracy = noble birth.", "English", "One Word", 2),
Q("'A speech made without preparation':", ["Oration", "Extempore", "Debate", "Elocution"], 1, "Extempore speech.", "English", "One Word", 1),
Q("'One who can use both hands equally well':", ["Ambidextrous", "Ambiguous", "Versatile", "Dexterous only"], 0, "Ambidextrous.", "English", "One Word", 1),
Q("'The study of ancient societies through buried remains':", ["Geology", "Archaeology", "Anthropology", "Palaeontology fossils only"], 1, "Archaeology; palaeontology = fossils.", "English", "One Word", 2),
Q("'A place where birds are kept':", ["Apiary", "Aviary", "Aquarium", "Stable"], 1, "Apiary = bees; aviary = birds.", "English", "One Word", 1),
Q("'That which cannot be corrected':", ["Incorrigible", "Incredible", "Indelible", "Invincible"], 0, "Incorrigible; indelible = cannot be erased.", "English", "One Word", 2),
Q("'A person who hates mankind':", ["Philanthropist", "Misanthrope", "Misogynist", "Optimist"], 1, "Misanthrope vs philanthropist (loves mankind).", "English", "One Word", 2),

// ── Bengal Food Culture ──
Q("The sweet 'Mishti Doi' is traditionally set in:", ["Steel bowl", "Earthen pot (মাটির খুঁটি)", "Glass jar", "Banana leaf"], 1, "Earthen pots absorb moisture → thick creamy doi.", "West Bengal GK", "Food Culture", 1),
Q("'Shorshe Ilish' pairs hilsa with:", ["Coconut paste", "Mustard paste", "Poppy seeds only", "Curd"], 1, "Ilish + shorshe bata — Bengal's signature festive dish.", "West Bengal GK", "Food Culture", 1),
Q("Bengal's 'Nalen Gur' (date palm jaggery) is a gift of season:", ["Summer", "Winter (sheuli tappers collect sap at dawn)", "Monsoon", "Autumn"], 1, "Winter khejur ros → nolen gur sweets (sandesh, payesh).", "West Bengal GK", "Food Culture", 2),
Q("'Panta Bhat' (fermented rice) is traditionally eaten on:", ["Poila Boishakh celebrations (with ilish in Bangladesh tradition & rural Bengal)", "Durga Puja Dashami", "Christmas", "Eid only"], 0, "Panta-ilish — Bengali New Year folk food.", "West Bengal GK", "Food Culture", 2),
Q("Kolkata's Tiretta Bazaar is famous for:", ["Chinese breakfast (Kolkata's old Chinatown food)", "Mughlai paratha only", "South Indian dosa", "Continental bakery"], 0, "Tiretta Bazaar morning Chinese breakfast — unique Kolkata heritage.", "West Bengal GK", "Food Culture", 3),
Q("'Kosha Mangsho' is best described as:", ["Steamed fish", "Slow-cooked spicy mutton", "Vegetable curry", "Sweet dish"], 1, "Kosha = bhuno-style slow-cooked mutton.", "West Bengal GK", "Food Culture", 1),
Q("The 'phuchka' is known in Delhi/Mumbai respectively as:", ["Golgappa / Pani puri", "Samosa / Vada", "Pakora / Bhaji", "Jalebi / Puri"], 0, "Same snack, regional names — Phuchka in Bengal.", "West Bengal GK", "Food Culture", 1),
Q("'Shukto' at the start of a Bengali meal is valued because it is:", ["Sweet dessert", "Bitter appetiser aiding digestion (starts meal sequence)", "Main protein", "Pickle"], 1, "Bitter-first course — Ayurveda-influenced meal order.", "West Bengal GK", "Food Culture", 2),

// ── British Acts Timeline ──
Q("Regulating Act 1773 created the post of:", ["Viceroy", "Governor-General of Bengal (Warren Hastings)", "Secretary of State", "Chief Justice only"], 1, "First parliamentary control over the Company.", "History (ভারতের ইতিহাস)", "British Acts", 1),
Q("Pitt's India Act (1784) established:", ["Dyarchy in provinces", "Board of Control — dual government in London", "ICS exams in India", "High Courts"], 1, "Company + Crown Board of Control shared power.", "History (ভারতের ইতিহাস)", "British Acts", 2),
Q("Charter Act 1833 made the Governor-General of Bengal:", ["Governor of Madras", "Governor-General of India (Bentinck first)", "Viceroy", "Commander-in-chief"], 1, "Also ended Company's trade & opened law commission (Macaulay).", "History (ভারতের ইতিহাস)", "British Acts", 2),
Q("Charter Act 1853 is notable for:", ["Ending Company rule", "Introducing open competition for civil services (ICS)", "Creating provinces", "Banning sati"], 1, "First competitive ICS principle (implemented 1855 exams in London).", "History (ভারতের ইতিহাস)", "British Acts", 3),
Q("Government of India Act 1858 transferred power to:", ["Parliament of India", "British Crown (Queen Victoria's Proclamation)", "Company directors", "Princely states"], 1, "End of Company Raj; Secretary of State created.", "History (ভারতের ইতিহাস)", "British Acts", 1),
Q("Morley-Minto Reforms (1909) introduced:", ["Universal franchise", "Separate electorates for Muslims", "Dyarchy", "Provincial autonomy"], 1, "Indian Councils Act 1909 — communal electorates began.", "History (ভারতের ইতিহাস)", "British Acts", 1),
Q("Dyarchy (dual rule) in provinces came with:", ["1909 Act", "1919 Montagu-Chelmsford Act", "1935 Act", "1892 Act"], 1, "Transferred vs Reserved subjects in provinces.", "History (ভারতের ইতিহাস)", "British Acts", 2),
Q("Government of India Act 1935's most lasting legacy:", ["Separate electorates end", "Federal structure & provincial autonomy — blueprint for our Constitution", "Pakistan creation text", "Abolition of ICS"], 1, "Longest British Act; much borrowed by Constitution makers.", "History (ভারতের ইতিহাস)", "British Acts", 2),

// ── Panchayati Raj Deep ──
Q("Panchayati Raj was first inaugurated (1959) at:", ["Nagaur, Rajasthan (by Nehru)", "Patna, Bihar", "Kolkata", "Jaipur city"], 0, "Nagaur, 2 Oct 1959 — Balwant Rai Mehta model.", "Polity (সংবিধান)", "Panchayati Raj", 2),
Q("73rd Amendment reserves seats in Panchayats for women — minimum:", ["No reservation", "One-third (many states now 50%)", "Half by Constitution text", "10%"], 1, "Art 243D — not less than 1/3; WB has 50% since 2010 law.", "Polity (সংবিধান)", "Panchayati Raj", 2),
Q("West Bengal's three-tier Panchayat system comprises:", ["Only Gram Panchayat", "Gram Panchayat, Panchayat Samiti, Zilla Parishad", "Municipalities", "Blocks only"], 1, "Village-block-district tiers (Part IX).", "Polity (সংবিধান)", "Panchayati Raj", 1),
Q("The Gram Sabha consists of:", ["Only elected members", "All registered voters of the village", "Only elders", "Only landowners"], 1, "Art 243(b) — direct democracy at village level.", "Polity (সংবিধান)", "Panchayati Raj", 1),
Q("Eleventh Schedule lists Panchayat subjects — number:", ["18 subjects (29 listed)", "29 subjects", "12 subjects", "47 subjects"], 1, "29 functional items (Art 243G).", "Polity (সংবিধান)", "Panchayati Raj", 2),
Q("State Finance Commission for Panchayats is constituted every:", ["Year", "Five years (Art 243I)", "Ten years", "Never"], 1, "Reviews panchayat finances like the Union Finance Commission.", "Polity (সংবিধান)", "Panchayati Raj", 3),
Q("Panchayat elections are conducted by:", ["ECI", "State Election Commission", "District Magistrate alone suo motu", "Governor"], 1, "SEC under Art 243K.", "Polity (সংবিধান)", "Panchayati Raj", 1),
Q("Minimum age to contest Panchayat elections:", ["18", "21 years", "25", "30"], 1, "21 years (same as municipalities).", "Polity (সংবিধান)", "Panchayati Raj", 1),

// ── Sound ──
Q("Speed of sound in air (at 20°C) is about:", ["1500 m/s", "343 m/s", "300 m/s light", "33 m/s"], 1, "≈343 m/s; much faster in water (~1480) & steel (~5000).", "Science (বিজ্ঞান)", "Sound", 1),
Q("Sound cannot travel through:", ["Water", "Vacuum", "Steel", "Air"], 1, "Sound needs a medium — silent space.", "Science (বিজ্ঞান)", "Sound", 1),
Q("The pitch of sound depends on:", ["Amplitude", "Frequency", "Speed", "Echo"], 1, "Higher frequency = shriller pitch; amplitude = loudness.", "Science (বিজ্ঞান)", "Sound", 1),
Q("Human audible frequency range:", ["2–20 Hz", "20 Hz – 20,000 Hz", "Above 20 kHz only", "100–1000 Hz"], 1, "Below 20 Hz infrasonic; above 20 kHz ultrasonic (bats, dogs).", "Science (বিজ্ঞান)", "Sound", 2),
Q("Echo is heard distinctly if reflecting surface is at least about:", ["1 m", "17 m away (0.1 s persistence of hearing)", "100 m", "5 m"], 1, "Brain retains sound 0.1 s → min distance ≈ 17.2 m.", "Science (বিজ্ঞান)", "Sound", 2),
Q("SONAR uses:", ["Radio waves", "Ultrasonic waves to locate underwater objects", "Light", "X-rays"], 1, "Ships/submarines & medical ultrasound share the principle.", "Science (বিজ্ঞান)", "Sound", 2),
Q("Unit of loudness level:", ["Hertz", "Decibel (dB)", "Metre", "Pascal only"], 1, "Above ~85 dB prolonged exposure harms hearing.", "Science (বিজ্ঞান)", "Sound", 1),
Q("Sound travels fastest in:", ["Air", "Vacuum", "Steel (solids)", "Water"], 2, "Solids > liquids > gases for sound speed.", "Science (বিজ্ঞান)", "Sound", 1),

// ── UN & World Bodies ──
Q("UN Headquarters is in:", ["Geneva", "New York", "Paris", "Vienna"], 1, "Geneva hosts many agencies; HQ & Security Council in New York.", "General Knowledge", "World Bodies", 1),
Q("The UN was founded in:", ["1919", "1945 (San Francisco Charter)", "1950", "1939"], 1, "24 Oct 1945 — UN Day.", "General Knowledge", "World Bodies", 1),
Q("Which is NOT a permanent UN Security Council member?", ["France", "Russia", "Germany", "China"], 2, "P5: USA, UK, Russia, China, France (veto powers).", "General Knowledge", "World Bodies", 1),
Q("WHO headquarters:", ["New York", "Geneva", "Rome", "Paris"], 1, "WHO Geneva; FAO Rome; UNESCO Paris.", "General Knowledge", "World Bodies", 2),
Q("International Court of Justice sits at:", ["New York", "Hague (Netherlands)", "Geneva", "Brussels"], 1, "ICJ — Peace Palace, The Hague; 15 judges.", "General Knowledge", "World Bodies", 2),
Q("India is a founding member of the UN — signed Charter in:", ["1945 (among 51 founders)", "1947", "1950", "Never joined"], 0, "India signed as original member even before Independence.", "General Knowledge", "World Bodies", 2),
Q("The World Bank Group headquarters:", ["London", "Washington D.C.", "Tokyo", "Geneva"], 1, "IBRD/World Bank & IMF both in Washington D.C.", "General Knowledge", "World Bodies", 2),
Q("UNICEF works primarily for:", ["Trade", "Children's welfare", "Atomic energy", "Tourism"], 1, "UNICEF HQ New York; IAEA Vienna; WTO Geneva.", "General Knowledge", "World Bodies", 1),

// ── RTE & Inclusive Rights ──
Q("RTE Act guarantees free & compulsory education to ages:", ["3–6", "6–14 years", "6–18", "Up to 21"], 1, "Art 21A + RTE 2009 (effective 2010).", "Pedagogy (शिक्षाशास्त्र)", "RTE", 1),
Q("RTE's neighbourhood school norm for Classes I–V is within:", ["5 km", "1 km (upper primary 3 km)", "10 km", "No norm"], 1, "State rules follow 1 km/3 km walking distance pattern.", "Pedagogy (शिक्षाशास्त्र)", "RTE", 2),
Q("Private unaided schools reserve ___ seats for disadvantaged groups under RTE Sec 12:", ["10%", "25% at entry level", "50%", "None"], 1, "25% quota with state reimbursement.", "Pedagogy (शिक्षाशास्त्र)", "RTE", 1),
Q("The 'no detention policy' under RTE was amended (2019) to:", ["Ban exams", "Allow detention at Class 5 & 8 after re-exam with due process", "Detain every year", "Expel weak students"], 1, "States may hold back after additional instruction & re-exam.", "Pedagogy (शिक्षाशास्त्र)", "RTE", 2),
Q("Inclusive education differs from integration mainly because:", ["It segregates into special classes", "The system/school adapts to the child, not vice-versa", "Only gifted admitted", "No teachers needed"], 1, "Belonging + participation for ALL in common schools.", "Pedagogy (शिक्षাশাস্ত্র)", "Inclusive Education", 2),
Q("RPwD Act 2016 recognises how many specified disabilities categories?", ["7", "21", "12", "5"], 1, "Expanded from 7 (1995 Act) to 21.", "Pedagogy (शिक्षাশাস্ত্র)", "Inclusive Education", 3),
Q("School Management Committee (SMC) under RTE has parents proportion:", ["No parents", "Three-fourths (75%) parents/guardians", "Only teachers", "Only officials"], 1, "SMC — community ownership of school functioning.", "Pedagogy (शिक्षাশাস্ত্র)", "RTE", 3),
Q("A visually impaired student must get question papers in:", ["Only print", "Accessible formats (Braille/large print/scribe as per norms)", "Oral summary after exam", "No exam"], 1, "Reasonable accommodation is a legal right.", "Pedagogy (शिक्षাশাস্ত্র)", "Inclusive Education", 2),

// ── Email & Digital Etiquette ──
Q("In email, 'CC' means:", ["Copy confidential", "Carbon Copy — visible copies to others", "Cancel copy", "Company copy only"], 1, "BCC hides recipients from each other.", "Computer & ICT", "Email Skills", 1),
Q("A professional email subject line should:", ["Be blank", "Be short & specific ('Application for Leave — 12 Aug')", "Be all CAPS", "Contain only 'Hi'"], 1, "Subject = summary; CAPS reads as shouting.", "Computer & ICT", "Email Skills", 1),
Q("Before forwarding a chain message claiming a free gift, you should:", ["Forward fast", "Verify from official sources — likely hoax/phishing", "Share card details", "Pay small fee"], 1, "Pause-verify-share: the digital citizenship rule.", "Computer & ICT", "Email Skills", 1),
Q("'Reply All' should be used when:", ["Everyone needs the information", "You want to chat privately", "Always", "Never in office"], 0, "Avoid inbox flooding; default to Reply.", "Computer & ICT", "Email Skills", 2),
Q("A suspicious attachment '.exe' from unknown sender:", ["Open quickly", "Never open; verify sender & scan", "Forward to friends", "Rename & open"], 1, "Executable attachments are top malware carriers.", "Computer & ICT", "Email Skills", 1),
Q("Netiquette: writing IN ALL CAPS in messages is seen as:", ["Polite emphasis", "SHOUTING — rude", "Formal style", "Coding"], 1, "Use bold sparingly instead.", "Computer & ICT", "Email Skills", 1),
Q("Official signature in an email should include:", ["Only nickname", "Full name, designation, contact & organisation", "Bank details", "Aadhaar"], 1, "Professional identity block; never sensitive IDs.", "Computer & ICT", "Email Skills", 2),
Q("Spam folder in email collects:", ["Important mail only", "Unsolicited/junk & suspected phishing mail", "Sent mail", "Drafts"], 1, "Check occasionally — real mail lands there by mistake.", "Computer & ICT", "Email Skills", 1),

// ── MSP & Agricultural Support ──
Q("MSP (Minimum Support Price) is announced by the Government on recommendations of:", ["RBI", "CACP (Commission for Agricultural Costs & Prices)", "SEBI", "NABARD board"], 1, "Cabinet (CCEA) approves CACP-recommended MSPs.", "Economy (অর্থনীতি)", "Agriculture Policy", 2),
Q("MSP is currently announced for how many crops (mandated list)?", ["7", "23 (14 kharif + 6 rabi + 2 commercial + copra grouping)", "50", "Only rice-wheat"], 1, "22 mandated crops + FRP for sugarcane.", "Economy (অর্থনীতি)", "Agriculture Policy", 3),
Q("PM-KISAN provides eligible farmers:", ["Free seeds", "₹6,000/year income support in 3 instalments", "Loan waiver", "Free tractors"], 1, "₹2,000×3 via DBT since 2019.", "Economy (অর্থনীতি)", "Agriculture Policy", 1),
Q("The agency mainly procuring wheat/rice for PDS at MSP:", ["FCI (Food Corporation of India)", "SEBI", "NHAI", "GAIL"], 0, "FCI (1965) — buffer stocks & PDS supply.", "Economy (অর্থনীতি)", "Agriculture Policy", 1),
Q("'One Nation One Ration Card' helps:", ["Only urban rich", "Migrant workers draw ration anywhere in India", "Exporters", "Banks"], 1, "Portability of PDS entitlements.", "Economy (অর্থনীতি)", "Agriculture Policy", 2),
Q("Soil Health Card scheme gives farmers:", ["Free urea", "Lab-based soil nutrient report & fertiliser advice every cycle", "Land titles", "Insurance only"], 1, "Balanced fertilisation, less chemical waste.", "Economy (অর্থনীতি)", "Agriculture Policy", 2),
Q("PMFBY (2016) is a:", ["Crop insurance scheme against yield loss", "Pension for traders", "Housing scheme", "Road scheme"], 0, "Pradhan Mantri Fasal Bima Yojana.", "Economy (অর্থনীতি)", "Agriculture Policy", 1),
Q("Agriculture's share in India's GVA is roughly:", ["5%", "18% (employing ~45% workforce)", "35%", "50% of GVA"], 1, "Low GVA share vs high employment — key exam fact.", "Economy (অর্থনীতি)", "Agriculture Policy", 2),

// ── Jibanananda Das ──
Q("'বনলতা সেন' কবিতার কবি:", ["বুদ্ধদেব বসু", "জীবনানন্দ দাশ", "সুধীন্দ্রনাথ দত্ত", "বিষ্ণু দে"], 1, "'হাজার বছর ধরে আমি পথ হাঁটিতেছি' — বনলতা সেন নাটোরের।", "Bengali (বাংলা)", "Jibanananda Das", 1),
Q("জীবনানন্দের প্রথম কাব্যগ্রন্থ:", ["ঝরাপালক (1927)", "বনলতা সেন", "রূপসী বাংলা", "মহাপৃথিবী"], 0, "ঝরাপালক; 'রূপসী বাংলা' মরণোত্তর প্রকাশিত।", "Bengali (বাংলা)", "Jibanananda Das", 2),
Q("'আবার আসিব ফিরে ধানসিঁড়িটির তীরে' — কোন গ্রন্থের?", ["বনলতা সেন", "রূপসী বাংলা (সনেট-গুচ্ছ)", "ঝরাপালক", "ছায়ানট"], 1, "রূপসী বাংলার সনেটসমূহ — বাংলার প্রকৃতিতে পুনর্জন্মের আকাঙ্ক্ষা।", "Bengali (বাংলা)", "Jibanananda Das", 1),
Q("জীবনানন্দ দাশ মারা যান (1954) কীভাবে?", ["দুর্ঘটনা — কলকাতায় ট্রাম-দুর্ঘটনায় আহত হয়ে", "যুদ্ধে", "রোগে বিদেশে", "স্বাভাবিক বার্ধক্যে ৯০ বছরে"], 0, "ট্রাম-দুর্ঘটনা — বাংলা কবিতার অনন্য ক্ষতি।", "Bengali (বাংলা)", "Jibanananda Das", 2),
Q("তাঁর উপন্যাস 'মাল্যবান' ও 'সুতীর্থ' প্রকাশিত হয়:", ["জীবদ্দশায় বিখ্যাত হয়", "মরণোত্তর — জীবদ্দশায় তিনি প্রধানত কবি হিসেবেই পরিচিত", "ইংরেজিতে প্রথম", "নাটক হিসেবে"], 1, "মরণোত্তর প্রকাশে তাঁর গদ্যের প্রতিভা ধরা পড়ে।", "Bengali (বাংলা)", "Jibanananda Das", 3),
Q("'ক্যাম্পে' কবিতা নিয়ে বিতর্কের কারণ ছিল:", ["ভাষা", "হরিণ শিকার ও নিষ্ঠুর চিত্রকল্প", "ছন্দ", "দৈর্ঘ্য"], 1, "ক্যাম্পে — শিকার-চিত্রে আধুনিক সভ্যতার সমালোচনা।", "Bengali (বাংলা)", "Jibanananda Das", 3),
Q("জীবনানন্দ কোন কলেজে অধ্যাপনা করেছেন প্রধানত?", ["প্রেসিডেন্সি", "বরিশাল ব্রজমোহন (বি.এম.) কলেজ", "স্কটিশ চার্চ", "যাদবপুর"], 1, "বরিশাল বি.এম. কলেজে ইংরেজি অধ্যাপক ছিলেন।", "Bengali (বাংলা)", "Jibanananda Das", 3),
Q("রবীন্দ্রনাথ জীবনানন্দের কবিতাকে অভিহিত করেছিলেন বলে কথিত:", ["'চিত্ররূপময়' কবিতা", "'কঠিন' বলে বাদ দেন", "'ছন্দহীন'", "'অনুবাদ'"], 0, "'চিত্ররূপময়' — ইন্দ্রিয়গ্রাহ্য চিত্রকল্পই জীবনানন্দের মুদ্রা।", "Bengali (বাংলা)", "Jibanananda Das", 2),

// ── Maithilisharan Gupt & Modern Poets ──
Q("'राष्ट्रकवि' कहलाने वाले कवि:", ["दिनकर", "मैथिलीशरण गुप्त", "बच्चन", "मुक्तिबोध"], 1, "गुप्त जी — 'भारत-भारती' (1912) ने राष्ट्रीय चेतना जगाई।", "Hindi / हिन्दी", "आधुनिक कवि", 1),
Q("गुप्त की 'साकेत' (1931) किस पात्र को केंद्र में रखती है?", ["सीता", "ऊर्मिला (लक्ष्मण-पत्नी)", "कैकेयी", "मंडोदरी"], 1, "साकेत — उपेक्षिता ऊर्मिला का महाकाव्यात्मक पुनर्मूल्यांकन।", "Hindi / हिन्दी", "आधुनिक कवि", 2),
Q("'मधुशाला' (1935) के कवि:", ["हरिवंश राय बच्चन", "निराला", "दिनकर", "अज्ञेय"], 0, "बच्चन — हाला-प्याला-साकी प्रतीकों से जीवन-दर्शन।", "Hindi / हिन्दी", "आधुनिक कवि", 1),
Q("दिनकर की 'उर्वशी' (1961) को मिला:", ["भारत रत्न", "ज्ञानपीठ पुरस्कार", "नोबेल", "पद्म विभूषण केवल"], 1, "दिनकर — 'संस्कृति के चार अध्याय' व 'कुरुक्षेत्र' के भी रचयिता।", "Hindi / हिन्दी", "आधुनिक कवि", 2),
Q("'प्रयोगवाद' के प्रवर्तक कवि-संपादक:", ["अज्ञेय (तार सप्तक 1943)", "निराला", "प्रसाद", "बच्चन"], 0, "सच्चिदानंद हीरानंद वात्स्यायन 'अज्ञेय' — तार सप्तक से नई कविता।", "Hindi / हिन्दी", "आधुनिक कवि", 2),
Q("'कामायनी' के बाद प्रसाद की प्रसिद्ध कविता-संग्रह 'आँसू' का भाव:", ["वीर", "विरह-वेदना (आत्मकथ्य प्रेम-काव्य)", "हास्य", "भक्ति"], 1, "'आँसू' — छायावादी वेदना का उत्कृष्ट नमूना।", "Hindi / हिन्दी", "आधुनिक कवि", 3),
Q("मुक्तिबोध की लंबी कविता 'अंधेरे में' किस प्रवृत्ति की प्रतीक है?", ["छायावाद", "नई कविता — आत्म-संघर्ष व बौद्धिक चिंतन", "रीति", "भक्ति"], 1, "गजानन माधव मुक्तिबोध — मरणोत्तर ख्याति के कवि।", "Hindi / हिन्दी", "आधुनिक कवि", 3),
Q("'यशोधरा' व 'द्वापर' किसके खंडकाव्य हैं?", ["मैथिलीशरण गुप्त", "पंत", "महादेवी", "सुभद्रा कुमारी चौहान"], 0, "गुप्त — नारी-चरित्रों के पुनर्पाठ के लिए प्रसिद्ध।", "Hindi / हिन्दी", "आधुनिक कवि", 2),
];
