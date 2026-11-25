// Apexia Step 74 — Content Batch 48: ratio advanced / alphabet test / prepositions / WB sanctuaries / Indus Valley / Election Commission / circuits / railways / learning theories / password safety / inflation index / Sarat Chandra / Bhakti poets. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch47Questions: BankQ[] = [
// ── Ratio & Proportion Advanced ──
Q("If A:B = 2:3 and B:C = 4:5, then A:C =", ["8:15", "2:5", "6:5", "8:9"], 0, "A:B:C = 8:12:15 → A:C = 8:15.", "Maths", "Ratio Advanced", 2),
Q("₹1,200 divided in ratio 2:3:7. Largest share?", ["₹700", "₹600", "₹840", "₹500"], 0, "12 parts; 7/12×1200 = ₹700.", "Maths", "Ratio Advanced", 1),
Q("Ages of A & B are 4:5; after 5 years 5:6. Present age of A?", ["20 y", "25 y", "16 y", "24 y"], 0, "4x+5 over 5x+5 = 5/6 → 24x+30=25x+25 → x=5; A=20.", "Maths", "Ratio Advanced", 3),
Q("Two numbers in ratio 3:5; adding 10 to each makes 5:7. Numbers?", ["15, 25", "12, 20", "9, 15", "18, 30"], 0, "(3x+10)/(5x+10)=5/7 → 21x+70=25x+50 → x=5.", "Maths", "Ratio Advanced", 3),
Q("If x/2 = y/3 = z/5 and x+y+z = 50, z =", ["20", "25", "15", "30"], 1, "Parts 2+3+5=10; z = 5/10×50 = 25.", "Maths", "Ratio Advanced", 2),
  Q("Mixture: 60 L milk-water 3:1. Add how much water to make it 3:2?", ["5 L", "10 L", "15 L", "20 L"], 2, "Milk = 45 L stays fixed. For 3:2, water = (2/3)×45 = 30 L. Present water 15 L, so add 15 L.", "Maths", "Mixture", 3),
  Q("Incomes of A & B are in ratio 5:4, expenditures 3:2, and both save ₹800. Income of A?", ["₹3,000", "₹2,000", "₹4,000", "₹1,600"], 1, "Let incomes 5x,4x & spends 3y,2y: 5x−3y=800 and 4x−2y=800. Solving gives x=400, so A earns 5x = ₹2,000.", "Maths", "Ratio Advanced", 3),
Q("a:b = 3:4, b:c = 8:9 → a:b:c =", ["3:4:9", "6:8:9", "8:12:9", "3:8:9"], 1, "Make b=8: a:b=6:8; join 6:8:9.", "Maths", "Ratio Advanced", 2),

// ── Alphabet Test & Word Formation ──
Q("Which word can be formed from 'ENVIRONMENT'?", ["MENTOR", "ENTER", "Both MENTOR and ENTER", "TRAIN"], 2, "MENTOR & ENTER use only ENVIRONMENT's letters within counts; TRAIN needs A.", "Reasoning (বুদ্ধিমত্তা)", "Word Formation", 2),
  Q("If the letters of DELHI are arranged alphabetically, which letter is 3rd?", ["H", "I", "L", "E"], 0, "Alphabetical order: D-E-H-I-L; the 3rd letter is H.", "Reasoning (বুদ্ধিমত্তা)", "Alphabet Test", 2),
Q("In the alphabet series, which letter is 7th to the right of the 10th from left?", ["Q", "R", "P", "S"], 0, "10+7 = 17th = Q.", "Reasoning (বুদ্ধিমত্তা)", "Alphabet Test", 1),
Q("If A=1, B=2... 'CAT' sums to:", ["24", "27", "26", "25"], 0, "3+1+20 = 24.", "Reasoning (বুদ্ধিমত্তা)", "Alphabet Test", 1),
Q("Reverse alphabet: position of letter 'S' from the right end (Z=1st from right)?", ["8th", "7th", "19th", "12th"], 0, "S is 19th from left; from right 27−19 = 8th.", "Reasoning (বুদ্ধিমত্তা)", "Alphabet Test", 2),
Q("Which pair has letters with equal gaps as in alphabet: skip pattern 'PRT' type? Choose the series with +2 steps:", ["ACE", "ABD", "ACD", "ABC"], 0, "A-C-E steps +2,+2.", "Reasoning (বুদ্ধিমত্তা)", "Alphabet Test", 1),
  Q("Which word CANNOT be formed from the letters of EXTRAORDINARY?", ["TRADE", "DAWN", "TAXI", "EXTRA"], 1, "DAWN needs the letter W, which EXTRAORDINARY does not contain.", "Reasoning (বুদ্ধিমত্তা)", "Word Formation", 3),
Q("If all vowels (A, E, I, O, U) are removed from the English alphabet, the 5th remaining letter is:", ["F", "G", "H", "J"], 1, "Consonants in order: B(1) C(2) D(3) F(4) G(5).", "Reasoning (বুদ্ধিমত্তা)", "Alphabet Test", 2),

// ── Prepositions Advanced ──
Q("She has been suffering ___ fever since Monday.", ["with", "from", "by", "of"], 1, "Suffer from an illness.", "English", "Prepositions", 1),
Q("He insisted ___ going with us.", ["for", "on", "to", "upon going only"], 1, "Insist on + verb-ing.", "English", "Prepositions", 1),
Q("The teacher was angry ___ my rude answer (at/about choice): 'angry ___ the behaviour'.", ["at", "with me but at the behaviour", "upon", "over only"], 1, "Angry with a person, angry at a thing.", "English", "Prepositions", 2),
Q("She is proficient ___ Bengali and good ___ mathematics.", ["in; at", "at; in", "with; for", "of; of"], 0, "Proficient in (subject/language); good at (skill).", "English", "Prepositions", 2),
Q("He died ___ malaria but his brother died ___ an accident — fill both:", ["of; in (die of disease, die in accident)", "from; by only", "with; with", "by; of"], 0, "Die of (disease/hunger), die in (accident/war), die by (sword/violence).", "English", "Prepositions", 3),
Q("'He is blind ___ one eye and blind ___ his son's faults' — correct pair:", ["in; to", "of; for", "with; at", "by; on"], 0, "Blind in one eye (physical), blind to (faults).", "English", "Prepositions", 3),
Q("We travelled ___ bus but went to the village ___ foot.", ["by; on", "in; by", "with; by", "on; in"], 0, "By bus/train; on foot — classic exception.", "English", "Prepositions", 1),
Q("'She is married ___ a doctor and addicted ___ gambling' — pair:", ["with; for", "to; to", "by; in", "to; with"], 1, "Married to; addicted to.", "English", "Prepositions", 2),

// ── WB Wildlife Sanctuaries ──
Q("Sundarban was declared a UNESCO World Heritage Site in:", ["1984", "1987", "1992", "1973"], 1, "Sundarbans National Park — UNESCO 1987; Ramsar 2019.", "West Bengal GK", "Sanctuaries", 2),
Q("Buxa Tiger Reserve is located in:", ["Alipurduar district", "Darjeeling town", "Purulia", "Bankura"], 0, "Buxa (Alipurduar) — Bhutan border forests.", "West Bengal GK", "Sanctuaries", 1),
Q("Bethuadahari Wildlife Sanctuary (Nadia) is known for:", ["Tigers", "Deer (chital) & rich birdlife near NH-12", "Rhinos", "Elephants only"], 1, "Bethuadahari — spotted deer & pythons, popular student-trip site.", "West Bengal GK", "Sanctuaries", 3),
Q("Chapramari & Gorumara landscapes protect mainly:", ["Lions", "Elephants, gaur & rhino in Dooars", "Flamingos", "Snow leopards"], 1, "Dooars foothills — elephant corridors along rivers.", "West Bengal GK", "Sanctuaries", 2),
Q("Sundarbans' swimming tiger conservation began with Project Tiger in:", ["1973 (among first 9 reserves)", "1985", "2001", "1965"], 0, "Sundarban among the original Project Tiger reserves (1973).", "West Bengal GK", "Sanctuaries", 2),
Q("Lothian Island & Haliday Island sanctuaries lie in:", ["Dooars", "Sundarbans delta", "Darjeeling hills", "Rarh plain"], 1, "Deltaic sanctuaries of South 24 Parganas.", "West Bengal GK", "Sanctuaries", 3),
Q("Raiganj (Kulik) Bird Sanctuary in Uttar Dinajpur is famous for:", ["Asian openbill storks — among Asia's large heronries", "Penguins", "Peacocks only", "Cranes of Siberia only"], 0, "Kulik river sanctuary — huge openbill nesting colony.", "West Bengal GK", "Sanctuaries", 3),
Q("Singalila National Park shares border with:", ["Bhutan", "Nepal (Kanchenjunga views, red panda)", "Bangladesh", "Sikkim only"], 1, "Singalila ridge on Nepal border — red panda & rhododendrons.", "West Bengal GK", "Sanctuaries", 2),

// ── Indus Valley Civilisation ──
Q("The Great Bath is found at:", ["Harappa", "Mohenjo-daro", "Lothal", "Kalibangan"], 1, "Mohenjo-daro's Great Bath — ritual bathing, bitumen waterproofing.", "History (ভারতের ইতিহাস)", "Indus Valley", 1),
Q("Lothal (Gujarat) is famous for its:", ["Stupa", "Dockyard (port)", "Observatory", "Fort palace"], 1, "World's early dockyard — maritime trade with Mesopotamia.", "History (ভারতের ইতিহাস)", "Indus Valley", 1),
Q("Indus script is mainly:", ["Alphabetic fully read", "Pictographic & still undeciphered", "Brahmi", "Kharoshthi"], 1, "Short seal inscriptions; no Rosetta-like key yet.", "History (ভারতের ইতিহাস)", "Indus Valley", 2),
Q("Which animal is ABSENT on Indus seals commonly?", ["Bull", "Horse (not clearly depicted)", "Elephant", "Unicorn motif"], 1, "The 'unicorn' bull dominates; horse evidence is debated/absent.", "History (ভারতের ইতিহাস)", "Indus Valley", 3),
Q("Dholavira (Gujarat, UNESCO 2021) is remarkable for:", ["Iron tools", "Water reservoirs & stone architecture in 3-part city", "Cave paintings", "Buddhist vihara"], 1, "Dholavira — sophisticated rainwater harvesting.", "History (ভারতের ইতিহাস)", "Indus Valley", 2),
Q("Indus people were the earliest known growers of:", ["Tea", "Cotton (called 'Sindon' by Greeks)", "Coffee", "Rubber"], 1, "Cotton cultivation in Indus region amazed the Greek world.", "History (ভারতের ইতিহাস)", "Indus Valley", 2),
Q("The standardised Indus weight system followed ratio:", ["1:2:4:8:16 (binary-decimal progression)", "Only decimal", "Random", "1:3:9"], 0, "Chert weights in doubling series — remarkable uniformity.", "History (ভারতের ইতিহাস)", "Indus Valley", 3),
Q("Rakhigarhi, among the largest Indus sites, is in present:", ["Punjab (Pakistan)", "Haryana", "Rajasthan", "Sindh"], 1, "Rakhigarhi (Hissar, Haryana) — one of the biggest Harappan cities.", "History (ভারতের ইতিহাস)", "Indus Valley", 2),

// ── Election Commission ──
Q("Elections to Parliament & State Legislatures are conducted by ECI under Article:", ["324", "326", "356", "368"], 0, "Art 324 — superintendence, direction & control of elections.", "Polity (সংবিধান)", "Election Commission", 1),
Q("The Chief Election Commissioner can be removed like:", ["A minister by PM", "A Supreme Court judge (impeachment process)", "Governor", "Speaker"], 1, "Same manner/grounds as an SC judge — independence shield.", "Polity (সংবিধান)", "Election Commission", 2),
Q("Universal adult franchise (18+) came via which amendment (from 21)?", ["61st (1988)", "42nd", "52nd", "73rd"], 0, "61st Amendment lowered voting age to 18.", "Polity (সংবিধান)", "Election Commission", 1),
Q("EVMs were first used on a large scale in India in:", ["1982 Kerala by-election (limited)", "1977 general", "1952", "2014"], 0, "1982 Parur by-election pilot; nationwide LS use 2004.", "Polity (সংবিধান)", "Election Commission", 3),
Q("NOTA option on EVMs was introduced after Supreme Court direction in:", ["2013", "2009", "2019", "2004"], 0, "PUCL v. Union of India (2013) — 'None of the Above'.", "Polity (সংবিধান)", "Election Commission", 2),
Q("State Election Commissions conduct elections to:", ["Lok Sabha", "Panchayats & Municipalities (Art 243K)", "Rajya Sabha", "Assemblies"], 1, "SEC under 73rd/74th Amendments.", "Polity (সংবিধান)", "Election Commission", 2),
Q("The Model Code of Conduct comes into force:", ["On polling day", "From announcement of election schedule", "After results", "Never legally"], 1, "MCC applies from ECI's schedule announcement till process ends.", "Polity (সংবিধান)", "Election Commission", 2),
Q("Anti-defection provisions are in Schedule:", ["8th", "10th (52nd Amendment 1985)", "7th", "12th"], 1, "Tenth Schedule — disqualification for defection.", "Polity (সংবিধান)", "Election Commission", 1),

// ── Electricity: Circuits ──
Q("Ohm's law is:", ["V = IR", "P = VI only", "I = VR", "R = VI"], 0, "Voltage = current × resistance.", "Science (বিজ্ঞান)", "Electric Circuits", 1),
Q("Resistors 2Ω & 4Ω in series across 12 V draw current:", ["3 A", "2 A", "6 A", "1 A"], 1, "Total 6Ω; I = 12/6 = 2 A.", "Science (বিজ্ঞান)", "Electric Circuits", 2),
Q("Same 2Ω & 4Ω in parallel have equivalent resistance:", ["6 Ω", "1.33 Ω", "3 Ω", "0.75 Ω"], 1, "1/R = 1/2+1/4 = 3/4 → R = 1.33 Ω.", "Science (বিজ্ঞান)", "Electric Circuits", 2),
Q("A 100 W bulb used 10 hours consumes units (kWh):", ["1 unit", "10 units", "0.1 unit", "100 units"], 0, "100×10 = 1000 Wh = 1 kWh = 1 'unit'.", "Science (বিজ্ঞান)", "Electric Circuits", 1),
Q("Household circuits connect appliances in parallel because:", ["Less wire", "Each gets full voltage & works independently", "More resistance", "Cheaper bulbs"], 1, "Series would dim all & one failure stops everything.", "Science (বিজ্ঞান)", "Electric Circuits", 1),
Q("Fuse wire is made of material with:", ["High melting point", "Low melting point & high resistance", "Copper purity", "Iron strength"], 1, "Melts first on overload — protects wiring.", "Science (বিজ্ঞান)", "Electric Circuits", 2),
Q("Electric power formula connecting V, I:", ["P = V/I", "P = V × I", "P = I/V", "P = V + I"], 1, "P = VI = I²R = V²/R.", "Science (বিজ্ঞান)", "Electric Circuits", 1),
Q("AC supply in Indian homes is:", ["220 V, 50 Hz", "110 V, 60 Hz", "440 V, 50 Hz", "220 V, 100 Hz"], 0, "India: ~230 V nominal, 50 Hz frequency.", "Science (বিজ্ঞান)", "Electric Circuits", 2),

// ── Indian Railways ──
Q("India's first train ran in 1853 between:", ["Delhi-Agra", "Bombay–Thane (34 km)", "Howrah-Hooghly", "Madras-Arcot"], 1, "16 April 1853, Bori Bunder to Thane.", "General Knowledge", "Indian Railways", 1),
Q("Kolkata Metro (1984) was India's:", ["Second metro", "First underground metro railway", "First monorail", "First bullet train"], 1, "Dum Dum–Tollygunge era began India's metro age.", "General Knowledge", "Indian Railways", 1),
Q("The headquarters of Eastern Railway is:", ["Delhi", "Kolkata (Fairlie Place)", "Howrah town only", "Patna"], 1, "Eastern Railway HQ at Kolkata; South Eastern Railway also Kolkata (Garden Reach).", "General Knowledge", "Indian Railways", 2),
Q("Vande Bharat Express was first flagged off in 2019 on route:", ["Mumbai-Ahmedabad", "Delhi–Varanasi", "Chennai-Bengaluru", "Howrah-Delhi"], 1, "Train 18 → Vande Bharat, Delhi–Varanasi inaugural.", "General Knowledge", "Indian Railways", 2),
Q("India's longest rail tunnel (Pir Panjal, 11.2 km) links Kashmir via:", ["Chennai line", "Banihal–Qazigund (J&K)", "Konkan line", "Northeast line"], 1, "Pir Panjal tunnel on the Jammu–Baramulla line.", "General Knowledge", "Indian Railways", 3),
Q("Railway engines run factories: Chittaranjan Locomotive Works is in:", ["West Bengal", "Punjab", "Tamil Nadu", "UP"], 0, "CLW Chittaranjan (WB) — electric locomotives since 1950.", "General Knowledge", "Indian Railways", 2),
Q("'Vistadome' coaches are known for:", ["Sleeper berths", "Glass roofs/large windows for scenic routes", "Goods storage", "Double decker seats"], 1, "Tourist scenic coaches (e.g., hill & coastal routes).", "General Knowledge", "Indian Railways", 2),
Q("The station code system: 'HWH' stands for:", ["Howrah Junction", "Haridwar", "Hubli", "Hyderabad"], 0, "HWH = Howrah, SDAH = Sealdah, KOAA = Kolkata.", "General Knowledge", "Indian Railways", 1),

// ── Learning Theories ──
Q("Pavlov's classical conditioning was demonstrated with:", ["Cats in puzzle box", "Dogs salivating to a bell", "Rats in maze", "Pigeons pecking"], 1, "Bell + food → bell alone triggers saliva.", "Pedagogy (शिक्षाशास्त्र)", "Learning Theories", 1),
Q("Skinner's operant conditioning emphasises:", ["Insight", "Reinforcement (reward) shaping behaviour", "Imitation", "Maturation"], 1, "Consequences strengthen/weaken behaviour.", "Pedagogy (शिक्षाशास्त्र)", "Learning Theories", 1),
Q("Thorndike's 'Law of Effect' says responses followed by satisfaction are:", ["Forgotten", "Strengthened (stamped in)", "Punished", "Transferred"], 1, "Law of Effect + Exercise + Readiness.", "Pedagogy (शिक्षाशास्त्र)", "Learning Theories", 2),
Q("Kohler's insight learning was shown with:", ["Chimpanzee Sultan joining sticks to reach bananas", "Dog & bell", "Rat lever", "Child & mirror"], 0, "Sudden 'aha' solution — Gestalt psychology.", "Pedagogy (शिक्षाशास्त्र)", "Learning Theories", 2),
Q("Bandura's social learning stresses:", ["Only reward", "Observation & imitation (Bobo doll)", "Only practice", "Heredity"], 1, "Children copy models — teachers are models!", "Pedagogy (शिक्षाशास्त्र)", "Learning Theories", 2),
Q("Negative reinforcement differs from punishment because it:", ["Hurts the child", "Removes an unpleasant thing to increase behaviour", "Removes rewards", "Ignores behaviour"], 1, "Removing nagging when homework done = negative reinforcement (increases behaviour).", "Pedagogy (शिक्षाशास्त्र)", "Learning Theories", 3),
Q("'Trial and error' learning is associated with:", ["Thorndike (cats escaping puzzle box)", "Pavlov", "Vygotsky", "Bruner"], 0, "Thorndike's cats gradually learned by random attempts.", "Pedagogy (शिक्षाशास्त्र)", "Learning Theories", 1),
Q("A child learns to say 'please' after seeing elders appreciated for it. This is:", ["Classical conditioning", "Observational (vicarious) learning", "Insight", "Maturation"], 1, "Bandura — learning by watching consequences to others.", "Pedagogy (शिक्षाशास्त्र)", "Learning Theories", 3),

// ── Password & Account Safety ──
Q("A strong password should ideally:", ["Be your birthdate", "Be long (12+), unique per site, with mixed characters", "Be 'password123'", "Be same everywhere"], 1, "Length + uniqueness beat complexity tricks peddled by myths.", "Computer & ICT", "Account Safety", 1),
Q("'2FA/OTP' adds safety because a thief also needs:", ["Your name", "Your phone/second factor", "Your address", "Internet speed"], 1, "Two-factor: something you know + something you have.", "Computer & ICT", "Account Safety", 1),
Q("You get SMS: 'Your account will close — click link & enter OTP.' This is:", ["Bank policy", "Phishing — banks never ask OTP/PIN via links", "A prize", "Software update"], 1, "Never click; call the bank's official number yourself.", "Computer & ICT", "Account Safety", 1),
Q("Public Wi-Fi in a café is risky for banking because:", ["Slow speed", "Others may intercept data; attackers create fake hotspots", "It uses battery", "It needs password"], 1, "Use mobile data/VPN for sensitive work.", "Computer & ICT", "Account Safety", 2),
Q("Password manager apps help by:", ["Sharing passwords", "Storing unique strong passwords encrypted in one vault", "Deleting accounts", "Typing loudly"], 1, "One master password remembers all others.", "Computer & ICT", "Account Safety", 2),
Q("'SIM swap fraud' lets criminals:", ["Buy cheap SIMs", "Get your number on their SIM & receive your OTPs", "Swap phones legally", "Port for free"], 1, "Keep SIM PIN & alert the bank if signal suddenly dies.", "Computer & ICT", "Account Safety", 3),
Q("The safest way to reach your bank site:", ["Click WhatsApp link", "Type official address/bookmark or use official app", "Google first ad", "Friend's link"], 1, "Look-alike sites steal logins.", "Computer & ICT", "Account Safety", 1),
Q("If your email is hacked, FIRST action:", ["Ignore", "Change password + enable 2FA + check recovery settings", "Delete all mails", "Create memes"], 1, "Email = master key to password resets everywhere.", "Computer & ICT", "Account Safety", 2),

// ── Inflation & Price Indices ──
Q("Inflation means:", ["Rise in one item's price", "General & sustained rise in price level", "Fall in prices", "Rise in income"], 1, "Purchasing power of money falls.", "Economy (অর্থনীতি)", "Inflation", 1),
Q("India's retail inflation is measured by:", ["WPI", "CPI (Consumer Price Index)", "GDP deflator only", "Sensex"], 1, "RBI targets CPI (headline) at 4% ±2%.", "Economy (অর্থনীতি)", "Inflation", 2),
Q("WPI differs from CPI because WPI:", ["Includes services fully", "Tracks wholesale goods prices, no services", "Is for rural only", "Measures wages"], 1, "WPI = goods at wholesale; CPI = retail basket incl. services.", "Economy (অর্থনীতি)", "Inflation", 2),
Q("If inflation is 6% and your savings earn 4%, your real return is:", ["10%", "−2% (approx.)", "2% guaranteed by RBI", "6%"], 1, "Real ≈ nominal − inflation.", "Economy (অর্থনীতি)", "Inflation", 2),
Q("'Deflation' is dangerous because:", ["Prices rise fast", "Falling prices delay spending, shrink demand & jobs", "Exports rise always", "Money becomes worthless"], 1, "Opposite trap — depression spiral.", "Economy (অর্থনীতি)", "Inflation", 3),
Q("RBI fights high inflation mainly by:", ["Cutting repo rate", "Raising repo rate (costlier loans)", "Printing more notes", "Banning imports"], 1, "Dear money policy cools demand.", "Economy (অর্থনীতি)", "Inflation", 1),
Q("'Stagflation' combines:", ["Growth + low prices", "Stagnation + inflation", "Boom + deflation", "Exports + jobs"], 1, "Slow growth with rising prices — policymaker's nightmare.", "Economy (অর্থনীতি)", "Inflation", 3),
Q("The base year for India's CPI series currently used (NSO) is:", ["2004-05", "2012", "2017", "2000"], 1, "CPI base 2012; WPI base 2011-12.", "Economy (অর্থনীতি)", "Inflation", 3),

// ── Sarat Chandra Chattopadhyay ──
Q("'দেবদাস' এর রচয়িতা:", ["বঙ্কিমচন্দ্র", "শরৎচন্দ্র চট্টোপাধ্যায়", "রবীন্দ্রনাথ", "বিভূতিভূষণ"], 1, "দেবদাস-পার্বতী-চন্দ্রমুখী — শরৎচন্দ্রের অমর ত্রিভুজ।", "Bengali (বাংলা)", "Sarat Chandra", 1),
Q("'শ্রীকান্ত' কোন ধরনের রচনা?", ["আত্মজৈবনিক উপন্যাস (৪ খণ্ড)", "নাটক", "কাব্য", "প্রবন্ধ"], 0, "শ্রীকান্ত-ইন্দ্রনাথ-রাজলক্ষ্মী — ভ্রাম্যমাণ জীবনদর্শন।", "Bengali (বাংলা)", "Sarat Chandra", 1),
Q("শরৎচন্দ্রের কোন উপন্যাসে মহেশ গরুর করুণ কাহিনি?", ["গৃহদাহ", "ছোটগল্প 'মহেশ' — গফুর ও তার গরু মহেশ", "পল্লীসমাজ", "বিপ্রদাস"], 1, "'মহেশ' ছোটগল্প — দারিদ্র্য ও মানবিকতার শিখর।", "Bengali (বাংলা)", "Sarat Chandra", 2),
Q("'পথের দাবী' (1926) ব্রিটিশ আমলে নিষিদ্ধ হয়েছিল কারণ:", ["ভাষা কঠিন", "বিপ্লবী সংগঠন ও সব্যসাচী চরিত্রের জন্য", "দাম বেশি", "ছাপা খারাপ"], 1, "সব্যসাচী — স্বদেশী বিপ্লবের আদর্শ চরিত্র।", "Bengali (বাংলা)", "Sarat Chandra", 2),
Q("'চরিত্রহীন', 'গৃহদাহ', 'দেনাপাওনা' — লেখক:", ["শরৎচন্দ্র", "তারাশঙ্কর", "মানিক", "সুনীল"], 0, "নারী-মন ও সমাজ-দ্বন্দ্বের সূক্ষ্ম চিত্রণে শরৎ অতুলনীয়।", "Bengali (বাংলা)", "Sarat Chandra", 1),
Q("শরৎচন্দ্রের ছদ্মনাম ছিল:", ["বনফুল", "অনিলা দেবী (নারীর মূল্য প্রবন্ধে)", "যুবনাশ্ব", "কালকূট"], 1, "'নারীর মূল্য' তিনি অনিলা দেবী ছদ্মনামে লেখেন।", "Bengali (বাংলা)", "Sarat Chandra", 3),
Q("'শেষ প্রশ্ন' উপন্যাসে কমল চরিত্রটি প্রশ্ন তোলে:", ["জমিদারি নিয়ে", "নারীর স্বাধীনতা ও সমাজ-নীতি নিয়ে", "ধর্ম নিয়ে", "যুদ্ধ নিয়ে"], 1, "কমল — শরৎচন্দ্রের সবচেয়ে বিতর্কিত নারী চরিত্র।", "Bengali (বাংলা)", "Sarat Chandra", 3),
Q("শরৎচন্দ্রকে জনপ্রিয়তায় বলা হয়:", ["কথাশিল্পী / অপরাজেয় কথাশিল্পী", "কবিগুরু", "সাহিত্য-সম্রাট", "যুগাবতার"], 0, "'অপরাজেয় কথাশিল্পী' — সর্বাধিক পঠিত বাঙালি কথাকার।", "Bengali (বাংলা)", "Sarat Chandra", 2),

// ── Bhakti Poets ──
Q("कबीर के गुरु माने जाते हैं:", ["रामानंद", "वल्लभाचार्य", "चैतन्य", "शंकराचार्य"], 0, "कबीर — संत परंपरा, 'बीजक' उनकी वाणी का संग्रह।", "Hindi / हिन्दी", "भक्ति कवि", 1),
Q("'रामचरितमानस' की भाषा है:", ["ब्रज", "अवधी", "खड़ी बोली", "मैथिली"], 1, "तुलसीदास ने अवधी में रामकथा लोकभाषा तक पहुँचाई (16वीं सदी)।", "Hindi / हिन्दी", "भक्ति कवि", 1),
Q("सूरदास किस धारा के कवि हैं?", ["ज्ञानमार्गी", "कृष्ण-भक्ति (सगुण) — सूरसागर", "नाथ पंथ", "सूफी केवल"], 1, "सूर — वात्सल्य रस के सम्राट, अष्टछाप कवि।", "Hindi / हिन्दी", "भक्ति कवि", 1),
Q("मीराबाई के पदों की भाषा मुख्यतः:", ["राजस्थानी (मारवाड़ी) मिश्रित ब्रज", "केवल संस्कृत", "केवल खड़ी बोली", "फारसी"], 0, "मीरा — कृष्ण-प्रेम की गायिका, 'पायो जी मैंने राम रतन धन पायो'।", "Hindi / हिन्दी", "भक्ति कवि", 2),
Q("'विनयपत्रिका' व 'कवितावली' के रचयिता:", ["सूरदास", "तुलसीदास", "कबीर", "जायसी"], 1, "तुलसी — मानस के अतिरिक्त विनयपत्रिका भक्ति-विनय का शिखर।", "Hindi / हिन्दी", "भक्ति कवि", 2),
Q("भक्ति काल को हिंदी साहित्य का कहा गया है:", ["वीरगाथा काल", "स्वर्ण युग", "रीति काल", "आधुनिक काल"], 1, "14वीं–17वीं सदी भक्ति-धारा — साहित्य का स्वर्ण युग।", "Hindi / हिन्दी", "भक्ति कवि", 2),
Q("कबीर की वाणी 'साखी, सबद, रमैनी' संकलित है:", ["सूरसागर में", "बीजक में", "मानस में", "पद्मावत में"], 1, "कबीरपंथ का प्रमुख ग्रंथ बीजक।", "Hindi / हिन्दी", "भक्ति कवि", 2),
Q("रैदास (रविदास) पेशे से थे:", ["राजा", "चमार (जूता बनाने वाले संत)", "व्यापारी", "सैनिक"], 1, "रैदास — 'मन चंगा तो कठौती में गंगा'; जाति-भेद पर प्रहार।", "Hindi / हिन्दी", "भक्ति कवि", 3),
];
