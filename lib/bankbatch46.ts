// Apexia Step 73 — Content Batch 47: profit-loss advanced / coded relations / voice / Kolkata heritage / national movement phases / Parliament committees / photosynthesis / national awards / CCE / MS Word / budget terms / Bankim deep / Chhayavad. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch46Questions: BankQ[] = [
// ── Profit, Loss & Discount Advanced ──
Q("An article sold at ₹900 gives 20% profit. Its cost price?", ["₹720", "₹750", "₹780", "₹800"], 1, "900/1.20 = ₹750.", "Maths", "Profit & Loss", 1),
Q("Two successive discounts of 20% & 10% equal a single discount of:", ["30%", "28%", "25%", "32%"], 1, "100→80→72; total 28%.", "Maths", "Discount", 2),
Q("Marked ₹2,000, sold ₹1,700 after discount. Discount %?", ["10%", "12.5%", "15%", "17.5%"], 2, "300/2000 = 15%.", "Maths", "Discount", 1),
Q("Selling at ₹840 a man loses 10%. At what price for 15% profit?", ["₹1,073.33", "₹1,050", "₹966", "₹1,120"], 0, "CP = 840/0.9 = 933.33; ×1.15 = ₹1,073.33.", "Maths", "Profit & Loss", 3),
Q("A dishonest dealer uses 900 g weight for 1 kg at cost price. Gain %?", ["10%", "11.11%", "9%", "12.5%"], 1, "Gain = 100/900 = 11.11%.", "Maths", "Profit & Loss", 3),
Q("Buy 11 oranges for ₹10, sell 10 for ₹11. Profit %?", ["10%", "21%", "20%", "11%"], 1, "CP each 10/11; SP each 11/10; ratio 121/100 → 21%.", "Maths", "Profit & Loss", 3),
Q("If SP of 15 articles = CP of 20 articles, profit %?", ["25%", "33.33%", "20%", "30%"], 1, "Gain 5 on CP of 15 → 33.33%.", "Maths", "Profit & Loss", 3),
Q("Shopkeeper marks 40% above cost, gives 20% discount. Net profit?", ["20%", "12%", "16%", "8%"], 1, "100→140→112; profit 12%.", "Maths", "Discount", 2),

// ── Coded Blood Relations & Puzzles ──
Q("If A+B means A is mother of B, A−B means A is brother of B: P+Q−R means R is P's:", ["Son only", "Child (son/daughter)", "Nephew only", "Brother"], 1, "P is mother of Q; Q brother of R → R is P's child.", "Reasoning (বুদ্ধিমত্তা)", "Blood Relations", 2),
Q("Pointing to a photo, a woman says 'His mother is my mother's only daughter.' Who is in the photo?", ["Her brother", "Her son", "Her father", "Her nephew"], 1, "Mother's only daughter = herself; photo = her son.", "Reasoning (বুদ্ধিমত্তা)", "Blood Relations", 2),
Q("A is B's sister, C is B's mother, D is C's father. A is D's:", ["Granddaughter", "Daughter", "Niece", "Wife"], 0, "D → C → A: A is D's granddaughter (নাতনি).", "Reasoning (বুদ্ধিমত্তা)", "Blood Relations", 1),
Q("In a family: grandfather, grandmother, father, mother, son, daughter. Minimum members if father is grandfather's son & children are siblings?", ["6 stated all distinct", "5", "7", "4"], 0, "All six roles are six distinct people as stated.", "Reasoning (বুদ্ধিমত্তা)", "Blood Relations", 2),
Q("Rahul's father is the only son of my father. Rahul is my:", ["Brother", "Son", "Nephew", "Cousin"], 1, "'Only son of my father' = me (if speaker male pattern in exam logic) → Rahul is my son.", "Reasoning (বুদ্ধিমত্তা)", "Blood Relations", 3),
Q("Introducing a man, a lady says 'He is the son of my grandfather's only daughter.' The man is her:", ["Brother", "Husband", "Father", "Uncle"], 0, "Grandfather's only daughter = her mother; her son = brother.", "Reasoning (বুদ্ধিমত্তা)", "Blood Relations", 2),
Q("P is Q's brother, R is Q's mother, S is R's father. P is S's:", ["Grandson", "Son", "Nephew", "Father"], 0, "S → R → P: grandson.", "Reasoning (বুদ্ধিমত্তা)", "Blood Relations", 1),
Q("A woman has a brother. Her brother's wife's mother is her:", ["Aunt", "Mother-in-law of brother (no direct relation name broadly ‘relative’)", "Sister", "Grandmother"], 1, "Brother's mother-in-law — not a blood relation to her.", "Reasoning (বুদ্ধিমত্তা)", "Blood Relations", 3),

// ── Active & Passive Voice ──
Q("Passive: 'The teacher punished the boy.'", ["The boy is punished by teacher.", "The boy was punished by the teacher.", "The boy has punished by teacher.", "The boy punished was teacher."], 1, "Past simple → was + V3.", "English", "Voice", 1),
Q("Active: 'By whom was this done?'", ["Who did this?", "Whom did this?", "Who was done this?", "Did who this?"], 0, "By whom → Who as subject in active.", "English", "Voice", 2),
Q("Passive: 'She will write a letter.'", ["A letter will be written by her.", "A letter will written by her.", "A letter is will be written.", "A letter would write her."], 0, "Will be + V3.", "English", "Voice", 1),
Q("Passive of imperative 'Shut the door.'", ["Let the door be shut.", "The door shut you.", "Door is shut by you now.", "Let shut the door."], 0, "Imperative passive: Let + object + be + V3.", "English", "Voice", 2),
Q("Active: 'The bridge was built in 1990.'", ["Engineers built the bridge in 1990 (passive needs an agent added)", "They build bridge 1990.", "Bridge built them.", "In 1990 bridge is built."], 0, "Agentless passive converts by supplying a sensible subject.", "English", "Voice", 3),
Q("Passive: 'People speak English all over the world.'", ["English is spoken all over the world.", "English was spoken world.", "English speaks people.", "English is speaking by people."], 0, "Present simple passive: is spoken.", "English", "Voice", 1),
Q("Passive: 'He has completed the work.'", ["The work has been completed by him.", "The work have completed him.", "The work is completed by him yesterday.", "The work has completed by him."], 0, "Has been + V3.", "English", "Voice", 2),
Q("Choose correct passive: 'Do not insult the poor.'", ["Let the poor not be insulted.", "Poor not insult.", "Let not poor insulted be you.", "The poor do not insult."], 0, "Negative imperative: Let + object + not be + V3.", "English", "Voice", 3),

// ── Kolkata Heritage Buildings ──
Q("Victoria Memorial was built in memory of Queen Victoria with funds mainly from:", ["British Parliament tax", "Public subscription in India", "French grant", "Company profits only"], 1, "Proposed by Lord Curzon; funded by Indian public/princes' donations; opened 1921.", "West Bengal GK", "Kolkata Heritage", 2),
Q("The Indian Museum, Kolkata (1814) is India's:", ["Smallest museum", "Oldest & largest multipurpose museum", "Only art museum", "Newest museum"], 1, "Founded 1814 at Asiatic Society — 'Jadughar' of Kolkata.", "West Bengal GK", "Kolkata Heritage", 1),
Q("Writers' Building was originally built for:", ["Writers/authors club", "Clerks ('writers') of the East India Company", "Newspaper offices", "University classes"], 1, "1777 building for Company clerks; now state secretariat heritage.", "West Bengal GK", "Kolkata Heritage", 2),
Q("The Marble Palace (1835) in north Kolkata was built by:", ["Raja Rajendra Mullick", "Dwarkanath Tagore", "Rani Rashmoni", "Lord Hastings"], 0, "Rajendra Mullick's palace — famous marble, paintings & zoo.", "West Bengal GK", "Kolkata Heritage", 3),
Q("St. Paul's Cathedral, Kolkata is known as India's first:", ["Mosque", "Episcopal church (cathedral built 1847)", "Jain temple", "Synagogue"], 1, "Consecrated 1847; Indo-Gothic landmark near Victoria Memorial.", "West Bengal GK", "Kolkata Heritage", 3),
Q("The Asiatic Society was founded in 1784 by:", ["Warren Hastings", "Sir William Jones", "Lord Cornwallis", "Rammohan Roy"], 1, "William Jones founded it for Oriental research in Kolkata.", "West Bengal GK", "Kolkata Heritage", 1),
Q("Jorasanko Thakur Bari is famous as the ancestral home of:", ["Bankim Chandra", "Rabindranath Tagore", "Vidyasagar", "Subhas Chandra Bose"], 1, "Rabindranath Tagore's birthplace, now Rabindra Bharati museum.", "West Bengal GK", "Kolkata Heritage", 1),
Q("Howrah's iconic 'Old Howrah Bridge' (1943) is technically a:", ["Suspension bridge", "Steel cantilever bridge without nuts/bolts (riveted)", "Wooden bridge", "Cable-stayed bridge"], 1, "Riveted steel cantilever — among the world's busiest.", "West Bengal GK", "Kolkata Heritage", 2),

// ── National Movement Phases ──
Q("The Indian National Congress's first session (1885, Bombay) was presided by:", ["Dadabhai Naoroji", "W.C. Bonnerjee", "A.O. Hume", "Surendranath Banerjee"], 1, "Womesh Chandra Bonnerjee; Hume was founder-general secretary.", "History (ভারতের ইতিহাস)", "National Movement", 1),
Q("The Partition of Bengal (1905) was annulled in:", ["1909", "1911 (Delhi Durbar)", "1919", "1906"], 1, "Annulled 1911; capital shifted to Delhi simultaneously.", "History (ভারতের ইতিহাস)", "National Movement", 1),
Q("Lucknow Pact (1916) united:", ["Congress & Muslim League (joint scheme)", "Congress & British", "Hindu Mahasabha & League", "Moderates only"], 0, "Also reunited Congress moderates & extremists.", "History (ভারতের ইতিহাস)", "National Movement", 2),
Q("Chauri Chaura incident (1922) led Gandhi to suspend:", ["Civil Disobedience", "Non-Cooperation Movement", "Quit India", "Khilafat only"], 1, "Violence at Chauri Chaura (UP) — Gandhi called off NCM.", "History (ভারতের ইতিহাস)", "National Movement", 1),
Q("The Simon Commission (1928) was boycotted because:", ["It came late", "It had no Indian member", "It supported Congress", "It banned meetings"], 1, "'Simon Go Back' — all-white commission.", "History (ভারতের ইতিহাস)", "National Movement", 1),
Q("Purna Swaraj (complete independence) was declared at Congress session:", ["Lahore 1929 (on Ravi bank)", "Karachi 1931", "Madras 1927", "Calcutta 1928"], 0, "Jawaharlal Nehru presided; 26 Jan 1930 celebrated as Independence Day.", "History (ভারতের ইতিহাস)", "National Movement", 2),
Q("First Round Table Conference (1930) was boycotted by:", ["Muslim League", "Congress (during CDM)", "Princely states", "British Labour"], 1, "Congress joined the 2nd RTC after Gandhi-Irwin Pact (1931).", "History (ভারতের ইতিহাস)", "National Movement", 2),
Q("The August Offer (1940) & Cripps Mission (1942) both failed mainly over:", ["Language issue", "Immediate full independence & defence control demands", "Salt tax", "Railway jobs"], 1, "Congress demanded real transfer of power; offers fell short.", "History (ভারতের ইতিহাস)", "National Movement", 3),

// ── Parliamentary Committees ──
Q("The Public Accounts Committee (PAC) examines:", ["New tax proposals", "Government accounts & CAG reports", "Election results", "Foreign treaties"], 1, "PAC (1921) — post-expenditure watchdog, chaired by Opposition since 1967 convention.", "Polity (সংবিধান)", "Parliament Committees", 2),
Q("Estimates Committee members are drawn from:", ["Rajya Sabha only", "Lok Sabha only (30 members)", "Both Houses equally", "State assemblies"], 1, "Largest committee; LS only.", "Polity (সংবিধান)", "Parliament Committees", 2),
Q("The committee that examines delegated legislation (rules made by executives) is:", ["Rules Committee", "Committee on Subordinate Legislation", "Ethics Committee", "Privileges Committee"], 1, "Checks rules stay within the parent Act.", "Polity (সংবিধান)", "Parliament Committees", 3),
Q("Department-related Standing Committees (1993) mainly help Parliament:", ["Avoid sessions", "Examine demands for grants & bills in depth", "Elect the President", "Amend the Constitution directly"], 1, "24 DRSCs scrutinise ministries between sessions.", "Polity (সংবিধান)", "Parliament Committees", 3),
Q("A Money Bill can be introduced only in:", ["Rajya Sabha", "Lok Sabha", "Either House", "State legislature"], 1, "Art 109-110; RS can only recommend changes within 14 days.", "Polity (সংবিধান)", "Parliament", 1),
Q("Joint Parliamentary Committee (JPC) is formed for:", ["Daily business", "Investigating specific issues requiring joint probe", "Elections", "Budget printing"], 1, "Ad-hoc joint body (e.g., 2G spectrum JPC).", "Polity (সংবিধান)", "Parliament Committees", 2),
Q("The Speaker of the Lok Sabha is elected by:", ["President", "Members of Lok Sabha", "Prime Minister", "Rajya Sabha"], 1, "LS members elect Speaker & Deputy Speaker (Art 93).", "Polity (সংবিধান)", "Parliament", 1),
Q("'Zero Hour' in Indian Parliament is:", ["In the Constitution", "An Indian innovation — questions without prior notice after Question Hour", "Midnight session", "Budget hour"], 1, "Started 1962; not in rule books originally.", "Polity (সংবিধান)", "Parliament", 2),

// ── Photosynthesis & Plant Physiology ──
Q("Photosynthesis converts light energy mainly into:", ["Heat energy", "Chemical energy (glucose)", "Sound energy", "Electrical energy"], 1, "6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O (in sunlight/chlorophyll).", "Science (বিজ্ঞান)", "Photosynthesis", 1),
Q("The oxygen released in photosynthesis comes from:", ["CO₂", "Water (photolysis)", "Glucose", "Chlorophyll"], 1, "Proved by isotopic studies — O₂ from H₂O splitting.", "Science (বিজ্ঞান)", "Photosynthesis", 2),
Q("Which factor does NOT directly limit photosynthesis rate?", ["Light intensity", "CO₂ concentration", "Soil colour", "Temperature"], 2, "Light, CO₂, temperature are limiting factors; soil colour isn't.", "Science (বিজ্ঞান)", "Photosynthesis", 2),
Q("Stomata mainly help the leaf in:", ["Absorbing minerals", "Gas exchange & transpiration", "Making seeds", "Storing food"], 1, "Guard cells open/close stomata.", "Science (বিজ্ঞান)", "Photosynthesis", 1),
Q("Xylem transports ___ and phloem transports ___.", ["Food; water", "Water & minerals upward; food (translocation)", "Only oxygen; only CO₂", "Hormones; enzymes"], 1, "Xylem = water up; phloem = food both ways.", "Science (বিজ্ঞান)", "Plant Physiology", 1),
Q("Transpiration pull mainly helps in:", ["Seed dispersal", "Ascent of sap (water rising in tall trees)", "Pollination", "Fruit ripening"], 1, "Cohesion-tension draws water up the xylem.", "Science (বিজ্ঞান)", "Plant Physiology", 2),
Q("The plant hormone that promotes cell elongation in shoots:", ["Abscisic acid", "Auxin", "Ethylene only", "Cytokinin root"], 1, "Auxin (IAA) — also phototropism bending.", "Science (বিজ্ঞান)", "Plant Physiology", 2),
Q("Opening of flowers & ripening of fruits is hastened by hormone:", ["Auxin only", "Ethylene (gas hormone)", "Gibberellin seed", "Abscisic acid"], 1, "Ethylene — ripening hormone, used commercially for mangoes/bananas.", "Science (বিজ্ঞান)", "Plant Physiology", 3),

// ── National Awards ──
Q("India's highest civilian award Bharat Ratna was instituted in:", ["1950", "1954", "1947", "1962"], 1, "First recipients 1954: C. Rajagopalachari, S. Radhakrishnan, C.V. Raman.", "General Knowledge", "Awards", 1),
Q("The order of precedence of civilian awards is:", ["Padma Shri > Padma Bhushan", "Bharat Ratna > Padma Vibhushan > Padma Bhushan > Padma Shri", "Padma Vibhushan highest", "All equal"], 1, "Memorise the ladder B > V > B > S.", "General Knowledge", "Awards", 1),
Q("Highest gallantry award in wartime:", ["Ashoka Chakra", "Param Vir Chakra", "Maha Vir Chakra", "Kirti Chakra"], 1, "PVC (1950); Ashoka Chakra is highest peacetime gallantry.", "General Knowledge", "Awards", 1),
Q("Dadasaheb Phalke Award is given for contribution to:", ["Literature", "Indian cinema", "Sports", "Science"], 1, "First to Devika Rani (1969).", "General Knowledge", "Awards", 1),
Q("Arjuna Award recognises excellence in:", ["Teaching", "Sports (since 1961)", "Bravery", "Farming"], 1, "Major Dhyan Chand Khel Ratna is the highest sporting honour.", "General Knowledge", "Awards", 2),
Q("The Jnanpith Award honours:", ["Scientists", "Literary excellence (since 1965)", "Journalists only", "Painters"], 1, "First winner: G. Sankara Kurup (Malayalam).", "General Knowledge", "Awards", 2),
Q("Nobel Prize ceremonies are held annually on 10 December, the anniversary of:", ["Nobel's birthday", "Alfred Nobel's death", "First award", "Swedish independence"], 1, "Prizes in Stockholm; Peace Prize in Oslo.", "General Knowledge", "Awards", 3),
Q("'Padma' awards are announced every year on the eve of:", ["Independence Day", "Republic Day", "Gandhi Jayanti", "New Year"], 1, "Announced 25 January, presented by the President.", "General Knowledge", "Awards", 1),

// ── CCE & Assessment Design ──
Q("CCE (Continuous & Comprehensive Evaluation) stresses:", ["One annual exam", "Regular assessment of scholastic + co-scholastic areas", "Only oral tests", "No records"], 1, "CBSE's CCE (RTE era) — learning gaps caught early.", "Pedagogy (शिक्षाशास्त्र)", "CCE", 1),
Q("Anecdotal records in CCE are:", ["Final marks lists", "Short notes of significant observed incidents/behaviour", "Attendance registers", "Question banks"], 1, "Useful for attitudes, interests, social skills.", "Pedagogy (शिक्षाशास्त्र)", "CCE", 2),
Q("In grading, a 9-point scale under CCE mainly aimed to:", ["Rank students finely", "Reduce exam stress & subjectivity of marks", "Stop evaluation", "Increase failures"], 1, "Grades A1–E replaced raw marks pressure (CBSE model).", "Pedagogy (शिक्षाशास्त्र)", "CCE", 2),
Q("'Assessment as learning' happens when students:", ["Are only marked", "Self-assess & set their own learning goals", "Copy answers", "Skip tests"], 1, "Metacognition — learners monitor themselves.", "Pedagogy (शिक्षाशास्त्र)", "Assessment", 2),
Q("A test measuring what it claims to measure has:", ["Reliability only", "Validity", "Difficulty", "Length"], 1, "Validity = truth of purpose; reliability = consistency.", "Pedagogy (शिक्षाशास्त्र)", "Assessment", 1),
Q("Same test giving similar scores on repetition shows:", ["Validity", "Reliability", "Bias", "Objectivity of items only"], 1, "Consistency over time/raters = reliability.", "Pedagogy (शिक्षाशास्त्र)", "Assessment", 2),
Q("Which question best tests 'application' level?", ["Define evaporation.", "Why do we see the lightning before hearing thunder? Use it to find distance.", "List states of India.", "Spell 'evaporation'."], 1, "Using a principle in a real situation = application.", "Pedagogy (शिक्षाशास्त्र)", "Assessment", 3),
Q("Portfolio assessment is weakest for:", ["Showing growth over time", "Instant large-group ranking in one sitting", "Self-reflection", "Process skills"], 1, "Portfolios are rich but slow — not for quick mass ranking.", "Pedagogy (शिक्षाशास्त्र)", "Assessment", 3),

// ── MS Word & Office ──
Q("Shortcut to save a document in MS Word:", ["Ctrl + P", "Ctrl + S", "Ctrl + N", "Alt + S"], 1, "Ctrl+S save; Ctrl+P print; Ctrl+N new.", "Computer & ICT", "MS Office", 1),
Q("'Mail Merge' is used to:", ["Send one personalised letter to many people", "Merge two computers", "Delete emails", "Merge images"], 0, "Main document + data source (list) = bulk personalised letters/certificates.", "Computer & ICT", "MS Office", 2),
Q("In Excel, a function must begin with:", ["#", "=", "@ only", "$"], 1, "=SUM(A1:A5) — equals sign starts formulas.", "Computer & ICT", "MS Office", 1),
Q("The extension of a modern Word file is:", [".docx", ".exe", ".ppt", ".xls"], 0, "Word .docx, Excel .xlsx, PowerPoint .pptx.", "Computer & ICT", "MS Office", 1),
Q("Ctrl + Z and Ctrl + Y respectively:", ["Zoom, yank", "Undo, Redo", "Zip, yield", "Zero, yes"], 1, "Universal editing pair.", "Computer & ICT", "MS Office", 1),
Q("In PowerPoint, F5 does:", ["Save", "Start slideshow from beginning", "Print", "Spell-check"], 1, "Shift+F5 starts from current slide.", "Computer & ICT", "MS Office", 2),
Q("'Track Changes' in Word helps in:", ["Tracking flights", "Seeing edits/suggestions by reviewers", "Counting words only", "Auto-translation"], 1, "Essential for editing & official noting work.", "Computer & ICT", "MS Office", 2),
Q("A spreadsheet cell address 'B7' means:", ["Row B, column 7", "Column B, row 7", "Sheet B page 7", "File B7"], 1, "Letter = column, number = row.", "Computer & ICT", "MS Office", 1),

// ── Budget & Fiscal Terms ──
Q("Fiscal deficit means:", ["Total revenue only", "Excess of total expenditure over total receipts (excluding borrowings)", "Export minus import", "Tax collected"], 1, "It shows total borrowing requirement of government.", "Economy (অর্থনীতি)", "Budget Terms", 2),
Q("Revenue deficit occurs when:", ["Revenue expenditure exceeds revenue receipts", "Capital receipts are high", "Exports fall", "GDP falls"], 0, "Government borrowing for daily expenses — unhealthy sign.", "Economy (অর্থনীতি)", "Budget Terms", 2),
Q("'Primary deficit' = Fiscal deficit minus:", ["Tax revenue", "Interest payments", "Subsidies", "Defence spend"], 1, "Shows current borrowing excluding past debt interest.", "Economy (অর্থনীতি)", "Budget Terms", 3),
Q("FRBM Act (2003) mainly aims at:", ["Free imports", "Fiscal discipline — capping deficits & debt", "Fixing MSP", "Bank mergers"], 1, "Fiscal Responsibility & Budget Management.", "Economy (অর্থনীতি)", "Budget Terms", 2),
Q("The Union Budget is presented under Article:", ["110", "112 (Annual Financial Statement)", "117", "266"], 1, "Art 112; 'Budget' word is not in the Constitution.", "Economy (অর্থনীতি)", "Budget Terms", 1),
Q("Direct tax example:", ["GST", "Income Tax", "Customs on imports (indirect)", "GST on hotels"], 1, "Direct = paid by the person on whom levied.", "Economy (অর্থনীতি)", "Budget Terms", 1),
Q("'Capital expenditure' creates:", ["Daily expenses", "Assets (roads, schools, machines)", "Salaries", "Pensions"], 1, "CapEx builds long-term assets; revenue exp is recurring.", "Economy (অর্থনীতি)", "Budget Terms", 1),
Q("Disinvestment means government:", ["Buys PSU shares", "Sells its stake in PSUs", "Closes banks", "Prints money"], 1, "Strategic sale/minority stake sale of public sector units.", "Economy (অর্থনীতি)", "Budget Terms", 2),

// ── Bankim Chandra Deep Dive ──
Q("'আনন্দমঠ' (1882) gave India the song:", ["জনগণমন", "বন্দে মাতরম্", "আমার সোনার বাংলা", "সারে জাহাঁ সে আচ্ছা"], 1, "বন্দে মাতরম্ first published in বঙ্গদর্শন, then in আনন্দমঠ।", "Bengali (বাংলা)", "Bankim Chandra", 1),
Q("Bankim's first Bengali novel:", ["দুর্গেশনন্দিনী (1865)", "কপালকুণ্ডলা", "বিষবৃক্ষ", "কৃষ্ণকান্তের উইল"], 0, "দুর্গেশনন্দিনী — first successful Bengali novel.", "Bengali (বাংলা)", "Bankim Chandra", 1),
Q("'কপালকুণ্ডলা' এর নায়িকার বিখ্যাত প্রশ্ন:", ["'তুমি অধম, তাই বলিয়া আমি উত্তম না হইব কেন?'", "'পথিক, তুমি পথ হারাইয়াছ?' (নবকুমারকে)", "'কে তুমি?'", "'কোথায় যাও?'"], 1, "'পথিক, তুমি পথ হারাইয়াছ?' — কপালকুণ্ডলা নবকুমারকে।", "Bengali (বাংলা)", "Bankim Chandra", 3),
Q("সামাজিক উপন্যাস 'বিষবৃক্ষ' এর কেন্দ্রীয় সমস্যা:", ["বিধবা-বিবাহ ও কুলীন প্রথা", "জমিদারি শোষণ", "স্বদেশী আন্দোলন", "কৃষক বিদ্রোহ"], 0, "নগেন্দ্র-কুন্দনন্দিনী-সূর্যমুখী — বিধবা কুন্দের পরিণতি।", "Bengali (বাংলা)", "Bankim Chandra", 2),
Q("বঙ্কিম সম্পাদিত পত্রিকা:", ["বঙ্গদর্শন", "প্রবাসী", "সবুজপত্র", "ভারতী"], 0, "বঙ্গদর্শন (1872) — বাংলা গদ্য-সাহিত্যের নবজাগরণের মঞ্চ।", "Bengali (বাংলা)", "Bankim Chandra", 1),
Q("'কমলাকান্তের দপ্তর' কোন ধারার রচনা?", ["উপন্যাস", "রসরচনা/ব্যঙ্গাত্মক প্রবন্ধ-সংকলন", "নাটক", "জীবনী"], 1, "কমলাকান্তের আফিম-খোর দৃষ্টিতে সমাজ-দর্শন।", "Bengali (বাংলা)", "Bankim Chandra", 2),
Q("'কৃষ্ণকান্তের উইল' এ ভ্রমর-গোবিন্দলাল কাহিনির মূল দ্বন্দ্ব:", ["ধর্ম বনাম বিজ্ঞান", "কর্তব্য বনাম আকর্ষণ (রোহিণী)", "ধনী বনাম গরিব", "গ্রাম বনাম শহর"], 1, "বঙ্কিমের সর্বশ্রেষ্ঠ মনস্তাত্ত্বিক উপন্যাস হিসেবে খ্যাত।", "Bengali (বাংলা)", "Bankim Chandra", 2),
Q("বঙ্কিমচন্দ্রকে 'সাহিত্য-সম্রাট' বলা হয় কারণ:", ["তিনি রাজা ছিলেন", "তিনি বাংলা উপন্যাস-ধারার প্রতিষ্ঠাতা ও সর্বশ্রেষ্ঠ শিল্পী", "তিনি সবচেয়ে বেশি বই লিখেছেন", "তিনি পত্রিকা ছাপতেন"], 1, "উপন্যাসকে তিনি শিল্পের মর্যাদা দেন।", "Bengali (বাংলা)", "Bankim Chandra", 1),

// ── Chhayavad Poets ──
Q("छायावाद के 'चार स्तंभ' में शामिल नहीं हैं:", ["जयशंकर प्रसाद", "सुमित्रानंदन पंत", "महादेवी वर्मा", "रामधारी सिंह 'दिनकर'"], 3, "दिनकर प्रगतिवाद/राष्ट्रीय धारा के कवि — छायावाद स्तंभ: प्रसाद, पंत, निराला, महादेवी।", "Hindi / हिन्दी", "छायावाद", 2),
Q("'कामायनी' (1935) के रचयिता:", ["सूर्यकांत त्रिपाठी 'निराला'", "जयशंकर प्रसाद", "सुमित्रानंदन पंत", "मैथिलीशरण गुप्त"], 1, "कामायनी — छायावाद का महाकाव्य, मनु-श्रद्धा प्रतीकात्मक।", "Hindi / हिन्दी", "छायावाद", 1),
Q("निराला की प्रसिद्ध लंबी कविता 'राम की शक्तिपूजा' आधारित है:", ["रामायण प्रसंग पर", "महाभारत पर", "कृष्ण-कथा पर", "बौद्ध कथा पर"], 0, "राम-रावण युद्ध पूर्व शक्तिपूजा — छायावादी वीर-रस।", "Hindi / हिन्दी", "छायावाद", 2),
Q("महादेवी वर्मा को कहा जाता है:", ["आधुनिक मीरा", "हिंदी की सरस्वती", "वाणी-पुत्री", "कवयित्री-सम्राज्ञी केवल"], 0, "'आधुनिक मीरा' — 'नीर भरी दुःख की बदली' उनकी पहचान।", "Hindi / हिन्दी", "छायावाद", 1),
Q("पंत की 'चिदंबरा' को किस पुरस्कार से सम्मानित किया गया?", ["भारत रत्न", "ज्ञानपीठ (1968, पहले हिंदी विजेताओं में)", "साहित्य अकादमी केवल", "पद्मश्री"], 1, "पंत — ज्ञानपीठ पाने वाले प्रथम हिंदी कवि (1968)।", "Hindi / हिन्दी", "छायावाद", 3),
Q("छायावाद की प्रमुख विशेषता है:", ["केवल वीर-रस", "प्रकृति-प्रेम, रहस्यभाव, व्यक्तिगत अभिव्यक्ति व सूक्ष्म कल्पना", "केवल समाज-सुधार", "उपदेशात्मकता"], 1, "छायावाद (1920–36) — रोमानी, आत्मनिष्ठ काव्य-धारा।", "Hindi / हिन्दी", "छायावाद", 2),
Q("प्रसाद के नाटकों में प्रसिद्ध है:", ["अंधेर नगरी", "चंद्रगुप्त व ध्रुवस्वामिनी", "भारत जननी", "सत्य हरिश्चंद्र"], 1, "प्रसाद — 'झरना', 'आँसू', 'लहर' काव्य + ऐतिहासिक नाटक।", "Hindi / हिन्दी", "छायावाद", 2),
Q("निराला की 'जुही की कली' व 'तोड़ती पत्थर' दिखाती हैं:", ["केवल प्रेम", "मुक्तछंद का प्रयोग व श्रमिक-संवेदना", "भक्ति-भाव", "हास्य"], 1, "निराला — छंद-मुक्ति के अग्रदूत, 'वह तोड़ती पत्थर' इलाहाबाद के पथ पर।", "Hindi / हिन्दी", "छायावाद", 3),
];
