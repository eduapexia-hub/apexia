/* Apexia Content Batch 4 — STEP 20 question-bank scale-up.
   +96 ORIGINAL explained questions deepening every subject pool with new
   topic areas (compound interest, syllogism, voice/narration, medieval
   history, conditioning theories, repo rates...). Same authoring ritual:
   facts standard syllabus, arithmetic re-verified. */
import type { BankQ } from "@/lib/questionbank";

const Q = (q: string, options: string[], answer: number, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ =>
  ({ q, options, answer, why, subject, topic, source: "Content Batch · Step 20", sourceType: "ORIGINAL", difficulty });

export const batch3Questions: BankQ[] = [
  /* ---------- Mathematics (+8) ---------- */
  Q("Compound interest on ₹1,000 at 10% per year for 2 years is:", ["₹200", "₹210", "₹220", "₹205"], 1, "Year 1: 1000→1100. Year 2 interest = 10% of 1100 = 110. Total CI = 100 + 110 = ₹210 (₹10 more than SI — interest on interest).", "Mathematics", "Interest", 2),
  Q("A train 200 m long running at 72 km/h crosses a pole in:", ["8 sec", "10 sec", "12 sec", "15 sec"], 1, "Speed = 72 × 5/18 = 20 m/s. Time = distance/speed = 200/20 = 10 seconds (train's own length is the distance).", "Mathematics", "Time & Speed", 2),
  Q("Two pipes fill a tank in 6 hours and 12 hours separately. Together they fill it in:", ["3 hours", "4 hours", "8 hours", "9 hours"], 1, "Per hour: 1/6 + 1/12 = 3/12 = 1/4. So together 4 hours.", "Mathematics", "Time & Work", 2),
  Q("The LCM of 12 and 18 is:", ["24", "36", "54", "72"], 1, "12 = 2²×3, 18 = 2×3². LCM = 2²×3² = 36.", "Mathematics", "HCF & LCM", 1),
  Q("An article sold at ₹660 with 10% profit has cost price:", ["₹594", "₹600", "₹620", "₹726"], 1, "SP = 110% of CP. CP = 660 × 100/110 = ₹600.", "Mathematics", "Profit & Loss", 2),
  Q("To pass, a student needs 35% of 400 marks. Passing marks are:", ["120", "130", "140", "150"], 2, "35% of 400 = 35 × 4 = 140.", "Mathematics", "Percentage", 1),
  Q("105² equals:", ["11025", "10225", "11125", "10025"], 0, "Trick for numbers near 100: 105² = (100+5)² = 10000 + 1000 + 25 = 11025.", "Mathematics", "Squares", 2),
  Q("The average of 7, 14, 21, 28 and 35 is:", ["18", "21", "24", "28"], 1, "Equal-gap series: average = middle term = 21. (Sum 105 ÷ 5 = 21.)", "Mathematics", "Average", 1),

  /* ---------- Reasoning (+8) ---------- */
  Q("Statements: All books are pens. All pens are chairs. Conclusion: All books are chairs. This conclusion is:", ["False", "True", "Doubtful", "No relation"], 1, "Books ⊂ Pens ⊂ Chairs, so every book is inside chairs. The conclusion surely follows.", "Reasoning", "Syllogism", 2),
  Q("The 18th letter of the English alphabet is:", ["Q", "R", "S", "P"], 1, "Count: A1… R is the 18th letter. Trick: EJOTY = 5,10,15,20,25 — so 18 is 3 before T(20) = R.", "Reasoning", "Alphabet Test", 1),
  Q("Next in series: 1, 8, 27, 64, ?", ["100", "121", "125", "216"], 2, "Cubes: 1³, 2³, 3³, 4³ → next 5³ = 125.", "Reasoning", "Number Series", 2),
  Q("Pointing to a photograph, Ravi says: 'She is the mother of my mother's son.' Who is the woman to Ravi?", ["Aunt", "Grandmother", "Mother", "Sister"], 2, "My mother's son = my brother (or me). His mother = my mother too. So she is Ravi's mother.", "Reasoning", "Blood Relation", 2),
  Q("Find the odd pair out:", ["(7, 49)", "(9, 81)", "(10, 1000)", "(5, 25)"], 2, "Others are (n, n²). (10, 1000) is (n, n³) — the odd one.", "Reasoning", "Odd One Out", 2),
  Q("If 1 January is a Monday, then 31 January will be a:", ["Monday", "Tuesday", "Wednesday", "Friday"], 2, "30 days later = 30 mod 7 = 2 extra days. Monday + 2 = Wednesday.", "Reasoning", "Calendar", 2),
  Q("A man walks 3 km East, then 4 km North. How far is he from the start?", ["5 km", "6 km", "7 km", "12 km"], 0, "Right triangle: √(3² + 4²) = √25 = 5 km.", "Reasoning", "Direction Sense", 2),
  Q("Next in series: Z, X, U, Q, ?", ["M", "L", "K", "J"], 1, "Gaps backward grow: −2, −3, −4 → next −5: Q − 5 = L.", "Reasoning", "Letter Series", 2),

  /* ---------- English (+8) ---------- */
  Q("Choose the passive voice: 'She wrote a letter.'", ["A letter is written by her.", "A letter was written by her.", "A letter has written by her.", "A letter wrote by her."], 1, "Past simple passive: was + past participle (written). 'A letter was written by her.'", "English", "Voice", 2),
  Q("Choose the indirect speech: He said, \"I am busy.\"", ["He said that he is busy.", "He said that he was busy.", "He said that I am busy.", "He told that he is busy."], 1, "Reported speech moves one step back: am → was, I → he. 'He said that he was busy.'", "English", "Narration", 2),
  Q("Choose the synonym of CANDID:", ["Cunning", "Frank", "Proud", "Secret"], 1, "Candid means open and honest — frank.", "English", "Synonyms", 1),
  Q("Choose the antonym of SCARCE:", ["Rare", "Abundant", "Little", "Costly"], 1, "Scarce = very little available; opposite is abundant (plenty).", "English", "Antonyms", 1),
  Q("Choose the correctly spelt word:", ["Embarass", "Embarras", "Embarrass", "Emberass"], 2, "Embarrass — double r and double s.", "English", "Spelling", 1),
  Q("He is very good ___ mathematics.", ["in", "at", "on", "for"], 1, "The fixed phrase is 'good at' a subject or skill.", "English", "Prepositions", 1),
  Q("Choose the correct sentence:", ["One of the boys have gone home.", "One of the boys has gone home.", "One of the boys are gone home.", "One of the boys were gone home."], 1, "'One of the…' takes a singular verb: has.", "English", "Grammar", 2),
  Q("One word: 'Government by the people, for the people' —", ["Monarchy", "Democracy", "Dictatorship", "Bureaucracy"], 1, "Rule by the people is democracy.", "English", "One Word", 1),

  /* ---------- GK & WB Special (+8) ---------- */
  Q("'Jana Gana Mana' was adopted as India's National Anthem in:", ["1947", "1950", "1952", "1971"], 1, "The Constituent Assembly adopted it on 24 January 1950; Tagore wrote it in 1911.", "GK & WB Special", "India Basics", 1),
  Q("West Bengal's Kanyashree scheme mainly supports:", ["Farmers", "Girls' education and delaying early marriage", "Small traders", "Fishermen"], 1, "Kanyashree (2013) gives scholarships to schoolgirls and is internationally awarded by the UN.", "GK & WB Special", "WB Schemes", 1),
  Q("Digha, the popular sea resort, is in which district?", ["South 24 Parganas", "Purba Medinipur", "Howrah", "Darjeeling"], 1, "Digha is in Purba Medinipur district on the Bay of Bengal coast.", "GK & WB Special", "WB Geography", 1),
  Q("Kolkata remained the capital of British India until:", ["1905", "1911", "1947", "1858"], 1, "The capital shifted to Delhi in 1911 (announced at the Delhi Durbar).", "GK & WB Special", "WB History", 2),
  Q("The Sundarbans is named after which tree?", ["Sal", "Sundari", "Garan", "Teak"], 1, "The Sundari mangrove tree gives the Sundarbans ('beautiful forest') its name.", "GK & WB Special", "WB Geography", 1),
  Q("Victoria Memorial in Kolkata was built in memory of:", ["Queen Victoria", "Lord Curzon", "King George V", "Warren Hastings"], 0, "The white-marble Victoria Memorial (opened 1921) honours Queen Victoria.", "GK & WB Special", "WB Culture", 1),
  Q("West Bengal has how many administrative divisions?", ["3", "4", "5", "6"], 2, "Five divisions: Presidency, Burdwan, Medinipur, Malda and Jalpaiguri.", "GK & WB Special", "WB Basics", 2),
  Q("Pongal, the harvest festival, is celebrated mainly in:", ["Kerala", "Tamil Nadu", "Karnataka", "Andhra Pradesh"], 1, "Pongal is Tamil Nadu's harvest festival (mid-January), like Nabanna in Bengal.", "GK & WB Special", "India Basics", 1),

  /* ---------- History (+8) ---------- */
  Q("The Mughal Empire in India was founded by Babur after:", ["Battle of Khanwa", "First Battle of Panipat (1526)", "Battle of Plassey", "Battle of Talikota"], 1, "Babur defeated Ibrahim Lodi at Panipat in 1526 and founded Mughal rule.", "History", "Medieval India", 1),
  Q("The Battle of Buxar was fought in:", ["1757", "1764", "1772", "1780"], 1, "Buxar (1764): the Company defeated Mir Qasim, Shuja-ud-Daula and Shah Alam II, gaining Diwani rights.", "History", "Modern India", 2),
  Q("The Grand Trunk (GT) Road was largely built by:", ["Akbar", "Sher Shah Suri", "Ashoka", "Lord Dalhousie"], 1, "Sher Shah Suri rebuilt the great road from Bengal toward Peshawar in the 1540s.", "History", "Medieval India", 2),
  Q("The Mauryan Empire was founded by:", ["Ashoka", "Chandragupta Maurya", "Bindusara", "Kanishka"], 1, "Chandragupta Maurya, guided by Chanakya, founded the empire around 321 BCE.", "History", "Ancient India", 1),
  Q("Harshavardhana's capital was:", ["Pataliputra", "Kannauj", "Ujjain", "Taxila"], 1, "Harsha (7th century CE) ruled from Kannauj; Chinese pilgrim Xuanzang visited his court.", "History", "Ancient India", 2),
  Q("The Non-Cooperation Movement was launched in:", ["1919", "1920", "1922", "1930"], 1, "Gandhi launched Non-Cooperation in 1920; it was withdrawn after Chauri Chaura (1922).", "History", "Modern India", 1),
  Q("The Simon Commission came to India in:", ["1925", "1927", "1928", "1930"], 2, "The all-British Simon Commission arrived in 1928 and was boycotted — 'Simon Go Back'.", "History", "Modern India", 2),
  Q("The Cabinet Mission Plan came to India in:", ["1942", "1945", "1946", "1947"], 2, "The Cabinet Mission (1946) proposed a plan for transfer of power and a Constituent Assembly.", "History", "Modern India", 2),

  /* ---------- Indian Polity (+8) ---------- */
  Q("Article 370 of the Constitution was related to:", ["Emergency powers", "Special status of Jammu & Kashmir", "Finance Commission", "Official language"], 1, "Article 370 gave special status to J&K; it was effectively abrogated in August 2019.", "Indian Polity", "Constitution", 2),
  Q("The first woman President of India was:", ["Sarojini Naidu", "Pratibha Patil", "Indira Gandhi", "Sushma Swaraj"], 1, "Pratibha Patil became India's first woman President in 2007.", "Indian Polity", "Union Executive", 1),
  Q("West Bengal sends how many members to the Lok Sabha?", ["40", "42", "44", "39"], 1, "West Bengal has 42 Lok Sabha seats (and 16 Rajya Sabha seats).", "Indian Polity", "Parliament", 2),
  Q("The Governor of a state is appointed by:", ["Chief Minister", "Prime Minister", "President", "Chief Justice"], 2, "The President appoints state Governors (Article 155); they hold office at the President's pleasure.", "Indian Polity", "State Government", 1),
  Q("Elections to Panchayats are conducted by:", ["Election Commission of India", "State Election Commission", "District Magistrate", "Governor"], 1, "The State Election Commission conducts panchayat and municipality elections.", "Indian Polity", "Local Governance", 2),
  Q("Freedom of Speech and Expression is guaranteed by Article:", ["14", "19(1)(a)", "21", "32"], 1, "Article 19(1)(a) gives citizens freedom of speech and expression (with reasonable restrictions).", "Indian Polity", "Fundamental Rights", 1),
  Q("India's first general elections were held in:", ["1947–48", "1950–51", "1951–52", "1955–56"], 2, "The first Lok Sabha elections were held in 1951–52 under universal adult franchise.", "Indian Polity", "Elections", 2),
  Q("'Education' as a subject is placed in which List?", ["Union List", "State List", "Concurrent List", "Residuary"], 2, "Education was moved to the Concurrent List by the 42nd Amendment, 1976 — both Parliament and states can legislate.", "Indian Polity", "Constitution", 2),

  /* ---------- Geography (+8) ---------- */
  Q("The longest river of Peninsular India is:", ["Krishna", "Godavari", "Narmada", "Kaveri"], 1, "The Godavari (~1,465 km) is the longest peninsular river — called 'Dakshin Ganga'.", "Geography", "Rivers", 1),
  Q("The Western Ghats are also known as:", ["Aravalli", "Sahyadri", "Nilgiri", "Vindhya"], 1, "Maharashtra's Western Ghats are the Sahyadri range, a UNESCO biodiversity hotspot.", "Geography", "Physical Geography", 1),
  Q("The largest freshwater lake of India is:", ["Dal Lake", "Wular Lake", "Chilika", "Loktak"], 1, "Wular Lake (J&K) is among Asia's largest freshwater lakes; Chilika is a brackish lagoon.", "Geography", "Indian Geography", 2),
  Q("The Teesta river originates from:", ["Nepal", "Sikkim", "Bhutan", "Tibet"], 1, "Teesta rises from glaciers in Sikkim and flows through North Bengal to Bangladesh.", "Geography", "Rivers", 2),
  Q("The wettest place in India (highest average rainfall) is:", ["Cherrapunji", "Mawsynram", "Agumbe", "Mahabaleshwar"], 1, "Mawsynram in Meghalaya receives the world's highest average rainfall.", "Geography", "Climate", 1),
  Q("Tsunamis are mainly caused by:", ["Cyclones", "Undersea earthquakes", "High tides", "Volcanoes on land only"], 1, "Underwater earthquakes suddenly move the sea floor, sending giant waves toward coasts.", "Geography", "Physical Geography", 1),
  Q("Kolkata Port is a:", ["Sea port on the coast", "Riverine port on the Hooghly", "Dry port", "Lake port"], 1, "Kolkata (Syama Prasad Mookerjee) Port is India's only major riverine port, on the Hooghly.", "Geography", "WB Geography", 1),
  Q("Which soil is most suitable for rice in Bengal's plains?", ["Black soil", "Alluvial soil", "Laterite soil", "Desert soil"], 1, "Fertile alluvial soil of the Ganga plains is ideal for paddy — Bengal's main crop.", "Geography", "Soils", 1),

  /* ---------- General Science (+8) ---------- */
  Q("The SI unit of pressure is:", ["Newton", "Joule", "Pascal", "Watt"], 2, "Pressure is measured in pascal (Pa). Newton = force, Joule = energy, Watt = power.", "General Science", "Physics", 1),
  Q("Vitamin C is chemically known as:", ["Citric acid", "Ascorbic acid", "Acetic acid", "Folic acid"], 1, "Vitamin C = ascorbic acid. (Citric acid is the sour acid present in lemons.)", "General Science", "Chemistry", 2),
  Q("Sound travels fastest through:", ["Vacuum", "Air", "Water", "Solids"], 3, "Sound needs a medium and travels fastest in solids (steel > water > air); it cannot travel in vacuum.", "General Science", "Physics", 1),
  Q("At high altitude, water boils at:", ["100°C always", "Higher than 100°C", "Lower than 100°C", "Does not boil"], 2, "Lower air pressure on mountains lowers the boiling point — food cooks slower there; pressure cookers fix this.", "General Science", "Physics", 2),
  Q("The nucleus of an atom contains:", ["Only electrons", "Protons and neutrons", "Only photons", "Protons and electrons"], 1, "Protons (+) and neutrons (neutral) sit in the nucleus; electrons revolve around it.", "General Science", "Chemistry", 2),
  Q("The green pigment in leaves that traps sunlight is:", ["Haemoglobin", "Chlorophyll", "Melanin", "Keratin"], 1, "Chlorophyll gives leaves their green colour and powers photosynthesis.", "General Science", "Biology", 1),
  Q("Day and night on Earth are caused by:", ["Earth's revolution", "Earth's rotation on its axis", "Moon's rotation", "Sun's movement"], 1, "Earth rotates once in about 24 hours — the side facing the Sun has day.", "General Science", "Physics", 1),
  Q("Insulin hormone mainly controls:", ["Blood pressure", "Blood sugar level", "Body temperature", "Bone growth"], 1, "Insulin (from pancreas) regulates blood glucose; its deficiency causes diabetes.", "General Science", "Biology", 2),

  /* ---------- Computer Basics (+8) ---------- */
  Q("WWW stands for:", ["World Wide Web", "Web World Wide", "World Web Window", "Wide World Web"], 0, "The World Wide Web (invented by Tim Berners-Lee) is the system of web pages linked over the internet.", "Computer Basics", "Internet", 1),
  Q("Who is called the Father of the Computer?", ["Bill Gates", "Charles Babbage", "Alan Kay", "Steve Jobs"], 1, "Charles Babbage designed the Analytical Engine in the 1830s — the first concept of a computer.", "Computer Basics", "Fundamentals", 1),
  Q("Which of these is a web browser?", ["Google Drive", "MS Paint", "Google Chrome", "Windows"], 2, "Chrome is a browser used to open websites; Drive is storage, Paint is a drawing app, Windows is an OS.", "Computer Basics", "Internet", 1),
  Q("The shortcut Ctrl + Z is used to:", ["Zoom", "Undo the last action", "Print", "Save"], 1, "Ctrl+Z undoes; Ctrl+Y (or Ctrl+Shift+Z) redoes in most programs.", "Computer Basics", "Shortcuts", 1),
  Q("An IP address is used to:", ["Increase speed", "Identify a device on a network", "Store files", "Charge the battery"], 1, "Every device on a network gets an IP address — like a house address for data packets.", "Computer Basics", "Internet", 2),
  Q("Which is an example of cloud storage?", ["Pen drive", "Google Drive", "DVD", "Hard disk"], 1, "Cloud storage keeps files on internet servers (Google Drive, OneDrive) — reachable from any device.", "Computer Basics", "Fundamentals", 2),
  Q("Emails are sent using which simple idea? The standard mail-transfer protocol is:", ["HTTP", "SMTP", "FTP", "HTML"], 1, "SMTP (Simple Mail Transfer Protocol) sends email; HTTP opens web pages, HTML is a page language.", "Computer Basics", "Internet", 3),
  Q("Which device shows the computer's output on a screen?", ["Keyboard", "Mouse", "Monitor", "Scanner"], 2, "The monitor is an output device; keyboard, mouse and scanner are input devices.", "Computer Basics", "Fundamentals", 1),

  /* ---------- Child Pedagogy (TET) (+8) ---------- */
  Q("'Learning' is best defined as:", ["Memorising facts", "A relatively permanent change in behaviour through experience", "Scoring high marks", "Reading many books"], 1, "Learning = lasting behaviour change that comes from practice and experience, not just memory for a test.", "Child Pedagogy (TET)", "Learning", 1),
  Q("'Scaffolding' in teaching means:", ["Building school furniture", "Giving temporary support and removing it gradually as the child learns", "Strict discipline", "Giving ready answers"], 1, "Like a building scaffold, teacher support is strong at first and is withdrawn step by step.", "Child Pedagogy (TET)", "Teaching Methods", 2),
  Q("The theory of Multiple Intelligences was given by:", ["Piaget", "Howard Gardner", "Skinner", "Pavlov"], 1, "Gardner proposed many intelligences — linguistic, logical, musical, bodily, interpersonal and more.", "Child Pedagogy (TET)", "Intelligence", 2),
  Q("Operant conditioning (learning by reward and punishment) is associated with:", ["Pavlov", "B. F. Skinner", "Bandura", "Kohler"], 1, "Skinner's experiments showed behaviour shaped by its consequences — rewards strengthen it.", "Child Pedagogy (TET)", "Learning Theories", 2),
  Q("Classical conditioning was demonstrated by Pavlov using:", ["Pigeons", "Dogs and a bell", "Rats in a maze", "Monkeys"], 1, "Pavlov's dogs learned to salivate at a bell paired with food — learning by association.", "Child Pedagogy (TET)", "Learning Theories", 1),
  Q("Intelligence Quotient (IQ) is calculated as:", ["CA/MA × 100", "MA/CA × 100", "MA + CA", "CA × MA"], 1, "IQ = (Mental Age ÷ Chronological Age) × 100. Equal ages give IQ 100.", "Child Pedagogy (TET)", "Intelligence", 2),
  Q("The best first step for a slow learner in class is:", ["Punishment", "Remedial teaching with extra practice and encouragement", "Ignoring the child", "Repeating the same test daily"], 1, "Slow learners improve with remedial teaching — smaller steps, more practice, patient encouragement.", "Child Pedagogy (TET)", "Inclusive Education", 1),
  Q("Activity-based learning mainly believes children learn best by:", ["Listening silently", "Doing and experiencing things themselves", "Copying notes", "Watching TV"], 1, "'Learning by doing' — activities, play and real objects make concepts stick.", "Child Pedagogy (TET)", "Teaching Methods", 1),

  /* ---------- Indian Economy (+8) ---------- */
  Q("The Repo Rate in India is decided by:", ["Finance Ministry", "RBI", "SEBI", "NITI Aayog"], 1, "Repo rate — the rate at which RBI lends to banks — is set by the RBI's Monetary Policy Committee.", "Indian Economy", "Banking", 2),
  Q("The largest share of India's workers is employed in:", ["Industry", "Services", "Agriculture", "IT"], 2, "Agriculture still employs the largest share of India's workforce (though services produce the most GDP).", "Indian Economy", "Basics", 2),
  Q("The 'White Revolution' in India is related to:", ["Rice", "Milk production", "Cotton clothes", "Fish"], 1, "Operation Flood made India the world's largest milk producer; Verghese Kurien is its father.", "Indian Economy", "Agriculture", 1),
  Q("India's Five Year Plans ended with which plan?", ["10th", "11th", "12th", "13th"], 2, "The 12th Five Year Plan (2012–17) was the last; NITI Aayog replaced the Planning Commission in 2015.", "Indian Economy", "Planning", 2),
  Q("MSP in agriculture stands for:", ["Maximum Selling Price", "Minimum Support Price", "Market Support Policy", "Minimum Stock Price"], 1, "Minimum Support Price is the government-assured floor price for farmers' crops.", "Indian Economy", "Agriculture", 1),
  Q("UPI payments in India are run by:", ["RBI directly", "NPCI", "SEBI", "IRDAI"], 1, "NPCI (National Payments Corporation of India) built and operates UPI.", "Indian Economy", "Banking", 2),
  Q("SEBI's headquarters is located in:", ["Delhi", "Kolkata", "Mumbai", "Chennai"], 2, "SEBI is headquartered in Mumbai, India's financial capital (RBI is also in Mumbai).", "Indian Economy", "Institutions", 1),
  Q("The headquarters of the World Bank is in:", ["New York", "Washington D.C.", "London", "Geneva"], 1, "The World Bank (and IMF) are headquartered in Washington D.C., USA.", "Indian Economy", "Institutions", 2),

  /* ---------- Bengali / বাংলা (+8) ---------- */
  Q("বাগধারা 'অহংকারে মাটিতে পা পড়ে না' অর্থ:", ["খুব দ্রুত হাঁটা", "অত্যধিক অহংকার", "খুব খুশি", "মাটি খোঁড়া"], 1, "অহংকারে মাটিতে পা না পড়া মানে গর্বে ভেসে থাকা।", "Bengali / বাংলা", "বাগধারা", 1),
  Q("'বাতাস' শব্দের সমার্থক শব্দ:", ["আগুন", "পবন", "মেঘ", "বৃষ্টি"], 1, "বাতাসের সমার্থক: পবন, বায়ু, হাওয়া, সমীর।", "Bengali / বাংলা", "সমার্থক শব্দ", 1),
  Q("'জটিল' শব্দের বিপরীত শব্দ:", ["কঠিন", "সরল", "ঘন", "দ্রুত"], 1, "জটিলের বিপরীত সরল।", "Bengali / বাংলা", "বিপরীত শব্দ", 1),
  Q("সন্ধি বিচ্ছেদ করুন: 'যথেষ্ট' =", ["যথা + ইষ্ট", "যথ + এষ্ট", "যথে + ষ্ট", "যথা + এষ্ট"], 0, "যথা + ইষ্ট = যথেষ্ট (আ + ই = এ)।", "Bengali / বাংলা", "সন্ধি", 2),
  Q("'ত্রিভুবন' কোন সমাস?", ["দ্বন্দ্ব", "দ্বিগু", "বহুব্রীহি", "তৎপুরুষ"], 1, "তিন ভুবনের সমাহার — সংখ্যাবাচক শব্দ প্রথমে থাকায় দ্বিগু সমাস।", "Bengali / বাংলা", "সমাস", 2),
  Q("'গাছ থেকে ফল পড়ল' — 'গাছ থেকে' কোন কারক?", ["করণ", "অপাদান", "অধিকরণ", "কর্ম"], 1, "যা থেকে বিচ্ছিন্ন হয় তা অপাদান কারক।", "Bengali / বাংলা", "কারক", 2),
  Q("'মেঘনাদবধ কাব্য' কার রচনা?", ["রবীন্দ্রনাথ ঠাকুর", "মাইকেল মধুসূদন দত্ত", "বঙ্কিমচন্দ্র চট্টোপাধ্যায়", "কাজী নজরুল ইসলাম"], 1, "মেঘনাদবধ কাব্য (1861) মধুসূদনের অমিত্রাক্ষর ছন্দের মহাকাব্য।", "Bengali / বাংলা", "সাহিত্য", 1),
  Q("'দুর্গেশনন্দিনী' (1865) কোন লেখকের প্রথম উপন্যাস?", ["শরৎচন্দ্র", "বঙ্কিমচন্দ্র চট্টোপাধ্যায়", "রবীন্দ্রনাথ", "তারাশঙ্কর"], 1, "দুর্গেশনন্দিনী বঙ্কিমচন্দ্রের প্রথম উপন্যাস — বাংলা উপন্যাসের সূচনা এখান থেকেই।", "Bengali / বাংলা", "সাহিত্য", 2),

  /* ---------- Hindi / हिन्दी (+8) ---------- */
  Q("'परोपकार' का संधि-विच्छेद है:", ["परो + पकार", "पर + उपकार", "परा + उपकार", "पर + अपकार"], 1, "पर + उपकार = परोपकार। अ + उ = ओ होने से गुण संधि है।", "Hindi / हिन्दी", "संधि", 2),
  Q("'यथाशक्ति' में समास है:", ["द्विगु", "अव्ययीभाव", "कर्मधारय", "बहुव्रीहि"], 1, "यथाशक्ति = शक्ति के अनुसार। पहला पद अव्यय (यथा) प्रधान है — अव्ययीभाव समास।", "Hindi / हिन्दी", "समास", 2),
  Q("'वायु' का पर्यायवाची है:", ["अनल", "पवन", "सलिल", "वसुधा"], 1, "वायु = पवन, हवा, अनिल, समीर। अनल अग्नि का पर्यायवाची है।", "Hindi / हिन्दी", "पर्यायवाची", 1),
  Q("'सत्य' का विलोम है:", ["झूठा", "असत्य", "मिथ्या-भाषी", "कठोर"], 1, "सत्य का विलोम असत्य है।", "Hindi / हिन्दी", "विलोम शब्द", 1),
  Q("मुहावरा 'दाल न गलना' का अर्थ है:", ["खाना न पकना", "युक्ति सफल न होना", "देरी करना", "भूख लगना"], 1, "दाल न गलना अर्थात चाल या योजना काम न करना।", "Hindi / हिन्दी", "मुहावरे", 2),
  Q("'मेज़ पर किताब रखी है' — इस वाक्य में 'मेज़ पर' कौन-सा कारक है?", ["करण", "अधिकरण", "अपादान", "संबंध"], 1, "आधार (जिस पर रखा है) बताने से अधिकरण कारक; चिह्न 'पर' है।", "Hindi / हिन्दी", "कारक", 2),
  Q("'अग्नि' का तद्भव रूप है:", ["आग", "अंगार", "अनल", "अगिन"], 0, "तत्सम 'अग्नि' का बदला हुआ हिंदी रूप 'आग' है।", "Hindi / हिन्दी", "तत्सम-तद्भव", 2),
  Q("'सुपुत्र' शब्द में उपसर्ग है:", ["सु", "स", "पुत्र", "त्र"], 0, "सुपुत्र = सु (अच्छा) + पुत्र। 'सु' उपसर्ग है।", "Hindi / हिन्दी", "उपसर्ग-प्रत्यय", 1),
];
