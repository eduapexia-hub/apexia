/* Apexia · Content Batch 18 — STEP 43. 104 ORIGINAL explained questions
   (13 sections ×8): number systems & divisibility, Fundamental Rights
   case-landmarks in simple words, crops & irrigation, acids-bases in daily
   life, networking terms, Herbart & lesson steps pedagogy, unions &
   labour welfare economy. */
import type { BankQ } from "./questionbank";

const Q = (q: string, options: string[], answer: number, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ =>
  ({ q, options, answer, why, subject, topic, source: "Content Batch · Step 43", sourceType: "ORIGINAL", difficulty });

export const batch17Questions: BankQ[] = [
  /* ---------- Mathematics (+8) ---------- */
  Q("Which number is divisible by both 4 and 6?", ["26", "36 (also by 12)", "42 only 6 side", "50"], 0, "36 ÷ 4 = 9 and 36 ÷ 6 = 6.", "Mathematics", "Number System", 2),
  Q("Sum of first 5 prime numbers is:", ["28 (2+3+5+7+11)", "26", "18", "33"], 0, "2+3+5+7+11 = 28.", "Mathematics", "Number System", 2),
  Q("The smallest composite number is:", ["1", "4", "2", "9"], 1, "1 is neither prime nor composite; 4 = 2×2 is first composite.", "Mathematics", "Number System", 2),
  Q("Which is a rational number?", ["√2", "3/5", "π", "√3"], 1, "Rational = p/q form; √2, √3, π are irrational.", "Mathematics", "Number System", 2),
  Q("Value of (−5) × (−4) × (−1) is:", ["20", "−20", "9", "−9"], 1, "Two negatives then one: (+20) × (−1) = −20.", "Mathematics", "Number System", 2),
  Q("Roman numeral 'XL' equals:", ["60", "40", "90", "110"], 1, "L(50) − X(10) = 40 (smaller before larger subtracts).", "Mathematics", "Number System", 2),
  Q("The place value of 7 in 5,72,431 (Indian system) is:", ["70,000", "7,000", "700", "7 lakh"], 0, "7 sits at ten-thousands place (72 thousand) → 70,000.", "Mathematics", "Number System", 2),
  Q("Which fraction is largest: 2/3, 3/4, 5/6, 7/12?", ["5/6", "3/4", "2/3", "7/12"], 0, "In twelfths: 8, 9, 10, 7 → 5/6 (10/12) is largest.", "Mathematics", "Number System", 3),

  /* ---------- Reasoning (+8) ---------- */
  Q("If 'SUNDAY' is written as 'YADNUS' (reverse), 'MONDAY' becomes:", ["YADNOM", "MONDAY itself", "YADMON", "NODMAY"], 0, "Full reversal of MONDAY is YADNOM.", "Reasoning", "Coding-Decoding", 1),
  Q("Next in series: 100, 99, 97, 94, 90, ?", ["85", "86", "84", "88"], 0, "Subtract 1,2,3,4 → next subtract 5: 85.", "Reasoning", "Number Series", 2),
  Q("A is son of B. B is daughter of C. C is wife of D. D is A's:", ["Maternal grandfather (nana)", "Father", "Uncle", "Brother"], 0, "C is B's mother & D is C's husband → D is A's mother's father.", "Reasoning", "Blood Relation", 3),
  Q("Complete analogy: Ear : Hear :: Eye : ?", ["See", "Light", "Glass", "Watch"], 0, "Organ and its sense: ear hears, eye sees.", "Reasoning", "Analogy", 1),
  Q("Which is the odd one: Square, Rectangle, Triangle, Circle", ["Circle", "Square", "Rectangle", "Triangle"], 0, "Circle has no sides/angles; others are polygons.", "Reasoning", "Odd One Out", 1),
  Q("If water is called 'air', air is called 'fire', then we breathe:", ["Fire (as per code)", "Water", "Air real", "Earth"], 0, "In the code language, air = 'fire', so we breathe 'fire'.", "Reasoning", "Coding-Decoding", 3),
  Q("Statement: 'Only students can enter.' This means:", ["Non-students cannot enter", "All students must enter", "Teachers are students", "Entry is free"], 0, "'Only X can' restricts entry to students.", "Reasoning", "Logic", 2),
  Q("Find missing number in grid: 2, 8, 32 (×4 chain) next is:", ["64", "128", "48", "96"], 1, "Multiply by 4 each: 32×4 = 128.", "Reasoning", "Number Series", 2),

  /* ---------- English (+8) ---------- */
  Q("Fill in: He is ___ university student.", ["a", "an", "the", "no article"], 0, "'University' starts with a 'yu' consonant sound, so it takes 'a', not 'an'.", "English", "Articles", 2),
  Q("Choose correct: 'She is married ___ a doctor.'", ["to", "with only", "by", "from"], 0, "Standard usage: married to (married with is non-standard in exam English).", "English", "Prepositions", 3),
  Q("Synonym of 'Famous' is:", ["Renowned", "Unknown", "Common face", "Shy"], 0, "Renowned = famous & respected.", "English", "Synonyms", 1),
  Q("Idiom: 'A blessing in disguise' — 'disguise' means:", ["Hidden form", "Open gift", "Dress only", "Blessing verb"], 0, "The good result hides behind a bad appearance.", "English", "Idioms", 2),
  Q("Past participle of 'write' is:", ["Wrote", "Written", "Writing", "Writes"], 1, "Write–wrote–written.", "English", "Grammar", 1),
  Q("Fill in: Either of the two answers ___ correct. (formal)", ["are", "is", "were", "have"], 1, "'Either' is singular in formal grammar.", "English", "Subject-Verb Agreement", 3),
  Q("One word: 'A person who journeys to a holy place' —", ["Pilgrim", "Tourist", "Nomad", "Hermit"], 0, "Pilgrim travels for religious devotion.", "English", "One Word", 1),
  Q("Opposite of 'Arrival' is:", ["Departure", "Coming", "Entry", "Reach"], 0, "Arrival ↔ departure.", "English", "Antonyms", 1),

  /* ---------- GK & WB Special (+8) ---------- */
  Q("Darjeeling tea got India's first:", ["Patent", "GI (Geographical Indication) tag", "ISO only", "Trademark court"], 1, "Darjeeling Tea was India's first GI-tagged product (2004).", "GK & WB Special", "WB GK", 2),
  Q("Bengal's 'Nakshi Kantha' is:", ["Embroidered quilt craft (GI tagged)", "A sweet", "A dance", "Boat"], 0, "Running-stitch embroidered quilts narrating village stories.", "GK & WB Special", "WB Culture", 2),
  Q("'Shantiniketan leather goods', 'Bengal's Dokra' etc. show WB's strength in:", ["Only IT", "Handicrafts & GI products", "Mining", "Shipping"], 1, "WB holds many GI tags across craft & food.", "GK & WB Special", "WB GK", 2),
  Q("Famous 'Baluchari' sarees come from:", ["Bishnupur (Bankura)", "Murshidabad town only", "Cooch Behar", "Darjeeling"], 0, "Baluchari's mythological panels are woven at Bishnupur.", "GK & WB Special", "WB Culture", 3),
  Q("'Murshidabad silk' & 'Shantipuri' sarees relate to:", ["Handloom weaving clusters", "Machine mills only", "Jute", "Wool"], 0, "Shantipur-Fulia & Murshidabad are historic handloom belts.", "GK & WB Special", "WB Culture", 3),
  Q("West Bengal's 'Jamdani' tradition is shared culturally with:", ["Bangladesh (Dhakai Jamdani roots)", "Odisha only", "Assam silk", "Kashmir"], 0, "Undivided Bengal's fine muslin-jamdani heritage spans the border.", "GK & WB Special", "WB Culture", 3),
  Q("'Terracotta' literally means:", ["Burnt earth (baked clay)", "Red stone", "Cloth art", "Metal art"], 0, "Italian for 'baked earth' — Bishnupur's medium.", "GK & WB Special", "WB Culture", 2),
  Q("Kolkata's tram depot & heritage rides keep Asia's:", ["Newest tram", "Oldest operating tram system in Asia (1873 roots)", "Only toy tram", "Fastest tram"], 1, "Kolkata trams (1873) are Asia's oldest operating electric tramway heritage.", "GK & WB Special", "WB GK", 3),

  /* ---------- History (+8) ---------- */
  Q("First Indian woman president of Congress (1925, Kanpur) was:", ["Sarojini Naidu", "Annie Besant (first woman overall, 1917)", "Kasturba Gandhi", "Kamala Nehru"], 0, "Annie Besant (1917) was first woman; Sarojini Naidu first Indian woman (1925).", "History", "Modern India", 3),
  Q("The 'Dandi March' covered roughly:", ["240 miles (385 km approx)", "100 km", "1000 km", "50 miles"], 0, "Sabarmati to Dandi ~385 km in 24 days.", "History", "Modern India", 3),
  Q("Second Round Table Conference (1931) failed mainly over:", ["Communal representation/depressed classes issue", "Venue", "Language", "Weather"], 0, "Separate electorates for Depressed Classes deadlocked it.", "History", "Modern India", 3),
  Q("Bhagat Singh, Rajguru & Sukhdev were executed on:", ["23 March 1931", "13 April 1919", "15 Aug 1931", "26 Jan 1931"], 0, "23 March is remembered as Shaheed Diwas.", "History", "Modern India", 2),
  Q("The Lahore Conspiracy Case related to killing of:", ["Saunders (1928)", "General Dyer", "Curzon Wyllie (1909 London case)", "Jackson"], 0, "Bhagat Singh & Rajguru shot ASP Saunders mistaking for Scott (Lala Lajpat Rai lathi-charge revenge).", "History", "Modern India", 3),
  Q("Kakori Train Action (1925) is linked to:", ["HRA (Ram Prasad Bismil, Ashfaqullah)", "INA", "Ghadar returnees only", "Congress volunteers"], 0, "Hindustan Republican Association looted the government treasury train near Kakori.", "History", "Modern India", 3),
  Q("'Inquilab Zindabad' slogan was popularised by:", ["Bhagat Singh (coined by Hasrat Mohani, 1921)", "Gandhi", "Nehru", "Tilak"], 0, "Hasrat Mohani coined it (1921); HSRA/Bhagat Singh made it the revolution's cry.", "History", "Modern India", 3),
  Q("Surya Sen led the famous (1930):", ["Chittagong Armoury Raid", "Kakori case", "Muzaffarpur case", "Alipore case"], 0, "Masterda Surya Sen's Chittagong uprising seized armouries.", "History", "Modern India", 2),

  /* ---------- Indian Polity (+8) ---------- */
  Q("Article 19 freedoms are available to:", ["All persons", "Only citizens of India", "Only residents", "Only voters"], 1, "Articles 15,16,19,29,30 are citizen-specific (19 included).", "Indian Polity", "Fundamental Rights", 3),
  Q("Right to Constitutional Remedies (Art 32) is called by Dr. Ambedkar:", ["'Heart and soul' of the Constitution", "Only a formality", "A borrowed part", "Emergency part"], 0, "Moving the Supreme Court directly is the Constitution's heart & soul per Ambedkar.", "Indian Polity", "Fundamental Rights", 2),
  Q("The Kesavananda Bharati case (1973) established:", ["Basic Structure doctrine", "Only property rights", "President's supremacy", "No amendments ever"], 0, "Parliament can amend but not destroy the basic structure.", "Indian Polity", "Judiciary", 3),
  Q("Right to Privacy was declared a Fundamental Right in:", ["Puttaswamy case (2017)", "Kesavananda (1973)", "Golaknath (1967)", "Minerva Mills (1980)"], 0, "Justice K.S. Puttaswamy (2017): privacy flows from Art 21.", "Indian Polity", "Judiciary", 3),
  Q("Article 21 has been expanded to include (by courts):", ["Only life literally", "Livelihood, clean environment, education (pre-21A), privacy", "Only voting", "Only property"], 1, "Maneka Gandhi (1978) widened 'life & personal liberty' greatly.", "Indian Polity", "Fundamental Rights", 3),
  Q("Preventive detention in India is under:", ["Art 22 safeguards", "Art 19 itself", "Art 32 only", "Tenth Schedule"], 0, "Art 22 allows preventive detention with limits (review after 3 months).", "Indian Polity", "Fundamental Rights", 3),
  Q("Article 25-28 deal with:", ["Freedom of religion", "Equality", "Education only", "Language"], 0, "Religious freedom (subject to public order, morality, health).", "Indian Polity", "Fundamental Rights", 1),
  Q("Right against exploitation includes prohibition of:", ["Only taxes", "Human trafficking & forced labour (Art 23), child labour in hazards (Art 24)", "Only strikes", "Private jobs"], 1, "Articles 23–24 protect against exploitation.", "Indian Polity", "Fundamental Rights", 2),

  /* ---------- Geography (+8) ---------- */
  Q("Wheat is a:", ["Rabi crop", "Kharif crop", "Zaid crop", "Plantation"], 0, "Wheat is sown in winter (rabi) & harvested in spring.", "Geography", "Agriculture", 1),
  Q("Paddy (rice) mainly is:", ["Kharif (monsoon-sown)", "Rabi", "Zaid only", "Winter crop"], 0, "Rice needs hot, wet monsoon conditions (WB also grows boro in summer with irrigation).", "Geography", "Agriculture", 1),
  Q("The 'Green Revolution' in India is most associated with:", ["M. S. Swaminathan & HYV wheat/rice", "Only tractors", "Organic only", "Tea gardens"], 0, "High-yielding varieties + irrigation/fertiliser from mid-1960s.", "Geography", "Agriculture", 2),
  Q("Operation Flood relates to:", ["Flood control", "Milk/White Revolution (Verghese Kurien, NDDB)", "Fish", "Wheat"], 1, "India became the largest milk producer via cooperatives (Amul model).", "Geography", "Agriculture", 2),
  Q("'Blue Revolution' concerns:", ["Fisheries & aquaculture", "Milk", "Oilseeds", "Cotton"], 0, "Blue = fish; Yellow = oilseeds; Golden = horticulture/honey (mixed usage).", "Geography", "Agriculture", 3),
  Q("Drip irrigation saves water by:", ["Flooding fields", "Delivering drops at root zone", "Rain making", "Digging wells only"], 1, "Per-drop-more-crop: targeted watering cuts wastage.", "Geography", "Agriculture", 2),
  Q("Canal irrigation is most extensive in:", ["UP & Punjab plains", "Ladakh", "Goa", "Sikkim"], 0, "Perennial rivers + flat land favour canals in the north.", "Geography", "Agriculture", 3),
  Q("Tank irrigation is traditional in:", ["Peninsular India (e.g. Tamil Nadu)", "Punjab", "Kashmir valley only", "Thar"], 0, "Hard-rock peninsula stores rain in tanks/ponds.", "Geography", "Agriculture", 3),

  /* ---------- General Science (+8) ---------- */
  Q("Lemon juice tastes sour due to:", ["Citric acid", "Acetic acid", "Hydrochloric acid", "Base"], 0, "Citric acid in lemon; vinegar has acetic acid.", "General Science", "Chemistry", 1),
  Q("Curd contains which acid?", ["Lactic acid", "Citric", "Tartaric", "Oxalic"], 0, "Lactobacillus makes lactic acid (milk → curd).", "General Science", "Chemistry", 2),
  Q("Tamarind contains:", ["Tartaric acid", "Citric only", "No acid", "Sulphuric"], 0, "Tartaric acid also in grapes/cream of tartar.", "General Science", "Chemistry", 2),
  Q("Antacid medicines contain bases to:", ["Increase acid", "Neutralise excess stomach acid", "Digest food fully", "Kill taste"], 1, "Mild bases (e.g. magnesium hydroxide) calm acidity.", "General Science", "Chemistry", 2),
  Q("Bee sting pain is eased (traditional/NCERT) by:", ["Vinegar only always", "Baking soda (mild base vs formic acid)", "More acid", "Salt water only"], 1, "Bee sting injects formic (methanoic) acid — mild base neutralises.", "General Science", "Chemistry", 3),
  Q("Nettle sting is treated opposite — with:", ["Dock leaf (trad. base side? NCERT: nettle acid, dock base)", "Acid only", "Ice only", "Oil"], 0, "NCERT pairs nettle (methanoic acid) with dock plant base remedy (traditional).", "General Science", "Chemistry", 3),
  Q("Soil too acidic for crops is treated with:", ["Lime (calcium oxide/hydroxide)", "Vinegar", "Salt", "Sand only"], 0, "Liming neutralises soil acidity; gypsum treats sodic (basic) soils.", "General Science", "Chemistry", 3),
  Q("Tooth decay starts when mouth pH falls below about:", ["7.5", "5.5", "2", "10"], 1, "Acid from bacteria corrodes enamel under ~pH 5.5.", "General Science", "Chemistry", 3),

  /* ---------- Computer Basics (+8) ---------- */
  Q("'LAN' covers:", ["A city", "A small area (office/home)", "Whole world", "Only Bluetooth"], 1, "Local Area Network vs WAN (internet-scale).", "Computer Basics", "Internet", 1),
  Q("A 'modem' mainly:", ["Prints", "Connects your network to the internet line (modulator-demodulator)", "Stores files", "Cools CPU"], 1, "Router + modem bring the internet home.", "Computer Basics", "Internet", 2),
  Q("Wi-Fi uses:", ["Wires always", "Radio waves", "Light only", "Sound"], 1, "Wi-Fi is wireless radio networking (2.4/5 GHz).", "Computer Basics", "Internet", 1),
  Q("'IP address' is:", ["Postal pin", "A device's network address (e.g. 192.168.1.1)", "Email ID", "Phone model"], 1, "Every internet device gets an IP identity.", "Computer Basics", "Internet", 2),
  Q("DNS does what?", ["Stores photos", "Translates website names to IP addresses", "Blocks virus", "Speeds battery"], 1, "DNS is the internet's phonebook (name → number).", "Computer Basics", "Internet", 3),
  Q("'HTTP 404' means:", ["Server down always", "Page not found", "No internet", "Login needed"], 1, "404 = the requested page doesn't exist there.", "Computer Basics", "Internet", 2),
  Q("Search engine examples: Google, Bing, DuckDuckGo — their job:", ["Hosting all sites", "Finding & ranking web information", "Selling phones", "Making browsers only"], 1, "They index the web and answer queries with ranked links.", "Computer Basics", "Internet", 1),
  Q("'Bandwidth' in simple words:", ["Wire colour", "How much data can flow per second", "Screen size", "Battery life"], 1, "Higher bandwidth = more data (faster loading/streaming).", "Computer Basics", "Internet", 2),

  /* ---------- Child Pedagogy (TET) (+8) ---------- */
  Q("Herbart's lesson steps begin with:", ["Test first", "Preparation (linking to previous knowledge)", "Homework", "Summary only"], 1, "Herbart: preparation → presentation → association → generalisation → application.", "Child Pedagogy (TET)", "Teaching Methods", 3),
  Q("The '5E' model (Engage-Explore-Explain-Elaborate-Evaluate) is:", ["Rote method", "Constructivist lesson design", "Dictation", "Lecture only"], 1, "5E builds concepts through experience (used in science teaching).", "Child Pedagogy (TET)", "Teaching Methods", 3),
  Q("Micro-teaching is used to:", ["Teach micro class size only", "Train teachers in one skill at a time (teach-reteach)", "Replace schools", "Teach computers"], 1, "Short scaled-down practice with feedback sharpens teaching skills.", "Child Pedagogy (TET)", "Teaching Methods", 3),
  Q("'Team teaching' means:", ["Students teach alone", "Two+ teachers plan & teach together", "Rival teachers", "Online only"], 1, "Shared expertise benefits learners (common in integrated themes).", "Child Pedagogy (TET)", "Teaching Methods", 2),
  Q("Deductive method in grammar teaching goes:", ["Examples → rule", "Rule → examples", "Only play", "Only test"], 1, "Deductive: state rule, then apply; inductive: discover rule from examples.", "Child Pedagogy (TET)", "Teaching Methods", 3),
  Q("A 'diagnostic test' finds:", ["Final rank", "Specific learning difficulties/causes", "Handwriting only", "Attendance"], 1, "Like a doctor, it locates the exact concept gap.", "Child Pedagogy (TET)", "Assessment", 2),
  Q("'Achievement test' measures:", ["Potential only", "What has been learned (attainment)", "Height", "Interest only"], 1, "Achievement = learned outcomes vs aptitude = future potential.", "Child Pedagogy (TET)", "Assessment", 2),
  Q("Oral tests are best for assessing:", ["Only writing speed", "Speaking, reading aloud & quick understanding", "Drawing", "Copying"], 1, "Viva/oral checks language & instant comprehension (limited large-scale use).", "Child Pedagogy (TET)", "Assessment", 2),

  /* ---------- Indian Economy (+8) ---------- */
  Q("Trade unions mainly protect:", ["Employers only", "Workers' wages & conditions (collective bargaining)", "Only government", "Consumers only"], 1, "Unions negotiate as a group for fair labour terms.", "Indian Economy", "Labour", 2),
  Q("'Minimum Wages Act' ensures:", ["No wage floor", "Floor wage below which payment is illegal", "Only bonus", "Only PF"], 1, "States notify minimum wages by skill/region (revised periodically).", "Indian Economy", "Labour", 2),
  Q("EPF (Provident Fund) is:", ["Only tax", "Retirement savings of employees (EPFO)", "Company profit", "Insurance only"], 1, "Employee + employer contribute monthly towards retirement.", "Indian Economy", "Labour", 2),
  Q("ESI scheme provides:", ["Only PF", "Medical care & cash benefits to insured workers", "Only pension", "Housing"], 1, "Employees' State Insurance covers health & income protection.", "Indian Economy", "Labour", 3),
  Q("'Gig workers' are:", ["Permanent staff only", "Task-based platform workers (delivery, ride apps)", "Only miners", "Government staff"], 1, "New labour codes recognise gig/platform work for welfare.", "Indian Economy", "Labour", 3),
  Q("The four Labour Codes merged how many old laws (approx)?", ["29 central laws into 4 codes", "4 into 29", "Only 2 laws", "100 laws"], 0, "Wages, Industrial Relations, Social Security & OSH codes consolidate 29 laws.", "Indian Economy", "Labour", 3),
  Q("'Bonus' under Payment of Bonus Act is linked to:", ["Only festivals", "Profits/allocable surplus of establishment", "Only attendance", "Only exports"], 1, "Statutory bonus shares company profits with eligible employees.", "Indian Economy", "Labour", 3),
  Q("Child labour in hazardous work is:", ["Allowed above 12", "Prohibited (law + Art 24); adolescents barred from hazards", "Only factories allowed", "Encouraged"], 1, "Law prohibits child labour; RTE + CLPR Act protect schooling.", "Indian Economy", "Labour", 2),

  /* ---------- Bengali / বাংলা (+8) ---------- */
  Q("'আগুন' ও 'বনলতা সেন' কবিতার কবি:", ["জীবনানন্দ দাশ", "নজরুল", "শক্তি চট্টোপাধ্যায়", "সুনীল"], 0, "'বনলতা সেন' জীবনানন্দের অন্যতম শ্রেষ্ঠ কবিতা।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'ধূসর পাণ্ডুলিপি' ও 'সাতটি তারার তিমির' কার কাব্য?", ["জীবনানন্দ দাশ", "বুদ্ধদেব বসু", "বিষ্ণু দে", "অমিয় চক্রবর্তী"], 0, "জীবনানন্দের প্রধান কাব্যগ্রন্থসমূহের মধ্যে এগুলি।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'যেতে পারি কিন্তু কেন যাবো' কার কবিতা-সংকলনের নামে বিখ্যাত?", ["শক্তি চট্টোপাধ্যায়", "সুনীল", "শঙ্খ ঘোষ", "জয় গোস্বামী"], 0, "শক্তি চট্টোপাধ্যায়ের এই সংকলন (সাহিত্য অকাদেমি পায় মরণোত্তর)।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'বাবরের প্রার্থনা' ও 'মুখ ঢেকে যায় বিজ্ঞাপনে' কার কবিতা?", ["শঙ্খ ঘোষ", "শক্তি", "সুনীল", "নীরেন্দ্রনাথ চক্রবর্তী"], 0, "শঙ্খ ঘোষের 'বাবরের প্রার্থনা' বিখ্যাত রাজনৈতিক কবিতা।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'নীরার দুঃখ' ও কবিতায় নীরা চরিত্র কার সৃষ্টি?", ["Sunil Gangopadhyay", "শক্তি", "শঙ্খ ঘোষ", "জয় গোস্বামী"], 0, "সুনীলের কবিতার নায়িকা নীরা (Neera) বাংলা কবিতায় অনন্য।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'পাগলী তোমার সঙ্গে' কার কবিতার বই?", ["জয় গোস্বামী", "শঙ্খ ঘোষ", "নীরেন্দ্রনাথ", "সুবোধ সরকার"], 0, "জয় গোস্বামীর 'পাগলী তোমার সঙ্গে' (সাহিত্য অকাদেমি-খ্যাত সংকলন)।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'অমলতাস' ও উলঙ্গ রাজা কবিতার কবি:", ["নীরেন্দ্রনাথ চক্রবর্তী", "শক্তি", "জয় গোস্বামী", "সুনীল"], 0, "'উলঙ্গ রাজা' নীরেন্দ্রনাথ চক্রবর্তীর বিখ্যাত কবিতা।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'ক্ষুধিত পাষাণ' গল্পটি কার (ভৌতিক ধারার)?", ["Rabindranath Tagore", "শরদিন্দু", "তারাশঙ্কর", "মানিক"], 0, "Rabindranath-এর অতিপ্রাকৃত গল্প 'ক্ষুধিত পাষাণ'।", "Bengali / বাংলা", "সাহিত্য", 3),

  /* ---------- Hindi / हिन्दी (+8) ---------- */
  Q("'अशोक के फूल' निबंध के लेखक:", ["हजारी प्रसाद द्विवेदी", "रामचंद्र शुक्ल", "महावीर प्रसाद द्विवेदी", "नंददुलारे वाजपेयी"], 0, "हजारी प्रसाद द्विवेदी के ललित निबंध प्रसिद्ध हैं।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'कुटज' किसका निबंध है?", ["हजारी प्रसाद द्विवेदी", "विद्यानिवास मिश्र", "हरिशंकर परसाई", "शरद जोशी"], 0, "'कुटज' हजारी प्रसाद द्विवेदी का प्रसिद्ध निबंध है।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'चिंतामणि' निबंध-संग्रह के लेखक:", ["रामचंद्र शुक्ल", "हजारी प्रसाद", "गुलाबराय", "महादेवी"], 0, "आचार्य रामचंद्र शुक्ल का 'चिंतामणि' आलोचना-निबंधों का संग्रह है।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'हिंदी साहित्य का इतिहास' (1929) प्रथम व्यवस्थित इतिहास किसका?", ["रामचंद्र शुक्ल", "हजारी प्रसाद द्विवेदी", "रामकुमार वर्मा", "धर्मवीर भारती"], 0, "शुक्ल जी का इतिहास हिंदी साहित्य-अध्ययन की नींव है।", "Hindi / हिन्दी", "साहित्य इतिहास", 3),
  Q("'क्या लिखूँ' व व्यंग्य-निबंधों के लिए प्रसिद्ध:", ["हरिशंकर परसाई", "शरद जोशी (दोनों व्यंग्यकार, परसाई अग्रणी)", "विद्यानिवास मिश्र", "कुबेरनाथ राय"], 0, "परसाई हिंदी व्यंग्य के शिखर-पुरुष हैं (विकलांग श्रद्धा का दौर)।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'माटी की मूरतें' किसकी रचना है?", ["रामवृक्ष बेनीपुरी (रेखाचित्र)", "महादेवी वर्मा (संस्मरण धारा)", "बनारसीदास चतुर्वेदी", "पद्म सिंह शर्मा"], 0, "बेनीपुरी का 'माटी की मूरतें' रेखाचित्र-संग्रह प्रसिद्ध है।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'अतीत के चलचित्र' व 'स्मृति की रेखाएँ' किसकी हैं?", ["महादेवी वर्मा (गद्य)", "सुभद्रा कुमारी चौहान", "सरोजिनी नायडू", "अमृता प्रीतम"], 0, "महादेवी का गद्य-साहित्य भी उतना ही सम्मानित है।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'दीपशिखा' व 'सांध्यगीत' किसके काव्य हैं?", ["महादेवी वर्मा", "सुभद्रा कुमारी चौहान", "मीराबाई", "रति सक्सेना"], 0, "महादेवी के संग्रह: नीहार, रश्मि, नीरजा, सांध्यगीत, दीपशिखा।", "Hindi / हिन्दी", "साहित्य", 3),
];
