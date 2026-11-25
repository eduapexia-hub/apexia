/* Apexia · Content Batch 5 — STEP 21. 96 ORIGINAL explained questions, deeper
   exam-grade level (mostly L2–L3) with newcomer-friendly step explanations.
   Every computation/fact re-verified at authoring. No copied content. */
import type { BankQ } from "./questionbank";

const Q = (q: string, options: string[], answer: number, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ =>
  ({ q, options, answer, why, subject, topic, source: "Content Batch · Step 21", sourceType: "ORIGINAL", difficulty });

export const batch4Questions: BankQ[] = [
  /* ---------- Mathematics (+8, deeper) ---------- */
  Q("A train 240 m long crosses a pole in 12 seconds. Its speed is:", ["60 km/h", "72 km/h", "80 km/h", "54 km/h"], 1, "Speed = 240/12 = 20 m/s. Convert: 20 × 18/5 = 72 km/h.", "Mathematics", "Speed & Distance", 2),
  Q("Simple interest on ₹8,000 at 9% per annum for 3 years is:", ["₹2,160", "₹2,400", "₹1,800", "₹2,880"], 0, "SI = P×R×T/100 = 8000×9×3/100 = ₹2,160.", "Mathematics", "Simple Interest", 2),
  Q("The average of first 10 even numbers is:", ["10", "11", "12", "9"], 1, "First 10 even numbers: 2..20. Average = (2+20)/2 = 11.", "Mathematics", "Average", 2),
  Q("If 15% of a number is 45, the number is:", ["300", "250", "350", "675"], 0, "Number = 45 × 100/15 = 300.", "Mathematics", "Percentage", 2),
  Q("A sum doubles in 8 years at simple interest. The rate is:", ["10%", "12.5%", "8%", "16%"], 1, "Interest = principal, so R = 100/8 = 12.5% per year.", "Mathematics", "Simple Interest", 3),
  Q("The HCF of 144 and 180 is:", ["24", "36", "18", "48"], 1, "144 = 2⁴×3²; 180 = 2²×3²×5. Common lowest powers: 2²×3² = 36.", "Mathematics", "HCF-LCM", 2),
  Q("A 150 m long train at 90 km/h crosses a 250 m platform in:", ["14 sec", "16 sec", "18 sec", "20 sec"], 1, "90 km/h = 25 m/s. Distance = 150+250 = 400 m. Time = 400/25 = 16 sec.", "Mathematics", "Speed & Distance", 3),
  Q("Selling an article at ₹1,020 gives 20% profit. Its cost price is:", ["₹816", "₹850", "₹875", "₹900"], 1, "CP = 1020 × 100/120 = ₹850.", "Mathematics", "Profit & Loss", 2),

  /* ---------- Reasoning (+8, deeper) ---------- */
  Q("Find the odd one out: 121, 144, 169, 190, 196", ["144", "169", "190", "196"], 2, "121=11², 144=12², 169=13², 196=14² — perfect squares. 190 is not.", "Reasoning", "Odd One Out", 2),
  Q("If WATER is coded as 67 (sum of letter positions), FIRE is:", ["36", "38", "40", "32"], 1, "Check: W23+A1+T20+E5+R18 = 67 ✓. F6+I9+R18+E5 = 38.", "Reasoning", "Coding-Decoding", 3),
  Q("A man walks 5 km East, turns right, walks 3 km, turns right again, walks 5 km. He is facing:", ["East", "West", "North", "South"], 1, "East → right = South → right = West. Facing West (and back over his start line).", "Reasoning", "Direction Sense", 2),
  Q("Complete: AZ, BY, CX, DW, ?", ["EV", "EU", "FV", "EW"], 0, "First letters A,B,C,D → E; second letters Z,Y,X,W → V. Answer EV.", "Reasoning", "Letter Series", 2),
  Q("Pointing to a photo, Ravi says 'She is the daughter of my grandfather's only son.' Who is she to Ravi?", ["Mother", "Aunt", "Sister", "Cousin"], 2, "Grandfather's only son = Ravi's father. Father's daughter = Ravi's sister.", "Reasoning", "Blood Relation", 3),
  Q("If 3 = 6, 4 = 12, 5 = 20, then 7 = ?", ["42", "40", "48", "56"], 0, "Pattern n×(n−1): 3×2=6, 4×3=12, 5×4=20 → 7×6=42.", "Reasoning", "Number Puzzle", 3),
  Q("In a row, Karim is 15th from left and 20th from right. Total persons:", ["34", "35", "33", "36"], 0, "Total = 15 + 20 − 1 = 34 (counted twice, so subtract 1).", "Reasoning", "Ranking", 2),
  Q("Which comes next: 1, 1, 2, 3, 5, 8, 13, ?", ["18", "20", "21", "26"], 2, "Fibonacci: each = sum of previous two. 8+13 = 21.", "Reasoning", "Number Series", 2),

  /* ---------- English (+8, deeper) ---------- */
  Q("Choose the correct sentence:", ["She don't like tea.", "She doesn't likes tea.", "She doesn't like tea.", "She not like tea."], 2, "With doesn't (does + not), use base verb 'like'. Correct: She doesn't like tea.", "English", "Grammar", 2),
  Q("The passive voice of 'She wrote a letter' is:", ["A letter is written by her.", "A letter was written by her.", "A letter has written by her.", "A letter wrote by her."], 1, "Past simple active → was/were + past participle: 'A letter was written by her.'", "English", "Voice", 3),
  Q("Idiom 'To bite the bullet' means:", ["To eat quickly", "To face a difficult situation bravely", "To argue loudly", "To waste money"], 1, "To bite the bullet = to endure something unpleasant with courage.", "English", "Idioms", 2),
  Q("One word: 'A person who can use both hands equally well' —", ["Versatile", "Ambidextrous", "Ambiguous", "Athletic"], 1, "Ambidextrous = able to use both hands equally well.", "English", "One Word", 3),
  Q("Fill in: He has been suffering from fever ___ Monday.", ["for", "from", "since", "by"], 2, "Since + point of time (Monday); for + duration (three days).", "English", "Prepositions", 2),
  Q("Choose the correctly spelt word:", ["Occassion", "Occasion", "Ocassion", "Occasssion"], 1, "Occasion — double c, single s.", "English", "Spelling", 2),
  Q("The antonym of 'Ancient' is:", ["Old", "Modern", "Antique", "Distant"], 1, "Ancient (very old) ↔ Modern (new, present-day).", "English", "Antonyms", 1),
  Q("Report: He said, 'I am busy today.' → He said that ___", ["he is busy today", "he was busy that day", "I am busy that day", "he had busy today"], 1, "Reported speech: am → was, today → that day.", "English", "Narration", 3),

  /* ---------- GK & WB Special (+8) ---------- */
  Q("The first woman to win the Nobel Prize from India (by birth/work association often asked as 'Mother Teresa received in') — Mother Teresa got Nobel Peace Prize in:", ["1971", "1979", "1985", "1993"], 1, "Mother Teresa received the Nobel Peace Prize in 1979 for her work in Kolkata.", "GK & WB Special", "Awards", 2),
  Q("The Victoria Memorial in Kolkata was built in memory of:", ["Queen Victoria", "Lord Curzon", "King George V", "Warren Hastings"], 0, "Proposed by Lord Curzon, the memorial honours Queen Victoria (completed 1921).", "GK & WB Special", "WB Places", 2),
  Q("'Dakshin Dinajpur' district headquarters is:", ["Balurghat", "Raiganj", "Malda", "Siliguri"], 0, "Balurghat is HQ of Dakshin Dinajpur; Raiganj is HQ of Uttar Dinajpur.", "GK & WB Special", "WB Districts", 3),
  Q("National Waterway-1 (NW-1) runs from Haldia to:", ["Patna", "Varanasi", "Prayagraj", "Farakka"], 2, "NW-1: Haldia (WB) to Prayagraj (UP) on the Ganga–Bhagirathi–Hooghly system, ~1,620 km.", "GK & WB Special", "Geography-GK", 3),
  Q("The renowned 'Chhau' mask-making village of West Bengal is:", ["Bishnupur", "Charida (Purulia)", "Nabadwip", "Shantiniketan"], 1, "Charida in Purulia is famous for Chhau masks; Bishnupur is known for terracotta.", "GK & WB Special", "WB Culture", 3),
  Q("How many seats does West Bengal have in the Lok Sabha?", ["40", "42", "44", "38"], 1, "West Bengal elects 42 members to the Lok Sabha.", "GK & WB Special", "Polity-GK", 2),
  Q("The 'Terracotta temples' are a signature of which WB town?", ["Bishnupur (Bankura)", "Murshidabad", "Cooch Behar", "Darjeeling"], 0, "Bishnupur in Bankura district is famed for its terracotta temples (Malla dynasty).", "GK & WB Special", "WB Culture", 2),
  Q("Farakka Barrage is built on the river:", ["Teesta", "Ganga", "Damodar", "Mahananda"], 1, "Farakka Barrage (1975) on the Ganga diverts water into the Bhagirathi-Hooghly.", "GK & WB Special", "WB Geography", 2),

  /* ---------- History (+8, deeper) ---------- */
  Q("The 'Doctrine of Lapse' was applied most aggressively by:", ["Lord Wellesley", "Lord Dalhousie", "Lord Hastings", "Lord Canning"], 1, "Dalhousie annexed states like Satara, Jhansi and Nagpur under the Doctrine of Lapse.", "History", "Modern India", 2),
  Q("The Partition of Bengal (1905) was annulled in:", ["1909", "1911", "1919", "1947"], 1, "Annulled in 1911 (Delhi Durbar); the capital also shifted from Kolkata to Delhi.", "History", "Modern India", 2),
  Q("The slogan 'Jai Jawan Jai Kisan' was given by:", ["Jawaharlal Nehru", "Lal Bahadur Shastri", "Indira Gandhi", "Sardar Patel"], 1, "Lal Bahadur Shastri coined 'Jai Jawan Jai Kisan' in 1965.", "History", "Modern India", 1),
  Q("Ancient India's university at Nalanda was destroyed by:", ["Mahmud of Ghazni", "Bakhtiyar Khalji", "Timur", "Alauddin Khalji"], 1, "Bakhtiyar Khalji's forces destroyed Nalanda around 1193 CE.", "History", "Ancient India", 3),
  Q("The Battle of Buxar (1764) was fought between the East India Company and:", ["Tipu Sultan", "Mir Qasim, Shuja-ud-Daula & Shah Alam II", "Marathas", "Siraj-ud-Daulah"], 1, "Buxar: Company vs combined Mir Qasim, Shuja-ud-Daula (Awadh) and Shah Alam II.", "History", "Modern India", 3),
  Q("Who presided over the first session of the Indian National Congress (1885)?", ["Dadabhai Naoroji", "W. C. Bonnerjee", "A. O. Hume", "Surendranath Banerjee"], 1, "Womesh Chunder Bonnerjee presided; A. O. Hume founded the INC.", "History", "Freedom Movement", 2),
  Q("The Harappan site 'Lothal' was famous as a:", ["Granary", "Dockyard/port", "Great bath", "Stadium"], 1, "Lothal (Gujarat) had an ancient dockyard — evidence of sea trade.", "History", "Ancient India", 2),
  Q("Ashoka's edicts are mostly written in which script?", ["Devanagari", "Brahmi", "Kharosthi only", "Tamil"], 1, "Most Ashokan edicts use Brahmi (north-western ones use Kharosthi).", "History", "Ancient India", 3),

  /* ---------- Indian Polity (+8, deeper) ---------- */
  Q("The minimum age to become a member of Rajya Sabha is:", ["25 years", "30 years", "35 years", "21 years"], 1, "Rajya Sabha minimum age 30; Lok Sabha 25; President 35.", "Indian Polity", "Parliament", 2),
  Q("Which Article empowers the President to grant pardons?", ["Article 32", "Article 72", "Article 226", "Article 161"], 1, "Article 72 — President's pardoning power; Article 161 is the Governor's parallel power.", "Indian Polity", "Constitution", 2),
  Q("The 73rd Constitutional Amendment is related to:", ["Municipalities", "Panchayati Raj", "Anti-defection", "GST"], 1, "73rd Amendment (1992) gave constitutional status to Panchayati Raj Institutions.", "Indian Polity", "Amendments", 2),
  Q("Rajya Sabha can be dissolved:", ["Every 6 years", "By the President", "Never — it is a permanent body", "By Lok Sabha resolution"], 2, "Rajya Sabha is permanent; one-third of members retire every two years.", "Indian Polity", "Parliament", 1),
  Q("Which writ is issued to quash the order of a lower court?", ["Habeas Corpus", "Mandamus", "Certiorari", "Quo Warranto"], 2, "Certiorari quashes a lower court's order; Prohibition stops it before the order.", "Indian Polity", "Judiciary", 3),
  Q("India's Constitution was adopted on:", ["15 August 1947", "26 November 1949", "26 January 1950", "2 October 1950"], 1, "Adopted 26 Nov 1949 (Constitution Day); came into force 26 Jan 1950.", "Indian Polity", "Constitution", 1),
  Q("The term of a Panchayat is:", ["3 years", "4 years", "5 years", "6 years"], 2, "Panchayats and municipalities have a 5-year term (Articles 243E/243U).", "Indian Polity", "Local Governance", 2),
  Q("Which body is called the 'Guardian of the Constitution'?", ["Parliament", "President", "Supreme Court", "Election Commission"], 2, "The Supreme Court is the guardian and final interpreter of the Constitution.", "Indian Polity", "Judiciary", 2),

  /* ---------- Geography (+8, deeper) ---------- */
  Q("The 'Roof of the World' refers to:", ["Himalayas", "Pamir Plateau", "Tibetan Plateau", "Andes"], 1, "The Pamir Plateau (Pamir Knot) is called the Roof of the World.", "Geography", "World Geography", 3),
  Q("Which is the deepest ocean trench?", ["Tonga Trench", "Mariana Trench", "Java Trench", "Puerto Rico Trench"], 1, "Mariana Trench (Pacific) — deepest point ~11 km (Challenger Deep).", "Geography", "World Geography", 2),
  Q("The Chota Nagpur Plateau is rich mainly in:", ["Petroleum", "Minerals like coal & iron", "Tea", "Spices"], 1, "Chota Nagpur (Jharkhand–WB–Odisha belt) is India's mineral heartland.", "Geography", "Indian Geography", 2),
  Q("Winds blowing from sea to land in summer bring (in India):", ["Winter rain", "Monsoon rain", "Snowfall", "Dust storms only"], 1, "South-west monsoon winds carry moisture from the ocean to land.", "Geography", "Climate", 1),
  Q("The river Brahmaputra in Bangladesh is called:", ["Padma", "Jamuna", "Meghna", "Surma"], 1, "Brahmaputra = Jamuna in Bangladesh; after joining the Ganga (Padma) it becomes Meghna.", "Geography", "Rivers", 3),
  Q("Which plateau is known as the 'Ruhr of India'?", ["Deccan Plateau", "Chota Nagpur Plateau", "Malwa Plateau", "Bundelkhand"], 1, "Chota Nagpur — compared with Germany's Ruhr for coal & steel industry.", "Geography", "Indian Geography", 3),
  Q("A line joining places of equal rainfall is:", ["Isotherm", "Isobar", "Isohyet", "Isoline"], 2, "Isohyet = equal rainfall; Isotherm = temperature; Isobar = pressure.", "Geography", "Map Terms", 3),
  Q("Tropic of Cancer does NOT pass through:", ["West Bengal", "Odisha", "Jharkhand", "Rajasthan"], 1, "It passes WB, Jharkhand, Rajasthan etc. — but not Odisha.", "Geography", "Indian Geography", 2),

  /* ---------- General Science (+8, deeper) ---------- */
  Q("The pH of a neutral solution at 25°C is:", ["0", "1", "7", "14"], 2, "pH 7 = neutral; below 7 acidic; above 7 basic/alkaline.", "General Science", "Chemistry", 1),
  Q("Which gas is filled in electric bulbs to protect the filament?", ["Oxygen", "Nitrogen/Argon", "Carbon dioxide", "Hydrogen"], 1, "Inert gases like argon (or nitrogen) prevent the filament from burning/oxidising.", "General Science", "Chemistry", 2),
  Q("The colour of copper sulphate solution is:", ["Green", "Blue", "Pink", "Colourless"], 1, "Copper sulphate solution is blue — a favourite practical-exam fact.", "General Science", "Chemistry", 1),
  Q("A convex lens is used to correct:", ["Myopia", "Hypermetropia", "Cataract", "Colour blindness"], 1, "Hypermetropia (long-sight) → convex lens; Myopia (short-sight) → concave lens.", "General Science", "Physics", 3),
  Q("Hormones are carried in the body by:", ["Nerves", "Blood", "Lymph only", "Air"], 1, "Endocrine glands release hormones directly into the blood.", "General Science", "Biology", 2),
  Q("The boiling point of water on Kelvin scale is:", ["100 K", "273 K", "373 K", "473 K"], 2, "100°C + 273 = 373 K.", "General Science", "Physics", 2),
  Q("Which blood cells are called 'soldiers of the body'?", ["RBC", "WBC", "Platelets", "Plasma cells"], 1, "White Blood Cells fight germs — the body's soldiers.", "General Science", "Biology", 1),
  Q("Atomic number of carbon is:", ["4", "6", "8", "12"], 1, "Carbon: atomic number 6 (mass number 12 — a common confusion).", "General Science", "Chemistry", 2),

  /* ---------- Computer Basics (+8, deeper) ---------- */
  Q("'Phishing' is:", ["A fishing game", "A fraud attempt to steal passwords via fake messages/sites", "A type of virus scan", "A backup method"], 1, "Remember: Phishing = fake emails/sites tricking you to reveal passwords/OTP. Never share OTP.", "Computer Basics", "Cyber Safety", 2),
  Q("Which of these is a strong password practice?", ["Using your birthday", "Same password everywhere", "Long password with letters, numbers & symbols + different per site", "Writing password on the screen"], 2, "Long, unique passwords are strongest. Birthdays and reuse are unsafe.", "Computer Basics", "Cyber Safety", 1),
  Q("The 'https' in a website address mainly means:", ["High speed", "The connection is encrypted/secure", "Free website", "Government website"], 1, "HTTPS = encrypted connection (padlock icon); 's' stands for Secure.", "Computer Basics", "Internet", 2),
  Q("1 GB equals:", ["100 MB", "1000 KB", "1024 MB", "512 MB"], 2, "In computer memory, 1 GB = 1024 MB (and 1 MB = 1024 KB).", "Computer Basics", "Fundamentals", 2),
  Q("OTP-based login is safer mainly because:", ["It is free", "It needs something only you receive at that moment", "It works without internet", "It is easy to share"], 1, "OTP changes every time and reaches only your device — never share it with anyone.", "Computer Basics", "Cyber Safety", 2),
  Q("A computer virus can spread through:", ["Pen drives & infected downloads", "Paper documents", "Phone calls", "Printed photos"], 0, "Viruses spread via infected files, pen drives, downloads and attachments.", "Computer Basics", "Cyber Safety", 1),
  Q("Which is the correct order from smallest to largest?", ["KB < MB < GB < TB", "MB < KB < TB < GB", "GB < KB < MB < TB", "TB < GB < MB < KB"], 0, "KB (Kilobyte) < MB < GB < TB (Terabyte).", "Computer Basics", "Fundamentals", 2),
  Q("Two-factor authentication (2FA) means:", ["Two phones needed", "Password + one more proof (like OTP)", "Two passwords", "Two accounts"], 1, "2FA = password plus a second proof, usually an OTP on your phone.", "Computer Basics", "Cyber Safety", 2),

  /* ---------- Child Pedagogy (TET) (+8, deeper) ---------- */
  Q("Jean Piaget's stage for ages roughly 7–11 years is:", ["Sensorimotor", "Pre-operational", "Concrete operational", "Formal operational"], 2, "7–11 years = Concrete operational (logical thinking with real objects); formal operational begins ~11+.", "Child Pedagogy (TET)", "Development", 3),
  Q("'Zone of Proximal Development' is Vygotsky's idea meaning:", ["The area near the school", "Tasks a child can do with help but not yet alone", "Forbidden activities", "Playground zone"], 1, "ZPD = gap between what a child does alone and with guidance — teaching should target this zone.", "Child Pedagogy (TET)", "Learning Theories", 3),
  Q("Which law of learning is 'Law of Readiness' associated with?", ["Skinner", "Thorndike", "Pavlov", "Kohler"], 1, "Thorndike's laws: Readiness, Exercise, Effect.", "Child Pedagogy (TET)", "Learning Theories", 2),
  Q("Insight learning ('sudden solution') was shown by Kohler on:", ["Dogs", "Chimpanzees", "Rats", "Pigeons"], 1, "Wolfgang Kohler's chimpanzee (Sultan) experiments showed insight learning.", "Child Pedagogy (TET)", "Learning Theories", 3),
  Q("Formative assessment is done:", ["Only at year end", "During learning, to improve it", "Only for board exams", "Never in class"], 1, "Formative = during the process (feedback); Summative = at the end.", "Child Pedagogy (TET)", "Assessment", 2),
  Q("A child learns language best primarily through:", ["Grammar rules first", "Interaction & imitation in a language-rich environment", "Only textbooks", "Silent study"], 1, "Children acquire language by listening, imitating and interacting with others.", "Child Pedagogy (TET)", "Language", 2),
  Q("CCE stands for:", ["Central Curriculum Evaluation", "Continuous and Comprehensive Evaluation", "Complete Course Examination", "Child-Centred Education"], 1, "CCE = Continuous and Comprehensive Evaluation of all-round development.", "Child Pedagogy (TET)", "Assessment", 1),
  Q("Social learning theory (learning by observing models) is by:", ["Bandura", "Freud", "Maslow", "Erikson"], 0, "Albert Bandura: observation, imitation and modelling (Bobo doll experiment).", "Child Pedagogy (TET)", "Learning Theories", 3),

  /* ---------- Indian Economy (+8, deeper) ---------- */
  Q("'Fiscal deficit' means:", ["Total debt of the country", "Excess of total expenditure over total receipts (excluding borrowings)", "Export minus import", "Inflation rate"], 1, "Fiscal deficit = total expenditure − total non-borrowing receipts; it is met by borrowing.", "Indian Economy", "Budget", 3),
  Q("Which is a 'Maharatna' PSU of India (example)?", ["Indian Oil Corporation", "IRCTC", "Food Corporation of India", "India Post"], 0, "IOC is among Maharatna CPSEs; IRCTC is a Miniratna; FCI is not in Ratna categories.", "Indian Economy", "PSU", 3),
  Q("PM Jan Dhan Yojana is mainly for:", ["Crop insurance", "Financial inclusion — bank accounts for all", "Housing loans", "Export promotion"], 1, "Jan Dhan opened zero-balance bank accounts to bring everyone into banking.", "Indian Economy", "Schemes", 1),
  Q("'Inflation' means:", ["Fall in prices", "General rise in prices, fall in money's purchasing power", "Rise in exports", "Fall in population"], 1, "Inflation: prices rise generally, so each rupee buys less.", "Indian Economy", "Basics", 1),
  Q("One Rank One Pension (OROP) relates to:", ["Farmers", "Defence pensioners", "Teachers", "Railway staff"], 1, "OROP ensures same pension for same rank & service length in defence forces.", "Indian Economy", "Schemes", 2),
  Q("India's GST was launched on:", ["1 April 2016", "1 July 2017", "15 August 2017", "1 January 2018"], 1, "GST (One Nation One Tax) launched 1 July 2017 via the 101st Amendment.", "Indian Economy", "Taxation", 2),
  Q("NABARD is mainly connected with:", ["Industrial finance", "Agriculture & rural development finance", "Foreign exchange", "Stock markets"], 1, "NABARD (1982) refinances agriculture and rural development.", "Indian Economy", "Institutions", 2),
  Q("The 'Sensex' has how many component companies?", ["30", "50", "100", "25"], 0, "Sensex (BSE) = 30 companies; Nifty (NSE) = 50.", "Indian Economy", "Markets", 2),

  /* ---------- Bengali / বাংলা (+8, deeper) ---------- */
  Q("এক কথায় প্রকাশ: 'যা কখনো শুকায় না' —", ["অনশ্বর", "অশুষ্ক", "অব্যয়", "অক্ষয়"], 1, "যা কখনো শুকায় না = অশুষ্ক। (অক্ষয় = যা ক্ষয় হয় না — পার্থক্য খেয়াল করো!)", "Bengali / বাংলা", "এক কথায় প্রকাশ", 3),
  Q("'মুখ' শব্দের শুদ্ধ প্রত্যয়যুক্ত রূপ 'মুখর' কোন অর্থে ব্যবহৃত হয়?", ["মুখবিশিষ্ট", "বাচাল", "মুখচোরা", "মুক্ত"], 1, "মুখর অর্থ যে খুব কথা বলে (বাচাল)।", "Bengali / বাংলা", "শব্দার্থ", 2),
  Q("'খাতির' শব্দটি কোন ভাষা থেকে এসেছে?", ["পর্তুগিজ", "আরবি", "ফারসি", "ইংরেজি"], 1, "খাতির আরবি ভাষা থেকে বাংলায় এসেছে (যত্ন/সম্মান অর্থে)।", "Bengali / বাংলা", "শব্দের উৎস", 3),
  Q("'পথের পাঁচালী' উপন্যাসের লেখক:", ["তারাশঙ্কর বন্দ্যোপাধ্যায়", "বিভূতিভূষণ বন্দ্যোপাধ্যায়", "মানিক বন্দ্যোপাধ্যায়", "সমরেশ মজুমদার"], 1, "পথের পাঁচালী (1929) বিভূতিভূষণের রচনা; সত্যজিৎ রায় এ নিয়ে চলচ্চিত্র করেন।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'কাবুলিওয়ালা' গল্পটি কার লেখা?", ["শরৎচন্দ্র", "রবীন্দ্রনাথ ঠাকুর", "নজরুল", "প্রেমেন্দ্র মিত্র"], 1, "কাবুলিওয়ালা রবীন্দ্রনাথ ঠাকুরের বিখ্যাত ছোটগল্প।", "Bengali / বাংলা", "সাহিত্য", 1),
  Q("'আবোল তাবোল' কার রচনা?", ["সুকুমার রায়", "Dakshinaranjan Mitra Majumder", "উপেন্দ্রকিশোর রায়চৌধুরী", "সত্যেন্দ্রনাথ দত্ত"], 0, "আবোল তাবোল (1923) সুকুমার রায়ের হাস্যরসের ছড়ার বই।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'ঠাকুরমার ঝুলি' সংকলক:", ["সুকুমার রায়", "Dakshinaranjan Mitra Majumder", "যোগীন্দ্রনাথ সরকার", "Ashapurna Devi"], 1, "ঠাকুরমার ঝুলি (1907) Dakshinaranjan Mitra Majumderের রূপকথা সংগ্রহ।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'বিদ্রোহী' কবিতার কবি:", ["জীবনানন্দ দাশ", "কাজী নজরুল ইসলাম", "সুকান্ত ভট্টাচার্য", "মাইকেল মধুসূদন"], 1, "'বিদ্রোহী' (1922) নজরুলের — তাই তিনি 'বিদ্রোহী কবি'।", "Bengali / বাংলা", "সাহিত্য", 1),

  /* ---------- Hindi / हिन्दी (+8, deeper) ---------- */
  Q("'रामायण' के रचयिता हैं:", ["तुलसीदास", "महर्षि वाल्मीकि", "वेदव्यास", "Kalidas"], 1, "संस्कृत रामायण महर्षि वाल्मीकि की रचना है; तुलसीदास ने रामचरितमानस (अवधी) लिखी।", "Hindi / हिन्दी", "साहित्य", 1),
  Q("'गोदान' उपन्यास के लेखक हैं:", ["जयशंकर प्रसाद", "मुंशी प्रेमचंद", "महादेवी वर्मा", "धर्मवीर भारती"], 1, "गोदान (1936) प्रेमचंद का प्रसिद्ध उपन्यास है।", "Hindi / हिन्दी", "साहित्य", 1),
  Q("संज्ञा के कितने भेद मुख्यतः माने जाते हैं?", ["3", "4", "5", "6"], 2, "संज्ञा के 5 भेद: व्यक्तिवाचक, जातिवाचक, भाववाचक, समूहवाचक, द्रव्यवाचक।", "Hindi / हिन्दी", "व्याकरण", 2),
  Q("'वह पढ़ रहा है' — इस वाक्य में क्रिया का काल है:", ["भूतकाल", "वर्तमान काल", "भविष्यत काल", "संदिग्ध भूत"], 1, "'रहा है' से कार्य जारी है — अपूर्ण वर्तमान काल।", "Hindi / हिन्दी", "काल", 2),
  Q("'अंधों में काना राजा' मुहावरे का अर्थ है:", ["सबसे बड़ा होना", "मूर्खों में थोड़ा ज्ञानी श्रेष्ठ होना", "राजा बनना", "धोखा देना"], 1, "अयोग्य लोगों के बीच अल्प-योग्य भी बड़ा माना जाता है।", "Hindi / हिन्दी", "मुहावरे", 2),
  Q("'भारतेंदु' किसे कहा जाता है?", ["भारतेन्दु हरिश्चंद्र", "मैथिलीशरण गुप्त", "सूरदास", "कबीर"], 0, "भारतेन्दु हरिश्चंद्र को आधुनिक हिंदी साहित्य का प्रवर्तक माना जाता है।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'पृथ्वी' का पर्यायवाची नहीं है:", ["धरा", "वसुंधरा", "धरित्री", "पावक"], 3, "पावक अग्नि का पर्यायवाची है; धरा, वसुंधरा, धरित्री पृथ्वी के हैं।", "Hindi / हिन्दी", "पर्यायवाची", 2),
  Q("विशेषण शब्द पहचानिए: 'मीठा आम'", ["आम", "मीठा", "दोनों संज्ञा", "क्रिया"], 1, "'मीठा' आम की विशेषता बता रहा है — विशेषण।", "Hindi / हिन्दी", "विशेषण", 1),
];
