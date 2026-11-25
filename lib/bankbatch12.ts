/* Apexia · Content Batch 13 — STEP 38. 104 ORIGINAL explained questions
   (13 sections ×8): simple interest shortcuts, schedules & finance commission,
   rivers-dams-hydro, organ systems quick-fire, internet safety depth,
   evaluation & motivation pedagogy, inflation & national income accounting. */
import type { BankQ } from "./questionbank";

const Q = (q: string, options: string[], answer: number, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ =>
  ({ q, options, answer, why, subject, topic, source: "Content Batch · Step 38", sourceType: "ORIGINAL", difficulty });

export const batch12Questions: BankQ[] = [
  /* ---------- Mathematics (+8) ---------- */
  Q("SI on ₹4,000 at 5% p.a. for 3 years is:", ["₹600", "₹500", "₹650", "₹800"], 0, "SI = 4000×5×3/100 = ₹600.", "Mathematics", "Interest", 1),
  Q("At what rate will ₹8,000 become ₹9,680 (SI) in 3 years?", ["7%", "6%", "8%", "5%"], 0, "Interest 1680. Rate = 1680×100/(8000×3) = 7%.", "Mathematics", "Interest", 3),
  Q("A sum doubles in 8 years at SI. Rate is:", ["10%", "12.5%", "8%", "16%"], 1, "Interest = principal → 100% in 8 yrs → 12.5% p.a.", "Mathematics", "Interest", 2),
  Q("The difference between CI and SI for 2 years at 10% on ₹5,000 is:", ["₹50", "₹100", "₹25", "₹150"], 0, "Trick: diff = P×(r/100)² = 5000×0.01 = ₹50.", "Mathematics", "Interest", 3),
  Q("A number increased by 20% then decreased by 20% changes net by:", ["No change", "4% decrease", "4% increase", "2% decrease"], 1, "Successive trick: net = −(20²/100) = −4%.", "Mathematics", "Percentage", 2),
  Q("If A = 2B and B = 3C, then A:B:C is:", ["6:3:1", "2:3:1", "6:2:1", "3:2:1"], 0, "Let C=1, B=3, A=6 → 6:3:1.", "Mathematics", "Ratio", 2),
  Q("Train 240 m long crosses a pole in 12 sec. Its speed is:", ["72 km/h", "60 km/h", "80 km/h", "65 km/h"], 0, "Speed = 240/12 = 20 m/s = 72 km/h.", "Mathematics", "Speed & Distance", 2),
  Q("The LCM of 12, 18 and 20 is:", ["180", "120", "360", "90"], 0, "12=2²·3, 18=2·3², 20=2²·5 → LCM 2²·3²·5 = 180.", "Mathematics", "HCF-LCM", 2),

  /* ---------- Reasoning (+8) ---------- */
  Q("If DOG is written as 26 (4+15+7), CAT is:", ["24", "27", "25", "23"], 0, "C3 + A1 + T20 = 24.", "Reasoning", "Coding-Decoding", 2),
  Q("Find odd: 121, 144, 169, 190", ["190", "121", "144", "169"], 0, "121=11², 144=12², 169=13²; 190 is not a square.", "Reasoning", "Odd One Out", 2),
  Q("A is brother of B. B is mother of C. C is sister of D. A is D's:", ["Maternal uncle (mama)", "Father", "Brother", "Grandfather"], 0, "A is brother of D's mother → maternal uncle.", "Reasoning", "Blood Relation", 2),
  Q("Complete: 5, 10, 20, 40, ?", ["60", "80", "45", "100"], 1, "Each term doubles: 80.", "Reasoning", "Number Series", 1),
  Q("Book : Pages :: Wall : ?", ["Bricks", "Cement", "Roof", "Colour"], 0, "A wall is made of bricks as a book is made of pages.", "Reasoning", "Analogy", 1),
  Q("If yesterday was Wednesday, the day after tomorrow will be:", ["Saturday", "Sunday", "Friday", "Monday"], 0, "Today Thursday, tomorrow Friday, day after = Saturday.", "Reasoning", "Calendar", 2),
  Q("Statement: 'No pen is a tree. Some trees are green.' Conclusion 'Some green things are not pens' is:", ["Surely true", "Surely false", "Doubtful", "Irrelevant"], 0, "The green trees cannot be pens (no pen is a tree) → some green (those trees) are not pens.", "Reasoning", "Syllogism", 3),
  Q("In a row of 10, Ravi is 4th from left. His position from right is:", ["6th", "7th", "5th", "8th"], 1, "From right = 10 − 4 + 1 = 7th.", "Reasoning", "Ranking", 2),

  /* ---------- English (+8) ---------- */
  Q("Choose correct: 'He has been ill ___ Monday.'", ["for", "since", "from", "by"], 1, "'Since' + point of time (Monday); 'for' + duration.", "English", "Prepositions", 2),
  Q("Synonym of 'Rapid' is:", ["Slow", "Swift", "Late", "Weak"], 1, "Rapid = swift/fast.", "English", "Synonyms", 1),
  Q("One word: 'A person who speaks many languages' —", ["Bilingual (two)", "Polyglot (many)", "Linguist (studies)", "Orator"], 1, "Polyglot = many languages; bilingual = two.", "English", "One Word", 3),
  Q("Idiom: 'A blessing in disguise' means:", ["Open blessing", "Hidden benefit", "Curse", "Religious gift"], 1, "Something good that first seemed bad.", "English", "Idioms", 2),
  Q("Passive of 'Open the door' is:", ["Let the door be opened.", "The door opened.", "You open door.", "Door is opening."], 0, "Imperative passive: Let + object + be + past participle.", "English", "Voice Change", 3),
  Q("Fill in: Neither Ram nor Shyam ___ present.", ["were", "was", "are", "have"], 1, "Neither…nor takes the nearer subject (Shyam, singular) → was.", "English", "Subject-Verb Agreement", 3),
  Q("Opposite of 'Include' is:", ["Add", "Exclude", "Contain", "Insert"], 1, "Include ↔ exclude.", "English", "Antonyms", 1),
  Q("Correct sentence:", ["I have seen him yesterday.", "I saw him yesterday.", "I seen him yesterday.", "I am seen him yesterday."], 1, "'Yesterday' forces simple past: I saw him yesterday.", "English", "Tenses", 2),

  /* ---------- GK & WB Special (+8) ---------- */
  Q("The Hirakud Dam is built on the Mahanadi in:", ["Odisha", "Chhattisgarh", "Jharkhand", "WB"], 0, "Hirakud (Odisha) is among the world's longest earthen dams.", "GK & WB Special", "Rivers & Dams", 2),
  Q("Tehri Dam (Uttarakhand) stands on:", ["Ganga main", "Bhagirathi river", "Yamuna", "Alaknanda only"], 1, "Tehri is built on the Bhagirathi.", "GK & WB Special", "Rivers & Dams", 3),
  Q("The Farakka Barrage's main stated purpose includes:", ["Only irrigation", "Flushing silt & improving Hooghly navigability for Kolkata Port", "Power only", "Flood storage"], 1, "Farakka diverts Ganga water into Bhagirathi-Hooghly to reduce siltation at Kolkata port.", "GK & WB Special", "WB GK", 3),
  Q("Maithon & Panchet dams (DVC) are in the valley of:", ["Damodar", "Subarnarekha", "Kangsabati", "Mayurakshi"], 0, "Damodar Valley Corporation dams tame the 'Sorrow of Bengal'.", "GK & WB Special", "WB GK", 2),
  Q("The Nagarjuna Sagar Dam is on:", ["Godavari", "Krishna", "Kaveri", "Tungabhadra"], 1, "Nagarjuna Sagar stands on the Krishna (Telangana/AP border).", "GK & WB Special", "Rivers & Dams", 2),
  Q("Bhakra Dam is built on which river?", ["Beas", "Sutlej", "Chenab", "Ravi"], 1, "Bhakra-Nangal stands on the Sutlej (Himachal/Punjab).", "GK & WB Special", "Rivers & Dams", 2),
  Q("West Bengal's Tilpara Barrage is on:", ["Mayurakshi", "Ajoy", "Brahmani", "Dwarka only"], 0, "Tilpara (Suri) barrage is on the Mayurakshi river.", "GK & WB Special", "WB GK", 3),
  Q("The 'Sardar Sarovar' dam is on:", ["Narmada", "Tapti", "Mahi", "Sabarmati"], 0, "Sardar Sarovar stands on the Narmada in Gujarat.", "GK & WB Special", "Rivers & Dams", 1),

  /* ---------- History (+8) ---------- */
  Q("The first Indian to become ICS (1863/64 batch) was:", ["Surendranath Banerjee (1869)", "Satyendranath Tagore", "Romesh Dutt only later", "Behari Lal Gupta only"], 1, "Satyendranath Tagore (Rabindranath's elder brother) was the first Indian ICS.", "History", "Modern India", 3),
  Q("The 'Age of Consent Act' (1891) is linked to social reform debates around:", ["Widow remarriage", "Child marriage (consent age 12)", "Sati", "Education"], 1, "The Behramji Malabari campaign led to raising consent age to 12.", "History", "Modern India", 3),
  Q("Who founded the 'Servants of India Society' (1905)?", ["Gopal Krishna Gokhale", "Tilak", "Lajpat Rai", "Dadabhai only"], 0, "Gokhale founded it to train selfless public workers.", "History", "Modern India", 3),
  Q("The Home Rule Leagues (1916) were led by:", ["Tilak & Annie Besant", "Gandhi", "Jinnah only", "Nehru only"], 0, "Tilak (Poona) and Annie Besant (Madras) ran twin Home Rule movements.", "History", "Modern India", 2),
  Q("Komagata Maru incident (1914) involved Indian passengers turned away from:", ["Canada (Vancouver)", "South Africa", "Fiji", "Japan"], 0, "The ship from Hong Kong was forced back from Vancouver — linked to Ghadar anger.", "History", "Modern India", 3),
  Q("The Ghadar Party was founded in:", ["San Francisco (USA)", "London", "Berlin only", "Tokyo"], 0, "Expatriate Indians founded the Ghadar Party in the USA (1913).", "History", "Modern India", 3),
  Q("'Hind Swaraj' (1909) was written by:", ["Gandhi", "Tilak", "Aurobindo", "Savarkar"], 0, "Gandhi wrote Hind Swaraj aboard ship from London — his vision of self-rule & critique of machinery-civilisation.", "History", "Modern India", 2),
  Q("The first session of Congress (1885, Bombay) had how many delegates (approx)?", ["72", "407", "1000", "25"], 0, "72 delegates attended the Gokuldas Tejpal Sanskrit College session.", "History", "Modern India", 3),

  /* ---------- Indian Polity (+8) ---------- */
  Q("The Finance Commission is constituted every:", ["3 years", "5 years", "7 years", "10 years"], 1, "Article 280: President constitutes it every 5 years (or earlier).", "Indian Polity", "Commissions", 2),
  Q("Finance Commission recommends mainly:", ["Cabinet posts", "Sharing of taxes between Centre & States", "Army budget only", "Exam dates"], 1, "It decides tax devolution & grants-in-aid principles.", "Indian Polity", "Commissions", 2),
  Q("The Seventh Schedule contains:", ["Languages", "Union/State/Concurrent Lists", "Salaries", "Parties"], 1, "Three legislative lists live in the Seventh Schedule.", "Indian Polity", "Schedules", 2),
  Q("How many languages are in the Eighth Schedule now?", ["18", "22", "14", "24"], 1, "22 scheduled languages (last additions 2003: Bodo, Dogri, Maithili, Santhali).", "Indian Polity", "Schedules", 2),
  Q("The Tenth Schedule (anti-defection) was added in:", ["1976", "1985", "1992", "2002"], 1, "52nd Amendment, 1985.", "Indian Polity", "Schedules", 2),
  Q("Concurrent List subjects allow laws by:", ["Centre only", "States only", "Both Centre & States", "Panchayats"], 2, "Both can legislate; central law prevails in direct conflict (mostly).", "Indian Polity", "Centre-State", 2),
  Q("Residuary powers (subjects in no list) lie with:", ["States", "Centre (Parliament)", "Supreme Court", "President alone"], 1, "Article 248 gives residuary powers to the Union.", "Indian Polity", "Centre-State", 2),
  Q("'Education' is in which list?", ["Union", "State", "Concurrent (since 42nd Amendment, 1976)", "Residuary"], 2, "Education moved from State to Concurrent List in 1976.", "Indian Polity", "Centre-State", 3),

  /* ---------- Geography (+8) ---------- */
  Q("The Godavari originates from:", ["Trimbakeshwar (Nashik)", "Mahabaleshwar", "Amarkantak", "Brahmagiri only Kaveri"], 0, "Godavari rises at Trimbak (Maharashtra); Kaveri at Talakaveri/Brahmagiri.", "Geography", "Rivers", 2),
  Q("'Dakshin Ganga' (Ganga of the South) is:", ["Kaveri", "Godavari", "Krishna", "Mahanadi"], 1, "The long Godavari earns the name Dakshin Ganga.", "Geography", "Rivers", 1),
  Q("The Kaveri water dispute is mainly between:", ["Tamil Nadu & Karnataka", "AP & Odisha", "WB & Bihar", "UP & MP"], 0, "Karnataka, Tamil Nadu (plus Kerala/Puducherry) share Kaveri waters.", "Geography", "Rivers", 2),
  Q("The Narmada flows into:", ["Bay of Bengal", "Arabian Sea (Gulf of Khambhat)", "Rann lake only", "Chilika"], 1, "Narmada is a major west-flowing river ending in the Arabian Sea.", "Geography", "Rivers", 2),
  Q("Jog Falls (Gersoppa) is on:", ["Sharavathi river", "Kaveri", "Netravati", "Krishna"], 0, "Sharavathi drops as Jog/Gerusoppa Falls in Karnataka.", "Geography", "Rivers", 3),
  Q("The Brahmaputra is called 'Tsangpo' in:", ["Nepal", "Tibet (China)", "Bhutan", "Bangladesh"], 1, "Yarlung Tsangpo in Tibet, Dihang/Siang in Arunachal, Brahmaputra in Assam.", "Geography", "Rivers", 2),
  Q("Majuli, a large river island, sits in:", ["Ganga", "Brahmaputra", "Godavari delta", "Hooghly"], 1, "Majuli (Assam) is formed by the Brahmaputra system.", "Geography", "Rivers", 2),
  Q("The Indus flows mainly through which Indian region before entering Pakistan?", ["Punjab plains only", "Ladakh", "Kashmir valley towns only", "Himachal only"], 1, "In India the Indus runs chiefly through Ladakh (Leh).", "Geography", "Rivers", 3),

  /* ---------- General Science (+8) ---------- */
  Q("The functional unit of the kidney is:", ["Neuron", "Nephron", "Alveolus", "Villus"], 1, "Nephrons filter blood & make urine.", "General Science", "Biology", 2),
  Q("Which organ produces insulin?", ["Liver", "Pancreas (β cells)", "Spleen", "Gall bladder"], 1, "Beta cells of the islets of Langerhans in the pancreas secrete insulin.", "General Science", "Biology", 2),
  Q("The largest organ of the human body is:", ["Liver", "Skin", "Heart", "Brain"], 1, "Skin is the largest organ; liver is the largest internal gland.", "General Science", "Biology", 2),
  Q("Number of chambers in the human heart:", ["2", "3", "4", "5"], 2, "Four chambers: 2 atria + 2 ventricles.", "General Science", "Biology", 1),
  Q("Oxygen in blood is carried mainly by:", ["Plasma only", "Haemoglobin in RBC", "WBC", "Platelets"], 1, "Haemoglobin binds oxygen in red blood cells.", "General Science", "Biology", 1),
  Q("The brain's largest part is:", ["Cerebellum", "Cerebrum", "Medulla", "Pons"], 1, "The cerebrum handles thought, memory & voluntary action.", "General Science", "Biology", 2),
  Q("Which blood cells fight infection?", ["RBC", "WBC (leucocytes)", "Platelets", "Plasma cells only"], 1, "White blood cells are the body's defence soldiers.", "General Science", "Biology", 1),
  Q("Fertilisation in humans normally occurs in:", ["Uterus", "Fallopian tube (oviduct)", "Ovary", "Cervix"], 1, "The egg meets sperm in the fallopian tube; implantation follows in the uterus.", "General Science", "Biology", 3),

  /* ---------- Computer Basics (+8) ---------- */
  Q("A 'phishing' attack tries to:", ["Speed up net", "Trick users into revealing passwords/OTP via fake pages", "Repair phones", "Backup data"], 1, "Fake bank/ prize messages steal credentials — always check the sender & link.", "Computer Basics", "Cyber Safety", 2),
  Q("Two-factor authentication (2FA) adds:", ["Extra ads", "A second proof (OTP/app) beyond password", "Faster typing", "More storage"], 1, "Password + OTP/app code makes account theft much harder.", "Computer Basics", "Cyber Safety", 2),
  Q("Which password is strongest?", ["rahul123", "Apexia#2026Goal!", "12345678", "password"], 1, "Long mixed-case with symbols & numbers wins; avoid names/birthdays.", "Computer Basics", "Cyber Safety", 2),
  Q("'https' in a website address indicates:", ["High speed only", "Encrypted (safer) connection", "Free site", "Government site"], 1, "The 's' means encrypted SSL/TLS — look for the lock icon.", "Computer Basics", "Internet", 2),
  Q("Public free Wi-Fi is risky mainly because:", ["Slow", "Attackers may spy on data; avoid banking/OTP there", "No charging", "Small screen"], 1, "Open networks can expose logins; use mobile data for sensitive work.", "Computer Basics", "Cyber Safety", 3),
  Q("A 'cookie' in a browser is:", ["A virus always", "A small data file sites store for login/preferences", "A snack ad", "A password"], 1, "Cookies remember logins & preferences; clear them on shared devices.", "Computer Basics", "Internet", 3),
  Q("What does 'incognito/private mode' do?", ["Makes you invisible to police/ISP", "Stops saving history/cookies on that device", "Blocks all ads", "Hides IP fully"], 1, "It only avoids local history storage — your network can still see activity.", "Computer Basics", "Cyber Safety", 3),
  Q("'Malware' is a general term for:", ["Good software", "Malicious software (virus, trojan, spyware)", "Hardware", "Antivirus only"], 1, "Malware = harmful programs designed to steal, spy or damage.", "Computer Basics", "Cyber Safety", 2),

  /* ---------- Child Pedagogy (TET) (+8) ---------- */
  Q("Formative assessment happens:", ["Only at year end", "During learning, to guide teaching", "After results", "Only for board classes"], 1, "Formative checks (quizzes, observation) happen during the process; summative at the end.", "Child Pedagogy (TET)", "Assessment", 2),
  Q("A 'rubric' is used for:", ["Attendance", "Scoring with clear criteria levels", "Timetable", "Admissions"], 1, "Rubrics define what excellent/good/weak performance looks like.", "Child Pedagogy (TET)", "Assessment", 3),
  Q("Intrinsic motivation comes from:", ["Prizes only", "Interest & joy in the task itself", "Fear", "Marks only"], 1, "Intrinsic = inner drive; extrinsic = rewards/punishment outside.", "Child Pedagogy (TET)", "Motivation", 2),
  Q("According to Maslow, before self-actualisation a child needs:", ["Only fame", "Basic needs: food, safety, love, esteem", "Competition", "Isolation"], 1, "Maslow's hierarchy rises from physiological needs to self-actualisation.", "Child Pedagogy (TET)", "Motivation", 2),
  Q("'Positive reinforcement' means:", ["Punishing errors", "Rewarding desired behaviour to strengthen it", "Ignoring all", "Extra homework"], 1, "Praise/rewards after good behaviour make it repeat (Skinner).", "Child Pedagogy (TET)", "Learning Theories", 2),
  Q("A child learns by observing a model's reward — this is:", ["Classical conditioning", "Social/observational learning (Bandura)", "Trial-error only", "Insight only"], 1, "Bandura's Bobo-doll studies showed learning by observation & imitation.", "Child Pedagogy (TET)", "Learning Theories", 3),
  Q("'Scaffolding' in teaching means:", ["Building work", "Temporary support removed as learner gains skill", "Permanent help", "Copying notes"], 1, "Like a scaffold, support is withdrawn step-by-step (linked to Vygotsky).", "Child Pedagogy (TET)", "Learning Theories", 3),
  Q("The best feedback on a child's answer is:", ["Only 'wrong'", "Specific: what was right & how to improve", "Comparing with topper", "Silence"], 1, "Descriptive, kind, specific feedback grows learning; labels discourage.", "Child Pedagogy (TET)", "Assessment", 1),

  /* ---------- Indian Economy (+8) ---------- */
  Q("GDP measures:", ["Only exports", "Value of final goods & services produced within a country in a year", "Only government income", "Only agriculture"], 1, "GDP = total final production inside borders (by anyone).", "Indian Economy", "National Income", 2),
  Q("GNP differs from GDP mainly by adding:", ["Depreciation", "Net factor income from abroad", "Taxes", "Subsidies"], 1, "GNP = GDP + income earned abroad by residents − foreigners' income at home.", "Indian Economy", "National Income", 3),
  Q("'Per capita income' is:", ["Total income", "National income ÷ population", "Income of capital city", "Only salary average"], 1, "Average income per person — a rough living-standard signal.", "Indian Economy", "National Income", 2),
  Q("Inflation means:", ["Prices falling", "General rise in prices over time", "Only petrol rising one day", "More production"], 1, "Sustained general price rise reduces purchasing power.", "Indian Economy", "Inflation", 1),
  Q("CPI measures price change for:", ["Wholesale goods", "Consumers' retail basket", "Only fuel", "Exports"], 1, "Consumer Price Index tracks retail prices households pay.", "Indian Economy", "Inflation", 2),
  Q("'Stagflation' is the painful mix of:", ["Growth + low prices", "Stagnation + high inflation", "Boom + jobs", "Exports + surplus"], 1, "Slow growth, high prices & unemployment together.", "Indian Economy", "Inflation", 3),
  Q("Deflation is:", ["General fall in prices (can hurt demand/jobs)", "Only discounts", "Currency notes printing", "Tax rise"], 0, "Falling prices sound good but can freeze spending & growth.", "Indian Economy", "Inflation", 3),
  Q("National income in India is estimated by:", ["RBI only", "NSO (formerly CSO)", "SEBI", "NITI press"], 1, "The National Statistical Office publishes GDP/national income estimates.", "Indian Economy", "National Income", 2),

  /* ---------- Bengali / বাংলা (+8) ---------- */
  Q("'গোরা' উপন্যাসের লেখক:", ["Rabindranath", "শরৎচন্দ্র", "বঙ্কিমচন্দ্র", "তারাশঙ্কর"], 0, "Rabindranath-এর 'গোরা' (1910) জাত-ধর্ম পরিচয়ের মহা উপন্যাস।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'চোখের বালি' কার রচনা?", ["Rabindranath Tagore", "শরৎচন্দ্র", "মানিক", "বিভূতিভূষণ"], 0, "'চোখের বালি' (1903) বাংলা মনোবৈজ্ঞানিক উপন্যাসের পথিকৃৎ।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'গীতাঞ্জলি' ইংরেজি অনুবাদের জন্য নোবেল পান:", ["Rabindranath (1913)", "বঙ্কিমচন্দ্র", "নজরুল", "জীবনানন্দ"], 0, "1913 সালে সাহিত্যে নোবেল — এশিয়ায় প্রথম।", "Bengali / বাংলা", "সাহিত্য", 1),
  Q("'শেষের কবিতা' কার উপন্যাস?", ["Rabindranath Tagore", "শরৎচন্দ্র", "সুনীল", "শীর্ষেন্দু"], 0, "অমিত-লাবণ্যার প্রেমকাহিনি 'শেষের কবিতা' (1929)।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'বিদ্রোহী' কবিতার কবি:", ["কাজী নজরুল ইসলাম", "জীবনানন্দ দাশ", "সুকান্ত", "Rabindranath"], 0, "'বল বীর — বল উন্নত মম শির!' নজরুলের 'বিদ্রোহী' (1921)।", "Bengali / বাংলা", "সাহিত্য", 1),
  Q("'রূপসী বাংলা' কাব্যগ্রন্থের কবি:", ["জীবনানন্দ দাশ", "নজরুল", "জসীমউদ্দীন", "শক্তি চট্টোপাধ্যায়"], 0, "জীবনানন্দের 'রূপসী বাংলা' প্রকৃতি-বাংলার অনন্য রূপায়ণ।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'নকশী কাঁথার মাঠ' কার লেখা?", ["জসীমউদ্দীন", "জীবনানন্দ", "বন্দে আলী মিয়া", "কায়কোবাদ"], 0, "পল্লিকবি জসীমউদ্দীনের 'নকশী কাঁথার মাঠ' (1929) গাথাকাব্য।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'অরণ্যের অধিকার' উপন্যাসের লেখিকা:", ["মহাশ্বেতা দেবী", "আশাপূর্ণা দেবী", "লীলা মজুমদার", "প্রতিভা বসু"], 0, "মহাশ্বেতা দেবীর 'অরণ্যের অধিকার' বিরসা মুন্ডাকে নিয়ে রচিত।", "Bengali / বাংলা", "সাহিত্য", 3),

  /* ---------- Hindi / हिन्दी (+8) ---------- */
  Q("'रामचरितमानस' किस छंद में मुख्यतः लिखा गया है?", ["दोहा-चौपाई", "सवैया", "कुंडलिया", "रोला"], 0, "तुलसीदास ने दोहा-चौपाई शैली में रामकथा कही।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("'भक्तमाल' के रचयिता:", ["नाभादास", "तुलसीदास", "सूरदास", "कबीर"], 0, "नाभादास का 'भक्तमाल' संत-परंपरा का प्रमुख ग्रंथ है।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'सूरसागर' की भाषा है:", ["अवधी", "ब्रजभाषा", "खड़ी बोली", "मैथिली"], 1, "सूरदास ने ब्रजभाषा में कृष्ण-लीला गाई।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("'बीजक' किससे संबंधित है?", ["कबीर के उपदेशों का संग्रह", "तुलसी की टीका", "मीरा के पद", "रहीम के दोहे"], 0, "कबीर-पंथ का प्रमुख ग्रंथ 'बीजक' कबीर-वाणी का संग्रह है।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'राम की शक्तिपूजा' कविता किसकी है?", ["निराला", "पंत", "महादेवी", "दिनकर"], 0, "निराला की लंबी कविता 'राम की शक्तिपूजा' छायावाद की उत्कृष्ट रचना है।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'वह तोड़ती पत्थर' कविता के कवि:", ["निराला", "पंत", "केदारनाथ अग्रवाल", "नागार्जुन"], 0, "निराला की यह कविता मज़दूर स्त्री के संघर्ष का चित्र है।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'सुनीता' उपन्यास के लेखक:", ["जैनेंद्र कुमार", "अज्ञेय", "इलाचंद्र जोशी", "यशपाल"], 0, "जैनेंद्र कुमार का 'सुनीता' मनोवैज्ञानिक उपन्यास-परंपरा की शुरुआत है।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'झूठा सच' उपन्यास के लेखक:", ["यशपाल", "भीष्म साहनी", "कमलेश्वर", "राहुल सांकृत्यायन"], 0, "यशपाल का 'झूठा सच' विभाजन पर लिखा विशाल उपन्यास है।", "Hindi / हिन्दी", "साहित्य", 3),
];
