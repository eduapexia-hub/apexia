// Apexia Step 83 — Content Batch 57: statistics mode-median / analogy advanced / para jumbles / Kolkata transport deep / INA / parties & defection scenarios / diseases & vaccines / climate agreements / teacher ethics / open-source rights / Bengal economy overview / Shankar / Karak. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch56Questions: BankQ[] = [
// ── Mean, Median, Mode ──
Q("Mode of 2, 3, 3, 5, 3, 7 is:", ["5", "3", "2", "7"], 1, "3 repeats most (3 times).", "Maths", "Statistics", 1),
Q("Median of 5, 9, 3, 7, 11 (arranged):", ["9", "7", "5", "11"], 1, "Sorted 3,5,7,9,11 → middle 7.", "Maths", "Statistics", 1),
Q("Median of even count data 4, 8, 12, 16:", ["8", "10 (mean of 8 & 12)", "12", "4"], 1, "Average of two middle values.", "Maths", "Statistics", 2),
Q("Mean of first 10 natural numbers:", ["5", "5.5", "6", "10"], 1, "(n+1)/2 = 5.5.", "Maths", "Statistics", 1),
Q("If mean of x, x+2, x+4 is 12, x =", ["8", "10", "12", "6"], 1, "3x+6 = 36 → x = 10.", "Maths", "Statistics", 2),
Q("Empirical relation (approx): Mode = 3 Median − ___ Mean.", ["1", "2", "3", "0"], 1, "Mode = 3Median − 2Mean (Karl Pearson formula).", "Maths", "Statistics", 3),
Q("Range of data 15, 22, 9, 40, 17:", ["31 (40−9)", "25", "40", "22"], 0, "Max − min.", "Maths", "Statistics", 1),
Q("Which measure is NOT affected much by one extreme value?", ["Mean", "Median", "Range", "Total"], 1, "Median resists outliers.", "Maths", "Statistics", 2),

// ── Analogy Advanced ──
Q("Book : Pages :: Wall : ?", ["Roof", "Bricks", "Room", "Paint"], 1, "Whole made of parts.", "Reasoning (বুদ্ধিমত্তা)", "Analogy", 1),
Q("Doctor : Hospital :: Teacher : ?", ["Student", "School", "Book", "Class"], 1, "Workplace analogy.", "Reasoning (বুদ্ধিমত্তা)", "Analogy", 1),
Q("4 : 16 :: 5 : ?", ["20", "25", "10", "15"], 1, "Square relation.", "Reasoning (বুদ্ধিমত্তা)", "Analogy", 1),
Q("Water : Thirst :: Food : ?", ["Taste", "Hunger", "Cook", "Plate"], 1, "Need satisfier.", "Reasoning (বুদ্ধিমত্তা)", "Analogy", 1),
Q("ACE : FHJ :: PRT : ?", ["UWY", "TVX", "SUW", "UWX"], 0, "Each letter +5.", "Reasoning (বুদ্ধিমত্তা)", "Analogy", 2),
Q("Odometer : Distance :: Thermometer : ?", ["Heat only named", "Temperature", "Speed", "Pressure"], 1, "Instrument-measure pair.", "Reasoning (বুদ্ধিমত্তা)", "Analogy", 1),
Q("Dog : Puppy :: Cow : ?", ["Calf", "Kid", "Cub", "Lamb"], 0, "Young ones: calf; kid=goat, cub=lion/bear, lamb=sheep.", "Reasoning (বুদ্ধিমত্তা)", "Analogy", 2),
Q("War : Peace :: Noise : ?", ["Sound", "Silence", "Music", "Cry"], 1, "Antonym analogy.", "Reasoning (বুদ্ধিমত্তা)", "Analogy", 1),

// ── Para Jumbles ──
Q("Para-jumble first step: look for:", ["Longest sentence", "Independent opening sentence (introduces topic, no pronoun/link dependence)", "Any sentence with 'therefore'", "Last sentence first always"], 1, "Topic sentence stands alone.", "English", "Para Jumbles", 2),
Q("Sentences: P: 'It causes floods.' Q: 'Plastic blocks drains.' R: 'So we must ban plastic carry bags.' Logical order:", ["Q-P-R", "R-Q-P", "P-Q-R", "Q-R-P"], 0, "Cause (Q) → effect (P) → solution (R).", "English", "Para Jumbles", 2),
Q("Which pair is a fixed link? A: 'However, results were poor.' B: 'Students worked hard.'", ["A before B", "B before A (contrast needs first statement)", "Random", "Impossible"], 1, "'However' contrasts a preceding claim.", "English", "Para Jumbles", 2),
Q("Pronoun 'they' in a jumbled sentence usually refers to:", ["Nothing", "A noun introduced in an earlier sentence", "Next sentence always", "Title"], 1, "Pronoun-antecedent chain ordering.", "English", "Para Jumbles", 1),
Q("Closing sentence often begins with:", ["Once upon", "Thus/In conclusion/Finally", "A new example first line", "Question always"], 1, "Summary words signal ending.", "English", "Para Jumbles", 2),
Q("Arrange: P 'He opened his shop in 1990.' Q 'Today it is the city's biggest store.' R 'Rahim began as a small hawker.' S 'Slowly his business grew.'", ["R-P-S-Q", "P-R-S-Q", "Q-R-P-S", "R-S-P-Q"], 0, "Chronology: hawker → shop → growth → today.", "English", "Para Jumbles", 3),
Q("Time markers 'At first… Later… Finally' indicate:", ["Random order", "Chronological sequence", "Contrast", "Cause only"], 1, "Sequence signals structure.", "English", "Para Jumbles", 1),
Q("In jumbles, 'this problem' phrase points to:", ["A problem described before it", "Future para", "Title page", "Nothing"], 0, "Demonstrative needs prior reference.", "English", "Para Jumbles", 2),

// ── Kolkata Transport Deep ──
Q("Kolkata's tram network in recent years is preserved mainly as:", ["Full metro replacement", "Heritage + limited routes (tourism & select corridors)", "Cargo line", "Closed forever 2010"], 1, "Asia's oldest operating tram system (electric 1902).", "West Bengal GK", "Kolkata Transport", 2),
Q("Dum Dum airport's official name:", ["Netaji Subhas Chandra Bose International Airport", "Bagdogra", "Kazi Nazrul Islam", "Andal"], 0, "NSCBI Airport, Dum Dum.", "West Bengal GK", "Kolkata Transport", 1),
Q("Kazi Nazrul Islam Airport is at:", ["Andal (Durgapur-Asansol)", "Siliguri", "Kolkata", "Malda"], 0, "India's early private greenfield airport (Andal).", "West Bengal GK", "Kolkata Transport", 2),
Q("Kolkata suburban rail's busiest terminal stations:", ["Howrah & Sealdah", "Dum Dum only", "Majerhat only", "Kharagpur"], 0, "Among India's busiest suburban systems.", "West Bengal GK", "Kolkata Transport", 1),
Q("'Pathadisha' / WB transport app & 'Yatri Sathi' relate to:", ["Food delivery", "Kolkata cab/transport services (Yatri Sathi by WB govt for taxis)", "Cinema", "Metro card only"], 1, "Government-backed taxi app launched 2023.", "West Bengal GK", "Kolkata Transport", 3),
Q("Vidyasagar Setu toll & maintenance agency commonly associated:", ["HRBC (Hooghly River Bridge Commissioners)", "Metro Rail", "Port Trust only", "PWD directly no body"], 0, "HRBC manages the cable-stayed bridge.", "West Bengal GK", "Kolkata Transport", 3),
Q("Kolkata's circular railway runs around:", ["Salt Lake only", "The city (Dum Dum–Tollygunge via Princep Ghat)", "Airport only", "Howrah maidan"], 1, "Scenic Hooghly-side circular route.", "West Bengal GK", "Kolkata Transport", 2),
Q("East-West Metro's underwater tunnel passes below:", ["Hooghly River (Howrah Maidan–Esplanade)", "Ganga at Farakka", "Subway roads", "Lake"], 0, "India's first underwater river metro tunnel section.", "West Bengal GK", "Kolkata Transport", 2),

// ── INA & Subhas Bose ──
Q("Subhas Bose first became Congress President at:", ["Haripura (1938)", "Tripuri (1939) only second", "Lahore 1929", "Karachi"], 0, "1938 Haripura; re-elected Tripuri 1939 defeating Pattabhi Sitaramayya.", "History (ভারতের ইতিহাস)", "INA & Bose", 2),
Q("Bose escaped from Kolkata house arrest (1941) to:", ["Tokyo direct", "Kabul & then Berlin (disguised as Pathan)", "London", "Moscow settled"], 1, "Great Escape — via Kabul to Germany, later SE Asia.", "History (ভারতের ইতিহাস)", "INA & Bose", 2),
Q("INA (Azad Hind Fauj) was first formed (1942) with help of:", ["Mohan Singh & Japanese support; revived by Bose 1943", "British army", "Congress directly", "Princely states"], 0, "Bose re-energised INA in Singapore ('Delhi Chalo').", "History (ভারতের ইতিহাস)", "INA & Bose", 2),
Q("'Jai Hind' greeting & 'Dilli Chalo' are associated with:", ["Gandhi", "Subhas Bose & INA", "Nehru speeches only", "Tilak"], 1, "Azad Hind government (Oct 1943, Singapore).", "History (ভারতের ইতিহাস)", "INA & Bose", 1),
Q("Rani of Jhansi Regiment was INA's:", ["Naval unit", "Women's regiment led by Lakshmi Sahgal", "Spy school", "Band unit"], 1, "Remarkable all-women combat force.", "History (ভারতের ইতিহাস)", "INA & Bose", 2),
Q("INA trials (1945) at Red Fort defended famously by:", ["Bhula Bhai Desai (with Nehru, Sapru, Katju)", "Jinnah only", "Ambedkar only", "Rajagopalachari only"], 0, "Shah Nawaz, Prem Sahgal, Gurbaksh Dhillon case united India.", "History (ভারতের ইতিহাস)", "INA & Bose", 3),
Q("Provisional Government of Azad Hind declared war on:", ["Japan", "Britain & USA", "China", "USSR"], 1, "Declared 23 Oct 1943 against Allied powers.", "History (ভারতের ইতিহাস)", "INA & Bose", 3),
Q("Bose's political party within India (1939) after resigning Congress presidentship:", ["Forward Bloc", "Swaraj Party revival", "Hindu Mahasabha", "Communist Party"], 0, "All India Forward Bloc (1939).", "History (ভারতের ইতিহাস)", "INA & Bose", 1),

// ── Parties & Anti-Defection ──
Q("Anti-defection disqualification is decided by:", ["ECI final word", "Speaker/Chairman of the House", "Supreme Court directly first", "Governor"], 1, "Kihota Hollohan upheld Speaker's role (subject to judicial review).", "Polity (সংবিধান)", "Anti-Defection", 2),
Q("A nominated member joining a party after 6 months of nomination:", ["Allowed", "Disqualified (must join within 6 months or stay independent)", "Gets ministership", "Speaker decides free"], 1, "Tenth Schedule rule for nominated members.", "Polity (সংবিধান)", "Anti-Defection", 3),
Q("Defection exemption for 'merger' requires at least:", ["Half", "Two-thirds of legislature party agree", "One-third", "All members"], 1, "2/3 merger protection (91st Amdt removed split exemption).", "Polity (সংবিধান)", "Anti-Defection", 3),
Q("An independent MLA joining a party after election:", ["Can anytime", "Gets disqualified", "Becomes minister", "Protected"], 1, "Independent must remain independent.", "Polity (সংবিধান)", "Anti-Defection", 2),
Q("National party recognition is granted by:", ["Parliament", "Election Commission (symbols order criteria)", "President", "Supreme Court"], 1, "Vote-share/seats across states criteria.", "Polity (সংবিধান)", "Political Parties", 2),
Q("The whip in a legislature party:", ["Leather tool", "Directive to members to vote/present in House", "Speaker's assistant", "Party fund"], 1, "Violating whip can trigger defection action.", "Polity (সংবিধান)", "Political Parties", 1),
Q("Model Code violations complaints go to:", ["Police only", "Election Commission observers machinery", "Party office", "Courts only after"], 1, "ECI enforces MCC administratively.", "Polity (সংবিধান)", "Political Parties", 1),
Q("Star campaigners' expenses count towards:", ["Party only never candidate debate rule", "As per rules: counted in candidate expenditure in defined sharing situations", "Nobody", "ECI pays"], 1, "Complex sharing rules under RP Act/expenditure instructions.", "Polity (সংবিধান)", "Political Parties", 3),

// ── Diseases & Vaccines ──
Q("BCG vaccine protects newborns against:", ["Polio", "Tuberculosis (severe forms)", "Measles", "Tetanus only"], 1, "Given at birth in UIP schedule.", "Science (বিজ্ঞান)", "Health & Vaccines", 1),
Q("Pulse Polio programme aims at:", ["Treatment", "Eradication of poliomyelitis (India polio-free 2014)", "Vitamin A only", "TB cure"], 1, "OPV booth days' legacy.", "Science (বিজ্ঞান)", "Health & Vaccines", 1),
Q("Dengue spreads through bite of:", ["Anopheles", "Aedes aegypti (day-biting)", "Culex only", "Sandfly"], 1, "Dengue/malaria vector distinction is exam-hot.", "Science (বিজ্ঞান)", "Health & Vaccines", 2),
Q("Malaria is caused by Plasmodium parasite transmitted by female:", ["Aedes", "Anopheles mosquito", "Housefly", "Tick"], 1, "Kala-azar by sandfly; malaria by Anopheles.", "Science (বিজ্ঞান)", "Health & Vaccines", 1),
Q("ORS (Oral Rehydration Solution) saves children mainly from:", ["Fractures", "Dehydration due to diarrhoea", "Fever virus itself", "Anaemia"], 1, "Salt-sugar water replaces fluids.", "Science (বিজ্ঞান)", "Health & Vaccines", 1),
Q("Antibiotics work against:", ["Viruses like cold", "Bacterial infections", "All germs equal", "Fungus always"], 1, "Misuse breeds antimicrobial resistance.", "Science (বিজ্ঞান)", "Health & Vaccines", 2),
Q("Mission Indradhanush (2014) is about:", ["Rainbow tourism", "Universal immunisation coverage push", "Space", "Army exercise"], 1, "Intensified drives for left-out children/mothers.", "Science (বিজ্ঞান)", "Health & Vaccines", 2),
Q("Insulin deficiency/resistance causes:", ["Thyroid goitre", "Diabetes mellitus", "Rickets", "Scurvy"], 1, "Blood-sugar regulation failure.", "Science (বিজ্ঞান)", "Health & Vaccines", 1),

// ── Climate Agreements ──
Q("Paris Agreement (2015) main goal: limit global warming to:", ["5°C", "Well below 2°C, pursue 1.5°C above pre-industrial", "No limit", "0°C"], 1, "Nationally Determined Contributions (NDC).", "General Knowledge", "Climate Agreements", 1),
Q("India's 'Panchamrit' climate pledges announced at:", ["Paris", "COP26 Glasgow (2021) incl. net-zero 2070", "Kyoto", "Rio"], 1, "500 GW non-fossil by 2030 etc.", "General Knowledge", "Climate Agreements", 2),
Q("Montreal Protocol (1987) successfully fought:", ["CO₂", "Ozone hole (CFC phase-out)", "Acid rain only", "Plastic"], 1, "Ozone layer healing model treaty.", "General Knowledge", "Climate Agreements", 1),
Q("Kyoto Protocol mainly bound developed countries to:", ["Plant trees only", "Reduce greenhouse emissions (first commitment era)", "Pay India taxes", "Stop industry"], 1, "1997 protocol, in force 2005.", "General Knowledge", "Climate Agreements", 2),
Q("'Loss and Damage' fund in climate talks supports:", ["Rich nations' ski resorts", "Vulnerable countries facing climate disasters", "Oil companies", "Space research"], 1, "Agreed COP27, operationalised COP28.", "General Knowledge", "Climate Agreements", 3),
Q("India's International Solar Alliance (ISA) HQ:", ["Paris", "Gurugram (India) with France co-founder", "New York", "Nairobi"], 1, "Launched Paris COP21 (2015).", "General Knowledge", "Climate Agreements", 2),
Q("Carbon credit means:", ["Bank loan", "Permit/certificate for reducing 1 tonne CO₂eq, tradable", "Coal coupon", "Tax receipt only"], 1, "Market tool for emissions cuts.", "General Knowledge", "Climate Agreements", 3),
Q("UNFCCC COP meetings relate to:", ["Trade only", "Climate change negotiations ('Conference of Parties')", "Health only", "Education summit"], 1, "Annual climate diplomacy summit.", "General Knowledge", "Climate Agreements", 1),

// ── Teacher Ethics & Professionalism ──
Q("A teacher's foremost professional duty:", ["Finish syllabus fast", "Act in best interest of learners without discrimination", "Private tuition compulsion", "Strict fear"], 1, "NCFTE & RTE spirit of child-centred ethics.", "Pedagogy (शिक्षाशास्त्र)", "Teacher Ethics", 1),
Q("Giving exam questions beforehand to own tuition students is:", ["Smart coaching", "Unethical conflict of interest & unfair", "Allowed if free", "Duty"], 1, "Assessment integrity is sacred.", "Pedagogy (शिक्षाशास्त्र)", "Teacher Ethics", 1),
Q("Corporal punishment in schools under RTE Sec 17:", ["Allowed mildly", "Prohibited (physical punishment & mental harassment banned)", "Only caning allowed", "Parent choice"], 1, "Positive discipline replaces fear.", "Pedagogy (शिक्षाशास्त्र)", "Teacher Ethics", 1),
Q("Teacher's reflective practice means:", ["Mirror work", "Thinking over own teaching to improve ('What worked? What next?')", "Writing copies", "Inspecting others only"], 1, "Reflective journals build masters.", "Pedagogy (शिक्षाशास्त्र)", "Teacher Ethics", 2),
Q("Continuous Professional Development (CPD 50 hours NISHTHA etc.) aims teachers to:", ["Get certificates only", "Update pedagogy, ICT & inclusion skills yearly", "Change schools", "Earn leave"], 1, "NEP 2020 expects 50 CPD hours/year.", "Pedagogy (शिक्षाशास्त्र)", "Teacher Ethics", 2),
Q("A teacher learns a student's family secret in counselling. Right action:", ["Share in staff room chat", "Keep confidentiality (except safety risk)", "Tell classmates", "Post online anonymously named"], 1, "Trust & privacy duty.", "Pedagogy (शिक्षाशास्त्र)", "Teacher Ethics", 2),
Q("Fair assessment ethics requires:", ["Same tough paper surprise marking bias", "Transparent criteria, unbiased marking & feedback", "Marks by handwriting", "Favourite bonus"], 1, "Rubrics shared in advance.", "Pedagogy (शिक्षाशास्त्र)", "Teacher Ethics", 1),
Q("Teacher as 'role model' most powerfully teaches:", ["Uniform style", "Values through own conduct (punctuality, honesty, kindness)", "Speech only", "Dress only"], 1, "Children copy what we ARE.", "Pedagogy (शिक्षाशास्त्र)", "Teacher Ethics", 1),

// ── Open Source & Digital Rights ──
Q("'Open source' software means its code is:", ["Hidden forever", "Open to view, use, modify & share under licence", "Only free of cost necessarily no rights", "Owned by one company secret"], 1, "Linux, LibreOffice, VLC examples.", "Computer & ICT", "Open Source", 1),
Q("Copyleft (GPL) licences require modified versions to:", ["Be patented closed", "Remain open under same freedoms", "Be sold only", "Hide code"], 1, "Share-alike spirit.", "Computer & ICT", "Open Source", 2),
Q("Creative Commons (CC) licences apply mainly to:", ["Only software", "Creative works (share with conditions like BY/SA/NC)", "Currency", "Patents"], 1, "Wikipedia & open textbooks use CC.", "Computer & ICT", "Open Source", 2),
Q("'Free software' freedom mainly means:", ["Zero price only", "Freedom to run, study, share & improve", "No updates", "No licence"], 1, "'Free as in freedom' (FSF).", "Computer & ICT", "Open Source", 2),
Q("Using a photo from internet for school poster legally needs:", ["Nothing", "Checking licence/permission or using public domain/CC images", "Only credit line solves all", "Watermark removal"], 1, "Google image filter 'usage rights' helps.", "Computer & ICT", "Open Source", 1),
Q("Digital rights of users include:", ["Only duties", "Privacy, access to own data & grievance against platforms", "Unlimited piracy", "Anonymity for crimes"], 1, "DPDP Act 2023 protects personal data in India.", "Computer & ICT", "Open Source", 3),
Q("India's DPDP Act (2023) is about:", ["Digital Personal Data Protection", "Digital Price Display", "Data Port Duty", "Cinema data"], 0, "Consent & rights over personal data.", "Computer & ICT", "Open Source", 2),
Q("Public domain works are:", ["Illegal to use", "Free for anyone (copyright expired/never applied)", "Only govt usable", "New works locked"], 1, "Old classics enter public domain.", "Computer & ICT", "Open Source", 1),

// ── Bengal Economy Overview ──
Q("West Bengal's economy's largest sector by GVA usually:", ["Agriculture share highest", "Services (trade, transport, IT, finance)", "Mining", "Manufacturing only"], 1, "Services lead; agriculture employs many but lower GVA share.", "Economy (অর্থনীতি)", "Bengal Economy", 2),
Q("WB is among India's top producers of:", ["Coffee", "Rice & vegetables/potato", "Tea only not rice", "Cotton"], 1, "Leading rice+vegetable basket state.", "Economy (অর্থনীতি)", "Bengal Economy", 1),
Q("'Bengal's IT growth centres beyond Salt Lake-New Town include:", ["Only Siliguri no IT", "Rajarhat Eco Park & planned Silicon Valley Hub (New Town)", "Tea gardens", "Ports only"], 1, "Bengal Silicon Valley Hub allotment for IT firms.", "Economy (অর্থনীতি)", "Bengal Economy", 3),
Q("Major challenge historically for WB industry in economy answers:", ["No workers", "Land, power & logistics + perception issues (improving with corridors)", "No ports", "No rivers"], 1, "Industrial parks & expressways (Tajpur port proposed) address it.", "Economy (অর্থনীতি)", "Bengal Economy", 3),
Q("Kolkata Port's new name (2020):", ["Syama Prasad Mookerjee Port", "Netaji Port", "Vidyasagar Port", "Hooghly Port only"], 0, "Renamed on 150th year of Kolkata Port Trust.", "Economy (অর্থনীতি)", "Bengal Economy", 2),
Q("Bengal's famous MSME clusters include:", ["Howrah foundry & engineering", "Only Darjeeling tea is MSME", "No clusters", "IT only"], 0, "Howrah 'Mini Sheffield' foundries & Zari/Fan/light engineering.", "Economy (অর্থনীতি)", "Bengal Economy", 2),
Q("'Duare Sarkar' programme of WB delivers:", ["Only ration", "Government services/benefits at doorstep camps", "Loans abroad", "Election voting home"], 1, "Flagship outreach (Kanyashree, Swasthya Sathi enrollment).", "Economy (অর্থনীতি)", "Bengal Economy", 2),
Q("Swasthya Sathi is WB's:", ["Crop insurance", "Cashless health cover smart card (woman head of family)", "Pension", "Housing"], 1, "Smart health card in mother's name.", "Economy (অর্থনীতি)", "Bengal Economy", 1),

// ── Shankar (Mani Shankar Mukhopadhyay) ──
Q("'চৌরঙ্গী' (1962) উপন্যাসের লেখক শংকরের আসল নাম:", ["মণি শংকর মুখোপাধ্যায়", "শংকর ঘোষ", "সুনীল শংকর", "বিমল শংকর"], 0, "শাহজাহান হোটেলের জগৎ — চলচ্চিত্রায়িত ক্লাসিক।", "Bengali (বাংলা)", "Shankar", 2),
Q("শংকরের 'কত অজানারে' কোন পরিবেশে রচিত স্মৃতিকথা?", ["কোর্ট-কাছারি (ব্যারিস্টার স্যার ...'র বাবু হিসেবে কাজ)", "রেল", "হাসপাতাল", "জাহাজ"], 0, "কলকাতা হাইকোর্টের অভিজ্ঞতা থেকে লেখা।", "Bengali (বাংলা)", "Shankar", 3),
Q("'জনঅরণ্য' উপন্যাসের বিষয়:", ["শহুরে বেকার যুবকের দালাল-জীবন ও নৈতিক পতন", "গ্রাম্য প্রেম", "ঐতিহাসিক যুদ্ধ", "শিশুকাহিনি"], 0, "সত্যজিৎ রায়ের চলচ্চিত্রেও (Jana Aranya) বিখ্যাত।", "Bengali (বাংলা)", "Shankar", 2),
Q("'সীমাবদ্ধ' শংকরের কোন ত্রয়ীর অংশ (কোম্পানি-জীবন)?", ["চৌরঙ্গী একক", "কর্পোরেট জীবন-ত্রয়ী (সীমাবদ্ধ-জনঅরণ্য-...)", "কাকাবাবু", "কোনো সিরিজ নয়"], 1, "শ্যামলেন্দুর উত্থান-পতনে কর্পোরেট নৈতিকতা।", "Bengali (বাংলা)", "Shankar", 3),
Q("শংকরের লেখার প্রধান শক্তি:", ["কবিত্ব", "কলকাতার পেশাজীবন ও প্রতিষ্ঠান-মানুষের অন্তর্জগতের প্রত্যক্ষ জ্ঞান", "অলৌকিক", "শুধু হাস্য"], 1, "হোটেল-কোর্ট-কোম্পানি — তিন জগতের দলিলকার।", "Bengali (বাংলা)", "Shankar", 2),
Q("'ঘরের মধ্যে ঘর' ও 'এবং স্বর্গ' শংকরের কোন ঘরানার?", ["গোয়েন্দা", "পারিবারিক-সামাজিক উপন্যাস", "অভিযান", "শিশু"], 1, "মধ্যবিত্ত পরিবারের বদল তাঁর চির-বিষয়।", "Bengali (বাংলা)", "Shankar", 3),
Q("সত্যজিৎ রায় শংকরের কয়টি রচনা চলচ্চিত্র করেন?", ["একটিও না", "জনঅরণ্য ও সীমাবদ্ধ (কলকাতা ত্রয়ীর দুটি)", "শুধু একটি টেলিফিল্ম", "পাঁচটি"], 1, "প্রতিদ্বন্দ্বী সুনীলের; সীমাবদ্ধ-জনঅরণ্য শংকরের।", "Bengali (বাংলা)", "Shankar", 3),
Q("'স্বর্গ মর্ত্য পাতাল' শংকরের পরিচিত রচনা-সংগ্রহ কোন ধাঁচে?", ["সিরিজ একই চরিত্র হোটেল", "আত্মজৈবনিক অভিজ্ঞতার গদ্য", "কবিতা", "নাটক"], 1, "হোটেল-জীবনের বহু চরিত্রের বাস্তব দলিল।", "Bengali (বাংলা)", "Shankar", 3),

// ── Karak (Hindi Grammar) ──
Q("'राम ने रावण को मारा' — 'ने' किस कारक का चिह्न है?", ["कर्ता कारक", "कर्म", "करण", "संप्रदान"], 0, "ने — कर्ता का परसर्ग (सकर्मक भूतकाल)।", "Hindi / हिन्दी", "कारक", 1),
Q("'पेड़ से पत्ता गिरा' — 'से' यहाँ:", ["अपादान कारक", "करण", "कर्ता", "अधिकरण"], 0, "अलगाव — अपादान (से)।", "Hindi / हिन्दी", "कारक", 1),
Q("'माँ बच्चे के लिए खिलौना लाई' — 'के लिए':", ["संप्रदान कारक", "कर्म", "अपादान", "संबंध"], 0, "के लिए/को — संप्रदान।", "Hindi / हिन्दी", "कारक", 1),
Q("कारक के कुल भेद (हिंदी में):", ["6", "8", "7", "10"], 1, "कर्ता, कर्म, करण, संप्रدان, अपादान, संबंध, अधिकरण, संबोधन।", "Hindi / हिन्दी", "कारक", 2),
Q("'कलम से लिखो' — 'से' कारक:", ["करण कारक", "अपादान", "कर्ता", "कर्म"], 0, "साधन — करण (से/द्वारा)।", "Hindi / हिन्दी", "कारक", 1),
Q("'मेज़ पर किताब है' — 'पर':", ["अधिकरण कारक", "अपादान", "करण", "संबंध"], 0, "आधार — अधिकरण (में/पर)।", "Hindi / हिन्दी", "कारक", 1),
Q("'राम की किताब' — 'की':", ["संबंध कारक", "कर्ता", "कर्म", "अधिकरण"], 0, "का/की/के — संबंध कारक।", "Hindi / हिन्दी", "कारक", 1),
Q("'हे राम! इधर आओ' — 'हे':", ["संबोधन कारक", "कर्ता", "कर्म", "करण"], 0, "संबोधन — पुकारने का भाव।", "Hindi / हिन्दी", "कारक", 1),
];
