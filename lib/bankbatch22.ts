/* Apexia · Content Batch 23 — STEP 48. 104 ORIGINAL explained questions
   (13 sections ×8): percentage mastery final, Governors & state legislature,
   Indian deserts & coasts, sound & waves, documents & PDF literacy,
   value education & life skills, services sector & digital India economy. */
import type { BankQ } from "./questionbank";

const Q = (q: string, options: string[], answer: number, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ =>
  ({ q, options, answer, why, subject, topic, source: "Content Batch · Step 48", sourceType: "ORIGINAL", difficulty });

export const batch22Questions: BankQ[] = [
  /* ---------- Mathematics (+8) ---------- */
  Q("40% of 250 is:", ["100", "75", "125", "90"], 0, "0.4 × 250 = 100.", "Mathematics", "Percentage", 1),
  Q("A student scores 72 out of 90. Percent:", ["80%", "72%", "75%", "85%"], 0, "72/90 = 0.8 = 80%.", "Mathematics", "Percentage", 1),
  Q("Price rises from ₹500 to ₹575. Percentage increase:", ["15%", "10%", "20%", "12.5%"], 0, "75/500 × 100 = 15%.", "Mathematics", "Percentage", 2),
  Q("What number is 15% less than 200?", ["170", "185", "160", "175"], 0, "200 − 30 = 170.", "Mathematics", "Percentage", 2),
  Q("If 60% of x = 90, x is:", ["150", "120", "180", "140"], 0, "x = 90 ÷ 0.6 = 150.", "Mathematics", "Percentage", 2),
  Q("Election: winner gets 62% of 5000 votes. Loser's votes (2 candidates, all valid):", ["1900", "3100", "2000", "1800"], 0, "Loser 38% of 5000 = 1900.", "Mathematics", "Percentage", 3),
  Q("Population grows 10% yearly. From 10,000, after 2 years:", ["12,100", "12,000", "11,000", "12,200"], 0, "10000 × 1.1² = 12,100.", "Mathematics", "Percentage", 3),
  Q("A student scores 30% of 300 marks and fails by 15 marks. The pass mark is:", ["105", "90", "120", "95"], 0, "His score = 30% of 300 = 90. Pass mark = 90 + 15 = 105.", "Mathematics", "Percentage", 2),

  /* ---------- Reasoning (+8) ---------- */
  Q("If DOG is coded as GRJ (each letter +3), then CAT is:", ["FDW", "ECV", "DBU", "FDV"], 0, "C→F, A→D, T→W gives FDW.", "Reasoning", "Coding-Decoding", 1),
  Q("Complete series: 5, 11, 23, 47, ?", ["95 (×2+1)", "71", "94", "96"], 0, "Each: ×2+1 → 47×2+1 = 95.", "Reasoning", "Number Series", 3),
  Q("A man is facing West. Turns 45° clockwise thrice. Final direction:", ["North-West (West→NW→North→NE? Step: 45 CW from W = NW, again N, again NE)", "North-East", "North", "South-West"], 1, "West + 135° clockwise: W→NW (45) →N (90) →NE (135). He faces North-East.", "Reasoning", "Direction Sense", 3),
  Q("Statements: Some books are pens. Some pens are costly. Regarding books & costly:", ["Some books are costly not sure", "Some books are costly surely", "No book costly", "All books costly"], 0, "The overlapping pen-group may exclude books — not sure.", "Reasoning", "Syllogism", 3),
  Q("If 15 Aug was Sunday (a year), and Gandhi Jayanti 2 Oct that year fell 48 days later, day:", ["Saturday (48 mod 7 = 6; Sunday+6)", "Friday", "Monday", "Thursday"], 0, "48 days = 6 weeks + 6 days → Saturday.", "Reasoning", "Calendar", 3),
  Q("Odd one: Apple, Mango, Banana, Potato", ["Potato", "Apple", "Mango", "Banana"], 0, "Potato is a vegetable (stem tuber); others are fruits.", "Reasoning", "Odd One Out", 1),
  Q("A clock seen in a mirror shows 4:00. The actual time is:", ["8:00", "7:00", "4:00", "9:00"], 0, "Mirror time + actual time = 12:00, so actual = 12:00 − 4:00 = 8:00.", "Reasoning", "Clock", 3),
  Q("In a row, A is 10th from left, B is 9th from right, and they swap positions; A becomes 15th from left. Total persons:", ["23 (15 + 9 − 1)", "24", "25", "19"], 0, "A now sits at B's old seat = 15th from left & 9th from right → 15+9−1 = 23.", "Reasoning", "Ranking", 3),

  /* ---------- English (+8) ---------- */
  Q("Fill in: One must do ___ duty sincerely.", ["his", "one's", "their viral modern", "my"], 1, "With 'one' as subject, possessive is one's (formal exam key).", "English", "Grammar", 3),
  Q("Choose correct: 'The jury ___ given its verdict.' (acting as one body)", ["has", "have plural idea", "were", "are"], 0, "Collective as a unit takes singular: has given its verdict.", "English", "Subject-Verb Agreement", 3),
  Q("Synonym of 'Rapid' (set-2): 'Swift'", ["Swift", "Gradual", "Lazy", "Silent"], 0, "Swift = fast-moving.", "English", "Synonyms", 1),
  Q("Idiom: 'To burn the midnight oil' means:", ["Waste oil", "Work/study late into night", "Light lamps only", "Be angry"], 1, "Famously used for late-night study.", "English", "Idioms", 1),
  Q("One word: 'A speech made for the first time' —", ["Maiden speech", "Farewell", "Debate", "Lecture"], 0, "Maiden = first (flight, speech, over).", "English", "One Word", 2),
  Q("Fill in: I congratulate you ___ your success.", ["for", "on", "at", "with"], 1, "Congratulate someone ON something.", "English", "Prepositions", 3),
  Q("Passive: 'Someone stole my watch.'", ["My watch is stole.", "My watch was stolen.", "My watch has steal.", "Watch stole by someone."], 1, "Past simple: was stolen (steal-stole-stolen).", "English", "Voice Change", 2),
  Q("Antonym of 'Artificial' is:", ["Natural", "Man-made duplicate word", "Synthetic synonym", "Fake synonym"], 0, "Artificial ↔ natural.", "English", "Antonyms", 1),

  /* ---------- GK & WB Special (+8) ---------- */
  Q("Kolkata's first railway station in the region historically (1854 first train) ran from Howrah to:", ["Hooghly (15 miles)", "Bardhaman", "Serampore only later", "Kharagpur"], 0, "First passenger train Howrah→Hooghly on 15 Aug 1854.", "GK & WB Special", "WB GK", 3),
  Q("Eastern Railway headquarters is at:", ["Kolkata (Fairlie Place)", "Howrah station building", "New Delhi", "Gorakhpur NE Rly"], 0, "ER HQ at Fairlie Place, Kolkata.", "GK & WB Special", "WB GK", 3),
  Q("South Eastern Railway headquarters:", ["Kolkata (Garden Reach)", " Kharagpur division only", "Bhubaneswar ECoR", "Ranchi"], 0, "SER HQ at Garden Reach, Kolkata.", "GK & WB Special", "WB GK", 3),
  Q("Metro Railway Kolkata (zone) is:", ["India's first metro & a separate railway zone", "Part of ER only since start claim", "Private metro", "Only tram"], 0, "Kolkata Metro (1984) became the 17th zone of Indian Railways.", "GK & WB Special", "WB GK", 3),
  Q("The 'Sealdah' station name is associated with Kolkata's:", ["One of India's busiest suburban terminals", "Only goods yard", "Airport link", "Tram depot"], 0, "Sealdah serves lakhs of daily suburban passengers.", "GK & WB Special", "WB GK", 2),
  Q("Howrah Junction is famous as:", ["Among India's largest & oldest station complexes", "Small halt", "Only metro station", "Hill station"], 0, "23 platforms (among the biggest) across the Hooghly.", "GK & WB Special", "WB GK", 3),
  Q("'Bandel' is famous for:", ["Bandel Church (1599, among Bengal's oldest churches)", "Only rail factory", "Tea", "Port"], 0, "Portuguese-era Bandel Church (Basilica) in Hooghly district.", "GK & WB Special", "WB Culture", 3),
  Q("Chinsurah & Chandannagar carry heritage of:", ["Dutch & French colonial pasts respectively", "Only British", "Portuguese only both", "Danish Serampore pair note"], 0, "Chinsurah-Dutch, Chandannagar-French (Serampore was Danish).", "GK & WB Special", "History GK", 3),

  /* ---------- History (+8) ---------- */
  Q("The 'Wood's Despatch' (1854) is called:", ["Magna Carta of English education in India", "Only a postal order", "Army rule", "Press act"], 0, "It shaped universities & school education structure.", "History", "Modern India", 3),
  Q("Universities of Calcutta, Bombay & Madras were founded in:", ["1857", "1854", "1882", "1904"], 0, "Following Wood's Despatch, all three in 1857.", "History", "Modern India", 2),
  Q("Hunter Commission (1882) focused on:", ["Primary & secondary education", "Only universities", "Only female infanticide", "Tax"], 0, "It stressed primary education & gradual state withdrawal from college management.", "History", "Modern India", 3),
  Q("The 'Wardha Scheme' (1937) of basic education was propounded by:", ["Mahatma Gandhi", "Jawaharlal Nehru", "Dr. Zakir Husain", "Rabindranath Tagore"], 0, "Gandhi proposed craft-centred Nai Talim; the Zakir Husain Committee then gave it detailed shape.", "History", "Education", 3),
  Q("Sargent Plan (1944) was about:", ["Post-war educational development", "Military", "Railways", "Census"], 0, "A long-term education expansion blueprint.", "History", "Education", 3),
  Q("Among the first Indian women doctors of western medicine (1886), the Calcutta-linked name is:", ["Kadambini Ganguly", "Sarojini Naidu", "Annie Besant", "Kasturba Gandhi"], 0, "Kadambini Ganguly of Calcutta Medical College was a pioneer woman doctor (Anandi Gopal Joshi qualified in the USA the same era).", "History", "Modern India", 3),
  Q("Bethune School (1849), Kolkata was founded for:", ["Girls' education (John Elliot Drinkwater Bethune, with Vidyasagar support)", "Only boys", "Only teachers", "Only widows home"], 0, "Bethune College grew from it — among Asia's oldest women's colleges.", "History", "Modern India", 3),
  Q("The Sanskrit College (1824) had Vidyasagar as:", ["Principal (1851)", "Student only", "Founder", "Inspector"], 0, "As principal he reformed Sanskrit learning & opened doors wider.", "History", "Modern India", 3),

  /* ---------- Indian Polity (+8) ---------- */
  Q("State Legislature can have:", ["Only Assembly", "Assembly + Council in some states (bicameral)", "Only Council", "No assembly"], 1, "Few states (e.g. UP, Bihar, Karnataka, Maharashtra, AP, Telangana) have Councils; WB abolished its Council in 1969.", "Indian Polity", "State Legislature", 3),
  Q("Legislative Council (Vidhan Parishad) members serve:", ["5 years", "6 years (1/3 retire every 2 years)", "4 years", "Permanent"], 1, "It is a permanent House like Rajya Sabha.", "Indian Polity", "State Legislature", 2),
  Q("Minimum age for Legislative Assembly:", ["25 years", "21", "30", "18"], 0, "MLA 25; MLC 30; Panchayat contest 21.", "Indian Polity", "State Legislature", 2),
  Q("Governor's address to state legislature happens:", ["Any day", "First session after election & first session each year", "Only budget eve", "Only emergency"], 1, "Like President's address (Art 176).", "Indian Polity", "Governor", 3),
  Q("State Council of Ministers is responsible to:", ["Governor", "State Legislative Assembly", "Rajya Sabha", "President"], 1, "Collective responsibility to the Vidhan Sabha (Art 164).", "Indian Polity", "State Government", 2),
  Q("Chief Minister is appointed by:", ["Governor", "President", "Assembly speaker", "High Court"], 0, "Governor appoints; majority-leader convention rules.", "Indian Polity", "State Government", 1),
  Q("A state bill reserved by Governor goes to:", ["Supreme Court", "President for consideration (Art 201)", "Rajya Sabha", "Speaker"], 1, "President may assent/withhold/direct return via Governor.", "Indian Polity", "Governor", 3),
  Q("Advocate General of a state is appointed by:", ["Governor", "Chief Minister alone", "CJI", "AG of India"], 0, "State's chief law officer (Art 165), appointed by the Governor.", "Indian Polity", "State Government", 3),

  /* ---------- Geography (+8) ---------- */
  Q("The Thar Desert is spread mainly over:", ["Rajasthan (also Gujarat/Haryana/Punjab parts, into Pakistan)", "Only Gujarat", "Only Punjab", "Bengal"], 0, "The Great Indian Desert centres on western Rajasthan.", "Geography", "Physical", 1),
  Q("'Luni' is the main river of:", ["Thar region (ends in Rann marshes)", "Bengal delta", "Deccan east", "Kashmir"], 0, "The saltish Luni drains the desert towards the Rann.", "Geography", "Rivers", 3),
  Q("India's longest coastline among states belongs to:", ["Gujarat", "Andhra", "Tamil Nadu", "Maharashtra"], 0, "Gujarat's indented coast (incl. Kutch/Saurashtra) is longest.", "Geography", "Coasts", 2),
  Q("'Konkan coast' runs along:", ["Maharashtra-Goa (to Karnataka start)", "Odisha-WB", "Tamil Nadu", "Gujarat"], 0, "Western coast: Konkan (MH-Goa), Kanara (KA), Malabar (Kerala).", "Geography", "Coasts", 2),
  Q("'Coromandel coast' is the eastern coast of:", ["Tamil Nadu-Andhra side", "Odisha only north part name Northern Circars", "Kerala", "Bengal"], 0, "South-eastern coast facing Bay of Bengal.", "Geography", "Coasts", 2),
  Q("India's coastline length (commonly cited approx, incl. islands) is:", ["7,516.6 km", "5,000 km", "11,000 km exactly old fake", "6,100 mainland only answer pair"], 0, "Mainland ~6,100 km; with islands ~7,516.6 km (newer surveys revise figures; exam standard is 7,516.6).", "Geography", "Coasts", 3),
  Q("The 'Nine Degree Channel' separates:", ["Minicoy from Lakshadweep main group", "India-Sri Lanka (Palk)", "Andaman-Nicobar (Ten Degree)", "Kutch mainland"], 0, "Ten Degree Channel separates Andaman & Nicobar groups.", "Geography", "Islands", 3),
  Q("Palk Strait lies between:", ["India & Sri Lanka", "India & Maldives", "India & Myanmar", "Andaman & Nicobar"], 0, "Adam's Bridge/Ram Setu shoals lie in this region.", "Geography", "Islands", 1),

  /* ---------- General Science (+8) ---------- */
  Q("Sound waves are:", ["Transverse only in air", "Longitudinal (compressions & rarefactions)", "Electromagnetic", "Only in solids"], 1, "Sound travels as pressure waves needing a medium.", "General Science", "Physics", 2),
  Q("The speed of sound is maximum in:", ["Air", "Water", "Steel (solids)", "Vacuum"], 2, "Solids > liquids > gases (steel ~5,000+ m/s).", "General Science", "Physics", 2),
  Q("Audible range for humans:", ["20 Hz to 20,000 Hz", "0-20 Hz", "Above 20 kHz", "Only 100 Hz"], 0, "Below infrasonic, above ultrasonic.", "General Science", "Physics", 2),
  Q("Elephants communicate largely with:", ["Ultrasound", "Infrasound (very low frequency)", "Echo only", "Radio"], 1, "Low rumbles travel far through ground/air.", "General Science", "Physics", 3),
  Q("Bats navigate using:", ["Infrasound", "Ultrasonic echolocation", "Magnetism only", "Smell only"], 1, "They emit ultrasound & read returning echoes.", "General Science", "Physics", 2),
  Q("The 'decibel' measures:", ["Pitch", "Loudness/intensity level of sound", "Speed", "Echo time"], 1, "dB scale; prolonged >85 dB can harm hearing.", "General Science", "Physics", 2),
  Q("SONAR is used to find:", ["Stars", "Underwater objects & sea depth", "Earthquakes centre", "Wind speed"], 1, "Ships use sound pulses (also navies/fishing).", "General Science", "Physics", 2),
  Q("When sound travels from air to water, mainly:", ["It stops", "Speed increases (waves transmit)", "Only reflects fully", "Frequency becomes zero"], 1, "Frequency stays; speed & wavelength grow in water.", "General Science", "Physics", 3),

  /* ---------- Computer Basics (+8) ---------- */
  Q("'PDF' is popular because:", ["Only editable", "Looks same everywhere & easy to share/print", "Only for photos", "Runs programs"], 1, "Portable Document Format preserves layout (Adobe origin).", "Computer Basics", "Fundamentals", 1),
  Q("To edit a scanned paper document, you need:", ["Only printer", "OCR (text recognition) software", "Only camera", "Only PDF viewer"], 1, "OCR converts image-text into editable text.", "Computer Basics", "Technology", 3),
  Q("'Compressing' a file (ZIP) does:", ["Deletes content", "Reduces size for storage/sharing", "Adds pages", "Changes language"], 1, "ZIP archives squeeze one/many files together.", "Computer Basics", "Fundamentals", 2),
  Q("A 'folder/directory' is used to:", ["Store electricity", "Organise files in groups", "Only hide virus", "Print"], 1, "Folders keep related documents together.", "Computer Basics", "Fundamentals", 1),
  Q("'File extension' (.pdf, .jpg) tells:", ["File size", "File type/format", "Owner name", "Date only"], 1, "It hints which app opens the file.", "Computer Basics", "Fundamentals", 1),
  Q("Safest way to read an exam notice PDF from an unknown link:", ["Download anything fast", "Verify the source site (official board) & scan before opening", "Forward to all", "Pay fee first"], 1, "Fake notice PDFs are a known scam route.", "Computer Basics", "Cyber Safety", 2),
  Q("'Print preview' helps:", ["Only colour change", "See pages before printing — save paper/ink", "Only zoom", "Only email"], 1, "Check margins & pages before hitting Print.", "Computer Basics", "Software", 1),
  Q("Saving a webpage as PDF is useful for:", ["Only offline games", "Keeping notices/forms readable offline", "Editing bank data", "Faster net"], 1, "Students archive admit cards & notices safely.", "Computer Basics", "Internet", 2),

  /* ---------- Child Pedagogy (TET) (+8) ---------- */
  Q("Values education in school mainly develops:", ["Only exam marks", "Honesty, empathy, responsibility & respect", "Only discipline fear", "Only competitions"], 1, "Character grows through practice & role-models, not lectures alone.", "Child Pedagogy (TET)", "Value Education", 1),
  Q("'Life skills' (WHO list) includes:", ["Only maths tricks", "Decision-making, communication, coping with stress/emotions", "Only sports", "Only computers"], 1, "Ten core life skills prepare adolescents for real life.", "Child Pedagogy (TET)", "Value Education", 2),
  Q("Empathy means:", ["Only sympathy words", "Understanding & sharing another's feelings", "Only pity", "Only helping toppers"], 1, "Empathy builds inclusive classrooms.", "Child Pedagogy (TET)", "Value Education", 2),
  Q("A teacher modelling honesty (admitting own mistake) teaches:", ["Weakness", "Values by example — strongest method", "Only timepass", "Fear"], 1, "Children copy conduct more than slogans.", "Child Pedagogy (TET)", "Value Education", 1),
  Q("Gender sensitivity in class means:", ["Only girls favoured", "Equal respect, chances & language for all genders", "Separate everything", "Only boys favoured"], 1, "Textbook examples & teacher talk must avoid stereotypes.", "Child Pedagogy (TET)", "Inclusive Education", 2),
  Q("Environmental values are best built by:", ["Only posters", "Real actions — cleanliness drives, tree care, water saving", "Only annual day", "Only exams"], 1, "Habits form through repeated school practice.", "Child Pedagogy (TET)", "Value Education", 2),
  Q("'Peace education' aims at:", ["Only silence", "Conflict resolution, tolerance & cooperation", "Only history dates", "Only yoga"], 1, "UNESCO-linked value for harmonious living.", "Child Pedagogy (TET)", "Value Education", 3),
  Q("Constitutional values for children include:", ["Only obedience", "Justice, liberty, equality, fraternity (Preamble spirit)", "Only voting", "Only flag day"], 1, "Morning-assembly pledge connects children to these ideals.", "Child Pedagogy (TET)", "Value Education", 2),

  /* ---------- Indian Economy (+8) ---------- */
  Q("India's economy is the world's (recent ranking by nominal GDP):", ["Largest 5 group (top-five economies)", "Only top 20", "Second only", "Not ranked"], 0, "India stands among the top-5 largest economies (IMF listings, recent years).", "Indian Economy", "Overview", 2),
  Q("'Services sector' contributes roughly to India's GVA:", ["Over half (largest share)", "Only 10%", "Equal thirds always", "Quarter"], 0, "Services lead (IT, finance, trade, transport), agriculture employs most people.", "Indian Economy", "Sectors", 2),
  Q("'Digital India' programme pillars include:", ["Only apps", "Digital infrastructure, governance on demand, digital empowerment", "Only mobiles sale", "Only Aadhaar"], 1, "Launched 2015 to transform service delivery.", "Indian Economy", "Technology", 2),
  Q("'BHIM app' is based on:", ["Only cards", "UPI payments", "Only cash", "Only cheques"], 1, "Government-promoted UPI app (2016).", "Indian Economy", "Banking", 2),
  Q("'DigiLocker' provides:", ["Only photos", "Official digital documents (certificates, licences) accepted as valid", "Only chats", "Only marksheets fake"], 1, "Issued docs in DigiLocker are legally valid copies.", "Indian Economy", "Technology", 2),
  Q("'GeM portal' is for:", ["Only gems trade", "Government e-Marketplace procurement", "Only jobs", "Only exams"], 1, "Departments buy goods/services transparently online.", "Indian Economy", "Governance", 3),
  Q("'UMANG app' gives:", ["Only games", "Many government services on one mobile platform", "Only railway tickets (IRCTC separate)", "Only banking"], 1, "Unified Mobile Application for New-age Governance.", "Indian Economy", "Technology", 3),
  Q("'Aadhaar-enabled Payment System (AePS)' uses:", ["Only password", "Fingerprint biometrics at micro-ATMs/business correspondents", "Only cheque", "Only card PIN"], 1, "Banking reaches villages via BC agents.", "Indian Economy", "Banking", 3),

  /* ---------- Bengali / বাংলা (+8) ---------- */
  Q("'মহেশ' ও 'অভাগীর স্বর্গ' গল্প কার?", ["শরৎচন্দ্র চট্টোপাধ্যায়", "মানিক", "তারাশঙ্কর", "বিভূতিভূষণ"], 0, "গফুর ও তার বলদ মহেশের কাহিনি পাঠকের চোখে জল আনে।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'বামুনের মেয়ে' ও 'বিন্দুর ছেলে' কার গল্প?", ["শরৎচন্দ্র", "Rabindranath", "শরদিন্দু", "প্রভাতকুমার মুখোপাধ্যায়"], 0, "শরৎচন্দ্রের মানবিক ছোটগল্পসমূহ।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'কাবুলিওয়ালা' গল্পের লেখক:", ["Rabindranath Tagore", "শরৎচন্দ্র", "সুনীল", "শীর্ষেন্দু"], 0, "মিনি ও রহমতের পিতৃস্নেহের অনন্য গল্প।", "Bengali / বাংলা", "সাহিত্য", 1),
  Q("'পোস্টমাস্টার' গল্পে রতনের কথা কার রচনা?", ["Rabindranath Tagore", "শরৎচন্দ্র", "তারাশঙ্কর", "মানিক"], 0, "Rabindranath-এর ছোটগল্পের শ্রেষ্ঠ নমুনাগুলির একটি।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'ছুটি' গল্পের ফটিক চরিত্র কার সৃষ্টি?", ["Rabindranath Tagore", "বিভূতিভূষণ", "শরৎচন্দ্র", "মানিক"], 0, "কিশোর ফটিকের করুণ কাহিনি 'ছুটি'।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'অপরিচিতা' গল্প কার?", ["Rabindranath Tagore", "শরৎচন্দ্র", "জ্যোতিরিন্দ্রনাথ", "প্রভাতকুমার"], 0, "কল্যাণীর আত্মমর্যাদার গল্প 'অপরিচিতা'।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'তারাশঙ্করের 'কবি' উপন্যাসের কেন্দ্রীয় চরিত্র:", ["নিতাই কবিয়াল", "হাঁসুলী বাঁকের কর্তা বংশী", "দেবু পণ্ডিত গণদেবতার", "শশী ডাক্তার"], 0, "'কবি' (1944) উপন্যাসে নিতাই কবিয়ালের জীবনসংগ্রাম।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'ধাত্রীদেবী' ও 'কালিন্দী' কার উপন্যাস?", ["তারাশঙ্কর বন্দ্যোপাধ্যায়", "মানিক", "শরৎচন্দ্র", "বিভূতিভূষণ"], 0, "দুটোই তারাশঙ্করের প্রসিদ্ধ উপন্যাস।", "Bengali / বাংলা", "সাহিত্য", 3),

  /* ---------- Hindi / हिन्दी (+8) ---------- */
  Q("'पंच परमेश्वर' कहानी के लेखक:", ["प्रेमचंद", "जयशंकर प्रसाद", "सुदर्शन", "विश्वंभरनाथ शर्मा कौशिक"], 0, "जुम्मन शेख व अलगू चौधरी की न्याय-कथा प्रेमचंद की है।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("'ईदगाह' कहानी का बाल-पात्र:", ["हामिद", "अलगू", "जुम्मन", "धनिया"], 0, "हामिद का चिमटा हिंदी कहानी का अमर प्रतीक है।", "Hindi / हिन्दी", "साहित्य", 1),
  Q("'नमक का दारोगा' कहानी के लेखक:", ["प्रेमचंद", "सुदर्शन", "कौशिक", "गुलाबराय"], 0, "वंशीधर की ईमानदारी की कथा प्रेमचंद की है।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("'बड़े घर की बेटी' व 'पूस की रात' किसकी कहानियाँ हैं?", ["प्रेमचंद", "प्रसाद", "जैनेंद्र", "अज्ञेय"], 0, "हल्कू की ठंड-रात 'पूस की रात' प्रेमचंद की मार्मिक कहानी है।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("'कफ़न' कहानी के पात्र घीसू-माधव किस वर्ग से हैं?", ["गरीब मज़दूर (प्रेमचंद की क्रूर यथार्थ कहानी)", "जमींदार", "व्यापारी", "सिपाही"], 0, "'कफ़न' (1936) प्रेमचंद की अंतिम व विवादित महान कहानी है।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'उसने कहा था' (1915) कहानी के लेखक:", ["चंद्रधर शर्मा 'गुलेरी'", "प्रेमचंद", "प्रसाद", "सुदर्शन"], 0, "लहना सिंह की यह कहानी हिंदी की प्रथम आधुनिक कहानियों में गिनी जाती है।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'आकाशदीप' कहानी-संग्रह किसका है?", ["जयशंकर प्रसाद", "प्रेमचंद", "जैनेंद्र", "अज्ञेय"], 0, "प्रसाद की कहानियाँ: आकाशदीप, आँधी, इंद्रजाल।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'शेखर' व 'नदी के द्वीप' ख्याति वाले अज्ञेय का पूरा नाम:", ["सच्चिदानंद हीरानंद वात्स्यायन 'अज्ञेय'", "केवल अज्ञेय उपनाम अपरिचित", "हरिवंश राय", "रामविलास शर्मा"], 0, "अज्ञेय प्रयोगवाद के प्रवर्तक कवि-कथाकार हैं।", "Hindi / हिन्दी", "साहित्य", 3),
];
