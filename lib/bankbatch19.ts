/* Apexia · Content Batch 20 — STEP 45. 104 ORIGINAL explained questions
   (13 sections ×8): fractions-decimals mastery, constitutional amendments
   to 106th, Indian drainage & lakes, cell & heredity, social media literacy,
   special needs & gifted pedagogy, cooperative & rural credit economy. */
import type { BankQ } from "./questionbank";

const Q = (q: string, options: string[], answer: number, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ =>
  ({ q, options, answer, why, subject, topic, source: "Content Batch · Step 45", sourceType: "ORIGINAL", difficulty });

export const batch19Questions: BankQ[] = [
  /* ---------- Mathematics (+8) ---------- */
  Q("0.75 as a fraction in lowest terms is:", ["3/4", "75/10", "7/5", "15/10"], 0, "75/100 = 3/4.", "Mathematics", "Fractions", 1),
  Q("What is 0.6 + 0.25?", ["0.85", "0.31", "1.1", "0.75"], 0, "0.60 + 0.25 = 0.85.", "Mathematics", "Decimals", 1),
  Q("Which decimal equals 7/8?", ["0.875", "0.78", "0.87", "0.8"], 0, "7 ÷ 8 = 0.875.", "Mathematics", "Fractions", 2),
  Q("Value of 2.5 × 0.04 is:", ["1.0", "0.1", "10", "0.01"], 1, "25 × 4 = 100 with 3 decimal places → 0.100 = 0.1.", "Mathematics", "Decimals", 2),
  Q("3/5 of 2/3 of 150 equals:", ["60", "50", "90", "40"], 0, "2/3 of 150 = 100; 3/5 of 100 = 60.", "Mathematics", "Fractions", 3),
  Q("Reciprocal of 4/9 is:", ["9/4", "4/9 itself", "−4/9", "13/9"], 0, "Flip numerator & denominator: 9/4.", "Mathematics", "Fractions", 1),
  Q("If 0.05 = x%, then x is:", ["0.5", "5", "50", "0.05"], 1, "Move decimal two places: 0.05 = 5%.", "Mathematics", "Percentage", 2),
  Q("Larger between 0.09 and 0.1:", ["0.1", "0.09", "Equal", "Cannot say"], 0, "0.10 > 0.09 (tenths beat hundredths).", "Mathematics", "Decimals", 2),

  /* ---------- Reasoning (+8) ---------- */
  Q("If A=1, B=2... Z=26, then 'GO' equals:", ["22 (7+15)", "20", "26", "15"], 0, "G=7, O=15 → 22.", "Reasoning", "Coding-Decoding", 1),
  Q("Find the missing letter: A, D, I, P, ? (gaps +3,+5,+7,+9)", ["Y (25)", "X", "Z", "W"], 0, "A1, D4(+3), I9(+5), P16(+7), next +9 → 25 = Y.", "Reasoning", "Letter Series", 3),
  Q("Statements: Some flowers are red. All red things are beautiful. Sure:", ["Some flowers are beautiful", "All flowers are beautiful", "No flower beautiful", "All beautiful are flowers"], 0, "The red flowers form a sure beautiful subset.", "Reasoning", "Syllogism", 2),
  Q("A is B's sister. C is B's mother. D is C's father. A is D's:", ["Granddaughter", "Daughter", "Mother", "Aunt"], 0, "A & B share mother C; D is C's father → A is D's granddaughter.", "Reasoning", "Blood Relation", 2),
  Q("Clock shows 6:30. Angle between hands:", ["15°", "0°", "30°", "45°"], 0, "Hour hand moves 15° past 6 in 30 min; minute hand at 6 → angle 15°.", "Reasoning", "Clock", 3),
  Q("If February of a leap year has 29 days, that year is divisible by (century rule aside):", ["4", "3", "6", "9"], 0, "Leap years are multiples of 4 (century years need 400).", "Reasoning", "Calendar", 2),
  Q("Odd one: Deer, Cow, Goat, Tiger", ["Tiger", "Deer", "Cow", "Goat"], 0, "Tiger is carnivore; others are herbivores/domestic grazers.", "Reasoning", "Odd One Out", 1),
  Q("Replace '?': Book:Author :: Song:?", ["Singer role", "Composer (creator) / also lyricist debate, standard key composer", "Listener", "Tune only"], 1, "Creator analogy: author creates book; composer creates song (singer performs).", "Reasoning", "Analogy", 3),

  /* ---------- English (+8) ---------- */
  Q("Fill in: I have not seen him ___ last week.", ["for", "since", "from the", "till"], 1, "Since + last week (point); note: 'since last week' is the classic exam key.", "English", "Prepositions", 2),
  Q("Correct sentence:", ["The police is investigating.", "The police are investigating.", "Police was investigating alone form", "Polices are investigating."], 1, "'Police' takes plural verb (no singular form).", "English", "Subject-Verb Agreement", 3),
  Q("Synonym of 'Brave' is:", ["Coward", "Valiant", "Afraid", "Weak"], 1, "Valiant = courageous (formal word).", "English", "Synonyms", 2),
  Q("One word: 'A list of books and articles on a subject' —", ["Biography", "Bibliography", "Glossary", "Catalogue only shop"], 1, "Bibliography = list of sources (essays end with it).", "English", "One Word", 3),
  Q("Fill in: He is the ___ of the two brothers in height. (comparative of tall)", ["taller", "tallest", "more taller", "most tall"], 0, "Between two, use comparative 'the taller of the two'.", "English", "Grammar", 2),
  Q("Idiom: 'To cut corners' means:", ["Trim paper", "Do something cheaply/quickly, skipping quality", "Make designs", "Run fast"], 1, "It implies saving effort at quality's cost.", "English", "Idioms", 2),
  Q("Passive: 'The cat chased the mouse.'", ["The mouse is chased by the cat.", "The mouse was chased by the cat.", "The mouse chased by cat.", "Mouse was chasing cat."], 1, "Past simple passive: was + chased.", "English", "Voice Change", 2),
  Q("Antonym of 'Permanent' is:", ["Stable", "Temporary", "Fixed", "Eternal"], 1, "Permanent ↔ temporary.", "English", "Antonyms", 1),

  /* ---------- GK & WB Special (+8) ---------- */
  Q("Kolkata's famous 'Durga Puja' recognised by UNESCO in year:", ["2021", "2019", "2023", "2016"], 0, "Inscribed Dec 2021 on Intangible Cultural Heritage list.", "GK & WB Special", "WB Culture", 2),
  Q("The 'Shaktigarh' of Burdwan is famous for:", ["Langcha (sweet)", "Silk", "Terracotta", "Tea"], 0, "Shaktigarh's langcha & sitabhog (Mihidana of Burdwan also GI) are famed.", "GK & WB Special", "WB GK", 3),
  Q("'Mihidana & Sitabhog' of Bardhaman received:", ["GI tag", "Only state award", "Patent", "UN list"], 0, "Burdwan's Sitabhog & Mihidana are GI-tagged sweets.", "GK & WB Special", "WB GK", 3),
  Q("Joynagar (South 24 Parganas) is famous for winter sweet:", ["Moa (Joynagarer Moa, GI)", "Sandesh generic", "Rosogolla only", "Langcha"], 0, "Joynagarer Moa (khoi + nolen gur) holds a GI tag.", "GK & WB Special", "WB GK", 3),
  Q("'Nolen Gur' is:", ["Date palm jaggery (winter delicacy)", "Sugarcane only", "Honey", "A fruit"], 0, "Khejur gur tapped in winter flavours Bengal's sweets.", "GK & WB Special", "WB Culture", 2),
  Q("Krishnanagar (Nadia) is famous for:", ["Clay dolls/models (Ghurni)", "Silk mills", "Tea", "Dokhra"], 0, "Ghurni's realistic clay figurines are world-famed.", "GK & WB Special", "WB Culture", 2),
  Q("Shantiniketan was founded as a school (1901) by:", ["Rabindranath Tagore", "Debendranath (Brahmacharya ashram seed in 1863 land)", "Rathindranath", "Kshitimohan Sen"], 0, "Rabindranath's Patha Bhavana (1901) grew into Visva-Bharati (1921).", "GK & WB Special", "WB GK", 3),
  Q("Visva-Bharati became a central university in:", ["1951", "1921 founded year", "1901", "1962"], 0, "Founded 1921; central university status in 1951 (Tagore's wish).", "GK & WB Special", "WB GK", 3),

  /* ---------- History (+8) ---------- */
  Q("The 'Indian National Army trials' (Red Fort, 1945) defended by lawyers incl.:", ["Bhulabhai Desai & Nehru (in robes)", "Only British counsel", "Gandhi argued personally", "Jinnah defended alone"], 0, "Shah Nawaz, Sahgal & Dhillon trial united public opinion.", "History", "Modern India", 3),
  Q("Royal Indian Navy (RIN) Mutiny happened in:", ["1946 (Bombay)", "1942", "1930", "1919"], 0, "Feb 1946 sailors' revolt shook British confidence.", "History", "Modern India", 3),
  Q("'Constituent Assembly' first met on:", ["9 Dec 1946", "15 Aug 1947", "26 Jan 1950", "2 Oct 1946"], 0, "Sachchidananda Sinha presided first; Rajendra Prasad became permanent president.", "History", "Modern India", 2),
  Q("The Objectives Resolution was moved by Nehru in:", ["Dec 1946", "Aug 1947", "Jan 1950", "Nov 1949"], 0, "13 Dec 1946 — it shaped the Constitution's philosophy.", "History", "Modern India", 3),
  Q("Partition plan was announced by Mountbatten on:", ["3 June 1947", "15 Aug 1947", "14 Aug 1947", "26 Jan 1947"], 0, "The June 3 Plan divided British India into two dominions.", "History", "Modern India", 2),
  Q("First Law Minister of independent India was:", ["B. R. Ambedkar", "Nehru", "Rajendra Prasad", "Maulana Azad"], 0, "Ambedkar also chaired the Drafting Committee.", "History", "Modern India", 2),
  Q("First Education Minister of India was:", ["Maulana Abul Kalam Azad", "Rajaji", "K. M. Munshi", "Humayun Kabir"], 0, "Azad shaped IIT/UGC foundations & cultural academies.", "History", "Modern India", 3),
  Q("Sardar Patel as first Home Minister is credited with:", ["Integrating 560+ princely states", "First budget", "Founding RBI", "Green Revolution"], 0, "'Iron Man' unified India with V. P. Menon's diplomacy.", "History", "Modern India", 2),

  /* ---------- Indian Polity (+8) ---------- */
  Q("The 106th Amendment (2023) provides:", ["EWS quota", "33% reservation for women in Lok Sabha & State Assemblies (after census/delimitation)", "Only panchayat seats", "OBC sub-quota"], 1, "'Nari Shakti Vandan Adhiniyam' — operates after fresh census & delimitation.", "Indian Polity", "Amendments", 3),
  Q("The 104th Amendment (2020) ended:", ["Anglo-Indian reserved seats in LS/Assemblies", "SC reservation", "Women seats", "Only taxes"], 0, "It extended SC/ST reservation but scrapped Anglo-Indian nomination.", "Indian Polity", "Amendments", 3),
  Q("The 102nd Amendment (2018) gave constitutional status to:", ["NCBC (Backward Classes Commission)", "NITI", "Lokpal body itself", "CVC"], 0, "Article 338B created the constitutional NCBC.", "Indian Polity", "Amendments", 3),
  Q("The 100th Amendment (2015) related to:", ["GST", "India-Bangladesh Land Boundary Agreement (enclaves exchange)", "EWS", "Education"], 1, "It ratified the 1974 Land Boundary pact with Bangladesh.", "Indian Polity", "Amendments", 3),
  Q("The 99th Amendment (NJAC) was:", ["Fully working now", "Struck down by Supreme Court (2015)", "Only a bill", "For panchayats"], 1, "SC upheld collegium; NJAC Act held unconstitutional.", "Indian Polity", "Amendments", 3),
  Q("The 91st Amendment (2003) mainly:", ["Limits Council of Ministers size (15%) & strengthens anti-defection", "Lowers voting age", "Creates UTs", "Only salaries"], 0, "Cabinet capped at 15% of House strength.", "Indian Polity", "Amendments", 3),
  Q("The 86th Amendment also added which Fundamental Duty (11th)?", ["Protect environment (earlier 1976)", "Parent/guardian to provide education opportunities to child (6-14)", "Pay taxes honestly only moral", "Serve army"], 1, "Article 51A(k) for parents/guardians (2002).", "Indian Polity", "Amendments", 3),
  Q("Voting age 21→18 came via 61st Amendment in:", ["1988 (effective 1989)", "1976", "1992", "2002"], 0, "Rajiv Gandhi era reform widened youth franchise.", "Indian Polity", "Amendments", 2),

  /* ---------- Geography (+8) ---------- */
  Q("Chilika Lake (Odisha) is:", ["India's largest coastal lagoon (brackish)", "A freshwater crater", "A reservoir", "A river mouth only"], 0, "Asia's largest brackish lagoon, famous for Irrawaddy dolphins & migratory birds.", "Geography", "Lakes", 2),
  Q("Wular Lake (J&K) is:", ["One of Asia's largest freshwater lakes (Jhelum-fed)", "Salt lake", "Man-made", "Crater lake"], 0, "Wular regulates Jhelum flow near Bandipora.", "Geography", "Lakes", 3),
  Q("Loktak Lake (Manipur) is unique for:", ["Floating phumdis & Keibul Lamjao floating park", "Salt pans", "Hot springs", "Coral"], 0, "Sangai deer lives on floating biomass islands.", "Geography", "Lakes", 3),
  Q("Pulicat Lake lies on the border of:", ["Andhra Pradesh & Tamil Nadu", "Odisha-WB", "Kerala-Karnataka", "Gujarat-MP"], 0, "Second-largest brackish lagoon (Sriharikota island separates from sea).", "Geography", "Lakes", 3),
  Q("Dal Lake is in:", ["Srinagar", "Leh", "Manali", "Nainital"], 0, "Houseboats & shikaras of Srinagar (Jhelum basin).", "Geography", "Lakes", 1),
  Q("Lonar Lake (Maharashtra) was formed by:", ["Meteorite impact crater", "Volcano lava only", "River cut-off", "Dam"], 0, "A hyper-velocity crater lake in basalt rock.", "Geography", "Lakes", 3),
  Q("Sambhar Lake (Rajasthan) is India's famous:", ["Salt lake (salt production)", "Fresh drinking", "Deepest lake", "Sacred only"], 0, "Inland salt lake producing large salt quantities.", "Geography", "Lakes", 2),
  Q("Kolleru Lake (AP) lies between deltas of:", ["Krishna & Godavari", "Kaveri & Vaigai", "Mahanadi & Brahmani", "Narmada & Tapi"], 0, "A vast freshwater lake & bird sanctuary.", "Geography", "Lakes", 3),

  /* ---------- General Science (+8) ---------- */
  Q("The 'powerhouse' mitochondria produces energy as:", ["ATP", "DNA", "Glucose only", "Oxygen"], 0, "Cellular respiration releases energy stored in ATP.", "General Science", "Biology", 1),
  Q("Chlorophyll is present in:", ["Roots only", "Chloroplasts of green parts", "Cell wall", "Nucleus"], 1, "Green pigment traps sunlight for photosynthesis.", "General Science", "Biology", 1),
  Q("DNA's shape is described as:", ["Single line", "Double helix", "Flat sheet", "Ring only always"], 1, "Watson-Crick model (1953): two twisted strands.", "General Science", "Biology", 2),
  Q("Genes are made of:", ["Proteins only", "DNA segments carrying hereditary instructions", "Fats", "Water"], 1, "Genes on chromosomes pass traits to offspring.", "General Science", "Biology", 2),
  Q("Human body has how many pairs of chromosomes?", ["23 pairs (46)", "22 pairs only", "46 pairs", "12 pairs"], 0, "22 autosome pairs + 1 sex-chromosome pair.", "General Science", "Biology", 2),
  Q("Sex of a human baby is determined by:", ["Mother's X always", "Father's sperm (X or Y)", "Food", "Temperature"], 1, "Mother gives X; father's X→girl, Y→boy.", "General Science", "Biology", 3),
  Q("Which is a genetic disorder pair in school texts?", ["Colour blindness & haemophilia (X-linked)", "Diabetes only lifestyle", "Goitre-iodine", "Anaemia-iron"], 0, "Sex-linked recessive disorders pass via X chromosome.", "General Science", "Biology", 3),
  Q("Fingerprint uniqueness is due to:", ["Blood group", "Genes + development patterns (even twins differ)", "Only environment", "Age"], 1, "No two fingerprints match — basis of forensic ID.", "General Science", "Biology", 3),

  /* ---------- Computer Basics (+8) ---------- */
  Q("'Fake news' on social media should be:", ["Forwarded fast", "Verified from trusted sources before sharing", "Believed if viral", "Only read comments"], 1, "Viral ≠ true; check official/reliable sources.", "Computer Basics", "Cyber Safety", 1),
  Q("Before forwarding a shocking message, best step:", ["Add music", "Check fact-check/official source; don't spread panic", "Send to all groups", "Delete own account"], 1, "Pause-verify-share is the safe chain.", "Computer Basics", "Cyber Safety", 1),
  Q("'Profile privacy' settings help:", ["Show everything", "Control who sees your posts & info", "Increase followers only", "Hide from police"], 1, "Limit personal data to friends to reduce misuse.", "Computer Basics", "Cyber Safety", 2),
  Q("A stranger asks for your exam admit-card photo & OTP on WhatsApp. You:", ["Send both", "Refuse & report — documents/OTP never shared", "Send photo only safe idea", "Ask price"], 1, "It is a classic identity-theft trap.", "Computer Basics", "Cyber Safety", 2),
  Q("'Screen time' balance matters because excess phones harm:", ["Only battery", "Sleep, eyes & study focus", "Network", "Storage"], 1, "Digital well-being tools track & limit usage.", "Computer Basics", "Technology", 2),
  Q("For online classes, good practice:", ["Sit dark room", "Proper light, notes ready, mic mute when silent", "Only listen music", "Chat during class"], 1, "Preparation & etiquette make live classes effective.", "Computer Basics", "Technology", 1),
  Q("Cloud photo backup advantage:", ["Photos lost with phone always", "Photos survive phone loss/damage", "Needs no internet ever", "Free unlimited always"], 1, "Copies on servers can be restored on a new device.", "Computer Basics", "Technology", 2),
  Q("'Two-step verification' on WhatsApp protects:", ["Chats colour", "Account from being registered by others on new phone", "Status views", "DP only"], 1, "A PIN blocks hijack via OTP theft/SIM swap.", "Computer Basics", "Cyber Safety", 3),

  /* ---------- Child Pedagogy (TET) (+8) ---------- */
  Q("A 'gifted' child may also show problem of:", ["Always top rank no issue", "Boredom & underachievement if unchallenged", "Only memory loss", "Only discipline"], 1, "Enrichment prevents frustration in gifted learners.", "Child Pedagogy (TET)", "Individual Differences", 2),
  Q("'Learning disability' is different from intellectual disability because:", ["Same thing", "Intelligence is average+; specific processing difficulty exists", "Only physical", "Only late talking"], 1, "Dyslexia etc. occur despite normal intelligence.", "Child Pedagogy (TET)", "Learning Disability", 3),
  Q("For a child with hearing impairment in class, teacher should:", ["Shout always", "Face the child, speak clearly, use visuals & front seat", "Ignore", "Only written copying punish"], 1, "Lip-reading support + visual aids & hearing aids access.", "Child Pedagogy (TET)", "Inclusive Education", 2),
  Q("Braille is used by learners with:", ["Hearing loss", "Visual impairment", "Speech issue", "Maths fear"], 0, "Louis Braille's tactile script (6-dot cells).", "Child Pedagogy (TET)", "Inclusive Education", 1),
  Q("'IEP' in special education means:", ["Indian Education Policy short", "Individualised Education Programme (child-wise plan)", "Exam plan", "Income plan"], 1, "IEP sets goals & support per child's needs.", "Child Pedagogy (TET)", "Inclusive Education", 3),
  Q("ADHD in children mainly shows:", ["Only low IQ", "Inattention, hyperactivity & impulsivity", "Only shyness", "Only weak eyes"], 1, "Needs structure, short tasks & positive routines (not labels).", "Child Pedagogy (TET)", "Learning Disability", 3),
  Q("A slow learner best progresses with:", ["Same speed pressure", "Smaller steps, repetition & encouragement", "Only skipping basics", "Comparison with topper"], 1, "Mastery in small doses builds confidence.", "Child Pedagogy (TET)", "Individual Differences", 1),
  Q("'Mainstreaming' means:", ["Separate classes forever", "Educating special-needs children in regular schools with support", "Only home schooling", "Only exams"], 1, "Inclusion places children together, support follows the child.", "Child Pedagogy (TET)", "Inclusive Education", 2),

  /* ---------- Indian Economy (+8) ---------- */
  Q("Cooperative banks mainly serve:", ["Only stock market", "Local members — rural credit, farmers & small borrowers", "Only foreign", "Only big industry"], 1, "Three-tier rural co-op credit structure supports villages.", "Indian Economy", "Banking", 2),
  Q("'NABARD' (1982) refinances & promotes:", ["Only urban housing", "Agriculture & rural development", "Only defence", "Only IT"], 1, "National Bank for Agriculture & Rural Development.", "Indian Economy", "Banking", 2),
  Q("'Land Development Banks' give:", ["Daily wages", "Long-term loans for land improvement", "Only gold loans", "Only crop 3-month"], 1, "Long-term co-operative credit for irrigation/equipment/land works.", "Indian Economy", "Banking", 3),
  Q("Regional Rural Banks (RRBs, 1975) combine:", ["Private foreign capital only", "Local feel of co-ops + strength of commercial banks", "Only post offices", "Only SHGs"], 1, "Sponsored by public banks to serve rural areas.", "Indian Economy", "Banking", 3),
  Q("'Microfinance' provides:", ["Only crore loans", "Tiny loans/savings to poor without collateral (via MFIs/SHGs)", "Only shares", "Only insurance"], 1, "Small-ticket finance empowers micro-entrepreneurs (esp. women).", "Indian Economy", "Banking", 2),
  Q("The 'SHG-Bank Linkage' model was pioneered (1992 pilot) by:", ["NABARD", "SEBI", "IRDAI", "NITI"], 0, "Linking self-help groups to banks scaled microfinance.", "Indian Economy", "Banking", 3),
  Q("'Kisan Credit Card' helps farmers get:", ["Only tractor free", "Timely short-term crop credit easily", "Only insurance", "Only seeds"], 1, "KCC streamlines working-capital loans for farming.", "Indian Economy", "Agriculture", 2),
  Q("Interest subvention for crop loans aims to:", ["Raise cost", "Make short-term farm credit cheaper on prompt repayment", "Only export loans", "Only big farms"], 1, "Effective rates fall for farmers repaying on time.", "Indian Economy", "Agriculture", 3),

  /* ---------- Bengali / বাংলা (+8) ---------- */
  Q("'মেঘনাদবধ কাব্য' (1861) কার মহাকাব্য?", ["মাইকেল মধুসূদন দত্ত", "বঙ্কিমচন্দ্র", "Rabindranath", "নবীনচন্দ্র সেন"], 0, "অমিত্রাক্ষর ছন্দে রচিত বাংলা মহাকাব্য।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("বাংলায় অমিত্রাক্ষর (blank verse) ছন্দের প্রবর্তক:", ["মাইকেল মধুসূদন দত্ত", "বঙ্কিম", "রঙ্গলাল বন্দ্যোপাধ্যায়", "হেমচন্দ্র"], 0, "'তিলোত্তমাসম্ভব কাব্য' থেকে অমিত্রাক্ষরের যাত্রা।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'বীরাঙ্গনা' ও 'ব্রজাঙ্গনা' কার কাব্য?", ["মাইকেল মধুসূদন দত্ত", "বিহারীলাল চক্রবর্তী", "নবীনচন্দ্র সেন", "রঙ্গলাল"], 0, "পত্রকাব্য ধারায় 'বীরাঙ্গনা' মাইকেলের বিখ্যাত রচনা।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'পদ্মিনী উপাখ্যান' কার লেখা?", ["রঙ্গলাল বন্দ্যোপাধ্যায়", "মাইকেল", "হেমচন্দ্র বন্দ্যোপাধ্যায়", "নবীনচন্দ্র"], 0, "'স্বাধীনতা হীনতায় কে বাঁচিতে চায় হে' — রঙ্গলালের বিখ্যাত পঙক্তি।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'বৃত্তসংহার' কার মহাকাব্য?", ["হেমচন্দ্র বন্দ্যোপাধ্যায়", "নবীনচন্দ্র সেন", "মাইকেল", "রঙ্গলাল"], 0, "হেমচন্দ্রের 'বৃত্তসংহার' মহাকাব্য ধারার রচনা।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'পলাশীর যুদ্ধ' কাব্যের কবি:", ["নবীনচন্দ্র সেন", "হেমচন্দ্র", "রঙ্গলাল", "বঙ্কিম"], 0, "নবীনচন্দ্র সেনের ঐতিহাসিক কাব্য 'পলাশীর যুদ্ধ' (1875)।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'সারদামঙ্গল' কার কাব্য (গীতিকবিতার সূচনা বলে খ্যাত)?", ["বিহারীলাল চক্রবর্তী", "মাইকেল", "বঙ্কিম", "অক্ষয়কুমার বড়াল"], 0, "বিহারীলালকে বাংলা গীতিকবিতার পথিকৃৎ বলা হয়।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'স্বপ্নপ্রয়াণ' ও 'স্ফুলিঙ্গ' কার কবিতা-সংকলন?", ["Rabindranath Tagore-এর আদি পর্বের", "মাইকেলের", "নজরুলের", "জীবনানন্দের"], 0, "কিশোর Rabindranath-এর প্রথম দিকের কাব্য প্রয়াস।", "Bengali / বাংলা", "সাহিত্য", 3),

  /* ---------- Hindi / हिन्दी (+8) ---------- */
  Q("'आपका बंटी' उपन्यास की लेखिका:", ["मन्नू भंडारी", "ममता कालिया", "उषा प्रियंवदा", "कृष्णा सोबती"], 0, "मन्नू भंडारी का बाल-मनोविज्ञान आधारित प्रसिद्ध उपन्यास।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'महाभोज' उपन्यास की लेखिका:", ["मन्नू भंडारी", "मृदुला गर्ग", "नासिरा शर्मा", "चित्रा मुद्गल"], 0, "मन्नू भंडारी का राजनीतिक-व्यंग्य उपन्यास 'महाभोज'।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'पचपन खंभे लाल दीवारें' किसकी रचना है?", ["उषा प्रियंवदा", "मन्नू भंडारी", "कृष्णा सोबती", "ममता कालिया"], 0, "उषा प्रियंवदा का स्त्री-जीवन केंद्रित उपन्यास।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'रुकोगी नहीं Radhika' किसकी कृति है?", ["उषा प्रियंवदा", "मृदुला गर्ग", "नासिरा शर्मा", "मैत्रेयी पुष्पा"], 0, "उषा प्रियंवदा की प्रसिद्ध रचना है।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'चित्तकोबरा' उपन्यास की लेखिका:", ["मृदुला गर्ग", "मन्नू भंडारी", "उषा प्रियंवदा", "कृष्णा सोबती"], 0, "मृदुला गर्ग का चर्चित उपन्यास 'चित्तकोबरा'।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'इदन्नमम' उपन्यास की लेखिका:", ["मैत्रेयी पुष्पा", "नासिरा शर्मा", "चित्रा मुद्गल", "मृदुला गर्ग"], 0, "मैत्रेयी पुष्पा का बुंदेलखंड-आधारित उपन्यास।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'आवाँ' उपन्यास की लेखिका:", ["चित्रा मुद्गल", "मैत्रेयी पुष्पा", "ममता कालिया", "सरोज पाठक"], 0, "चित्रा मुद्गल का मज़दूर-जीवन पर आधारित उपन्यास 'आवाँ'।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'शेष कादंबरी' किसकी आत्मकथात्मक रचना है?", ["अमृता प्रीतम", "अलका सरावगी", "प्रभा खेतान", "मैत्रेयी पुष्पा"], 1, "'शेष कादंबरी' अलका सरावगी का उपन्यास है (रसीदी टिकट अमृता प्रीतम की आत्मकथा)।", "Hindi / हिन्दी", "साहित्य", 3),
];
