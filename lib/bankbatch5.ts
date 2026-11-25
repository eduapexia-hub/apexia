/* Apexia · Content Batch 6 — STEP 24. 104 ORIGINAL explained questions in new
   topic areas (calendar/clock, schedules, GI tags, NCF/RTE, MS-Office depth).
   Mostly L2–L3 with beginner-proof step explanations. Facts = standard syllabus. */
import type { BankQ } from "./questionbank";

const Q = (q: string, options: string[], answer: number, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ =>
  ({ q, options, answer, why, subject, topic, source: "Content Batch · Step 24", sourceType: "ORIGINAL", difficulty });

export const batch5Questions: BankQ[] = [
  /* ---------- Mathematics (+8) ---------- */
  Q("The difference between CI and SI on ₹10,000 at 10% for 2 years is:", ["₹0", "₹100", "₹110", "₹200"], 1, "SI = 10000×10×2/100 = ₹2,000. CI = 10000×(1.1²−1) = ₹2,100. Difference = ₹100.", "Mathematics", "Interest", 3),
  Q("A number increased by 20% then decreased by 20% results in:", ["No change", "4% decrease", "4% increase", "2% decrease"], 1, "100 → 120 → 120×0.8 = 96. Net 4% decrease. (Equal % up-down always loses.)", "Mathematics", "Percentage", 3),
  Q("Two trains 120 m and 180 m long run towards each other at 54 km/h and 36 km/h. Time to cross each other:", ["10 sec", "12 sec", "15 sec", "20 sec"], 1, "Relative speed = 90 km/h = 25 m/s. Total length = 300 m. Time = 300/25 = 12 sec.", "Mathematics", "Speed & Distance", 3),
  Q("If A is 25% more efficient than B, and B finishes a job in 20 days, A finishes in:", ["15 days", "16 days", "18 days", "25 days"], 1, "Take B's daily work = 4 units, A's = 5 units. Total = 80 units. A needs 80/5 = 16 days.", "Mathematics", "Time & Work", 3),
  Q("The smallest 4-digit number exactly divisible by 15 is:", ["1000", "1005", "1020", "1050"], 1, "1000 ÷ 15 = 66.67 → next multiple 67×15 = 1005.", "Mathematics", "Divisibility", 2),
  Q("A shopkeeper marks goods 40% above cost and gives 20% discount. Profit % is:", ["20%", "12%", "16%", "8%"], 1, "CP 100 → MP 140 → SP 140×0.8 = 112. Profit = 12%.", "Mathematics", "Profit & Loss", 3),
  Q("The value of 0.5 × 0.05 × 5 is:", ["0.125", "1.25", "0.0125", "12.5"], 0, "0.5×0.05 = 0.025; ×5 = 0.125.", "Mathematics", "Decimals", 2),
  Q("In an election, winner got 62% votes and defeated rival by 480 votes. Total votes:", ["1,600", "2,000", "1,800", "2,400"], 1, "Loser got 38%. Margin = 24% = 480 votes → total = 480×100/24 = 2,000.", "Mathematics", "Percentage", 3),

  /* ---------- Reasoning (+8) ---------- */
  Q("If 15 August 1947 was a Friday, 15 August 1948 was a:", ["Saturday", "Sunday", "Monday", "Friday"], 1, "1948 is a leap year and Feb 1948 falls inside the span → +2 odd days. Friday + 2 = Sunday.", "Reasoning", "Calendar", 3),
  Q("At 3:30, the angle between the clock's hands is:", ["60°", "75°", "90°", "105°"], 1, "Hour hand: 3.5×30 = 105°; minute hand: 30×6 = 180°. Difference = 75°.", "Reasoning", "Clock", 3),
  Q("Introducing Ravi, Anita says, 'He is the son of the only daughter of my mother.' Ravi is Anita's:", ["Brother", "Son", "Nephew", "Father"], 1, "Mother's only daughter = Anita herself. Her son = Ravi. Ravi is Anita's son.", "Reasoning", "Blood Relation", 3),
  Q("Which number replaces '?': 2, 6, 7, 21, 22, ?", ["44", "64", "66", "67"], 2, "Pattern ×3, +1 repeating: 2×3=6, +1=7, ×3=21, +1=22, ×3=66.", "Reasoning", "Number Series", 3),
  Q("A cube is painted on all faces and cut into 27 small cubes. Cubes with NO face painted:", ["0", "1", "6", "8"], 1, "Only the single centre cube (3×3×3) has no painted face.", "Reasoning", "Cube & Dice", 3),
  Q("If '+' means '×', '×' means '−', then 6 + 3 × 2 is:", ["15", "16", "20", "12"], 1, "Rewrite: 6 × 3 − 2 = 18 − 2 = 16.", "Reasoning", "Symbol Operations", 2),
  Q("Find the missing letter: A, D, I, P, ?", ["W", "X", "Y", "Z"], 2, "Positions 1, 4, 9, 16 — squares! Next 25 = Y.", "Reasoning", "Letter Series", 3),
  Q("Five friends sit in a row. P is left of Q, R is right of Q, S is leftmost. Who is in the middle if T is rightmost? Order is:", ["S P Q R T", "S Q P R T", "P S Q R T", "Cannot say surely"], 0, "S first, T last, P before Q before R → S, P, Q, R, T. Middle = Q.", "Reasoning", "Seating", 3),

  /* ---------- English (+8) ---------- */
  Q("Spot the error: 'One of my friends (a)/ are coming (b)/ to Kolkata tomorrow (c).'", ["(a)", "(b)", "(c)", "No error"], 1, "'One of…' takes a singular verb: 'is coming', not 'are coming'.", "English", "Error Spotting", 3),
  Q("Fill in: Neither the teacher nor the students ___ present yesterday.", ["was", "were", "is", "has"], 1, "With 'neither…nor', verb agrees with the nearer subject (students) → were.", "English", "Subject-Verb Agreement", 3),
  Q("Synonym of 'Candid' is:", ["Deceptive", "Frank", "Shy", "Rude"], 1, "Candid = frank, honest and direct.", "English", "Synonyms", 1),
  Q("Correct sentence:", ["I have seen him yesterday.", "I saw him yesterday.", "I had seen him yesterday morning today.", "I am seeing him yesterday."], 1, "Finished past time (yesterday) needs simple past: 'I saw him yesterday.'", "English", "Grammar", 2),
  Q("Idiom: 'To turn a deaf ear' means:", ["To listen carefully", "To ignore deliberately", "To become deaf", "To hear partially"], 1, "To turn a deaf ear = to refuse to listen / ignore.", "English", "Idioms", 2),
  Q("Fill in the article: He is ___ honest man.", ["a", "an", "the", "no article"], 1, "'Honest' begins with a vowel sound (h silent) → an.", "English", "Articles", 2),
  Q("Plural of 'Analysis' is:", ["Analysiss", "Analyses", "Analysises", "Analysi"], 1, "Words ending -is change to -es: analysis → analyses (like crisis → crises).", "English", "Grammar", 3),
  Q("Choose correct spelling:", ["Seperate", "Separate", "Saperate", "Seprate"], 1, "Separate — remember 'a rat' in sepa-RAT-e.", "English", "Spelling", 2),

  /* ---------- GK & WB Special (+8) ---------- */
  Q("The Darjeeling Himalayan Railway (Toy Train) got UNESCO World Heritage status in:", ["1987", "1999", "2004", "2010"], 1, "DHR was inscribed in 1999 (later grouped under Mountain Railways of India).", "GK & WB Special", "WB Heritage", 3),
  Q("Kolkata's Durga Puja joined UNESCO's Intangible Cultural Heritage list in:", ["2019", "2020", "2021", "2023"], 2, "Inscribed in December 2021 — a proud Bengal fact asked in recent papers.", "GK & WB Special", "WB Culture", 2),
  Q("Shantiniketan became a UNESCO World Heritage Site in:", ["2021", "2022", "2023", "2024"], 2, "Shantiniketan was inscribed in September 2023.", "GK & WB Special", "WB Heritage", 3),
  Q("Which was the first Indian product to get a GI tag?", ["Basmati rice", "Darjeeling tea", "Alphonso mango", "Banarasi saree"], 1, "Darjeeling tea received India's first GI tag in 2004.", "GK & WB Special", "GI Tags", 2),
  Q("'Nakshi Kantha' — the famous stitched embroidery — is associated with:", ["Bengal", "Punjab", "Gujarat", "Kashmir"], 0, "Nakshi Kantha is Bengal's (WB & Bangladesh) traditional embroidered quilt art.", "GK & WB Special", "WB Culture", 2),
  Q("The Kolkata Book Fair (Boi Mela) is held mainly in which month?", ["December", "January–February", "March", "June"], 1, "The International Kolkata Book Fair is usually held in late January–early February.", "GK & WB Special", "WB Culture", 1),
  Q("Sundarbans was declared a UNESCO World Heritage Site in:", ["1975", "1987", "1992", "2001"], 1, "The Indian Sundarbans National Park was inscribed in 1987.", "GK & WB Special", "WB Heritage", 2),
  Q("The Hazarduari Palace ('Palace of a Thousand Doors') is in:", ["Murshidabad", "Malda", "Nadia", "Hooghly"], 0, "Hazarduari in Murshidabad was built for Nawab Nazim Humayun Jah (1830s).", "GK & WB Special", "WB Places", 2),

  /* ---------- History (+8) ---------- */
  Q("The 'August Offer' (1940) was made by Viceroy:", ["Lord Irwin", "Lord Linlithgow", "Lord Wavell", "Lord Mountbatten"], 1, "Lord Linlithgow's August Offer (1940) promised dominion status after WWII.", "History", "Freedom Movement", 3),
  Q("The Cabinet Mission came to India in:", ["1942", "1945", "1946", "1947"], 2, "Cabinet Mission (1946) proposed a federal structure; elections to Constituent Assembly followed.", "History", "Freedom Movement", 2),
  Q("Sher Shah Suri is remembered for building:", ["Red Fort", "Grand Trunk Road (modern form)", "Taj Mahal", "Qutub Minar (completion)"], 1, "Sher Shah rebuilt/organised the great road (Sadak-e-Azam) from Bengal towards Peshawar.", "History", "Medieval India", 3),
  Q("The Mansabdari system was introduced by:", ["Babur", "Humayun", "Akbar", "Jahangir"], 2, "Akbar organised nobles through the Mansabdari (rank) system.", "History", "Medieval India", 2),
  Q("The Third Battle of Panipat (1761) was fought between Marathas and:", ["Mughals", "Ahmad Shah Abdali", "British", "Tipu Sultan"], 1, "Ahmad Shah Abdali (Durrani) defeated the Marathas in 1761.", "History", "Medieval India", 2),
  Q("Raja Ram Mohan Roy founded the Brahmo Sabha (later Brahmo Samaj) in:", ["1815", "1828", "1835", "1850"], 1, "Brahmo Sabha was founded in 1828 in Kolkata.", "History", "Socio-Religious Reform", 3),
  Q("Swami Vivekananda's famous Chicago Parliament of Religions speech was in:", ["1891", "1893", "1897", "1900"], 1, "The Chicago address was delivered in September 1893.", "History", "Socio-Religious Reform", 2),
  Q("The 'Young Bengal' movement was inspired by:", ["Keshab Chandra Sen", "Henry Vivian Derozio", "Ishwar Chandra Vidyasagar", "Debendranath Tagore"], 1, "Derozio, teacher at Hindu College, inspired the Young Bengal group.", "History", "Socio-Religious Reform", 3),

  /* ---------- Indian Polity (+8) ---------- */
  Q("How many languages are in the Eighth Schedule of the Constitution (at present)?", ["14", "18", "22", "24"], 2, "Originally 14; now 22 scheduled languages (Sindhi, Bodo, Dogri, Maithili, Santhali added later).", "Indian Polity", "Schedules", 3),
  Q("The Tenth Schedule of the Constitution deals with:", ["Panchayati Raj", "Anti-defection", "Languages", "Union Territories"], 1, "Tenth Schedule (52nd Amendment, 1985) = anti-defection law.", "Indian Polity", "Schedules", 3),
  Q("The Comptroller and Auditor General (CAG) is appointed by:", ["Prime Minister", "President", "Chief Justice", "Finance Minister"], 1, "CAG is appointed by the President (Article 148).", "Indian Polity", "Institutions", 2),
  Q("A Money Bill can be introduced only in:", ["Rajya Sabha", "Lok Sabha", "Either House", "Joint sitting"], 1, "Money Bills originate only in Lok Sabha; President's prior recommendation is needed.", "Indian Polity", "Parliament", 2),
  Q("The strength of the West Bengal Legislative Assembly is:", ["290", "294", "295", "284"], 1, "WB Legislative Assembly has 294 elected seats.", "Indian Polity", "State Legislature", 3),
  Q("Article 370, largely made inoperative in 2019, related to special status of:", ["Nagaland", "Jammu & Kashmir", "Goa", "Sikkim"], 1, "Article 370 gave special status to J&K; it was effectively abrogated in August 2019.", "Indian Polity", "Constitution", 2),
  Q("Which committee recommended constitutional status for Panchayati Raj (leading to 73rd Amendment)?", ["Balwant Rai Mehta", "L. M. Singhvi Committee", "Ashok Mehta", "Sarkaria"], 1, "L. M. Singhvi Committee (1986) recommended constitutional recognition for Panchayats.", "Indian Polity", "Local Governance", 3),
  Q("The Election Commission conducts elections for all EXCEPT:", ["Lok Sabha", "State Assemblies", "Municipalities and Panchayats", "President"], 2, "Local body elections are conducted by State Election Commissions, not the Election Commission of India.", "Indian Polity", "Institutions", 3),

  /* ---------- Geography (+8) ---------- */
  Q("India's only active volcano is located at:", ["Lakshadweep", "Barren Island (Andaman)", "Narcondam", "Kavaratti"], 1, "Barren Island in the Andaman Sea hosts India's only active volcano.", "Geography", "Indian Geography", 3),
  Q("The 'Sundari' tree, after which Sundarbans is named, is a:", ["Pine", "Mangrove species", "Teak", "Sal"], 1, "Sundari (Heritiera fomes) is a mangrove tree of the Sundarbans delta.", "Geography", "WB Geography", 3),
  Q("Majuli, the world's largest river island, is in the river:", ["Ganga", "Brahmaputra", "Godavari", "Teesta"], 1, "Majuli is a Brahmaputra river island in Assam.", "Geography", "Indian Geography", 2),
  Q("Which pair is correctly matched (crop–leading state)?", ["Tea — Assam", "Coffee — Punjab", "Rubber — Rajasthan", "Jute — Kerala"], 0, "Assam leads tea; Kerala leads rubber & spices; West Bengal leads jute.", "Geography", "Agriculture", 2),
  Q("Durgapur is called the 'Steel City of India' / 'Ruhr of Bengal' mainly due to:", ["SAIL steel plant & Damodar industries", "Tea gardens", "Port", "Coal port only"], 0, "Durgapur Steel Plant (SAIL) and DVC-powered industries made Durgapur the Ruhr of Bengal.", "Geography", "WB Geography", 2),
  Q("The standard meridian of India (82°30′E) passes near:", ["Kolkata", "Mirzapur (UP)", "Chennai", "Bhopal"], 1, "IST is based on 82°30′E passing near Mirzapur, Uttar Pradesh.", "Geography", "Indian Geography", 2),
  Q("Regur soil (black cotton soil) is mainly found in:", ["Punjab plains", "Deccan plateau (Maharashtra region)", "Bengal delta", "Thar desert"], 1, "Black/regur soil of the Deccan lava region is ideal for cotton.", "Geography", "Soils", 2),
  Q("The Pir Panjal, Dhauladhar and Nag Tibba ranges belong to:", ["Greater Himalayas", "Lesser (Middle) Himalayas", "Siwaliks", "Trans-Himalayas"], 1, "These are Lesser Himalaya ranges; Siwaliks are the outermost foothills.", "Geography", "Physical Geography", 3),

  /* ---------- General Science (+8) ---------- */
  Q("Deficiency of Vitamin B1 causes:", ["Scurvy", "Beri-beri", "Rickets", "Pellagra"], 1, "Vitamin B1 (thiamine) deficiency → beri-beri. B3 lack → pellagra.", "General Science", "Biology", 2),
  Q("Malaria is caused by a:", ["Virus", "Bacterium", "Protozoan (Plasmodium)", "Fungus"], 2, "Malaria is caused by Plasmodium, a protozoan spread by female Anopheles mosquitoes.", "General Science", "Biology", 2),
  Q("Which instrument measures atmospheric pressure?", ["Thermometer", "Barometer", "Hygrometer", "Anemometer"], 1, "Barometer measures air pressure; hygrometer humidity; anemometer wind speed.", "General Science", "Physics", 1),
  Q("The chemical formula of washing soda is:", ["NaHCO₃", "Na₂CO₃·10H₂O", "Ca(OH)₂", "NaOH"], 1, "Washing soda = sodium carbonate decahydrate. NaHCO₃ is baking soda.", "General Science", "Chemistry", 3),
  Q("Which part of the plant conducts water from roots to leaves?", ["Phloem", "Xylem", "Cambium", "Stomata"], 1, "Xylem carries water upward; phloem carries food.", "General Science", "Biology", 2),
  Q("Echo is heard when the reflecting surface is at least about ___ away (in air):", ["5 m", "17 m", "34 m", "100 m"], 1, "Sound needs ~0.1 s gap to separate; 340 m/s × 0.1 ÷ 2 ≈ 17 m.", "General Science", "Physics", 3),
  Q("Common salt chemically is:", ["Sodium bicarbonate", "Sodium chloride", "Sodium sulphate", "Potassium chloride"], 1, "Table salt = sodium chloride (NaCl).", "General Science", "Chemistry", 1),
  Q("Which is a communicable disease?", ["Diabetes", "Tuberculosis", "Cancer", "Arthritis"], 1, "TB spreads person-to-person (bacteria in air); the others listed are non-communicable.", "General Science", "Biology", 2),

  /* ---------- Computer Basics (+8) ---------- */
  Q("In MS Word, which shortcut makes selected text bold?", ["Ctrl + I", "Ctrl + B", "Ctrl + U", "Ctrl + D"], 1, "Ctrl+B = Bold, Ctrl+I = Italic, Ctrl+U = Underline.", "Computer Basics", "MS Office", 1),
  Q("A spreadsheet's intersection of a row and column is called a:", ["Box", "Cell", "Field", "Block"], 1, "Each rectangle in Excel is a cell, addressed like B5 (column B, row 5).", "Computer Basics", "MS Office", 1),
  Q("Which function finds the largest value in Excel range A1:A10?", ["=SUM(A1:A10)", "=MAX(A1:A10)", "=TOP(A1:A10)", "=BIG(A1:A10)"], 1, "=MAX gives the largest; =MIN the smallest; =AVERAGE the mean.", "Computer Basics", "MS Office", 2),
  Q("The default file extension of MS Word (modern) documents is:", [".txt", ".docx", ".pdf", ".xls"], 1, ".docx for Word; .xlsx for Excel; .pptx for PowerPoint.", "Computer Basics", "MS Office", 2),
  Q("'Cc' in an email means:", ["Closed copy", "Carbon copy", "Central copy", "Clear copy"], 1, "Cc sends a copy to others (visible); Bcc hides recipients from each other.", "Computer Basics", "Internet", 2),
  Q("Which device connects your home network to the internet?", ["Monitor", "Modem/Router", "Printer", "UPS"], 1, "A modem/router links your devices to the internet service.", "Computer Basics", "Fundamentals", 1),
  Q("PDF stands for:", ["Personal Document Format", "Portable Document Format", "Printed Data File", "Public Document Form"], 1, "PDF = Portable Document Format — looks the same on every device.", "Computer Basics", "Fundamentals", 1),
  Q("Saving a file with a new name uses:", ["Save", "Save As", "Rename tab", "Export only"], 1, "'Save As' creates a copy with a new name/format; 'Save' overwrites the same file.", "Computer Basics", "Fundamentals", 2),

  /* ---------- Child Pedagogy (TET) (+8) ---------- */
  Q("The National Curriculum Framework (NCF) 2005's guiding principle includes:", ["Learning without burden", "More homework", "Rote memorisation", "Only textbook learning"], 0, "NCF 2005 stressed learning without burden and connecting knowledge to life outside school.", "Child Pedagogy (TET)", "Education Policy", 2),
  Q("According to RTE 2009, the prescribed pupil-teacher ratio at primary level (I–V) is:", ["1:40", "1:30", "1:35", "1:25"], 1, "RTE Schedule prescribes 1:30 at primary (I–V) and 1:35 at upper primary (VI–VIII).", "Child Pedagogy (TET)", "Education Policy", 3),
  Q("'Learning is the modification of behaviour through experience' — this emphasis is central to:", ["Behaviourism", "Psychoanalysis", "Humanism only", "Structuralism"], 0, "Behaviourists define learning as observable behaviour change from experience.", "Child Pedagogy (TET)", "Learning Theories", 2),
  Q("Motivation that comes from interest and joy of learning itself is:", ["Extrinsic", "Intrinsic", "Negative", "Forced"], 1, "Intrinsic motivation is inner (interest/joy); extrinsic is outer (prizes, marks, fear).", "Child Pedagogy (TET)", "Motivation", 1),
  Q("The first school of a child is generally said to be:", ["Primary school", "The family", "Playground", "Anganwadi only"], 1, "The family is the child's first school; the mother is often called the first teacher.", "Child Pedagogy (TET)", "Child Psychology", 1),
  Q("A gifted child in class should be given:", ["Only repetition work", "Enrichment & challenging tasks", "No attention", "Lower-level work"], 1, "Gifted learners need enrichment — deeper, challenging work, not mere repetition.", "Child Pedagogy (TET)", "Inclusive Education", 2),
  Q("Bruner's idea that any subject can be taught in some honest form to any child relates to:", ["Spiral curriculum", "Fixed syllabus", "Only play way", "No curriculum"], 0, "Jerome Bruner's spiral curriculum revisits ideas at increasing depth.", "Child Pedagogy (TET)", "Learning Theories", 3),
  Q("Play-way method at primary level was strongly advocated by:", ["Froebel (Kindergarten)", "Maria Montessori only", "Skinner", "Thorndike"], 0, "Froebel's Kindergarten is built on play; Montessori used didactic materials.", "Child Pedagogy (TET)", "Teaching Methods", 3),

  /* ---------- Indian Economy (+8) ---------- */
  Q("Which is NOT a function of the RBI?", ["Issuing currency notes", "Banker to the government", "Giving loans directly to farmers", "Controlling credit"], 2, "RBI regulates banks and issues currency but does not lend directly to the public/farmers.", "Indian Economy", "Banking", 2),
  Q("The Union Budget is presented under which Article?", ["Article 110", "Article 112", "Article 266", "Article 280"], 1, "Annual Financial Statement (Budget) is laid under Article 112.", "Indian Economy", "Budget", 3),
  Q("The Finance Commission is constituted every:", ["3 years", "5 years", "6 years", "10 years"], 1, "Finance Commission (Article 280) is appointed every five years.", "Indian Economy", "Institutions", 2),
  Q("Which tax is NOT subsumed under GST?", ["Excise duty", "Customs duty (basic)", "VAT on most goods", "Service tax"], 1, "Basic customs duty on imports remains outside GST (IGST applies in addition).", "Indian Economy", "Taxation", 3),
  Q("'PM-KISAN' provides eligible farmers:", ["Free seeds", "₹6,000/year income support in 3 instalments", "Free electricity", "Crop loan waiver"], 1, "PM-KISAN Samman Nidhi transfers ₹6,000 per year (₹2,000 × 3) to farmer families.", "Indian Economy", "Schemes", 2),
  Q("Stand Up India scheme supports:", ["Only large industries", "SC/ST & women entrepreneurs with bank loans", "Foreign investors", "Only exporters"], 1, "Stand Up India facilitates bank loans (₹10 lakh–₹1 crore) for SC/ST and women entrepreneurs.", "Indian Economy", "Schemes", 3),
  Q("The largest source of revenue for the Union Government in recent budgets is generally:", ["Customs", "Income tax / Corporation tax & GST together dominate", "Excise on petrol only", "Disinvestment"], 1, "Direct taxes (income + corporation) and GST are the dominant revenue sources.", "Indian Economy", "Budget", 3),
  Q("MUDRA Yojana loans' highest category 'Tarun' goes up to:", ["₹50,000", "₹5 lakh", "₹10 lakh", "₹50 lakh"], 2, "Shishu ≤ ₹50,000; Kishore ≤ ₹5 lakh; Tarun ≤ ₹10 lakh.", "Indian Economy", "Schemes", 3),

  /* ---------- Bengali / বাংলা (+8) ---------- */
  Q("'গীতাঞ্জলি'র জন্য রবীন্দ্রনাথ নোবেল পান কত সালে?", ["1905", "1913", "1921", "1941"], 1, "1913 সালে গীতাঞ্জলির ইংরেজি অনুবাদের জন্য তিনি সাহিত্যে নোবেল পান — প্রথম অ-ইউরোপীয়।", "Bengali / বাংলা", "সাহিত্য", 1),
  Q("'চর্যাপদ' বাংলা সাহিত্যের কোন যুগের নিদর্শন?", ["প্রাচীন যুগ", "মধ্যযুগ", "আধুনিক যুগ", "অন্ধকার যুগ"], 0, "চর্যাপদ বাংলা সাহিত্যের প্রাচীনতম (প্রাচীন যুগের) নিদর্শন, হরপ্রসাদ শাস্ত্রী আবিষ্কার করেন।", "Bengali / বাংলা", "সাহিত্য ইতিহাস", 3),
  Q("'অ' বর্ণটি কোন শ্রেণীর বর্ণ?", ["স্বরবর্ণ", "ব্যঞ্জনবর্ণ", "যৌগিক বর্ণ", "সংখ্যাবর্ণ"], 0, "অ, আ, ই... স্বরবর্ণ (মোট 11টি)।", "Bengali / বাংলা", "ধ্বনিতত্ত্ব", 1),
  Q("বাংলা বর্ণমালায় ব্যঞ্জনবর্ণের সংখ্যা:", ["35", "39", "32", "50"], 1, "বাংলায় স্বরবর্ণ 11টি ও ব্যঞ্জনবর্ণ 39টি।", "Bengali / বাংলা", "ধ্বনিতত্ত্ব", 2),
  Q("'ক্ষ' কোন ধরনের বর্ণ?", ["যৌগিক (যুক্তাক্ষর) বর্ণ", "স্বরবর্ণ", "মৌলিক ব্যঞ্জন", "বিসর্গ"], 0, "ক্ষ = ক্ + ষ মিলিত যৌগিক/যুক্ত বর্ণ।", "Bengali / বাংলা", "ধ্বনিতত্ত্ব", 2),
  Q("শরৎচন্দ্র চট্টোপাধ্যায়ের বিখ্যাত চরিত্র 'দেবদাস' কোন উপন্যাসের?", ["পল্লীসমাজ", "দেবদাস", "শ্রীকান্ত", "গৃহদাহ"], 1, "দেবদাস (1917) শরৎচন্দ্রের কালজয়ী উপন্যাস।", "Bengali / বাংলা", "সাহিত্য", 1),
  Q("'রূপসী বাংলা' কাব্যগ্রন্থের কবি:", ["রবীন্দ্রনাথ", "জীবনানন্দ দাশ", "নজরুল", "সুকুমার রায়"], 1, "রূপসী বাংলা জীবনানন্দ দাশের প্রকৃতিপ্রেমের কাব্য।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("বিভক্তি প্রধানত কয়টি?", ["5টি", "7টি", "8টি", "6টি"], 1, "বাংলা ব্যাকরণে বিভক্তি সাতটি (প্রথমা থেকে সপ্তমী)।", "Bengali / বাংলা", "ব্যাকরণ", 3),

  /* ---------- Hindi / हिन्दी (+8) ---------- */
  Q("'कामायनी' के रचयिता हैं:", ["महादेवी वर्मा", "जयशंकर प्रसाद", "सुमित्रानंदन पंत", "सूर्यकांत त्रिपाठी 'निराला'"], 1, "कामायनी (1935) जयशंकर प्रसाद का प्रसिद्ध महाकाव्य है।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("हिंदी दिवस कब मनाया जाता है?", ["26 जनवरी", "14 सितंबर", "2 अक्टूबर", "15 अगस्त"], 1, "14 सितंबर 1949 को हिंदी राजभाषा घोषित हुई — इसलिए हिंदी दिवस 14 सितंबर।", "Hindi / हिन्दी", "सामान्य ज्ञान", 2),
  Q("'छायावाद' के प्रमुख कवि नहीं हैं:", ["जयशंकर प्रसाद", "सुमित्रानंदन पंत", "बिहारी लाल", "महादेवी वर्मा"], 2, "बिहारी रीतिकाल के कवि हैं; शेष तीनों छायावाद के स्तंभ हैं।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("संविधान के किस अनुच्छेद में हिंदी को राजभाषा का दर्जा मिला?", ["अनुच्छेद 343", "अनुच्छेद 370", "अनुच्छेद 356", "अनुच्छेद 21"], 0, "अनुच्छेद 343: संघ की राजभाषा हिंदी और लिपि देवनागरी होगी।", "Hindi / हिन्दी", "सामान्य ज्ञान", 3),
  Q("'चंद्रकांता' उपन्यास के लेखक हैं:", ["देवकीनंदन खत्री", "प्रेमचंद", "भगवतीचरण वर्मा", "वृंदावनलाल वर्मा"], 0, "देवकीनंदन खत्री का 'चंद्रकांता' हिंदी का अत्यंत लोकप्रिय प्रारंभिक उपन्यास है।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("हिंदी वर्णमाला में स्वर वर्णों की संख्या (पारंपरिक) है:", ["10", "11", "13", "16"], 1, "पारंपरिक रूप से 11 स्वर: अ आ इ ई उ ऊ ऋ ए ऐ ओ औ।", "Hindi / हिन्दी", "व्याकरण", 2),
  Q("'दूल्हा' शब्द का तत्सम रूप है:", ["दुर्लभ", "दुल्हन", "दुर्लभ्य", "दूल्ह"], 0, "तद्भव 'दूल्हा' का तत्सम 'दुर्लभ' माना जाता है (दुर्लभ > दूल्हा)।", "Hindi / हिन्दी", "तत्सम-तद्भव", 3),
  Q("'राम ने खाना खाया' — इस वाक्य में क्रिया है:", ["राम", "ने", "खाया", "खाना"], 2, "'खाया' क्रिया है; पहला 'खाना' यहाँ संज्ञा (भोजन) है — दोनों का अंतर परीक्षक पूछते हैं।", "Hindi / हिन्दी", "व्याकरण", 2),
];
