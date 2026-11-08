/* Apexia · Content Batch 28 — STEP 54. 104 ORIGINAL explained questions
   (13 sections ×8): ratio-proportion mastery, blood relations, prepositions,
   WB districts & HQ, Gandhian movements, Parliament depth, Indian monsoon
   climate, human body systems, Word-Excel mastery, learning theories,
   budget & fiscal policy, Bankim Chandra, Tulsidas. */
import type { BankQ } from "./questionbank";

const Q = (q: string, options: string[], answer: number, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ =>
  ({ q, options, answer, why, subject, topic, source: "Content Batch · Step 54", sourceType: "ORIGINAL", difficulty });

export const batch27Questions: BankQ[] = [
  /* ---------- Mathematics: Ratio & Proportion (+8) ---------- */
  Q("Divide ₹900 in the ratio 2:3:4. The largest share is:", ["₹400", "₹300", "₹450", "₹200"], 0, "Total parts = 9; 1 part = ₹100; largest = 4 × 100 = ₹400.", "Mathematics", "Ratio & Proportion", 1),
  Q("If A:B = 2:3 and B:C = 4:5, then A:C =", ["8:15", "2:5", "8:9", "3:5"], 0, "Make B common (12): A:B = 8:12, B:C = 12:15 → A:C = 8:15.", "Mathematics", "Ratio & Proportion", 3),
  Q("Two numbers are in ratio 3:5 and sum to 64. The smaller number is:", ["24", "40", "32", "16"], 0, "8 parts = 64 → 1 part = 8 → smaller = 3 × 8 = 24.", "Mathematics", "Ratio & Proportion", 1),
  Q("The duplicate ratio of 2:3 is:", ["4:9", "2:3", "8:27", "4:6"], 0, "Duplicate ratio = squares: 2²:3² = 4:9. (Triplicate would be cubes.)", "Mathematics", "Ratio & Proportion", 2),
  Q("Mean proportional between 4 and 9 is:", ["6", "6.5", "5", "36"], 0, "Mean proportional = √(4 × 9) = √36 = 6.", "Mathematics", "Ratio & Proportion", 2),
  Q("A mixture of 20 L has milk and water in 3:1. Milk quantity is:", ["15 L", "5 L", "10 L", "12 L"], 0, "4 parts = 20 L → milk = 3 parts = 15 L.", "Mathematics", "Ratio & Proportion", 1),
  Q("Present ages of father and son are in ratio 4:1 and sum to 50. Son's age:", ["10 years", "40 years", "12 years", "15 years"], 0, "5 parts = 50 → son = 1 part = 10 years (father 40).", "Mathematics", "Ratio & Proportion", 2),
  Q("If x:y = 4:7 and y − x = 12, then y =", ["28", "16", "21", "24"], 0, "Difference = 3 parts = 12 → 1 part = 4 → y = 7 × 4 = 28.", "Mathematics", "Ratio & Proportion", 2),

  /* ---------- Reasoning: Blood Relations (+8) ---------- */
  Q("Rita says, 'This boy is the son of my grandfather's only son.' The boy is Rita's:", ["Brother", "Father", "Cousin", "Uncle"], 0, "Grandfather's only son = Rita's father; the father's son = Rita's brother.", "Reasoning", "Blood Relation", 3),
  Q("A is B's sister. B is C's mother. A is C's:", ["Aunt (maternal, mausi)", "Grandmother", "Sister", "Mother"], 0, "Mother's sister = maternal aunt.", "Reasoning", "Blood Relation", 1),
  Q("Pointing to a woman, Ravi said, 'She is the wife of my mother's only brother.' She is Ravi's:", ["Maternal aunt (mami)", "Sister", "Grandmother", "Cousin"], 0, "Mother's brother = mama; his wife = mami.", "Reasoning", "Blood Relation", 2),
  Q("P is Q's father. Q is R's sister. P is R's:", ["Father", "Uncle", "Brother", "Grandfather"], 0, "Siblings share parents: Q's father P is also R's father.", "Reasoning", "Blood Relation", 1),
  Q("My mother's father is my:", ["Maternal grandfather", "Paternal grandfather", "Maternal uncle", "Father-in-law"], 0, "Mother's father = nana (maternal grandfather).", "Reasoning", "Blood Relation", 1),
  Q("A woman introduces a man: 'His mother is the only daughter of my mother.' The man is her:", ["Son", "Brother", "Nephew through brother", "Husband"], 0, "Only daughter of my mother = the woman herself; his mother = she → he is her son.", "Reasoning", "Blood Relation", 3),
  Q("If X is the brother of Y's wife, X is Y's:", ["Brother-in-law", "Father-in-law", "Son-in-law", "Uncle"], 0, "Wife's brother = brother-in-law (sala in Hindi usage).", "Reasoning", "Blood Relation", 2),
  Q("M is N's daughter, and N is O's wife. O is M's:", ["Father", "Son", "Brother", "Uncle"], 0, "O is husband of M's mother N → O is M's father (family reading).", "Reasoning", "Blood Relation", 2),

  /* ---------- English: Prepositions (+8) ---------- */
  Q("She has been suffering ___ fever since Monday.", ["from", "with", "by", "for"], 0, "Suffer FROM an illness.", "English", "Prepositions", 1),
  Q("He is good ___ mathematics.", ["at", "in", "with", "for"], 0, "Good AT a subject/skill (bad at, weak in also heard — exam key: at).", "English", "Prepositions", 1),
  Q("Divide the sweets ___ the two brothers.", ["between", "among", "within", "amid"], 0, "Between = two; among = more than two.", "English", "Prepositions", 1),
  Q("She prefers tea ___ coffee.", ["to", "than", "over only", "from"], 0, "Prefer X TO Y (not 'than').", "English", "Prepositions", 2),
  Q("The train arrived ___ time for once.", ["on", "in", "at", "by"], 0, "On time = punctually; in time = before deadline.", "English", "Prepositions", 2),
  Q("He died ___ cholera in the epidemic year.", ["of", "from wounds style", "by", "with"], 0, "Die OF a disease; die FROM wounds/overwork.", "English", "Prepositions", 3),
  Q("I congratulated her ___ her success.", ["on", "for result style", "at", "about"], 0, "Congratulate someone ON something.", "English", "Prepositions", 2),
  Q("Beware ___ dogs, says the gate sign.", ["of", "from", "with", "against only"], 0, "Beware OF = be careful of.", "English", "Prepositions", 2),

  /* ---------- WB GK: Districts & Headquarters (+8) ---------- */
  Q("The headquarters of Nadia district is:", ["Krishnanagar", "Nabadwip town", "Ranaghat", "Kalyani"], 0, "Krishnanagar — of Maharaja Krishnachandra fame.", "WB GK", "Districts", 1),
  Q("Berhampore is the headquarters of:", ["Murshidabad district", "Nadia-district", "Malda-district", "Birbhum"], 0, "Berhampore, on the Bhagirathi, HQ of Murshidabad.", "WB GK", "Districts", 1),
  Q("Suri is the headquarters of which district?", ["Birbhum", "Bankura", "Purulia", "Bardhaman"], 0, "Suri — Birbhum (land of red soil and Baul).", "WB GK", "Districts", 2),
  Q("Headquarters of Dakshin Dinajpur:", ["Balurghat", "Raiganj", "Gangarampur town", "Malda Town"], 0, "Balurghat; Raiganj is HQ of Uttar Dinajpur.", "WB GK", "Districts", 2),
  Q("Tamluk is the headquarters of:", ["Purba Medinipur", "Paschim Medinipur", "Jhargram", "Bankura"], 0, "Tamluk — ancient Tamralipti port, HQ of Purba Medinipur.", "WB GK", "Districts", 2),
  Q("Which district's HQ is English Bazar?", ["Malda", "Uttar Dinajpur", "Murshidabad", "Nadia"], 0, "English Bazar = Malda town, mango country.", "WB GK", "Districts", 2),
  Q("Chinsurah is the headquarters of:", ["Hooghly district", "Howrah district", "Nadia again", "Bardhaman"], 0, "Chinsurah (former Dutch colony) — Hooghly HQ.", "WB GK", "Districts", 2),
  Q("Alipurduar district was carved out of:", ["Jalpaiguri district (2014)", "Cooch Behar in 1950", "Darjeeling in 2017", "Uttar Dinajpur"], 0, "Alipurduar became WB's 20th district in 2014 from Jalpaiguri.", "WB GK", "Districts", 3),

  /* ---------- History: Gandhian Movements (+8) ---------- */
  Q("Gandhiji's first satyagraha in India was at:", ["Champaran (1917, indigo ryots)", "Kheda 1918", "Ahmedabad 1918", "Dandi 1930"], 0, "Champaran, Bihar — tinkathia indigo system protest.", "History", "Gandhian Movements", 2),
  Q("The Non-Cooperation Movement was withdrawn in 1922 after:", ["Chauri Chaura violence", "Jallianwala Bagh 1919 earlier", "Simon Commission 1928 later", "Poona Pact 1932 later"], 0, "Feb 1922: a mob killed 22 policemen at Chauri Chaura; Gandhi called off the movement.", "History", "Gandhian Movements", 2),
  Q("The Dandi March (Salt Satyagraha) began on:", ["12 March 1930 from Sabarmati", "6 April 1929", "8 August 1942", "26 January 1930 only pledge day"], 0, "12 March–6 April 1930: Sabarmati to Dandi, salt law broken on 6 April.", "History", "Gandhian Movements", 2),
  Q("The Quit India resolution was passed in August 1942 at:", ["Bombay (Gowalia Tank session)", "Calcutta session", "Lahore 1929 earlier", "Karachi 1931"], 0, "8 August 1942, Bombay AICC — 'Do or Die'.", "History", "Gandhian Movements", 2),
  Q("Who was the first individual satyagrahi in 1940?", ["Vinoba Bhave", "Jawaharlal Nehru second in list", "Patel", "Rajendra Prasad"], 0, "Vinoba Bhave, chosen by Gandhi; Nehru was second.", "History", "Gandhian Movements", 3),
  Q("The Rowlatt Act of 1919 allowed:", ["Detention without trial (the 'Black Act')", "Free press for all", "Indian judges in all courts", "Abolition of salt tax"], 0, "Rowlatt: imprisonment without trial — sparked nationwide hartal & Jallianwala aftermath.", "History", "Gandhian Movements", 2),
  Q("Gandhiji returned to India from South Africa in:", ["1915 (9 January — Pravasi Bharatiya Divas)", "1901 final", "1920", "1893 departure year"], 0, "9 January 1915; Gokhale was his political guru.", "History", "Gandhian Movements", 2),
  Q("'Hind Swaraj', Gandhi's foundational book, was written in:", ["1909 (in Gujarati, aboard ship)", "1920 in jail", "1942", "1888 in London"], 0, "1909, on the voyage from London to South Africa.", "History", "Gandhian Movements", 3),

  /* ---------- Polity: Parliament (+8) ---------- */
  Q("The maximum strength of Rajya Sabha fixed by the Constitution is:", ["250 (238 elected + 12 nominated)", "245", "252", "230"], 0, "Article 80 cap = 250; present strength 245.", "Polity (Indian)", "Parliament", 2),
  Q("Present elected strength of Lok Sabha is:", ["543", "545 with 2 Anglo-Indian old", "552 maximum old reading", "540"], 0, "543 elected seats (Anglo-Indian nomination abolished, 2020).", "Polity (Indian)", "Parliament", 2),
  Q("A Money Bill can be introduced only in:", ["Lok Sabha", "Rajya Sabha", "Either House equally", "State Assembly for centre"], 0, "Article 110: Money Bills originate only in Lok Sabha.", "Polity (Indian)", "Parliament", 1),
  Q("Rajya Sabha must return a Money Bill within:", ["14 days", "30 days", "6 months", "3 months"], 0, "14 days, with recommendations Lok Sabha may reject.", "Polity (Indian)", "Parliament", 2),
  Q("Quorum in either House of Parliament is:", ["One-tenth of total membership", "One-fourth", "Half", "50 members fixed"], 0, "Article 100: one-tenth (55 LS / 25 RS approx).", "Polity (Indian)", "Parliament", 3),
  Q("A joint sitting of Parliament is presided over by:", ["Speaker of Lok Sabha", "Vice-President always", "President himself sits", "Chief Justice"], 0, "Article 108 joint sitting — Lok Sabha Speaker presides.", "Polity (Indian)", "Parliament", 2),
  Q("The first hour of a parliamentary sitting is:", ["Question Hour", "Zero Hour at noon start", "Calling Attention slot", "Private members' time"], 0, "Question Hour = first hour; Zero Hour follows it (Indian innovation, 1962).", "Polity (Indian)", "Parliament", 1),
  Q("Who is the Leader of the Lok Sabha by convention?", ["The Prime Minister (if member of LS)", "Speaker", "Home Minister always", "President's nominee"], 0, "PM leads the House if he sits in Lok Sabha; else a senior minister.", "Polity (Indian)", "Parliament", 3),

  /* ---------- Geography (India): Monsoon Climate (+8) ---------- */
  Q("The southwest monsoon first hits the Indian mainland at:", ["Kerala coast (around 1 June)", "Odisha coast first", "Gujarat first", "Bengal coast first"], 0, "Onset over Kerala ~1 June, then advances north.", "Geography (India)", "Climate", 1),
  Q("'October heat' is felt when:", ["Retreating monsoon brings clear skies & humid heat", "Peak winter cold", "Pre-monsoon storms only", "Western disturbances peak"], 0, "Oct–Nov retreat: high humidity + rising temp = October heat.", "Geography (India)", "Climate", 2),
  Q("Western disturbances bring winter rain to:", ["North-west India (Punjab–Delhi–western UP)", "Kerala only", "Tamil Nadu mainly NE monsoon", "Assam in January only"], 0, "Mediterranean-origin lows — vital for rabi wheat.", "Geography (India)", "Climate", 2),
  Q("The northeast (retreating) monsoon gives maximum rain to:", ["Tamil Nadu coast (Oct–Dec)", "Kerala in June", "Punjab in July", "Bengal in May"], 0, "Coromandel coast gets its main rain Oct–December.", "Geography (India)", "Climate", 2),
  Q("Loo is:", ["Hot dry wind of north India in summer", "Cold wave", "Coastal breeze", "Monsoon cloud type"], 0, "Loo blows May–June over the northern plains.", "Geography (India)", "Climate", 1),
  Q("Which factor mainly causes India's monsoon reversal of winds?", ["Differential heating of land & sea + ITCZ shift", "Earth's rotation alone stops", "Ocean tides", "Himalayan snowfall only"], 0, "Land-sea thermal contrast shifts pressure & the ITCZ seasonally.", "Geography (India)", "Climate", 3),
  Q("'Break in monsoon' means:", ["A dry spell within the rainy season when the trough shifts to the foothills", "Monsoon withdrawn forever", "Cyclone landfall day", "Winter onset"], 0, "Trough at Himalayan foothills → plains dry, hills flood-prone.", "Geography (India)", "Climate", 3),
  Q("Highest annual rainfall variability (least reliable rain) is in:", ["Western Rajasthan (Thar)", "Meghalaya plateau", "Kerala coast", "Assam valley"], 0, "Desert margins: low mean & highest variability.", "Geography (India)", "Climate", 2),

  /* ---------- General Science: Human Body (+8) ---------- */
  Q("The largest organ of the human body is:", ["Skin", "Liver", "Brain", "Lung"], 0, "Skin (~2 m² in adults); liver is the largest internal organ/gland.", "General Science", "Human Body", 1),
  Q("Bile is produced by the liver and stored in:", ["Gall bladder", "Pancreas", "Spleen", "Appendix"], 0, "Gall bladder stores & concentrates bile for fat digestion.", "General Science", "Human Body", 1),
  Q("The windpipe is also called:", ["Trachea", "Oesophagus food pipe", "Larynx is voice box above", "Bronchus branch"], 0, "Trachea → bronchi → lungs; oesophagus carries food.", "General Science", "Human Body", 1),
  Q("Which blood cells carry oxygen?", ["Red blood cells (haemoglobin)", "White cells fight", "Platelets clot", "Plasma cells"], 0, "RBC haemoglobin binds O₂.", "General Science", "Human Body", 1),
  Q("Normal human body has how many bones (adult)?", ["206", "305 at birth merges", "214", "198"], 0, "Adults 206; babies ~300, many fuse with age.", "General Science", "Human Body", 1),
  Q("Insulin is secreted by which cells of the pancreas?", ["Beta cells of islets of Langerhans", "Alpha cells", "Acinar cells", "Delta cells"], 0, "Beta cells → insulin (lowers blood glucose).", "General Science", "Human Body", 2),
  Q("The master gland controlling other endocrine glands:", ["Pituitary", "Thyroid largest endocrine", "Adrenal emergency", "Pineal sleep"], 0, "Pituitary — 'master gland' under hypothalamus control.", "General Science", "Human Body", 2),
  Q("Where does most absorption of digested food occur?", ["Small intestine (villi)", "Stomach acid churn", "Large intestine water mainly", "Liver storage"], 0, "Villi massively increase surface area for absorption.", "General Science", "Human Body", 2),

  /* ---------- Computer: Word & Excel (+8) ---------- */
  Q("In MS Word, Ctrl + B does:", ["Bold", "Bookmark insert", "Bullets only", "Border"], 0, "B = Bold, I = Italic, U = Underline.", "Computer & IT", "Office Tools", 1),
  Q("Default file extension of Excel workbooks (modern) is:", [".xlsx", ".docx", ".xlsm macro-enabled only", ".accdb"], 0, ".xlsx since Office 2007 (XML format).", "Computer & IT", "Office Tools", 1),
  Q("In Excel, a formula always begins with:", ["= sign", "# sign", "@ always", "$ always"], 0, "=SUM(A1:A5) — equals sign starts formulas.", "Computer & IT", "Office Tools", 1),
  Q("Intersection of a row and a column in Excel is a:", ["Cell", "Range block", "Sheet", "Field only in Access"], 0, "Cell — addressed like B7 (column-row).", "Computer & IT", "Office Tools", 1),
  Q("Word feature to merge letters with an address list is:", ["Mail Merge", "Track Changes review", "Styles set", "WordArt"], 0, "Mail Merge = personalised bulk letters/labels.", "Computer & IT", "Office Tools", 2),
  Q("Which Excel function counts only numeric entries?", ["COUNT", "COUNTA counts non-empty", "SUM adds", "LEN text length"], 0, "COUNT = numbers only; COUNTA includes text-filled cells.", "Computer & IT", "Office Tools", 3),
  Q("'Track Changes' in Word is used during:", ["Reviewing/editing drafts (shows insertions-deletions)", "Printing only", "Mail merge run", "Spelling check alone"], 0, "Track Changes records every edit for accept/reject.", "Computer & IT", "Office Tools", 2),
  Q("Freeze Panes in Excel helps to:", ["Keep headings visible while scrolling", "Stop calculation", "Lock file with password only", "Merge cells"], 0, "Freeze top row/column for long tables.", "Computer & IT", "Office Tools", 2),

  /* ---------- Pedagogy: Learning Theories (+8) ---------- */
  Q("Piaget's stage for ages ~7–11 (logic on concrete objects) is:", ["Concrete Operational", "Sensory-Motor 0-2", "Pre-Operational 2-7 egocentric", "Formal Operational 11+"], 0, "Conservation & reversibility arrive in concrete operations.", "Pedagogy (Child Dev & Teaching)", "Learning Theories", 2),
  Q("Vygotsky's 'ZPD' means:", ["Zone of Proximal Development — gap between solo & guided ability", "Zero Practice Day", "Zone of Perfect Development final", "Zonal Plan Document"], 0, "Teach inside the ZPD with scaffolding (MKOs).", "Pedagogy (Child Dev & Teaching)", "Learning Theories", 2),
  Q("Kohlberg's moral stages end (highest) at:", ["Universal ethical principles", "Good-boy approval", "Law & order stage 4", "Punishment-obedience stage 1"], 0, "Post-conventional level: principled conscience (Stage 6).", "Pedagogy (Child Dev & Teaching)", "Learning Theories", 3),
  Q("Bloom's highest level in the revised taxonomy is:", ["Create", "Remember base", "Apply", "Evaluate below create in revised"], 0, "Revised Bloom: Remember→…→Evaluate→Create (top).", "Pedagogy (Child Dev & Teaching)", "Learning Theories", 2),
  Q("Bruner advocated of 'spiral curriculum' also gave modes enactive-iconic-___:", ["Symbolic", "Static", "Sensory only Piaget word", "Social alone"], 0, "Enactive (action) → Iconic (image) → Symbolic (language).", "Pedagogy (Child Dev & Teaching)", "Learning Theories", 3),
  Q("Classical conditioning (Pavlov) learning is by:", ["Association between stimuli", "Trial & error Thorndike", "Insight sudden", "Observation model"], 0, "Bell + food → salivation to bell alone.", "Pedagogy (Child Dev & Teaching)", "Learning Theories", 1),
  Q("Thorndike's 'Law of Effect' says responses followed by satisfaction are:", ["Stamped in (strengthened)", "Forgotten at once", "Punished", "Transferred always"], 0, "Pleasant consequences strengthen stimulus-response bonds.", "Pedagogy (Child Dev & Teaching)", "Learning Theories", 2),
  Q("Erikson's crisis of adolescence (12–18) is:", ["Identity vs Role Confusion", "Trust vs Mistrust infancy", "Industry vs Inferiority school age", "Intimacy vs Isolation adult"], 0, "'Who am I?' — the adolescent identity question.", "Pedagogy (Child Dev & Teaching)", "Learning Theories", 3),

  /* ---------- Economy: Budget & Fiscal (+8) ---------- */
  Q("The Union Budget is presented under which Article?", ["Article 112 (Annual Financial Statement)", "Article 110 money bill def", "Article 266 fund", "Article 117 special"], 0, "Art 112: President causes the AFS to be laid before Parliament.", "Economy (India)", "Budget & Fiscal", 2),
  Q("Fiscal deficit = Total expenditure minus:", ["Total receipts excluding borrowings", "Revenue receipts only", "Tax revenue only", "Plan receipts"], 0, "Fiscal deficit = borrowing requirement of government.", "Economy (India)", "Budget & Fiscal", 3),
  Q("Primary deficit is fiscal deficit minus:", ["Interest payments", "Subsidies", "Defence spend", "Capital spend"], 0, "Primary deficit shows current-year borrowing need beyond interest burden.", "Economy (India)", "Budget & Fiscal", 3),
  Q("Which is a direct tax?", ["Income tax", "GST indirect", "Customs indirect", "Excise now in GST mostly"], 0, "Direct tax: burden cannot be shifted (income/corporation tax).", "Economy (India)", "Budget & Fiscal", 1),
  Q("FRBM Act primarily targets:", ["Fiscal deficit & debt discipline of government", "Bank NPAs directly", "Stock markets", "State panchayat funds only"], 0, "Fiscal Responsibility & Budget Management Act, 2003.", "Economy (India)", "Budget & Fiscal", 2),
  Q("Revenue expenditure example:", ["Salaries & subsidies (no asset created)", "Building a highway asset", "Buying land asset", "Loan given recoverable"], 0, "Revenue spend neither creates assets nor reduces liability.", "Economy (India)", "Budget & Fiscal", 2),
  Q("'Vote on Account' is needed when:", ["Budget cannot be passed before the financial year begins", "Elections in states only", "Money bill rejected in RS", "CAG audit pending"], 0, "Interim grant for a few months' expenditure (Art 116).", "Economy (India)", "Budget & Fiscal", 3),
  Q("GST Council is chaired by:", ["Union Finance Minister", "Prime Minister", "RBI Governor", "NITI Vice-Chair"], 0, "Art 279A: Union FM chairs; state FMs are members.", "Economy (India)", "Budget & Fiscal", 2),

  /* ---------- Bengali Literature: Bankim Chandra (+8) ---------- */
  Q("‘আনন্দমঠ’ উপন্যাসের রচয়িতা:", ["বঙ্কিমচন্দ্র চট্টোপাধ্যায়", "শরৎচন্দ্র", "তারাশঙ্কর", "বিভূতিভূষণ"], 0, "আনন্দমঠ (১৮৮২)—এখানেই ‘বন্দে মাতরম্’ গান।", "Bengali / বাংলা", "সাহিত্য", 1),
  Q("বাংলা সাহিত্যের প্রথম সার্থক উপন্যাস ধরা হয়:", ["দুর্গেশনন্দিনী (১৮৬৫)", "রাজমোহনের স্ত্রী ইংরেজি", "আলালের ঘরের দুলাল আগে তবে ব্যঙ্গাত্মক", "কপালকুণ্ডলা ১৮৬৬"], 0, "বঙ্কিমের দুর্গেশনন্দিনী (১৮৬৫) প্রথম সার্থক বাংলা উপন্যাস।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("‘বঙ্গদর্শন’ পত্রিকার সম্পাদক ছিলেন:", ["বঙ্কিমচন্দ্র", "অক্ষয়কুমার দত্ত তত্ত্ববোধিনী", "ঈশ্বর গুপ্ত সংবাদ প্রভাকর", "দ্বিজেন্দ্রনাথ ঠাকুর"], 0, "বঙ্গদর্শন (১৮৭২) বঙ্কিমের সম্পাদনায় সাহিত্য-আন্দোলনের কেন্দ্র।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("‘কপালকুণ্ডলা’ উপন্যাসের নায়িকা বড় হয়েছে:", ["কাপালিকের পালনে (জঙ্গল-আশ্রমে)", "কলকাতার জমিদার বাড়িতে", "নৌকার মাঝিদের কাছে", "মিশনারি স্কুলে"], 0, "কাপালিক-পালিতা কপালকুণ্ডলা—‘পথিক, তুমি পথ হারাইয়াছ?’ বিখ্যাত উক্তি।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("বঙ্কিমচন্দ্রের ব্যঙ্গ-রচনা সংকলন:", ["কমলাকান্তের দপ্তর", "হুতোম প্যাঁচার নকশা কালীপ্রসন্ন", "বুড়ো শালিকের ঘাড়ে রোঁ", "সধবার একাদশী"], 0, "কমলাকান্ত ছদ্মনামে বঙ্কিমের ব্যঙ্গ-প্রবন্ধমালা।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("‘Rajmohan's Wife’ (1864) is notable as:", ["Bankim's English novel — among the first Indian English novels", "His last work", "A translation of Anandamath", "A play by Madhusudan"], 0, "ধারাবাহিকভাবে Indian Field পত্রিকায় প্রকাশিত ইংরেজি উপন্যাস।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("‘বিষবৃক্ষ’ উপন্যাসের কেন্দ্রীয় নারী চরিত্র:", ["কুন্দনন্দিনী", "কপালকুণ্ডলা", "রোহিণী কৃষ্ণকান্ডের উইল", "ভ্রমর"], 0, "বিষবৃক্ষে নগেন্দ্রনাথ-সূর্যমুখী-কুন্দনন্দিনী ত্রিভুজ।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("বঙ্কিমচন্দ্রকে বলা হয়:", ["সাহিত্যসম্রাট", "কবিগুরু Tagore", "বিদ্যাসাগর গদ্যের জনক অন্য মতে", "কথাশিল্পী শরৎচন্দ্র"], 0, "উপন্যাস-সাহিত্যে অবদানের জন্য ‘সাহিত্যসম্রাট’ উপাধি।", "Bengali / বাংলা", "সাহিত্য", 1),

  /* ---------- Hindi Literature: Tulsidas & Bhakti (+8) ---------- */
  Q("'रामचरितमानस' की भाषा है:", ["अवधी", "ब्रजभाषा", "खड़ी बोली आधुनिक", "मैथिली"], 0, "तुलसीदास ने अवधी में रामकथा को जन-जन तक पहुँचाया।", "Hindi / हिन्दी", "साहित्य", 1),
  Q("'विनयपत्रिका' के रचयिता:", ["तुलसीदास", "सूरदास", "कबीर", "मीरा"], 0, "विनयपत्रिका — तुलसी की आत्मनिवेदन-परक रचना (ब्रजभाषा पद)।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("'हनुमान चालीसा' की रचना परंपरागत रूप से किससे जुड़ी है?", ["तुलसीदास", "वाल्मीकि संस्कृत", "कंबन तमिल", "एकनाथ"], 0, "चालीस चौपाइयों की यह स्तुति तुलसीदास से जुड़ी मानी जाती है।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("'कवितावली' और 'गीतावली' किसकी रचनाएँ हैं?", ["तुलसीदास", "केशवदास की कविप्रिया अलग", "भूषण की शिवराजभूषण", "बिहारी सतसई"], 0, "दोनों तुलसी की रामकथा-परक रचनाएँ हैं।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("सूरदास की प्रमुख रचना:", ["सूरसागर", "रामचरितमानस तुलसी", "पद्मावत जायसी", "मधुमालती"], 0, "सूरसागर — कृष्ण-भक्ति के पदों का सागर (ब्रजभाषा)।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("कबीर की वाणी का संग्रह कहलाता है:", ["बीजक में", "गुरु ग्रंथ साहिब में", "साखी-सबद-रमैनी में", "उपर्युक्त सभी में"], 3, "कबीर वाणी साखी-सबद-रमैनी में मिलती है; बीजक व गुरुग्रंथ दोनों में संकलन है — अतः सभी जुड़े हैं।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'पद्मावत' के रचयिता मलिक मुहम्मद जायसी किस धारा के कवि हैं?", ["सूफी प्रेमाख्यान धारा", "रीतिकाल", "वीरगाथा काल", "छायावाद"], 0, "पद्मावत (1540) सूफी प्रेमाख्यान परंपरा का शिखर है।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("मीराबाई की भक्ति किस भाव की मानी जाती है?", ["माधुर्य भाव (कृष्ण-प्रेमिका भाव)", "दास्य केवल", "सख्य भाव", "वात्सल्य"], 0, "मीरा की कृष्ण-भक्ति माधुर्य भाव की पराकाष्ठा है।", "Hindi / हिन्दी", "साहित्य", 2),
];
