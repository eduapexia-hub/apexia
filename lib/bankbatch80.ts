// Apexia Step 107 — Content Batch 81: 3D mensuration / categorical syllogism / vocabulary in context / WB tourism circuits / Quit India all-India / GST Council scenarios / sound & light mixed / UNESCO heritage India / peer tutoring / OMR form skills / MSME Bengal / Upendrakishore / Subhadra Kumari Chauhan. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch80Questions: BankQ[] = [
// ── 3D Mensuration ──
Q("Cube edge 5 cm. Total surface area:", ["125 cm² volume trap", "150 cm²", "100 cm²", "75 cm²"], 1, "6 × 25.", "Maths", "3D Mensuration", 1),
Q("Cuboid 4×3×2 cm volume:", ["24 cm³", "9 cm³ sum", "26 surface pair (2(12+6+8)=52 actually)", "12 cm³"], 0, "l×b×h = 24.", "Maths", "3D Mensuration", 1),
Q("Cylinder radius 7, height 10 (π=22/7). Volume:", ["1540 cm³", "440 CSA trap (2πrh)", "154 cm² base", "700"], 0, "22/7 × 49 × 10.", "Maths", "3D Mensuration", 2),
Q("Sphere radius 7 surface area (π=22/7):", ["616 cm² (4πr²)", "154 quarter", "1437 volume approx pair", "308"], 0, "4 × 22/7 × 49.", "Maths", "3D Mensuration", 2),
Q("Cone radius 3, height 4. Slant height:", ["5 (3-4-5)", "7 sum", "1 diff", "6"], 0, "l = √(r²+h²).", "Maths", "3D Mensuration", 2),
Q("Hemisphere radius 7 total surface (with base):", ["462 cm² (3πr²)", "308 curved only 2πr²", "616 sphere", "154"], 0, "3 × 22/7 × 49 = 462.", "Maths", "3D Mensuration", 3),
Q("Cube melted to cuboid: volume rule:", ["Volume stays same in melting-recasting", "Surface equal always", "Only weight by density diff metals", "Volume conserved"], 0, "Surface area changes.", "Maths", "3D Mensuration", 2),
Q("Tank 2 m × 1.5 m × 1 m holds water litres:", ["3000 L (3 m³)", "300 L decimal slip", "30 L", "4500 perimeter"], 0, "1 m³ = 1000 L.", "Maths", "3D Mensuration", 3),

// ── Categorical Syllogism ──
Q("All A are B. All B are C. Conclusion: All A are C.", ["Valid", "Invalid middle missing", "Only some guarantee", "Reverse C-A"], 0, "Chain (Barbara) syllogism.", "Reasoning (বুদ্ধিমত্তা)", "Categorical Syllogism", 1),
Q("No A is B. Some C are A. Conclusion: Some C are not B.", ["Valid", "Invalid C-B open", "All C not B excess", "Some C are B sure"], 0, "C's A-part excludes B.", "Reasoning (বুদ্ধিমত্তা)", "Categorical Syllogism", 2),
Q("Some A are B. Some B are C. Conclusion: Some A are C.", ["Definitely valid", "Not definite (B groups may differ)", "Definitely invalid false", "All A C"], 1, "Two 'some' chains don't connect.", "Reasoning (বুদ্ধিমত্তা)", "Categorical Syllogism", 2),
Q("All A are B. Conclusion 'Some B are A' by conversion:", ["Valid (conversion per accidens)", "Never any convert", "All B A illicit", "Valid partial"], 0, "All→Some conversion allowed.", "Reasoning (বুদ্ধিমত্তা)", "Categorical Syllogism", 3),
Q("'No A is B' converts to:", ["No B is A (simple conversion)", "Some B not A weaker only exam accepts simple for E", "All B not A excess wording same", "No B is A"], 0, "E & I convert simply.", "Reasoning (বুদ্ধিমত্তা)", "Categorical Syllogism", 3),
Q("Two negative statements (No A B, No B C) give definite A-C:", ["All A C opposite", "No definite conclusion", "Some A C", "All C A"], 1, "Rule: two negatives → no conclusion.", "Reasoning (বুদ্ধিমত্তা)", "Categorical Syllogism", 2),
Q("Particular + universal: Some A are B, All B are C →", ["Some A are C", "All A C excess", "No link", "Some C not A only"], 0, "A∩B inside C.", "Reasoning (বুদ্ধিমত্তা)", "Categorical Syllogism", 2),
Q("Complementary pair for 'either-or' in exams needs:", ["Same subject-predicate with I-E or A-O pair + no definite either alone", "Any two false", "Only both true case", "Rank trick"], 0, "Either-or logic conditions strict.", "Reasoning (বুদ্ধিমত্তা)", "Categorical Syllogism", 3),

// ── Vocabulary in Context ──
Q("'The committee deferred the decision' — deferred means:", ["Rejected forever cancel", "Postponed", "Announced happily", "Divided vote"], 1, "Context: meeting timing.", "English", "Vocabulary in Context", 2),
Q("'His argument was lucid' — lucid:", ["Confusing heavy", "Clear & easy to understand", "Loud voice", "Lucid dream only"], 1, "Lucid = clear.", "English", "Vocabulary in Context", 2),
Q("'A frugal lifestyle helped savings' — frugal:", ["Wasteful show", "Careful with money, not wasteful", "Rich royal", "Borrowing daily"], 1, "Frugal ≠ miser (negative).", "English", "Vocabulary in Context", 3),
Q("'The teacher reprimanded him' — reprimanded:", ["Praised award", "Scolded officially", "Ignored silently", "Promoted"], 1, "Formal rebuke.", "English", "Vocabulary in Context", 2),
Q("'Novel approach' in research notice — novel here:", ["Story book fiction", "New & original", "Old classic", "Long chapters"], 1, "Adjective sense 'new'.", "English", "Vocabulary in Context", 2),
Q("'She felt elated at selection' — elated:", ["Tired sleepy", "Very happy/excited", "Angry", "Confused"], 1, "Elation = joy high.", "English", "Vocabulary in Context", 1),
Q("'Verify your admit card' — verify:", ["Guess date", "Check truth/accuracy", "Sell xerox", "Memorise only"], 1, "Exam-life vocabulary.", "English", "Vocabulary in Context", 1),
Q("'Reluctant to answer' — reluctant:", ["Eager first hand", "Unwilling/hesitant", "Unable deaf sense", "Fastest"], 1, "Reluctance = hesitation.", "English", "Vocabulary in Context", 2),

// ── WB Tourism Circuits ──
Q("WB's 'Tea Tourism' circuit covers:", ["Darjeeling-Dooars tea gardens stays", "Only Digha beach", "Only Sandakphu snow", "Beach circuit (Purba Medinipur coast)"], 0, "Garden bungalow stays policy.", "West Bengal GK", "Tourism Circuits WB", 2),
Q("Heritage circuit Kolkata includes (UNESCO Durga Puja intangible):", ["Only mall shopping brand", " Kumartuli-Dakshineswar-Belur-Jorasanko heritage arc", "Heritage arc", "Only Haldia port cargo"], 1, "Durga Puja UNESCO ICH 2021.", "West Bengal GK", "Tourism Circuits", 2),
Q("Sundarbans eco-tour entry permit mainly from:", ["Godkhali / Sajnekhali & Pakhiralay points with forest dept permits", "Only airport desk", "Darjeeling pagoda", " Kumartuli-Dakshineswar-Belur-Jorasanko heritage arc"], 0, "Boat-only access inner zones.", "West Bengal GK", "Tourism Circuits", 3),
Q("Bishnupur terracotta circuit pairs with:", ["Panchmura horses & Mukutmanipur lake (Bankura)", "Only Sandakphu snow", "Only Bodh Gaya Bihar circuit national", "Jhargram"], 0, "Weekend heritage circuit Kolkata-Bishnupur.", "West Bengal GK", "Tourism Circuits", 2),
Q("Buddhist circuit in WB hills: Ghoom monastery & Peace Pagoda at:", ["Darjeeling (Japanese Peace Pagoda)", "Only Bodh Gaya Bihar circuit national", "Hill circuit north", "Darjeeling pagoda"], 3, "Nipponzan Myohoji (1972).", "West Bengal GK", "Tourism Circuits", 3),
Q("Jangalmahal tourism (Jhargram-Belpahari) rising for:", ["Palaces, forests & tribal culture (Jhargram Rajbari, Kanak Durga)", "Only ski snow west", "Darjeeling pagoda", "Jhargram"], 3, "Red-soil sal forests.", "West Bengal GK", "Tourism Circuits", 3),
Q("River cruise tourism Kolkata–Murshidabad revives:", ["Bhagirathi heritage route (Plassey-Barrackpore-Mayapur-Murshidabad)", "Only Haldia port cargo", "Heritage cruise", "Only Digha beach"], 1, "Antara/Ganga Vilas long cruise Varanasi-Dibrugarh via WB (2023).", "West Bengal GK", "Tourism Circuits", 3),
Q("Digha-Shankarpur-Tajpur-Mandarmani form WB's:", ["Beach circuit (Purba Medinipur coast)", "Hill circuit north", "Only Digha beach", "Beach circuit"], 3, "Marine Aquarium Digha draw.", "West Bengal GK", "Tourism Circuits", 1),

// ── Quit India All-India ──
Q("The 'Prati Sarkar' parallel government (1943-44) in Satara was led by:", ["Nana Patil", "Aruna Asaf Ali", "Jayaprakash Narayan", "Satish Samanta"], 0, "Maharashtra's longest-running parallel government of 1942 movement.", "History (ভারতের ইতিহাস)", "Quit India", 3),
Q("Tamralipta Jatiya Sarkar (Midnapore) leaders:", ["Satish Chandra Samanta (with Sushil Dhara, Ajoy Mukherjee)", "Only Congress Delhi remote", "Only mayor Delhi post", "Samanta"], 3, "Dec 1942–Aug 1944 parallel rule.", "History (ভারতের ইতিহাস)", "Quit India Bengal", 2),
Q("Usha Mehta's Congress Radio symbolised:", ["Underground information war ( Bombay)", "Only entertainment BBC Hindi", "Failed instantly zero effect myth", "Congress Radio"], 3, "Secret transmitter hunts.", "History (ভারতের ইতিহাস)", "Quit India", 2),
Q("Quit India in Ballia (UP): Chittu Pandey's parallel rule & in Bihar:", ["Jaglal/Jayaprakash underground (Azad Dasta Nepal border)", "Only court cases lawyers", "Only entertainment BBC Hindi", "JP underground"], 3, "Socialist underground network.", "History (ভারতের ইতিহাস)", "Quit India", 3),
Q("Aruna Asaf Ali remembered for:", ["Hoisting flag at Gowalia Tank after arrests (underground icon)", "Only mayor Delhi post", "Only home illness memory", "Gowalia flag"], 3, "'Heroine of 1942'.", "History (ভারতের ইতিহাস)", "Quit India", 1),
Q("British suppression scale 1942-43:", ["Only fines meetings", "Mass arrests (60k+), firing & collective fines — yet movement leaderless spread", "Suppression", "Samanta"], 1, "Linlithgow called it most serious since 1857.", "History (ভারতের ইতিহাস)", "Quit India", 3),
Q("Matangini Hazra died holding flag at:", ["Tamluk police station march (29 Sep 1942, age ~73)", "Only home illness memory", "Only fines meetings", "Tamluk"], 3, "'Vande Mataram' on lips lore.", "History (ভারতের ইতিহাস)", "Quit India Bengal", 1),
Q("Quit India immediate outcome debate:", ["Failed instantly zero effect myth", "Crushed by 1944 but proved British rule's consent gone (1945-47 negotiations base)", "Consent gone", "Only Bombay urban underground"], 1, "INA trials & RIN mutiny followed.", "History (ভারতের ইতিহাস)", "Quit India", 3),

// ── GST Council Scenarios ──
Q("GST Council decisions need (Art 279A voting):", ["Centre 1/3, States 2/3 weight; decision 3/4 majority of weighted votes", "Only FM veto daily rules practice consensus so far", "PM ex officio GST law head confusion", "Weighted 3/4"], 3, "All decisions by consensus till now (except lotteries rate vote 2019).", "Polity (সংবিধান)", "GST Council Scenarios", 3),
Q("If a state wants lower GST on a local product:", ["State law alone can cut CGST myth", "Take proposal to GST Council (rates are joint)", "Council route", "Only 28% all items future"], 1, "One nation one rate structure.", "Polity (সংবিধান)", "GST Council Scenarios", 2),
Q("GST Council created by Amendment:", ["101st (2016)", "86th education", "14% yearly over base 2015-16", "101st"], 3, "Art 279A within 60 days setup rule.", "Polity (সংবিধান)", "GST Council Scenarios", 1),
Q("Compensation to states (2017-22) promised growth assumed:", ["14% yearly over base 2015-16", "Only inflation CPI link", "Mechanism pending", "14% growth"], 3, "GST Compensation Act cess.", "Polity (সংবিধান)", "GST Council Scenarios", 3),
Q("GST Council chairperson:", ["Union Finance Minister", "PM ex officio GST law head confusion", "State law alone can cut CGST myth", "FM chairs"], 3, "State FMs members; MoS Finance too.", "Polity (সংবিধান)", "GST Council Scenarios", 1),
Q("Dispute mechanism for Council recommendations (Art 269A/279A debate):", ["SC only first day", "Council to establish dispute mechanism (279A(11), not yet formed)", "Mechanism pending", "Only inflation CPI link"], 1, "Group of Ministers deliberated.", "Polity (সংবিধান)", "GST Council Scenarios", 3),
Q("Items kept OUT of GST so far (state taxes continue):", ["Alcohol for human consumption & petroleum (5 products deferred)", "Only mobiles", "Only 28% all items future", "Alcohol-petroleum"], 3, "Electricity duty also outside.", "Polity (সংবিধান)", "GST Council Scenarios", 2),
Q("Recent rate rationalisation (2025 'GST 2.0' direction in news):", ["Only 28% all items future", "Mainly two-slab (5% & 18%) simplification announced 2025 (de-merit 40%)", "Two slab 2025", "101st (2016)"], 1, "Council's 56th meeting reforms (Sep 2025) — verify current rates officially.", "Polity (সংবিধান)", "GST Council Scenarios", 3),

// ── Sound & Light Mixed ──
Q("Sound cannot travel through:", ["Vacuum", "Water deep", "Steel rail", "Air"], 0, "Needs medium; space silent.", "Science (বিজ্ঞান)", "Sound & Light Mixed", 1),
Q("Lightning seen before thunder because:", ["Light faster than sound", "Only distance sky high", "Plane mirror reflection", "Light speed"], 3, "Count seconds ÷3 ≈ km distance.", "Science (বিজ্ঞান)", "Sound & Light Mixed", 1),
Q("Pitch depends on ___ , loudness on ___:", ["Frequency; amplitude", "Amplitude; frequency reverse", "Only distance sky high", "Frequency-amplitude"], 3, "High pitch = high Hz.", "Science (বিজ্ঞান)", "Sound & Light Mixed", 2),
Q("Ultrasonic sound frequency:", ["Above 20,000 Hz", "Below 20 Hz infra", "Negative f", "Above 20k"], 3, "Bats & SONAR use.", "Science (বিজ্ঞান)", "Sound & Light Mixed", 1),
Q("Mirror formula sign & concave focal length (Cartesian):", ["Negative (f on incident side negative by convention)", "Always positive school mirrors both +", "17 m", "Negative f"], 3, "Magnification sign shows inverted.", "Science (বিজ্ঞান)", "Sound & Light Mixed", 3),
Q("Speed of sound highest in:", ["Steel (solids)", "Air room", "Vacuum zero there option compare", "Steel"], 3, "Solids > liquids > gases.", "Science (বিজ্ঞান)", "Sound & Light Mixed", 2),
Q("Echo clear needs minimum distance (0.1 s persistence):", ["17 m approx (17.2)", "1.7 km scale", "Above 20,000 Hz", "17 m"], 3, "Sound 343 m/s × 0.1 ÷ 2.", "Science (বিজ্ঞান)", "Sound & Light Mixed", 3),
Q("Dispersion splits white light most in:", ["Prism (refraction angle by colour)", "Plane mirror reflection", "Air room", "Prism"], 3, "Violet bends most.", "Science (বিজ্ঞান)", "Sound & Light Mixed", 1),

// ── UNESCO Heritage India ──
Q("First Indian sites on UNESCO list (1983):", ["Agra Fort & Ajanta (with Taj & Ellora same first wave)", "Only Delhi 1990s", "Maru-Gurjara water architecture (Queen's stepwell)", "1983 first four"], 3, "Taj Mahal, Agra Fort, Ajanta, Ellora 1983.", "General Knowledge", "UNESCO India", 3),
Q("Santiniketan inscribed (2023) as:", ["Tagore's Visva-Bharati township heritage", "Only ashram school local list", "Mountain railways", "Santiniketan"], 3, "WB's pride (1921 university).", "General Knowledge", "UNESCO India", 2),
Q("Hoysala temples (2023) in Karnataka & Moidams (2024) in Assam — Moidams are:", ["Ahom royal burial mounds (Charaideo)", "Only tea gardens colonial", "2021 Representative List ICH", "Moidams"], 3, "Sacred Ensembles of Hoysalas.", "General Knowledge", "UNESCO India", 3),
Q("Intangible heritage: Kolkata Durga Puja joined list:", ["2021 Representative List ICH", "Only tentative cultural", "Only Mughal tank Delhi", "2021 ICH"], 3, "Yoga 2016, Kumbh 2017 too.", "General Knowledge", "UNESCO India", 2),
Q("Natural sites: Kaziranga & Sundarbans both inscribed in:", ["1985 & 1987 respectively (WB Sundarbans 1987)", "Only cultural 2010s", "Agra Fort & Ajanta (with Taj & Ellora same first wave)", "Tagore's Visva-Bharati township heritage"], 0, "Western Ghats & Himalaya park too.", "General Knowledge", "UNESCO India", 3),
Q("Rani-ki-Vav (Patan stepwell) inscribed 2014 shows:", ["Maru-Gurjara water architecture (Queen's stepwell)", "Only Mughal tank Delhi", "Only tea gardens colonial", "Rani-ki-Vav"], 3, "Inverted temple underground.", "General Knowledge", "UNESCO India", 3),
Q("Tentative list means:", ["Final inscription sure date", "Nomination pipeline (state submits, evaluation follows)", "Tentative", "80s natural"], 1, "India has 50+ tentative entries.", "General Knowledge", "UNESCO India", 3),
Q("Mountain Railways of India serial site includes:", ["Darjeeling, Nilgiri & Kalka-Shimla lines", "Only Konkan scenic modern", "Only Delhi 1990s", "Mountain railways"], 3, "DHR first 1999.", "General Knowledge", "UNESCO India", 2),

// ── Peer Tutoring ──
Q("Peer tutoring benefits tutor too because:", ["Only tutee gains marks charity model", "Teaching deepens tutor's mastery (protégé effect)", "Tutor exam exempt", "Both gain"], 1, "Explain-to-learn.", "Pedagogy (शिक्षাশাস্ত्र)", "Peer Tutoring", 2),
Q("Pair weak with weak only all term — risk & fix:", ["Both pool misconceptions — mix with trained middle achievers & teacher checks", "Perfect equality always result", "Mix & monitor", "Aloud pair"], 1, "Structured scripts help.", "Pedagogy (शिक्षाशास्त्र)", "Peer Tutoring", 3),
Q("Classwide Peer Tutoring (CWPT) uses:", ["Only free chat period", "Pairs with cue cards, points & timed roles switch", "Public pair marks list", "CWPT structure"], 3, "Greenwood model evidence.", "Pedagogy (शिक्षাশাস্ত्र)", "Peer Tutoring", 3),
Q("Teacher must train peer tutors in:", ["Only chapter answers dictation", "Asking, hinting (not telling), praising & error manners", "Train tutors", "Mix & monitor"], 1, "Hint ladder: clue → step → example.", "Pedagogy (शिक्षाशास्त्र)", "Peer Tutoring", 2),
Q("Peer tutoring NOT a substitute for:", ["Teacher teaching new concepts first", "Revision games later", "Rotate pairs, private progress & empathy norms", "Not first teaching"], 3, "Practice & fluency stage best.", "Pedagogy (शिक्षাশাস্ত्र)", "Peer Tutoring", 2),
Q("Social risk: mocked weak tutee — design:", ["Public pair marks list", "Rotate pairs, private progress & empathy norms", "Rotate & norms", "Tutor exam exempt"], 1, "Buddy dignity rules.", "Pedagogy (शिक्षাশাস্ত्र)", "Peer Tutoring", 3),
Q("Best pair task for maths peer time:", ["Copy homework silently side", "One solves aloud, other questions steps, swap (think-pair)", "Only chapter answers dictation", "Aloud pair"], 3, "Error catching live.", "Pedagogy (शिक्षाशास्त्र)", "Peer Tutoring", 2),
Q("Assessment of peer tutoring time counts:", ["Only tutor service certificate", "Both partners' exit slips (learning check)", "Exit slips", "Both gain"], 1, "Accountability keeps focus.", "Pedagogy (शिक्षাশাস্ত्र)", "Peer Tutoring", 3),

// ── OMR & Form Skills ──
Q("OMR bubble filling rule:", ["Half shade tick inside OK machine may reject", "Fully darken one circle with correct pen (board instruction)", "Full name printed caps joined", "Full dark"], 3, "Read board's pen (black/blue) notice.", "Computer & ICT", "OMR Skills", 1),
Q("OMR sheet spoiled bubble correction:", ["Use whitener freely everywhere boards vary (often not allowed — follow invigilator, use spare/ask)", "Scratch new hole", "Keep receipt", "Ask invigilator rule"], 3, "Never fold/tear barcode area.", "Computer & ICT", "OMR Skills", 3),
Q("Application form name must match:", ["Any nickname home", "Class 10 admit/matric certificate spelling exactly", "Running sign", "Match certificate"], 3, "Mismatch = rejection rounds.", "Computer & ICT", "Form Skills", 1),
Q("Photo upload specs (KB, size, background) failing means:", ["Office will crop free later hope", "Resize to exact spec before submit (preview check)", "Resize spec", "Half shade tick inside OK machine may reject"], 1, "Most rejections are photo/signature specs.", "Computer & ICT", "Form Skills", 2),
Q("Signature upload should be:", ["Full name printed caps joined", "Usual running signature on white paper (not CAPITAL letters)", "Any nickname home", "Running sign"], 3, "Same sign at exam hall.", "Computer & ICT", "Form Skills", 2),
Q("Application final submit safety:", ["Only payment = done guarantee", "Save/print final PDF + application no. screenshot backup", "Save PDF", "Running sign"], 1, "Correction window watch official notice.", "Computer & ICT", "Form Skills", 1),
Q("Category certificate validity (SC/ST/OBC/EWS) at application:", ["Any year old uncle certificate", "Own valid certificate per notice cut-off & format (state/central list for job type)", "Scratch new hole", "Valid own"], 3, "WB SC/ST vs central list trap for central jobs (WB govt needs WB cert).", "Computer & ICT", "Form Skills", 3),
Q("Exam fee payment via friend's account/UPI:", ["Name mismatch auto reject all boards myth", "Allowed generally (keep receipt & application link), but use own for clean trail if possible", "Keep receipt", "Resize spec"], 1, "Don't pay via agents promising quota.", "Computer & ICT", "Form Skills", 3),

// ── MSME Bengal ──
Q("MSME definition (2025 revision raised) investment+turnover composite — Udyam registration is:", ["Free online, PAN/GST linked, lifetime (updates needed)", "Only district office bribe broker", "Only Haldia chemical SEZ", "Udyam"], 3, "Udyam Assist for informal micro too.", "Economy (অর্থনীতি)", "MSME Bengal", 3),
Q("WB MSME clusters famous: brass & bell metal at:", ["Dariyapur (Bardhaman) dokra-bell & Khagra (Murshidabad)", "Only Haldia chemical SEZ", "Only Kanpur UP national", "Clusters"], 3, "ZED & cluster development support.", "Economy (অর্থনীতি)", "MSME Bengal", 3),
Q("Delayed payment to MSMEs: buyers must pay within (MSMED):", ["45 days max (15 if no agreement) & Samadhaan portal complaints", "Only year end goodwill", "Student credit post-school", "45 days"], 3, "TReDS bill discounting too.", "Economy (অর্থনীতি)", "MSME Bengal", 2),
Q("Bengal's leather MSME hub (tanneries):", ["Bantala Kolkata Leather Complex (Tangra shifted)", "Only Kanpur UP national", "Only year end goodwill", "Bantala"], 3, "Kolkata leather goods exports.", "Economy (অর্থনীতি)", "MSME Bengal", 2),
Q("Handloom & hosiery MSME towns WB:", ["Howrah hosiery & foundry (Howrah 'Sheffield of India' old title)", "Only Darjeeling wool small", "Collateral-free bank loans (guarantee cover)", "Howrah"], 3, "Belgachia-Howrah engineering cluster.", "Economy (অর্থনীতি)", "MSME Bengal", 2),
Q("Credit Guarantee (CGTMSE) helps MSME get:", ["Collateral-free bank loans (guarantee cover)", "Only subsidy cash in hand", "Guarantee loans", "Only Haldia chemical SEZ"], 1, "Up to ₹5 cr (enhanced) cover.", "Economy (অর্থনীতি)", "MSME Bengal", 3),
Q("WB 'Bhabisyat Credit Card' scheme targets:", ["Student credit post-school", "Youth entrepreneurs (18-45, up to ₹5 lakh collateral-free, state guarantee/subsidy)", "Bantala Kolkata Leather Complex (Tangra shifted)", "Youth business"], 3, "Distinct from Student Credit Card (education).", "Economy (অর্থনীতি)", "MSME Bengal", 3),
Q("GeM portal for MSMEs:", ["Only big PSU sellers offline", "Government e-marketplace public procurement (MSE purchase preference 25%)", "GeM", "Guarantee loans"], 1, "Seller registration free.", "Economy (অর্থনীতি)", "MSME Bengal", 3),

// ── Upendrakishore Roychowdhury ──
Q("'টুনটুনির বই' কার লেখা শিশু গল্পসংগ্রহ?", ["উপেন্দ্রকিশোর রায়চৌধুরী", "সুকুমার পুত্র প্রাপ্তবই", "বিজ্ঞান শিশু", "উপেন্দ্রকিশোর"], 3, "টুনটুনি পাখির বুদ্ধি লোকগল্প ধাঁচ।", "Bengali (বাংলা)", "Upendrakishore", 1),
Q("উপেন্দ্রকিশোর প্রতিষ্ঠিত পত্রিকা (1913):", ["সন্দেশ (শিশু মাসিক)", "শুধু বড়দের প্রবাসী সম্পাদনা রামানন্দ", "রঙিন ছাপা ও ব্লক মেকিং পথিকৃৎ (U. Ray & Sons)", "সন্দেশ"], 3, "পুত্র সুকুমার, পৌত্র সত্যজিৎ পরে চালান।", "Bengali (বাংলা)", "Upendrakishore", 1),
Q("তাঁর ছাপা-ব্লক উদ্ভাবন (হাফটোন) ভারতে বইছবিতে:", ["রঙিন ছাপা ও ব্লক মেকিং পথিকৃৎ (U. Ray & Sons)", "শুধু লেখক অন্য ছাপা বিদেশ", "শুধু সত্যজিৎ মূল চিত্রনাট্য আবিষ্কার", "ছাপা পথিকৃৎ"], 3, "নিজের প্রেস থেকে সন্দেশ।", "Bengali (বাংলা)", "Upendrakishore", 3),
Q("'ছেলেদের রামায়ণ' ও 'ছেলেদের মহাভারত' — উপেন্দ্রকিশোরের:", ["শিশুদের জন্য পুরাণ পুনর্কথন", "শুধু সংস্কৃত মূল পাঠ", "সুকুমার রায় (পুত্র, আবোল তাবোল পরের দশক)", "শিশু পুরাণ"], 3, "চিত্রসহ মহাকাব্য শিশুমনে।", "Bengali (বাংলা)", "Upendrakishore", 2),
Q("গুপী গাইন বাঘা বাইন গল্পের স্রষ্টা:", ["উপেন্দ্রকিশোর (সত্যজিতের ঠাকুরদা)", "শুধু সত্যজিৎ মূল চিত্রনাট্য আবিষ্কার", "সন্দেশ", "উপেন্দ্রকিশোর"], 3, "নিজের আঁকা ছবিসহ।", "Bengali (বাংলা)", "Upendrakishore", 2),
Q("উপেন্দ্রকিশোর বেহালাবাদক হিসেবেও:", ["পাশ্চাত্য-ভারতীয় সুর গবেষণা ও ব্রাহ্ম সংগীত", "শুধু বাউল দল", "শিশু পুরাণ", "সংগীতজ্ঞ"], 3, "বহুমুখী প্রতিভা (লেখক-চিত্রকর-মুদ্রক)।", "Bengali (বাংলা)", "Upendrakishore", 3),
Q("'সেকালের কথা' ও বিজ্ঞান লেখা শিশুদের জন্য:", ["জ্যোতির্বিজ্ঞান সহজ ভাষায় (আকাশ পরিচিতি ধারাবাহিক)", "শুধু গল্পই লিখতেন বিজ্ঞান নয়", "শুধু বিদেশি অনুবাদ যুগ", "বিজ্ঞান শিশু"], 3, "শিশু-বিজ্ঞান রচনার অগ্রদূত।", "Bengali (বাংলা)", "উপেন্দ্রকিশোর?", 3),
Q("তাঁর মৃত্যু মাত্র 52 বছরে (1915) — বাংলা শিশুসাহিত্যে শূন্যতা ভরেন:", ["সুকুমার রায় (পুত্র, আবোল তাবোল পরের দশক)", "শুধু বিদেশি অনুবাদ যুগ", "সন্দেশ", "সুকুমার"], 3, "রায় পরিবারের তিন প্রজন্ম।", "Bengali (বাংলা)", "Upendrakishore", 3),

// ── Subhadra Kumari Chauhan ──
Q("'खूब लड़ी मर्दानी वह तो झाँसी वाली रानी थी' किसकी पंक्ति?", ["सुभद्रा कुमारी चौहान", "महादेवी गीत वेदना", "केवल घर लेखन", "सुभद्रा"], 3, "झाँसी की रानी कविता (बुंदेलखंड लोकधुन)।", "Hindi / हिन्दी", "सुभद्रा चौहान", 1),
Q("सुभद्रा की 'वीरों का कैसा हो वसंत' किस भाव की कविता?", ["वीर रस देशभक्ति", "केवल शृंगार नायिका", "सरल ओज", "वीर वसंत"], 3, "बाल कविता 'झाँसी' साथ पाठ्यपुस्तक स्थान।", "Hindi / हिन्दी", "सुभद्रा चौहान", 2),
Q("सुभद्रा चौहान की कहानियाँ ('बिखरे मोती') मुख्य विषय:", ["स्त्री जीवन व समाज", "केवल युद्ध मैदान वर्णन", "सुभद्रा", "स्त्री जीवन"], 3, "मध्यवर्गीय नारी मनोविज्ञान।", "Hindi / हिन्दी", "सुभद्रा चौहान", 3),
Q("वे स्वतंत्रता आंदोलन में:", ["केवल घर लेखन", "असहयोग में जेल गईं (नागपुर झंडा सत्याग्रह 1923, प्रथम महिला सत्याग्रही पंक्ति)", "सुभद्रा की बाल-कविता/रेखाचित्र संस्मरण", "झंडा सत्याग्रह"], 3, "मध्य प्रदेश विधान सभा सदस्य भी।", "Hindi / हिन्दी", "सुभद्रा चौहान", 3),
Q("'मेरा नया बचपन' व 'सीधे-सादे चित्र' किसकी विधा?", ["सुभद्रा की बाल-कविता/रेखाचित्र संस्मरण", "केवल महाकाव्य नाटक", "दुर्घटना", "बाल रचना"], 3, "बच्चों की कवयित्री भी।", "Hindi / हिन्दी", "सुभद्रा चौहान", 3),
Q("सुभद्रा की भाषा में बुंदेलखंडी छाप के साथ मुख्य:", ["सरल ओजस्वी खड़ी बोली", "केवल संस्कृत तत्सम भारी", "वीर वसंत", "सरल ओज"], 3, "लोकधुन कविता शक्ति।", "Hindi / हिन्दी", "सुभद्रा चौहान", 2),
Q("उनकी मृत्यु (1948) हुई:", ["कार दुर्घटना (सिवनी, वसंत पंचमी)", "दीर्घ रोग 90 वर्ष", "केवल महाकाव्य नाटक", "दुर्घटना"], 3, "48 वर्ष अल्पायु।", "Hindi / हिन्दी", "सुभद्रा चौहान", 3),
Q("'त्रिधारा' व 'मुकुल' काव्य संग्रह:", ["सुभद्रा कुमारी चौहान", "माखनलाल खंडवा समकाल", "वीर रस देशभक्ति", "सुभद्रा"], 3, "मुकुल पर सेक्सरिया पुरस्कार।", "Hindi / हिन्दी", "चौहान?", 3),
];
