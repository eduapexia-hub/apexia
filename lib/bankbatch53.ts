// Apexia Step 80 — Content Batch 54: data interpretation / paper folding / correlative conjunctions / WB district formation / Mauryan admin / Article 14 / nutrition / India's physical divisions / Bruner / IT Act / financial inclusion / Bibhutibhushan / Hindi language history. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch53Questions: BankQ[] = [
// ── Data Interpretation Basics ──
Q("DI table: A school has classes with students 40, 50, 60, 50. Total students?", ["180", "200", "190", "210"], 1, "40+50+60+50 = 200.", "Maths", "Data Interpretation", 1),
Q("Bar graph: sales Mon 20, Tue 30, Wed 50 (units). Average daily sales?", ["30", "33.3 approx", "40", "25"], 1, "(20+30+50)/3 ≈ 33.3.", "Maths", "Data Interpretation", 1),
Q("Pie chart: food takes 25% of ₹40,000 salary. Food expense?", ["₹8,000", "₹10,000", "₹12,000", "₹5,000"], 1, "25% of 40,000 = ₹10,000.", "Maths", "Data Interpretation", 1),
Q("Line graph shows temperature rising 30°→36° over 3 hours. Rise per hour average?", ["3°", "2°", "6°", "1.5°"], 1, "Total rise 6° over 3 h = 2°/hour.", "Maths", "Data Interpretation", 2),
Q("DI: Pass% in 2021 was 60 of 80 students. Pass percentage?", ["60%", "75%", "80%", "70%"], 1, "60/80 × 100 = 75%.", "Maths", "Data Interpretation", 1),
Q("Table: Imports 500, Exports 350 (crore). Trade deficit?", ["850", "150 crore", "350", "Nil"], 1, "500 − 350 = ₹150 crore deficit.", "Maths", "Data Interpretation", 2),
Q("In a bar chart, tallest bar always shows:", ["Average", "Maximum value category", "Total", "Minimum"], 1, "Bar height ∝ value.", "Maths", "Data Interpretation", 1),
Q("DI: Two years' profits 20 & 25 lakh. Percentage growth?", ["5%", "25%", "20%", "125%"], 1, "(25−20)/20 × 100 = 25%.", "Maths", "Data Interpretation", 2),

// ── Paper Folding & Figures (verbal) ──
Q("A square paper folded in half twice (quarters) and one hole punched in centre of folded form. On opening, holes appear:", ["1", "4 (one per quarter)", "2", "8"], 1, "Each fold multiplies holes: 2 folds → 4 layers.", "Reasoning (বুদ্ধিমত্তা)", "Paper Folding", 2),
Q("Paper folded once and a semicircle cut on the fold edge. Opened shape at fold line:", ["One semicircle", "Full circle on the crease", "Two squares", "Triangle"], 1, "Cut on fold mirrors into a full circle.", "Reasoning (বুদ্ধিমত্তা)", "Paper Folding", 2),
Q("Mirror image of the word 'MANGO' (capital) starts with which letter shape?", ["M unchanged first", "The mirror word reads right-to-left: last letter O appears first (mirrored)", "A first", "N first"], 1, "Mirror reverses order and flips each letter.", "Reasoning (বুদ্ধিমত্তা)", "Mirror Images", 2),
Q("Water image of '3' (as on paper) resembles:", ["3 same", "3 flipped vertically (looks like a reversed E shape flipped)", "8", "E exactly"], 1, "Water image flips top-bottom, not left-right.", "Reasoning (বুদ্ধিমত্তা)", "Mirror Images", 1),
Q("Which letter looks same in mirror: A, B, C or F?", ["B", "A (vertical symmetry)", "F", "C"], 1, "A, H, I, O, X etc. have mirror symmetry.", "Reasoning (বুদ্ধিমত্তা)", "Mirror Images", 1),
Q("A transparent sheet has a dot in top-right corner. Folded left-over-right, dot moves to:", ["Bottom-left", "Top-left (mirrored position)", "Centre", "Nowhere"], 1, "Folding maps right half onto left.", "Reasoning (বুদ্ধিমত্তা)", "Paper Folding", 3),
Q("Embedded figure questions ask you to:", ["Count triangles only", "Find a small figure hidden inside a complex figure", "Draw freehand", "Fold paper"], 1, "Spot the target shape within lines of bigger design.", "Reasoning (বুদ্ধিমত্তা)", "Embedded Figures", 1),
Q("If a paper (folded in 4, corner cut diagonally) is opened, cuts appear at:", ["Centre only", "All four corners (mirror replicated)", "One corner", "Edges only"], 1, "Layer symmetry copies the cut to each corner.", "Reasoning (বুদ্ধিমত্তা)", "Paper Folding", 3),

// ── Correlative Conjunctions & Connectors ──
Q("Fill: ___ had I reached the station than the train left.", ["When", "No sooner", "Scarcely used when", "As soon as only"], 1, "No sooner … than (past perfect).", "English", "Conjunctions", 2),
Q("'Both the teacher ___ the students were present.'", ["or", "and", "nor", "but"], 1, "Both … and pair.", "English", "Conjunctions", 1),
Q("'Neither Ram ___ Shyam has done it.'", ["or", "nor", "and", "but also"], 1, "Neither … nor pair.", "English", "Conjunctions", 1),
Q("'Not only did he pass ___ he topped.'", ["but also", "and also daily", "or", "nor"], 0, "Not only … but also.", "English", "Conjunctions", 1),
Q("'Either take it ___ leave it.'", ["nor", "or", "and", "but"], 1, "Either … or.", "English", "Conjunctions", 1),
Q("Choose error: 'Though he is poor but he is honest.'", ["No error", "'but' is wrong — Though pairs with 'yet'/comma, not 'but'", "'poor' wrong", "'honest' wrong"], 1, "Though … yet (or no conjunction) — classic exam trap.", "English", "Conjunctions", 2),
Q("'Unless you work hard, you will fail' — Unless means:", ["If", "If not", "Because", "When only"], 1, "Unless = if not; never use 'not' again in its clause.", "English", "Conjunctions", 2),
Q("'As soon as' sentence: 'As soon as he saw the police, he ran.' Correct alternative connector start:", ["No sooner had he seen the police than he ran.", "No sooner he saw than ran.", "As soon he see, ran.", "Sooner had seen when ran."], 0, "Conversion preserves meaning with than.", "English", "Conjunctions", 3),

// ── WB District Formation & Administration ──
Q("Which group lists districts created in West Bengal's 2014–2017 reorganisation?", ["Alipurduar, Kalimpong, Jhargram, Paschim Bardhaman", "Only Malda & Murshidabad", "Howrah & Hooghly", "Darjeeling & Cooch Behar"], 0, "Alipurduar (2014), then Kalimpong, Jhargram and the Bardhaman split (2017) took WB to 23 districts.", "West Bengal GK", "Districts & Administration", 3),
Q("Alipurduar district was carved out of Jalpaiguri in:", ["2014", "2017", "2002", "2007"], 0, "Alipurduar became WB's 20th district (25 June 2014).", "West Bengal GK", "Districts & Administration", 2),
Q("Purba & Paschim Medinipur were split from old Midnapore in:", ["2002", "1986", "2017", "1972"], 0, "1 January 2002 bifurcation.", "West Bengal GK", "Districts & Administration", 2),
Q("Kalimpong became a separate district (from Darjeeling) in:", ["2017", "2014", "2009", "2020"], 0, "February 2017 — 21st district then.", "West Bengal GK", "Districts & Administration", 2),
Q("Jhargram district was formed (2017) out of:", ["Bankura", "Paschim Medinipur", "Purulia", "Birbhum"], 1, "Jangalmahal reorganisation.", "West Bengal GK", "Districts & Administration", 2),
Q("The district is headed administratively by:", ["SP", "District Magistrate & Collector (DM)", "BDO", "Sabhadhipati only"], 1, "DM coordinates development & law-and-order with SP.", "West Bengal GK", "Districts & Administration", 1),
Q("A subdivision is headed by:", ["DM", "SDO (Sub-Divisional Officer)", "BDO", "Inspector"], 1, "Blocks under BDO report through SDO to DM.", "West Bengal GK", "Districts & Administration", 1),
Q("West Bengal has how many districts after the 2017 reorganisation?", ["19", "23", "26", "30"], 1, "23 districts (proposals for more announced later).", "West Bengal GK", "Districts & Administration", 1),

// ── Mauryan Administration ──
Q("Kautilya's 'Arthashastra' deals mainly with:", ["Poetry", "Statecraft, economy & administration", "Astronomy", "Medicine"], 1, "Discovered/published in 1909 by R. Shamasastry.", "History (ভারতের ইতিহাস)", "Mauryan Administration", 1),
Q("Megasthenes' account of Mauryan India is named:", ["Indica", "Arthashastra", "Mudrarakshasa", "Rajatarangini"], 0, "Greek ambassador to Chandragupta's court at Pataliputra.", "History (ভারতের ইতিহাস)", "Mauryan Administration", 1),
Q("Mauryan provincial capitals included Taxila, Ujjain, Tosali &:", ["Suvarnagiri (Deccan)", "Pataliputra only", "Kannauj", "Madurai"], 0, "Empire's four viceregal provinces + imperial capital.", "History (ভারতের ইতিহাস)", "Mauryan Administration", 3),
Q("'Dhamma Mahamatras' were officers created by:", ["Chandragupta", "Ashoka to spread dhamma & welfare", "Bindusara", "Brihadratha"], 1, "Special officers for moral welfare & justice.", "History (ভারতের ইতিহাস)", "Mauryan Administration", 2),
Q("Mauryan punch-marked coins were mainly of:", ["Gold", "Silver (karshapana)", "Copper only", "Iron"], 1, "Silver punched coins with symbols.", "History (ভারতের ইতিহাস)", "Mauryan Administration", 2),
Q("Ashoka's edicts were mostly inscribed in script:", ["Devanagari", "Brahmi (Prakrit language)", "Kharoshthi only everywhere", "Tamil only"], 1, "Brahmi in the east; Kharoshthi in north-west; Greek/Aramaic at Kandahar.", "History (ভারতের ইতিহাস)", "Mauryan Administration", 2),
Q("The Mauryan spy system described by Kautilya is famous as:", ["Gudhapurusha network (espionage)", "Guild system", "Varna code", "Sabha"], 0, "Stationary & roaming spies kept the king informed.", "History (ভারতের ইতিহাস)", "Mauryan Administration", 3),
Q("Mauryan land revenue (bhaga) was generally:", ["One-half", "One-sixth to one-fourth of produce", "Fixed ₹10", "Nothing"], 1, "Bhaga ~1/6 standard, up to 1/4 in fertile tracts.", "History (ভারতের ইতিহাস)", "Mauryan Administration", 3),

// ── Article 14 & Equality ──
Q("Article 14 guarantees:", ["Only jobs", "Equality before law & equal protection of laws", "Free education", "Voting"], 1, "'Equality before law' (British) + 'equal protection' (American).", "Polity (সংবিধান)", "Article 14", 1),
Q("Article 14 permits reasonable classification but forbids:", ["Any grouping", "Class legislation (arbitrary discrimination)", "Reservation entirely", "Tax slabs"], 1, "Classification must have intelligible differentia + rational nexus.", "Polity (সংবিধান)", "Article 14", 2),
Q("Arbitrariness is the anti-thesis of Article 14 — held in:", ["ADM Jabalpur", "E.P. Royappa v. State of Tamil Nadu (1974)", "Golaknath", "Shankari Prasad"], 1, "Royappa expanded equality against arbitrary state action.", "Polity (সংবিধান)", "Article 14", 3),
Q("Reservation in education/jobs flows mainly from enabling clauses in Articles:", ["14 only", "15(4), 15(5), 16(4)", "19", "21 only"], 1, "Equality permits protective discrimination.", "Polity (সংবিধান)", "Article 14", 2),
Q("Indra Sawhney (1992) case relates to:", ["Basic structure", "OBC reservation (Mandal) & 50% ceiling rule generally", "Emergency", "Governor"], 1, "Upheld 27% OBC quota; creamy layer excluded.", "Polity (সংবিধান)", "Article 14", 3),
Q("EWS reservation (10%) was introduced by amendment:", ["102nd", "103rd (2019)", "101st", "105th"], 1, "103rd Amendment — Articles 15(6), 16(6).", "Polity (সংবিধান)", "Article 14", 2),
Q("Article 17 abolishes:", ["Titles", "Untouchability", "Child labour", "Sati"], 1, "Art 18 abolishes titles (except military/academic).", "Polity (সংবিধান)", "Article 14", 1),
Q("Right to equality articles span:", ["14-18", "14-16 only", "15-19", "12-14"], 0, "Articles 14,15,16,17,18 — equality code.", "Polity (সংবিধান)", "Article 14", 1),

// ── Nutrition & Balanced Diet ──
Q("The nutrient giving most energy per gram:", ["Protein (4 kcal)", "Fat (9 kcal/g)", "Carbohydrate (4)", "Vitamins (0 energy)"], 1, "Fat is energy-densest.", "Science (বিজ্ঞান)", "Nutrition", 1),
Q("'Kwashiorkor' in children is caused by severe deficiency of:", ["Vitamin C", "Protein", "Iron", "Iodine"], 1, "Protein-energy malnutrition (oedema, pot belly).", "Science (বিজ্ঞান)", "Nutrition", 2),
Q("'Marasmus' mainly results from:", ["Excess food", "Overall energy (calorie) deficiency — starved thin body", "Vitamin A excess", "Water excess"], 1, "'Matchstick' limbs without oedema.", "Science (বিজ্ঞান)", "Nutrition", 2),
Q("Iron-rich food best paired with vitamin C because vitamin C:", ["Destroys iron", "Increases iron absorption", "Adds iron itself equal", "Removes anaemia alone"], 1, "Amla/lemon with greens boosts iron uptake.", "Science (বিজ্ঞান)", "Nutrition", 2),
Q("The 'mid-day meal' (PM-POSHAN) in schools mainly aims to:", ["Entertainment", "Improve nutrition, enrolment & retention", "Replace teachers", "Teach cooking only"], 1, "Class 1-8 (+ pre-primary now) cooked meal scheme.", "Science (বিজ্ঞান)", "Nutrition", 1),
Q("Roughage (fibre) in diet helps:", ["Constipation prevention & gut health", "Energy 9 kcal", "Protein building", "Vision"], 0, "Whole grains, vegetables, fruits.", "Science (বিজ্ঞান)", "Nutrition", 1),
Q("Excess of which vitamin stored in liver can be toxic (fat-soluble)?", ["Vitamin C", "Vitamin A & D in megadoses", "B-complex", "All water soluble"], 1, "Fat-soluble ADEK accumulate; B & C wash out.", "Science (বিজ্ঞান)", "Nutrition", 3),
Q("Balanced diet definition:", ["Only rice & dal", "All nutrients in right amounts for age/activity", "Costly food", "Only fruits"], 1, "Variety across food groups daily.", "Science (বিজ্ঞান)", "Nutrition", 1),

// ── India's Physical Divisions ──
Q("India's northern mountains young fold range (Himalayas) formed by collision of:", ["African plate", "Indian plate with Eurasian plate", "Pacific plate only", "Atlantic plates"], 1, "Still rising; Everest grows ~mm/year.", "Geography (ভারত ও পশ্চিমবঙ্গ)", "Physical Geography India", 2),
Q("The Peninsular Plateau is India's:", ["Youngest landmass", "Oldest & most stable block (Deccan)", "River delta", "Island group"], 1, "Ancient Gondwana shield of hard rocks.", "Geography (ভারত ও পশ্চিমবঙ্গ)", "Physical Geography India", 1),
Q("Thar Desert lies mainly in:", ["Rajasthan (western)", "Odisha coast", "Assam valley", "Kerala"], 0, "Great Indian Desert — Aravalli rain-shadow.", "Geography (ভারত ও পশ্চিমবঙ্গ)", "Physical Geography India", 1),
Q("'Doab' means land between:", ["Two mountains", "Two rivers", "Sea & river", "Desert & forest"], 1, "Ganga-Yamuna doab — fertile heartland.", "Geography (ভারত ও পশ্চিমবঙ্গ)", "Physical Geography India", 1),
Q("Western Ghats are also called:", ["Nilgiri only", "Sahyadri", "Aravalli", "Satpura"], 1, "UNESCO biodiversity hotspot, taller/continuous than Eastern Ghats.", "Geography (ভারত ও পশ্চিমবঙ্গ)", "Physical Geography India", 2),
Q("Loktak Lake with floating phumdis is in:", ["Manipur", "Assam", "Sikkim", "Tripura"], 0, "Keibul Lamjao — world's only floating national park (sangai deer).", "Geography (ভারত ও পশ্চিমবঙ্গ)", "Physical Geography India", 3),
Q("India's only active volcano (Barren Island) is in:", ["Lakshadweep", "Andaman & Nicobar", "Goa coast", "Gulf of Kutch"], 1, "Barren Island, Andaman Sea.", "Geography (ভারত ও পশ্চিমবঙ্গ)", "Physical Geography India", 2),
Q("The Tropic of Cancer passes through how many Indian states (incl. WB)?", ["6", "8", "10", "5"], 1, "Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, WB, Tripura, Mizoram.", "Geography (ভারত ও পশ্চিমবঙ্গ)", "Physical Geography India", 3),

// ── Bruner & Discovery Learning ──
Q("Jerome Bruner's famous idea: any subject can be taught honestly to any child at any stage — via:", ["Rote only", "Spiral curriculum", "Punishment", "Lectures only"], 1, "Revisit topics at rising depth (spiral).", "Pedagogy (शिक्षाशास्त्र)", "Bruner", 2),
Q("Bruner's three modes of representation in order:", ["Symbolic first", "Enactive → Iconic → Symbolic", "Iconic only", "Verbal only"], 1, "Action, image, then symbols/words.", "Pedagogy (शिक्षाशास्त्र)", "Bruner", 1),
Q("Discovery learning means students:", ["Memorise dictation", "Find rules/principles through guided exploration", "Copy board", "Skip basics"], 1, "Teacher designs tasks; pupils uncover concepts.", "Pedagogy (शिक्षाशास्त्र)", "Bruner", 2),
Q("Teaching fractions first with real roti pieces, then pictures, then numbers follows Bruner:", ["Symbolic start", "Enactive-Iconic-Symbolic progression", "No order", "Rote"], 1, "Concrete → picture → abstract (matches weak learners!).", "Pedagogy (शिक्षाशास्त्र)", "Bruner", 2),
Q("'Scaffolding' term is widely linked with Bruner & which psychologist's ZPD?", ["Skinner", "Vygotsky", "Pavlov", "Thorndike"], 1, "Support within ZPD, removed gradually.", "Pedagogy (शिक्षाशास्त्र)", "Bruner", 1),
Q("Spiral curriculum example in Apexia design:", ["Teach interest once & drop", "Percentage in Class-level easy sums → profit-loss → CI in rising loops", "Only final level directly", "No revision"], 1, "Same concept returns deeper each cycle.", "Pedagogy (शिक्षाशास्त्र)", "Bruner", 3),
Q("A teacher asks 'What pattern do you see?' instead of telling the rule. This promotes:", ["Fear", "Discovery & inductive thinking", "Copying", "Silence"], 1, "Guided discovery builds durable concepts.", "Pedagogy (शिक्षाशास्त्र)", "Bruner", 2),
Q("Bruner emphasised learning structure means:", ["Whole syllabus list", "Grasping fundamental ideas that connect facts", "Marks only", "Dress code"], 1, "'Structure of the discipline' makes transfer easy.", "Pedagogy (शिक्षাশাস্ত্র)", "Bruner", 3),

// ── IT Act & Cyber Law Basics ──
Q("India's main law for electronic records & cyber offences:", ["IPC only", "Information Technology Act, 2000", "Companies Act", "Copyright Act only"], 1, "IT Act gives legal status to e-records & digital signatures.", "Computer & ICT", "Cyber Law", 1),
Q("Hacking/unauthorised access & data theft punishable under IT Act sections around:", ["Section 43/66", "Section 420 IPC only", "Motor Act", "Customs"], 0, "Sec 43 (civil) & 66 (criminal) for computer offences.", "Computer & ICT", "Cyber Law", 3),
Q("Digital signature ensures:", ["Fast typing", "Authenticity & integrity of electronic documents", "Free data", "No passwords ever"], 1, "DSC issued by licensed Certifying Authorities.", "Computer & ICT", "Cyber Law", 2),
Q("Posting someone's private photos without consent online is:", ["Freedom unlimited", "Punishable (privacy/IT & IPC provisions)", "Allowed if true", "Only rude not illegal"], 1, "Sections on voyeurism/privacy + IT rules apply.", "Computer & ICT", "Cyber Law", 2),
Q("Cyber police complaint for financial fraud in India (national portal):", ["cybercrime.gov.in", "Only local thana no portal", "Bank app review", "Social media post only"], 0, "Also helpline 1930 for quick freeze.", "Computer & ICT", "Cyber Law", 1),
Q("Copyright protects original:", ["Ideas in mind only", "Creative works (books, music, software) for limited years", "Facts", "Names always"], 1, "Expression protected, not raw facts/ideas.", "Computer & ICT", "Cyber Law", 2),
Q("Using pirated software in office is:", ["Smart saving", "Copyright violation with legal risk & malware danger", "Legal if old", "Government duty"], 1, "Use licensed/open-source software.", "Computer & ICT", "Cyber Law", 1),
Q("Intermediary (social media) grievance rules in India come under:", ["IT Rules 2021", "GST rules", "Election rules", "Railway rules"], 0, "IT (Intermediary Guidelines) Rules 2021.", "Computer & ICT", "Cyber Law", 3),

// ── Financial Inclusion ──
Q("Pradhan Mantri Jan Dhan Yojana (2014) core aim:", ["Free phones", "Bank account for every household (zero-balance)", "Loan waivers", "Gold coins"], 1, "Guinness record mass account opening.", "Economy (অর্থনীতি)", "Financial Inclusion", 1),
Q("'Bank Mitra' / BC model means:", ["Bank manager friend", "Business Correspondents delivering banking in villages", "A loan type", "ATM machine brand"], 1, "Last-mile banking points.", "Economy (অর্থনীতি)", "Financial Inclusion", 2),
Q("RuPay card is India's:", ["Foreign card", "Domestic card payment network (NPCI)", "Credit rating", "Wallet company"], 1, "RuPay (Rupee+Payment) by NPCI.", "Economy (অর্থনীতি)", "Financial Inclusion", 2),
Q("Micro-ATMs & AePS allow villagers to withdraw using:", ["Cheque only", "Aadhaar + fingerprint (biometric)", "Passport", "Voter card only"], 1, "Aadhaar-enabled Payment System via Bank Mitra.", "Economy (অর্থনীতি)", "Financial Inclusion", 2),
Q("PMJJBY & PMSBY are:", ["Crop loans", "Low-cost life & accident insurance for account holders", "Housing schemes", "Pension only 60+"], 1, "Jeevan Jyoti (life) & Suraksha Bima (accident) at tiny premiums.", "Economy (অর্থনীতি)", "Financial Inclusion", 3),
Q("Atal Pension Yojana targets:", ["Organised workers", "Unorganised workers for guaranteed pension after 60", "Students", "Farmers crops"], 1, "₹1,000-5,000/month pension slabs.", "Economy (অর্থনীতি)", "Financial Inclusion", 2),
Q("'Financial literacy' camps mainly teach:", ["Stock gambling", "Budgeting, saving, safe digital banking & fraud alerts", "Loan tricks", "Crypto only"], 1, "RBI/NABARD promote FLCCs.", "Economy (অর্থনীতি)", "Financial Inclusion", 1),
Q("SHG (Self-Help Group) bank-linkage pioneered large-scale by:", ["SEBI", "NABARD (1992 pilot)", "IRDAI", "TRAI"], 1, "Women's SHGs → microcredit revolution.", "Economy (অর্থনীতি)", "Financial Inclusion", 3),

// ── Bibhutibhushan Deep Dive ──
Q("'আরণ্যক' উপন্যাসের পটভূমি:", ["কলকাতা", "বিহারের জমিদারি জঙ্গল-মহাল (ভাগলপুর অঞ্চল)", "সুন্দরবন", "দার্জিলিং"], 1, "সত্যচরণের চোখে প্রকৃতি ও সভ্যতার সংঘাত।", "Bengali (বাংলা)", "Bibhutibhushan", 1),
Q("বিভূতিভূষণের জন্মস্থান (মুরাতিপুর/ঘাটশিলা জুড়ে):", ["ঘাটশিলা (ঝাড়খণ্ড) — কর্মজীবনের বড় অংশ", "শিলাইদহ", "কুষ্টিয়া", "বরিশাল"], 0, "ঘাটশিলার সঙ্গে তাঁর নাম অঙ্গাঙ্গী; জন্ম বারাকপুরের কাছে মুরাতিপুরে।", "Bengali (বাংলা)", "Bibhutibhushan", 3),
Q("'ইছামতী' উপন্যাসের কেন্দ্রে:", ["নদী-তীরের গ্রাম ও নীল চাষের ইতিহাস", "যুদ্ধ", "শহুরে প্রেম", "গোয়েন্দা"], 0, "মরণোত্তর রবীন্দ্র পুরস্কার (1951) পাওয়া উপন্যাস।", "Bengali (বাংলা)", "Bibhutibhushan", 2),
Q("'চাঁদের পাহাড়' এর নায়ক:", ["শঙ্কর — আফ্রিকা অভিযান (রিখটারসফেল্ট হীরা-পাহাড়)", "অপু", "সত্যচরণ", "ফেলুদা"], 0, "বাংলা কিশোর অভিযান-সাহিত্যের মাইলফলক।", "Bengali (বাংলা)", "Bibhutibhushan", 1),
Q("শঙ্করের সঙ্গী পর্তুগিজ অভিযাত্রীর নাম 'চাঁদের পাহাড়ে':", ["দিয়েগো আলভারেজ", "জিমেনেজ", "কার্ভালহো", "সান্টোস"], 0, "আলভারেজের মানচিত্র ধরে শঙ্করের যাত্রা।", "Bengali (বাংলা)", "Bibhutibhushan", 3),
Q("'আদর্শ হিন্দু হোটেল' কোন থিমে রচিত?", ["বিদ্রোহ", "হোটেল-জীবন ও নিম্নমধ্যবিত্ত মানুষের স্বপ্ন (হাজারি ঠাকুর)", "দেশভ্রমণ", "রাজনীতি"], 1, "হাজারি — নিজের হোটেলের স্বপ্ন দেখা রাঁধুনি।", "Bengali (বাংলা)", "Bibhutibhushan", 2),
Q("বিভূতিভূষণের ছোটগল্প 'পুঁইমাচা' খ্যাত:", ["ভূতের জন্য", "ক্ষেন্তি চরিত্রে দারিদ্র্য ও প্রকৃতি-ঘনিষ্ঠ শৈশব", "হাসির জন্য", "যুদ্ধের জন্য"], 1, "পুঁইমাচা — বাংলা ছোটগল্পের রত্ন।", "Bengali (বাংলা)", "Bibhutibhushan", 2),
Q("'দেবযান' বিভূতিভূষণের কোন ধারার উপন্যাস?", ["অভিযান", "পরলৌকিক/আধ্যাত্মিক (মৃত্যু-পরবর্তী জগৎ)", "ঐতিহাসিক", "গোয়েন্দা"], 1, "দেবযান — জীবন-মৃত্যুর রহস্য নিয়ে অনন্য রচনা।", "Bengali (বাংলা)", "Bibhutibhushan", 3),

// ── Hindi Language History ──
Q("हिंदी का विकास क्रम माना जाता है:", ["संस्कृत → पाली → प्राकृत → अपभ्रंश → हिंदी", "फारसी → हिंदी", "अंग्रेजी → हिंदी", "उर्दू → संस्कृत"], 0, "अपभ्रंश से खड़ी बोली/ब्रज आदि रूप विकसित हुए।", "Hindi / हिन्दी", "भाषा इतिहास", 2),
Q("खड़ी बोली का विकास किस क्षेत्र से माना गया?", ["मिथिला", "दिल्ली-मेरठ (कुरु क्षेत्र)", "बनारस केवल", "पटना"], 1, "खड़ी बोली आधुनिक मानक हिंदी व उर्दू की जननी।", "Hindi / हिन्दी", "भाषा इतिहास", 2),
Q("हिंदी को राजभाषा का दर्जा संविधान के किस अनुच्छेद में?", ["343 (देवनागरी लिपि)", "356", "370", "21"], 0, "अनुच्छेद 343 — संघ की राजभाषा हिंदी, लिपि देवनागरी।", "Hindi / हिन्दी", "भाषा इतिहास", 1),
Q("हिंदी दिवस कब मनाया जाता है?", ["14 सितम्बर (1949 समिति निर्णय तिथि)", "26 जनवरी", "15 अगस्त", "2 अक्टूबर"], 0, "14 सितम्बर 1949 को हिंदी राजभाषा स्वीकार हुई।", "Hindi / हिन्दी", "भाषा इतिहास", 1),
Q("आठवीं अनुसूची में वर्तमान में भाषाएँ हैं:", ["14", "22", "18", "26"], 1, "मूलतः 14; सिंधी, नेपाली-मणिपुरी-कोंकणी, बोडो-डोगरी-मैथिली-संथाली जुड़ीं।", "Hindi / हिन्दी", "भाषा इतिहास", 2),
Q("'हिंदी' शब्द मूलतः किस भाषा से (सिंधु के लिए)?", ["संस्कृत मूल शब्द", "फारसी ने सिंधु को 'हिंदु' कहा — वहीं से हिंदी", "अंग्रेजी", "तुर्की केवल"], 1, "स > ह उच्चारण-परिवर्तन फारसी में।", "Hindi / हिन्दी", "भाषा इतिहास", 3),
Q("ब्रजभाषा का क्षेत्र:", ["मथुरा-आगरा", "अयोध्या", "मिथिला", "जयपुर केवल"], 0, "ब्रज — कृष्ण-काव्य की मधुर भाषा।", "Hindi / हिन्दी", "भाषा इतिहास", 1),
Q("अवधी का प्रमुख केंद्र:", ["अवध (अयोध्या-लखनऊ क्षेत्र)", "मथुरा", "दिल्ली", "बीदर"], 0, "अवधी — रामचरितमानस व जायसी की भाषा।", "Hindi / हिन्दी", "भाषा इतिहास", 1),
];
