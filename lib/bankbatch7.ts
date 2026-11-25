/* Apexia · Content Batch 8 — STEP 26. 104 ORIGINAL explained questions
   (13 sections ×8): probability basics, emergency provisions, learning
   disabilities, sultanate history, banking depth. Facts standard syllabus,
   arithmetic re-verified. Same dual standard: exam-grade + newcomer-proof. */
import type { BankQ } from "./questionbank";

const Q = (q: string, options: string[], answer: number, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ =>
  ({ q, options, answer, why, subject, topic, source: "Content Batch · Step 26", sourceType: "ORIGINAL", difficulty });

export const batch7Questions: BankQ[] = [
  /* ---------- Mathematics (+8) ---------- */
  Q("A coin is tossed once. Probability of getting a head is:", ["1", "1/2", "1/4", "0"], 1, "2 possible outcomes (H, T); favourable 1 → 1/2.", "Mathematics", "Probability", 1),
  Q("From a pack of 52 cards, probability of drawing a king is:", ["1/13", "1/4", "4/13", "1/52"], 0, "4 kings out of 52 → 4/52 = 1/13.", "Mathematics", "Probability", 2),
  Q("A die is thrown. Probability of getting an even number is:", ["1/3", "1/2", "2/3", "1/6"], 1, "Even faces 2,4,6 = 3 out of 6 → 1/2.", "Mathematics", "Probability", 2),
  Q("Partnership: A invests ₹30,000, B ₹50,000 for a year. Profit ₹16,000 is shared as:", ["₹6,000 & ₹10,000", "₹8,000 each", "₹5,000 & ₹11,000", "₹7,000 & ₹9,000"], 0, "Ratio 3:5 (same time). A = 3/8 × 16000 = ₹6,000; B = ₹10,000.", "Mathematics", "Partnership", 3),
  Q("The average age of 5 persons is 20. A 6th person joins and average becomes 21. The 6th person's age is:", ["26", "25", "30", "21"], 0, "Total before = 100. After = 126. New person = 26 years.", "Mathematics", "Average", 2),
  Q("If 40% of a number is 240, 15% of the same number is:", ["80", "90", "96", "100"], 1, "Number = 240×100/40 = 600. 15% of 600 = 90.", "Mathematics", "Percentage", 2),
  Q("Pipe A fills a tank in 8 hours, pipe B empties it in 12 hours. Both open, tank fills in:", ["20 hours", "24 hours", "10 hours", "Never fills"], 1, "Net per hour = 1/8 − 1/12 = 1/24 → 24 hours.", "Mathematics", "Time & Work", 3),
  Q("The compound interest on ₹5,000 at 8% for 1 year (compounded yearly) is:", ["₹400", "₹420", "₹408", "₹432"], 0, "One year: CI = SI pattern = 5000×8/100 = ₹400.", "Mathematics", "Interest", 1),

  /* ---------- Reasoning (+8) ---------- */
  Q("Statements: Some cats are dogs. No dog is a rat. Conclusion: 'Some cats are not rats' is:", ["True", "False", "Cannot be determined always", "Both true and false"], 0, "The cats that are dogs cannot be rats (no dog is a rat). So some cats are surely not rats.", "Reasoning", "Syllogism", 3),
  Q("If 'TEACHER' is coded as 'VGCEJGT' (+2), 'STUDENT' is:", ["UVWFGPV", "UWWFGPV", "UUVFGPV", "TUVEFOU"], 0, "Each letter +2: S→U, T→V, U→W, D→F, E→G, N→P, T→V → UVWFGPV.", "Reasoning", "Coding-Decoding", 2),
  Q("Find the odd one: Apple, Mango, Banana, Potato", ["Apple", "Mango", "Banana", "Potato"], 3, "Potato is a vegetable (underground stem); the others are fruits.", "Reasoning", "Odd One Out", 1),
  Q("On a standard dice, opposite faces add to 7. The number opposite 3 is:", ["4", "5", "2", "6"], 0, "Opposite pairs on a standard dice: 1–6, 2–5, 3–4 (each pair adds to 7). Opposite of 3 is 4.", "Reasoning", "Cube & Dice", 3),
  Q("In a class of 40, Rina ranks 12th from top. Her rank from bottom is:", ["28th", "29th", "27th", "30th"], 1, "From bottom = 40 − 12 + 1 = 29th.", "Reasoning", "Ranking", 2),
  Q("Complete the series: Z, X, V, T, ?", ["S", "R", "Q", "P"], 1, "Going backward by 2: Z(26), X(24), V(22), T(20) → R(18).", "Reasoning", "Letter Series", 2),
  Q("Pointing to a woman, a man said, 'She is the wife of my father's only son.' The woman is his:", ["Sister", "Wife", "Mother", "Aunt"], 1, "Father's only son = the man himself. His wife = the woman is his wife.", "Reasoning", "Blood Relation", 2),
  Q("If 1 = 11, 2 = 22, 3 = 33, then 7 = ?", ["77", "17", "777", "70"], 0, "Pattern: repeat the digit type join — n becomes 'nn'. So 7 = 77.", "Reasoning", "Number Puzzle", 1),

  /* ---------- English (+8) ---------- */
  Q("Fill in the blank (cloze): 'Regular exercise keeps the body fit and the mind ___.'", ["dull", "sharp", "lazy", "weak"], 1, "Parallel positive sense: fit body, sharp mind.", "English", "Cloze Test", 1),
  Q("Choose the word opposite in meaning to 'Transparent':", ["Clear", "Opaque", "Fragile", "Visible"], 1, "Transparent (see-through) ↔ Opaque (not see-through).", "English", "Antonyms", 1),
  Q("Correct sentence:", ["He is senior than me.", "He is senior to me.", "He is more senior than me.", "He is senior from me."], 1, "Senior/junior/prefer take 'to', not 'than': senior to me.", "English", "Grammar", 3),
  Q("Synonym of 'Abundant' is:", ["Scarce", "Plentiful", "Rare", "Empty"], 1, "Abundant = plentiful, more than enough.", "English", "Synonyms", 1),
  Q("Fill in: The train ___ before we reached the station.", ["has left", "had left", "leaves", "will leave"], 1, "Earlier of two past actions takes past perfect: had left.", "English", "Tenses", 2),
  Q("Idiom: 'To smell a rat' means:", ["To clean a room", "To suspect something is wrong", "To find a rat", "To cook food"], 1, "To smell a rat = to sense something suspicious.", "English", "Idioms", 1),
  Q("One word: 'A place where birds are kept' —", ["Apiary", "Aviary", "Aquarium", "Stable"], 1, "Aviary = birds; Apiary = bees; Aquarium = fish.", "English", "One Word", 2),
  Q("Choose correct: 'Each of the boys ___ given a prize.'", ["were", "was", "are", "have"], 1, "'Each of…' is singular → was.", "English", "Subject-Verb Agreement", 2),

  /* ---------- GK & WB Special (+8) ---------- */
  Q("The Howrah Bridge (Rabindra Setu) was opened in:", ["1935", "1943", "1952", "1962"], 1, "The cantilever Howrah Bridge opened in 1943; renamed Rabindra Setu in 1965.", "GK & WB Special", "WB Places", 3),
  Q("West Bengal's state song (Banglar Mati Banglar Jol) was written by:", ["Kazi Nazrul Islam", "Rabindranath Tagore", "Atul Prasad Sen", "Dwijendralal Roy"], 1, "Tagore wrote 'Banglar Mati Banglar Jol' in 1905 during the anti-partition movement.", "GK & WB Special", "WB Culture", 2),
  Q("The Alipore Zoo of Kolkata, India's oldest formal zoo, was established in:", ["1800", "1876", "1900", "1947"], 1, "Alipore Zoological Gardens opened in 1876.", "GK & WB Special", "WB Places", 3),
  Q("Which festival of Bengal celebrates the goddess as daughter returning home (Uma)?", ["Saraswati Puja", "Durga Puja", "Kali Puja", "Jagaddhatri Puja"], 1, "Durga Puja celebrates Uma's annual homecoming to her parental home.", "GK & WB Special", "WB Culture", 1),
  Q("The Kolkata Port is now officially named:", ["Netaji Port", "Syama Prasad Mookerjee Port", "Haldia Port only", "Bengal Port"], 1, "Renamed Syama Prasad Mookerjee Port in 2020.", "GK & WB Special", "WB GK", 2),
  Q("The 'Charyapada' manuscripts were discovered in Nepal by:", ["Suniti Kumar Chatterji", "Haraprasad Shastri", "Dinesh Chandra Sen", "Rakhaldas Bandyopadhyay"], 1, "Haraprasad Shastri discovered the Charyapada in Nepal's royal library (published 1916).", "GK & WB Special", "Bengali Literature", 3),
  Q("The Keibul Lamjao National Park (floating park) is in which state — a favourite India GK?", ["Assam", "Manipur (Loktak Lake)", "Nagaland", "Tripura"], 1, "Keibul Lamjao floats on Loktak Lake, Manipur — home of the Sangai deer.", "GK & WB Special", "India GK", 2),
  Q("Bankim Chandra Chattopadhyay wrote 'Vande Mataram' as part of which novel?", ["Durgeshnandini", "Anandamath", "Kapalkundala", "Devi Chaudhurani"], 1, "'Vande Mataram' appears in Anandamath (1882).", "GK & WB Special", "Bengali Literature", 2),

  /* ---------- History (+8) ---------- */
  Q("The Delhi Sultanate was founded after the Second Battle of Tarain (1192) victory of:", ["Mahmud of Ghazni", "Muhammad Ghori", "Qutb-ud-din Aibak (his general/successor line)", "Timur"], 1, "Muhammad Ghori's 1192 victory laid the foundation; Qutb-ud-din Aibak began Sultanate rule in 1206.", "History", "Medieval India", 3),
  Q("Raziya Sultan, the only woman ruler of Delhi Sultanate, belonged to:", ["Mamluk (Slave) dynasty", "Khalji", "Tughlaq", "Sayyid"], 0, "Raziya (1236–40) was Iltutmish's daughter, Slave dynasty.", "History", "Medieval India", 3),
  Q("The token currency experiment was attempted by:", ["Alauddin Khalji", "Muhammad bin Tughlaq", "Firoz Shah", "Balban"], 1, "Muhammad bin Tughlaq issued token (bronze/copper) currency — a famous failed experiment.", "History", "Medieval India", 2),
  Q("The Vijayanagara Empire was founded in 1336 by:", ["Krishnadevaraya", "Harihara and Bukka", "Deva Raya II", "Tenali Raman"], 1, "Brothers Harihara and Bukka founded Vijayanagara; Krishnadevaraya was its greatest king later.", "History", "Medieval India", 2),
  Q("The Bhakti saint Chaitanya Mahaprabhu was born in:", ["Nabadwip (Bengal)", "Puri", "Vrindavan", "Varanasi"], 0, "Chaitanya was born in Nabadwip, Nadia (1486) — Bengal's great Bhakti figure.", "History", "Socio-Religious Reform", 2),
  Q("Shivaji was crowned as Chhatrapati in:", ["1657", "1674", "1680", "1664"], 1, "Shivaji's coronation took place at Raigad in 1674.", "History", "Medieval India", 2),
  Q("The 'Subsidiary Alliance' system was introduced by:", ["Lord Dalhousie", "Lord Wellesley", "Lord Cornwallis", "Warren Hastings"], 1, "Lord Wellesley used Subsidiary Alliances to expand British control.", "History", "Modern India", 2),
  Q("Permanent Settlement (1793) in Bengal was introduced by:", ["Warren Hastings", "Lord Cornwallis", "Lord Bentinck", "Lord Dalhousie"], 1, "Cornwallis introduced the Permanent Settlement of land revenue in Bengal.", "History", "Modern India", 2),

  /* ---------- Indian Polity (+8) ---------- */
  Q("National Emergency is proclaimed under Article:", ["352", "356", "360", "368"], 0, "Article 352 = National Emergency; 356 = President's Rule; 360 = Financial Emergency.", "Indian Polity", "Emergency Provisions", 2),
  Q("President's Rule in a state is imposed under:", ["Article 352", "Article 356", "Article 360", "Article 32"], 1, "Article 356 — failure of constitutional machinery in a state.", "Indian Polity", "Emergency Provisions", 2),
  Q("Financial Emergency (Article 360) has been proclaimed in India:", ["Once", "Twice", "Never so far", "Thrice"], 2, "Financial Emergency has never been proclaimed in India.", "Indian Polity", "Emergency Provisions", 3),
  Q("The Sarkaria Commission related to:", ["Banking reforms", "Centre–State relations", "Election reforms", "Judicial reforms"], 1, "Sarkaria Commission (1983) examined Centre–State relations.", "Indian Polity", "Commissions", 3),
  Q("Right to Education (Article 21A) was inserted by which Amendment?", ["42nd", "73rd", "86th", "97th"], 2, "86th Amendment (2002) inserted Article 21A — free education for ages 6–14.", "Indian Polity", "Amendments", 2),
  Q("The Punchhi Commission (2007) also dealt with:", ["Centre–State relations", "Tax reforms", "Space policy", "Sports"], 0, "Justice Madan Mohan Punchhi Commission reviewed Centre–State relations after Sarkaria.", "Indian Polity", "Commissions", 3),
  Q("How many members can the President nominate to the Rajya Sabha?", ["10", "12", "2", "14"], 1, "12 members are nominated for eminence in literature, science, art and social service.", "Indian Polity", "Parliament", 1),
  Q("The Attorney General of India is appointed under Article:", ["76", "148", "165", "280"], 0, "Article 76 — Attorney General, the government's chief legal adviser.", "Indian Polity", "Institutions", 3),

  /* ---------- Geography (+8) ---------- */
  Q("The oldest oil field of India is:", ["Bombay High", "Digboi (Assam)", "Ankleshwar", "Krishna-Godavari basin"], 1, "Digboi in Assam is India's oldest oil field (discovered 1889).", "Geography", "Indian Geography", 3),
  Q("The Great Indian Desert (Thar) lies mainly in:", ["Gujarat", "Rajasthan", "Haryana", "Punjab"], 1, "Most of the Thar desert is in western Rajasthan.", "Geography", "Indian Geography", 1),
  Q("Which river forms the famous Dhuandhar waterfalls?", ["Narmada", "Tapi", "Mahanadi", "Betwa"], 0, "Dhuandhar falls is on the Narmada near Jabalpur (Bhedaghat marble rocks).", "Geography", "Rivers", 3),
  Q("Coffee cultivation in India is led by:", ["Kerala", "Karnataka", "Tamil Nadu", "Assam"], 1, "Karnataka produces the largest share of India's coffee (Kodagu/Chikmagalur).", "Geography", "Agriculture", 2),
  Q("The Kakrapar and Tarapur atomic power stations are in:", ["Tamil Nadu / Karnataka", "Gujarat / Maharashtra", "Rajasthan / UP", "WB / Odisha"], 1, "Kakrapar (Gujarat) and Tarapur (Maharashtra) — Tarapur was India's first nuclear power station.", "Geography", "Indian Geography", 3),
  Q("A 'lagoon' is:", ["A hill lake", "A shallow coastal water body separated by sandbars", "A river bend", "A desert pond"], 1, "Lagoons like Chilika are shallow coastal waters cut off by sand spits/bars.", "Geography", "Physical Geography", 2),
  Q("The Malabar Coast lies along:", ["Odisha–Andhra", "Karnataka–Kerala", "Gujarat", "Tamil Nadu only"], 1, "Malabar Coast = Karnataka–Kerala coast (Arabian Sea side).", "Geography", "Indian Geography", 2),
  Q("Wular lake is fed by which river?", ["Chenab", "Jhelum", "Beas", "Ravi"], 1, "The Jhelum flows through Wular Lake in Jammu & Kashmir.", "Geography", "Rivers", 3),

  /* ---------- General Science (+8) ---------- */
  Q("BCG vaccine protects against:", ["Polio", "Tuberculosis", "Hepatitis B", "Measles"], 1, "BCG (Bacille Calmette-Guérin) is given to infants against TB.", "General Science", "Biology", 2),
  Q("Oral Polio Vaccine (OPV) was developed by:", ["Jonas Salk", "Albert Sabin", "Louis Pasteur", "Edward Jenner"], 1, "Sabin made the oral (drops) vaccine; Salk made the injectable one.", "General Science", "Biology", 3),
  Q("The nearest planet to the Sun is:", ["Venus", "Mercury", "Mars", "Earth"], 1, "Mercury is closest to the Sun; Venus is hottest due to its thick CO₂ atmosphere.", "General Science", "Space", 1),
  Q("Which planet is called the 'Red Planet'?", ["Jupiter", "Mars", "Saturn", "Venus"], 1, "Mars looks red because of iron oxide (rust) dust.", "General Science", "Space", 1),
  Q("The main constituent of LPG is:", ["Methane", "Butane (with propane)", "Hydrogen", "Carbon monoxide"], 1, "LPG is mainly butane and propane; pipeline PNG is mainly methane.", "General Science", "Chemistry", 2),
  Q("Stainless steel is steel mixed mainly with:", ["Copper", "Chromium (and nickel)", "Zinc", "Tin"], 1, "Chromium gives stainless steel its rust resistance.", "General Science", "Chemistry", 2),
  Q("The process of conversion of sugar into alcohol is:", ["Distillation", "Fermentation", "Oxidation", "Evaporation"], 1, "Yeast ferments sugar into alcohol and CO₂.", "General Science", "Chemistry", 2),
  Q("Which blood vessel carries blood from the heart to the body?", ["Veins", "Arteries", "Capillaries only", "Nerves"], 1, "Arteries carry oxygen-rich blood away from the heart (except pulmonary artery).", "General Science", "Biology", 1),

  /* ---------- Computer Basics (+8) ---------- */
  Q("LAN stands for:", ["Large Area Network", "Local Area Network", "Long Access Node", "Linked Area Net"], 1, "LAN connects computers in a small area (school/office); WAN covers wide areas.", "Computer Basics", "Networking", 1),
  Q("Which is the fastest memory in a computer system?", ["Hard disk", "RAM", "CPU Cache/Registers", "Pen drive"], 2, "Registers/cache inside or near CPU are fastest; then RAM; disks are slowest.", "Computer Basics", "Fundamentals", 3),
  Q("An 'operating system' example is:", ["Tally", "Linux", "Photoshop", "WhatsApp"], 1, "Linux/Windows/Android are OS; others are applications.", "Computer Basics", "Fundamentals", 1),
  Q("'Download' means:", ["Sending files to internet", "Bringing files from internet to your device", "Deleting files", "Printing files"], 1, "Download = receive to your device; Upload = send from your device.", "Computer Basics", "Internet", 1),
  Q("The brain-like chip where all calculations happen is inside the:", ["Monitor", "CPU", "Keyboard", "Speaker"], 1, "CPU (processor) performs calculations and instructions.", "Computer Basics", "Fundamentals", 1),
  Q("Which of these file types is a picture?", ["essay.docx", "photo.jpg", "song.mp3", "data.xlsx"], 1, ".jpg/.png are images; .mp3 audio; .xlsx spreadsheet; .docx document.", "Computer Basics", "Fundamentals", 1),
  Q("Restarting a computer is also called:", ["Logging", "Rebooting", "Refreshing page", "Reinstalling"], 1, "Reboot = restart the system.", "Computer Basics", "Fundamentals", 1),
  Q("A strong Wi-Fi safety habit at home is:", ["Keep default password 'admin'", "Set a strong Wi-Fi password and update router software", "Share password publicly", "Turn off password"], 1, "Change default passwords and keep firmware updated.", "Computer Basics", "Cyber Safety", 2),

  /* ---------- Child Pedagogy (TET) (+8) ---------- */
  Q("Dyslexia is primarily a difficulty in:", ["Walking", "Reading & language processing", "Hearing", "Seeing colours"], 1, "Dyslexia affects reading/writing; intelligence is usually normal.", "Child Pedagogy (TET)", "Learning Disabilities", 2),
  Q("Dyscalculia relates to difficulty in:", ["Drawing", "Mathematics & numbers", "Music", "Speaking"], 1, "Dyscalculia = specific difficulty with numbers and maths concepts.", "Child Pedagogy (TET)", "Learning Disabilities", 3),
  Q("ADHD in children mainly shows as:", ["Only shyness", "Inattention, hyperactivity & impulsivity", "Poor eyesight", "Slow height growth"], 1, "ADHD children need structured routines, short tasks and positive reinforcement.", "Child Pedagogy (TET)", "Learning Disabilities", 2),
  Q("The '3 Rs' in education traditionally mean:", ["Reading, Writing, Arithmetic", "Rest, Recreation, Results", "Rules, Ranks, Rewards", "Reading, Revision, Research"], 0, "Reading, (W)riting and (A)rithmetic form the classic 3 Rs.", "Child Pedagogy (TET)", "Basics", 1),
  Q("CCE replaced heavy one-time exams mainly to:", ["Increase fear", "Assess continuously & reduce stress", "Remove assessment", "Shorten syllabus"], 1, "Continuous and Comprehensive Evaluation spreads assessment across the year.", "Child Pedagogy (TET)", "Assessment", 1),
  Q("Anecdotal records in schools document:", ["Only marks", "Significant observed incidents of a child's behaviour", "Attendance only", "Fees"], 1, "Anecdotal records note specific behaviour events for understanding the child.", "Child Pedagogy (TET)", "Assessment", 3),
  Q("Sigmund Freud's theory focuses on:", ["Conditioning", "Psycho-sexual stages & unconscious mind", "Observation", "Intelligence factors"], 1, "Freud emphasised the unconscious and early childhood experiences.", "Child Pedagogy (TET)", "Psychology", 3),
  Q("According to Maslow, before self-actualisation a person needs:", ["Only fame", "Basic needs like food, safety & belonging fulfilled", "Wealth only", "Awards"], 1, "Maslow's hierarchy rises from physiological needs to self-actualisation.", "Child Pedagogy (TET)", "Motivation", 2),

  /* ---------- Indian Economy (+8) ---------- */
  Q("Scheduled banks in India are listed under which schedule of the RBI Act?", ["First", "Second Schedule", "Tenth", "Seventh"], 1, "Scheduled banks appear in the Second Schedule of the RBI Act, 1934.", "Indian Economy", "Banking", 3),
  Q("CRR (Cash Reserve Ratio) is the portion of deposits banks keep with:", ["SEBI", "RBI", "Finance Ministry", "Themselves in vault only"], 1, "Banks keep CRR balances with RBI; SLR is kept in liquid assets by banks themselves.", "Indian Economy", "Banking", 3),
  Q("The largest public sector bank in India is:", ["Punjab National Bank", "State Bank of India", "Bank of Baroda", "Canara Bank"], 1, "SBI is India's largest public sector bank.", "Indian Economy", "Banking", 1),
  Q("Regional Rural Banks (RRBs) were first established in:", ["1969", "1975", "1982", "1991"], 1, "RRBs began in 1975 to serve rural credit needs.", "Indian Economy", "Banking", 3),
  Q("'Priority sector lending' targets mainly:", ["Film industry", "Agriculture, MSMEs, weaker sections", "Only exporters", "Real estate luxury"], 1, "Banks must lend a share to priority sectors like agriculture and small enterprises.", "Indian Economy", "Banking", 2),
  Q("Inflation is measured in India mainly by:", ["Sensex", "Consumer Price Index (CPI)", "Forex reserves", "GDP only"], 1, "RBI's inflation targeting uses CPI (retail inflation); WPI tracks wholesale prices.", "Indian Economy", "Basics", 2),
  Q("The 'Twin Balance Sheet' problem referred to:", ["Two budgets", "Stressed banks + over-leveraged companies (NPA crisis)", "Two currencies", "Double taxation"], 1, "It described bad loans of banks and debt-heavy corporates together.", "Indian Economy", "Banking", 3),
  Q("One District One Product (ODOP) mainly promotes:", ["Only imports", "District-specialty products & crafts", "Only IT parks", "Mining"], 1, "ODOP markets each district's signature product/craft.", "Indian Economy", "Schemes", 2),

  /* ---------- Bengali / বাংলা (+8) ---------- */
  Q("'মেঘদূত' সংস্কৃত কাব্যের রচয়িতা:", ["বাল্মীকি", "Kalidas", "ব্যাসদেব", "ভবভূতি"], 1, "মেঘদূত Kalidasের বিখ্যাত গীতিকাব্য।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'লালসালু' উপন্যাসের লেখক:", ["সৈয়দ Shamsul Haque", "সৈয়দ ওয়ালীউল্লাহ", "Akhtaruzzaman Elias", "Hasan Azizul Huq"], 1, "লালসালু (1948) Syed Waliullah-এর কালজয়ী উপন্যাস।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'খোকা ঘুমালো পাড়া জুড়ালো' — এটি কোন ধরনের সাহিত্য?", ["মহাকাব্য", "ছড়া (লোকসাহিত্য)", "নাটক", "প্রবন্ধ"], 1, "এটি বাংলার চিরায়ত লোকছড়া/ঘুমপাড়ানি ছড়া।", "Bengali / বাংলা", "লোকসাহিত্য", 1),
  Q("'বাউল' গানের সাধক Lalon Fakir জন্মস্থান অঞ্চল:", ["Nodiya", "কুষ্টিয়া (ছেউড়িয়া)", " বাঁকুড়া", "Murshidabad"], 1, "Lalon Fakir-এর আখড়া কুষ্টিয়ার ছেউড়িয়ায়।", "Bengali / বাংলা", "সংস্কৃতি", 2),
  Q("'দ' একটি ___ ধ্বনি (উচ্চারণ অনুযায়ী):", ["ওষ্ঠ্য", "দন্ত্য", "কণ্ঠ্য", "তালব্য"], 1, "ত থ দ ধ ন — দন্ত্য ধ্বনি (জিহ্বা দাঁতে ছুঁয়ে)।", "Bengali / বাংলা", "ধ্বনিতত্ত্ব", 2),
  Q("'অন্ধকার' শব্দের বিপরীত শব্দ:", ["আলো (আলোক)", "রাত", "ছায়া", "গাঢ়"], 0, "অন্ধকারের বিপরীত আলো/আলোক।", "Bengali / বাংলা", "বিপরীত শব্দ", 1),
  Q("প্রবাদ: 'ঘরে বাইরে দুই মুখ' — ভাবার্থ:", ["দুটি দরজা", "দুমুখো (স্বভাবের দ্বিমুখীতা)", "খুব কথা বলা", "অতিথি আসা"], 1, "দুমুখো মানুষ — ভিতরে এক, বাইরে আরেক।", "Bengali / বাংলা", "প্রবাদ", 2),
  Q("Mangal Pandey কোন ঘটনার সঙ্গে যুক্ত?", ["বঙ্গভঙ্গ", "1857-এর সিপাহী বিদ্রোহের সূত্রপাত (ব্যারাকপুর)", "অসহযোগ আন্দোলন", "ভারত ছাড়ো"], 1, "1857-এ ব্যারাকপুরে Mangal Pandey-এর বিদ্রোহ সংগ্রামের সূচনা বলে ধরা হয়।", "Bengali / বাংলা", "ইতিহাস-সাহিত্য", 2),

  /* ---------- Hindi / हिन्दी (+8) ---------- */
  Q("'रस' सिद्धांत के प्रणेता माने जाते हैं:", ["भरतमुनि (नाट्यशास्त्र)", "भारतेन्दु", "आचार्य रामचंद्र शुक्ल", "हजारी प्रसाद द्विवेदी"], 0, "भरतमुनि के नाट्यशास्त्र में रस-सूत्र 'विभावानुभावव्यभिचारिसंयोगाद्रसनिष्पत्तिः' है।", "Hindi / हिन्दी", "काव्यशास्त्र", 3),
  Q("हिंदी में कुल कितने रस माने जाते हैं (नवरस)?", ["7", "8", "9", "11"], 2, "नवरस: श्रृंगार, हास्य, करुण, रौद्र, वीर, भयानक, वीभत्स, अद्भुत, शांत।", "Hindi / हिन्दी", "काव्यशास्त्र", 2),
  Q("'दोहा' छंद में प्रत्येक चरण में मात्राएँ होती हैं:", ["11-13", "13-11", "16-16", "24-24"], 1, "दोहा: पहले व तीसरे चरण 13, दूसरे व चौथे 11 मात्राएँ (कुल अर्धसम मात्रिक)।", "Hindi / हिन्दी", "छंद", 3),
  Q("'चौपाई' के प्रत्येक चरण में मात्राएँ:", ["13", "16", "11", "24"], 1, "चौपाई सममात्रिक छंद — प्रत्येक चरण 16 मात्राएँ।", "Hindi / हिन्दी", "छंद", 3),
  Q("'अलंकार' का शाब्दिक अर्थ है:", ["गहना/शोभा बढ़ाने वाला", "कठिन शब्द", "छंद का नियम", "रस का भेद"], 0, "अलंकार काव्य की शोभा बढ़ाते हैं — जैसे शब्दालंकार (अनुप्रास) व अर्थालंकार (उपमा)।", "Hindi / हिन्दी", "काव्यशास्त्र", 2),
  Q("उपमा अलंकार में 'सा, सी, जैसा' जैसे शब्द कहलाते हैं:", ["उपमेय", "उपमान", "वाचक शब्द", "साधारण धर्म"], 2, "'मुख चंद्रमा-सा' में 'सा' उपमा का वाचक शब्द है।", "Hindi / हिन्दी", "काव्यशास्त्र", 3),
  Q("'गीता' का उपदेश श्रीकृष्ण ने किसे दिया?", ["भीष्म", "Arjun", "युधिष्ठिर", "द्रोण"], 1, "कुरुक्षेत्र में श्रीकृष्ण ने Arjun को गीता का उपदेश दिया।", "Hindi / हिन्दी", "सामान्य ज्ञान", 1),
  Q("'मधुशाला' के कवि हैं:", ["Harivansh Rai Bachchan", "रामधारी सिंह 'दिनकर'", "माखनलाल चतुर्वेदी", "सुभद्रा कुमारी चौहान"], 0, "मधुशाला (1935) हरिवंश राय Bachchan की प्रसिद्ध रचना है।", "Hindi / हिन्दी", "साहित्य", 2),
];
