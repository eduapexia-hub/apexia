// Apexia Step 110 — Content Batch 84: probability intro / directions & positions mix / connectives / Madhyamik boards history WB / Gupta society-science / RTE scenarios / cells-tissues / chess India / meta-cognition diaries / smart TV privacy / warehouse-WB warehousing corp / Bibhutibhushan contd Aparajito / Maithilisharan Gupt. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch83Questions: BankQ[] = [
// ── Probability Introduction ──
Q("Probability of getting head in one coin toss:", ["1/2", "1 sure event whole", "15 min", "72"], 0, "Favourable/total = 1/2.", "Maths", "Probability Intro", 1),
Q("A die rolled: probability of getting 4:", ["1/6", "4/6 count face value", "3/5", "58.6"], 0, "Six equal faces.", "Maths", "Probability Intro", 1),
Q("Probability of even number on a die:", ["1/2 (2,4,6)", "1/3 two evens miscount", "1/2", "12 s"], 0, "3 of 6.", "Maths", "Probability Intro", 1),
Q("Bag: 3 red, 2 blue balls. P(red):", ["3/5", "3/2 impossible >1 flag", "12 division 5", "1/3 two evens miscount"], 0, "Total 5 balls.", "Maths", "Probability Intro", 2),
Q("Probability of sure event (sun rises tomorrow model):", ["1", "0 impossible pair", "80 mode", "₹240 (780×4/13)"], 0, "Scale 0 to 1.", "Maths", "Probability Intro", 1),
Q("P(not getting 6) on die:", ["5/6", "1/6 complement", "Choose 780 base", "2% less"], 0, "1 − 1/6.", "Maths", "Probability Intro", 2),
Q("Two coins tossed: P(both heads):", ["1/4 (HH of HH,HT,TH,TT)", "1/2 one head each", "1/4", "1 sure event whole"], 0, "4 outcomes.", "Maths", "Probability Intro", 2),
Q("Card from 52 deck: P(ace):", ["4/52 = 1/13", "1/52 one ace", "42 same count", "18 s (100 m at 5.56 m/s rel)"], 0, "4 aces.", "Maths", "Probability Intro", 2),

// ── Direction & Position Mix ──
Q("A faces east, turns 270° clockwise. Faces:", ["North (E→S→W→N)", "South 180 stop", "SILENT", "Brother"], 0, "270 clockwise = 90 anticlockwise net.", "Reasoning (বুদ্ধিমত্তা)", "Direction Mix", 2),
Q("R is 5th to right of P in 15-row (P 4th from left). R from left:", ["9th", "5th self add no", "3 km", "Only west-north grammar"], 0, "4+5 = 9th position.", "Reasoning (বুদ্ধিমত্তা)", "Direction Mix", 2),
Q("Sunset shadow direction:", ["East", "West sunrise pair", "MENTOR (no O)", "WOW water confusion"], 0, "Sun west → shadow east.", "Reasoning (বুদ্ধিমত্তা)", "Direction Mix", 1),
Q("Man walks north 4, east 3, south 4. Distance from home:", ["3 km east", "11 total walk", "HEART", "Son"], 0, "North-south cancels.", "Reasoning (বুদ্ধিমত্তা)", "Direction Mix", 2),
Q("Interchange: if East is called South-West (rotate 225? mapping) — standard exam type: SE becomes North-West in opposite naming; South becomes:", ["North (opposite name swap)", "Only date line", "Same point coast", "North (E→S→W→N)"], 0, "Opposite pairs exchange names.", "Reasoning (বুদ্ধিমত্তা)", "Direction Mix", 3),
Q("Between north and west direction name:", ["North-west", "Only west-north grammar", "NW", "Mother's brother"], 0, "Intercardinal points.", "Reasoning (বুদ্ধিমত্তা)", "Direction Mix", 1),
Q("A is SE of B; C is NE of B. A vs C vertical order on map:", ["A south of C (both east side)", "Same point coast", "HEART", "B unchanged in water set (wrong)"], 0, "North-east above south-east.", "Reasoning (বুদ্ধিমত্তা)", "Direction Mix", 3),
Q("Facing south-east, turn 90° left:", ["North-east", "South-west opposite 180", "NE", "DART (S,T,A,N,D,A,R,D letters)"], 0, "Left of SE = NE.", "Reasoning (বুদ্ধিমত্তা)", "Direction Mix", 2),

// ── Connectives ──
Q("'___ he is rich, he is unhappy' (contrast):", ["Although", "Because reason same side", "otherwise", "Add because double cause"], 0, "Although + clause, no 'but' after.", "English", "Connectives", 2),
Q("Error pair: 'Although he tried, but he failed' — fix:", ["Drop 'but' (Although he tried, he failed)", "Add because double cause", "Drop but", "The (rivers take the)"], 0, "Double connective error Indian exams favourite.", "English", "Connectives", 2),
Q("'Work hard ___ you will fail' (condition negative):", ["otherwise/or else; 'lest you fail' formal", "Unless start clause reframe", "Although", "so...that result"], 0, "Otherwise shows result warning.", "English", "Connectives", 3),
Q("'He ran fast in order ___ catch the train':", ["to", "that may clause lest", "to (in order to + verb)", "for"], 2, "Purpose infinitive.", "English", "Connectives", 2),
Q("'No sooner had she entered ___ the bell rang':", ["than", "when hardly pair", "Start studying seriously", "The teacher advised (us) to work hard"], 0, "No sooner...than; Hardly...when.", "English", "Connectives", 2),
Q("'Either come in time ___ don't come at all':", ["or", "nor neither starts", "He said may you live order", "The/zero"], 0, "Either...or pair.", "English", "Connectives", 1),
Q("'He is both a singer ___ a dancer':", ["and", "or choice only", "and (both...and)", "but contrast"], 2, "Correlative pairs fixed.", "English", "Connectives", 1),
Q("'She speaks ___ fluently ___ a native' (comparison degree):", ["as...as", "so...that result", "as-as", "Only tennis coaching"], 0, "As fluently as.", "English", "Connectives", 2),

// ── WB Board History ──
Q("West Bengal Board of Secondary Education (WBBSE) formed:", ["1951 (Act 1950, board 1951)", "Only 1975 WBBPE primary pair", "Only Tolly studio canteen", "AA"], 3, "Madhyamik authority.", "West Bengal GK", "WB Boards", 2),
Q("WBCHSE (Higher Secondary Council) formed:", ["Only film awards list", "Only 1951 single board", "1975", "Only folk copy"], 3, "Uchcha Madhyamik council.", "West Bengal GK", "WB Boards", 2),
Q("Madhyamik first held under board in year (as Madhyamik Pariksha):", ["1963 name transition (earlier Matric Calcutta University)", "Only 1857 entrance", "Hemant Kumar", "Only Tolly studio canteen"], 3, "University held matric before boards.", "West Bengal GK", "WB Boards", 3),
Q("WBBPE conducts:", ["Primary education & D.El.Ed (Primary Board)", "Only HS council pair", "1975", "College Street"], 3, "Also TET (with board exam authority).", "West Bengal GK", "WB Boards", 3),
Q("WBSCVET / vocational council handles:", ["Dokra centres", "Only madrasa board separate WBBME", "Vocational", "Hemant Kumar"], 3, "WBBME for madrasas.", "West Bengal GK", "WB Boards", 3),
Q("Rabindra Mukta Vidyalaya is WB's:", ["Open schooling board (NIOS state pair)", "Only dance university", "Open board", "Only British club whites"], 3, "Founded 2001 open HS.", "West Bengal GK", "WB Boards", 2),
Q("Madhyamik grading: 90-100 grade & marks range letter:", ["Adda salon", "Only A+ CBSE term mix", "AA", "Albert Hall"], 3, "WBBSE AA-A+-A-B+-B-C-D bands.", "West Bengal GK", "WB Boards", 3),
Q("WB board exam 'Pariksha' reforms: Madhyamik question pattern now has:", ["1963", "Only essay British matric", "Mixed pattern", "Only race trophy sport"], 3, "WBCHSE semester system begun 2024.", "West Bengal GK", "WB Boards", 3),

// ── Gupta Society & Science ──
Q("Gupta-era mathematician who gave rules for zero & negative (later 7th c post-Gupta line — Gupta science star):", ["Aryabhata (pi approx 3.1416, earth rotation hint)", "Only Pythagoras import", "Fa-Hien account", "Proto-Bengali"], 3, "Aryabhatiya eclipse science.", "History (ভারতের ইতিহাস)", "Gupta Science", 2),
Q("Varahamihira's 'Brihat Samhita' subject:", ["Encyclopaedia: astronomy, weather, omens, gems", "Only poetry love", "Brihat Samhita", "SE Asia & China (Kedah, Canton links)"], 3, "Panchasiddhantika astronomy.", "History (ভারতের ইতিহাস)", "Gupta Science", 3),
Q("Gupta coins (dinars) famed for:", ["Gold purity & king-lyrist/archer types (Samudragupta veena coin)", "Only copper punch Muryan carry", "Gold dinars", "Only British 1757 skip"], 3, "Kumara-lakshmi types.", "History (ভারতের ইতিহাস)", "Gupta Age", 2),
Q("Fa-Hien praised administration for:", ["Mild laws, low crime, charity hospitals (Pataliputra)", "Only heavy death tax opposite account", "Fa-Hien account", "Only Arabia camels west"], 3, "No household registration wonder.", "History (ভারতের ইতিহাস)", "Gupta Age", 3),
Q("Gupta temple architecture start (Deogarh Dashavatara):", ["Early Nagara shikhara & panchayatana plan", "Only cave Ajanta paint (Vakataka contemporary)", "Deogarh", "Only poetry love"], 3, "Sanchi temple 17 flat roof stage.", "History (ভারতের ইতিহাস)", "Gupta Age", 3),
Q("Smriti & law (Narada, Yajnavalkya) consolidated in:", ["Gupta age (dharmashastra flowering)", "Only Manu Maurya date debate", "Gupta smriti", "Hunas"], 3, "Caste order rigidifying noted.", "History (ভারতের ইতিহাস)", "Gupta Age", 3),
Q("Gupta decline main external blow:", ["Huna invasions (Toramana, Mihirakula)", "Only British 1757 skip", "Hunas", "Rock Edict XIII remorse & Dhamma turn"], 3, "Skandagupta repelled early Hunas.", "History (ভারতের ইতিহাস)", "Gupta Age", 2),
Q("Ajanta's finest paintings (cave 16-17) patrons contemporaneous:", ["Vakataka (Gupta-age Deccan allies)", "Only Ashoka rock start 3rd BCE phase early caves", "Only Devanagari unchanged direct", "Proto-Bengali"], 3, "Two phases Hinayana-Mahayana.", "History (ভারতের ইতিহাস)", "Gupta Age", 3),

// ── RTE Scenarios ──
Q("Private unaided school must reserve EWS/DG seats (RTE 12(1)(c)):", ["25% at entry level", "Only 5% token state order", "25%", "Only material contractor 80"], 3, "Reimbursement by state.", "Polity (সংবিধান)", "RTE Scenarios", 2),
Q("A school expels class 6 student for failing twice — RTE says (6-14):", ["Only 5% token state order", "Only fine parents", "No expulsion", "Audit"], 3, "2019: detention at 5/8 possible after additional chance; expulsion still no.", "Polity (সংবিধান)", "RTE Scenarios", 3),
Q("Corporal punishment / mental harassment in school:", ["Banned (RTE 17), teacher liable", "Only cane light allowed tradition", "60:40 wage-material", "15(4)"], 3, "Child helpline 1098 route.", "Polity (সংবিধান)", "RTE Scenarios", 1),
Q("School Management Committee parents share (RTE):", ["75% parents/guardians (half women)", "Only teachers staff room", "14-18", "Qualify"], 3, "Local authority & teacher reps rest.", "Polity (সংবিধান)", "RTE Scenarios", 3),
Q("Untrained teacher in RTE school after deadlines:", ["Must acquire qualification (2017 extension to 2019; NCTE norms)", "Only experience 20yr exempt forever", "Qualify", "Only personal law immune claim denied"], 3, "D.El.Ed NIOS crash course era.", "Polity (সংবিধান)", "RTE Scenarios", 3),
Q("Neighbourhood school norm primary within:", ["1 km (upper primary 3 km) state rules spine", "Only district town bus free pass", "Banned (fine up to 10× capitation)", "14-18"], 3, "Habitation mapping duty.", "Polity (সংবিধান)", "RTE Scenarios", 2),
Q("Screening test & capitation fee for admission (RTE 13):", ["Banned (fine up to 10× capitation)", "Only donation voluntary receipt", "Qualify", "Water-sanitation"], 3, "Lottery if oversubscribed.", "Polity (সংবিধান)", "RTE Scenarios", 2),
Q("RTE applies to madrasas? (Pramati 2014):", ["Minority unaided institutions exempt from RTE (Art 30 protection)", "Only govt schools act text", "Minority exempt", "State approved"], 3, "Aided minority must partially.", "Polity (সংবিধান)", "RTE Scenarios", 3),

// ── Cells & Tissues ──
Q("Plant tissue carrying water (dead, lignified):", ["Xylem (vessels/tracheids)", "Phloem living food pair", "Strength", "ECG"], 3, "Only xylem dead at maturity.", "Science (বিজ্ঞান)", "Cells & Tissues", 1),
Q("Meristematic tissue found at:", ["Root & shoot tips (growth zones)", "Only leaf veins transport", "Only food store parenchyma", "Pulmonary artery lungs to"], 3, "Lateral cambium girth.", "Science (বিজ্ঞান)", "Cells & Tissues", 2),
Q("Muscle tissue type in heart (involuntary, branched):", ["Cardiac muscle", "Only skeletal biceps pair", "Strength", "Only coal forever no storage tech"], 3, "Intercalated discs.", "Science (বিজ্ঞান)", "Cells & Tissues", 2),
Q("Nervous tissue unit neuron's part receiving signal:", ["Leaf buds", "Axon sends pair", "Dendrite", "Only contraction muscle"], 3, "Cell body cyton middle.", "Science (বিজ্ঞান)", "Cells & Tissues", 1),
Q("Epithelial tissue function:", ["Covering & protection (skin, gut lining)", "Only contraction muscle", "Only coal forever no storage tech", "72/min avg (60-100 range)"], 3, "Squamous-cuboidal types.", "Science (বিজ্ঞান)", "Cells & Tissues", 1),
Q("Blood is which tissue type:", ["Connective tissue (fluid matrix plasma)", "Only liquid organ liver claim", "Only spores fern", "120 exercise rest confusion"], 3, "Bone-cartilage family too.", "Science (বিজ্ঞান)", "Cells & Tissues", 2),
Q("Cork cells (bark) dead due to:", ["Suberin waterproof walls", "Only age time", "Storage", "Only liquid organ liver claim"], 3, "Phellem protective.", "Science (বিজ্ঞান)", "Cells & Tissues", 3),
Q("Sclerenchyma gives plant:", ["Mechanical strength (thick lignified, coconut husk fibre)", "Only food store parenchyma", "Leaf buds", "Suberin waterproof walls"], 3, "Stone cells in guava grit.", "Science (বিজ্ঞান)", "Cells & Tissues", 3),

// ── Chess India ──
Q("Viswanathan Anand won first World Chess Championship (FIDE knockout) in:", ["2000 Tehran (undisputed 2007 Mexico)", "Only 2013 lost Chennai to Carlsen last title", "Ludo", "Blades"], 3, "5 world titles era.", "General Knowledge", "Chess India", 2),
Q("India's Chess Olympiad 2024 Budapest historic:", ["Double gold (men & women teams)", "Only one bronze Chennai 2022 home", "Bench only", "MP"], 3, "Chennai 2022 double bronze precursor.", "General Knowledge", "Chess India", 3),
Q("Youngest Grandmaster from India record (2020s star):", ["Gukesh became GM at 12+ (among youngest ever then)", "Only Pragg GM 12y 10m (2018 then record)", "Gukesh era", "Only Worlds gold 2019"], 3, "Both Chennai GM factory (RB Ramesh school).", "General Knowledge", "Chess India", 3),
Q("Koneru Humpy is:", ["Women's world rapid champion (2019 & 2024)", "Only men's title open", "Humpy rapid", "Tribal archery"], 3, "Andhra chess queen.", "General Knowledge", "Chess India", 3),
Q("Chess boxing? India's chess hub city reputation:", ["Chennai (Anand effect academies)", "Only Kolkata bridge cards", "Sindhu two", "Humpy rapid"], 3, "Tamil Nadu chess in schools.", "General Knowledge", "Chess India", 2),
Q("Candidate Tournament 2024 Toronto: Gukesh won to challenge at age:", ["17 (youngest challenger)", "Only 25 Carlsen debut", "17", "Only Kolkata bridge cards"], 3, "Beat Ding 2024 Singapore 7.5-6.5.", "General Knowledge", "Chess India", 3),

// ── Metacognition & Study Diaries ──
Q("Metacognition means:", ["Thinking about own thinking (plan-monitor-evaluate)", "Only memory loud", "Metacognition", "Only cramming loud"], 0, "Topper habit loop.", "Pedagogy (शिक्षाशास्त्र)", "Metacognition", 2),
Q("Study diary entry 'Today I failed fractions word Qs' next metacognitive step:", ["Only sad emoji", "Plan: underline question words + 5 daily sums (strategy)", "Strategy plan", "Loci"], 1, "Monitor → control change.", "Pedagogy (शिक्षाशास्त्र)", "Metacognition", 2),
Q("Before mock: predicting score & topic order is:", ["Planning", "Guessing randomly", "Copying notes neatly", "Skipping revision"], 0, "Planning, then comparing after the test, builds calibration.", "Pedagogy (शिक्षাশास्त्र)", "Metacognition", 3),
Q("'I understand when teacher solves' illusion fixed by:", ["Self-testing closed book (feeling ≠ knowing)", "Only watch again 5th time", "Self test", "Only underline twice"], 3, "Fluency illusion trap.", "Pedagogy (शिक्षাশাস্ত্র)", "Metacognition", 3),
Q("Error log categories (silly/concept/guess) in diary help:", ["Only rank shame list", "Targeted repair (concept > silly drills differ)", "Error taxonomy", "Only birth month stars"], 1, "Apexia Mistake Notebook mirrors this.", "Pedagogy (शिक्षাশাস্ত्र)", "Metacognition", 3),
Q("Confidence rating per answer in practice:", ["Only gambling points game", "Calibration training (know what you don't know)", "Only birth month stars", "Only accurate science tag lifelong"], 3, "Guessing awareness for negative marking.", "Pedagogy (शिक्षাশাস্ত्र)", "Metacognition", 3),

// ── Smart TV & IoT Privacy ──
Q("Smart TV camera/mic risk & setting:", ["Only Jio internal press", "Only volume picture", "Privacy settings", "Report"], 3, "ACR tracks viewing in many TVs.", "Computer & ICT", "IoT Privacy", 3),
Q("Cheap CCTV camera default password danger:", ["Botnets hacked cameras (Mirai) — change password, update", "Only blur image", "Never share", "Locked storage"], 3, "Keep off internet if possible.", "Computer & ICT", "IoT Privacy", 3),
Q("Voice assistant recordings:", ["Review & delete voice history in app settings", "Never stored claim all brands", "Review history", "Public live map school time flex"], 1, "Wake-word false triggers happen.", "Computer & ICT", "IoT Privacy", 2),
Q("Smart bulb/plug on same Wi-Fi as banking phone:", ["Only light colour fun", "Weak IoT can be network entry — guest/IoT network & updates", "Network risk", "Only smile emoji slang"], 3, "Router password strong WPA2/3.", "Computer & ICT", "IoT Privacy", 3),
Q("Kids' smart watch safety:", ["Share live location only to family app, check contacts whitelist", "Public live map school time flex", "Connect to Wi-Fi", "~30-60 min move"], 3, "Unknown callers blocked mode.", "Computer & ICT", "IoT Privacy", 3),
Q("Old router never updated:", ["Fine forever hardware immortal", "Security holes — update firmware/change admin password", "A government notice", "Mobile data"], 1, "Admin/admin is hacker door.", "Computer & ICT", "IoT Privacy", 2),

// ── WB Warehousing ──
Q("WBECSC & warehousing: Central Warehousing Corp + State Warehousing (1958) store:", ["Food grains & notified commodities (scientific storage)", "Only jute export foreign", "Warehousing", "Cash courier family"], 3, "WDRA warehouse receipts negotiable.", "Economy (অর্থনীতি)", "WB Warehousing", 3),
Q("FCI's Bengal rice procurement & storage chain leads to:", ["Buffer stock & PDS supply (ration)", "Only export private millers", "PDS chain", "Hyderabad"], 3, "Silos modernisation (Hub-Spoke PPP).", "Economy (অর্থনীতি)", "WB Warehousing", 3),
Q("Potato cold storage belt WB (Hooghly-Tarakeswar-Singur) India's rank:", ["Pensions (NPS)", "Only Darjeeling momos storage", "Potato belt", "Cash courier family"], 3, "Potato price politics Bengal staple alu.", "Economy (অর্থনীতি)", "WB Warehousing", 3),
Q("Negotiable Warehouse Receipt (e-NWR) helps farmer:", ["Borrow against stored crop & sell later (avoid distress sale)", "Only free storage forever claim", "eNWR loan", "NRO route"], 3, "WDRA registered warehouses.", "Economy (অর্থনীতি)", "WB Warehousing", 3),
Q("Jute godowns & Jute Corporation (JCI) MSP role:", ["Buy raw jute at MSP when price crashes", "Only golden fibre museum", "JCI MSP", "Exporters"], 3, "Murshidabad-Nadia jute belt.", "Economy (অর্থনীতি)", "WB Warehousing", 3),
Q("'Storage pest' loss (rodents, moisture, weevil) reduced by:", ["Scientific godowns (fumigation, moisture control, pallets)", "Only open yard rain shed", "Scientific storage", "Mutation"], 3, "CAP vs covered godown debate.", "Economy (অর্থনীতি)", "WB Warehousing", 3),

// ── Bibhutibhushan: Aparajito World ──
Q("'অপরাজিত' উপন্যাসে অপুর কলকাতা জীবন ও প্রথম প্রেম:", ["অপর্ণা (স্ত্রী) বিবাহ ও তার অকাল মৃত্যু", "শুধু লীলা খেলাধুলা গ্রাম শেষ", "নগর বোধ", "আত্মজীবনী"], 3, "কাজল সন্তান পরে অপরাজিত শেষ।", "Bengali (বাংলা)", "Bibhutibhushan", 2),
Q("'আদর্শ হিন্দু হোটেল' হাজারি ঠাকুরের স্বপ্ন:", ["নিজের হোটেল খোলা (রানাঘাট স্টেশন জগৎ)", "শুধু জমিদার খেতাব", "হোটেল স্বপ্ন", "শুধু জিম করবেট শিকারি সত্য"], 3, "বেচু ঠাকুরের অপমান থেকে উত্তরণ।", "Bengali (বাংলা)", "Bibhutibhushan", 3),
Q("'দেবযান' বিভূতিভূষণের কোন ধারার উপন্যাস?", ["পরলোক-আধ্যাত্মিক (যতীন-পুষ্প)", "শুধু শিকার অভিযান আরণ্যক", "দেবযান", "শুধু রবীন্দ্র গবেষণা"], 3, "মৃত্যুর পরের জীবন কল্পনা।", "Bengali (বাংলা)", "Bibhutibhushan", 3),
Q("'ইছামতী' উপন্যাস (মরণোত্তর প্রকাশ) নদী তীরের:", ["যশোর-খুলনা সীমান্ত গ্রাম সমাজ (নীলকর ইতিহাস ছায়া)", "শুধু বন জঙ্গল", "ইছামতী", "সম্পাদনা"], 3, "বঙ্কিম সাহিত্য পুরস্কার মরণোত্তর (1951 Rabindra?).", "Bengali (বাংলা)", "Bibhutibhushan", 3),
Q("বিভূতিভূষণের দিনলিপি 'উৎকর্ণ' ও ভ্রমণ লেখা প্রমাণ:", ["প্রকৃতি পর্যবেক্ষণই তাঁর গদ্যের প্রাণ", "শুধু প্লট কল্পনা ঘরে বসে", "দেবযান", "ইছামতী"], 3, "'তৃণাঙ্কুর' দিনলিপি সংকলন।", "Bengali (বাংলা)", "Bibhutibhushan", 3),
Q("'চাঁদের পাহাড়' চরিত্র শঙ্করের আফ্রিকা সঙ্গী:", ["দিয়েগো আলভারেজ (পর্তুগিজ অভিযাত্রী)", "শুধু জিম করবেট শিকারি সত্য", "দক্ষিণ ২৪", "শুধু শিশু সন্দেশ প্রতিদ্বন্দ্বী"], 3, "রিখটার্সভেল্ড হীরের খনি রহস্য।", "Bengali (বাংলা)", "Bibhutibhushan", 2),

// ── Maithilisharan Gupt ──
Q("'भारत-भारती' (1912) के कवि:", ["मैथिलीशरण गुप्त", "दिनकर कुरुक्षेत्र बाद पीढ़ी", "केवल B.R. महाभारत अलग", "केवल वेदव्यास मूल पठन टीवी"], 3, "राष्ट्रकवि उपाधि गुप्त को भी।", "Hindi / हिन्दी", "मैथिलीशरण गुप्त", 2),
Q("'साकेत' महाकाव्य का केंद्र पात्र (राम के साथ):", ["उर्मिला (लक्ष्मण पत्नी) का विरह-मानवीकरण", "केवल कैकेयी खलनायिका पुरानी दृष्टि", "केवल युद्ध घोषणा", "बनारस द्वंद्व"], 3, "'सखि, वे मुझसे कहकर जाते' प्रसिद्ध।", "Hindi / हिन्दी", "गुप्त", 3),
Q("'यशोधरा' गुप्त की रचना किस पर?", ["बुद्ध पत्नी यशोधरा (चम्पू काव्य)", "केवल झाँसी युद्ध वीरांगना लक्ष्मी", "केवल ब्रज सूर परंपरा", "केवल निजीकरण बिक्री"], 3, "'अबला जीवन हाय' नारी स्वर।", "Hindi / हिन्दी", "गुप्त", 3),
Q("गुप्त की भाषा-शैली:", ["सरल खड़ी बोली (द्विवेदी युग के प्रतिनिधि)", "केवल ब्रज सूर परंपरा", "Only news bulletin DD 1959", "मैथिलीशरण गुप्त"], 3, "सरस्वती पत्रिका द्विवेदी मार्गदर्शन।", "Hindi / हिन्दी", "गुप्त", 2),
Q("'पंचवटी' व 'जयद्रथ वध' खंडकाव्य किसके?", ["मैथिलीशरण गुप्त", "प्रसाद ध्रुव नाटक", "स्वायत्तता", "केवल B.R. महाभारत अलग"], 3, "महाभारत-रामायण पुनर्कथन युग।", "Hindi / हिन्दी", "गुप्त", 2),
Q("गुप्त का जन्म स्थान चिरगाँव (झाँसी) से बुंदेलखंड संबंध:", ["वीर भूमि प्रेरणा (भारत-भारती देशभक्ति)", "केवल मिथिला नाम भ्रम (मैथिलीशरण नाम, जन्म यूपी)", "चिरगाँव", "स्वायत्तता"], 3, "नाम मैथिली पर जन्म बुंदेलखंड — प्रश्न-फंदा।", "Hindi / हिन्दी", "गुप्त", 3),
Q("'द्वापर' व 'सिद्धराज' गुप्त की:", ["ऐतिहासिक-पौराणिक काव्य कृतियाँ", "केवल अनुवाद प्लासी अंग्रेजी", "केवल अकादेमी युवा", "गुप्त"], 3, "पद्म भूषण 1954।", "Hindi / हिन्दी", "गुप्त", 3),
Q("D. Gukesh became World Chess Champion in 2024 by defeating:", ["Ding Liren", "Magnus Carlsen", "Hikaru Nakamura", "Ian Nepomniachtchi"], 0, "Gukesh beat Ding Liren in Singapore to become the youngest undisputed world champion.", "General Knowledge", "Chess India", 2),
Q("The 'Anand era' in Indian chess began with Viswanathan Anand becoming India's first:", ["Grandmaster", "World Junior Champion only", "Chess Olympiad captain", "FIDE President"], 0, "Anand became India's first Grandmaster in 1988.", "General Knowledge", "Chess India", 1),
Q("Metacognition in learning mainly means:", ["Thinking about one's own thinking and learning", "Memorising without understanding", "Reading faster only", "Copying notes neatly"], 0, "Planning, monitoring and evaluating your own learning is metacognition.", "Pedagogy (शिक्षाशास्त्र)", "Metacognition", 2),
Q("Keeping a study diary after each mock test mainly helps a student to:", ["Identify recurring error patterns and fix them", "Increase handwriting speed only", "Avoid all future tests", "Memorise question papers"], 0, "Reviewing errors converts a mock test into targeted improvement.", "Pedagogy (शिक्षाशास्त्र)", "Metacognition", 2),
Q("A smart TV can create a privacy risk mainly because it may:", ["Collect viewing data and voice recordings", "Use more electricity only", "Show larger pictures", "Connect to Wi-Fi"], 0, "Microphones, cameras and viewing-data tracking make smart TVs privacy-sensitive.", "Computer & ICT", "IoT Privacy", 2),
Q("The first safety step for a home Wi-Fi router is:", ["Change the default admin password", "Hide the router behind a curtain", "Rename the TV", "Switch off all lights"], 0, "Default passwords are publicly known and easily exploited.", "Computer & ICT", "IoT Privacy", 1),
Q("The Central Warehousing Corporation mainly functions to:", ["Provide scientific storage for agricultural produce", "Manufacture fertilisers", "Run passenger trains", "Print currency notes"], 0, "CWC builds and operates warehouses for foodgrains and other commodities.", "Economy (অর্থনীতি)", "WB Warehousing", 2),
Q("'e-NWR' in warehousing stands for:", ["Electronic Negotiable Warehouse Receipt", "Eastern National Water Reserve", "Electronic National Wage Register", "Export Net Worth Report"], 0, "e-NWRs let farmers store produce and borrow against warehouse receipts.", "Economy (অর্থনীতি)", "WB Warehousing", 3),
Q("'অপরাজিত' উপন্যাসে অপুর স্ত্রীর নাম কী?", ["অপর্ণা", "লীলা", "দুর্গা", "সর্বজয়া"], 0, "অপর্ণার সঙ্গে অপুর সংক্ষিপ্ত কিন্তু গভীর দাম্পত্য জীবন উপন্যাসের হৃদয়।", "Bengali (বাংলা)", "Bibhutibhushan", 2),
Q("বিভূতিভূষণ বন্দ্যোপাধ্যায়ের 'আরণ্যক' উপন্যাসের পটভূমি কোন অঞ্চল?", ["বিহারের ভাগলপুর অঞ্চলের জঙ্গল-জমিদারি", "সুন্দরবনের খাঁড়ি", "দার্জিলিং পাহাড়", "কলকাতার কলেজ স্ট্রিট"], 0, "জমিদারির কাচারির কাজে গিয়ে দেখা বনভূমিই আরণ্যকের প্রাণ।", "Bengali (বাংলা)", "Bibhutibhushan", 2),
Q("'साकेत' महाकाव्य में मैथिलीशरण गुप्त ने मुख्यतः किस चरित्र को केंद्र में रखा?", ["उर्मिला", "कैकेयी", "मंथरा", "शूर्पणखा"], 0, "गुप्त जी ने उपेक्षित उर्मिला के त्याग और विरह को केंद्र बनाया।", "Hindi / हिन्दी", "गुप्त", 2),
];
