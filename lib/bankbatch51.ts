// Apexia Step 78 — Content Batch 52: HCF-LCM advanced / alphanumeric series / antonyms / WB education institutions / Vijayanagara / Article 19 / periodic table / Indian cinema / classroom management / networks / balance of payments / Ashapurna Devi / Hindi upasarg-pratyay. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch51Questions: BankQ[] = [
// ── HCF & LCM Advanced ──
Q("LCM of 12, 18 & 20 is:", ["120", "180", "90", "360"], 1, "2²×3²×5 = 180.", "Maths", "HCF-LCM Advanced", 1),
Q("Two bells toll every 12 & 18 minutes. If together at 10:00, next together at:", ["10:18", "10:36", "10:24", "10:30"], 1, "LCM(12,18)=36 minutes.", "Maths", "HCF-LCM Advanced", 2),
Q("Largest number dividing 70 & 125 leaving remainders 5 & 8:", ["13", "65", "15", "39 (HCF of 65 & 117)"], 0, "Divide 70−5=65 & 125−8=117; HCF = 13.", "Maths", "HCF-LCM Advanced", 3),
Q("HCF × LCM for two numbers 12 & 18 equals:", ["216 = product of numbers", "108", "432", "324"], 0, "Product rule: HCF 6 × LCM 36 = 216 = 12×18.", "Maths", "HCF-LCM Advanced", 1),
Q("Traffic lights at a crossing change every 48, 72 and 108 seconds. If they change together at 8:00 AM, they will next change together after:", ["7 min 12 sec", "5 min", "10 min 48 sec", "12 min"], 0, "LCM(48,72,108) = 432 seconds = 7 min 12 sec.", "Maths", "HCF-LCM Advanced", 3),
Q("A rectangular floor 5.25×4.55 m needs largest square tiles. Tile side = HCF:", ["35 cm", "25 cm", "45 cm", "105 cm"], 0, "HCF(525,455) = 35 cm (in cm).", "Maths", "HCF-LCM Advanced", 3),
Q("Smallest number divisible by 6, 8, 9 & 12 leaving remainder 3 each time:", ["75", "72", "147", "144+3"], 0, "LCM = 72; number = 72+3 = 75.", "Maths", "HCF-LCM Advanced", 2),
Q("HCF of 0.6, 9.6 & 0.36 is:", ["0.12", "1.2", "0.06", "0.24"], 0, "Work with 60, 960, 36 → HCF 12 → scale back 0.12.", "Maths", "HCF-LCM Advanced", 3),

// ── Alphanumeric Series ──
Q("Series: 2Z, 4Y, 6X, 8W, ?", ["10V", "10U", "12V", "9V"], 0, "Number +2; letter retreats one each step.", "Reasoning (বুদ্ধিমত্তা)", "Alphanumeric", 1),
Q("Series: Z1, X3, V5, T7, ?", ["R9", "R8", "S9", "Q9"], 0, "Letters step back by 2 (Z, X, V, T, R); numbers are odd (1, 3, 5, 7, 9).", "Reasoning (বুদ্ধিমত্তা)", "Alphanumeric", 2),
Q("Series: A, C, F, J, O, ?", ["T", "U", "S", "V (gaps +2,+3,+4,+5,+6: O+6=U)"], 1, "Gaps grow: +2,+3,+4,+5,+6 → O+6 = U.", "Reasoning (বুদ্ধিমত্তা)", "Alphanumeric", 2),
Q("3, 6, 11, 18, 27, ?", ["36", "38", "37", "35"], 1, "Differences 3,5,7,9,11 → next 27+11 = 38.", "Reasoning (বুদ্ধিমত্তা)", "Number Series", 1),
Q("Find the WRONG term: 2, 3, 5, 8, 13, 22, 34", ["13", "22", "8", "34"], 1, "Differences should follow 1, 2, 3, 5, 8, 13 (each the sum pattern), so after 13 comes 21, not 22.", "Reasoning (বুদ্ধিমত্তা)", "Number Series", 3),
Q("Series: ACE, BDF, CEG, ?", ["DFH", "DEG", "DFG", "EFH"], 0, "Each column advances +1: A-B-C-D, C-D-E-F, E-F-G-H.", "Reasoning (বুদ্ধিমত্তা)", "Alphanumeric", 2),
Q("121, 144, 169, 196, ?", ["225 (15²)", "216", "200", "256 first"], 0, "Squares of 11,12,13,14 → 15² = 225.", "Reasoning (বুদ্ধিমত্তা)", "Number Series", 1),
Q("Series: 5, 10, 20, 40, ? (each doubles) but 5, 11, 23, 47 pattern is:", ["Double only", "×2 + 1", "+6 always", "Squares"], 1, "5×2+1=11, 11×2+1=23, 23×2+1=47.", "Reasoning (বুদ্ধিমত্তা)", "Number Series", 2),

// ── Antonyms ──
Q("Antonym of 'Ancient':", ["Old", "Modern", "Antique", "Early"], 1, "Ancient ↔ modern.", "English", "Antonyms", 1),
Q("Opposite of 'Transparent' is:", ["Clear", "Opaque", "Fragile", "Honest only"], 1, "Transparent ↔ opaque (light cannot pass).", "English", "Antonyms", 1),
Q("Antonym of 'Generous':", ["Kind", "Stingy/miserly", "Rich", "Gentle"], 1, "Generous ↔ stingy.", "English", "Antonyms", 1),
Q("'Victory' antonym:", ["Triumph", "Defeat", "Win", "Glory"], 1, "Victory ↔ defeat.", "English", "Antonyms", 1),
Q("Opposite of 'Artificial':", ["Man-made", "Natural", "Plastic", "False"], 1, "Artificial ↔ natural.", "English", "Antonyms", 2),
Q("Antonym of 'Praise' (verb):", ["Bless", "Criticise/blame", "Thank", "Reward"], 1, "Praise ↔ blame.", "English", "Antonyms", 2),
Q("'Expand' opposite:", ["Extend", "Contract", "Explain", "Expel"], 1, "Expand ↔ contract.", "English", "Antonyms", 1),
Q("Antonym of 'Humble' (quality):", ["Meek", "Proud/arrogant", "Simple", "Poor"], 1, "Humble ↔ arrogant.", "English", "Antonyms", 2),

// ── WB Education Institutions ──
Q("University of Calcutta was founded in:", ["1857", "1885", "1905", "1948"], 0, "1857 — among India's first three modern universities (with Bombay & Madras).", "West Bengal GK", "Education Institutions", 1),
Q("Presidency College (now University) began as:", ["Hindu College (1817)", "Sanskrit College", "Bethune College", "Scottish Church"], 0, "Hindu College 1817 — Bengal Renaissance cradle (Derozio era).", "West Bengal GK", "Education Institutions", 2),
Q("Bethune College (1879) is historic as:", ["First engineering college", "Pioneering women's college (grew from 1849 Bethune School)", "Medical college", "Law university"], 1, "Bethune & Vidyasagar championed women's education.", "West Bengal GK", "Education Institutions", 2),
Q("IIT Kharagpur (1951) was India's:", ["Second IIT", "First IIT", "First NIT", "Private IIT sample"], 1, "First IIT, built at Hijli detention camp site, Kharagpur.", "West Bengal GK", "Education Institutions", 1),
Q("Bengal Engineering College, Shibpur is now:", ["Jadavpur University", "IIEST Shibpur", "NIT Durgapur", "BESU closed"], 1, "IIEST (2014) — origins as civil engineering college 1856.", "West Bengal GK", "Education Institutions", 3),
Q("ISI Kolkata (Indian Statistical Institute) was founded (1931) by:", ["C.R. Rao", "P.C. Mahalanobis", "S.N. Bose", "Meghnad Saha"], 1, "Mahalanobis founded ISI in Baranagar, Kolkata.", "West Bengal GK", "Education Institutions", 2),
Q("Satyajit Ray Film & Television Institute (SRFTI) is in:", ["Mumbai", "Kolkata", "Pune (FTII there)", "Delhi"], 1, "SRFTI Kolkata; FTII is Pune — classic pair to memorise.", "West Bengal GK", "Education Institutions", 2),
Q("'Bose Institute' (1917) founded by Jagadish Chandra Bose pioneered:", ["Only physics", "Interdisciplinary science (physics-biology crossover)", "Chemistry only", "Botany garden only"], 1, "Asia's early interdisciplinary research institute in Kolkata.", "West Bengal GK", "Education Institutions", 3),

// ── Vijayanagara Empire ──
Q("Vijayanagara Empire was founded (1336) by:", ["Krishnadevaraya", "Harihara & Bukka (Sangama brothers)", "Saliva Narasimha", "Deva Raya II"], 1, "Harihara-Bukka with saint Vidyaranya's guidance.", "History (ভারতের ইতিহাস)", "Vijayanagara", 1),
Q("Krishnadevaraya belonged to dynasty:", ["Sangama", "Tuluva (1509-29)", "Saluva", "Aravidu"], 1, "Greatest Vijayanagara ruler; 'Andhra Bhoja'.", "History (ভারতের ইতিহাস)", "Vijayanagara", 2),
Q("Krishnadevaraya's court adorned by 'Ashtadiggajas' were:", ["8 generals", "8 celebrated Telugu poets", "8 ministers only", "8 dancers"], 1, "Allasani Peddana foremost among them.", "History (ভারতের ইতিহাস)", "Vijayanagara", 2),
Q("Battle of Talikota (1565) destroyed Vijayanagara power against:", ["Mughals", "Deccan Sultanates alliance", "Portuguese", "Marathas"], 1, "Aliya Rama Raya defeated; Hampi ruined.", "History (ভারতের ইতিহাস)", "Vijayanagara", 1),
Q("Foreign traveller Domingo Paes & Nuniz described Vijayanagara under:", ["Harihara II", "Krishnadevaraya & Achyuta era", "Sadashiva only", "Aurangzeb"], 1, "Portuguese accounts of Hampi's markets & grandeur.", "History (ভারতের ইতিহাস)", "Vijayanagara", 3),
Q("The Virupaksha Temple & Vittala Temple (stone chariot) are at:", ["Madurai", "Hampi", "Thanjavur", "Kanchipuram"], 1, "Hampi — UNESCO World Heritage Site (1986).", "History (ভারতের ইতিহাস)", "Vijayanagara", 2),
Q("'Amuktamalyada' (Telugu) was composed by:", ["Peddana", "Krishnadevaraya himself", "Tenali Rama", "Nannaya"], 1, "King-poet's work on Vishnuchitta/Goda Devi story.", "History (ভারতের ইতিহাস)", "Vijayanagara", 3),
Q("Vijayanagara's famous court jester-poet Tenali Rama is linked to:", ["Akbar court", "Krishnadevaraya court", "Shivaji court", "Harsha court"], 1, "Tenali Ramakrishna — one of the Ashtadiggajas (popular tradition).", "History (ভারতের ইতিহাস)", "Vijayanagara", 2),

// ── Article 19 Freedoms ──
Q("Originally Article 19 had 7 freedoms; the deleted one (44th Amdt 1978):", ["Speech", "Property", "Assembly", "Movement"], 1, "Right to property became legal right (Art 300A).", "Polity (সংবিধান)", "Article 19", 1),
Q("Freedom of speech & expression is in Article:", ["19(1)(a)", "19(1)(b)", "21", "25"], 0, "Reasonable restrictions under 19(2).", "Polity (সংবিধান)", "Article 19", 1),
Q("Article 19 freedoms are available to:", ["All persons", "Only citizens", "Foreigners also fully", "Companies as citizens"], 1, "Citizens only — unlike Art 21 (all persons).", "Polity (সংবিধান)", "Article 19", 2),
Q("Which is NOT a ground of restriction on speech under 19(2)?", ["Public order", "Critique of government policy in peaceful words", "Decency/morality", "Security of state"], 1, "Peaceful criticism is protected, not a restriction ground.", "Polity (সংবিধান)", "Article 19", 2),
Q("Right to form associations/unions is Article:", ["19(1)(c)", "19(1)(e)", "19(1)(g)", "19(1)(d)"], 0, "Includes trade unions; no right to strike as FR per SC rulings.", "Polity (সংবিধান)", "Article 19", 3),
Q("Freedom to practise any profession/trade: Article 19(1)(___)", ["(g)", "(a)", "(f) still", "(b)"], 0, "19(1)(g); (f) property removed.", "Polity (সংবিধান)", "Article 19", 1),
Q("In the landmark Shayara Bano/Romesh Thappar line of cases, free speech doctrine 'public order' restriction requires:", ["Any criticism banned", "Proximate/direct nexus with disorder, not remote", "Prior ban always", "Only praise allowed"], 1, "Romesh Thappar (1950) struck down vague bans.", "Polity (সংবিধান)", "Article 19", 3),
Q("Article 19 freedoms are suspended automatically during Emergency only when:", ["Always suspended", "Emergency declared on war/external aggression (Art 358)", "President wishes", "PM orders"], 1, "After 44th Amdt, not for armed-rebellion emergencies.", "Polity (সংবিধান)", "Article 19", 3),

// ── Periodic Table Basics ──
Q("Modern periodic law: properties depend on:", ["Atomic weight", "Atomic number", "Density", "Colour"], 1, "Moseley's atomic number basis.", "Science (বিজ্ঞান)", "Periodic Table", 1),
Q("The most abundant element in the universe:", ["Oxygen", "Hydrogen", "Iron", "Carbon"], 1, "Hydrogen ~74% of baryonic mass.", "Science (বিজ্ঞান)", "Periodic Table", 1),
Q("Which is a 'noble gas'?", ["Nitrogen", "Helium", "Chlorine", "Oxygen"], 1, "Group 18 inert gases (He, Ne, Ar...).", "Science (বিজ্ঞান)", "Periodic Table", 1),
Q("Atomic number of Carbon & its symbol:", ["12, Ca", "6, C", "6, Co", "12, C"], 1, "C = 6; Ca is calcium (20).", "Science (বিজ্ঞান)", "Periodic Table", 2),
Q("Sodium (Na) & Potassium (K) belong to group of:", ["Halogens", "Alkali metals (Group 1)", "Noble gases", "Transition only"], 1, "Soft, violently water-reactive metals.", "Science (বিজ্ঞান)", "Periodic Table", 2),
Q("The only metal that is liquid at room temperature is:", ["Sodium", "Mercury", "Gallium", "Lead"], 1, "Mercury (Hg) melts at −39°C, so it stays liquid; bromine is the liquid non-metal.", "Science (বিজ্ঞান)", "Periodic Table", 2),
Q("Iron's rusting speeds up most in:", ["Dry air", "Moist salty air", "Vacuum", "Oil layer"], 1, "Electrolyte moisture accelerates corrosion.", "Science (বিজ্ঞান)", "Periodic Table", 3),
Q("Mendeleev predicted properties of then-undiscovered:", ["Germanium (eka-silicon)", "Oxygen", "Gold", "Uranium"], 0, "Gaps left for eka-aluminium (gallium) & eka-silicon (germanium).", "Science (বিজ্ঞান)", "Periodic Table", 3),

// ── Indian Cinema ──
Q("India's first full-length feature film (1913):", ["Alam Ara", "Raja Harishchandra (Dadasaheb Phalke)", "Shree 420", "Mother India"], 1, "Silent film by Phalke — father of Indian cinema.", "General Knowledge", "Indian Cinema", 1),
Q("First Indian talkie (1931):", ["Alam Ara", "Harishchandra Taramati", "Devdas", "Achhut Kanya"], 0, "Alam Ara (Ardeshir Irani) — sound era begins.", "General Knowledge", "Indian Cinema", 1),
Q("'Pather Panchali' (1955) by Satyajit Ray was based on:", ["Bibhutibhushan's novel", "Tagore's novel", "Sarat Chandra's novel", "Original script"], 0, "Apu Trilogy from Bibhutibhushan Bandopadhyay.", "General Knowledge", "Indian Cinema", 2),
Q("Satyajit Ray received which lifetime honour at Oscars?", ["Best Director Oscar", "Honorary Academy Award (1992)", "Best Film", "None"], 1, "Honorary Oscar for lifetime achievement (1992) + Bharat Ratna.", "General Knowledge", "Indian Cinema", 2),
Q("'Mother India' (1957) was India's:", ["First colour film", "First film nominated for Oscar Best Foreign Language final list", "First talkie", "First Bengali film"], 1, "Mehboob Khan's epic — landmark nomination.", "General Knowledge", "Indian Cinema", 3),
Q("Bengali cinema's golden trio directors:", ["Ray, Ghatak & Mrinal Sen", "Yash Chopra line", "Manmohan Desai line", "Hrikesh line only"], 0, "Ray, Ritwik Ghatak & Mrinal Sen defined parallel cinema.", "General Knowledge", "Indian Cinema", 2),
Q("First Indian film in colour (1937):", ["Kisan Kanya", "Alam Ara", "Jhansi Ki Rani", "Mughal-e-Azam later"], 0, "Kisan Kanya (1937) — first indigenously made colour film.", "General Knowledge", "Indian Cinema", 3),
Q("'Sholay' (1975) director:", ["Ramesh Sippy", "Yash Chopra", "Raj Kapoor", "Bimal Roy"], 0, "All-time blockbuster; Gabbar Singh iconic villain.", "General Knowledge", "Indian Cinema", 1),

// ── Classroom Management ──
Q("The first step of effective classroom management:", ["Punishment chart", "Clear routines & expectations set with students", "Seating by marks", "Daily test"], 1, "Pre-planned routines prevent most disorder.", "Pedagogy (शिक्षाशास्त्र)", "Classroom Management", 1),
Q("A noisy class settles best when the teacher:", ["Shouts louder", "Uses calm voice, eye contact, pause & proximity", "Leaves room", "Cancels class"], 1, "Non-verbal calm signals work faster than shouting.", "Pedagogy (शिक्षाशास्त्र)", "Classroom Management", 1),
Q("'Withitness' (Kounin) means a teacher:", ["Strictness", "Awareness of everything happening in class ('eyes in back of head')", "Speed teaching", "Dictation skill"], 1, "Prevents misbehaviour by early noticing.", "Pedagogy (शिक्षाशास्त्र)", "Classroom Management", 2),
Q("Transitions between activities should be:", ["Chaotic free time", "Brief, instructed & timed ('In 30 seconds, open page 20')", "Skipped", "Full period"], 1, "Most noise arises in unmanaged transitions.", "Pedagogy (शिक्षाशास्त्र)", "Classroom Management", 2),
Q("Positive reinforcement in classroom management means:", ["Only prizes", "Noticing & praising desired behaviour specifically", "Ignoring everyone", "Competition marks"], 1, "Catch them being good — ratios beat scolding.", "Pedagogy (शिक्षाशास्त्र)", "Classroom Management", 1),
Q("Seating a distracted child best:", ["Near door isolated", "Near teacher with a responsible peer model", "Outside class", "Back bench always"], 1, "Supportive placement, not exile.", "Pedagogy (शिक्षाशास्त्र)", "Classroom Management", 2),
Q("The '3-second rule' before scolding a noisy class, a teacher should:", ["Count marks", "Wait silently & scan — silence itself settles class", "Ring bell hard", "Start test"], 1, "Poise & pause restore control calmly.", "Pedagogy (शिक्षाशास्त्र)", "Classroom Management", 3),
Q("Class rules work best when they are:", ["20 in number", "Few (4-5), positive & displayed ('We listen when others speak')", "Teacher-secret", "Only negative"], 1, "Positive, co-created, memorable rules.", "Pedagogy (शिक्षाशास्त्र)", "Classroom Management", 1),

// ── Computer Networks ──
Q("LAN covers area like:", ["Whole country", "A building/campus (Local Area Network)", "Two continents", "Ocean"], 1, "LAN vs WAN (internet is largest WAN).", "Computer & ICT", "Networks", 1),
Q("A 'router' mainly:", ["Prints pages", "Directs data between networks & connects home to internet", "Types letters", "Stores photos only"], 1, "Router = traffic police of networks.", "Computer & ICT", "Networks", 1),
Q("Wi-Fi transmits data through:", ["Copper only", "Radio waves", "Water pipes", "Light only always"], 1, "Wireless LAN uses radio frequencies.", "Computer & ICT", "Networks", 1),
Q("'Bandwidth' means:", ["Wire thickness", "Data-carrying capacity (speed volume) of a connection", "Screen size", "Battery"], 1, "Higher bandwidth = faster bulk transfer.", "Computer & ICT", "Networks", 2),
Q("Bluetooth is mainly used for:", ["Long-distance calls", "Short-range device pairing (earphones, transfer)", "Satellite TV", "Bank servers"], 1, "Personal Area Network (~10 m).", "Computer & ICT", "Networks", 1),
Q("An IP address identifies:", ["A person", "A device on a network", "A file", "A password"], 1, "IPv4 (e.g., 192.168.1.1) & IPv6 addressing.", "Computer & ICT", "Networks", 2),
Q("'Server' in a network is a computer that:", ["Only plays games", "Provides services/data to client computers", "Blocks all data", "Is always off"], 1, "Client-server model of the web.", "Computer & ICT", "Networks", 1),
Q("Fibre-optic cables carry data as:", ["Electric pulses only", "Pulses of light — very fast & high capacity", "Sound", "Air"], 1, "Total internal reflection inside glass fibres.", "Computer & ICT", "Networks", 2),

// ── Balance of Payments & Trade ──
Q("Balance of Payments (BoP) records:", ["Only exports", "All economic transactions of a country with the rest of the world", "Only imports", "Tax revenue"], 1, "Current + capital/financial accounts.", "Economy (অর্থনীতি)", "External Sector", 2),
Q("Trade deficit means:", ["Exports > imports", "Value of imports exceeds exports (goods)", "No trade", "Budget surplus"], 1, "India usually runs merchandise trade deficit, services surplus.", "Economy (অর্থনীতি)", "External Sector", 1),
Q("Remittances from NRIs count in BoP as:", ["Capital import", "Current account inflows (invisible receipts)", "Loans", "FDI"], 1, "India is world's top remittance receiver.", "Economy (অর্থনীতি)", "External Sector", 2),
Q("FDI differs from FPI because FDI:", ["Buys shares for a day", "Brings lasting control/management interest (factories)", "Is a loan", "Is remittance"], 1, "FPI = portfolio (hot money); FDI = long-term stake.", "Economy (অর্থনীতি)", "External Sector", 2),
Q("If rupee depreciates, Indian exports generally become:", ["Costlier abroad", "Cheaper abroad (more competitive)", "Banned", "Unchanged"], 1, "But imports (oil) cost more — inflation pressure.", "Economy (অর্থনীতি)", "External Sector", 2),
Q("India's forex reserves are held & managed by:", ["SEBI", "RBI", "SBI alone", "Finance Ministry vault"], 1, "RBI custodian of reserves (dollars, gold, SDR).", "Economy (অর্থনীতি)", "External Sector", 1),
Q("'Current Account Deficit' (CAD) as % of GDP is watched because high CAD means:", ["Excess savings", "Country spends more abroad than it earns — external vulnerability", "More exports", "Low imports always good"], 1, "Sustainable CAD ~2-2.5% of GDP considered safe zone.", "Economy (অর্থনীতি)", "External Sector", 3),
Q("WTO (1995) replaced:", ["IMF", "GATT (1948 trade agreement)", "World Bank", "UNCTAD"], 1, "WTO HQ Geneva — global trade rules body.", "Economy (অর্থনীতি)", "External Sector", 3),

// ── Ashapurna Devi ──
Q("'প্রথম প্রতিশ্রুতি' উপন্যাসের লেখিকা:", ["মহাশ্বেতা দেবী", "আশাপূর্ণা দেবী", "আশালতা সিংহ", "লীলা মজুমদার"], 1, "সত্যবতী-নবকুমার — ত্রয়ীর প্রথম খণ্ড।", "Bengali (বাংলা)", "Ashapurna Devi", 1),
Q("আশাপূর্ণা দেবীর বিখ্যাত ত্রয়ী (trilogy):", ["প্রথম প্রতিশ্রুতি–সুবর্ণলতা–বকুলকথা", "শ্রীকান্ত ত্রয়ী", "অপু ত্রয়ী", "ফেলুদা ত্রয়ী"], 0, "তিন প্রজন্মের নারী-জাগরণের মহাকাব্যিক ধারা।", "Bengali (বাংলা)", "Ashapurna Devi", 2),
Q("আশাপূর্ণা দেবী জ্ঞানপীঠ পান (1976) কোন রচনার স্বীকৃতিতে মূলত?", ["প্রথম প্রতিশ্রুতি", "কলকাতার গলি", "শিশুসাহিত্য", "কবিতা"], 0, "তিনি জ্ঞানপীঠ-প্রাপ্তদের মধ্যে অগ্রগণ্য বাঙালি লেখিকা।", "Bengali (বাংলা)", "Ashapurna Devi", 2),
Q("তাঁর লেখার কেন্দ্রীয় বিষয়:", ["যুদ্ধ", "মধ্যবিত্ত পরিবারে নারীর অন্তর্দ্বন্দ্ব ও আত্মপ্রতিষ্ঠা", "অভিযান", "রাজনীতি শুধু"], 1, "ঘরের চার দেয়ালেই তাঁর বিপ্লবের মঞ্চ।", "Bengali (বাংলা)", "Ashapurna Devi", 1),
Q("'সুবর্ণলতা' চরিত্রটি সত্যবতীর:", ["বোন", "মেয়ে (দ্বিতীয় প্রজন্ম)", "মা", "শাশুড়ি"], 1, "সত্যবতী → সুবর্ণলতা → বকুল — প্রজন্ম-শৃঙ্খল।", "Bengali (বাংলা)", "Ashapurna Devi", 3),
Q("আশাপূর্ণা প্রথম জীবনে লিখতেন প্রধানত:", ["শিশু-কিশোর সাহিত্য", "উপন্যাস", "নাটক", "প্রবন্ধ"], 0, "শিশুসাহিত্য থেকে ধীরে বড়দের কথাসাহিত্যে।", "Bengali (বাংলা)", "Ashapurna Devi", 3),
Q("তাঁর গল্প 'পত্নী ও প্রেয়সী' বিখ্যাত কারণ:", ["ভূতের গল্প", "একই নারীর দ্বৈত ভূমিকার মনস্তাত্ত্বিক টানাপোড়েন", "ভ্রমণ", "হাস্য"], 1, "সম্পর্কের জটিল মনোবিজ্ঞানে তিনি সিদ্ধহস্ত।", "Bengali (বাংলা)", "Ashapurna Devi", 3),
Q("'বকুলকথা' ত্রয়ীর শেষ খণ্ডে নারী:", ["হার মানে", "আত্মনির্ভর পেশাজীবী রূপে প্রতিষ্ঠিত হয়", "সন্ন্যাস নেয়", "বিদেশ যায় শুধু"], 1, "বকুল — আধুনিক স্বাধীন নারীর প্রতীক।", "Bengali (বাংলা)", "Ashapurna Devi", 2),

// ── Upasarg & Pratyay ──
Q("'अध्ययन' शब्द में उपसर्ग है:", ["अधि (अधि+अयन)", "अ", "यन", "अध"], 0, "अधि उपसर्ग — ऊपर/विशेष अर्थ में।", "Hindi / हिन्दी", "उपसर्ग-प्रत्यय", 1),
Q("'लेखक' में प्रत्यय:", ["क", "अक (लिख्+अक → लेखक)", "खक", "क प्रत्यय मूल"], 1, "कृत् प्रत्यय 'अक' कर्ता अर्थ में।", "Hindi / हिन्दी", "उपसर्ग-प्रत्यय", 2),
Q("'प्रहार' का उपसर्ग + मूल:", ["प्र + हार", "प्रह + आर", "प + रहार", "प्रा + हर"], 0, "प्र उपसर्ग तीव्रता दर्शाता है।", "Hindi / हिन्दी", "उपसर्ग-प्रत्यय", 1),
Q("'बचपन' में प्रत्यय:", ["पन (बालकपन जैसे भाववाचक)", "चपन", "अपन", "न"], 0, "पन तद्धित प्रत्यय अवस्था बताता है।", "Hindi / हिन्दी", "उपसर्ग-प्रत्यय", 1),
Q("'निरोग' में उपसर्ग:", ["नि (निर्)", "रो", "ग", "निरो"], 0, "निर्/निः उपसर्ग — निषेध/रहित अर्थ (निर्+रोग)।", "Hindi / हिन्दी", "उपसर्ग-प्रत्यय", 2),
Q("'दुकानदार' में प्रत्यय:", ["दार (फारसी तद्धित)", "कान", "दार मूल शब्द", "अदार"], 0, "दार — धारण करने वाला।", "Hindi / हिन्दी", "उपसर्ग-प्रत्यय", 2),
Q("'सफल' का उपसर्ग:", ["स (सह/सहित)", "फल उपसर्ग", "अ", "सफ"], 0, "स + फल = फल सहित।", "Hindi / हिन्दी", "उपसर्ग-प्रत्यय", 1),
Q("'पढ़ाई' शब्द बना है:", ["पढ़ + आई (भाववाचक प्रत्यय)", "पढ़ा + ई केवल संज्ञा अंत", "उपसर्ग से", "समास से"], 0, "आई प्रत्यय क्रिया से भाववाचक संज्ञा बनाता है।", "Hindi / हिन्दी", "उपसर्ग-प्रत्यय", 2),
];
