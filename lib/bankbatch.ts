/* Apexia Content Batch — STEP 18 question-bank scale-up.
   135 ORIGINAL questions written for Apexia, every one explained, spread
   across all 12 bank subjects so the Step 17 Auto Series (300/subject
   ceiling) gets genuinely richer in every subject. Standard syllabus facts;
   arithmetic re-verified at authoring time. No coaching-institute content. */
import type { BankQ } from "@/lib/questionbank";

const Q = (q: string, options: string[], answer: number, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ =>
  ({ q, options, answer, why, subject, topic, source: "Content Batch · Step 18", sourceType: "ORIGINAL", difficulty });

export const batchQuestions: BankQ[] = [
  /* ---------- Mathematics (+10) ---------- */
  Q("What is 35% of 240?", ["72", "84", "96", "80"], 1, "35% of 240 = 240 × 35/100 = 84. Trick: 10% is 24, so 30% is 72 and 5% is 12 — total 84.", "Mathematics", "Percentage", 1),
  Q("A cycle bought for ₹500 is sold for ₹575. The profit percent is:", ["10%", "12%", "15%", "20%"], 2, "Profit = 575 − 500 = ₹75. Profit% = 75/500 × 100 = 15%.", "Mathematics", "Profit & Loss", 1),
  Q("Two numbers are in the ratio 3 : 5 and their sum is 40. The larger number is:", ["15", "20", "25", "30"], 2, "Total parts = 8. One part = 40 ÷ 8 = 5. Larger = 5 × 5 = 25.", "Mathematics", "Ratio & Proportion", 1),
  Q("A can finish a work in 12 days and B in 15 days. Working together they finish in:", ["5 days", "6 days", "6⅔ days", "7½ days"], 2, "Together per day = 1/12 + 1/15 = 9/60 = 3/20. Time = 20/3 = 6⅔ days.", "Mathematics", "Time & Work", 2),
  Q("Simple interest on ₹2,000 at 5% per year for 3 years is:", ["₹250", "₹300", "₹350", "₹400"], 1, "SI = 2000 × 5 × 3 ÷ 100 = ₹300.", "Mathematics", "Interest", 1),
  Q("The average of the first 10 natural numbers is:", ["5", "5.5", "6", "6.5"], 1, "Sum of 1..10 = 55. Average = 55 ÷ 10 = 5.5. Trick: (first + last) ÷ 2.", "Mathematics", "Average", 2),
  Q("A train running at 72 km/h has speed in metres/second of:", ["18 m/s", "20 m/s", "24 m/s", "25 m/s"], 1, "Multiply km/h by 5/18: 72 × 5/18 = 20 m/s.", "Mathematics", "Time & Speed", 2),
  Q("The HCF of 24 and 36 is:", ["6", "8", "12", "18"], 2, "24 = 2³×3, 36 = 2²×3². Common lowest powers: 2²×3 = 12.", "Mathematics", "HCF & LCM", 1),
  Q("Which number is divisible by 9?", ["534", "629", "729", "841"], 2, "Digit-sum rule: 7+2+9 = 18, divisible by 9. Others give 12, 17, 13.", "Mathematics", "Number System", 1),
  Q("The area of a square with side 15 cm is:", ["60 cm²", "150 cm²", "225 cm²", "300 cm²"], 2, "Area = side² = 15 × 15 = 225 cm².", "Mathematics", "Area", 1),

  /* ---------- Reasoning (+10) ---------- */
  Q("Next in series: 2, 6, 12, 20, 30, ?", ["36", "40", "42", "44"], 2, "Pattern n² + n: 1+1, 4+2, 9+3, 16+4, 25+5 → next 36+6 = 42. Gaps grow 4,6,8,10,12.", "Reasoning", "Number Series", 2),
  Q("Find the odd one out:", ["Apple", "Mango", "Banana", "Potato"], 3, "Potato is a vegetable (and grows underground); the rest are fruits.", "Reasoning", "Odd One Out", 1),
  Q("If A = 1, B = 2, … Z = 26, then CAT is coded as:", ["3120", "312", "3201", "24"], 0, "C = 3, A = 1, T = 20 → 3120.", "Reasoning", "Coding-Decoding", 1),
  Q("A man faces North. He turns right, then right again. Which direction does he face now?", ["East", "West", "South", "North"], 2, "North → right = East → right = South.", "Reasoning", "Direction Sense", 1),
  Q("Book : Pages :: Wall : ?", ["Bricks", "Roof", "Room", "Paint"], 0, "A book is built of pages; a wall is built of bricks.", "Reasoning", "Analogy", 1),
  Q("A is B's sister. C is B's mother. How is A related to C?", ["Niece", "Daughter", "Sister", "Aunt"], 1, "A and B are siblings, so C (B's mother) is also A's mother. A is C's daughter.", "Reasoning", "Blood Relation", 1),
  Q("Next in series: A, C, F, J, O, ?", ["T", "U", "V", "S"], 1, "Gaps grow: +2, +3, +4, +5 → next +6: O + 6 = U.", "Reasoning", "Letter Series", 2),
  Q("If yesterday was Friday, the day after tomorrow will be:", ["Sunday", "Monday", "Tuesday", "Saturday"], 1, "Yesterday Friday → today Saturday → tomorrow Sunday → day after = Monday.", "Reasoning", "Calendar", 1),
  Q("Next in series: 5, 10, 20, 40, ?", ["60", "70", "80", "100"], 2, "Each term doubles: 40 × 2 = 80.", "Reasoning", "Number Series", 1),
  Q("Ravi ranks 7th from the top and 20th from the bottom in a class. Total students are:", ["25", "26", "27", "28"], 1, "Total = 7 + 20 − 1 = 26 (Ravi counted twice, so subtract 1).", "Reasoning", "Ranking", 2),

  /* ---------- English (+10) ---------- */
  Q("Choose the synonym of RAPID:", ["Slow", "Fast", "Weak", "Late"], 1, "Rapid means very quick — fast.", "English", "Synonyms", 1),
  Q("Choose the antonym of ANCIENT:", ["Old", "Modern", "Antique", "Historic"], 1, "Ancient = very old; its opposite is modern.", "English", "Antonyms", 1),
  Q("Choose the correctly spelt word:", ["Ocassion", "Occasion", "Ocasion", "Occassion"], 1, "Occasion — double c, single s.", "English", "Spelling", 1),
  Q("The past tense of TEACH is:", ["Teached", "Teaching", "Taught", "Teachen"], 2, "Teach is irregular: teach – taught – taught.", "English", "Tenses", 1),
  Q("He is ___ honest man.", ["a", "an", "the", "no article"], 1, "Honest begins with a vowel sound ('onest'), so we use 'an'.", "English", "Articles", 2),
  Q("The plural of CHILD is:", ["Childs", "Childes", "Children", "Childrens"], 2, "Child has the irregular plural 'children'.", "English", "Grammar", 1),
  Q("She has been ill ___ Monday.", ["from", "since", "for", "by"], 1, "With a starting point of time (Monday) we use 'since'; 'for' takes a duration.", "English", "Prepositions", 2),
  Q("One word: A person who speaks many languages —", ["Linguist", "Polyglot", "Orator", "Bilingual"], 1, "A polyglot speaks many languages (a linguist studies language; bilingual = two).", "English", "One Word", 2),
  Q("The idiom 'to bite the dust' means:", ["To eat quickly", "To fail", "To work hard", "To hide"], 1, "To bite the dust = to suffer defeat or failure.", "English", "Idioms", 2),
  Q("Choose the correct sentence:", ["Neither of the boys were present.", "Neither of the boys was present.", "Neither of the boys are present.", "Neither of the boys be present."], 1, "'Neither' is singular, so it takes 'was'.", "English", "Grammar", 2),

  /* ---------- GK & WB Special (+10) ---------- */
  Q("The highest peak of West Bengal is:", ["Kanchenjunga", "Sandakphu", "Tiger Hill", "Phalut"], 1, "Sandakphu (3,636 m) in Darjeeling district is West Bengal's highest point; Kanchenjunga is in Sikkim.", "GK & WB Special", "WB Geography", 2),
  Q("Kolkata Metro, started in 1984, was India's:", ["Second metro", "First metro railway", "Longest metro", "First AC metro"], 1, "Kolkata Metro (1984) was the first metro railway system in India.", "GK & WB Special", "WB Basics", 1),
  Q("Jaldapara National Park is famous for:", ["Royal Bengal Tiger", "One-horned Rhinoceros", "Red Panda", "Asiatic Lion"], 1, "Jaldapara in Alipurduar is a major habitat of the Indian one-horned rhinoceros.", "GK & WB Special", "Wildlife", 1),
  Q("Kolkata's Durga Puja was inscribed on UNESCO's Intangible Cultural Heritage list in:", ["2019", "2020", "2021", "2022"], 2, "UNESCO added 'Durga Puja in Kolkata' to the Representative List in December 2021.", "GK & WB Special", "WB Culture", 2),
  Q("The first Governor of West Bengal after independence was:", ["C. Rajagopalachari", "Kailash Nath Katju", "Harendra Coomar Mookerjee", "Padmaja Naidu"], 0, "C. Rajagopalachari became the first Governor of West Bengal in August 1947.", "GK & WB Special", "WB History", 3),
  Q("Bishnupur in Bankura district is famous for:", ["Hill stations", "Terracotta temples", "Sea beach", "Tea gardens"], 1, "Bishnupur's Malla-era temples are built of terracotta (burnt clay) — unique in Bengal.", "GK & WB Special", "WB Culture", 1),
  Q("The Farakka Barrage is built across which river?", ["Hooghly", "Padma", "Ganga", "Bhagirathi"], 2, "Farakka Barrage (1975) is on the Ganga, diverting water into the Bhagirathi-Hooghly.", "GK & WB Special", "Rivers", 2),
  Q("The panchayat system in West Bengal has how many tiers?", ["Two", "Three", "Four", "Five"], 1, "Three tiers: Gram Panchayat, Panchayat Samiti (block) and Zilla Parishad (district).", "GK & WB Special", "WB Polity", 1),
  Q("Vidyasagar Setu connects Kolkata with:", ["Howrah", "Barrackpore", "Dum Dum", "Salt Lake"], 0, "The Second Hooghly Bridge (Vidyasagar Setu, 1992) links Kolkata to Howrah over the Hooghly.", "GK & WB Special", "WB Basics", 1),
  Q("West Bengal state was formed in the year:", ["1947", "1950", "1956", "1960"], 0, "West Bengal came into being on 15 August 1947 with the partition of Bengal.", "GK & WB Special", "WB History", 2),

  /* ---------- History (+10) ---------- */
  Q("The Battle of Plassey was fought in:", ["1757", "1764", "1772", "1782"], 0, "Plassey (23 June 1757): Robert Clive defeated Siraj-ud-Daulah — the start of British rule in Bengal.", "History", "Modern India", 1),
  Q("The First War of Indian Independence (Sepoy Mutiny) began in:", ["1847", "1857", "1867", "1885"], 1, "The revolt of 1857 began at Meerut on 10 May 1857.", "History", "Modern India", 1),
  Q("Mahatma Gandhi returned to India from South Africa in:", ["1909", "1915", "1919", "1921"], 1, "Gandhi returned permanently to India on 9 January 1915 (celebrated as Pravasi Bharatiya Divas).", "History", "Modern India", 2),
  Q("The Jallianwala Bagh massacre took place in:", ["1917", "1918", "1919", "1920"], 2, "On 13 April 1919 General Dyer ordered firing on an unarmed gathering at Amritsar.", "History", "Modern India", 1),
  Q("The Indian National Congress was founded in:", ["1885", "1895", "1905", "1920"], 0, "INC was founded in 1885; A. O. Hume played a key role and W. C. Bonnerjee was its first president.", "History", "Modern India", 1),
  Q("The Quit India Movement was launched in:", ["1940", "1941", "1942", "1943"], 2, "Launched on 8 August 1942 with Gandhi's call 'Do or Die'.", "History", "Modern India", 1),
  Q("Ashoka's rock edicts were mostly written in which script?", ["Devanagari", "Brahmi", "Kharoshthi", "Tamil"], 1, "Most Ashokan edicts use the Brahmi script (Kharoshthi appears only in the north-west).", "History", "Ancient India", 2),
  Q("The Harappa (Indus) civilisation site of Harappa stands on the bank of river:", ["Indus", "Ravi", "Sutlej", "Beas"], 1, "Harappa is on the banks of the Ravi in present-day Pakistan.", "History", "Ancient India", 2),
  Q("Swami Vivekananda addressed the World Parliament of Religions at Chicago in:", ["1891", "1892", "1893", "1895"], 2, "His famous speech beginning 'Sisters and Brothers of America' was delivered in September 1893.", "History", "Modern India", 2),
  Q("The Partition of Bengal (1905) was carried out by:", ["Lord Ripon", "Lord Curzon", "Lord Minto", "Lord Hardinge"], 1, "Viceroy Lord Curzon partitioned Bengal in 1905; it was annulled in 1911.", "History", "Modern India", 1),

  /* ---------- Indian Polity (+10) ---------- */
  Q("Article 21 of the Indian Constitution guarantees:", ["Right to Equality", "Right to Freedom of Religion", "Right to Life and Personal Liberty", "Right against Exploitation"], 2, "Article 21: 'No person shall be deprived of his life or personal liberty except according to procedure established by law.'", "Indian Polity", "Fundamental Rights", 1),
  Q("The term of the President of India is:", ["4 years", "5 years", "6 years", "7 years"], 1, "The President holds office for 5 years (Article 56).", "Indian Polity", "Union Executive", 1),
  Q("Fundamental Duties were added to the Constitution by:", ["42nd Amendment, 1976", "44th Amendment, 1978", "52nd Amendment, 1985", "73rd Amendment, 1992"], 0, "The 42nd Amendment (1976), on the Swaran Singh Committee's recommendation, added Part IVA.", "Indian Polity", "Amendments", 2),
  Q("How many members does the President nominate to the Rajya Sabha?", ["10", "12", "15", "2"], 1, "12 members are nominated for distinction in art, literature, science and social service (Article 80).", "Indian Polity", "Parliament", 1),
  Q("Panchayati Raj institutions got constitutional status through:", ["42nd Amendment", "52nd Amendment", "73rd Amendment", "86th Amendment"], 2, "The 73rd Amendment Act, 1992 added Part IX for panchayats.", "Indian Polity", "Local Governance", 1),
  Q("The Right to Education (Article 21A) covers children of age:", ["5–12 years", "6–14 years", "6–16 years", "7–18 years"], 1, "Free and compulsory education for ages 6–14 (86th Amendment, 2002; RTE Act 2009).", "Indian Polity", "Fundamental Rights", 1),
  Q("Judges of the Supreme Court retire at the age of:", ["60", "62", "65", "70"], 2, "Supreme Court judges retire at 65 (High Court judges at 62).", "Indian Polity", "Judiciary", 2),
  Q("The Finance Commission is constituted under Article:", ["263", "280", "312", "368"], 1, "Article 280 provides for a Finance Commission every five years.", "Indian Polity", "Constitutional Bodies", 2),
  Q("National Emergency is proclaimed under Article:", ["352", "356", "360", "368"], 0, "Article 352 — war, external aggression or armed rebellion.", "Indian Polity", "Emergency", 1),
  Q("Directive Principles of State Policy are placed in:", ["Part II", "Part III", "Part IV", "Part V"], 2, "Part IV (Articles 36–51); Fundamental Rights are in Part III.", "Indian Polity", "DPSP", 1),

  /* ---------- Geography (+12) ---------- */
  Q("The longest river of India (by length within India) is:", ["Yamuna", "Brahmaputra", "Ganga", "Godavari"], 2, "The Ganga flows about 2,525 km. The Brahmaputra is longer overall but mostly outside India.", "Geography", "Rivers", 1),
  Q("The Sundarbans delta is formed by the combined delta of:", ["Ganga–Brahmaputra–Meghna", "Mahanadi–Godavari", "Krishna–Kaveri", "Narmada–Tapi"], 0, "The GBM delta is the world's largest river delta — home of the Sundari mangroves.", "Geography", "Physical Geography", 2),
  Q("The Thar Desert lies mainly in which state?", ["Gujarat", "Rajasthan", "Haryana", "Punjab"], 1, "Most of the Thar (Great Indian Desert) lies in western Rajasthan.", "Geography", "Indian Geography", 1),
  Q("The largest Indian state by area is:", ["Madhya Pradesh", "Maharashtra", "Rajasthan", "Uttar Pradesh"], 2, "Rajasthan (~3.42 lakh km²) is the largest; Madhya Pradesh is second.", "Geography", "Indian Geography", 1),
  Q("The Tropic of Cancer passes through which of these states?", ["Odisha", "West Bengal", "Bihar", "Assam"], 1, "It passes through 8 states including West Bengal (through the Nadia–Bardhaman belt).", "Geography", "Physical Geography", 2),
  Q("Which river is called the 'Sorrow of Bengal'?", ["Teesta", "Damodar", "Subarnarekha", "Ajay"], 1, "The Damodar earned this name for its devastating floods in the Bengal plains.", "Geography", "Rivers", 1),
  Q("Kanchenjunga, India's highest peak (in Sikkim), is the world's ___ highest peak.", ["Second", "Third", "Fourth", "Fifth"], 1, "Kanchenjunga (8,586 m) is the third highest after Everest and K2.", "Geography", "Physical Geography", 2),
  Q("Black soil, ideal for cotton, is also called:", ["Alluvial soil", "Regur soil", "Laterite soil", "Red soil"], 1, "Black cotton soil = Regur, formed from Deccan lava rocks.", "Geography", "Soils", 1),
  Q("Most of India's rain comes from:", ["North-East Monsoon", "South-West Monsoon", "Western Disturbances", "Cyclones"], 1, "The South-West Monsoon (June–September) brings roughly 75% of India's annual rainfall.", "Geography", "Climate", 1),
  Q("The largest district of West Bengal by area is:", ["Paschim Medinipur", "South 24 Parganas", "Bankura", "Murshidabad"], 1, "South 24 Parganas is WB's largest district by area (Purba Medinipur leads in population).", "Geography", "WB Geography", 2),
  Q("In Tibet, the Brahmaputra is known as:", ["Tsangpo", "Dihang", "Jamuna", "Lohit"], 0, "It flows east as the Yarlung Tsangpo in Tibet, enters India as Siang/Dihang.", "Geography", "Rivers", 2),
  Q("Darjeeling Himalayan Railway is recognised by UNESCO as a:", ["Natural Heritage Site", "World Heritage Railway", "Biosphere Reserve", "Ramsar Site"], 1, "The 'Toy Train' (1881) is a UNESCO World Heritage Site since 1999.", "Geography", "WB Geography", 1),

  /* ---------- General Science (+12) ---------- */
  Q("The SI unit of force is:", ["Joule", "Newton", "Pascal", "Watt"], 1, "Force is measured in newton (N). Joule is energy, Pascal pressure, Watt power.", "General Science", "Physics", 1),
  Q("The pH of a neutral solution at room temperature is:", ["0", "1", "7", "14"], 2, "pH 7 is neutral; below 7 acidic, above 7 alkaline.", "General Science", "Chemistry", 1),
  Q("During photosynthesis, plants release:", ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"], 1, "Plants take in CO₂ and release oxygen during photosynthesis.", "General Science", "Biology", 1),
  Q("The human heart has how many chambers?", ["Two", "Three", "Four", "Five"], 2, "Four chambers: two atria (upper) and two ventricles (lower).", "General Science", "Biology", 1),
  Q("Which vitamin does our skin make with sunlight?", ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin B12"], 2, "Sunlight helps the skin produce Vitamin D; its deficiency causes rickets in children.", "General Science", "Biology", 1),
  Q("The chemical symbol for gold is:", ["Gd", "Go", "Au", "Ag"], 2, "Au comes from 'aurum', the Latin name for gold. Ag is silver.", "General Science", "Chemistry", 1),
  Q("The speed of light in vacuum is about:", ["3 × 10⁶ m/s", "3 × 10⁸ m/s", "1.5 × 10⁸ m/s", "3 × 10¹⁰ m/s"], 1, "Light travels at approximately 3 lakh km per second = 3 × 10⁸ m/s.", "General Science", "Physics", 2),
  Q("Lemon juice contains which acid?", ["Acetic acid", "Citric acid", "Tartaric acid", "Lactic acid"], 1, "Citrus fruits contain citric acid (vinegar has acetic acid, curd lactic acid).", "General Science", "Chemistry", 1),
  Q("Red Blood Cells (RBCs) mainly carry:", ["Carbon dioxide to lungs only", "Oxygen to body cells", "Platelets", "Hormones"], 1, "Haemoglobin in RBCs carries oxygen from the lungs to every cell of the body.", "General Science", "Biology", 1),
  Q("'Dry ice' is the solid form of:", ["Nitrogen", "Oxygen", "Carbon dioxide", "Hydrogen"], 2, "Dry ice is frozen carbon dioxide, used for cold storage without melting into liquid.", "General Science", "Chemistry", 2),
  Q("Joule is the SI unit of:", ["Force", "Work and Energy", "Power", "Pressure"], 1, "Both work and energy are measured in joule.", "General Science", "Physics", 1),
  Q("Dengue fever is spread by the bite of:", ["Housefly", "Anopheles mosquito", "Aedes mosquito", "Sandfly"], 2, "Aedes aegypti mosquitoes spread dengue (Anopheles spreads malaria).", "General Science", "Biology", 2),

  /* ---------- Computer Basics (+12) ---------- */
  Q("CPU stands for:", ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Processing Unit"], 0, "The CPU is the 'brain' of the computer that processes all instructions.", "Computer Basics", "Fundamentals", 1),
  Q("1 Kilobyte (KB) is equal to:", ["1000 bytes", "1024 bytes", "1000 bits", "512 bytes"], 1, "In computing, 1 KB = 1024 bytes (and 1 byte = 8 bits).", "Computer Basics", "Fundamentals", 1),
  Q("Binary number system uses only the digits:", ["0 and 9", "1 and 2", "0 and 1", "0 to 9"], 2, "Computers work in binary — only 0 and 1.", "Computer Basics", "Fundamentals", 1),
  Q("A modern MS Word document has the file extension:", [".txt", ".docx", ".pdf", ".xls"], 1, ".docx is Word's standard format; .xls/.xlsx belong to Excel.", "Computer Basics", "MS Office", 1),
  Q("The keyboard shortcut for PASTE is:", ["Ctrl + C", "Ctrl + X", "Ctrl + V", "Ctrl + P"], 2, "Ctrl+C copies, Ctrl+X cuts, Ctrl+V pastes, Ctrl+P prints.", "Computer Basics", "Shortcuts", 1),
  Q("URL stands for:", ["Universal Resource Link", "Uniform Resource Locator", "Unified Reference Location", "Universal Reference Locator"], 1, "A URL is the address of a page/resource on the internet.", "Computer Basics", "Internet", 1),
  Q("Which memory loses its data when the computer is switched off?", ["ROM", "Hard Disk", "RAM", "Pen Drive"], 2, "RAM is volatile (temporary); ROM and storage devices retain data.", "Computer Basics", "Fundamentals", 2),
  Q("Which of these is an INPUT device?", ["Monitor", "Printer", "Keyboard", "Speaker"], 2, "Keyboard sends data into the computer; monitor, printer and speaker are output devices.", "Computer Basics", "Fundamentals", 1),
  Q("Which of these is an operating system?", ["MS Excel", "Windows", "Google Chrome", "Photoshop"], 1, "Windows is an operating system; the others are application software.", "Computer Basics", "Fundamentals", 1),
  Q("'Phishing' in cyber safety means:", ["Catching fish online", "Fake emails/messages stealing your passwords and money", "A computer game", "Speeding up the internet"], 1, "Phishing tricks people into revealing OTPs, passwords or bank details. Never share OTPs.", "Computer Basics", "Cyber Safety", 2),
  Q("The first page of a website is called its:", ["Webpage", "Homepage", "Index file only", "Bookmark"], 1, "The main entry page of a website is its homepage.", "Computer Basics", "Internet", 1),
  Q("Which storage is the largest?", ["1 MB", "1 GB", "1 TB", "1 KB"], 2, "KB < MB < GB < TB. 1 TB = 1024 GB.", "Computer Basics", "Fundamentals", 2),

  /* ---------- Child Pedagogy (TET) (+12) ---------- */
  Q("Piaget divided cognitive development into how many stages?", ["Three", "Four", "Five", "Six"], 1, "Four stages: Sensorimotor, Pre-operational, Concrete Operational, Formal Operational.", "Child Pedagogy (TET)", "Child Development", 1),
  Q("'Zone of Proximal Development' (ZPD) is Vygotsky's idea about:", ["Physical growth", "What a child can do with guidance beyond independent ability", "Exam marks", "Classroom size"], 1, "ZPD = the gap between what a child does alone and what they achieve with a teacher's/peer's help.", "Child Pedagogy (TET)", "Learning Theories", 2),
  Q("Under the RTE Act, free and compulsory education is for children aged:", ["4–10 years", "6–14 years", "5–15 years", "6–18 years"], 1, "The Right to Education Act 2009 covers ages 6–14.", "Child Pedagogy (TET)", "RTE & Policy", 1),
  Q("Child-centred education mainly means learning planned around:", ["The textbook only", "The child's needs, interests and pace", "The teacher's convenience", "Examination dates"], 1, "Child-centred teaching starts from the learner — their interests, experience and speed.", "Child Pedagogy (TET)", "Teaching Methods", 1),
  Q("Assessment done DURING teaching to improve learning is called:", ["Summative assessment", "Formative assessment", "Annual examination", "Entrance test"], 1, "Formative assessment happens during the learning process (quizzes, observation, feedback).", "Child Pedagogy (TET)", "Assessment", 2),
  Q("Dyslexia is primarily a difficulty in:", ["Hearing", "Reading and language processing", "Walking", "Seeing colours"], 1, "Dyslexia affects reading/spelling despite normal intelligence; such children need patient, multi-sensory teaching.", "Child Pedagogy (TET)", "Inclusive Education", 2),
  Q("For gifted children, a teacher should provide:", ["Only repetition of easy work", "Enrichment and challenging activities", "Isolation from class", "Less homework always"], 1, "Gifted learners need enrichment — deeper, creative and challenging tasks.", "Child Pedagogy (TET)", "Individual Differences", 2),
  Q("A child who studies because she LOVES the subject shows:", ["External motivation", "Intrinsic motivation", "Fear motivation", "Prize motivation"], 1, "Intrinsic motivation comes from interest and joy in the activity itself.", "Child Pedagogy (TET)", "Motivation", 1),
  Q("Development generally proceeds from:", ["Specific to general", "General to specific", "Random to fixed", "Complex to simple only"], 1, "Children first show general responses, then refined specific skills (a development principle).", "Child Pedagogy (TET)", "Child Development", 2),
  Q("The Kindergarten (play-way) method was introduced by:", ["Montessori", "Froebel", "Tagore", "Gandhi"], 1, "Friedrich Froebel founded Kindergarten — learning through play, gifts and songs.", "Child Pedagogy (TET)", "Teaching Methods", 2),
  Q("CCE in school education stands for:", ["Central Certificate Examination", "Continuous and Comprehensive Evaluation", "Child Centred Education", "Common Curriculum Exam"], 1, "CCE evaluates scholastic and co-scholastic areas continuously through the year.", "Child Pedagogy (TET)", "Assessment", 1),
  Q("Children learn language best through:", ["Only grammar rules", "Listening, speaking and interacting with others", "Copying silently", "Memorising the dictionary"], 1, "Language grows through real communication — listening, talking, stories and play.", "Child Pedagogy (TET)", "Language Learning", 1),

  /* ---------- Bengali / বাংলা (+12) ---------- */
  Q("সন্ধি বিচ্ছেদ করুন: 'বিদ্যালয়' =", ["বিদ্যা + লয়", "বিদ্যা + আলয়", "বিদি + আলয়", "বিদ্যা + অলয়"], 1, "বিদ্যা + আলয় = বিদ্যালয় (আ + আ = আ, স্বরসন্ধি)।", "Bengali / বাংলা", "সন্ধি", 1),
  Q("'মাতা-পিতা' কোন সমাসের উদাহরণ?", ["দ্বিগু", "দ্বন্দ্ব", "তৎপুরুষ", "বহুব্রীহি"], 1, "দুটি পদের সমান মর্যাদা ও 'ও' যোগে দ্বন্দ্ব সমাস: মাতা ও পিতা।", "Bengali / বাংলা", "সমাস", 1),
  Q("'রাম বই পড়ছে' — বাক্যে 'বই' কোন কারক?", ["কর্তৃ", "কর্ম", "করণ", "অপাদান"], 1, "ক্রিয়ার object (যাকে/যা করা হয়) হল কর্ম কারক।", "Bengali / বাংলা", "কারক", 2),
  Q("সাধু ভাষার 'করিতেছি' শব্দের চলিত রূপ:", ["করিতে আছি", "করছি", "করিলাম", "করতাম"], 1, "চলিত ভাষায় 'করিতেছি' হয় 'করছি'।", "Bengali / বাংলা", "সাধু-চলিত", 1),
  Q("বাংলা বর্ণমালায় স্বরবর্ণের সংখ্যা কত?", ["10", "11", "12", "39"], 1, "বাংলায় স্বরবর্ণ ১১টি (অ থেকে ঔ পর্যন্ত)।", "Bengali / বাংলা", "বর্ণমালা", 1),
  Q("বাংলা বর্ণমালায় ব্যঞ্জনবর্ণের সংখ্যা কত?", ["35", "37", "39", "41"], 2, "ব্যঞ্জনবর্ণ ৩৯টি (ক থেকে পর্যন্ত)।", "Bengali / বাংলা", "বর্ণমালা", 2),
  Q("'হাত' শব্দটি কোন শ্রেণির? (মূল: সংস্কৃত 'হস্ত')", ["তৎসম", "তদ্ভব", "দেশি", "বিদেশি"], 1, "সংস্কৃত থেকে পরিবর্তিত হয়ে আসা শব্দ তদ্ভব — হস্ত → হাত।", "Bengali / বাংলা", "শব্দ ভাণ্ডার", 2),
  Q("'সূর্য' শব্দের সমার্থক শব্দ কোনটি?", ["শশী", "রবি", "তারা", "মেঘ"], 1, "সূর্যের সমার্থক: রবি, ভানু, দিবাকর। শশী হল চন্দ্র।", "Bengali / বাংলা", "সমার্থক শব্দ", 1),
  Q("'আলো' শব্দের বিপরীত শব্দ:", ["উজ্জ্বল", "অন্ধকার", "ঝলক", "দিন"], 1, "আলোর বিপরীত অন্ধকার।", "Bengali / বাংলা", "বিপরীত শব্দ", 1),
  Q("বাগধারা 'কাঁচকলা দেখানো' অর্থ:", ["কলা খাওয়ানো", "ঠকানো বা ফাঁকি দেওয়া", "রাগ করা", "খুব খুশি হওয়া"], 1, "কাঁচকলা দেখানো মানে প্রতারণা করা/ঠকিয়ে দেওয়া।", "Bengali / বাংলা", "বাগধারা", 2),
  Q("রবীন্দ্রনাথ ঠাকুর কোন গ্রন্থের জন্য নোবেল পুরস্কার পান?", ["গোরা", "গীতাঞ্জলি", "ঘরে বাইরে", "শেষের কবিতা"], 1, "গীতাঞ্জলি (Song Offerings) গ্রন্থের জন্য 1913 সালে তিনি সাহিত্যে নোবেল পান।", "Bengali / বাংলা", "সাহিত্য", 1),
  Q("'অ' থেকে 'ঔ' পর্যন্ত বর্ণগুলিকে একত্রে বলে:", ["ব্যঞ্জনবর্ণ", "স্বরবর্ণ", "যুক্তবর্ণ", "মাত্রা"], 1, "যেসব বর্ণ অন্য বর্ণের সাহায্য ছাড়া উচ্চারিত হয়, তারা স্বরবর্ণ।", "Bengali / বাংলা", "বর্ণমালা", 1),

  /* ---------- Indian Economy (+15) ---------- */
  Q("The Reserve Bank of India (RBI) was established in:", ["1935", "1947", "1950", "1969"], 0, "RBI began operations on 1 April 1935 and was nationalised in 1949.", "Indian Economy", "Banking", 1),
  Q("GST (Goods and Services Tax) was launched in India in:", ["2015", "2016", "2017", "2018"], 2, "GST came into force on 1 July 2017 — 'One Nation, One Tax'.", "Indian Economy", "Taxation", 1),
  Q("NITI Aayog replaced which body in 2015?", ["Finance Commission", "Planning Commission", "Election Commission", "SEBI"], 1, "NITI Aayog was formed on 1 January 2015 in place of the Planning Commission.", "Indian Economy", "Institutions", 1),
  Q("Fiscal deficit means:", ["Excess of imports over exports", "Govt's total expenditure minus total receipts (excluding borrowings)", "RBI's loss", "State debt only"], 1, "Fiscal deficit shows how much the government must borrow in a year.", "Indian Economy", "Budget", 2),
  Q("India's First Five Year Plan began in:", ["1947", "1950", "1951", "1956"], 2, "The First Plan ran 1951–56, focusing mainly on agriculture.", "Indian Economy", "Planning", 1),
  Q("Currency notes in India are mainly issued by:", ["Ministry of Finance", "RBI", "SBI", "NITI Aayog"], 1, "The RBI issues banknotes (the one-rupee note is issued by the Finance Ministry).", "Indian Economy", "Banking", 1),
  Q("SEBI regulates:", ["Banks", "Stock markets and securities", "Insurance only", "Railways"], 1, "SEBI (Securities and Exchange Board of India) protects investors in the share market.", "Indian Economy", "Institutions", 2),
  Q("Agriculture belongs to which sector of the economy?", ["Primary", "Secondary", "Tertiary", "Quaternary"], 0, "Primary sector = farming, fishing, mining — activities using natural resources directly.", "Indian Economy", "Basics", 1),
  Q("The Green Revolution in India mainly boosted the production of:", ["Tea", "Wheat and rice", "Cotton", "Jute"], 1, "High-yielding seeds, irrigation and fertilisers raised wheat (then rice) output from the 1960s.", "Indian Economy", "Agriculture", 1),
  Q("The Union Budget is presented in Parliament by the:", ["Prime Minister", "RBI Governor", "Finance Minister", "President"], 2, "The Finance Minister presents the Annual Financial Statement (Budget).", "Indian Economy", "Budget", 1),
  Q("Which of these is a DIRECT tax?", ["GST", "Customs duty", "Income Tax", "Excise duty"], 2, "Income tax is paid directly by the earner; GST/customs are indirect taxes.", "Indian Economy", "Taxation", 2),
  Q("MGNREGA guarantees how many days of wage employment per rural household per year?", ["50 days", "75 days", "100 days", "150 days"], 2, "MGNREGA promises 100 days of unskilled manual work to rural households.", "Indian Economy", "Schemes", 1),
  Q("'Inflation' means:", ["Fall in prices", "General rise in prices over time", "Rise in exports", "Fall in money supply"], 1, "Inflation reduces the purchasing power of money as prices rise.", "Indian Economy", "Basics", 1),
  Q("The headquarters of the RBI is in:", ["Delhi", "Kolkata", "Mumbai", "Chennai"], 2, "RBI's central office moved to Mumbai (it began in Kolkata in 1935).", "Indian Economy", "Banking", 2),
  Q("PM Jan Dhan Yojana is mainly about:", ["Free electricity", "Bank accounts and financial inclusion for all", "Free housing", "Crop insurance only"], 1, "Jan Dhan (2014) brought crores of unbanked families into the banking system.", "Indian Economy", "Schemes", 1),
];
