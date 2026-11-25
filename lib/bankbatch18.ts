/* Apexia · Content Batch 19 — STEP 44. 104 ORIGINAL explained questions
   (13 sections ×8): unitary method chains, President & Governor depth,
   mountain passes & peaks, human diseases & pathogens, presentation &
   email depth, play-way & kindergarten pedagogy, transport & tourism economy. */
import type { BankQ } from "./questionbank";

const Q = (q: string, options: string[], answer: number, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ =>
  ({ q, options, answer, why, subject, topic, source: "Content Batch · Step 44", sourceType: "ORIGINAL", difficulty });

export const batch18Questions: BankQ[] = [
  /* ---------- Mathematics (+8) ---------- */
  Q("If 5 pens cost ₹75, 12 pens cost:", ["₹180", "₹150", "₹200", "₹160"], 0, "One pen ₹15 → 12 × 15 = ₹180.", "Mathematics", "Unitary Method", 1),
  Q("A car uses 8 litres for 120 km. For 450 km it needs:", ["30 litres", "24 litres", "36 litres", "28 litres"], 0, "Per km: 8/120 L → 450 × 8/120 = 30 L.", "Mathematics", "Unitary Method", 2),
  Q("If 9 men dig a trench in 12 days, 6 men will take:", ["8 days", "18 days", "15 days", "20 days"], 1, "Men×days constant: 9×12=108 → 108/6 = 18 days.", "Mathematics", "Time & Work", 2),
  Q("Price of 3 kg rice is ₹210. Price of 7.5 kg:", ["₹525", "₹490", "₹560", "₹455"], 0, "Per kg ₹70 → 7.5 × 70 = ₹525.", "Mathematics", "Unitary Method", 2),
  Q("A machine fills 240 bottles in 4 minutes. In 15 minutes:", ["900 bottles", "800", "960", "720"], 0, "60/min → 15 × 60 = 900.", "Mathematics", "Unitary Method", 2),
  Q("If a hostel needs 150 kg rice for 25 students for a month, for 40 students:", ["240 kg", "200 kg", "225 kg", "260 kg"], 0, "Per student 6 kg → 40 × 6 = 240 kg.", "Mathematics", "Unitary Method", 2),
  Q("7 workers earn ₹9,800 in a week (equal pay). 12 workers earn:", ["₹16,800", "₹14,000", "₹15,400", "₹18,200"], 0, "Per worker ₹1,400 → 12 × 1400 = ₹16,800.", "Mathematics", "Unitary Method", 2),
  Q("A tap fills 2/5 tank in 20 minutes. Full tank takes:", ["50 minutes", "40", "60", "45"], 0, "2/5 in 20 → 1 (full) in 20 × 5/2 = 50 min.", "Mathematics", "Pipes & Cistern", 3),

  /* ---------- Reasoning (+8) ---------- */
  Q("By adding letter positions (A=1…Z=26), the value of ROSE is:", ["57", "54", "52", "60"], 0, "R(18) + O(15) + S(19) + E(5) = 57.", "Reasoning", "Coding-Decoding", 2),
  Q("Look at: 7, 14, 28, 56 — next:", ["84", "112", "70", "96"], 1, "Doubling: 56 × 2 = 112.", "Reasoning", "Number Series", 1),
  Q("A woman says: 'His mother is the only daughter of my mother.' The man is her:", ["Son", "Brother", "Father", "Nephew"], 0, "Only daughter of my mother = the woman herself; her child = son.", "Reasoning", "Blood Relation", 3),
  Q("In a certain code 123 = 'hot filtered coffee', 356 = 'very hot day', 589 = 'day and night'. Code for 'very' is:", ["3", "6", "5", "1"], 1, "Common in 1&2: 3='hot'. Common in 2&3: 5='day'. In 356 remaining digit 6 = 'very'.", "Reasoning", "Coding-Decoding", 3),
  Q("Choose the pair similar to 'Needle : Thread':", ["Pin : Cushion", "Knife : Sharp", "Pen : Ink", "Bat : Ball"], 2, "Needle works with thread; a pen works with ink — tool plus its consumable.", "Reasoning", "Analogy", 2),
  Q("If today is Saturday, after 100 days it will be:", ["Monday (100 mod 7 = 2)", "Sunday", "Tuesday", "Friday"], 0, "100 = 14 weeks + 2 days → Saturday + 2 = Monday.", "Reasoning", "Calendar", 3),
  Q("Statements: No chair is a table. All tables are wood. Conclusion:", ["No chair is wood not sure", "Some wood are tables (sure)", "All wood are tables", "Some chairs are wood sure"], 1, "Tables (inside wood) prove some wood are tables; chairs-vs-wood stays open.", "Reasoning", "Syllogism", 3),
  Q("Pointing to a lady, a man said 'She is the wife of my mother's only son.' The lady is his:", ["Wife", "Sister", "Mother", "Aunt"], 0, "Mother's only son = himself → the lady is his wife.", "Reasoning", "Blood Relation", 2),

  /* ---------- English (+8) ---------- */
  Q("Fill in: I am not accustomed ___ such cold.", ["to", "with", "for", "by"], 0, "Fixed phrase: accustomed to.", "English", "Prepositions", 2),
  Q("Choose: 'The committee ___ divided on the issue.' (members separately)", ["was (as body)", "were (as individuals)", "is always", "has"], 1, "Collective noun acting separately takes plural verb in British/exam usage.", "English", "Subject-Verb Agreement", 3),
  Q("Synonym of 'Silent' is:", ["Noisy", "Quiet", "Swift", "Angry"], 1, "Silent = quiet/hushed.", "English", "Synonyms", 1),
  Q("One word: 'That which cannot be heard' —", ["Invisible (seen)", "Inaudible", "Incredible (believed)", "Illegible (read)"], 1, "Inaudible = cannot be heard; know the -aud (hear) root family.", "English", "One Word", 3),
  Q("Fill in the correct form: He is senior ___ me by two years.", ["than", "to", "from", "over"], 1, "Senior/junior/prior prefer 'to' over 'than'.", "English", "Prepositions", 3),
  Q("Idiom: 'To smell a rat' means:", ["Hunt rats", "Suspect something wrong", "Cook", "Clean"], 1, "It means sensing trickery/danger.", "English", "Idioms", 2),
  Q("Passive: 'Shut the window.'", ["Let the window be shut.", "Window shut you.", "The window is shut by you now.", "Shut window please form"], 0, "Imperatives become: Let + object + be + V3.", "English", "Voice Change", 3),
  Q("Antonym of 'Include' (repeat-value focus): 'Exclude'", ["Exclude", "Admit to club near", "Contain", "Add"], 0, "Exam favourite antonym pair: include ↔ exclude.", "English", "Antonyms", 1),

  /* ---------- GK & WB Special (+8) ---------- */
  Q("The Zoological Garden (Alipore Zoo), Kolkata, opened in:", ["1876", "1900", "1854", "1920"], 0, "Alipore Zoo (1876) is among India's oldest formal zoos.", "GK & WB Special", "WB GK", 3),
  Q("Kolkata's National Library (Belvedere) is India's:", ["Smallest archive", "Largest library by volume count", "Only digital", "Private club"], 1, "The National Library at Belvedere Estate is India's largest library.", "GK & WB Special", "WB GK", 2),
  Q("'Asiatic Society' (1784) of Kolkata was founded by:", ["William Jones", "Warren Hastings only patron role", "Rammohan Roy", "Derozio"], 0, "Sir William Jones founded it for Asian studies & languages.", "GK & WB Special", "History GK", 3),
  Q("Kolkata's 'Rabindra Sadan' is a hub of:", ["Culture & performing arts", "Only cinema booking office", "Sports", "Court"], 0, "Rabindra Sadan-Nandan complex is Bengal's cultural heart.", "GK & WB Special", "WB Culture", 2),
  Q("'Nandan' in Kolkata is famed as:", ["Film centre/cinema & film festivals", "A museum of coins", "A stadium", "A temple"], 0, "Nandan hosts the Kolkata International Film Festival.", "GK & WB Special", "WB Culture", 2),
  Q("The 'Kolkata International Film Festival' is held since:", ["1995", "1985", "2005", "1970"], 0, "KIFF began in 1995 (among India's oldest film festivals lineage via film society movement).", "GK & WB Special", "WB Culture", 3),
  Q("College Street, Kolkata is beloved as world's largest:", ["Second-hand book market ('Boi Para')", "Tea market", "Flower market", "IT park"], 0, "'Boi Para' with Presidency & Coffee House heritage.", "GK & WB Special", "WB Culture", 2),
  Q("Indian Coffee House, College Street, is iconic for:", ["Adda of intellectuals & students", "Only coffee import office", "Cinema shoots only", "Book printing"], 0, "Legendary adda spot of poets, filmmakers & revolutionaries.", "GK & WB Special", "WB Culture", 3),

  /* ---------- History (+8) ---------- */
  Q("The 'Forward Bloc' (1939) was founded by:", ["Subhas Chandra Bose", "M. Roy", "S. A. Dange", "Jayaprakash Narayan"], 0, "After resigning Congress presidency (Tripuri), Bose formed Forward Bloc.", "History", "Modern India", 2),
  Q("Anushilan Samiti & Jugantar were:", ["Revolutionary organisations (Bengal)", "Congress committees", "British clubs", "Peasant unions only"], 0, "Bengal's revolutionary societies trained youth for armed resistance.", "History", "Modern India", 2),
  Q("Khudiram Bose was executed (1908) at age of about:", ["18 years", "25", "30", "40"], 0, "One of India's youngest martyrs (Muzaffarpur case).", "History", "Modern India", 2),
  Q("The Alipore Bomb Case (1908) famously tried:", ["Aurobindo Ghosh (acquitted)", "Khudiram only", "Surya Sen", "Bagha Jatin"], 0, "Aurobindo was acquitted; his brother Barindra got deportation.", "History", "Modern India", 3),
  Q("Bagha Jatin is remembered for the (1915):", ["Balasore encounter (German arms plot)", "Kakori case", "Lahore case", "Meerut case"], 0, "Jatindranath Mukherjee died fighting police at Balasore (Indo-German conspiracy).", "History", "Modern India", 3),
  Q("Pritilata Waddedar led the attack (1932) on:", ["Pahartali European Club, Chittagong", "Writers' Building", "Dalhousie armoury", "Alipore jail"], 0, "She led the raid and took cyanide to avoid capture.", "History", "Modern India", 3),
  Q("Bina Das is famous for (1932):", ["Shooting at Governor Stanley Jackson at Calcutta University convocation", "Dandi march", "INA trial defence", "Editing a journal only"], 0, "Her convocation-shot protest shook Bengal (degree withheld then; awarded posthumously later by CU).", "History", "Modern India", 3),
  Q("Matangini Hazra ('Gandhi Buri') was martyred in (1942):", ["Tamluk (Midnapore) Quit India procession", "Chittagong raid", "Dandi", "Salt law at Contai only 1930"], 0, "73-year-old Matangini led the march on Tamluk police station holding the flag.", "History", "Modern India", 3),

  /* ---------- Indian Polity (+8) ---------- */
  Q("The President of India is elected by:", ["Only MPs", "Elected MPs & MLAs (electoral college)", "All voters directly", "Only Rajya Sabha"], 1, "Art 54: MPs (both Houses) + State Assembly MLAs (incl. Delhi/Puducherry).", "Indian Polity", "President", 2),
  Q("Presidential election uses:", ["FPTP only", "Single transferable vote with proportional representation", "Only majority of states", "Lottery"], 1, "STV-PR with weighted MLA/MP votes (population-based value).", "Indian Polity", "President", 3),
  Q("Minimum age for President of India:", ["30", "35", "25", "40"], 1, "35 years (VS 30 for RS/Governor, 25 LS/Assembly).", "Indian Polity", "President", 1),
  Q("The President can return a bill (non-money) for reconsideration:", ["Any number of times", "Once (suspensive veto)", "Never", "Thrice"], 1, "If Parliament repasses it, assent is obligatory (no absolute veto for ordinary bills except pocket-delay).", "Indian Polity", "President", 3),
  Q("'Pocket veto' in India is famously linked to:", ["President Zail Singh & Post Office Bill (1986)", "First President", "VP's role", "Governor only"], 0, "Keeping the bill pending indefinitely is the pocket veto.", "Indian Polity", "President", 3),
  Q("Ordinances by the President (Art 123) can be issued when:", ["Parliament any time", "Parliament not in session & urgency exists", "Only in war", "Only finance"], 1, "They lapse ~6 weeks after Parliament reassembles if not approved.", "Indian Polity", "President", 2),
  Q("Governor is appointed by:", ["Chief Minister", "President (Art 155)", "State assembly", "CJI"], 1, "Governor holds office during President's pleasure (Art 156).", "Indian Polity", "Governor", 2),
  Q("Governor's power to reserve a bill for the President is under:", ["Art 200", "Art 123", "Art 356", "Art 368"], 0, "Art 200: assent, withhold, return (non-money), or reserve.", "Indian Polity", "Governor", 3),

  /* ---------- Geography (+8) ---------- */
  Q("'Nathu La' pass connects India with:", ["China (Sikkim-Tibet)", "Nepal", "Bhutan", "Myanmar"], 0, "Nathu La (Sikkim) reopened for border trade in 2006.", "Geography", "Physical", 2),
  Q("'Rohtang' pass is in:", ["Himachal Pradesh (Manali-Keylong)", "Sikkim", "Arunachal", "Kashmir only"], 0, "Atal Tunnel (9.02 km) now runs beneath Rohtang.", "Geography", "Physical", 3),
  Q("'Zoji La' connects:", ["Srinagar to Leh (Ladakh)", "Manali to Leh only Shinku side", "Sikkim to Tibet", "Dehradun to Tibet"], 0, "Zoji La is the Srinagar–Kargil–Leh gateway.", "Geography", "Physical", 3),
  Q("India's highest motorable pass region Umling La is in:", ["Ladakh", "Sikkim", "Uttarakhand", "Arunachal"], 0, "Umling La (Ladakh, ~19,024 ft) is among the world's highest motorable roads.", "Geography", "Physical", 3),
  Q("'Banihal' pass/tunnel links:", ["Jammu with Kashmir Valley", "Leh to Manali", "Sikkim-Tibet", "Assam-Bhutan"], 0, "Jawahar Tunnel/New Banihal-Qazigund tunnel cross the Pir Panjal.", "Geography", "Physical", 3),
  Q("Mount Kanchenjunga (8,586 m) lies on the border of:", ["Nepal & Sikkim (India)", "Bhutan only", "Uttarakhand-Nepal", "Arunachal-China"], 0, "World's 3rd highest peak guards Sikkim's north.", "Geography", "Physical", 2),
  Q("'Nanda Devi' peak is in:", ["Uttarakhand", "Sikkim", "Ladakh", "Arunachal"], 0, "Nanda Devi (7,816 m) is India's highest peak entirely within India.", "Geography", "Physical", 3),
  Q("The 'Great Himalayas' are also called:", ["Himadri", "Himachal (lesser)", "Shivalik", "Purvanchal"], 0, "Himadri = Greater Himalaya (highest, snow-clad).", "Geography", "Physical", 2),

  /* ---------- General Science (+8) ---------- */
  Q("Chickenpox is caused by:", ["Varicella zoster virus", "Bacteria", "Fungus", "Protozoa"], 0, "A herpes-family virus causes chickenpox (and later shingles).", "General Science", "Biology", 2),
  Q("Malaria spreads through:", ["Female Anopheles mosquito (Plasmodium parasite)", "Housefly", "Water directly", "Air"], 0, "Parasite + mosquito vector (Ronald Ross link discovered in India).", "General Science", "Biology", 1),
  Q("Dengue is spread by:", ["Aedes aegypti mosquito", "Anopheles", "Culex only key", "Sandfly"], 0, "Day-biting Aedes spreads dengue & chikungunya.", "General Science", "Biology", 2),
  Q("Kala-azar (visceral leishmaniasis) spreads via:", ["Sandfly", "Mosquito", "Tick", "Lice"], 0, "Sandfly transmits the Leishmania parasite (Bihar/WB focus).", "General Science", "Biology", 3),
  Q("Tuberculosis is caused by:", ["Mycobacterium (bacterium)", "Virus", "Fungus", "Worm"], 0, "TB is bacterial — DOTS therapy cures it; BCG vaccine protects children.", "General Science", "Biology", 2),
  Q("Rabies spreads mainly through:", ["Dog bite (virus in saliva)", "Mosquito", "Food", "Air"], 0, "Timely anti-rabies vaccine after bites is life-saving.", "General Science", "Biology", 1),
  Q("Polio affects mainly:", ["Nervous system (motor neurons)", "Liver", "Skin", "Kidney"], 0, "Poliovirus can paralyse muscles; India is polio-free (certified 2014).", "General Science", "Biology", 2),
  Q("HIV attacks which cells mainly?", ["RBC", "Immune CD4 (T-helper) cells", "Platelets", "Neurons only"], 1, "Weakened immunity causes AIDS; HIV ≠ spread by touch/food.", "General Science", "Biology", 3),

  /* ---------- Computer Basics (+8) ---------- */
  Q("An email address has two parts joined by:", ["#", "@", "&", "$"], 1, "user@domain — '@' reads 'at'.", "Computer Basics", "Internet", 1),
  Q("'Spam' emails are:", ["Important bank mails", "Junk/unwanted bulk mails", "Only OTPs", "Only photos"], 1, "Spam filters catch junk; never click unknown prize links.", "Computer Basics", "Cyber Safety", 1),
  Q("Attachment files in unknown emails may contain:", ["Only text", "Malware — do not open blindly", "Money", "Free apps always safe"], 1, "Unknown attachments are a top infection route.", "Computer Basics", "Cyber Safety", 2),
  Q("'Bcc' recipients are:", ["Visible to all", "Hidden from other recipients", "Only sender", "Blocked"], 1, "Blind carbon copy protects privacy in group mails.", "Computer Basics", "Internet", 2),
  Q("A webinar is:", ["A TV channel", "An online seminar (web + seminar)", "A website code", "A printer"], 1, "Students join classes/meetings live online.", "Computer Basics", "Technology", 1),
  Q("'Streaming' means:", ["Downloading fully first always", "Playing media while it loads (YouTube/Netflix style)", "Only radio FM", "Saving to DVD"], 1, "Data flows continuously without full download.", "Computer Basics", "Internet", 2),
  Q("Video call apps need:", ["Only battery", "Camera, mic, internet & the app", "Printer", "TV cable"], 1, "Meet/Zoom/WhatsApp calls use all four.", "Computer Basics", "Technology", 1),
  Q("'Screenshot' shortcut on most Windows PCs:", ["PrtSc / Win+Shift+S", "Ctrl+D", "Alt+Tab", "F1"], 0, "Win+Shift+S opens the snipping tool; PrtSc copies the full screen.", "Computer Basics", "Fundamentals", 3),

  /* ---------- Child Pedagogy (TET) (+8) ---------- */
  Q("'Play-way method' ( ) is linked with:", ["Kindergarten & activity-based early learning", "Only exams", "Lecture", "Dictation"], 0, "Young children learn best through guided play.", "Child Pedagogy (TET)", "Teaching Methods", 1),
  Q("Froebel's kindergarten uses 'Gifts' meaning:", ["Prize money", "Structured play materials (balls, blocks)", "Homework", "Uniforms"], 1, "Froebel designed educational play objects called Gifts & Occupations.", "Child Pedagogy (TET)", "Teaching Methods", 3),
  Q("Montessori method stresses:", ["Teacher shouting", "Self-directed activity with prepared environment & materials", "Only copying", "Only group singing"], 1, "Children choose tasks; the teacher guides quietly (Casa dei Bambini, 1907).", "Child Pedagogy (TET)", "Teaching Methods", 2),
  Q("'Learning by doing' maxim is associated with:", ["John Dewey (pragmatism)", "Only Plato", "Skinner boxes", "Herbart steps only"], 0, "Dewey's experience-based education inspired project methods.", "Child Pedagogy (TET)", "Learning Theories", 2),
  Q("The 'Project Method' was systematised by:", ["Kilpatrick (student of Dewey)", "Froebel", "Montessori", "Pestalozzi only"], 0, "Real-life projects planned & executed by learners.", "Child Pedagogy (TET)", "Teaching Methods", 3),
  Q("Kindergarten literally means:", ["Children's garden", "Small school office", "Play ground tool", "Toy shop"], 0, "Froebel saw children as plants & teacher as gardener.", "Child Pedagogy (TET)", "Teaching Methods", 2),
  Q("For 3–6 year olds, ECCE focuses on:", ["Formal exams", "Play, language, motor & social development (no formal testing)", "Only alphabet writing drills", "Homework load"], 1, "Early childhood care & education is play-based (NEP's foundational stage).", "Child Pedagogy (TET)", "Child Development", 2),
  Q("'Anganwadi' centres mainly serve:", ["College students", "Children under 6, pregnant & lactating mothers (ICDS)", "Only elderly", "Only farmers"], 1, "ICDS provides nutrition, health & pre-school support.", "Child Pedagogy (TET)", "Education Policy", 2),

  /* ---------- Indian Economy (+8) ---------- */
  Q("Indian Railways is under which ministry's budget now (post-merger)?", ["Separate Railway Budget since 2017 merged with Union Budget", "Only Finance separate", "State list", "Private"], 0, "Railway Budget merged into the General Budget from 2017–18.", "Indian Economy", "Transport", 3),
  Q("'Vande Bharat' trains are:", ["Only freight", "India's indigenous semi-high-speed passenger trains", "Metro coaches", "Exported only"], 1, "Made-in-India trainsets (ICF Chennai design lineage).", "Indian Economy", "Transport", 2),
  Q("The Golden Quadrilateral connects:", ["Delhi-Mumbai-Chennai-Kolkata highways", "Only ports", "Only airports", "Rail lines only"], 0, "GQ highway network links the four metro cities.", "Indian Economy", "Transport", 2),
  Q("India's major port 'Paradip' is in:", ["Odisha", "WB", "Andhra", "Tamil Nadu"], 0, "Paradip (Odisha) handles coal/iron-ore bulk cargo.", "Indian Economy", "Transport", 2),
  Q("'Sagarmala' programme focuses on:", ["Mountain roads", "Port-led development & coastal shipping", "Only fishing", "Only navy"], 1, "Sagarmala modernises ports & coastal logistics.", "Indian Economy", "Transport", 3),
  Q("Udaan/UDAN scheme promotes:", ["Regional air connectivity (affordable small-town flights)", "Only international", "Only cargo drones", "Only metros"], 0, "UDAN = Ude Desh ka Aam Nagrik (regional airports).", "Indian Economy", "Transport", 3),
  Q("Tourism slogan 'Incredible India' markets:", ["Only Taj Mahal", "India's destinations globally", "Only Kerala", "Only railways"], 1, "The national tourism campaign brand.", "Indian Economy", "Tourism", 2),
  Q("'Swadesh Darshan' scheme develops:", ["Theme-based tourist circuits", "Only hotels abroad", "Only airports", "Only cruises"], 0, "Circuits like Buddhist/Ramayana/Coastal routes are developed.", "Indian Economy", "Tourism", 3),

  /* ---------- Bengali / বাংলা (+8) ---------- */
  Q("'চতুরঙ্গ' ও 'যোগাযোগ' কার উপন্যাস?", ["Rabindranath Tagore", "শরৎচন্দ্র", "সুনীল", "শরদিন্দু"], 0, "পরিণত বয়সের Rabindranath-এর উপন্যাস 'চতুরঙ্গ' (1916) ও 'যোগাযোগ'।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'মালঞ্চ' ও 'দুই বোন' কার উপন্যাস?", ["Rabindranath Tagore", "আশাপূর্ণা দেবী", "বঙ্কিম", "তারাশঙ্কর"], 0, "Rabindranath-এর শেষ পর্বের উপন্যাসদ্বয়।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'কবিগুরু' কার সম্মানসূচক উপাধি?", ["Rabindranath Tagore", "নজরুল", "বঙ্কিম", "মাইকেল"], 0, "Rabindranath-কে 'কবিগুরু' ও 'বিশ্বকবি' বলা হয়।", "Bengali / বাংলা", "সাহিত্য", 1),
  Q("'বিদ্রোহী কবি' কাকে বলা হয়?", ["কাজী নজরুল ইসলাম", "জীবনানন্দ", "সুকান্ত", "Rabindranath"], 0, "'বিদ্রোহী' কবিতার জন্য নজরুল এই নামে খ্যাত।", "Bengali / বাংলা", "সাহিত্য", 1),
  Q("'রণক্লান্ত কবি' ও কিশোর কবি নামে খ্যাত:", ["সুকান্ত ভট্টাচার্য", "নজরুল", "জীবনানন্দ", "শক্তি"], 0, "ক্ষুধার্ত চাঁদের কবি সুকান্ত (মাত্র 21 বছরে প্রয়াত)।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'ছাড়পত্র' কাব্যগ্রন্থ কার?", ["সুকান্ত ভট্টাচার্য", "নজরুল", "সুনীল", "শঙ্খ ঘোষ"], 0, "'ছাড়পত্র' ও 'ঘুম নেই' সুকান্তের বিখ্যাত সংকলন।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'পদাতিক' কাব্যের কবি:", ["সুভাষ মুখোপাধ্যায়", "নজরুল", "জীবনানন্দ", "বিষ্ণু দে"], 0, "'পদাতিক' (1940) সুভাষ মুখোপাধ্যায়ের প্রথম প্রসিদ্ধ কাব্য।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'যত দূরেই যাই' ও ফুল ফুটুক কার কবি-পরিচয়?", ["সুভাষ মুখোপাধ্যায়", "শক্তি", "সুনীল", "জয় গোস্বামী"], 0, "মিছিলের কবি সুভাষ মুখোপাধ্যায় (পদ্মশ্রী/জ্ঞানপীঠ পান)।", "Bengali / বাংলা", "সাহিত্য", 3),

  /* ---------- Hindi / हिन्दी (+8) ---------- */
  Q("'कामायनी' को किस युग की सर्वश्रेष्ठ रचना माना जाता है?", ["छायावाद", "प्रगतिवाद", "द्विवेदी युग", "रीतिकाल"], 0, "प्रसाद का महाकाव्य छायावाद का शिखर है।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("'तितली' व 'कंकाल' किसके उपन्यास हैं?", ["जयशंकर प्रसाद", "प्रेमचंद", "जैनेंद्र", "यशपाल"], 0, "प्रसाद ने कविता-नाटक के साथ उपन्यास भी लिखे।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'स्कंदगुप्त' नाटक के रचयिता:", ["जयशंकर प्रसाद", "मोहन राकेश", "लक्ष्मीनारायण Lal", "भारतेन्दु"], 0, "प्रसाद के ऐतिहासिक नाटक: स्कंदगुप्त, चंद्रगुप्त, ध्रुवस्वामिनी।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("'अजातशत्रु' नाटक किसका है?", ["जयशंकर प्रसाद", "रामकुमार वर्मा", "उपेंद्रनाथ अश्क", "जगदीशचंद्र माथुर"], 0, "प्रसाद का 'अजातशत्रु' भी ऐतिहासिक नाटक है।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'कोणार्क' नाटक के लेखक:", ["जगदीशचंद्र माथुर", "मोहन राकेश", "धर्मवीर भारती", "लक्ष्मीनारायण मिश्र"], 0, "माथुर का 'कोणार्क' प्रसिद्ध हिंदी नाटक है।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'अंधा युग' (धर्मयुगीन नाटक-काव्य) के रचयिता:", ["धर्मवीर भारती", "मोहन राकेश", "सुरेंद्र वर्मा", "गिरिश कर्नाड"], 0, "महाभारत-आधारित 'अंधा युग' धर्मवीर भारती की अमर कृति है।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'कनुप्रिया' किसकी रचना है?", ["धर्मवीर भारती", "अज्ञेय", "मुक्तिबोध", "नागार्जुन"], 0, "भारती की 'कनुप्रिया' राधा-केंद्रित काव्य-कृति है।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'सूरज का सातवाँ घोड़ा' उपन्यास के लेखक:", ["धर्मवीर भारती", "कमलेश्वर", "राजेंद्र यादव", "मन्नू भंडारी"], 0, "धर्मवीर भारती का प्रसिद्ध उपन्यास (फ़िल्म भी बनी)।", "Hindi / हिन्दी", "साहित्य", 3),
];
