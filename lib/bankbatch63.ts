// Apexia Step 90 — Content Batch 64: quadrilaterals / set word problems / homophones / WB tourism circuits / Quit India Bengal / parliamentary privileges / household salts / inventors / Kolb experiential / multimedia design / RRB-cooperative banks / Atul-Dwijendra / Bhishm Sahni partition. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch63Questions: BankQ[] = [
// ── Quadrilaterals & Polygons ──
Q("Sum of interior angles of a hexagon:", ["540°", "720°", "900°", "360°"], 1, "(n−2)×180 = 720°.", "Maths", "Polygons", 1),
Q("Each exterior angle of regular pentagon:", ["60°", "72°", "90°", "108° interior"], 1, "360/5 = 72°.", "Maths", "Polygons", 1),
Q("A parallelogram with equal diagonals must be:", ["Rhombus always", "Rectangle", "Kite", "Trapezium"], 1, "Equal diagonals → rectangle property.", "Maths", "Quadrilaterals", 2),
Q("Diagonals bisect each other at right angles in:", ["Rectangle only", "Rhombus (and square)", "Parallelogram generic", "Trapezium"], 1, "Rhombus diagonals perpendicular bisectors.", "Maths", "Quadrilaterals", 2),
Q("One pair of opposite sides parallel defines:", ["Kite", "Trapezium", "Rhombus", "Square only"], 1, "Trapezium (Indian convention).", "Maths", "Quadrilaterals", 1),
Q("Area of trapezium = ½ × (sum of parallel sides) ×:", ["Diagonal", "Distance between parallels (height)", "Perimeter", "Side"], 1, "Formula staple.", "Maths", "Quadrilaterals", 2),
Q("Number of diagonals in a hexagon:", ["6", "9 (n(n−3)/2)", "12", "15"], 1, "6×3/2 = 9.", "Maths", "Polygons", 2),
Q("A square is always a:", ["Rhombus & rectangle both", "Only rhombus not rectangle conflict", "Kite never", "Trapezium exclusive"], 0, "Square combines both families.", "Maths", "Quadrilaterals", 2),

// ── Set Word Problems (Venn) ──
Q("In class of 50, 30 like cricket, 25 football, 10 both. Like neither?", ["5", "10 (30+25−10=45; 50−45=5)", "15", "0"], 0, "Union 45, neither 5.", "Maths", "Sets Word Problems", 2),
Q("Survey: 60% read paper A, 40% B, 20% both. % reading at least one:", ["100%", "80%", "60%", "20%"], 1, "60+40−20 = 80%.", "Maths", "Sets Word Problems", 2),
Q("Out of 100, 70 pass English, 60 Maths, 50 both. Fail both?", ["10", "20 (union 80)", "30", "50"], 1, "100−80 = 20.", "Maths", "Sets Word Problems", 2),
Q("n(A)=17, n(B)=23, n(A∪B)=38 → n(A∩B):", ["4", "2 (17+23−38)", "6", "0"], 1, "Inclusion-exclusion.", "Maths", "Sets Word Problems", 3),
Q("Everyone in group speaks Hindi or Bengali or both. 40 Hindi, 30 Bengali, 15 both. Group size:", ["85", "55", "70", "45"], 1, "40+30−15 = 55.", "Maths", "Sets Word Problems", 2),
Q("Tea & coffee: 25 tea only, 15 coffee only pattern incomplete without both count — key principle: 'only' regions exclude:", ["Total", "Intersection (both)", "Union", "Neither"], 1, "Venn region reading skill.", "Maths", "Sets Word Problems", 2),
Q("If A⊂B (all A inside B), then A∩B equals:", ["B", "A", "Empty", "Union"], 1, "Smaller set is intersection.", "Maths", "Sets Word Problems", 3),
Q("In Venn, universal set U is drawn as:", ["Circle", "Rectangle enclosing circles", "Triangle", "Line"], 1, "Standard representation.", "Maths", "Sets Word Problems", 1),

// ── Homophones & Confused Pairs ──
Q("Choose: 'The ___ of Bengal is famous for muslin history.' (capital/capitol)", ["capitol building sense", "capital (city/wealth sense needed)", "Both same India spelling rule", "capitle"], 1, "Capital = city/assets; Capitol = legislature building (US).", "English", "Homophones", 2),
Q("Fill with principal/principle: 'The school ___ is strict about ___ in studies (discipline).'", ["principal; principle", "principle; principal", "principal; principal", "principle; principle"], 0, "Principal = head of school; principle = rule. Easiest memory: the principal is your 'pal'.", "English", "Homophones", 2),
Q("'She gave me a good ___ of advice.'", ["piece (a piece of advice)", "peace mind state", "peas", "pies"], 0, "Advice uncountable — a piece of advice.", "English", "Homophones", 1),
Q("'Wait here ___ I return.' (till/until same, choose 'by' pairs) — 'The letter was written ___ a pen.'", ["with (instrument with, agent by)", "by pen instrument phrase common 'with a pen'", "from pen", "of pen"], 0, "Exam style accepts 'with a pen' for instrument.", "English", "Homophones", 3),
Q("'Their house is near; we went ___ yesterday.' words:", ["there (place)", "their (possession first blank reversed) — sentence needs: Their(possessive) ... there(place) → pair 'their; there'", "they're only both", "there; their swap"], 1, "Their = belonging; there = place; they're = they are.", "English", "Homophones", 2),
Q("'The effect/affect rule simplest: Affect is mostly ___ & Effect mostly ___.'", ["noun; verb reverse trap", "verb (action); noun (result)", "both nouns", "both verbs"], 1, "RAVEN: Remember Affect Verb Effect Noun.", "English", "Homophones", 2),
Q("'Stationary/Stationery': Office ___ includes pens & files.", ["stationary fixed", "stationery", "stationarry", "stationed"], 1, "E for envelope/paper — stationery.", "English", "Homophones", 2),
Q("'Loose/Lose': Don't ___ your admit card.", ["loose (not tight adjective)", "lose", "loss noun form directly verb slot loss wrong", "loosely"], 1, "Lose (verb) vs loose (adjective).", "English", "Homophones", 1),

// ── WB Tourism Circuits ──
Q("Bishnupur (Bankura) tourism crown jewel:", ["Terracotta temples (Rasmancha, Jor Bangla)", "Ski slopes", "Port", "Tea museum only"], 0, "Malla dynasty temple town.", "West Bengal GK", "WB Tourism", 1),
Q("'Ajodhya Hills' & Chau mask village Charida are in:", ["Purulia", "Bankura town", "Malda", "Hooghly"], 0, "Baghmundi-Charida mask makers.", "West Bengal GK", "WB Tourism", 2),
Q("Murshidabad's Hazarduari Palace has:", ["100 rooms exact", "1,000 doors (real & false — hence name)", "500 windows", "No museum"], 1, "Nawab Nazim Humayun Jah palace 1837.", "West Bengal GK", "WB Tourism", 1),
Q("Cooch Behar Palace modelled after:", ["Taj Mahal", "Buckingham Palace (London)", "Red Fort", "Victoria plain only no model"], 1, "Maharaja Nripendra Narayan's Italianate palace.", "West Bengal GK", "WB Tourism", 3),
Q("'Dooars' tourism gateway town with Jaldapara access:", ["Madarihat (Alipurduar)", "Digha", "Tarapith", "Bishnupur"], 0, "Elephant safari belt.", "West Bengal GK", "WB Tourism", 2),
Q("Bakkhali, Henry Island & Frasergunj beach circuit is in:", ["South 24 Parganas", "Purba Medinipur Digha belt separate", "Darjeeling", "Murshidabad"], 0, "Namkhana side sea circuit.", "West Bengal GK", "WB Tourism", 2),
Q("Tarapith & Bakreshwar (hot springs) are in district:", ["Birbhum", "Bankura", "Purulia", "Bardhaman"], 0, "Shaktipeeth pilgrimage circuit.", "West Bengal GK", "WB Tourism", 1),
Q("Mayapur (ISKCON) & Nabadwip across river Bhagirathi in:", ["Nadia", "Hooghly", "Murshidabad", "Howrah"], 0, "Chaitanya birthplace pilgrimage pair.", "West Bengal GK", "WB Tourism", 1),

// ── Quit India & Bengal 1942 ──
Q("Quit India Resolution was passed (8 Aug 1942) at:", ["Bombay (Gowalia Tank, Congress AICC)", "Delhi", "Kolkata", "Karachi"], 0, "'Do or Die' call next day pre-dawn arrests.", "History (ভারতের ইতিহাস)", "Quit India Movement", 1),
Q("Parallel government 'Jatiya Sarkar' (1942-44) formed in Bengal at:", ["Tamluk, Midnapore (Sarat Chandra? leadership Satish Chandra Samanta)", "Kolkata", "Darjeeling", "Siliguri"], 0, "Tamluk Tamralipta Jatiya Sarkar — Bengal's pride chapter.", "History (ভারতের ইতিহাস)", "Quit India Movement", 2),
Q("Matangini Hazra, 73-year-old martyr, was shot leading procession (29 Sep 1942) at:", ["Tamluk police station march", "Kolkata Maidan", "Midnapore town collectorate only", "Contai"], 0, "'Gandhi Buri' holding flag till death.", "History (ভারতের ইতিহাস)", "Quit India Movement", 2),
Q("Underground Congress Radio in Bombay was run by:", ["Usha Mehta", "Aruna Asaf Ali flag hoisting fame pair", "Sucheta", "Kasturba"], 0, "Secret broadcasts evading police.", "History (ভারতের ইতিহাস)", "Quit India Movement", 2),
Q("Ballia's first parallel government in UP was led by:", ["Chittu Pandey", "Nana Patil Satara later", "Jayaprakash escape Hazaribagh", "Lohia"], 0, "Week-long Ballia 'independence' Aug 1942.", "History (ভারতের ইতিহাস)", "Quit India Movement", 3),
Q("Jayaprakash Narayan escaped from which jail (1942) to lead underground?", ["Hazaribagh Central Jail", "Alipore", "Midnapore", "Vellore"], 0, "Scaled wall on Diwali night.", "History (ভারতের ইতিহাস)", "Quit India Movement", 3),
Q("Quit India coincided with which global context:", ["WWI", "WWII & Cripps failure; Japanese near India's east border", "Cold war peak", "Korean war"], 1, "Fear & opportunity both shaped 1942.", "History (ভারতের ইতিহাস)", "Quit India Movement", 2),
Q("Aruna Asaf Ali is immortal for:", ["Hoisting Congress flag at Gowalia Tank (9 Aug 1942)", "INA command", "Salt march lead", "Noakhali peace"], 0, "After top leaders arrested, she unfurled the flag.", "History (ভারতের ইতিহাস)", "Quit India Movement", 1),

// ── Parliamentary Privileges ──
Q("Parliamentary privilege of freedom of speech in House is under Article:", ["105", "19 absolute same", "32", "226"], 0, "MPs cannot be sued for speech/vote in House.", "Polity (সংবিধান)", "Parliamentary Privileges", 2),
Q("Breach of privilege example:", ["Criticising MP in debate news fair report protected press largely", "Obstructing/intimidating member or publishing secret sitting proceedings", "Losing election", "Asking question hard"], 1, "House guards its functioning dignity.", "Polity (সংবিধান)", "Parliamentary Privileges", 3),
Q("Privilege Committee examines:", ["Budget", "Breach of privilege/contempt cases of House", "Elections", "Treaties"], 1, "Reports to Speaker/House.", "Polity (সংবিধান)", "Parliamentary Privileges", 2),
Q("'Expunction' in parliamentary record means:", ["Adding remarks", "Removing unparliamentary words from proceedings by Chair order", "Printing", "Secret vote"], 1, "Words expunged cannot be legally reported as record.", "Polity (সংবিধান)", "Parliamentary Privileges", 3),
Q("State legislature privileges parallel article:", ["194", "105 only centre", "32", "368"], 0, "Art 105 Parliament; Art 194 states.", "Polity (সংবিধান)", "Parliamentary Privileges", 2),
Q("MPs' salaries & allowances decided by:", ["President gift", "Parliament by law", "Courts", "State govts"], 1, "Also pension framework by law.", "Polity (সংবিধান)", "Parliament", 2),
Q("Anti-defection & privileges both protect/ regulate:", ["Only ministers", "House discipline & member conduct", "Judges", "Voters"], 1, "Internal democracy machinery.", "Polity (সংবিধান)", "Parliamentary Privileges", 3),
Q("Contempt of the House can be punished by House with:", ["Only fine ₹10 fixed IPC", "Admonition, reprimand, imprisonment (in rare historic use) per House powers", "No power", "Election ban lifetime automatic"], 1, "Penal jurisdiction of House (sparingly used).", "Polity (সংবিধান)", "Parliamentary Privileges", 3),

// ── Household Acids, Bases & Salts ──
Q("Washing soda chemical name:", ["Sodium bicarbonate", "Sodium carbonate (Na₂CO₃)", "Sodium hydroxide caustic", "Sodium chloride"], 1, "Baking soda is bicarbonate (NaHCO₃).", "Science (বিজ্ঞান)", "Acids & Salts", 1),
Q("Antacid tablets contain mainly:", ["Strong acid", "Mild base (Mg(OH)₂/Al(OH)₃) neutralising stomach acid", "Salt only", "Vinegar"], 1, "Hyperacidity relief.", "Science (বিজ্ঞান)", "Acids & Salts", 1),
Q("Bee sting pain soothed traditionally by baking soda because sting injects:", ["Base", "Acidic substance (formic acid line in school texts)", "Sugar", "Salt"], 1, "Wasp sting is alkaline — treated opposite (vinegar logic in texts).", "Science (বিজ্ঞান)", "Acids & Salts", 2),
Q("Blue litmus turns red in:", ["Base", "Acid", "Neutral salt only always", "Distilled water"], 1, "'Blue to Red in Acid' mnemonic BR-A.", "Science (বিজ্ঞান)", "Acids & Salts", 1),
Q("Plaster of Paris formula:", ["CaSO₄·2H₂O gypsum itself", "CaSO₄·½H₂O", "CaCO₃", "CaO"], 1, "Gypsum heated loses water to POP.", "Science (বিজ্ঞান)", "Acids & Salts", 3),
Q("Toothpaste is mildly basic to:", ["Sweeten", "Neutralise mouth acids causing decay", "Colour teeth", "Foam only"], 1, "Fluoride also strengthens enamel.", "Science (বিজ্ঞান)", "Acids & Salts", 2),
Q("Dry ice is:", ["Frozen water blue", "Solid CO₂ (sublimes at −78.5°C)", "Solid oxygen", "Ice with salt"], 1, "Stage fog effect.", "Science (বিজ্ঞান)", "Acids & Salts", 2),
Q("Common salt from sea water mainly by:", ["Distillation", "Solar evaporation in salt pans", "Freezing", "Filtering only"], 1, "Gujarat-Bengal coastal pans.", "Science (বিজ্ঞান)", "Acids & Salts", 1),

// ── Inventions & Inventors ──
Q("Telephone (patented 1876) linked name:", ["Alexander Graham Bell", "Edison bulb fame", "Marconi radio line", "Wright"], 0, "Elisha Gray same-day patent race famous.", "General Knowledge", "Inventions", 1),
Q("First practical light bulb system credited:", ["Tesla only bulb myth", "Thomas Edison (1879 long-lasting filament + system)", "Faraday", "Bell"], 1, "Joseph Swan parallel in England.", "General Knowledge", "Inventions", 1),
Q("World Wide Web inventor Tim Berners-Lee worked at:", ["NASA", "CERN", "MIT student only", "Bell labs"], 1, "First website info.cern.ch (1991).", "General Knowledge", "Inventions", 2),
Q("Steam engine greatly improved (separate condenser) by:", ["James Watt", "Stephenson loco", "Fulton boat", "Newcomen invented earlier atmospheric"], 0, "Newcomen 1712; Watt 1769 patent leap.", "General Knowledge", "Inventions", 2),
Q("Penicillin discovered (1928) by:", ["Alexander Fleming", "Pasteur germ", "Jenner vaccine", "Koch"], 0, "Blue mould saving millions.", "General Knowledge", "Inventions", 1),
Q("Radio wireless telegraphy pioneer:", ["Marconi (with Jagadish Bose's earlier wireless demonstrations 1895)", "Hertz waves only named", "Tesla patent wars all three", "Marconi commercial first"], 0, "Bose demonstrated radio at Kolkata Town Hall 1895.", "General Knowledge", "Inventions", 3),
Q("Smallpox vaccine pioneer:", ["Edward Jenner (cowpox 1796)", "Pasteur rabies later", "Fleming", "Lister antiseptic"], 0, "'Vaccine' from vacca (cow).", "General Knowledge", "Inventions", 2),
Q("Printing press with movable type (Europe):", ["Gutenberg (~1440)", "Caxton England only", "Chinese Bi Sheng earlier movable type east", "Gutenberg European revolution"], 0, "Books became cheap → knowledge revolution.", "General Knowledge", "Inventions", 2),

// ── Kolb Experiential Learning ──
Q("Kolb's learning cycle order:", ["Test first", "Concrete Experience → Reflective Observation → Abstract Conceptualisation → Active Experimentation", "Lecture → exam", "Copy → forget"], 1, "Experience is the textbook.", "Pedagogy (शिक्षाशास्त्र)", "Experiential Learning", 2),
Q("A science class first burns magnesium, then discusses, then notes law, then tests metals — this is Kolb:", ["Rote", "Full experiential cycle", "Only lecture", "Assessment only"], 1, "Do-reflect-learn-apply loop.", "Pedagogy (शिक्षाशास्त्र)", "Experiential Learning", 2),
Q("'Learning by doing' slogan pioneer:", ["John Dewey", "Skinner", "Terman", "Galton"], 0, "Dewey's pragmatism & lab school.", "Pedagogy (शिक्षाशास्त्र)", "Experiential Learning", 1),
Q("Field visit to a jute mill for economics lesson adds Kolb stage:", ["None", "Concrete experience grounding abstract supply-chain ideas", "Marks", "Holiday only"], 1, "Real world anchors concepts.", "Pedagogy (शिक्षाशास्त्र)", "Experiential Learning", 2),
Q("Reflection (journal) stage is essential because experience alone:", ["Always teaches fully auto", "Needs processing into concepts else stays activity fun", "Is waste time", "Only for English"], 1, "'What happened? Why? What next?' questions.", "Pedagogy (शिक्षाशास्त्र)", "Experiential Learning", 3),
Q("Role-play of panchayat meeting for civics is:", ["Time pass", "Experiential simulation of democracy concepts", "Exam replacement banned", "Only drama club"], 1, "Embodied civic learning.", "Pedagogy (शिक्षाशास्त्र)", "Experiential Learning", 1),
Q("Kolb learning styles include converger, diverger, assimilator &:", ["Accommodator", "Calculator", "Memoriser", "Listener only"], 0, "Style from cycle preferences.", "Pedagogy (शिक्षाशास्त्र)", "Experiential Learning", 3),
Q("Internship/apprenticeship in vocational education is experiential because:", ["Theory only", "Workplace practice with reflection & mentoring", "Certificate purchase", "Online video only"], 1, "NEP vocational push (bagless days, Class 6+ exposure).", "Pedagogy (शिक्षাশাস্ত্র)", "Experiential Learning", 2),

// ── Multimedia & Presentation Design ──
Q("Best slide text rule for students' presentations:", ["Full paragraphs copy", "Few keywords per slide (6×6 guide), speak the rest", "Tiny font fit all", "Only images no words"], 1, "Slides support speaker, not replace.", "Computer & ICT", "Multimedia Basics", 1),
Q("'MP4' & 'MP3' differ:", ["Same", "MP4 video container; MP3 audio", "Reverse", "Both images"], 1, "Exam file-type family.", "Computer & ICT", "Multimedia Basics", 1),
Q("GIF format speciality:", ["Print quality", "Short looping animation, limited colours", "Only text", "3D models"], 1, "Memes & tiny animations.", "Computer & ICT", "Multimedia Basics", 1),
Q("Resolution of image measured in:", ["Bytes", "Pixels (width × height)", "Inches only", "Colours count name"], 1, "More pixels = more detail (and size).", "Computer & ICT", "Multimedia Basics", 2),
Q("Podcast is:", ["Video only cinema", "Audio episodes online (radio-on-demand)", "Live TV", "Ebook"], 1, "Education on the go.", "Computer & ICT", "Multimedia Basics", 1),
Q("Contrast rule in design (dark text on light gold bg Apexia-style) ensures:", ["Decoration", "Readability/accessibility", "File size low auto", "Printing cost"], 1, "WCAG contrast spirit.", "Computer & ICT", "Multimedia Basics", 2),
Q("'Storyboard' before making school video helps:", ["Skip shooting plan", "Plan scenes, script & shots in order", "Only acting", "Editing software lock"], 1, "Pre-production saves chaos.", "Computer & ICT", "Multimedia Basics", 2),
Q("Royalty-free music for school video means:", ["Any film song ok", "Licensed tracks usable within terms without per-use royalty", "No credit ever any track", "Only own singing legally all"], 1, "Still respect licence conditions.", "Computer & ICT", "Multimedia Basics", 3),

// ── RRBs & Cooperative Banks ──
Q("Regional Rural Banks (RRBs) were set up (1975) to:", ["Serve metros", "Combine local feel with bank strength for rural credit", "Replace RBI", "Only export finance"], 1, "Narasimhan Committee; first Prathama Bank, Moradabad.", "Economy (অর্থনীতি)", "Rural Banking", 2),
Q("RRBs are sponsored by:", ["State governments only own", "A public sector bank sponsor + Centre-State shareholding", "Private bank fully", "NABARD owner direct"], 1, "50:35:15 Centre:Sponsor:State ownership pattern.", "Economy (অর্থনীতি)", "Rural Banking", 3),
Q("NABARD (1982) mainly refinances & develops:", ["Defence loans", "Agriculture & rural development finance", "Film industry", "Stock broking"], 1, "CRAFICARD (Shivaraman) recommendation.", "Economy (অর্থনীতি)", "Rural Banking", 1),
Q("Cooperative banks' dual control issue historically:", ["Single RBI full from start", "RBI + Registrar (state) dual; Banking Regulation (Amendment) 2020 strengthened RBI on UCBs", "Only panchayat", "SEBI"], 1, "PMC Bank crisis triggered reform.", "Economy (অর্থনীতি)", "Rural Banking", 3),
Q("West Bengal State Cooperative Bank & district central cooperative banks serve:", ["Only industry", "Farm credit via PACS chain", "Foreign exchange main", "Railways"], 1, "Three-tier rural credit structure.", "Economy (অর্থনীতি)", "Rural Banking", 2),
Q("'Kisan Credit Card' (1998) gives farmers:", ["Shopping card only", "Timely crop loan with flexible drawal", "Free seeds card", "Insurance only"], 1, "NABARD model; interest subvention on prompt repayment.", "Economy (অর্থনীতি)", "Rural Banking", 2),
Q("Small Finance Banks (2015 licenses) focus:", ["Big corporates", "Unserved/under-served (small loans, micro units)", "Only forex", "Govt borrowing"], 1, "75% priority sector lending norm.", "Economy (অর্থনীতি)", "Rural Banking", 3),
Q("Payments Banks can NOT:", ["Accept deposits (capped)", "Lend loans/credit cards", "Remit money", "Issue debit cards"], 1, "Deposits capped ₹2 lakh; lending barred.", "Economy (অর্থনীতি)", "Rural Banking", 2),

// ── Atul Prasad & Dwijendralal ──
Q("'উঠ গো ভারতলক্ষ্মী' গানের রচয়িতা:", ["অতুলপ্রসাদ সেন", "দ্বিজেন্দ্রলাল", "নজরুল", "রজনীকান্ত"], 0, "দেশাত্মবোধক অতুলপ্রসাদী রত্ন।", "Bengali (বাংলা)", "Atul-Dwijendra Songs", 2),
Q("দ্বিজেন্দ্রলাল রায়ের হাসির গানে ব্যঙ্গের লক্ষ্য:", ["সমাজের ভণ্ডামি ও পোশাকি বাবুয়ানা", "শিশু", "প্রকৃতি", "ধর্মগ্রন্থ"], 0, "'হাসির গান' সংকলনে সামাজিক কৌতুক।", "Bengali (বাংলা)", "Atul-Dwijendra Songs", 3),
Q("'ধনধান্য পুষ্পভরা আমাদের এই বসুন্ধরা' রচয়িতা:", ["দ্বিজেন্দ্রলাল রায়", "অতুলপ্রসাদ", "মুকুন্দ দাস", "হেমচন্দ্র"], 0, "ডি.এল. রায়ের অমর দেশগান।", "Bengali (বাংলা)", "Atul-Dwijendra Songs", 1),
Q("রজনীকান্ত সেন পরিচিত যে নামে:", ["কান্তকবি ('বাণী ও কল্যাণী' গীতিকার)", "বাউল সম্রাট", "কবিওয়ালা", "যাত্রা সম্রাট"], 0, "'মায়ের দেওয়া মোটা কাপড়' স্বদেশী যুগের গান।", "Bengali (বাংলা)", "Atul-Dwijendra Songs", 2),
Q("অতুলপ্রসাদ পেশায় ছিলেন:", ["ব্যারিস্টার (লখনউতে ওকালতি)", "ডাক্তার", "শিক্ষক", "সাংবাদিক"], 0, "লখনউ-প্রবাসী কবি-আইনজীবী।", "Bengali (বাংলা)", "Atul-Dwijendra Songs", 3),
Q("দ্বিজেন্দ্রলালের ঐতিহাসিক নাটক:", ["'মেবার পতন', 'সাজাহান', 'চন্দ্রগুপ্ত'", "'বলিদান' শুধু গিরিশের বলিদান নাটক", "'নীলদর্পণ'", "'সরলা' গিরিশ"], 0, "ডি.এল. রায়ের নাটকে জাতীয়তাবাদী আবেগ।", "Bengali (বাংলা)", "Atul-Dwijendra Songs", 2),
Q("পঞ্চকবির মধ্যে অতুলপ্রসাদের সুরের বিশেষত্ব:", ["ঠুমরি-ঘেঁষা মাধুর্য ও বেদনা", "রক", "কীর্তন শুধু", "ভাটিয়ালি খাঁটি"], 0, "লক্ষ্ণৌ ঠুমরির ছোঁয়া অতুলপ্রসাদীতে।", "Bengali (বাংলা)", "Atul-Dwijendra Songs", 3),
Q("মুকুন্দ দাস (চারণকবি) বিখ্যাত:", ["স্বদেশী যাত্রাগানে ('ছেড়ে দাও কাঁচের চুড়ি বঙ্গনারী')", "শ্যামাসঙ্গীত", "রবীন্দ্রনৃত্য", "কবিগান লড়াই শুধু হরু ঠাকুর যুগ"], 0, "বরিশালের চারণকবি যজ্ঞেশ্বর দাস।", "Bengali (বাংলা)", "Atul-Dwijendra Songs", 3),

// ── Bhishm Sahni & Partition Literature ──
Q("'तमस' उपन्यास के लेखक:", ["भीष्म साहनी", "यशपाल झूठा सच उनकी विभाजन कृति", "कमलेश्वर कितने पाकिस्तान", "राही मासूम"], 0, "तमस (1974) — विभाजन की हिंसा पर साहित्य अकादेमी कृति।", "Hindi / हिन्दी", "विभाजन साहित्य", 1),
Q("'झूठा सच' (वतन और देश/देश का भविष्य) किसका विभाजन-महाकाव्य उपन्यास?", ["यशपाल", "भीष्म साहनी तमस उनकी", "अमृता पंजाबी", "मंटो उर्दू"], 0, "यशपाल का दो-खंडी विभाजन उपन्यास।", "Hindi / हिन्दी", "विभाजन साहित्य", 2),
Q("'पिंजर' पंजाबी उपन्यास की लेखिका (फिल्म भी बनी):", ["अमृता प्रीतम", "इस्मत चुगताई उर्दू", "कुर्रतुलऐन", "मृदुला"], 0, "पूरो की कथा — अमृता प्रीतम।", "Hindi / हिन्दी", "विभाजन साहित्य", 2),
Q("मंटो की प्रसिद्ध विभाजन-कहानी:", ["'टोबा टेक सिंह'", "गोदान प्रेमचंद", "उसने कहा था गुलेरी", "ईदगाह"], 0, "पागलखाने के बिशन सिंह — सीमा-अर्थहीनता का प्रतीक।", "Hindi / हिन्दी", "विभाजन साहित्य", 1),
Q("भीष्म साहनी का नाटक 'हानूश' आधारित है:", ["चेक घड़ी-निर्माता की लोककथा (सत्ता व कलाकार)", "महाभारत", "प्रेम-कथा", "किसान विद्रोह 1857"], 0, "हानूश — कला बनाम सत्ता संघर्ष।", "Hindi / हिन्दी", "विभाजन साहित्य", 3),
Q("'माधवी' नाटक में भीष्म साहनी प्रश्न उठाते हैं:", ["नारी-शोषण व पितृसत्ता (महाभारत माधवी)", "युद्ध-नीति", "बाज़ार", "शिक्षा"], 0, "माधवी — स्त्री-विमर्श का शक्तिशाली नाटक।", "Hindi / हिन्दी", "विभाजन साहित्य", 3),
Q("राही मासूम रज़ा का 'आधा गाँव' उपन्यास किस परिवेश पर?", ["गंगाuli गाज़ीपुर के मुस्लिम समाज व विभाजन पूर्व-परिवर्तन", "दिल्ली दरबार", "कश्मीर", "पंजाब सीधा दंगा"], 0, "गंगौली — साझी संस्कृति का दस्तावेज।", "Hindi / हिन्दी", "विभाजन साहित्य", 3),
Q("कमलेश्वर की 'कितने पाकिस्तान' (2000) विषय:", ["यात्रा गाइड", "विभाजनों की विश्व-इतिहास अदालत (साहित्य अकादेमी)", "पाकिस्तान सिनेमा", "क्रिकेट"], 1, "समय की अदालत में इतिहास के विभाजन।", "Hindi / हिन्दी", "विभाजन साहित्य", 3),
];
