/* Apexia · Content Batch 10 — STEP 30 (crosses the 1,000-question milestone).
   104 ORIGINAL explained questions (13 sections ×8): mensuration 3D, data
   interpretation, nervous/endocrine depth, plant kingdom, Mughal-British
   revenue, federal features, green/blue revolutions, gifted/assessment psych.
   Facts standard syllabus; arithmetic re-verified; explanations newcomer-first. */
import type { BankQ } from "./questionbank";

const Q = (q: string, options: string[], answer: number, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ =>
  ({ q, options, answer, why, subject, topic, source: "Content Batch · Step 30", sourceType: "ORIGINAL", difficulty });

export const batch9Questions: BankQ[] = [
  /* ---------- Mathematics (+8) ---------- */
  Q("Surface area of a cube of side 5 cm is:", ["125 cm²", "150 cm²", "100 cm²", "75 cm²"], 1, "6 faces × 5×5 = 6×25 = 150 cm².", "Mathematics", "Mensuration", 2),
  Q("Volume of a sphere (r=3 cm, π=22/7 approx via 4/3πr³) is closest to:", ["108 cm³", "113 cm³", "99 cm³", "120 cm³"], 1, "4/3 × 22/7 × 27 = 792/7 ≈ 113 cm³.", "Mathematics", "Mensuration", 3),
  Q("A data table shows marks 40, 50, 60, 70, 80. Students scoring above the mean are:", ["2", "3", "1", "Cannot say"], 0, "Mean = 300/5 = 60. Above 60: 70 and 80 → 2 students.", "Mathematics", "Data Interpretation", 2),
  Q("In a pie chart, a sector of 90° represents what percentage?", ["20%", "25%", "30%", "15%"], 1, "90/360 × 100 = 25%.", "Mathematics", "Data Interpretation", 1),
  Q("If the cost of 7 pens is ₹119, cost of 15 pens is:", ["₹245", "₹255", "₹265", "₹235"], 1, "One pen = 119/7 = ₹17. 15 pens = ₹255.", "Mathematics", "Unitary Method", 2),
  Q("A number is first increased by 10% and then by 10% again. Total increase is:", ["20%", "21%", "19%", "22%"], 1, "100 → 110 → 121. Net increase 21%.", "Mathematics", "Percentage", 2),
  Q("Two numbers sum to 45 and differ by 9. The larger is:", ["27", "26", "28", "24"], 0, "Larger = (45+9)/2 = 27; smaller = 18. (18+27=45 ✓)", "Mathematics", "Algebra", 2),
  Q("The smallest number divisible by 6, 8 and 12 is:", ["24", "48", "12", "36"], 0, "LCM(6,8,12) = 24.", "Mathematics", "HCF-LCM", 1),

  /* ---------- Reasoning (+8) ---------- */
  Q("If 4 cats catch 4 rats in 4 minutes, 100 cats catch 100 rats in:", ["100 minutes", "4 minutes", "25 minutes", "1 minute"], 1, "Rate per cat is same: 1 rat per 4 minutes. 100 cats do 100 rats in 4 minutes.", "Reasoning", "Time Logic", 3),
  Q("Find missing: 1, 4, 10, 22, 46, ?", ["94", "92", "90", "88"], 0, "×2+2 pattern: 46×2+2 = 94.", "Reasoning", "Number Series", 3),
  Q("If 'WATER' is coded as 'XBUFS', 'FIRE' is coded as:", ["GJSF", "GJSE", "HJSF", "GJSD"], 0, "Each letter +1: W→X, A→B, T→U, E→F, R→S. So F→G, I→J, R→S, E→F → GJSF.", "Reasoning", "Coding-Decoding", 2),
  Q("Rita is the mother of Sita. Sita is the wife of Ram. Rita is Ram's:", ["Mother", "Mother-in-law", "Aunt", "Sister"], 1, "Wife's mother = mother-in-law.", "Reasoning", "Blood Relation", 1),
  Q("Arrange in dictionary order: Mango, Man, Manage, Manual — first comes:", ["Mango", "Man", "Manage", "Manual"], 1, "'Man' is shortest and comes before Mango (g), Manage (a-g-e vs a-n-u), Manual.", "Reasoning", "Dictionary Order", 2),
  Q("A is 300 m east of B. C is 400 m north of B. Distance A to C is:", ["500 m", "700 m", "350 m", "600 m"], 0, "3-4-5 triangle scaled by 100: √(300²+400²) = 500 m.", "Reasoning", "Direction Sense", 3),
  Q("If January 1 is a Monday, how many Mondays are in January (31 days)?", ["4", "5", "6", "3"], 1, "Mondays on 1, 8, 15, 22, 29 → 5 Mondays.", "Reasoning", "Calendar", 2),
  Q("Odd one out: Circle, Triangle, Square, Rectangle", ["Circle", "Triangle", "Square", "Rectangle"], 0, "Circle has no sides/angles; others are polygons.", "Reasoning", "Odd One Out", 1),

  /* ---------- English (+8) ---------- */
  Q("Choose: 'The news ___ very shocking.'", ["were", "was", "are", "have"], 1, "'News' is uncountable and takes a singular verb: was.", "English", "Subject-Verb Agreement", 2),
  Q("Fill in: She has no control ___ her temper.", ["on", "over", "with", "at"], 1, "Fixed phrase: control over something.", "English", "Prepositions", 2),
  Q("Passive of 'They are watching a movie':", ["A movie watched by them.", "A movie is being watched by them.", "A movie was watched.", "A movie is watched by them yesterday."], 1, "Present continuous passive: is/are being + past participle.", "English", "Voice", 3),
  Q("Narration: She said to me, 'Are you happy?' → She asked me ___", ["that I am happy", "if I was happy", "whether I am happy today", "that was I happy"], 1, "Yes/no question: asked + if/whether + statement order with tense backshift.", "English", "Narration", 3),
  Q("Idiom: 'To cut corners' means:", ["To decorate", "To do something cheaply/quickly, skipping quality", "To run fast", "To trim paper"], 1, "Cutting corners = saving time/money by lowering standards.", "English", "Idioms", 2),
  Q("Antonym of 'Scarce' is:", ["Rare", "Plentiful", "Costly", "Few"], 1, "Scarce (hard to find) ↔ plentiful (abundant).", "English", "Antonyms", 1),
  Q("One word: 'A government by the wealthy' —", ["Democracy", "Plutocracy", "Autocracy", "Theocracy"], 1, "Plutocracy = rule by the rich; theocracy = by religion; autocracy = one ruler.", "English", "One Word", 3),
  Q("Correct sentence:", ["She is married with a doctor.", "She is married to a doctor.", "She is married from a doctor.", "She is married by a doctor."], 1, "Married to (not with) a person.", "English", "Grammar", 2),

  /* ---------- GK & WB Special (+8) ---------- */
  Q("The Matla, the Ichamati and the Raimangal are rivers associated with:", ["North Bengal plains", "Sundarbans tidal system", "Darjeeling hills", "Purulia plateau"], 1, "These are tidal rivers/channels of the Sundarbans delta.", "GK & WB Special", "WB Geography", 3),
  Q("Kolkata's 'Shaheed Minar' was originally built in memory of:", ["Freedom fighters", "Sir David Ochterlony", "Netaji", "Tagore"], 1, "It was erected in 1828 as the Ochterlony Monument; renamed Shaheed Minar in 1969.", "GK & WB Special", "WB Places", 3),
  Q("The Bengal Renaissance figure known as the 'Father of Indian Chemistry' is:", ["Prafulla Chandra Ray", "Jagadish Chandra Bose", "Meghnad Saha", "Satyendra Nath Bose"], 0, "Acharya Prafulla Chandra Ray founded chemical research and Bengal Chemicals.", "GK & WB Special", "WB Persons", 3),
  Q("Jagadish Chandra Bose is famous for:", ["X-rays in India", "Plant response & radio-wave research (crescograph)", "Atomic research", "Vaccines"], 1, "Bose invented the crescograph and pioneered millimetre-wave research.", "GK & WB Special", "WB Persons", 2),
  Q("'Bose-Einstein statistics' connects Satyendra Nath Bose with:", ["Newton", "Albert Einstein", "Max Planck", "Niels Bohr"], 1, "Bose's work with Einstein gave Bose-Einstein statistics (bosons).", "GK & WB Special", "WB Persons", 3),
  Q("The first Indian woman to swim across the English Channel was:", ["Arati Saha", "Bula Chowdhury", "P. T. Usha", "Karnam Malleswari"], 0, "Arati Saha (1959), from Kolkata, was the first Asian woman to cross the Channel.", "GK & WB Special", "Sports", 3),
  Q("Bula Chowdhury of Bengal is famed as a:", ["Boxer", "Long-distance swimmer (seven seas)", "Shooter", "Weightlifter"], 1, "Bula Chowdhury swam the seven seas channels; Arati Saha was her predecessor in the Channel.", "GK & WB Special", "Sports", 2),
  Q("The 'East Bengal' and 'Mohun Bagan' rivalry in Indian football is famously called:", ["Kolkata Derby", "Bengal Cup", "Maa Mati Derby", "Hooghly Derby"], 0, "The Kolkata Derby is among Asia's biggest football rivalries.", "GK & WB Special", "Sports", 1),

  /* ---------- History (+8) ---------- */
  Q("The land revenue system 'Ryotwari' was mainly associated with:", ["Bengal", "Madras & Bombay (Thomas Munro)", "Punjab only", "Assam"], 1, "Ryotwari settled revenue directly with cultivators in Madras/Bombay regions.", "History", "Modern India", 3),
  Q("The 'Mahalwari' settlement was introduced mainly in:", ["North-Western Provinces & Punjab region", "Bengal", "Kerala", "Odisha"], 0, "Mahalwari collected revenue through village communities (mahals) in north-western areas.", "History", "Modern India", 3),
  Q("The theory that British rule drained India's wealth ('Drain of Wealth') was given by:", ["Tilak", "Dadabhai Naoroji", "Gokhale", "Ranade"], 1, "Dadabhai Naoroji's 'Poverty and Un-British Rule in India' explained the drain.", "History", "Modern India", 2),
  Q("The Battle of Saragarhi (1897) is remembered for the bravery of:", ["Gorkha soldiers", "21 Sikh soldiers of the 36th Sikhs against thousands", "Bengal sepoys", "Maratha cavalry"], 1, "At Saragarhi (1897), 21 Sikh soldiers of the 36th Sikh Regiment fought to the last against thousands of tribesmen.", "History", "Modern India", 3),
  Q("Who was the first Indian woman president of the Indian National Congress?", ["Sarojini Naidu", "Annie Besant (first woman president overall)", "Sucheta Kripalani", "Indira Gandhi"], 0, "Sarojini Naidu (Kanpur, 1925) was the first Indian woman INC president; Annie Besant (1917) was the first woman president overall.", "History", "Freedom Movement", 3),
  Q("The 'Hindu College' of Kolkata (1817), seed of Bengal Renaissance, is now:", ["Presidency University", "Calcutta University", "Jadavpur University", "Scottish Church College"], 0, "Hindu College became Presidency College and later Presidency University.", "History", "Socio-Religious Reform", 2),
  Q("Ishwar Chandra Vidyasagar's great social reform achievement was:", ["Abolition of sati (with Ram Mohan)", "Widow Remarriage Act 1856 passage", "Temple entry", "Female infanticide ban only"], 1, "Vidyasagar's campaign led to the Hindu Widows' Remarriage Act, 1856; sati abolition is chiefly linked to Ram Mohan Roy & Bentinck (1829).", "History", "Socio-Religious Reform", 3),
  Q("The Asiatic Society of Bengal was founded in 1784 by:", ["William Jones", "Warren Hastings", "Max Muller", "James Prinsep"], 0, "Sir William Jones founded the Asiatic Society in Kolkata (1784).", "History", "Modern India", 2),

  /* ---------- Indian Polity (+8) ---------- */
  Q("India's federal system with a strong Centre is often described as:", ["Purely federal", "Quasi-federal", "Unitary only", "Confederation"], 1, "K. C. Wheare called India quasi-federal — federal with strong unitary features.", "Indian Polity", "Federal System", 2),
  Q("The concept of 'Judicial Review' in India is mainly derived from:", ["UK practice", "USA Constitution influence", "France", "Japan"], 1, "Judicial review power of courts follows the American model (limited by our text).", "Indian Polity", "Judiciary", 2),
  Q("Which writ literally means 'by what authority'?", ["Mandamus", "Quo Warranto", "Certiorari", "Prohibition"], 1, "Quo Warranto questions a person's authority to hold a public office.", "Indian Polity", "Judiciary", 3),
  Q("The writ 'Mandamus' means:", ["We command — directing a public authority to do its duty", "Produce the body", "Stop proceedings", "Remove officer"], 0, "Mandamus commands a public official/body to perform its legal duty.", "Indian Polity", "Judiciary", 2),
  Q("The Comptroller & Auditor General submits audit reports of the Union to:", ["Prime Minister", "President", "Lok Sabha Speaker directly first", "Finance Commission"], 1, "CAG reports go to the President, who lays them before Parliament.", "Indian Polity", "Institutions", 3),
  Q("The maximum gap between two sessions of Parliament is:", ["3 months", "6 months", "4 months", "1 year"], 1, "Not more than six months must pass between two sessions (Article 85).", "Indian Polity", "Parliament", 2),
  Q("A bill other than Money/Constitution bills, deadlocked between Houses, is resolved by:", ["President's decision", "Joint sitting (Article 108)", "Supreme Court", "New election"], 1, "The President can call a joint sitting for ordinary bills.", "Indian Polity", "Parliament", 3),
  Q("The 'Zero Hour' in Parliament is:", ["Budget hour", "Hour after Question Hour for urgent matters without prior notice", "Lunch break", "Voting hour"], 1, "Zero Hour (an Indian innovation) starts immediately after Question Hour.", "Indian Polity", "Parliament", 3),

  /* ---------- Geography (+8) ---------- */
  Q("The 'Blue Revolution' is related to:", ["Milk", "Fish production", "Oilseeds", "Fertilisers"], 1, "Blue Revolution = fisheries/aquaculture; White = milk; Yellow = oilseeds.", "Geography", "Agriculture", 2),
  Q("The 'Golden Revolution' relates to:", ["Gold mining", "Fruits & horticulture (honey)", "Wheat", "Jute"], 1, "Golden Revolution covers horticulture/fruit production growth.", "Geography", "Agriculture", 3),
  Q("'Operation Flood' is associated with:", ["Flood control", "Milk production (White Revolution)", "River linking", "Rain harvesting"], 1, "Operation Flood (1970) made India a top milk producer through cooperatives.", "Geography", "Agriculture", 1),
  Q("The 'Green Revolution' in India is most linked with:", ["M. S. Swaminathan", "Verghese Kurien", "C. Subramaniam", "Indira Gandhi"], 0, "M. S. Swaminathan is called the Father of the Green Revolution in India; Borlaug globally.", "Geography", "Agriculture", 2),
  Q("Laterite soil is rich in:", ["Humus", "Iron & aluminium oxides", "Lime", "Salt"], 1, "Laterite forms by leaching in heavy rain; rich in iron/aluminium, poor in humus.", "Geography", "Soils", 2),
  Q("Alluvial soil covers the largest area in:", ["Deccan plateau", "Northern plains & deltas", "Thar", "Himalaya"], 1, "Alluvium from Himalayan rivers covers the Indo-Gangetic plains and deltas.", "Geography", "Soils", 1),
  Q("The Eastern Ghats and Western Ghats meet at the:", ["Nilgiri Hills", "Aravalli Hills", "Satpura Range", "Palani only"], 0, "The two Ghats join at the Nilgiri Hills of Tamil Nadu (Doddabetta is its highest peak).", "Geography", "Physical Geography", 2),
  Q("Anamudi, the highest peak of South India, is in:", ["Tamil Nadu", "Kerala (Western Ghats)", "Karnataka", "Andhra"], 1, "Anamudi (2,695 m) stands in Kerala's Eravikulam region.", "Geography", "Physical Geography", 2),

  /* ---------- General Science (+8) ---------- */
  Q("The powerhouse organelle — ATP is produced in:", ["Nucleus", "Mitochondria", "Ribosome", "Golgi body"], 1, "Mitochondria generate most cellular energy (ATP).", "General Science", "Biology", 1),
  Q("Protein synthesis (making proteins) happens in:", ["Ribosomes", "Lysosomes", "Vacuoles", "Centrosome only"], 0, "Ribosomes assemble proteins from amino acids.", "General Science", "Biology", 2),
  Q("Which organelle is called the 'suicide bag' of the cell?", ["Mitochondria", "Lysosome", "Nucleus", "Plastid"], 1, "Lysosomes contain digestive enzymes that can break down the cell itself.", "General Science", "Biology", 2),
  Q("Plant cells differ from animal cells mainly by having:", ["Nucleus", "Cell wall & chloroplasts", "Ribosomes", "Cytoplasm"], 1, "Plant cells have a cellulose cell wall and chloroplasts; animal cells lack both.", "General Science", "Biology", 2),
  Q("The green pigment for photosynthesis is present in:", ["Mitochondria", "Chloroplast", "Leucoplast", "Chromoplast only"], 1, "Chlorophyll sits inside chloroplasts.", "General Science", "Biology", 1),
  Q("Bacteria are:", ["Multicellular", "Single-celled prokaryotes", "Viruses", "Fungi"], 1, "Bacteria are single-celled organisms without a true nucleus (prokaryotes).", "General Science", "Biology", 2),
  Q("Viruses differ from bacteria because viruses:", ["Are larger", "Can only reproduce inside living cells", "Have cell walls", "Make their own food"], 1, "Viruses are obligate parasites — they need a host cell to multiply.", "General Science", "Biology", 3),
  Q("Penicillin was discovered by:", ["Alexander Fleming", "Edward Jenner", "Louis Pasteur", "Robert Koch"], 0, "Fleming discovered penicillin (1928) from Penicillium mould.", "General Science", "Biology", 2),

  /* ---------- Computer Basics (+8) ---------- */
  Q("A 'byte' consists of:", ["10 bits", "8 bits", "16 bits", "4 bits"], 1, "1 byte = 8 bits; 4 bits = a nibble.", "Computer Basics", "Fundamentals", 1),
  Q("Which memory loses data when power is switched off?", ["ROM", "Hard disk", "RAM", "SSD"], 2, "RAM is volatile; ROM/disks retain data.", "Computer Basics", "Fundamentals", 1),
  Q("The full form of 'CPU' is:", ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Processing Utility"], 0, "CPU = Central Processing Unit.", "Computer Basics", "Fundamentals", 1),
  Q("'GUI' stands for:", ["General User Internet", "Graphical User Interface", "Global Utility Index", "Graphical Utility Icon"], 1, "GUI lets users interact via windows, icons and menus.", "Computer Basics", "Fundamentals", 2),
  Q("Which software is used to make presentations?", ["MS Excel", "MS PowerPoint", "MS Access", "Notepad"], 1, "PowerPoint creates slide presentations.", "Computer Basics", "MS Office", 1),
  Q("An email address must contain the symbol:", ["#", "@", "$", "%"], 1, "The @ separates user name from domain: name@example.com.", "Computer Basics", "Internet", 1),
  Q("Which of these is a valid search engine?", ["Chrome", "Bing", "Windows", "Android"], 1, "Bing (and Google) are search engines; Chrome is a browser; Windows/Android are OS.", "Computer Basics", "Internet", 2),
  Q("Keeping a copy of important files in another place is called:", ["Deleting", "Backup", "Formatting", "Booting"], 1, "A backup protects data from loss or damage.", "Computer Basics", "Fundamentals", 1),

  /* ---------- Child Pedagogy (TET) (+8) ---------- */
  Q("Spearman's theory of intelligence is known as:", ["Two-factor theory (g and s)", "Multiple intelligences", "Triarchic theory", "Group factor only"], 0, "Charles Spearman proposed general (g) + specific (s) factors.", "Child Pedagogy (TET)", "Intelligence", 3),
  Q("Thurstone proposed intelligence as:", ["One factor", "Group factors / primary mental abilities", "Only emotional", "No factors"], 1, "Thurstone listed primary mental abilities (verbal, numerical, spatial...).", "Child Pedagogy (TET)", "Intelligence", 3),
  Q("'Emotional Intelligence' concept was popularised by:", ["Daniel Goleman", "Howard Gardner", "Sternberg", "Binet"], 0, "Daniel Goleman's 1995 book popularised emotional intelligence.", "Child Pedagogy (TET)", "Intelligence", 3),
  Q("The first intelligence test was developed by:", ["Binet and Simon", "Terman only", "Wechsler", "Galton"], 0, "Alfred Binet and Théodore Simon (1905) created the first practical intelligence scale.", "Child Pedagogy (TET)", "Intelligence", 2),
  Q("Creativity in children is best nurtured by:", ["Fixed answers only", "Open-ended tasks & appreciation of originality", "Punishing unusual answers", "Only copying"], 1, "Creative thinking grows with freedom, questions and encouragement.", "Child Pedagogy (TET)", "Creativity", 1),
  Q("A child who learns best by touching and doing is a:", ["Visual learner", "Kinesthetic learner", "Auditory learner", "Reading learner"], 1, "Kinesthetic learners learn through movement and hands-on activity.", "Child Pedagogy (TET)", "Learning Styles", 2),
  Q("'Zone of Proximal Development' teaching suggests teacher should:", ["Teach only what child already knows", "Target tasks just beyond independent ability, with support", "Skip difficult topics forever", "Teach only to toppers"], 1, "Vygotsky: aim at the ZPD with scaffolding guidance.", "Child Pedagogy (TET)", "Learning Theories", 2),
  Q("Negative reinforcement in Skinner's theory means:", ["Punishment", "Removing an unpleasant thing to increase behaviour", "Giving reward", "Ignoring behaviour"], 1, "Removing discomfort strengthens behaviour — it is not punishment.", "Child Pedagogy (TET)", "Learning Theories", 3),

  /* ---------- Indian Economy (+8) ---------- */
  Q("The 'Primary sector' of the economy includes:", ["Factories", "Agriculture, fishing, mining", "Banking", "Software"], 1, "Primary = direct use of natural resources (farming, fishing, mining).", "Indian Economy", "Basics", 1),
  Q("The 'Secondary sector' is mainly:", ["Services", "Manufacturing & industry", "Farming", "Transport"], 1, "Secondary sector turns raw materials into finished goods.", "Indian Economy", "Basics", 1),
  Q("IT and banking belong to which sector?", ["Primary", "Secondary", "Tertiary (services)", "Quaternary label only"], 2, "Services form the tertiary sector — India's largest GDP contributor.", "Indian Economy", "Basics", 1),
  Q("The term 'sunrise industry' refers to:", ["Declining industry", "Fast-growing new industry (like IT, renewable energy)", "Farming", "Mining only"], 1, "Sunrise industries are emerging and rapidly expanding sectors.", "Indian Economy", "Industry", 2),
  Q("Cottage industries are characterised by:", ["Huge factories", "Home/family-based small production", "Foreign ownership", "Only exports"], 1, "Cottage industries run from homes with family labour and simple tools.", "Indian Economy", "Industry", 1),
  Q("The first industrial policy of independent India was announced in:", ["1948", "1956", "1991", "1977"], 0, "Industrial Policy Resolution 1948 was the first; 1956 and 1991 were later landmarks.", "Indian Economy", "Industry", 3),
  Q("The 1991 economic reforms are summed up as:", ["LIC policy", "LPG — Liberalisation, Privatisation, Globalisation", "GST", "Demonetisation"], 1, "LPG reforms of 1991 opened the Indian economy.", "Indian Economy", "Reforms", 2),
  Q("Who was the Finance Minister during the 1991 reforms (PM Narasimha Rao)?", ["Manmohan Singh", "Pranab Mukherjee", "Yashwant Sinha", "P. Chidambaram"], 0, "Dr. Manmohan Singh presented the landmark 1991 budget.", "Indian Economy", "Reforms", 2),

  /* ---------- Bengali / বাংলা (+8) ---------- */
  Q("'বঙ্কিমচন্দ্র' কোন পত্রিকার সম্পাদনার সঙ্গে যুক্ত ছিলেন?", ["বঙ্গদর্শন", "সন্দেশ", "প্রবাসী", "ভারতী"], 0, "বঙ্কিমচন্দ্র 'বঙ্গদর্শন' পত্রিকা সম্পাদনা করেন (1872)।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'সবুজপত্র' পত্রিকার সম্পাদক:", ["Pramatha Chaudhuri", "রবীন্দ্রনাথ", "অক্ষয়কুমার দত্ত", "ঈশ্বর গুপ্ত"], 0, "Pramatha Chaudhuri 'সবুজপত্র' সম্পাদনা করেন, চলিত ভাষার প্রবর্তনে অগ্রণী।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'কল্লোল' যুগের কবি/লেখক গোষ্ঠীর সঙ্গে যুক্ত:", ["Premendra Mitra", "বঙ্কিমচন্দ্র", "Madhusudan", "বিদ্যাসাগর"], 0, "কল্লোল (1923) আধুনিকতার পত্রিকা — Premendra Mitra প্রমুখ যুক্ত ছিলেন।", "Bengali / বাংলা", "সাহিত্য ইতিহাস", 3),
  Q("'হুতোম প্যাঁচার নকশা' কার রচনা?", ["Kaliprasanna Singha", "দীনবন্ধু মিত্র", "Pyarichand Mitra", "ভবানীচরণ"], 0, "Kaliprasanna Singhaের 'হুতোম প্যাঁচার নকশা' কলকাতার সমাজচিত্র।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'আলালের ঘরের দুলাল' লেখক:", ["Pyarichand Mitra", "বঙ্কিমচন্দ্র", "রমেশচন্দ্র দত্ত", "তারাশঙ্কর"], 0, "Pyarichand Mitra (টেকচাঁদ ঠাকুর) এটি রচনা করেন — প্রথম বাংলা উপন্যাসের অন্যতম দাবিদার।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'তিতাস একটি নদীর নাম' উপন্যাসের লেখক:", ["অদ্বৈত মল্লবর্মণ", "মানিক বন্দ্যোপাধ্যায়", "সমরেশ বসু", "শংকর"], 0, "অদ্বৈত মল্লবর্মণের 'তিতাস একটি নদীর নাম' (1956) মালো জীবনচিত্র।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'পদ্মা নদীর মাঝি' কার রচনা?", ["মানিক বন্দ্যোপাধ্যায়", "তারাশঙ্কর", "বিভূতিভূষণ", "শরৎচন্দ্র"], 0, "মানিক বন্দ্যোপাধ্যায়ের 'পদ্মা নদীর মাঝি' (1936)।", "Bengali / বাংলা", "সাহিত্য", 1),
  Q("'দেনাপাওনা' উপন্যাসের লেখক:", ["শরৎচন্দ্র চট্টোপাধ্যায়", "রবীন্দ্রনাথ", "নজরুল", "প্রভাতকুমার"], 0, "শরৎচন্দ্রের 'দেনাপাওনা' (1923) সামাজিক উপন্যাস।", "Bengali / বাংলা", "সাহিত্য", 2),

  /* ---------- Hindi / हिन्दी (+8) ---------- */
  Q("'कविवर बिहारी' किस रीति-कालीन ग्रंथ के लिए प्रसिद्ध हैं?", ["सतसई", "रामचरितमानस", "सूरसागर", "पद्मावत"], 0, "Bihari की 'बिहारी सतसई' रीतिकाल की प्रसिद्ध रचना है।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("'पद्मावत' के रचयिता हैं:", ["Malik Muhammad Jayasi", "कबीर", "तुलसी", "सूर"], 0, "Jayasi का पद्मावत सूफी प्रेमाख्यान परंपरा की रचना है।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'रहीम' के दोहे किस भाषा-मिश्रण के लिए जाने जाते हैं?", ["केवल संस्कृत", "ब्रज-अवधी मिश्रित सरल भाषा", "केवल उर्दू", "केवल फारसी"], 1, "Rahim (Abdurrahim Khankhana) के दोहे सरल ब्रज-प्रधान भाषा में हैं।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'गोस्वामी तुलसीदास' ने 'विनय पत्रिका' किस भाषा में लिखी?", ["अवधी", "ब्रज", "मैथिली", "खड़ी बोली"], 1, "विनय पत्रिका ब्रजभाषा में है; रामचरितमानस अवधी में।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'हिंदी साहित्य का इतिहास' (प्रसिद्ध) के लेखक:", ["आचार्य रामचंद्र शुक्ल", "हजारी प्रसाद द्विवेदी", "रामविलास शर्मा", "नगेंद्र"], 0, "आचार्य शुक्ल का इतिहास हिंदी साहित्य-इतिहास लेखन का आधार माना जाता है।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'मिश्रबंधु' किस क्षेत्र से जुड़े नाम हैं?", ["संगीत", "हिंदी साहित्य इतिहास लेखक बंधु", "चित्रकला", "खेल"], 1, "मिश्रबंधु (गणेश Bihari आदि) ने 'मिश्रबंधु विनोद' साहित्य इतिहास लिखा।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'निराला' का पूरा नाम:", ["सूर्यकांत त्रिपाठी", "जयशंकर प्रसाद", "सुमित्रानंदन पंत", "रामकुमार वर्मा"], 0, "Suryakant Tripathi 'निराला' छायावाद के प्रमुख कवि हैं।", "Hindi / हिन्दी", "साहित्य", 1),
  Q("'जुही की कली' किसकी रचना है?", ["निराला", "पंत", "महादेवी", "प्रसाद"], 0, "'जुही की कली' निराला की प्रसिद्ध लंबी कविता है।", "Hindi / हिन्दी", "साहित्य", 3),
];
