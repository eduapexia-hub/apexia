/* Apexia · Content Batch 25 — STEP 51. 104 ORIGINAL explained questions
   (13 sections ×8): simple geometry-coords, Panchayat finance & officials,
   Indian rainfall patterns, nutrition final-revision suite, photo & video
   apps literacy, classroom questioning mastery, taxation final suite. */
import type { BankQ } from "./questionbank";

const Q = (q: string, options: string[], answer: number, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ =>
  ({ q, options, answer, why, subject, topic, source: "Content Batch · Step 51", sourceType: "ORIGINAL", difficulty });

export const batch24Questions: BankQ[] = [
  /* ---------- Mathematics (+8) ---------- */
  Q("Distance between points (0,0) and (3,4) is:", ["5", "7", "6", "1"], 0, "√(3²+4²) = √25 = 5 units.", "Mathematics", "Coordinate Geometry", 2),
  Q("The point (0,5) lies on:", ["X-axis", "Y-axis", "Origin", "Nowhere"], 1, "x = 0 puts it on the Y-axis.", "Mathematics", "Coordinate Geometry", 1),
  Q("Midpoint of (2,4) and (6,8) is:", ["(4,6)", "(8,12)", "(3,5)", "(4,4)"], 0, "Average the coordinates: ((2+6)/2, (4+8)/2).", "Mathematics", "Coordinate Geometry", 3),
  Q("Slope of a line joining (1,2) and (3,6):", ["2", "4", "1", "3"], 0, "(6−2)/(3−1) = 2.", "Mathematics", "Coordinate Geometry", 3),
  Q("Area of triangle with vertices (0,0), (4,0), (0,3) is:", ["6 sq units (½×4×3)", "12", "7", "24"], 0, "Right triangle legs 4 & 3 → ½ × 12 = 6.", "Mathematics", "Coordinate Geometry", 3),
  Q("Which quadrant has (−3, +5)?", ["Second quadrant", "First", "Third", "Fourth"], 0, "Signs (−,+) mark Quadrant II.", "Mathematics", "Coordinate Geometry", 2),
  Q("Distance of point (5,12) from origin:", ["13", "17", "7", "60"], 0, "√(25+144) = √169 = 13.", "Mathematics", "Coordinate Geometry", 2),
  Q("A line parallel to X-axis has equation form:", ["y = constant", "x = constant", "y = x", "xy = 1"], 0, "Horizontal lines keep y fixed.", "Mathematics", "Coordinate Geometry", 3),

  /* ---------- Reasoning (+8) ---------- */
  Q("If 'CAT' → 'DBU' (+1), 'DOG' → ?", ["EPH", "CPF", "DOG", "EQH"], 0, "D→E, O→P, G→H.", "Reasoning", "Coding-Decoding", 1),
  Q("Series: 2, 5, 11, 23, ? follows ×2+1:", ["47", "35", "46", "48"], 0, "23×2+1 = 47.", "Reasoning", "Number Series", 2),
  Q("A is to the east of B. C is to the north of B. A is which direction from C?", ["South-East", "North-East", "South-West", "East only flat"], 0, "From C, A lies down-right = South-East.", "Reasoning", "Direction Sense", 3),
  Q("How many vowels in 'EDUCATION'?", ["5 (E,U,A,I,O)", "4", "6", "3"], 0, "All five vowels appear once each.", "Reasoning", "Letter Logic", 2),
  Q("If 1st January is Wednesday, how many Wednesdays in January (31 days)?", ["5 (1,8,15,22,29)", "4", "6", "3"], 0, "Dates 1, 8, 15, 22, 29 fall on Wednesday.", "Reasoning", "Calendar", 2),
  Q("Statement: 'All that glitters is not gold' means:", ["Shiny things are never gold", "Not everything shiny is gold (some may mislead)", "Gold never shines", "Only gold glitters"], 1, "The proverb warns against judging by appearance.", "Reasoning", "Logic", 2),
  Q("Odd: 81, 64, 49, 40", ["40", "81", "64", "49"], 0, "Others are perfect squares (9², 8², 7²).", "Reasoning", "Odd One Out", 2),
  Q("A clock strikes 6 times in 5 seconds (intervals). To strike 12, time:", ["11 seconds (11 intervals × 1s)", "10", "12", "6"], 0, "6 strikes = 5 gaps of 1 sec; 12 strikes = 11 gaps = 11 sec.", "Reasoning", "Clock", 3),

  /* ---------- English (+8) ---------- */
  Q("Fill in: The poor man died ___ hunger. (exam key pair)", ["of (die of hunger/disease)", "from only", "with", "by the"], 0, "Standard pairings: die of hunger/disease, die from wounds.", "English", "Prepositions", 3),
  Q("Choose correct: 'She is one of the best students who ___ ever taught here.' (agreement with students)", ["have (who = students)", "has (one-temptation)", "is", "was always"], 0, "The relative pronoun refers to 'students' (plural) → have.", "English", "Subject-Verb Agreement", 3),
  Q("Synonym of 'Destroy' is:", ["Build", "Demolish", "Repair", "Protect"], 1, "Demolish = destroy completely (esp. buildings).", "English", "Synonyms", 2),
  Q("Idiom: 'A red-letter day' means:", ["Danger day", "An important/happy memorable day", "Holiday only govt", "Exam day"], 1, "Red letters marked festivals in old calendars.", "English", "Idioms", 2),
  Q("One word: 'A person who writes poems' —", ["Poet", "Author generic", "Novelist", "Playwright"], 0, "Poet; poetess is old-fashioned feminine form.", "English", "One Word", 1),
  Q("Fill in: Tell me ___ you met yesterday.", ["whom", "which", "whose", "who"], 0, "Formal grammar prefers 'whom' as object of the verb.", "English", "Grammar", 3),
  Q("Narration: 'Where are you going?' she asked me.", ["She asked me where I was going.", "She asked me where am I going.", "She asked where you going.", "She asked me that where."], 0, "Question → statement order, tense backshifts, no question mark.", "English", "Narration", 2),
  Q("Antonym of 'Generous' is:", ["Kind", "Mean (stingy)", "Noble", "Free"], 1, "Generous ↔ mean/selfish in giving context.", "English", "Antonyms", 2),

  /* ---------- GK & WB Special (+8) ---------- */
  Q("West Bengal's 'Sundarban' got its name likely from:", ["Sundari trees", "Beautiful king", "Sun god only", "Sundar village"], 0, "Sundari (Heritiera) mangrove trees dominate folklore of the name.", "GK & WB Special", "WB GK", 2),
  Q("'Sundarbans' is a UNESCO:", ["World Heritage Site (1987, Indian part)", "Only biosphere state tag", "Only Ramsar 2019 added", "Not listed"], 0, "Indian Sundarbans NP inscribed 1987; Ramsar site 2019.", "GK & WB Special", "WB GK", 3),
  Q("The Royal Bengal Tiger's Sundarbans fame includes:", ["Swimming between islands & man-eating notoriety historically", "Snow living", "Desert hunting", "Only zoo animals"], 0, "Tide-country tigers are strong swimmers.", "GK & WB Special", "WB GK", 2),
  Q("'Bhitarkanika' mangroves & Olive Ridley turtles are in:", ["Odisha", "WB", "Andhra", "Tamil Nadu"], 0, "Gahirmatha (Bhitarkanika, Odisha) hosts mass turtle nesting.", "GK & WB Special", "Geography GK", 2),
  Q("'Bishnupur' is also famous in music for:", ["Bishnupur Gharana (Dhrupad)", "Baul only", "Rabindra only", "Thumri Lucknow"], 0, "Dhrupad tradition (Ram Shankar Bhattacharya lineage).", "GK & WB Special", "WB Culture", 3),
  Q("'Darjeeling' name popularly links to:", ["Dorje (thunderbolt) + ling (place) — place of the thunderbolt", "Tea king", "British queen", "River name"], 0, "Tibetan 'Dorje-ling' at the Observatory Hill monastery.", "GK & WB Special", "WB GK", 3),
  Q("'Kurseong' is famous as:", ["Land of white orchids & schools town", "Port", "Coal town", "Beach"], 0, "Mid-hill education town between Siliguri & Darjeeling.", "GK & WB Special", "WB GK", 3),
  Q("'Kalimpong' is known for:", ["Flower nurseries & trade-town heritage", "Only airport", "Only tea auction", "Mines"], 0, "Orchids/cacti nurseries & old Bhutan-Tibet trade.", "GK & WB Special", "WB GK", 3),

  /* ---------- History (+8) ---------- */
  Q("The 'Salt March' started from Sabarmati Ashram at:", ["Ahmedabad", "Dandi", "Delhi", "Surat city office"], 0, "Gandhi walked from his Ahmedabad ashram (12 Mar 1930).", "History", "Modern India", 1),
  Q("In Bengal, salt satyagraha's famous centre was:", ["Contai (Midnapore) & Mahisbathan etc.", "Only Digha beach fair", "Only Kolkata Maidan", "Only Siliguri"], 0, "Midnapore's Contai coast saw mass salt-making defiance.", "History", "Modern India", 3),
  Q("The 'Bardoli Satyagraha' (1928) earned Vallabhbhai Patel the title:", ["Sardar", "Lokmanya", "Deshbandhu", "Bapu"], 0, "Women of Bardoli honoured him as 'Sardar'.", "History", "Modern India", 2),
  Q("Kheda Satyagraha (1918) was for:", ["Crop failure & tax relief for peasants", "Only mill wages Ahmedabad pair", "Indigo only Champaran", "Salt"], 0, "Gandhi-Patel demanded revenue remission after crop failure.", "History", "Modern India", 3),
  Q("Ahmedabad Mill Strike (1918) saw Gandhi's first:", ["Hunger strike (fast) in India", "Dandi march", "Foreign tour", "Arrest in Africa"], 0, "He fasted to support mill workers' wage demand.", "History", "Modern India", 3),
  Q("Champaran (1917) problem was:", ["Indigo planters' tinkathia system (3/20 land forced indigo)", "Tea gardens Assam", "Salt tax", "Textile mills"], 0, "Raj Kumar Shukla invited Gandhi to Champaran, Bihar.", "History", "Modern India", 2),
  Q("Gandhi returned to India from South Africa in:", ["1915 (9 January — Pravasi Bharatiya Divas)", "1914", "1920", "1909"], 0, "He landed at Bombay on 9 Jan 1915.", "History", "Modern India", 2),
  Q("The 'Phoenix Settlement' & 'Tolstoy Farm' were Gandhi's experiments in:", ["South Africa", "Gujarat", "London", "Bihar"], 0, "Communal living experiments during his South African years.", "History", "Modern India", 3),

  /* ---------- Indian Polity (+8) ---------- */
  Q("Gram Panchayat's head is called (WB term):", ["Pradhan", "Sabhapati (Samiti level)", "Sabhadhipati (Zila)", "BDO"], 0, "Village = Pradhan; Block Samiti = Sabhapati; Zila = Sabhadhipati.", "Indian Polity", "Panchayati Raj", 2),
  Q("Panchayat Samiti works at:", ["Block level", "Village only", "District only", "State"], 0, "The intermediate (block) tier of Panchayati Raj.", "Indian Polity", "Panchayati Raj", 1),
  Q("Zila Parishad is chaired (WB) by:", ["Sabhadhipati", "Pradhan", "DM ex-officio head notion", "BDO"], 0, "Elected Sabhadhipati leads the district tier.", "Indian Polity", "Panchayati Raj", 2),
  Q("BDO (Block Development Officer) is:", ["Executive officer of Panchayat Samiti (appointed official)", "Elected head", "Only revenue clerk", "Judge"], 0, "Officials execute; elected bodies decide policy.", "Indian Polity", "Panchayati Raj", 2),
  Q("State Finance Commission (Art 243-I) recommends:", ["Only state taxes names", "Distribution of funds to Panchayats/Municipalities", "Only MLA salaries", "Bank rates"], 1, "Every 5 years it reviews local-body finances.", "Indian Polity", "Panchayati Raj", 3),
  Q("Panchayat funds come mainly from:", ["Only own taxes small", "State/Centre grants & devolved funds + own revenue", "Only donations", "Only fines"], 1, "Finance-Commission devolution is the backbone.", "Indian Polity", "Panchayati Raj", 3),
  Q("The 'Gram Sansad' in WB is:", ["Ward-level meeting of voters (below Gram Sabha scale)", "Only festival", "State assembly", "Court"], 0, "WB's Gram Sansad covers a constituency/ward area of the panchayat.", "Indian Polity", "Panchayati Raj", 3),
  Q("Minimum population logic: Three-tier Panchayats are mandatory for states above:", ["20 lakh population (smaller may skip intermediate tier)", "1 crore", "50 lakh", "No rule"], 0, "Art 243B allows states ≤20 lakh to skip the Samiti tier.", "Indian Polity", "Panchayati Raj", 3),

  /* ---------- Geography (+8) ---------- */
  Q("The 'southwest monsoon' brings maximum rain to India roughly during:", ["June-September (~75% of annual rain)", "Oct-Dec", "Jan-Mar", "Only May"], 0, "Three-fourths of India's rain falls in these months.", "Geography", "Climate", 1),
  Q("Why does the Thar stay dry despite monsoon?", ["Aravalli runs parallel to SW winds (no barrier) + subsiding air", "Only sand heat story", "Far from sea only", "No clouds form ever"], 0, "Winds pass without rising; little orographic rain.", "Geography", "Climate", 3),
  Q("'Bay of Bengal branch' gives heavy rain to:", ["NE India & Bengal", "Only Tamil Nadu winter", "Rajasthan", "Gujarat"], 0, "It strikes Myanmar coast & NE hills, then moves west up the Ganga plain.", "Geography", "Climate", 2),
  Q("Monsoon 'break' floods often occur in:", ["Brahmaputra/Bihar plains while trough at foothills (rivers swell)", "Thar", "Deccan only", "Ladakh"], 0, "Foothill rains feed rivers flooding the plains.", "Geography", "Climate", 3),
  Q("'El Niño' years in India often mean:", ["Excess rain surely", "Weaker monsoon/drought risk (not always)", "Snowfall", "Only cyclones"], 1, "Correlation is strong but not absolute (IOD can offset).", "Geography", "Climate", 3),
  Q("Positive Indian Ocean Dipole (IOD) generally:", ["Hurts monsoon", "Can support monsoon rains", "No effect known", "Stops cyclones"], 1, "Warm west Indian Ocean can aid rainfall (e.g., 2019).", "Geography", "Climate", 3),
  Q("'La Niña' generally favours Indian monsoon:", ["Often above-normal rain (cooler Pacific)", "Always drought", "Only winter rain", "No link"], 0, "La Niña frequently (not always) boosts monsoon.", "Geography", "Climate", 3),
  Q("India's heaviest rainfall month overall is:", ["July", "June onset month", "August", "September"], 0, "July typically records the highest monthly total.", "Geography", "Climate", 2),

  /* ---------- General Science (+8) ---------- */
  Q("Protein deficiency in adults/children shows as:", ["Only hair loss", "Kwashiorkor/marasmus spectrum in severe PEM + weak immunity generally", "Only obesity", "Only fever"], 1, "Protein-energy malnutrition retards growth & immunity.", "General Science", "Nutrition", 2),
  Q("Vitamin K is needed for:", ["Blood clotting", "Vision", "Bones only D pair", "Hearing"], 0, "K helps make clotting factors (newborns get a K dose).", "General Science", "Nutrition", 2),
  Q("The 'sunshine vitamin' D is made in:", ["Liver only", "Skin with sunlight", "Hair", "Nails"], 1, "Sun-exposed skin synthesises Vitamin D.", "General Science", "Nutrition", 1),
  Q("Iron absorption improves when taken with:", ["Vitamin C (amla, lemon with iron foods)", "Only tea same time (inhibits)", "Only milk calcium same dose", "Only coffee"], 0, "Vitamin C boosts plant-iron absorption; tea/coffee with meals hinder.", "General Science", "Nutrition", 3),
  Q("Goitre swelling is in:", ["Thyroid gland (neck)", "Liver", "Spleen", "Pancreas"], 0, "Iodine deficiency enlarges the thyroid.", "General Science", "Nutrition", 1),
  Q("'Cretinism' in children links to severe deficiency of:", ["Iodine (thyroid in early life)", "Iron", "Vitamin A", "Calcium"], 0, "Early iodine lack harms brain development — iodised salt prevents it.", "General Science", "Nutrition", 3),
  Q("Excess Vitamin A/D (fat-soluble) can be:", ["Harmless always", "Toxic in overdose (stored in liver)", "Only excreted like C", "Only good"], 1, "Fat-soluble vitamins accumulate — more is not always better.", "General Science", "Nutrition", 3),
  Q("A 'placebo' in medicine trials is:", ["A stronger drug", "An inactive look-alike given to a control group", "Only herb", "Vaccine"], 1, "It separates real drug effect from belief effect.", "General Science", "Health", 3),

  /* ---------- Computer Basics (+8) ---------- */
  Q("Taking a good photo for documents needs:", ["Dark room", "Plain background, even light, no shadows, focus sharp", "Flash in eyes", "Filters"], 1, "Exam-form photos get rejected for poor quality — follow the notice specs.", "Computer Basics", "Technology", 1),
  Q("'Crop' in photo editing means:", ["Delete photo", "Cut edges to reframe", "Add text", "Change colour"], 1, "Cropping trims unwanted borders.", "Computer Basics", "Software", 1),
  Q("Video 'resolution' of 1080p is called:", ["Full HD", "Only SD", "4K", "8K"], 0, "720p HD, 1080p Full HD, 2160p 4K.", "Computer Basics", "Technology", 2),
  Q("To reduce mobile data while watching classes:", ["Use 4K always", "Lower video quality (360p/480p) & download on Wi-Fi", "Only use mobile data", "Turn off captions always"], 1, "Lower resolution saves huge data for same learning.", "Computer Basics", "Technology", 2),
  Q("'Screen recording' is useful for students to:", ["Only gaming", "Save a live class/demo for revision (respect rules/copyright)", "Hack exams", "Only status"], 1, "Follow teacher/platform rules when recording.", "Computer Basics", "Technology", 2),
  Q("A 'selfie with ID' asked by unknown person online is:", ["Normal favour", "Identity-theft risk — refuse & verify officially", "Only for jobs surely", "Send cropped low-quality safe"], 1, "Such photos enable fake accounts/loans in your name.", "Computer Basics", "Cyber Safety", 2),
  Q("'Deepfake' means:", ["Only cartoon", "AI-made fake audio/video that looks real", "Old photo", "Only filter"], 1, "Verify shocking clips from official sources before believing.", "Computer Basics", "Cyber Safety", 3),
  Q("Strong digital habit before an online exam form fill:", ["Rush last second", "Keep documents ready (photo/signature scans), stable net & read instructions fully", "Only phone hotspot risky public", "Pay anyone"], 1, "Preparation prevents last-day server-rush failures.", "Computer Basics", "Technology", 1),

  /* ---------- Child Pedagogy (TET) (+8) ---------- */
  Q("Higher-order questions (why/how/what-if) mainly test:", ["Only memory", "Analysis, reasoning & application (Bloom upper levels)", "Only handwriting", "Only spelling"], 1, "They push thinking beyond recall.", "Child Pedagogy (TET)", "Teaching Methods", 2),
  Q("'Wait time-II' (after a student answers) lets:", ["Teacher speak fast", "Peers build on the answer & the speaker refine thought", "Class rest", "Only topper talk"], 1, "Pausing after responses deepens discussion.", "Child Pedagogy (TET)", "Teaching Methods", 3),
  Q("Questions should be distributed:", ["Only to front bench", "Across the class (gender, seats, ability fairly)", "Only volunteers", "Only weak students shame way"], 1, "Equitable questioning keeps all alert & included.", "Child Pedagogy (TET)", "Teaching Methods", 2),
  Q("'Funnelling' questions (leading to one expected word) limit:", ["Only time waste benefit", "Genuine thinking (vs focusing questions that probe)", "Only marks", "Noise"], 1, "Prefer open probes over guess-what-I-think games.", "Child Pedagogy (TET)", "Teaching Methods", 3),
  Q("A student's wrong answer is best treated as:", ["Only shame", "Diagnostic gold — reveals misconception to fix", "Ignore always", "Punish act"], 1, "Errors show exactly where teaching must go next.", "Child Pedagogy (TET)", "Assessment", 1),
  Q("'Think-pair-share' strategy steps:", ["Only lecture", "Think alone → discuss in pair → share with class", "Only group", "Only test"], 1, "It guarantees every child first thinks independently.", "Child Pedagogy (TET)", "Teaching Methods", 2),
  Q("Cold-calling (naming a student after posing question) works when:", ["Used to terrorise", "Class culture is safe & all expect participation kindly", "Only exams", "Only punishment"], 1, "Warm cold-calling raises attention without fear.", "Child Pedagogy (TET)", "Teaching Methods", 3),
  Q("The purpose of a 'recap' at lesson end:", ["Only fill time", "Consolidate & check the day's key learning", "Only homework dictation", "Only attendance"], 1, "Exit-slips/recap reveal who needs reteaching tomorrow.", "Child Pedagogy (TET)", "Teaching Methods", 1),

  /* ---------- Indian Economy (+8) ---------- */
  Q("Income tax is collected by:", ["CBDT (Central Board of Direct Taxes)", "CBIC (indirect)", "RBI", "SEBI"], 0, "CBDT under Finance Ministry administers direct taxes.", "Indian Economy", "Taxation", 3),
  Q("GST collections' tech backbone is:", ["GSTN portal", "Only banks", "Only state offices", "NSE"], 0, "Goods & Services Tax Network runs the IT system.", "Indian Economy", "Taxation", 3),
  Q("'TDS' means:", ["Tax Deducted at Source", "Total Deposit Scheme", "Tax Demand Slip", "Trade Duty System"], 0, "Tax is cut before payment (salary, interest, rent).", "Indian Economy", "Taxation", 2),
  Q("'PAN' is needed mainly for:", ["Only travel", "Tax identity & high-value transactions", "Only voting", "Only passport"], 1, "Permanent Account Number tracks taxable transactions.", "Indian Economy", "Taxation", 1),
  Q("A 'tax slab 30%' applies typically to:", ["All income flat", "Highest income bracket portion (progressive slabs)", "Only poor", "Only companies same"], 1, "Only income within that slab is taxed at 30%.", "Indian Economy", "Taxation", 3),
  Q("'Customs duty' is charged on:", ["Income", "Imports (and some exports)", "Local sales only GST", "Property"], 1, "Border tax protecting revenue/domestic industry.", "Indian Economy", "Taxation", 2),
  Q("'Excise duty' today mainly survives on:", ["All goods (subsumed)", "Petroleum & tobacco-type items outside/limited GST net", "Only services", "Only imports"], 1, "Most excise merged into GST; select items retain it.", "Indian Economy", "Taxation", 3),
  Q("Property tax is collected by:", ["Municipalities/local bodies", "RBI", "Centre only", "SEBI"], 0, "Urban local bodies levy tax on land/buildings.", "Indian Economy", "Taxation", 2),

  /* ---------- Bengali / বাংলা (+8) ---------- */
  Q("'অভিশপ্ত চম্পা' ধারার গোয়েন্দা 'কিরীটি রায়' কার সৃষ্টি?", ["নীহাররঞ্জন গুপ্ত", "শরদিন্দু", "হেমেন্দ্রকুমার রায়", "সুনীল"], 0, "কিরীটি রায় নীহাররঞ্জন গুপ্তের বিখ্যাত গোয়েন্দা।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'জটায়ু' (লালমোহন গাঙ্গুলি) কোন সিরিজের চরিত্র?", ["ফেলুদা (Satyajit Ray)", "ব্যোমকেশ", "কিরীটি", "কাকাবাবু"], 0, "জটায়ুর হাস্যরস ফেলুদা-গল্পের প্রাণ।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'তোপসে' ফেলুদার সঙ্গী ও কথক; ফেলুদার আসল নাম:", ["প্রদোষ চন্দ্র মিত্র", "তপেশ রঞ্জন", "লালমোহন", "সিধু জ্যাঠা"], 0, "তোপসের দাদা প্রদোষ মিত্রই ফেলুদা।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'সোনার কেল্লা' উপন্যাস/ছবির পটভূমি:", ["জয়সলমের (রাজস্থান)", "দার্জিলিং", "পুরী", "বারাণসী"], 0, "মুকুলের পূর্বজন্ম-রহস্য নিয়ে 'সোনার কেল্লা'।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'জয় বাবা ফেলুনাথ' ও 'হীরক রাজার দেশে' কার চলচ্চিত্র?", ["Satyajit Ray", "ঋত্বিক ঘটক", "মৃণাল সেন", "তরুণ মজুমদার"], 0, "গুপী-বাঘা সিরিজ Ray-এর অমর সৃষ্টি ('হীরক রাজার দেশে' রূপক ব্যঙ্গ)।", "Bengali / বাংলা", "সংস্কৃতি", 2),
  Q("'মেঘে ঢাকা তারা' (1960) কার ছবি?", ["ঋত্বিক ঘটক", "Satyajit Ray", "মৃণাল সেন", "বিমল রায়"], 0, "নীতার করুণ কাহিনি ঋত্বিকের মাস্টারপিস।", "Bengali / বাংলা", "সংস্কৃতি", 3),
  Q("'ভুবন সোম' (1969) ও 'আকালের সন্ধানে' কার চলচ্চিত্র-খ্যাতি?", ["মৃণাল সেন", "ঋত্বিক ঘটক", "শ্যাম বেনেগাল (হিন্দি ধারা)", "তপন সিংহ"], 0, "মৃণাল সেনের 'ভুবন সোম' ভারতীয় নব-সিনেমার সূচনা করে।", "Bengali / বাংলা", "সংস্কৃতি", 3),
  Q("'কাবুলিওয়ালা' (1957) ছবিতে রহমতের অভিনেতা (বিখ্যাত)?", ["ছবি বিশ্বাস", "উত্তম কুমার (নায়ক যুগ)", "সৌমিত্র চট্টোপাধ্যায়", "ভানু বন্দ্যোপাধ্যায়"], 0, "ছবি বিশ্বাসের রহমত চরিত্র অবিস্মরণীয়।", "Bengali / বাংলা", "সংস্কৃতি", 3),

  /* ---------- Hindi / हिन्दी (+8) ---------- */
  Q("'मुंशी' उपाधि प्रेमचंद को क्यों मिली (उनका मूल नाम)?", ["धनपत राय श्रीवास्तव ('नवाब राय' से प्रेमचंद)", "केवल सम्मान बैंक से", "राजा की उपाधि", "पत्रिका नाम"], 0, "प्रेमचंद का असली नाम धनपत राय था; उर्दू में 'नवाब राय' लिखते थे।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'सोज़े वतन' (1908) कहानी-संग्रह ज़ब्त होने पर धनपत राय बने:", ["प्रेमचंद (नाम बदलकर)", "नवाब राय ही रहे", "दिनकर", "निराला"], 0, "देशभक्ति कहानियों के संग्रह पर रोक के बाद उन्होंने 'प्रेमचंद' नाम अपनाया।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'मानसरोवर' किसकी कहानियों का संग्रह (8 भाग)?", ["प्रेमचंद", "प्रसाद", "जैनेंद्र", "अज्ञेय"], 0, "प्रेमचंद की ~300 कहानियाँ मानसरोवर में संकलित हैं।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'प्रेमाश्रम' व 'रंगभूमि' उपन्यासों के लेखक:", ["प्रेमचंद", "जैनेंद्र", "यशपाल", "भगवतीचरण वर्मा"], 0, "'रंगभूमि' का अंधा भिखारी सूरदास अमर पात्र है।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'कर्मभूमि' व 'गोदान' का कालक्रम में गोदान है:", ["अंतिम पूर्ण उपन्यास (1936)", "प्रथम उपन्यास", "अधूरा एकमात्र", "नाटक"], 0, "गोदान प्रेमचंद की परिपक्वतम कृति मानी जाती है।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("'मंगलसूत्र' प्रेमचंद की:", ["अधूरी अंतिम रचना", "कहानी एकल", "कविता", "नाटक"], 0, "'मंगलसूत्र' उपन्यास अधूरा रह गया (1936 में निधन)।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'कलम का सिपाही' प्रेमचंद-जीवनी के लेखक:", ["अमृत राय (पुत्र)", "शिवरानी देवी (प्रेमचंद घर में पत्नी-संस्मरण)", "मुंशी की आत्मकथा", "हंसराज रहबर"], 0, "अमृत राय ने पिता की प्रसिद्ध जीवनी 'कलम का सिपाही' लिखी।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'प्रेमचंद घर में' संस्मरण किसका है?", ["शिवरानी देवी (पत्नी)", "अमृत राय", "श्रीपत राय", "कमला रत्नम्"], 0, "पत्नी शिवरानी देवी के संस्मरण घरेलू प्रेमचंद को दिखाते हैं।", "Hindi / हिन्दी", "साहित्य", 3),
];
