// Apexia Step 95 — Content Batch 69: digit-reversal numbers / variable ordering / phrasal verbs / Sundarbans deep / Swadeshi Bengal / writ scenarios / light-sound apps / G20-BRICS-SCO / homework design / UPI fraud scenarios / GST ITC practice / Sharadindu historical / Hindi ras theory. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch68Questions: BankQ[] = [
// ── Two-Digit Number Problems ──
Q("A two-digit number's digits sum to 9; reversing increases number by 27. Number?", ["36", "45", "27", "54"], 0, "Difference 27 means digit difference 3; digits 3 & 6; smaller number 36 (reversed 63).", "Maths", "Digit Numbers", 2),
Q("Reversing digits increases a number by 9×(difference of digits). Digits differ by 2 → increase:", ["9", "18", "20", "11"], 1, "(10b+a)−(10a+b) = 9(b−a).", "Maths", "Digit Numbers", 2),
Q("A number is 4 times the sum of its digits, and its digits sum to 12. The number is:", ["36", "48", "24", "60"], 1, "48 = 4 × (4+8) and 4+8 = 12.", "Maths", "Digit Numbers", 3),
Q("Product of digits 24, sum 10. Number could be (tens smaller):", ["46", "64 first if tens bigger", "38 sum 11", "46 (4×6=24, 4+6=10)"], 0, "Digit pair 4 & 6.", "Maths", "Digit Numbers", 2),
Q("A two-digit number is 7 times its unit digit, and its digits sum to 8. Its tens digit is:", ["2", "3", "5", "7"], 1, "Number 35: 35 = 7×5 and 3+5 = 8.", "Maths", "Digit Numbers", 3),
Q("Sum of 3 consecutive numbers is 51. Middle?", ["16", "17", "18", "15"], 1, "Middle = average = 17.", "Maths", "Digit Numbers", 1),
Q("Three consecutive odd numbers sum 63. Largest?", ["19", "21", "23", "25 middle 21 largest 23"], 2, "19+21+23 = 63.", "Maths", "Digit Numbers", 2),
Q("A fraction's denominator is 3 more than its numerator. Subtracting 1 from the numerator makes it 1/3. The fraction is:", ["2/5", "3/6", "4/7", "1/4"], 1, "3/6 checks out: (3−1)/6 = 2/6 = 1/3.", "Maths", "Digit Numbers", 3),

// ── Variable Ordering Puzzles ──
Q("P > Q, Q < R, S > P. Tallest cannot be decided between:", ["S and R (no S-R link)", "P Q", "Q S (S>P>Q so S>Q)", "All fixed"], 0, "Two chains merge at P-Q only; S vs R unknown.", "Reasoning (বুদ্ধিমত্তা)", "Ordering Puzzles", 3),
Q("Four friends finish a race: D finishes first, B finishes immediately after D, A finishes immediately after B, and C finishes last. The order is:", ["D-B-A-C", "D-A-B-C", "A-D-B-C", "B-D-A-C"], 0, "Chain the immediate clues: D → B → A, with C last.", "Reasoning (বুদ্ধিমত্তা)", "Ordering Puzzles", 2),
Q("Five runners: J beats K, L beats J, M beats N but loses to K. Winner?", ["L (L>J>K>M>N)", "M", "K", "J"], 0, "Full chain L>J>K>M>N.", "Reasoning (বুদ্ধিমত্তা)", "Ordering Puzzles", 2),
Q("Weights: Iron heavier than cotton bale? Trick quantity puzzle: 1 kg iron vs 1 kg cotton:", ["Iron heavier", "Equal weight (1 kg both)", "Cotton heavier", "Volume same too"], 1, "Mass equal; volume differs.", "Reasoning (বুদ্ধিমত্তা)", "Ordering Puzzles", 1),
Q("A is taller than B but shorter than C; D shorter than B. Shortest?", ["D", "B", "A", "C"], 0, "C>A>B>D.", "Reasoning (বুদ্ধিমত্তা)", "Ordering Puzzles", 1),
Q("Marks: X scored less than Y, more than Z; W scored most. Second position?", ["Y", "X", "Z", "Cannot from W most & Y>X>Z: second = Y"], 0, "W>Y>X>Z.", "Reasoning (বুদ্ধিমত্তা)", "Ordering Puzzles", 2),
Q("Age: Grandfather oldest, baby youngest, mother younger than father but older than teen son. Middle of 5 (gf, father, mother, son, baby):", ["Mother (3rd)", "Father 2nd", "Son 4th", "Mother is middle (position 3)"], 0, "Order GF>F>M>S>B.", "Reasoning (বুদ্ধিমত্তা)", "Ordering Puzzles", 2),
Q("Puzzle method golden rule:", ["Start anywhere randomly", "Combine all clues into one chain & mark unknowns separately", "Assume missing links", "Answer tallest first always S"], 1, "Chain-building with unknowns flagged.", "Reasoning (বুদ্ধিমত্তা)", "Ordering Puzzles", 1),

// ── Phrasal Verbs Advanced ──
Q("'Put off' the meeting means:", ["Conduct", "Postpone", "Cancel forever call off pair", "Attend"], 1, "Put off = delay; call off = cancel.", "English", "Phrasal Verbs", 1),
Q("'Bring up' a child means:", ["Lift", "Raise/rear", "Mention both meanings: bring up topic = mention; child = raise", "Raise (also mention sense)"], 2, "Two exam senses of bring up.", "English", "Phrasal Verbs", 2),
Q("'Look into' the matter means:", ["See inside", "Investigate", "Ignore look over glance pair", "Search person look for"], 1, "Police look into case.", "English", "Phrasal Verbs", 1),
Q("'Turn down' an offer:", ["Reject", "Accept", "Reduce volume only devices", "Reject (volume sense also)"], 0, "Turn down = refuse/lower.", "English", "Phrasal Verbs", 1),
Q("'Run out of' money means:", ["Earn lot", "Exhaust supply", "Run shop", "Invest"], 1, "We ran out of petrol.", "English", "Phrasal Verbs", 1),
Q("'Get over' an illness:", ["Climb", "Recover from", "Avoid", "Understand news shock both recovery sense"], 1, "Get over = recover/surmount.", "English", "Phrasal Verbs", 2),
Q("'Come across' an old friend:", ["Criticise", "Meet/find by chance", "Cross road", "Follow"], 1, "Chance encounter.", "English", "Phrasal Verbs", 1),
Q("'Break down' of talks/machine:", ["Succeed", "Fail/collapse (machine stops, talks fail, person cries)", "Speed up", "Divide sums break down data analyse sense"], 1, "Multiple contextual senses.", "English", "Phrasal Verbs", 2),

// ── Sundarbans Deep ──
Q("Bonbibi is worshipped in Sundarbans as:", ["River goddess only Ganga merge", "Protector from tigers (Bonbibi, mother of forest, Hindu-Muslim shared faith)", "Sea pirate saint", "Rain god"], 1, "Bonbibi's Johuranama — syncretic Sundarbans soul.", "West Bengal GK", "Sundarbans", 2),
Q("Sundarbans mangrove hero species 'Sundari' tree gives region its likely name; other key mangroves:", ["Pine, deodar", "Gewa, Goran, Keora", "Sal only dry", "Teak plantation"], 1, "Salt-tolerant pneumatophore roots (breathing roots).", "West Bengal GK", "Sundarbans", 1),
Q("Mouals of Sundarbans collect:", ["Tea", "Wild honey (risking tiger attacks, April season)", "Silk cocoons", "Betel nut plantations"], 1, "Mouali honey hunters with Bonbibi prayers.", "West Bengal GK", "Sundarbans", 2),
Q("Sundarbans tiger adaptation special:", ["No swimming", "Swims across tidal channels & tolerates brackish water", "Smaller than mouse", "Vegetarian"], 1, "Man-eater risk shaped forest culture.", "West Bengal GK", "Sundarbans", 2),
Q("Biggest climate threat to Sundarbans islands (Lohachara, Ghoramara erosion):", ["Snowfall", "Sea-level rise & cyclones (Aila 2009, Amphan 2020)", "Earthquake daily", "Locust"], 1, "Climate refugees of delta.", "West Bengal GK", "Sundarbans", 1),
Q("Sajnekhali, Sudhanyakhali & Dobanki (canopy walk) are:", ["Tea gardens", "Sundarban tourist watchtowers/zones", "Ports", "Temples only"], 1, "Dobanki canopy walk star attraction.", "West Bengal GK", "Sundarbans", 2),
Q("Sundarban Affairs & development: 'Sundarbans Day' link with afforestation of:", ["Pine", "Mangrove plantation drives (crores of mangroves post-Amphan pledges)", "Eucalyptus water guzzler in delta bad", "Only orchards"], 1, "Mangrove is natural cyclone shield.", "West Bengal GK", "Sundarbans", 3),
Q("Matla, Ichhamati, Raimangal rivers lace which landscape:", ["Dooars", "Sundarbans tidal delta", "Rarh plateau", "Hills"], 1, "Tidal creeks called khals.", "West Bengal GK", "Sundarbans", 1),

// ── Swadeshi Movement in Bengal ──
Q("Swadeshi Day/Partition of Bengal effective date 1905:", ["16 October (Rakhi Bandhan by Tagore)", "19 July announcement Curzon", "15 Aug", "25 Dec"], 0, "Arandhan (no cooking) & rakhi unity protest.", "History (ভারতের ইতিহাস)", "Swadeshi Movement", 1),
Q("'Vande Mataram' as movement slogan came from Bankim's novel:", ["Anandamath (Sanyasi rebellion backdrop)", "Devi Chaudhurani", "Rajani", "Kapalkundala"], 0, "Song became nation's war-cry.", "History (ভারতের ইতিহাস)", "Swadeshi Movement", 1),
Q("Swadeshi enterprise: Bengal Chemicals founded by:", ["P.C. Ray (Prafulla Chandra Ray)", "J.C. Bose science only", "Ashutosh", "C.R. Das lawyer"], 0, "Acharya P.C. Ray — swadeshi industry icon.", "History (ভারতের ইতিহাস)", "Swadeshi Movement", 2),
Q("National Council of Education (1906) led to which institutions?", ["Jadavpur (Bengal Technical Institute) lineage", "Presidency", "Calcutta University new", "Only schools villages one"], 0, "National education stream of swadeshi.", "History (ভারতের ইতিহাস)", "Swadeshi Movement", 2),
Q("Anti-circular society & 'Dawn Society' of Satish Chandra Mukherjee promoted:", ["Only gym", "National education & swadeshi goods", "British jobs drive", "Imports"], 1, "Dawn magazine & Bhagabat Chatuspathi roots.", "History (ভারতের ইতিহাস)", "Swadeshi Movement", 3),
Q("Swadeshi movement faded by 1908 mainly due:", ["Partition annulled 1905 reverse no 1911", "Repression, Surat split & leader arrests (Tilak jailed 1908)", "Gandhi ended it call 1920 later", "All demands won"], 1, "Shifted into revolutionary terrorism phase.", "History (ভারতের ইতিহাস)", "Swadeshi Movement", 2),
Q("Carlisle Circular threatened students joining politics with:", ["Scholarship/aid withdrawal & rustication (anti-circular protests, Anti-Circular Society)", "Only fine 1 rupee", "Promotion", "Nothing"], 0, "Chief Secretary Carlyle/R.W. Carlyle circular 1905.", "History (ভারতের ইতিহাস)", "Swadeshi Movement", 3),
Q("Bipin Chandra Pal, Tilak & Lajpat Rai trio is famed as:", ["Lal-Bal-Pal (Garam Dal)", "Moderates", "Trimurti Congress official body", "Only Bengal trio Pal Bengal link"], 0, "Assertive nationalism's trinity.", "History (ভারতের ইতিহাস)", "Swadeshi Movement", 1),

// ── Writ Jurisdiction Scenarios ──
Q("A person illegally detained by police — writ to seek release:", ["Mandamus", "Habeas Corpus", "Quo warranto", "Certiorari records"], 1, "'Produce the body' — Art 32/226.", "Polity (সংবিধান)", "Writs Scenarios", 1),
Q("Lower court passed order beyond jurisdiction — higher court quashes by:", ["Prohibition is before order; after order remedy is", "Certiorari", "Habeas", "Quo warranto office"], 1, "Certiorari quashes; prohibition prevents beforehand.", "Polity (সংবিধান)", "Writs Scenarios", 2),
Q("Public officer refusing statutory duty (admit eligible student) — writ:", ["Mandamus (command to perform duty)", "Certiorari", "Habeas", "Quo"], 0, "'We command' meaning.", "Polity (সংবিধান)", "Writs Scenarios", 1),
Q("A person illegally holding a public office — questioned by:", ["Quo Warranto ('by what authority')", "Mandamus", "Habeas", "Prohibition"], 0, "Usurper of office writ.", "Polity (সংবিধান)", "Writs Scenarios", 2),
Q("Tribunal about to hear a case it has no power over — stop it in advance by:", ["Certiorari after", "Prohibition", "Habeas", "Mandamus positive do opposite (prohibition forbids)"], 1, "Prohibition is preventive.", "Polity (সংবিধান)", "Writs Scenarios", 2),
Q("Art 32 called 'heart & soul' of Constitution by:", ["Nehru", "B.R. Ambedkar", "Patel", "Rajendra"], 1, "Moving SC directly for FR.", "Polity (সংবিধান)", "Writs Scenarios", 1),
Q("High Court writ power Art 226 is wider than SC Art 32 because HC can issue writs:", ["Only FR", "For FR & 'for any other purpose' (legal rights)", "Only tax", "No difference"], 1, "226 broader subject-wise; 32 itself an FR though.", "Polity (সংবিধান)", "Writs Scenarios", 3),
Q("PIL letter to judge treated as writ called jurisdiction:", ["Epistolary jurisdiction (postcard PIL)", "Original suit", "Appeal", "Review only"], 0, "S.P. Gupta/Hussainara era innovation.", "Polity (সংবিধান)", "Writs Scenarios", 3),

// ── Light & Sound Applications ──
Q("Periscope in submarines uses:", ["Only lenses magnify", "Two mirrors (or prisms) at 45° reflection", "Sound", "Laser always"], 1, "See above surface from below.", "Science (বিজ্ঞান)", "Light & Sound Apps", 1),
Q("Doctors' head mirror & dentist mirror type for image:", ["Convex (small image wide)? Dentist uses concave to magnify teeth", "Concave (magnified erect when close)", "Plane only always", "Cylindrical"], 1, "Concave mirror close-range magnification.", "Science (বিজ্ঞান)", "Light & Sound Apps", 2),
Q("Car rear-view mirror is convex because:", ["Magnifies", "Wider field & erect diminished image (warning objects closer than appear)", "Cheaper", "No image plane"], 1, "Safety trade-off image size.", "Science (বিজ্ঞান)", "Light & Sound Apps", 2),
Q("Ultrasound scanning in pregnancy uses sound above:", ["20 Hz infrasonic", "20,000 Hz ultrasonic", "Audible music", "Radio"], 1, "Non-ionising safe imaging.", "Science (বিজ্ঞান)", "Light & Sound Apps", 1),
Q("Optical fibres in endoscopy/internet work on:", ["Refraction out loss", "Total internal reflection", "Dispersion rainbow main", "Diffraction"], 1, "Light trapped in core.", "Science (বিজ্ঞান)", "Light & Sound Apps", 2),
Q("Echo used to find shipwrecks/depth (SONAR) measures:", ["Light time", "Time of ultrasonic echo return (d = vt/2)", "Temperature", "Salt colour"], 1, "Half distance for return trip.", "Science (বিজ্ঞান)", "Light & Sound Apps", 2),
Q("Rainbow forms by sun + rain due combined:", ["Only reflection lake", "Dispersion, refraction & internal reflection in droplets", "Shadow earth", "Lens clouds"], 1, "Sun behind observer, rain ahead.", "Science (বিজ্ঞান)", "Light & Sound Apps", 2),
Q("Stethoscope works on principle of:", ["Echo in tubes multiple reflection of sound", "Electric amplifier always basic model", "Magnet", "Light"], 0, "Chest sounds guided to ears.", "Science (বিজ্ঞান)", "Light & Sound Apps", 3),

// ── India & World Blocs ──
Q("G20 Summit 2023 under India's presidency held at:", ["New Delhi (Bharat Mandapam)", "Mumbai", "Jaipur visitors only side", "Goa"], 0, "'Vasudhaiva Kutumbakam' theme; African Union joined G20.", "General Knowledge", "World Blocs", 1),
Q("BRICS founding members (2009 summit) were:", ["Brazil, Russia, India, China (S. Africa joined 2010 making S)", "Only Asia", "EU states", "BRIC then"], 0, "Expansion 2024 added Egypt, Ethiopia, Iran, UAE (Indonesia full 2025 line).", "General Knowledge", "World Blocs", 2),
Q("SCO (Shanghai Cooperation Organisation) — India became full member:", ["2017 (Astana, with Pakistan)", "2001 founder with China", "2023 chair only no membership claim false", "Not member observer only"], 0, "Eurasian security bloc.", "General Knowledge", "World Blocs", 2),
Q("Quad grouping members:", ["India, USA, Japan, Australia", "India-Pak-China-Russia SCO overlap confusion", "ASEAN 4", "EU"], 0, "Indo-Pacific dialogue.", "General Knowledge", "World Blocs", 1),
Q("ASEAN HQ & India's 'Act East' connect; ASEAN secretariat at:", ["Jakarta", "Bangkok founding city organisation HQ separate", "Singapore", "Hanoi"], 0, "India ASEAN strategic partner.", "General Knowledge", "World Blocs", 3),
Q("India is NOT a member of:", ["G20", "APEC", "BRICS", "SCO"], 1, "APEC (India observer aspirant).", "General Knowledge", "World Blocs", 2),
Q("'International Solar Alliance' & 'CDRI' (disaster resilient infra) are India-led initiatives HQ:", ["Both Paris climate line", "Gurugram ISA; CDRI New Delhi", "Geneva", "New York"], 1, "India's climate diplomacy gifts.", "General Knowledge", "World Blocs", 3),
Q("SAARC's stalled summits issue mainly due:", ["No charter", "India-Pakistan tensions (last summit 2014 Kathmandu)", "Members left", "China veto founder not"], 1, "BIMSTEC gained focus meanwhile.", "General Knowledge", "World Blocs", 3),

// ── Homework Design ──
Q("Effective homework for primary classes should be:", ["4 hours copy", "Short, practise-based & interesting (RTE spirit no overload)", "Only tuition can do", "New teaching entirely parents"], 1, "NCERT suggests light homework up to class levels.", "Pedagogy (शिक्षाशास्त्र)", "Homework Design", 1),
Q("Homework's best purpose among:", ["Punish evening", "Consolidate class learning & build self-study habit", "Keep parents busy proof", "Finish syllabus teacher skipped duty shift"], 1, "Practice, not first teaching.", "Pedagogy (शिक्षाशास्त्र)", "Homework Design", 1),
Q("If whole class fails a homework task, teacher inference:", ["All lazy", "Task too hard/unclear or concept not taught well — reteach", "Punish double", "Copy answers board silently end"], 1, "Homework as feedback data.", "Pedagogy (शिक्षাশাস্ত্র)", "Homework Design", 2),
Q("Choice in homework (do any 2 of 4 tasks) boosts:", ["Total chaos banned good classes", "Ownership & differentiation", "Copying only risk managed by variety", "Marks inflation"], 1, "Autonomy motivation.", "Pedagogy (शिक्षাশাস্ত্র)", "Homework Design", 2),
Q("Parent role in homework ideally:", ["Do it for child sign", "Provide routine/space & encouragement, not answers", "No awareness ever", "Daily fight"], 1, "Independence grows gradually.", "Pedagogy (शिक्षাশাস্ত্র)", "Homework Design", 1),
Q("'Flipped homework' (video/reading before class) risks for poor students:", ["No risk ever all have 5G TV", "Access gap — school must provide alternative access/time", "Only benefit", "Exam banned concept"], 1, "Equity check in digital tasks (Apexia offline design lesson).", "Pedagogy (शिक्षাশাস্ত্র)", "Homework Design", 3),
Q("Marking homework: best teacher practice:", ["Only tick quantity never read", "Sample deep-check + common errors discussed next class", "Never return", "Marks copied report auto"], 1, "Feedback loop closes learning.", "Pedagogy (शिक्षাশাস্ত্র)", "Homework Design", 2),
Q("Bag weight & homework load guidelines link to:", ["Yash Pal 'Learning Without Burden' & NCF light-schoolbag norms", "Only fashion", "Sports day", "No committee ever"], 0, "1993 Yash Pal report classic.", "Pedagogy (शिक्षाशास्त्र)", "Homework Design", 3),

// ── UPI Fraud Scenarios ──
Q("Caller: 'Refund of ₹5,000 — scan this QR & enter PIN.' Truth:", ["Scanning always receiving method banks teach wrong — QR + PIN = you PAY", "You will pay if you scan & enter PIN", "Refund needs PIN share rule bank sms", "QR receive personal collect with PIN actually debit"], 1, "Receiving money never needs PIN.", "Computer & ICT", "UPI Fraud Scenarios", 1),
Q("Collect request from unknown 'electricity dept: pay ₹10 or power cut tonight' push in UPI app:", ["Approve token test", "Decline — verify bill in official app; departments don't collect via random requests threats tonight", "Pay small safe", "Share card"], 1, "Fake bill-cut scam wave.", "Computer & ICT", "UPI Fraud Scenarios", 2),
Q("OLX buyer 'army officer' sends QR for advance payment to you:", ["Genuine army payment system QR PIN", "Same QR debit trap in uniform costume", "Pay to receive cycle", "Escrow govt QR pin"], 1, "Costume trust trick.", "Computer & ICT", "UPI Fraud Scenarios", 2),
Q("You paid fraud UPI 20 minutes ago. Best action:", ["Wait 30 days", "Call 1930 & bank immediately, report on cybercrime portal & app dispute (speed = freeze chances)", "Post only", "New SIM enough forget money trail"], 1, "Golden hour matters.", "Computer & ICT", "UPI Fraud Scenarios", 1),
Q("UPI PIN should be entered only:", ["On caller's screen share", "Inside your own UPI app payment screen you initiated & verified payee/amount", "Any website form", "WhatsApp chat typing"], 1, "Self-initiated verified payments only.", "Computer & ICT", "UPI Fraud Scenarios", 1),
Q("Screen shows payee name differs from shop name while paying:", ["Ignore spelling auto", "Stop & verify with shopkeeper (QR swap fraud)", "Pay double confirm", "PIN first name later"], 1, "Name check is last shield.", "Computer & ICT", "UPI Fraud Scenarios", 2),
Q("'Customer care number' from Google search first result for bank may be:", ["Always bank", "Fraud-planted number in ads/maps edits — use number on card/official site", "RBI operates search", "Toll free means safe"], 1, "Fake helpline industry scam.", "Computer & ICT", "UPI Fraud Scenarios", 2),
Q("Auto-pay mandate (UPI AutoPay) safety:", ["Set & forget forever any amount", "Review active mandates, limits & cancel unused subscriptions", "PIN never needed hence scam proof safe", "Only banks can cancel user cannot claim false"], 1, "Mandate hygiene in app settings.", "Computer & ICT", "UPI Fraud Scenarios", 3),

// ── GST Practical Scenarios ──
Q("Shopkeeper buys at ₹10,000+18% GST & sells at ₹15,000+18%. GST payable to govt (output − ITC):", ["₹2,700 full output", "₹900 (2,700 − 1,800 ITC)", "₹1,800", "Zero registered chain"], 1, "Tax only on value addition.", "Economy (অর্থনীতি)", "GST Practice", 2),
Q("Composition scheme dealers mainly:", ["Can collect GST & claim ITC chain like regular all", "Pay low % of turnover, cannot claim ITC/collect tax on invoice", "Export duty free all", "No registration ever any turnover"], 1, "Small trader simplification (limits apply).", "Economy (অর্থনীতি)", "GST Practice", 3),
Q("E-invoice & e-way bill in GST are for:", ["Decoration", "Digital invoice reporting & goods movement tracking (distance slabs)", "Railway tickets", "Only imports"], 1, "Anti-evasion tech backbone (GSTN).", "Economy (অর্থনীতি)", "GST Practice", 3),
Q("GST return GSTR-1 is for:", ["Outward supplies (sales) statement", "Only refund claim", "Income tax salary", "Annual audit cert"], 0, "GSTR-3B summary payment return pair.", "Economy (অর্থনীতি)", "GST Practice", 3),
Q("Reverse charge means tax paid by:", ["Seller always no exception", "Recipient of goods/services in notified cases", "Customer bank", "Transporter all"], 1, "Example: services by unregistered/advocate categories times vary.", "Economy (অর্থনীতি)", "GST Practice", 3),
Q("Interstate stock transfer between own branches in two states under GST is:", ["Never supply no tax concept", "Supply between distinct persons (GSTINs) — taxable with ITC flow", "Personal gift", "Same state CGST rule"], 1, "Branch transfer taxation design.", "Economy (অর্থনীতি)", "GST Practice", 3),
Q("Hotel room tariff GST logic (post rationalisation slabs vary) exam core idea: GST rate depends on:", ["City only", "Room tariff slab/category notified by Council", "Guest nationality", "Hotel stars self claim unverified tax free"], 1, "Rate schedules are Council-notified, changeable.", "Economy (অর্থনীতি)", "GST Practice", 3),
Q("Fake invoice racket harms GST system because:", ["Paper fast", "ITC claimed without actual goods (revenue theft) — analytics & e-invoice fight it", "Only spelling", "Buyers gain legal ITC safe any paper"], 1, "Input credit fraud core GST crime.", "Economy (অর্থনীতি)", "GST Practice", 2),

// ── Sharadindu's Historical Novels ──
Q("'তুঙ্গভদ্রার তীরে' ঐতিহাসিক উপন্যাসের পটভূমি:", ["বিজয়নগর সাম্রাজ্য (কৃষ্ণদেবরায় যুগ)", "পাল যুগ", "মুঘল", "ব্রিটিশ"], 0, "শরদিন্দুর ইতিহাস-রোমান্সের শিখর।", "Bengali (বাংলা)", "Sharadindu Historical", 2),
Q("'গোধূলি লগ্নে' নয় — শরদিন্দুর বিখ্যাত ঐতিহাসিক উপন্যাস 'কুমারসম্ভবের কবি' কার জীবনভিত্তিক?", ["কালিদাস", "ব্যাস", "বাল্মীকি", "ভবভূতি"], 0, "কালিদাসের জীবন-কল্পনা।", "Bengali (বাংলা)", "Sharadindu Historical", 3),
Q("'ঝিন্দের বন্দী' উপন্যাসের জগৎ:", ["কাল্পনিক রাজ্য ঝিন্দ ও গদিচ্যুত রাজা-ষড়যন্ত্র", "মুর্শিদাবাদ ইতিহাস খাঁটি তথ্য", "কলকাতা গোয়েন্দা ব্যোমকেশ মূল", "চৈনিক অভিযান"], 0, "পরে সৌমিত্র-অভিনীত চলচ্চিত্র।", "Bengali (বাংলা)", "Sharadindu Historical", 3),
Q("শরদিন্দুর 'তুমি সন্ধ্যার মেঘ' কোন যুগের উপন্যাস?", ["পাল-সেন মধ্যযুগ (লক্ষ্মণসেন-বখতিয়ার পূর্বাভাস)", "গুপ্ত", "মুঘল আকবর", "সিপাহী"], 0, "বাংলার শেষ হিন্দু-রাজত্ব সন্ধিক্ষণ।", "Bengali (বাংলা)", "Sharadindu Historical", 3),
Q("Byomkesh first story 'সত্যান্বেষী' (1932)-এ অজিতের ভূমিকা প্রবেশ:", ["খুনী", "লেখক-বন্ধু (ক্রনিকলার)", "পুলিশ", "খলনায়ক অর্থপতি ঘোষাল পরে"], 1, "সত্যান্বেষী অর্থাৎ সত্যের অন্বেষক — ব্যোমকেশ নিজের উপাধি।", "Bengali (বাংলা)", "Sharadindu Historical", 2),
Q("'চিড়িয়াখানা' ব্যোমকেশ কাহিনির বিশেষত্ব:", ["শুধু ছোটগল্প পশু", "অবসরপ্রাপ্ত অভিনেতা নিশানাথের গোলাপ-বাগান রহস্য (উপন্যাস)", "শিশু কাহিনি", "বিদেশ"], 1, "সত্যজিৎ চলচ্চিত্রায়ণ (উত্তমকুমার ব্যোমকেশ)।", "Bengali (বাংলা)", "Sharadindu Historical", 3),
Q("শরদিন্দু চলচ্চিত্রের সঙ্গে যুক্ত ছিলেন (বোম্বাই টকিজ যুগ):", ["শুধু অভিনেতা", "চিত্রনাট্যকার হিসেবে হিন্দি ছবির জগতে কাজ", "ক্যামেরাম্যান", "গায়ক"], 1, "বোম্বাইয়ে চিত্রনাট্য-জীবন 1938-52।", "Bengali (বাংলা)", "Sharadindu Historical", 3),
Q("'শজারুর কাঁটা' ব্যোমকেশে ছদ্ম-আত্মহত্যা রহস্যের কেন্দ্র:", ["বংশীবাদক দেবাশিস ও কলকাতার নাট্যজগৎ", "গ্রামের জমিদারি একক", "জাহাজ", "রাজনীতি"], 0, "কাঁটা দিয়ে হত্যা-অভিনব পদ্ধতি।", "Bengali (বাংলা)", "Sharadindu Historical", 3),

// ── Hindi Ras Theory ──
Q("रस सिद्धांत के आदि आचार्य:", ["भरतमुनि (नाट्यशास्त्र — 'रस सूत्र')", "अभिनवगुप्त टीकाकार बाद", "आनंदवर्धन ध्वनि", "मम्मट"], 0, "विभावानुभावव्यभिचारी संयोगाद्रसनिष्पत्तिः।", "Hindi / हिन्दी", "रस सिद्धांत", 2),
Q("स्थायी भावों की संख्या (भरत परंपरा) रसों के साथ:", ["नव रस — 9 स्थायी भाव (शांत बाद में जुड़ा विवादित, मूल अष्ट)", "केवल 4", "11 अलंकार", "9 रस ही स्थायी निश्चित सर्वमान्य शान्त विवाद पार्श्व"], 0, "रति, हास, शोक, क्रोध, उत्साह, भय, जुगुप्सा, विस्मय (+शम)।", "Hindi / हिन्दी", "रस सिद्धांत", 2),
Q("शृंगार रस का स्थायी भाव:", ["रति", "उत्साह वीर का", "हास", "शोक करुण"], 0, "रस-राज शृंगार।", "Hindi / हिन्दी", "रस सिद्धांत", 1),
Q("वीर रस का स्थायी भाव:", ["क्रोध रौद्र", "उत्साह", "भय भयानक", "रति"], 1, "युद्धवीर, धर्मवीर, दानवीर, दयावीर भेद।", "Hindi / हिन्दी", "रस सिद्धांत", 1),
Q("'ध्वनि' सिद्धांत के प्रवर्तक:", ["आनंदवर्धन (ध्वन्यालोक)", "भरत", "भामह अलंकार आदि", "कुंतक वक्रोक्ति"], 0, "काव्य की आत्मा ध्वनि।", "Hindi / हिन्दी", "रस सिद्धांत", 3),
Q("अभिनवगुप्त की रस-व्याख्या में रसास्वाद की अवस्था (साधारणीकरण) का अर्थ:", ["व्यक्तिगत सुख-दुख से उठकर सर्वसाधारण अनुभूति", "केवल नायक का भाव", "धन लाभ", "छंद गणना"], 0, "अभिनवभारती व ध्वन्यालोक-लोचन टीका।", "Hindi / हिन्दी", "रस सिद्धांत", 3),
Q("वक्रोक्ति संप्रदाय:", ["कुंतक", "वामन रीति", "दंडी अलंकार सूत्र", "क्षेमेंद्र औचित्य"], 0, "वक्रता ही काव्य-जीवन।", "Hindi / हिन्दी", "रस सिद्धांत", 3),
Q("रीति संप्रदाय के आचार्य वामन ने काव्यात्मा माना:", ["रीति (पद-रचना शैली)", "रस भरत से अलग आत्मा युद्ध", "ध्वनि", "अलंकार भामह"], 0, "'रीतिरात्मा काव्यस्य'।", "Hindi / हिन्दी", "रस सिद्धांत", 3),
];
