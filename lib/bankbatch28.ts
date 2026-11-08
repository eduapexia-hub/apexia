/* Apexia · Content Batch 29 — STEP 55. 104 ORIGINAL explained questions
   (13 sections ×8): time-speed-distance finale, seating logic, English
   synonyms-antonyms, WB forests & wildlife, Bengal Nawabs to Company,
   judiciary depth, light-electricity physics, India national GK, inclusive
   education, cyber safety, WB agriculture economy, Rabindranath works, Kabir. */
import type { BankQ } from "./questionbank";

const Q = (q: string, options: string[], answer: number, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ =>
  ({ q, options, answer, why, subject, topic, source: "Content Batch · Step 55", sourceType: "ORIGINAL", difficulty });

export const batch28Questions: BankQ[] = [
  /* ---------- Mathematics: Time-Speed-Distance (+8) ---------- */
  Q("Convert 72 km/h into m/s:", ["20 m/s", "25 m/s", "18 m/s", "15 m/s"], 0, "× 5/18: 72 × 5/18 = 20 m/s. Golden conversion!", "Mathematics", "Time-Speed-Distance", 1),
  Q("A train 180 m long running at 72 km/h crosses a pole in:", ["9 seconds", "12 seconds", "7.5 seconds", "15 seconds"], 0, "Speed 20 m/s; time = 180/20 = 9 s (pole = point, only train length).", "Mathematics", "Time-Speed-Distance", 2),
  Q("A train 200 m long at 90 km/h crosses a 300 m platform in:", ["20 seconds", "18 seconds", "25 seconds", "12 seconds"], 0, "Distance = 200 + 300 = 500 m; speed = 25 m/s; time = 20 s.", "Mathematics", "Time-Speed-Distance", 3),
  Q("A car travels 240 km in 4 hours. Its average speed:", ["60 km/h", "80 km/h", "40 km/h", "56 km/h"], 0, "240 ÷ 4 = 60 km/h.", "Mathematics", "Time-Speed-Distance", 1),
  Q("A journey's onward speed is 30 km/h and return 60 km/h (same road). Average speed for the round trip:", ["40 km/h", "45 km/h", "50 km/h", "36 km/h"], 0, "Harmonic shortcut: 2xy/(x+y) = 2×30×60/90 = 40 — NOT the simple average 45!", "Mathematics", "Time-Speed-Distance", 3),
  Q("A boat goes downstream at 12 km/h and upstream at 8 km/h. Speed of the stream:", ["2 km/h", "4 km/h", "10 km/h", "3 km/h"], 0, "Stream = (12 − 8)/2 = 2 km/h; boat in still water = 10 km/h.", "Mathematics", "Time-Speed-Distance", 3),
  Q("If speed increases by 25%, time taken (same distance) decreases by:", ["20%", "25%", "16.67%", "30%"], 0, "New speed = 1.25×, time = 1/1.25 = 0.8× → 20% less.", "Mathematics", "Time-Speed-Distance", 3),
  Q("Two cars start towards each other from towns 300 km apart at 40 & 60 km/h. They meet after:", ["3 hours", "5 hours", "2.5 hours", "4 hours"], 0, "Relative speed = 100 km/h; 300/100 = 3 hours.", "Mathematics", "Time-Speed-Distance", 2),

  /* ---------- Reasoning: Seating & Order (+8) ---------- */
  Q("Five friends sit in a row in this order from the left: D, A, B, C, E. Who sits at the rightmost end?", ["E", "C", "B", "A"], 0, "Read the row left to right — E is last, so E is rightmost.", "Reasoning", "Seating Arrangement", 1),
  Q("In a queue, Ravi is 10th from front and 15th from back. Total persons:", ["24", "25", "26", "14"], 0, "10 + 15 − 1 = 24 (Ravi counted twice).", "Reasoning", "Ranking", 2),
  Q("Six people (P, Q, R, S, T, U) sit around a circle facing the centre. P sits opposite S, Q is just right of P, R is just left of P, and T sits between R and S. Who sits opposite Q?", ["U", "S", "R", "T"], 0, "Place P, then Q and R beside P, S opposite P, T between R and S — the only seat left opposite Q is U's.", "Reasoning", "Seating Arrangement", 3),
  Q("If all people in a row face North, 'left of X' means which side from viewer's map view?", ["West side (person's own left)", "East", "Behind", "South"], 0, "Facing North, left hand points West.", "Reasoning", "Direction Sense", 1),
  Q("In a row of 40, Meena is 18th from left. Her position from right:", ["23rd", "22nd", "21st", "24th"], 0, "40 − 18 + 1 = 23rd from right.", "Reasoning", "Ranking", 2),
  Q("A sits between B and C in a row; B is left end. Order is:", ["B-A-C", "C-A-B", "A-B-C", "B-C-A"], 0, "Between = middle: B (end) – A – C.", "Reasoning", "Seating Arrangement", 1),
  Q("Statements: Some pens are books; no book is a chair. Conclusion 'some pens are chairs' is:", ["Does not follow", "Follows surely", "Opposite follows surely", "Both pens = chairs"], 0, "Pens-that-are-books can't be chairs; other pens unknown — conclusion not certain.", "Reasoning", "Syllogism", 3),
  Q("If every alternate person leaves a circle of 10 seated 1-10 (evens leave first round), who remains after first round?", ["Odds: 1,3,5,7,9", "Evens remain", "Only 10", "Only 1"], 0, "Removing evens leaves all odd-numbered seats.", "Reasoning", "Seating Arrangement", 2),

  /* ---------- English: Synonyms & Antonyms (+8) ---------- */
  Q("Synonym of 'TRANSPARENT':", ["Clear", "Opaque opposite", "Fragile", "Brief"], 0, "Transparent = allowing light/meaning through clearly.", "English", "Vocabulary", 1),
  Q("Antonym of 'EXPAND':", ["Contract", "Extend", "Enlarge", "Stretch"], 0, "Expand ↔ contract (also in physics: solids contract on cooling).", "English", "Vocabulary", 1),
  Q("Synonym of 'RELUCTANT':", ["Unwilling", "Eager opposite", "Ready", "Prompt"], 0, "Reluctant = hesitant, unwilling.", "English", "Vocabulary", 2),
  Q("Antonym of 'GENEROUS':", ["Stingy", "Kind same side", "Lavish same side", "Noble"], 0, "Generous ↔ stingy/miserly.", "English", "Vocabulary", 1),
  Q("'Vivid' is closest to:", ["Bright & clear", "Dull opposite", "Vague", "Weak"], 0, "Vivid = intense, lifelike (vivid colours/description).", "English", "Vocabulary", 2),
  Q("Antonym of 'INCLUDE':", ["Exclude", "Contain", "Comprise", "Involve"], 0, "Include ↔ exclude — the RTE/NCERT inclusion pair too.", "English", "Vocabulary", 1),
  Q("Synonym of 'INEVITABLE':", ["Unavoidable", "Optional", "Doubtful", "Preventable"], 0, "Inevitable = certain to happen.", "English", "Vocabulary", 2),
  Q("'Meagre' means:", ["Scanty / very little", "Plenty opposite", "Tasty", "Costly"], 0, "Meagre salary/supply = inadequate amount.", "English", "Vocabulary", 2),

  /* ---------- WB Geography: Forests & Wildlife (+8) ---------- */
  Q("Jaldapara National Park is famous for:", ["One-horned rhinoceros", "Only tigers of Sundarban type", "Red panda high hills", "Flamingos"], 0, "Jaldapara (Alipurduar) — rhinos on Torsa grasslands.", "Geography (WB)", "Forests & Wildlife", 2),
  Q("Gorumara National Park is primarily known for:", ["Indian rhinoceros & elephant corridors (Lataguri, Dooars)", "Snow leopard", "Lion", "Camel"], 0, "Gorumara, Dooars — rhino, elephant, bison (gaur).", "Geography (WB)", "Forests & Wildlife", 2),
  Q("The world's largest mangrove delta forest is:", ["Sundarbans", "Bhitarkanika Odisha smaller", "Pichavaram TN", "Godavari mangroves"], 0, "Sundarbans (India-Bangladesh) — UNESCO site, swimming tigers.", "Geography (WB)", "Forests & Wildlife", 1),
  Q("Singalila National Park is home to the endangered:", ["Red Panda", "Rhino plains animal", "Asiatic lion", "Hangul Kashmir"], 0, "Singalila ridge (Sandakphu) — red panda & high oak-rhododendron forest.", "Geography (WB)", "Forests & Wildlife", 2),
  Q("Raiganj Wildlife Sanctuary (Kulik) is famous as:", ["One of Asia's large open-bill stork heronries (bird sanctuary)", "Tiger reserve", "Rhino park", "Deer park only"], 0, "Kulik river island — thousands of Asian openbill storks breed yearly.", "Geography (WB)", "Forests & Wildlife", 3),
  Q("Buxa Tiger Reserve lies in which region?", ["Dooars (Alipurduar, Bhutan foothills)", "Sundarbans delta", "Rarh Bankura", "Darjeeling town"], 0, "Buxa fort country, Jayanti river — eastern Dooars.", "Geography (WB)", "Forests & Wildlife", 2),
  Q("Neora Valley National Park is in:", ["Kalimpong district (Himalayan forest)", "South 24 Parganas", "Purulia", "Medinipur coast"], 0, "Neora Valley — pristine Himalayan forest, red panda habitat.", "Geography (WB)", "Forests & Wildlife", 3),
  Q("'Project Tiger' in India was launched in:", ["1973 (first at Corbett)", "1983", "1992", "2006 Act year"], 0, "1973 — Sundarbans among the first nine reserves.", "Geography (WB)", "Forests & Wildlife", 2),

  /* ---------- History: Bengal Nawabs to Company (+8) ---------- */
  Q("The first Nawab to make Murshidabad Bengal's capital was:", ["Murshid Quli Khan", "Siraj-ud-Daulah last", "Alivardi Khan", "Mir Qasim shifted to Munger"], 0, "Murshid Quli Khan shifted capital Dhaka → Murshidabad (1704).", "History", "Bengal Nawabs", 2),
  Q("Siraj-ud-Daulah was defeated at Plassey mainly due to betrayal by:", ["Mir Jafar (his commander)", "Jagat Seth financed but not commander", "Robert Clive's own brother", "French general"], 0, "Mir Jafar's treachery (June 1757) — became Nawab as Company puppet.", "History", "Bengal Nawabs", 2),
  Q("The Battle of Buxar (1764) was fought against the combined forces of Mir Qasim, Shuja-ud-Daula and:", ["Shah Alam II (Mughal emperor)", "Tipu Sultan Mysore", "Ranjit Singh Punjab", "Nizam Hyderabad"], 0, "Buxar confirmed Company supremacy; Treaty of Allahabad followed (1765).", "History", "Bengal Nawabs", 3),
  Q("By the Treaty/Grant of 1765 the Company received from Shah Alam II:", ["Diwani of Bengal, Bihar & Orissa (revenue rights)", "Full sovereignty declared", "Delhi throne", "Karnataka"], 0, "Diwani 1765 — legal revenue collection; Dual Government began.", "History", "Bengal Nawabs", 3),
  Q("The Permanent Settlement of Bengal (1793) was introduced by:", ["Lord Cornwallis", "Warren Hastings earlier ryot trials", "Wellesley subsidiary", "Dalhousie lapse"], 0, "Zamindari settlement fixed revenue demand forever (1793).", "History", "Bengal Nawabs", 2),
  Q("The 'Dual Government' in Bengal (1765–72) meant:", ["Company took diwani revenue; Nawab kept nizamat (administration) on paper", "Two governors-general", "Joint Hindu-Muslim monarchy", "British-French shared rule"], 0, "Power without responsibility — abolished by Warren Hastings (1772).", "History", "Bengal Nawabs", 3),
  Q("Alivardi Khan seized Bengal's throne in 1740 after defeating:", ["Sarfaraz Khan at Giria", "Siraj his grandson", "Murshid Quli died 1727 succession", "Maratha Bargis invaded later"], 0, "Battle of Giria (1740) — Alivardi became Nawab; Bargi raids followed in his reign.", "History", "Bengal Nawabs", 3),
  Q("Black Hole tragedy (1756) is associated with which Nawab's capture of Calcutta?", ["Siraj-ud-Daulah", "Mir Qasim at Patna later", "Alivardi at his death year", "Shuja-ud-Din"], 0, "June 1756: Siraj took Fort William; the Black Hole incident became Clive's casus belli.", "History", "Bengal Nawabs", 2),

  /* ---------- Polity: Judiciary (+8) ---------- */
  Q("Total sanctioned strength of the Supreme Court of India (including CJI) is:", ["34", "31 old", "26 original-era", "30"], 0, "34 judges including the Chief Justice (since 2019).", "Polity (Indian)", "Judiciary", 2),
  Q("High Court judges are appointed by:", ["President of India", "Governor alone final", "Chief Minister", "District Collector"], 0, "President appoints after consultation (collegium process in practice).", "Polity (Indian)", "Judiciary", 2),
  Q("Judicial review in India flows mainly from:", ["Article 13 (laws violating FRs are void)", "Article 370 special old", "Article 356 emergency", "Tenth Schedule"], 0, "Art 13 + writ jurisdictions (32/226) empower courts to strike unconstitutional laws.", "Polity (Indian)", "Judiciary", 3),
  Q("PIL (Public Interest Litigation) allows:", ["Any public-spirited person to approach court for public causes", "Only the victim can ever file (relaxed by PIL)", "Only MPs", "Only government"], 0, "PIL diluted locus standi (Hussainara Khatoon, S.P. Gupta era).", "Polity (Indian)", "Judiciary", 2),
  Q("Lok Adalats mainly help in:", ["Speedy compromise-based settlement of disputes", "Criminal death sentences", "Making new laws", "Electing judges"], 0, "People's courts — settlement with consent, no court fee for pending cases.", "Polity (Indian)", "Judiciary", 2),
  Q("Contempt of Court power of Supreme Court is under:", ["Article 129", "Article 32 writs", "Article 226 HC", "Article 124 appointment"], 0, "SC is a court of record (Art 129); HCs under Art 215.", "Polity (Indian)", "Judiciary", 3),
  Q("The first woman Chief Justice of a High Court in India was:", ["Leila Seth", "Indu Malhotra", "Fathima Beevi", "Sujata Manohar"], 0, "Leila Seth, 1991; Fathima Beevi was first woman SC judge (1989) — classic pair-trap.", "Polity (Indian)", "Judiciary", 3),
  Q("Calcutta High Court was established in:", ["1862 (under Indian High Courts Act 1861)", "1774 Supreme Court at Calcutta earlier", "1950", "1916 Patna same act set"], 0, "1862 with Bombay & Madras — among India's oldest HCs (at Kolkata).", "Polity (Indian)", "Judiciary", 2),

  /* ---------- General Science: Light & Electricity (+8) ---------- */
  Q("Speed of light in vacuum is approximately:", ["3 × 10⁸ m/s", "3 × 10⁶ m/s", "340 m/s sound speed", "1500 m/s water sound"], 0, "c ≈ 3 lakh km/s — fastest known speed.", "General Science", "Light & Electricity", 1),
  Q("A bulb marked 100 W–220 V draws current of about:", ["0.45 A", "2.2 A", "22 A", "0.1 A"], 0, "I = P/V = 100/220 ≈ 0.45 A.", "General Science", "Light & Electricity", 3),
  Q("1 unit of electricity (1 kWh) means using:", ["1000 W for 1 hour", "100 W for 1 hour", "1 W for 100 hours", "220 W for 1 minute"], 0, "kWh = kilowatt-hour, the billing 'unit'.", "General Science", "Light & Electricity", 2),
  Q("Myopia (short sight) is corrected by:", ["Concave (diverging) lens", "Convex lens hypermetropia", "Cylindrical astigmatism", "Plane glass"], 0, "Concave lens diverges rays onto the retina.", "General Science", "Light & Electricity", 2),
  Q("The splitting of white light into seven colours is called:", ["Dispersion", "Scattering blue sky", "Total internal reflection", "Diffraction grating effect"], 0, "Prism dispersion — VIBGYOR; Newton classic.", "General Science", "Light & Electricity", 1),
  Q("Fuse wire is made of material with:", ["Low melting point", "High melting point tungsten filament style", "Zero resistance", "Magnetic core"], 0, "Fuse melts & breaks circuit on excess current (safety).", "General Science", "Light & Electricity", 2),
  Q("Resistance of a wire increases when:", ["Length increases", "Thickness increases", "Length decreases", "Temperature falls (for a metal)"], 0, "R ∝ length; R ∝ 1/area; metals' R rises with temperature.", "General Science", "Light & Electricity", 3),
  Q("Which colour of light bends most in a prism?", ["Violet", "Red least", "Green middle", "Yellow"], 0, "Violet deviates most, red least (rainbow order).", "General Science", "Light & Electricity", 2),

  /* ---------- General Awareness: India National GK (+8) ---------- */
  Q("India's national song 'Vande Mataram' is from which work?", ["Anandamath", "Gitanjali", "Sare Jahan Se Achha (poem)", "The Discovery of India"], 0, "National song from Anandamath; national anthem from Tagore's song (1911).", "General Awareness", "National GK", 2),
  Q("The Lion Capital at Sarnath was built by:", ["Ashoka", "Kanishka Kushan", "Harsha", "Samudragupta"], 0, "Mauryan pillar capital — now India's national emblem.", "General Awareness", "National GK", 1),
  Q("How many spokes are in the Ashoka Chakra of the flag?", ["24", "26", "22", "12 pairs"], 0, "24 spokes = 24 hours/eternal law of dharma.", "General Awareness", "National GK", 1),
  Q("India's national aquatic animal is:", ["Gangetic river dolphin", "Olive ridley turtle", "Gharial", "Hilsa fish"], 0, "Declared 2009; found in Ganga-Brahmaputra systems including Bengal rivers.", "General Awareness", "National GK", 2),
  Q("The national calendar of India is based on:", ["Saka era (from 78 CE)", "Vikram Samvat 57 BCE", "Gregorian only official", "Hijri"], 0, "Saka calendar adopted 1957 alongside Gregorian.", "General Awareness", "National GK", 2),
  Q("'Satyameva Jayate' is taken from:", ["Mundaka Upanishad", "Rigveda hymns", "Gita chapter", "Arthashastra"], 0, "'Truth alone triumphs' — Mundaka Upanishad motto under the emblem.", "General Awareness", "National GK", 2),
  Q("India's longest river (within India by length) is:", ["Ganga (~2525 km)", "Godavari longest peninsular called Dakshin Ganga", "Brahmaputra longer total but less in India", "Indus mostly outside"], 0, "Ganga is India's longest river; Godavari is longest peninsular river.", "General Awareness", "National GK", 3),
  Q("The first President of India was:", ["Dr. Rajendra Prasad", "Dr. Radhakrishnan second", "Zakir Husain third", "V. V. Giri"], 0, "Rajendra Prasad (1950–62), also Constituent Assembly president.", "General Awareness", "National GK", 1),

  /* ---------- Pedagogy: Inclusive Education (+8) ---------- */
  Q("RPwD Act 2016 recognises how many categories of disability (expanded from 7)?", ["21", "7 old act", "14", "27"], 0, "Rights of Persons with Disabilities Act 2016: 21 specified disabilities.", "Pedagogy (Child Dev & Teaching)", "Inclusive Education", 3),
  Q("'Universal Design for Learning' (UDL) core idea:", ["Multiple means of representation, action & engagement for all learners", "One fixed textbook method", "Separate schools only", "Only audio lessons"], 0, "Design curriculum flexibly from the start — access for every learner.", "Pedagogy (Child Dev & Teaching)", "Inclusive Education", 3),
  Q("A child with dyslexia primarily struggles with:", ["Reading/writing accuracy (letter-word decoding)", "Hearing sounds at all deafness", "Vision blindness", "Walking"], 0, "Dyslexia = specific learning disability in reading; intelligence is normal-range.", "Pedagogy (Child Dev & Teaching)", "Inclusive Education", 2),
  Q("IEP stands for:", ["Individualised Education Plan/Programme", "Indian Education Policy", "Integrated Exam Plan", "Inclusive Exam Paper"], 0, "Child-specific goals, services & review plan in inclusive settings.", "Pedagogy (Child Dev & Teaching)", "Inclusive Education", 2),
  Q("The best first response to a shy, first-generation learner who never speaks in class:", ["Small safe pair-talk & praise, never public mocking/forced stage", "Ignore the child fully", "Punish silence", "Only call on toppers"], 0, "Gradual, low-threat participation builds confidence.", "Pedagogy (Child Dev & Teaching)", "Inclusive Education", 1),
  Q("Sign language mainly serves learners with:", ["Hearing impairment", "Visual impairment Braille route", "Locomotor disability", "Speech-only delay"], 0, "Indian Sign Language (ISL) for deaf learners; Braille for blind learners.", "Pedagogy (Child Dev & Teaching)", "Inclusive Education", 1),
  Q("'Barrier-free environment' in a school includes:", ["Ramps, accessible toilets, handrails & signage", "Only a new gate", "Higher stairs fitness", "Separate entry stigma"], 0, "Physical + communication access is a legal right (RPwD).", "Pedagogy (Child Dev & Teaching)", "Inclusive Education", 2),
  Q("Gifted children in an inclusive class need:", ["Enrichment & higher-order challenges, not just more of the same work", "Only extra copies of same sums", "Skipping school entirely", "No guidance"], 0, "Depth, projects & mentorship — differentiation works both ways.", "Pedagogy (Child Dev & Teaching)", "Inclusive Education", 2),

  /* ---------- Computer: Cyber Safety (+8) ---------- */
  Q("'Phishing' is:", ["Fraud messages/links stealing passwords or money", "Fishing game online", "Fast typing", "Photo editing"], 0, "Fake bank/KYC links — never enter OTP/password from message links.", "Computer & IT", "Cyber Safety", 1),
  Q("A strong password practice is:", ["Long unique passwords + two-factor authentication", "Same password everywhere", "Birthday as password", "Share with friends for safety"], 0, "Length + uniqueness + 2FA — the golden trio.", "Computer & IT", "Cyber Safety", 1),
  Q("If a stranger on call asks for your bank OTP 'to stop fraud', you should:", ["Disconnect & report — banks never ask OTP", "Share quickly", "Share only half", "Ask them to WhatsApp"], 0, "OTP sharing = handing over your money. Report on 1930 helpline.", "Computer & IT", "Cyber Safety", 1),
  Q("'Malware' is a general term for:", ["Malicious software (virus, ransomware, spyware)", "Computer hardware", "Antivirus only good", "Monitor type"], 0, "Malware harms/steals; keep OS & antivirus updated.", "Computer & IT", "Cyber Safety", 2),
  Q("Public free Wi-Fi is risky mainly because:", ["Others may intercept unencrypted data", "It is always fastest", "It charges money", "It deletes photos itself"], 0, "Avoid banking on open Wi-Fi; use mobile data/VPN.", "Computer & IT", "Cyber Safety", 2),
  Q("The padlock icon/https in a browser means:", ["Connection to the site is encrypted", "Site is government-approved sure", "No fraud possible ever", "Free download safe always"], 0, "HTTPS encrypts the pipe — but check the domain name too (fake sites can have padlocks).", "Computer & IT", "Cyber Safety", 3),
  Q("Ransomware typically:", ["Locks/encrypts files & demands payment", "Speeds the PC", "Deletes only photos by itself", "Is a browser game"], 0, "Backups (offline copy) are the best protection.", "Computer & IT", "Cyber Safety", 2),
  Q("Before installing an app, a wise user checks:", ["Permissions, developer name, reviews & official store source", "Only icon colour", "First ad shown", "Friend's forwarded APK always"], 0, "Sideloaded APKs are a top infection route in India.", "Computer & IT", "Cyber Safety", 2),

  /* ---------- Economy: Agriculture & WB (+8) ---------- */
  Q("West Bengal is among India's largest producers of:", ["Rice & jute (leading jute producer)", "Wheat Punjab belt", "Cotton Gujarat belt", "Coffee Karnataka"], 0, "WB: top rice producer & India's jute heartland (also 2nd potato noted in economy surveys).", "Economy (India)", "Agriculture & WB", 2),
  Q("The headquarters of the Tea Board of India is in:", ["Kolkata", "Guwahati Assam tea big", "Delhi", "Siliguri auction centre"], 0, "Tea Board HQ Kolkata — Darjeeling tea's GI home state.", "Economy (India)", "Agriculture & WB", 2),
  Q("Operation Flood is associated with:", ["White Revolution (milk — Verghese, Anand/GCMMF)", "Green Revolution wheat", "Blue Revolution fish", "Yellow Revolution oilseeds"], 0, "Operation Flood (1970) made India the world's top milk producer.", "Economy (India)", "Agriculture & WB", 2),
  Q("MSP announcements are based on recommendations of:", ["CACP (Commission for Agricultural Costs & Prices)", "SEBI", "TRAI", "UGC"], 0, "Cabinet (CCEA) approves MSP on CACP advice for 22+ crops.", "Economy (India)", "Agriculture & WB", 2),
  Q("'Green Revolution' in India is most associated with which region first?", ["Punjab–Haryana–western UP", "Bengal delta", "Kerala coast", "Rajasthan desert"], 0, "HYV wheat/rice + irrigation package transformed the north-west (1960s).", "Economy (India)", "Agriculture & WB", 1),
  Q("PM-KISAN provides eligible farmer families:", ["₹6,000/year in 3 instalments of ₹2,000 (DBT)", "₹60,000 one time", "Free tractor", "Loan waiver automatic"], 0, "Income support via Direct Benefit Transfer.", "Economy (India)", "Agriculture & WB", 1),
  Q("The 'Golden Fibre' of Bengal is:", ["Jute", "Silk Murshidabad", "Cotton", "Flax"], 0, "Jute — Hooghly-side mills; climate of delta suits retting.", "Economy (India)", "Agriculture & WB", 1),
  Q("e-NAM platform connects:", ["Agricultural mandis for online transparent trading", "Only banks", "Railway tickets", "School admissions"], 0, "National Agriculture Market integrates APMC mandis electronically.", "Economy (India)", "Agriculture & WB", 2),

  /* ---------- Bengali Literature: Rabindranath (+8) ---------- */
  Q("রবীন্দ্রনাথ ঠাকুর সাহিত্যে নোবেল পান:", ["১৯১৩ সালে (Gitanjali-র ইংরেজি সংস্করণ)", "১৯০১ সালে শান্তিনিকেতন প্রতিষ্ঠা", "১৯২১ সালে বিশ্বভারতী", "১৯৪১ শেষ বছর"], 0, "প্রথম এশীয় সাহিত্য-নোবেলজয়ী (১৯১৩)।", "Bengali / বাংলা", "সাহিত্য", 1),
  Q("‘গোরা’ উপন্যাসের কেন্দ্রীয় চরিত্র:", ["গৌরমোহন (গোরা)", "বিনয় বন্ধু", "আনন্দময়ী মাতৃচরিত্র", "সুচরিতা"], 0, "গোরা—পরিচয় ও হিন্দু-সমাজ প্রশ্নের মহাউপন্যাস।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("‘চোখের বালি’ উপন্যাসের বিধবা নারী চরিত্র:", ["বিনোদিনী", "আশা স্ত্রী চরিত্র", "রাজলক্ষ্মী", "কাদম্বিনী"], 0, "বিনোদিনী—বাংলা উপন্যাসের মনস্তাত্ত্বিক চরিত্রায়নের মাইলফলক।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("‘শেষের কবিতা’ কোন ধরনের রচনা?", ["উপন্যাস (অমিত-লাবণ্য)", "নাটক রক্তকরবী ধরনের", "প্রবন্ধ সংকলন", "শুধু কাব্যগ্রন্থ"], 0, "শিলং-পটভূমিতে অমিত রায় ও লাবণ্যের প্রেম-উপন্যাস।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("‘রক্তকরবী’ নাটকের প্রতীকী চরিত্র:", ["নন্দিনী", "বিশু পাগল সহচর", "রাজা পর্দার আড়ালের শাসক", "সর্দার"], 0, "নন্দিনী—যান্ত্রিক শাসনের বিরুদ্ধে প্রাণের প্রতীক।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("বিশ্বভারতী বিশ্ববিদ্যালয় প্রতিষ্ঠিত হয়:", ["১৯২১ সালে", "১৯০১ ব্রহ্মচর্যাশ্রম স্কুল", "১৯১৩ নোবেল বছর", "১৯৫১ কেন্দ্রীয় বিশ্ববিদ্যালয় মর্যাদা"], 0, "১৯২১-এ বিশ্বভারতী; ১৯৫১-এ কেন্দ্রীয় বিশ্ববিদ্যালয় আইন দ্বারা।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("‘ডাকঘর’ নাটকের কেন্দ্রীয় শিশু চরিত্র:", ["অমল", "সুধা ফুলওয়ালী", "ঠাকুরদা", "মোড়ল"], 0, "অসুস্থ অমল জানালায় বসে মুক্ত পৃথিবীর স্বপ্ন দেখে।", "Bengali / বাংলা", "সাহিত্য", 1),
  Q("রবীন্দ্রনাথের ছোটগল্প ‘কাবুলিওয়ালা’-র মিনি চরিত্রটি:", ["কলকাতার ছোট্ট মেয়ে (রহমতের মেয়ের স্মৃতি)", "কাবুলের কন্যা", "মিনি রহমতের স্ত্রী", "কেবল প্রতিবেশী"], 0, "মিনিকে দেখে কাবুলিওয়ালা রহমত নিজের মেয়েকে মনে করে।", "Bengali / বাংলা", "সাহিত্য", 2),

  /* ---------- Hindi Literature: Kabir & Bhakti (+8) ---------- */
  Q("कबीर के गुरु परंपरागत रूप से माने जाते हैं:", ["रामानंद", "तुलसी बाद के", "सूरदास समकालीन अलग", "वल्लभाचार्य"], 0, "कबीर रामानंद के शिष्य कहे जाते हैं; नीरू-नीमा जुलाहा दंपति ने पालन किया।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("'गुरु गोविंद दोऊ खड़े, काके लागूं पाय' — यह दोहा किसका है?", ["कबीर", "रहीम के दोहे नीति प्रसिद्ध", "तुलसी रामकथा", "बिहारी सतसई श्रृंगार"], 0, "गुरु-महिमा का यह दोहा कबीर-वाणी से जुड़ा है।", "Hindi / हिन्दी", "साहित्य", 1),
  Q("कबीर की भाषा को कहा जाता है:", ["सधुक्कड़ी / पंचमेल खिचड़ी", "शुद्ध खड़ी बोली आधुनिक", "केवल अवधी तुलसी-भाषा", "केवल फ़ारसी"], 0, "संतों की मिली-जुली जनभाषा — सधुक्कड़ी।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'बुरा जो देखन मैं चला, बुरा न मिलिया कोय' — भाव है:", ["आत्म-चिंतन: दोष पहले अपने भीतर खोजो", "दुनिया छोड़ दो", "केवल दूसरों को दोष दो", "भाग्य ही सब है"], 0, "जो दिल खोजा अपना, मुझसे बुरा न कोय — आत्मसुधार का संदेश।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("रहीम का पूरा नाम:", ["अब्दुल रहीम खानखाना", "अमीर खुसरो", "रसखान कृष्णभक्त", "जायसी"], 0, "रहीम अकबर के नवरत्नों में से एक, दोहों के लिए प्रसिद्ध।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("'रहिमन धागा प्रेम का, मत तोड़ो चटकाय' सिखाता है:", ["प्रेम-संबंध नाज़ुक है, टूटने पर गांठ पड़ जाती है", "धागा मज़बूत करो", "प्रेम छोड़ व्यापार करो", "कविता न पढ़ो"], 0, "टूटे से फिर ना जुरे, जुरे गांठ परि जाय — संबंधों की नज़ाकत।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("दादू दयाल किस संत-परंपरा से जुड़े हैं?", ["निर्गुण संत परंपरा (दादू पंथ)", "सगुण रामभक्ति केवल तुलसी मार्ग", "सूफी प्रेमाख्यान जायसी", "रीतिकाल केशव"], 0, "दादू — राजस्थान केंद्रित निर्गुण भक्ति संत।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("गुरु नानक के पद किस ग्रंथ में संकलित हैं?", ["गुरु ग्रंथ साहिब", "बीजक कबीर-पंथ", "सूरसागर", "विनयपत्रिका"], 0, "नानक-वाणी गुरु ग्रंथ साहिब में; जपजी साहिब प्रसिद्ध रचना।", "Hindi / हिन्दी", "साहित्य", 2),
];
