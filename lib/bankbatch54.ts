// Apexia Step 81 — Content Batch 55: triangle theorems / figure counting / sentence improvement / WB folk dances / Chola empire / judicial review / pressure-fluids / world rivers / learning disabilities / app privacy / SHG microfinance / Sunil Gangopadhyay / Hindi boliyan. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch54Questions: BankQ[] = [
// ── Triangle Theorems ──
Q("Angles of a triangle are in ratio 2:3:4. Largest angle?", ["60°", "80°", "90°", "100°"], 1, "9 parts = 180°; largest 4×20 = 80°.", "Maths", "Triangles", 1),
Q("Exterior angle of a triangle equals:", ["The adjacent angle", "Sum of two opposite interior angles", "180°", "Right angle always"], 1, "Exterior angle theorem.", "Maths", "Triangles", 1),
Q("In triangle sides 5, 12, 13 — type?", ["Acute", "Right-angled (5²+12²=13²)", "Obtuse", "Equilateral"], 1, "Pythagoras converse.", "Maths", "Triangles", 2),
Q("Two triangles congruent by RHS need right angle + hypotenuse +:", ["Any angle", "One side", "Two angles", "Perimeter"], 1, "RHS: Right angle-Hypotenuse-Side.", "Maths", "Triangles", 2),
Q("The centroid of a triangle divides each median in ratio:", ["1:1", "2:1 (from vertex)", "3:1", "1:2 from vertex"], 1, "Centroid = meeting of medians.", "Maths", "Triangles", 2),
Q("If base angles of isosceles triangle are 50° each, vertex angle?", ["50°", "80°", "100°", "40°"], 1, "180 − 100 = 80°.", "Maths", "Triangles", 1),
Q("Area of triangle with base 10 cm height 8 cm:", ["80 cm²", "40 cm²", "18 cm²", "90 cm²"], 1, "½×10×8 = 40 cm².", "Maths", "Triangles", 1),
Q("Incentre of triangle is meeting point of:", ["Medians", "Angle bisectors", "Perpendicular bisectors", "Altitudes"], 1, "Circumcentre = perpendicular bisectors; orthocentre = altitudes.", "Maths", "Triangles", 3),

// ── Figure Counting & Series ──
Q("How many squares in a 2×2 board (including the big one)?", ["4", "5", "6", "9"], 1, "4 small + 1 big = 5.", "Reasoning (বুদ্ধিমত্তা)", "Figure Counting", 2),
Q("Triangles in a big triangle divided by one line from vertex to base:", ["1", "3 (2 small + 1 big)", "2", "4"], 1, "Count small + combined.", "Reasoning (বুদ্ধিমত্তা)", "Figure Counting", 1),
Q("Number series: 1, 8, 27, 64, ?", ["100", "125", "81", "144"], 1, "Cubes 1³-5³.", "Reasoning (বুদ্ধিমত্তা)", "Number Series", 1),
Q("Odd one out: 121, 144, 169, 190", ["144", "190 (not a perfect square)", "169", "121"], 1, "121=11², 144=12², 169=13²; 190 isn't.", "Reasoning (বুদ্ধিমত্তা)", "Odd One Out", 1),
Q("A 3×3 grid has how many squares total?", ["9", "14 (9+4+1)", "10", "13"], 1, "1×1:9, 2×2:4, 3×3:1 → 14.", "Reasoning (বুদ্ধিমত্তা)", "Figure Counting", 3),
Q("If ☆ = 3 and △ = 5 diagrams count: ☆☆△ value?", ["8", "11", "15", "6"], 1, "3+3+5 = 11 (visual addition pattern type).", "Reasoning (বুদ্ধিমত্তা)", "Figure Series", 2),
Q("Complete: 7, 14, 28, 56, ?", ["84", "112", "70", "96"], 1, "Doubling series.", "Reasoning (বুদ্ধিমত্তা)", "Number Series", 1),
Q("How many straight lines needed to draw a given figure — best first step in exam:", ["Guess", "Count horizontal, vertical, slanting separately then add", "Only count total edges visually once", "Skip"], 1, "Systematic counting avoids misses.", "Reasoning (বুদ্ধিমত্তা)", "Figure Counting", 2),

// ── Sentence Improvement ──
Q("Improve: 'He is more cleverer than his brother.'", ["He is cleverer than his brother.", "He is most clever than brother.", "He is more clever brother.", "No improvement"], 0, "Double comparative is wrong.", "English", "Sentence Improvement", 1),
Q("Improve: 'I have seen him yesterday.'", ["I saw him yesterday.", "I have see him yesterday.", "I had seen him tomorrow.", "No improvement"], 0, "Yesterday = simple past.", "English", "Sentence Improvement", 1),
Q("Improve: 'She prefers tea than coffee.'", ["She prefers tea to coffee.", "She prefers tea over than coffee.", "She prefer tea than coffee.", "No improvement"], 0, "Prefer X to Y.", "English", "Sentence Improvement", 2),
Q("Improve: 'The committee are divided on this issue (collective action as individuals).'", ["The committee is one.", "Sentence acceptable in British usage for divided members", "Committee were never", "No sentence"], 1, "Plural verb when members act separately is accepted.", "English", "Sentence Improvement", 3),
Q("Improve: 'He returned back to his village.'", ["He returned to his village.", "He returned back again village.", "He backs to village.", "No improvement"], 0, "'Return' already means go back — 'back' is redundant.", "English", "Sentence Improvement", 1),
Q("Improve: 'I am confident to win.'", ["I am confident of winning.", "I am confident to won.", "I confident win.", "No improvement"], 0, "Confident of + verb-ing.", "English", "Sentence Improvement", 2),
Q("Improve: 'The teacher gave us informations.'", ["The teacher gave us information.", "Informations are given.", "Teacher gave informations us.", "No improvement"], 0, "Information is uncountable.", "English", "Sentence Improvement", 1),
Q("Improve: 'He is senior than me.'", ["He is senior to me.", "He is senior from me.", "Senior than me correct", "No improvement"], 0, "Senior/junior/prior take 'to', not 'than'.", "English", "Sentence Improvement", 2),

// ── WB Folk Dances ──
Q("Chhau dance-drama is famous in which WB district belt?", ["Purulia (with Gambhira & Tusu belt)", "Darjeeling", "Cooch Behar plains only", "Kolkata"], 0, "Purulia Chhau — UNESCO-listed (Eastern Chhau).", "West Bengal GK", "Folk Dances", 1),
Q("Gambhira folk theatre (Malda) features dialogue between:", ["King & queen", "Grandfather (Nana) & grandson (Nati) on social issues", "God & demon", "Two farmers only silent"], 1, "Satirical Shiva-linked Gambhira performance.", "West Bengal GK", "Folk Dances", 2),
Q("Baul singing-dance tradition's icon instrument:", ["Ektara & dotara", "Dhol only", "Flute only", "Harmonium only"], 0, "Ektara-gopijantra with khamak in Baul akhras.", "West Bengal GK", "Folk Dances", 1),
Q("'Raibenshe' martial dance of Birbhum-Burdwan performed by:", ["Only women", "Acrobatic male performers (Bauris) with sticks & anklets", "Children only", "Priests"], 1, "UNESCO-recognised Raibenshe acrobatics.", "West Bengal GK", "Folk Dances", 3),
Q("Santhal dance 'Dong/Lagre' performed during festivals around:", ["Full moon harvest & Sohrai celebrations nature", "Only marriages city", "Court courts", "Studios"], 0, "Community circle dances with mandar drums.", "West Bengal GK", "Folk Dances", 2),
Q("'Ranapa' stick dance belongs to which belt?", ["Medinipur-Jhargram (Jangalmahal)", "Sundarbans", "Siliguri", "Digha coast only"], 0, "Ranapa — martial stick-play of western WB.", "West Bengal GK", "Folk Dances", 3),
Q("Kushan & Bhamoriya are folk forms of:", ["North Bengal (Rajbanshi culture)", "South Kolkata", "Hill Darjeeling only", "Murshidabad court"], 0, "Rajbanshi folk theatre of Cooch Behar-North Bengal.", "West Bengal GK", "Folk Dances", 3),
Q("During Manasa worship, 'Behula' pala songs are sung mainly in:", ["East Bardhaman's rural belts (Manasa-mangal tradition)", "Only Kolkata stage", "Darjeeling tea gardens", "Port area"], 0, "Mangal-kavya performances live in village Bengal.", "West Bengal GK", "Folk Dances", 3),

// ── Chola Empire ──
Q("The Chola capital under Rajaraja I was:", ["Madurai", "Thanjavur", "Kanchipuram", "Hampi"], 1, "Brihadeeswara (Rajarajeshwara) temple city.", "History (ভারতের ইতিহাস)", "Chola Empire", 1),
Q("Rajaraja I built the Brihadeeswara Temple (1010 CE) dedicated to:", ["Vishnu", "Shiva", "Buddha", "Surya"], 1, "UNESCO Great Living Chola Temples.", "History (ভারতের ইতিহাস)", "Chola Empire", 1),
Q("Rajendra I's famous northern expedition reached up to:", ["Kashmir", "Ganga valley (title Gangaikondachola)", "Sindh", "Assam only"], 1, "New capital Gangaikondacholapuram with Cholagangam tank.", "History (ভারতের ইতিহাস)", "Chola Empire", 2),
Q("Chola local self-government is famous for village assemblies called:", ["Sabha & Ur (Uttaramerur inscriptions)", "Panchayat raj modern", "Guild offices", "Janapada courts"], 0, "Uttaramerur shows election by kudavolai (lot).", "History (ভারতের ইতিহাস)", "Chola Empire", 2),
Q("Rajendra I's naval expedition struck which empire overseas?", ["China Tang", "Srivijaya (South-East Asia)", "Arab caliphate", "Japan"], 1, "Control of Malacca strait trade (1025 CE).", "History (ভারতের ইতিহাস)", "Chola Empire", 3),
Q("Chola bronze sculpture is world famous for image of:", ["Buddha seated", "Nataraja (Shiva cosmic dance)", "Vishnu sleeping only", "Jain tirthankara"], 1, "Lost-wax Chola bronzes — museum treasures.", "History (ভারতের ইতিহাস)", "Chola Empire", 2),
Q("Land revenue surveys under Cholas earned Rajaraja the title:", ["Shivapada", "'Ulagalanda Perumal' — measurer of the world (land survey)", "Chakravarti only later", "Samrat"], 1, "Detailed land measurement for taxation.", "History (ভারতের ইতিহাস)", "Chola Empire", 3),
Q("Chola empire's decline began after weakening under:", ["Rajendra III (13th c., Pandya rise)", "Rajaraja I", "Parantaka I", "Vijayalaya"], 0, "Pandyas & Hoysalas eroded Chola power by 1279.", "History (ভারতের ইতিহাস)", "Chola Empire", 3),

// ── Judicial Review & Activism ──
Q("Judicial review power in India flows mainly from Articles:", ["13, 32, 226 (+136/142 pattern)", "356", "368 only", "370"], 0, "Laws violating FRs void under Art 13.", "Polity (সংবিধান)", "Judicial Review", 2),
Q("'Judicial activism' is best shown by:", ["Strict silence", "PILs & expansive rights reading (Vishaka guidelines)", "Refusing cases", "Election work"], 1, "Courts fill legislative vacuum for rights.", "Polity (সংবিধান)", "Judicial Review", 2),
Q("The doctrine 'procedure established by law' (Art 21) was expanded in Maneka Gandhi to require procedure be:", ["Any procedure", "Just, fair & reasonable", "British only", "Written by police"], 1, "Due-process-like fairness entered Indian law.", "Polity (সংবিধান)", "Judicial Review", 2),
Q("Vishaka v. State of Rajasthan (1997) laid guidelines against:", ["Corruption", "Sexual harassment at workplace", "Pollution only", "Defamation"], 1, "Later POSH Act 2013 codified them.", "Polity (সংবিধান)", "Judicial Review", 2),
Q("Court striking down a law is called declaring it:", ["Reserved", "Ultra vires / unconstitutional", "Adjourned", "Commuted"], 1, "Beyond power = ultra vires.", "Polity (সংবিধান)", "Judicial Review", 1),
Q("'Basic structure' limits Parliament mainly in:", ["Ordinary laws", "Constitutional amendments", "Budgets", "State laws only"], 1, "Kesavananda doctrine.", "Polity (সংবিধান)", "Judicial Review", 1),
Q("Judicial overreach concern arises when courts:", ["Hear PILs", "Start making policy/budget decisions beyond adjudication", "Give bail", "Interpret laws"], 1, "Separation of powers balance debate.", "Polity (সংবিধান)", "Judicial Review", 3),
Q("Article 137 gives Supreme Court power to:", ["Review its own judgments", "Amend laws", "Tax citizens", "Try elections only"], 0, "Review jurisdiction (narrow grounds).", "Polity (সংবিধান)", "Judicial Review", 2),

// ── Pressure & Fluids ──
Q("Pressure is defined as:", ["Force × area", "Force per unit area", "Area/force", "Mass × speed"], 1, "P = F/A; unit Pascal (N/m²).", "Science (বিজ্ঞান)", "Pressure & Fluids", 1),
Q("Why do school bags have wide straps?", ["Fashion", "Larger area → less pressure on shoulders", "More weight", "Colour"], 1, "Same force spread over width.", "Science (বিজ্ঞান)", "Pressure & Fluids", 1),
Q("Hydraulic lift works on:", ["Archimedes only", "Pascal's law (pressure transmitted equally in liquid)", "Bernoulli only", "Ohm law"], 1, "Small force on small piston → big force on large piston.", "Science (বিজ্ঞান)", "Pressure & Fluids", 2),
Q("A ship floats because buoyant force equals:", ["Its speed", "Weight of water displaced = ship's weight (Archimedes)", "Air pressure", "Engine force"], 1, "Floatation condition.", "Science (বিজ্ঞান)", "Pressure & Fluids", 2),
Q("Atmospheric pressure at sea level (approx):", ["10⁵ Pa (76 cm Hg)", "10 Pa", "10¹⁰ Pa", "Zero"], 0, "Torricelli barometer — 760 mm Hg.", "Science (বিজ্ঞান)", "Pressure & Fluids", 2),
Q("Deep-sea divers feel more pressure because pressure in liquid increases with:", ["Colour", "Depth (hρg)", "Speed", "Temperature only not depth"], 1, "Every 10 m water ≈ +1 atmosphere.", "Science (বিজ্ঞান)", "Pressure & Fluids", 2),
Q("'Lactometer' measures:", ["Speed of milk", "Purity/density of milk", "Fat by heating", "Temperature"], 1, "Hydrometer family based on floatation.", "Science (বিজ্ঞান)", "Pressure & Fluids", 3),
Q("Bernoulli's principle explains aeroplane lift via:", ["Heavier air below slow", "Faster air above wing → lower pressure above", "Engine smoke", "Wing colour"], 1, "Pressure difference lifts the wing.", "Science (বিজ্ঞান)", "Pressure & Fluids", 3),

// ── World Rivers & Geography ──
Q("Longest river in the world (generally cited):", ["Amazon length debate", "Nile (6,650 km)", "Yangtze", "Mississippi"], 1, "Nile longest; Amazon largest by discharge.", "General Knowledge", "World Geography", 2),
Q("River Danube passes through capital:", ["Paris", "Vienna (also Bratislava, Budapest, Belgrade)", "Berlin", "Warsaw"], 1, "King of capital-crossing rivers.", "General Knowledge", "World Geography", 3),
Q("The equator passes through which South American river mouth region?", ["Amazon (Brazil)", "Parana only", "Orinoco only", "Sao Francisco"], 0, "Amazon delta straddles equator.", "General Knowledge", "World Geography", 2),
Q("Suez Canal connects:", ["Atlantic-Pacific", "Mediterranean Sea & Red Sea", "Black-Caspian", "Baltic-North Sea"], 1, "Opened 1869, Egypt.", "General Knowledge", "World Geography", 1),
Q("Largest desert in the world (hot):", ["Gobi", "Sahara", "Arabian", "Kalahari"], 1, "Antarctica is largest cold desert overall — exam nuance.", "General Knowledge", "World Geography", 2),
Q("Mount Kilimanjaro is in:", ["Kenya border area Tanzania", "Ethiopia", "Uganda", "Sudan"], 0, "Africa's highest peak, Tanzania.", "General Knowledge", "World Geography", 2),
Q("'Land of the Midnight Sun' refers to:", ["Norway (Arctic summer daylight)", "Australia", "Brazil", "India"], 0, "Polar day phenomenon.", "General Knowledge", "World Geography", 1),
Q("Strait separating India & Sri Lanka:", ["Hormuz", "Palk Strait", "Malacca", "Bering"], 1, "Adam's Bridge/Ram Setu shoal chain nearby.", "General Knowledge", "World Geography", 1),

// ── Learning Disabilities Awareness ──
Q("'Dyslexia' primarily affects:", ["Hearing", "Reading & language processing", "Walking", "Vision sharpness"], 1, "Letter reversals, slow reading — intelligence may be normal.", "Pedagogy (शिक्षाशास्त्र)", "Learning Disabilities", 1),
Q("'Dyscalculia' relates to difficulty with:", ["Drawing", "Numbers & maths concepts", "Singing", "Spelling only"], 1, "Needs concrete manipulatives & extra time.", "Pedagogy (शिक्षाशास्त्र)", "Learning Disabilities", 1),
Q("ADHD in children shows mainly:", ["Only laziness", "Inattention, hyperactivity & impulsivity", "Low IQ always", "Blindness"], 1, "Needs structure, short tasks, movement breaks.", "Pedagogy (शिक्षाशास्त्र)", "Learning Disabilities", 2),
Q("Best exam support for a dyslexic learner (as per norms):", ["Less marks", "Extra time, reader/scribe & spelling leniency as approved", "No help", "Copy allowed"], 1, "Accommodations level the field, not lower standards.", "Pedagogy (शिक्षाशास्त्र)", "Learning Disabilities", 2),
Q("'Dysgraphia' affects:", ["Handwriting & written expression", "Speech hearing", "Memory fully", "Height"], 0, "Allow oral answers/typing options.", "Pedagogy (शिक्षाशास्त्र)", "Learning Disabilities", 2),
Q("A teacher should refer suspected learning disability to:", ["Punishment", "Proper assessment (special educator/psychologist) with parent discussion", "Ignore till failure", "Class mockery"], 1, "Early identification = early support.", "Pedagogy (शिक्षाशास्त्र)", "Learning Disabilities", 1),
Q("Multisensory teaching (see-hear-touch) specially helps children with:", ["Perfect memory", "Dyslexia (VAKT methods)", "No children", "Only gifted"], 1, "Orton-Gillingham style structured literacy.", "Pedagogy (शिक्षाशास्त्र)", "Learning Disabilities", 3),
Q("Inclusive label caution: a child with disability should be described as:", ["'Disabled child' only identity", "'Child with disability' (person-first, dignity)", "Burden", "Special case file"], 1, "Language of respect in RPwD era.", "Pedagogy (शिक्षाशास्त्र)", "Learning Disabilities", 1),

// ── App Privacy & Permissions ──
Q("A torch app asking for contacts & microphone permission is:", ["Normal", "Suspicious — deny extra permissions", "Mandatory", "A prize app"], 1, "Permissions must match purpose (least privilege).", "Computer & ICT", "App Privacy", 1),
Q("Checking app permissions on Android: Settings →", ["Wallpaper", "Apps → Permissions", "Battery only", "Sounds"], 1, "Review camera/location/contacts access regularly.", "Computer & ICT", "App Privacy", 1),
Q("Free VPN apps risk:", ["Nothing ever", "Logging/selling your traffic data", "Faster always", "Legal duty"], 1, "If product is free, data may be the price.", "Computer & ICT", "App Privacy", 2),
Q("Installing apps only from official Play Store/App Store reduces:", ["Battery", "Malware risk (though not zero)", "Storage", "Network cost"], 1, "Avoid unknown APK links from messages.", "Computer & ICT", "App Privacy", 1),
Q("'Location always on' for every app:", ["Saves battery", "Drains battery & tracks movements — choose 'while using app'", "Improves photos only", "Required by law"], 1, "Granular location control = privacy.", "Computer & ICT", "App Privacy", 2),
Q("Reading privacy policy fully is tough; quick check must include:", ["Only logo", "What data is collected, shared & how to delete account", "Font size", "App colour"], 1, "Data collection/sharing/deletion rights matter most.", "Computer & ICT", "App Privacy", 2),
Q("Old unused apps should be:", ["Kept forever", "Uninstalled (reduce attack surface & clutter)", "Shared", "Updated never"], 1, "Each app is a data doorway.", "Computer & ICT", "App Privacy", 1),
Q("Screen lock + app lock for banking apps adds:", ["Decoration", "Layered security if phone is snatched", "Speed", "Data loss"], 1, "Biometric/PIN locks protect money apps.", "Computer & ICT", "App Privacy", 1),

// ── SHG & Microfinance ──
Q("A typical SHG has how many members (usually)?", ["2-3", "10-20 (mostly women)", "100+", "Only 50"], 1, "Small homogeneous savings groups.", "Economy (অর্থনীতি)", "Microfinance", 1),
Q("SHG's first financial habit:", ["Big loans", "Regular small savings & internal lending", "Shares", "Gold purchase"], 1, "Savings first builds group corpus & trust.", "Economy (অর্থনীতি)", "Microfinance", 1),
Q("NRLM (DAY-NRLM) promotes rural livelihoods mainly through:", ["Only subsidies", "Women's SHGs & federations", "Urban malls", "Imports"], 1, "Aajeevika mission since 2011.", "Economy (অর্থনীতি)", "Microfinance", 2),
Q("West Bengal's 'Anandadhara' is the state mission of:", ["Tourism", "NRLM SHG movement in WB", "Fisheries only", "Handloom only single"], 1, "Anandadhara = WB State Rural Livelihoods Mission.", "Economy (অর্থনীতি)", "Microfinance", 2),
Q("Microfinance interest controversy teaches borrowers to check:", ["Only EMI date", "Total cost, APR & hidden charges before signing", "Loan officer's promises verbal", "Group pressure only"], 1, "Compare effective interest, avoid over-borrowing.", "Economy (অর্থনীতি)", "Microfinance", 3),
Q("'Joint Liability Group' (JLG) differs from SHG as it is formed mainly for:", ["Savings club", "Group-guaranteed loans (esp. tenant farmers)", "Marriage fund", "School fees only"], 1, "4-10 members mutually guarantee credit.", "Economy (অর্থনীতি)", "Microfinance", 3),
Q("Grameen model of microcredit was pioneered by:", ["Muhammad Yunus (Bangladesh)", "Amartya Sen", "Yunus was banker only in USA", "World Bank founder"], 0, "Nobel Peace 2006 with Grameen Bank.", "Economy (অর্থনীতি)", "Microfinance", 2),
Q("SHG-Bank linkage's biggest empowerment outcome documented:", ["Only loans", "Women's income, confidence & village decision-role growth", "Migration", "Import rise"], 1, "Economic + social empowerment combined.", "Economy (অর্থনীতি)", "Microfinance", 2),

// ── Sunil Gangopadhyay ──
Q("'প্রথম আলো' উপন্যাসের লেখক:", ["সুনীল গঙ্গোপাধ্যায়", "অতীন বন্দ্যোপাধ্যায়", "শীর্ষেন্দু", "দিব্যেন্দু পালিত"], 0, "রবীন্দ্র-যুগের পটভূমিতে ঐতিহাসিক উপন্যাস।", "Bengali (বাংলা)", "Sunil Gangopadhyay", 1),
Q("সুনীলের আত্মজৈবনিক ধাঁচের উপন্যাস:", ["অর্ধেক জীবন", "সেই সময়", "পূর্ব-পশ্চিম", "কাকাবাবু সিরিজ"], 0, "'অর্ধেক জীবন' তাঁর স্মৃতিকথা-উপন্যাস; 'সেই সময়' ঊনবিংশ শতকের।", "Bengali (বাংলা)", "Sunil Gangopadhyay", 2),
Q("কাকাবাবু (রাজা রায়চৌধুরী) ও সন্তুর স্রষ্টা:", ["সুনীল গঙ্গোপাধ্যায়", "শীর্ষেন্দু মুখোপাধ্যায়", "সমরেশ বসু", "নারায়ণ সান্যাল"], 0, "কিশোর অভিযান-সাহিত্যের প্রিয় জুটি।", "Bengali (বাংলা)", "Sunil Gangopadhyay", 1),
Q("কবি হিসেবে সুনীলের প্রিয় ছদ্মনাম (কবিতা):", ["নীল লোহিত", "সুনীল নামেই সব", "বনফুল", "টেনিদা"], 0, "'নীল উপাধ্যায়/নীল লোহিত' ছদ্মনামে কবিতা গদ্য লিখতেন।", "Bengali (বাংলা)", "Sunil Gangopadhyay", 3),
Q("'পূর্ব-পশ্চিম' উপন্যাসের পটভূমি:", ["দেশভাগ ও দুই বাংলা (প্রতাপ-অলকার প্রজন্ম)", "মুঘল যুগ", "আফ্রিকা", "শুধু কলকাতা 1990"], 0, "দেশভাগ-পরবর্তী বাঙালি জীবনের মহাকাব্যিক চিত্র।", "Bengali (বাংলা)", "Sunil Gangopadhyay", 2),
Q("সুনীলের 'সেই সময়' কোন যুগের পুনর্নির্মাণ?", ["ঊনবিংশ শতকের নবজাগরণ (বিদ্যাসাগর-মাইকেল যুগ)", "সুলতানি যুগ", "ব্রিটিশ-পরবর্তী", "মৌর্য"], 0, "কালকূট-সেই সময় ধাঁচের ঐতিহাসিক পুনর্গঠন।", "Bengali (বাংলা)", "Sunil Gangopadhyay", 3),
Q("সত্যজিৎ রায় সুনীলের কোন রচনা চলচ্চিত্রায়িত করেন?", ["'প্রতিদ্বন্দ্বী' ও 'অরণ্যের দিনরাত্রি'", "'কাকাবাবু' সব", "'প্রথম আলো'", "'পূর্ব-পশ্চিম'"], 0, "দুটি কালজয়ী সত্যজিৎ চলচ্চিত্র সুনীলের গল্প-উপন্যাস থেকে।", "Bengali (বাংলা)", "Sunil Gangopadhyay", 2),
Q("সুনীল কোন পত্রিকার সঙ্গে দীর্ঘদিন (আনন্দবাজার গোষ্ঠী) যুক্ত?", ["দেশ পত্রিকা (সম্পাদকীয়)", "কৃত্তিবাস তিনি প্রতিষ্ঠা-সম্পাদকদের একজন কবিতা পত্রিকা", "শুধু সানন্দা", "প্রবাসী শুধু"], 1, "কৃত্তিবাস (1953) — আধুনিক বাংলা কবিতার মঞ্চ; দেশ পত্রিকাতেও লিখতেন।", "Bengali (বাংলা)", "Sunil Gangopadhyay", 3),

// ── Hindi Boliyan ──
Q("ब्रज, अवधी, भोजपुरी, मैथिली को वर्गीकृत किया जाता है:", ["द्रविड़ भाषाएँ", "हिंदी की बोलियाँ/पूर्वी-पश्चिमी हिंदी समूह", "विदेशी भाषाएँ", "केवल जनजातीय"], 1, "पश्चिमी हिंदी (ब्रज, कनौजी...) व पूर्वी हिंदी (अवधी, बघेली, छत्तीसगढ़ी)।", "Hindi / हिन्दी", "बोलियाँ", 2),
Q("भोजपुरी मुख्यतः बोली जाती है:", ["पूर्वी UP व पश्चिमी बिहार", "राजस्थान", "मिथिला केवल", "छत्तीसगढ़"], 0, "भोजपुरी — सिनेमा व लोकगीतों (बिदेसिया) से प्रसिद्ध।", "Hindi / हिन्दी", "बोलियाँ", 1),
Q("मैथिली को संविधान की आठवीं अनुसूची में स्थान मिला:", ["मूल 1950 से ही", "2003 (92वाँ संशोधन, बोडो-डोगरी-संथाली सहित)", "1992 में नेपाली के साथ", "अभी नहीं मिला"], 1, "2003 में चार भाषाएँ जुड़ीं — कुल 22।", "Hindi / हिन्दी", "बोलियाँ", 2),
Q("राजस्थानी की प्रसिद्ध बोली:", ["मारवाड़ी", "बघेली", "कनौजी", "छत्तीसगढ़ी"], 0, "मारवाड़ी, मेवाड़ी, ढूंढाड़ी आदि राजस्थानी समूह।", "Hindi / हिन्दी", "बोलियाँ", 1),
Q("'मगही' किस क्षेत्र की बोली है?", ["गया-पटना (मगध)", "मथुरा", "गोरखपुर केवल भोजपुरी क्षेत्र", "मिथिला"], 0, "मगही — दक्षिण बिहार की प्राचीन भाषा-परंपरा।", "Hindi / हिन्दी", "बोलियाँ", 2),
Q("छत्तीसगढ़ी किस समूह की?", ["पूर्वी हिंदी", "पश्चिमी हिंदी", "पहाड़ी", "राजस्थानी"], 0, "अवधी-बघेली-छत्तीसगढ़ी पूर्वी हिंदी त्रयी।", "Hindi / हिन्दी", "बोलियाँ", 3),
Q("हरियाणवी को किस वर्ग में रखा गया?", ["पश्चिमी हिंदी (खड़ी बोली निकट)", "पूर्वी हिंदी", "द्रविड़", "पहाड़ी केवल"], 0, "बांगरू/हरियाणवी — खड़ी बोली परिवार।", "Hindi / हिन्दी", "बोलियाँ", 3),
Q("बुंदेली क्षेत्र:", ["झाँसी-छतरपुर (बुंदेलखंड)", "मिथिला", "अवध", "कुरुक्षेत्र"], 0, "आल्हा-ऊदल की वीर-कथा बुंदेली लोकगाथा।", "Hindi / हिन्दी", "बोलियाँ", 2),
];
