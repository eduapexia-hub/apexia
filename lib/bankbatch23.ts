/* Apexia · Content Batch 24 — STEP 49. 104 ORIGINAL explained questions
   (13 sections ×8): data interpretation mastery, Supreme Court history &
   landmark basics, Indian climate regions, plant physiology basics,
   digital documents & e-governance depth, assessment for learning,
   agriculture credit & markets economy. */
import type { BankQ } from "./questionbank";

const Q = (q: string, options: string[], answer: number, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ =>
  ({ q, options, answer, why, subject, topic, source: "Content Batch · Step 49", sourceType: "ORIGINAL", difficulty });

export const batch23Questions: BankQ[] = [
  /* ---------- Mathematics (+8) ---------- */
  Q("A pie chart shows 25% for food. If total income is ₹40,000, food spending is:", ["₹10,000", "₹8,000", "₹12,000", "₹15,000"], 0, "25% of 40,000 = 10,000.", "Mathematics", "Data Interpretation", 1),
  Q("Bar graph: A=40, B=60, C=50, D=70. Range is:", ["30", "40", "20", "110"], 0, "Max 70 − min 40 = 30.", "Mathematics", "Data Interpretation", 2),
  Q("Table data: marks 60, 70, 80, 90, 100. Median:", ["80", "70", "90", "75"], 0, "Middle value of ordered 5 numbers is 80.", "Mathematics", "Data Interpretation", 2),
  Q("A line graph rises 200 (Jan) to 350 (Mar) over 2 months. Average monthly rise:", ["75", "150", "100", "50"], 0, "(350−200)/2 = 75 per month.", "Mathematics", "Data Interpretation", 3),
  Q("If 45 students like cricket, 30 football out of 100 (only one sport), % liking football:", ["30%", "45%", "25%", "70%"], 0, "Direct percentage: 30 of 100.", "Mathematics", "Data Interpretation", 1),
  Q("Ratio of boys:girls 3:2 in 45 students. Boys:", ["27", "18", "30", "25"], 0, "3/5 × 45 = 27.", "Mathematics", "Data Interpretation", 2),
  Q("Sales: Mon 120, Tue 150, Wed 180. Growth Tue→Wed %:", ["20%", "25%", "30%", "16.6%"], 0, "30/150 × 100 = 20%.", "Mathematics", "Data Interpretation", 2),
  Q("A student's scores: 40, 50, 60. Average needed over 4 tests to reach overall 55 in the 4th test:", ["70 ((55×4)−150)", "60", "65", "80"], 0, "Total needed 220; have 150 → 70 in the 4th.", "Mathematics", "Data Interpretation", 3),

  /* ---------- Reasoning (+8) ---------- */
  Q("If 'TEAM' is coded as 'VGCO' (+2), 'WORK' is:", ["YQTM", "XPSL", "YQSL", "VMPJ"], 0, "W→Y, O→Q, R→T, K→M.", "Reasoning", "Coding-Decoding", 2),
  Q("Next number: 1, 8, 27, 64, ?", ["125", "100", "81", "36"], 0, "Cubes: 1³ 2³ 3³ 4³ → 5³ = 125.", "Reasoning", "Number Series", 2),
  Q("Mother's brother is called (English exam term):", ["Maternal uncle", "Paternal uncle", "Cousin", "Nephew"], 0, "Mother's side = maternal; father's = paternal.", "Reasoning", "Blood Relation", 1),
  Q("Ravi introduces Bina: 'She is the daughter of the only son of my father.' Bina is Ravi's:", ["Daughter", "Sister", "Niece", "Cousin"], 0, "The only son of Ravi's father is Ravi himself, so Bina is Ravi's daughter.", "Reasoning", "Blood Relation", 2),
  Q("Which fraction comes between 1/3 and 1/2?", ["2/5 (0.4)", "1/4 (0.25)", "3/5", "1/6"], 0, "1/3≈0.33, 1/2=0.5; 2/5 = 0.4 lies between.", "Reasoning", "Number System", 2),
  Q("If all squares are rectangles, and this figure is a square, then:", ["It is a rectangle", "It is not rectangle", "Both", "Doubtful"], 0, "Square belongs inside the rectangle family.", "Reasoning", "Syllogism", 2),
  Q("Complete: January, March, May, ?", ["July (31-day months)", "June", "August skip pattern break", "September"], 0, "31-day months sequence: Jan Mar May Jul Aug Oct Dec.", "Reasoning", "Series", 2),
  Q("A man buys an article at ₹80 and sells it at ₹100. His profit % is:", ["20%", "25%", "80%", "10%"], 1, "Profit = ₹20 on cost ₹80 → 20/80 × 100 = 25% (always on cost price).", "Mathematics", "Profit & Loss", 2),

  /* ---------- English (+8) ---------- */
  Q("Fill in: One of my friends ___ in Kolkata.", ["live", "lives", "living", "are live"], 1, "'One of…' singular → lives.", "English", "Subject-Verb Agreement", 2),
  Q("Correct: 'The wages of sin ___ death.' (proverb)", ["is", "are", "were", "have"], 0, "Fixed biblical proverb uses 'is'.", "English", "Subject-Verb Agreement", 3),
  Q("Synonym of 'Quick' is:", ["Rapid", "Slow", "Late", "Tired"], 0, "Rapid/quick/swift family.", "English", "Synonyms", 1),
  Q("One word: 'A place where soldiers live' —", ["Barrack", "Stable", "Kennel", "Hangar"], 0, "Barracks house soldiers; hangar houses aircraft.", "English", "One Word", 2),
  Q("Fill in: She prefers walking ___ cycling for health. (than trap)", ["to", "than", "from", "over only"], 0, "Prefer takes 'to' even with -ing forms.", "English", "Prepositions", 3),
  Q("Idiom: 'Apple of one's eye' means:", ["Eye disease", "Very dear/loved person", "Fruit lover", "Red eye"], 1, "A cherished person.", "English", "Idioms", 1),
  Q("Narration: He said to me, 'Please help me.'", ["He requested me to help him.", "He said please help me to me.", "He ordered help me.", "He told that please help."], 0, "Polite imperative → requested + to-infinitive.", "English", "Narration", 2),
  Q("Antonym of 'Shallow' is:", ["Deep", "Wide", "Narrow", "Low"], 0, "Shallow ↔ deep.", "English", "Antonyms", 1),

  /* ---------- GK & WB Special (+8) ---------- */
  Q("'Digha' beach town is in:", ["Purba Medinipur", "South 24 Parganas", "Howrah", "Jalpaiguri"], 0, "Bengal's popular sea resort since British era.", "GK & WB Special", "WB GK", 1),
  Q("'Mandarmani, Tajpur & Shankarpur' are:", ["Coastal resorts near Digha", "Hill stations", "Tea areas", "Forts"], 0, "Emerging beach destinations of Purba Medinipur.", "GK & WB Special", "WB GK", 2),
  Q("'Bakkhali & Gangasagar' are in:", ["South 24 Parganas", "Purba Medinipur", "Darjeeling", "Bankura"], 0, "Deltaic sea-facing islands/points of the south.", "GK & WB Special", "WB GK", 2),
  Q("'Henry Island & Mousuni Island' near Bakkhali are known for:", ["Eco-tourism & beaches/fisheries", "Snow", "Mines", "Airports"], 0, "Quiet delta eco-spots (check cyclone safety in season).", "GK & WB Special", "WB GK", 3),
  Q("'Darjeeling Himalayan Railway' (toy train) UNESCO status year:", ["1999 (World Heritage)", "1989", "2009", "1979"], 0, "Mountain Railways of India listing began with DHR (1999).", "GK & WB Special", "WB GK", 2),
  Q("Darjeeling's 'Tiger Hill' is famous for:", ["Sunrise over Kanchenjunga (Everest visible on clear days)", "Tea factory", "Zoo", "Monastery only"], 0, "Golden dawn view above Ghoom.", "GK & WB Special", "WB GK", 1),
  Q("'Sandakphu' (3,636 m) is:", ["WB's highest point (Singalila ridge)", "A beach", "A tea estate only", "A pass to China"], 0, "Trekkers see 4 of the world's 5 highest peaks from here.", "GK & WB Special", "WB GK", 3),
  Q("The 'Padmaja Naidu Himalayan Zoological Park' (Darjeeling) is famous for:", ["Red panda & snow leopard conservation breeding", "Only elephants", "Only birds", "Aquarium"], 0, "High-altitude zoo known for red-panda success.", "GK & WB Special", "WB GK", 3),

  /* ---------- History (+8) ---------- */
  Q("The Constituent Assembly's first meeting president (temporary) was:", ["Sachchidananda Sinha", "Rajendra Prasad (permanent, elected 11 Dec)", "Nehru", "Ambedkar"], 0, "Eldest member Sinha chaired the opening day.", "History", "Modern India", 3),
  Q("Who was the constitutional adviser to the Constituent Assembly?", ["B. N. Rau", "K. M. Munshi", "N. Gopalaswami", "Alladi Krishnaswami"], 0, "Sir Benegal Narsing Rau prepared the initial draft groundwork.", "History", "Modern India", 3),
  Q("The Drafting Committee was formed on:", ["29 Aug 1947", "15 Aug 1947", "26 Nov 1949", "9 Dec 1946"], 0, "Seven members under Dr. Ambedkar.", "History", "Modern India", 3),
  Q("India's Constitution is described as:", ["Rigid only", "Partly rigid, partly flexible (blend)", "Fully unwritten", "Only conventions"], 1, "Some parts amend by simple majority, others need special majority (+state ratification).", "History", "Modern India", 2),
  Q("The Preamble's words 'Sovereign Socialist Secular Democratic Republic' — 'Socialist & Secular' added by:", ["42nd Amendment (1976)", "Original 1950 text", "44th (1978)", "52nd"], 0, "Also 'integrity' joined 'unity' then.", "History", "Modern India", 2),
  Q("Source of the Preamble's ideals (Justice, Liberty, Equality, Fraternity) draws from revolutions:", ["French & Russian (liberty-equality-fraternity + justice spirit)", "Only American", "Only British", "Only Japanese"], 0, "Our Preamble weaves ideals from world democratic struggles.", "History", "Modern India", 3),
  Q("Single citizenship in India is borrowed pattern-wise from:", ["Britain", "USA dual model", "Canada dual", "Switzerland"], 0, "Unlike the USA, India has one citizenship for the whole Union.", "History", "Modern India", 2),
  Q("The idea of Fundamental Rights was inspired mainly by:", ["USA Bill of Rights", "Irish DPSP", "Canadian federation", "Australian procedure"], 0, "Part III follows the American rights spirit (via Karachi Resolution 1931 roots).", "History", "Modern India", 2),

  /* ---------- Indian Polity (+8) ---------- */
  Q("The Chief Justice of India is appointed by:", ["President", "Collegium alone legally appoints", "PM", "Parliament"], 0, "President appoints (by convention, senior-most SC judge becomes CJI).", "Indian Polity", "Judiciary", 2),
  Q("First Chief Justice of India was:", ["H. J. Kania", "M. Patanjali Sastri (second)", "B. K. Mukherjea", "Mehr Chand Mahajan"], 0, "Justice Harilal J. Kania (1950–51).", "Indian Polity", "Judiciary", 3),
  Q("The Supreme Court of India was inaugurated on:", ["28 Jan 1950", "26 Jan 1950 exactly", "15 Aug 1947", "26 Nov 1949"], 0, "Two days after the Republic, succeeding the Federal Court.", "Indian Polity", "Judiciary", 3),
  Q("Federal Court of India (1937) sat at:", ["Delhi", "Calcutta", "Bombay", "Lahore"], 0, "Under the 1935 Act, the Federal Court worked from Delhi.", "Indian Polity", "Judiciary", 3),
  Q("High Courts in India currently number (approx standard figure):", ["25", "21", "31", "18"], 0, "25 High Courts (some serve multiple states/UTs).", "Indian Polity", "Judiciary", 3),
  Q("Calcutta High Court was established in:", ["1862", "1774 Supreme Court at Calcutta earlier body", "1950", "1911"], 0, "Among the three 1862 charter High Courts (Calcutta, Bombay, Madras).", "Indian Polity", "Judiciary", 3),
  Q("A 'Sessions Court' mainly deals with:", ["Criminal trials (district level)", "Only tax", "Only family", "Military"], 0, "District & Sessions Judge heads criminal justice at district level.", "Indian Polity", "Judiciary", 2),
  Q("'Lok Adalat' means:", ["People's court for speedy settlement (compromise)", "Mobile police", "Village tax office", "Only consumer forum"], 0, "Lok Adalats settle disputes amicably with decree value.", "Indian Polity", "Judiciary", 2),

  /* ---------- Geography (+8) ---------- */
  Q("Köppen's 'Aw' climate in India covers:", ["Tropical savanna (most of peninsular plateau)", "Only Kashmir", "Thar only 'BWhw'", "Bengal 'Cwg' separate"], 0, "Aw = hot, dry winter savanna region.", "Geography", "Climate", 3),
  Q("The Deccan plateau's climate is mainly:", ["Tropical semi-arid to savanna (rain-shadow dry interior)", "Equatorial wet all year", "Tundra", "Mediterranean"], 0, "Interior Maharashtra/Karnataka stay comparatively dry.", "Geography", "Climate", 3),
  Q("Highest rainfall place Mawsynram is in:", ["Meghalaya (Khasi Hills)", "Assam plains", "Arunachal", "WB hills"], 0, "Funnel-shaped hills force monsoon clouds to dump rain (Cherrapunji nearby).", "Geography", "Climate", 2),
  Q("India's driest region is:", ["Western Rajasthan (Jaisalmer side)", "Ladakh cold desert also driest cold", "Kutch", "Bundelkhand"], 0, "Hot-driest is the western Thar (<150 mm in pockets).", "Geography", "Climate", 3),
  Q("'Cold desert' of India is:", ["Ladakh", "Spiti counted with it (Himachal)", "Both in trans-Himalayan rain shadow (Ladakh prime)", "Only Kutch"], 2, "Trans-Himalayan Ladakh-Spiti belt is India's cold desert.", "Geography", "Climate", 3),
  Q("Monsoon winds crossing equator get deflected (Coriolis) turning:", ["SW monsoon in Arabian Sea branch", "NE in summer", "Only easterly", "No turn"], 0, "SE trades cross equator & bend right into SW flow (Ferrel's law).", "Geography", "Climate", 3),
  Q("Tamil Nadu's main rainy season is:", ["Oct-Dec (NE monsoon)", "Jun-Sep mainly", "Jan-Mar", "Only cyclones equal"], 0, "Retreating monsoon waters the Coromandel coast.", "Geography", "Climate", 2),
  Q("Cyclone 'landfall' means:", ["Cyclone birth", "Centre crosses the coast onto land", "Cyclone death at sea", "Only naming"], 1, "After landfall, winds weaken but flood risk peaks.", "Geography", "Climate", 2),

  /* ---------- General Science (+8) ---------- */
  Q("Photosynthesis equation stores food as:", ["Glucose + oxygen released", "Only oxygen", "Only water", "Protein direct"], 0, "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (in light/chlorophyll).", "General Science", "Biology", 2),
  Q("Stomata mainly help in:", ["Gas exchange & transpiration", "Only support", "Only colour", "Only food storage"], 0, "Guard cells open/close these leaf pores.", "General Science", "Biology", 2),
  Q("Transpiration pull helps plants:", ["Sleep", "Lift water from roots to leaves", "Make seeds", "Attract bees"], 1, "Evaporation from leaves pulls the water column upward.", "General Science", "Biology", 3),
  Q("Xylem transports:", ["Food down (phloem)", "Water & minerals upward", "Only oxygen", "Hormones only"], 1, "Xylem up (water), phloem both-ways (food).", "General Science", "Biology", 2),
  Q("Root hairs increase:", ["Leaf area", "Absorption surface for water/minerals", "Height", "Flower size"], 1, "Thin hairs multiply contact with soil water.", "General Science", "Biology", 2),
  Q("Which plant part makes food?", ["Leaf (main photosynthetic organ)", "Root only", "Stem bark", "Flower sepal only"], 0, "Leaves are the plant's kitchen.", "General Science", "Biology", 1),
  Q("Respiration in plants occurs:", ["Only day", "Day & night (all living cells)", "Only night", "Only in roots"], 1, "Photosynthesis is day-only; respiration never stops.", "General Science", "Biology", 3),
  Q("Yeast is used in baking/alcohol because it produces:", ["Lactic acid", "CO₂ (+ alcohol in fermentation)", "Oxygen", "Only heat"], 1, "Anaerobic respiration (fermentation) inflates dough.", "General Science", "Biology", 3),

  /* ---------- Computer Basics (+8) ---------- */
  Q("'CSC / Digital Seva' centres in villages provide:", ["Only mobile repair", "Government & digital services locally (certificates, banking support)", "Only cinema", "Only gaming"], 1, "Common Service Centres bring e-governance to rural India.", "Computer Basics", "Technology", 3),
  Q("A 'digital signature' ensures:", ["Only decoration", "Document authenticity & signer identity", "Only password", "Faster print"], 1, "Cryptographic proof the document is genuine & unchanged.", "Computer Basics", "Cyber Safety", 3),
  Q("'e-Sign' / Aadhaar-based signing needs:", ["Only ink pen", "OTP/biometric consent of the signer", "Only email", "Printer"], 1, "Consent proves the signer approved it.", "Computer Basics", "Technology", 3),
  Q("Before paying on a new website, check:", ["Only colours", "HTTPS, genuine domain spelling, reviews & return policy", "Only discount size", "Only COD price"], 1, "Fake shopping sites mimic brands with look-alike URLs.", "Computer Basics", "Cyber Safety", 2),
  Q("'Net banking' should be used only on:", ["Shared café PCs", "Your own device with updated browser", "Any PC fast", "Friend's phone logged in"], 1, "Avoid public devices for banking; log out everywhere else.", "Computer Basics", "Cyber Safety", 1),
  Q("A 'banking app' downloaded from the official store with correct developer name is:", ["Risky always", "The safe route (verify publisher & reviews)", "Never used", "Only for loans"], 1, "Fake bank apps steal credentials — publisher check matters.", "Computer Basics", "Cyber Safety", 2),
  Q("If money is fraudulently taken, first steps:", ["Wait silently", "Call bank & 1930 cyber helpline / report at cybercrime.gov.in fast", "Delete app only", "Post on social only"], 1, "Quick reporting (golden hours) improves recovery chances.", "Computer Basics", "Cyber Safety", 2),
  Q("'1930' in India is:", ["Cyber fraud helpline number", "A bank code", "A year exam only", "PIN"], 0, "National cybercrime helpline 1930 (also I4C portal).", "Computer Basics", "Cyber Safety", 2),

  /* ---------- Child Pedagogy (TET) (+8) ---------- */
  Q("Assessment FOR learning means:", ["Only final judgment", "Using assessment evidence to improve ongoing teaching/learning", "Only ranking", "Only board pattern"], 1, "Feedback loops during the unit (vs OF learning at end).", "Child Pedagogy (TET)", "Assessment", 2),
  Q("A portfolio in assessment is:", ["Only a bag", "A collection of a child's work over time showing growth", "Only marks register", "Only photos"], 1, "Portfolios reveal progress better than one test.", "Child Pedagogy (TET)", "Assessment", 2),
  Q("Anecdotal records help teachers:", ["Only punish", "Note significant behaviours/incidents for understanding a child", "Only attendance", "Only fees"], 1, "Dated observations build a learner profile.", "Child Pedagogy (TET)", "Assessment", 3),
  Q("Checklists & rating scales are tools of:", ["Only summative", "Observation-based assessment", "Only interviews", "Only projects"], 1, "They systematise observing skills/attitudes.", "Child Pedagogy (TET)", "Assessment", 2),
  Q("Self-assessment by students mainly builds:", ["Only fear", "Ownership, reflection & honesty about learning", "Only copying", "Only marks"], 1, "Children learn to judge quality of their own work.", "Child Pedagogy (TET)", "Assessment", 2),
  Q("A good test item should be:", ["Only tricky language", "Clear, syllabus-based, one correct key, distractors plausible", "Only longest", "Only from guide"], 1, "Item-writing rules keep tests fair & valid.", "Child Pedagogy (TET)", "Assessment", 3),
  Q("'Validity' of a test means:", ["It measures what it claims to measure", "Same marks always (reliability)", "Easy questions", "Printed nicely"], 0, "Validity = right target; reliability = consistency.", "Child Pedagogy (TET)", "Assessment", 3),
  Q("Grades vs marks debate favours grades in primary years to:", ["Hide results", "Reduce comparison stress & show broad levels", "Only save time", "Only confuse"], 1, "Broad bands soften unhealthy rank pressure.", "Child Pedagogy (TET)", "Assessment", 2),

  /* ---------- Indian Economy (+8) ---------- */
  Q("'APMC mandis' relate to:", ["Agricultural produce marketing & regulated markets", "Only animal fairs", "Only seeds subsidy", "Only exports"], 0, "Farmers sell produce in regulated mandis (reforms ongoing).", "Indian Economy", "Agriculture", 2),
  Q("'MSP' (Minimum Support Price) is announced on CACP recommendations by:", ["Cabinet Committee on Economic Affairs (Govt)", "RBI", "SEBI", "NABARD alone"], 0, "Prices for 20+ crops are declared before sowing seasons.", "Indian Economy", "Agriculture", 3),
  Q("'e-NAM' platform aims at:", ["Only offline trade", "One national online agriculture market linking mandis", "Only exports", "Only storage"], 1, "Electronic National Agriculture Market (2016).", "Indian Economy", "Agriculture", 3),
  Q("FCI's main role:", ["Only exports", "Procurement, storage & distribution of foodgrains (PDS)", "Only milling", "Only seeds"], 1, "Food Corporation of India runs buffer stocks.", "Indian Economy", "Agriculture", 2),
  Q("'PDS' provides:", ["Only free luxury", "Subsidised foodgrains via fair-price (ration) shops", "Only mid-day meal", "Only farmers"], 1, "NFSA 2013 gives legal right to subsidised grains for ~2/3 population.", "Indian Economy", "Agriculture", 2),
  Q("'PM-KISAN' gives eligible farmers:", ["Only loans", "Income support ₹6,000/year in 3 instalments (scheme design)", "Free tractors", "Only seeds"], 1, "Direct benefit transfer to land-holding farmer families.", "Indian Economy", "Agriculture", 2),
  Q("Soil Health Card tells farmers:", ["Only land price", "Soil nutrient status & fertiliser advice (every cycle)", "Only rainfall", "Only crop rate"], 1, "Balanced fertilisation improves yield & soil life.", "Indian Economy", "Agriculture", 3),
  Q("'PM Fasal Bima Yojana' is:", ["Crop insurance against yield losses", "Only loan waiver", "Only irrigation", "Only MSP bonus"], 0, "Premium-shared crop insurance (2016).", "Indian Economy", "Agriculture", 2),

  /* ---------- Bengali / বাংলা (+8) ---------- */
  Q("'রাজকাহিনী' ও 'বুড়ো আংলা' কার শিশু-সাহিত্য?", ["অবনীন্দ্রনাথ ঠাকুর", "Upendrokishore", "Sukumar Ray", "দক্ষিণারঞ্জন"], 0, "অবনীন্দ্রনাথের 'রাজকাহিনী', 'ক্ষীরের পুতুল' শিশুপাঠের রত্ন।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'খাতাঞ্চির খাতা' ব্যঙ্গ-রচনার জন্য খ্যাত:", ["অবনীন্দ্রনাথ ঠাকুর-এর ব্যঙ্গধারা পাশে রাজশেখর বসু (পরশুরাম) শ্রেষ্ঠ", "রাজশেখর বসু (পরশুরাম)", "শিবরাম চক্রবর্তী", "ত্রৈলোক্যনাথ মুখোপাধ্যায়"], 1, "পরশুরাম ছদ্মনামে রাজশেখর বসুর 'গড্ডলিকা', 'কজ্জলী' অনন্য ব্যঙ্গ।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'গড্ডলিকা' কার ব্যঙ্গ-সংকলন?", ["রাজশেখর বসু (পরশুরাম)", "শিবরাম", "নারায়ণ গঙ্গোপাধ্যায়", "প্রেমেন্দ্র মিত্র"], 0, "কেদার চাটার্জি চরিত্র পরশুরামের সৃষ্টি।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'টেনিদা' চরিত্রের স্রষ্টা:", ["নারায়ণ গঙ্গোপাধ্যায়", "শিবরাম চক্রবর্তী", "প্রেমেন্দ্র মিত্র (ঘনাদা খ্যাত)", "Sunil"], 0, "টেনিদা (ভজহরি) কিশোর-সাহিত্যের প্রিয় চরিত্র।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'ঘনাদা' চরিত্র কার সৃষ্টি?", ["প্রেমেন্দ্র মিত্র", "নারায়ণ গঙ্গোপাধ্যায়", "Satyajit Ray", "শরদিন্দু"], 0, "মেসের ঘণাদার অবিশ্বাস্য-মজার গল্প সবার প্রিয়।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'মশাই ফাঁসি' জাতীয় হাস্যরসের রাজা বলা হয়:", ["শিবরাম চক্রবর্তীকে", "পরশুরামকে", "ত্রৈলোক্যনাথকে", "যোগীন্দ্রনাথকে"], 0, "'শিবরাম' মানেই নির্মল হাস্যরস (ইশ্বর পৃথিবী ভালবাসা ...)।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'ডমরুচরিত' কার হাস্য-রচনা?", ["ত্রৈলোক্যনাথ মুখোপাধ্যায়", "শিবরাম", "পরশুরাম", "বঙ্কিম (কমলাকান্ত পাশাপাশি)"], 0, "ডমরুধর চরিত্র ত্রৈলোক্যনাথের সৃষ্টি (কঙ্কাবতীও তাঁর)।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'কঙ্কাবতী' (1892) কার রূপকথা-উপন্যাস?", ["ত্রৈলোক্যনাথ মুখোপাধ্যায়", "দক্ষিণারঞ্জন", "Upendrokishore", "Rabindranath"], 0, "বাংলা কল্পকাহিনির আদি নমুনা 'কঙ্কাবতী'।", "Bengali / বাংলা", "সাহিত্য", 3),

  /* ---------- Hindi / हिन्दी (+8) ---------- */
  Q("'रसज्ञ रंजन' व छायावादी आलोचना से जुड़े आलोचक:", ["रामचंद्र शुक्ल (मुख्य)", "नंददुलारे वाजपेयी (छायावाद के प्रमुख आलोचक)", "हजारी प्रसाद द्विवेदी", "नगेंद्र"], 1, "वाजपेयी ने छायावाद का सैद्धांतिक मूल्यांकन किया ('हिंदी साहित्य: बीसवीं शताब्दी')।", "Hindi / हिन्दी", "आलोचना", 3),
  Q("'काव्य में रहस्यवाद' निबंध किसका है?", ["रामचंद्र शुक्ल", "महादेवी वर्मा", "जयशंकर प्रसाद", "रामकुमार वर्मा"], 0, "शुक्ल जी ने रहस्यवाद पर आलोचनात्मक विचार रखे।", "Hindi / हिन्दी", "आलोचना", 3),
  Q("'हिंदी साहित्य की भूमिका' (1940) के लेखक:", ["हजारी प्रसाद द्विवेदी", "रामचंद्र शुक्ल", "राहुल सांकृत्यायन", "पीतांबर दत्त बड़थवाल"], 0, "द्विवेदी जी की यह कृति साहित्येतिहास की नई दृष्टि देती है।", "Hindi / हिन्दी", "साहित्य इतिहास", 3),
  Q("'दूसरी परंपरा की खोज' किसकी कृति है?", ["नामवर सिंह", "रामविलास शर्मा", "मैनेजर पांडेय", "नगेंद्र"], 0, "नामवर सिंह के आलोचना-निबंधों का संग्रह।", "Hindi / हिन्दी", "आलोचना", 3),
  Q("'निराला की साहित्य साधना' (3 खंड) के लेखक:", ["रामविलास शर्मा", "नामवर सिंह", "दूधनाथ सिंह", "गंगा प्रसाद विमल"], 0, "रामविलास शर्मा की विशाल निराला-जीवनी/आलोचना।", "Hindi / हिन्दी", "आलोचना", 3),
  Q("'आलोचना' पत्रिका के लंबे संपादक:", ["नामवर सिंह", "अज्ञेय", "रघुवीर सहाय", "अशोक वाजपेयी"], 0, "नामवर सिंह ने 'आलोचना' को वैचारिक ऊँचाई दी।", "Hindi / हिन्दी", "आलोचना", 3),
  Q("'कहानी: नई कहानी' आलोचना-ग्रंथ किसका है?", ["नामवर सिंह", "कमलेश्वर", "राजेंद्र यादव", "मोहन राकेश"], 0, "नई कहानी आंदोलन का सैद्धांतिक मूल्यांकन नामवर सिंह ने किया।", "Hindi / हिन्दी", "आलोचना", 3),
  Q("'छायावाद' शब्द के प्रवर्तक आलोचक माने जाते हैं:", ["मुकुटधर पांडेय (1920, 'श्री शारदा' लेख)", "रामचंद्र शुक्ल", "नंददुलारे वाजपेयी", "हजारी प्रसाद द्विवेदी"], 0, "मुकुटधर पांडेय ने 'छायावाद' शब्द का प्रयोग प्रारंभ किया।", "Hindi / हिन्दी", "साहित्य इतिहास", 3),
];
