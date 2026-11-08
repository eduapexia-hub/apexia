/* Apexia · Content Batch 30 — STEP 56. 104 ORIGINAL explained questions
   (13 sections ×8): simple-compound interest, coding-decoding advanced,
   tenses mastery, Kolkata heritage institutions, Bengal revolutionaries,
   state government, physical India, elements & compounds, internet mastery,
   classroom management, Census 2011, Vidyasagar, Premchand. */
import type { BankQ } from "./questionbank";

const Q = (q: string, options: string[], answer: number, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ =>
  ({ q, options, answer, why, subject, topic, source: "Content Batch · Step 56", sourceType: "ORIGINAL", difficulty });

export const batch29Questions: BankQ[] = [
  /* ---------- Mathematics: Interest (+8) ---------- */
  Q("Simple interest on ₹1,000 at 5% per year for 2 years:", ["₹100", "₹50", "₹150", "₹200"], 0, "SI = PRT/100 = 1000×5×2/100 = ₹100.", "Mathematics", "Interest", 1),
  Q("Compound interest on ₹1,000 at 10% p.a. for 2 years:", ["₹210", "₹200", "₹100", "₹221"], 0, "Amount = 1000 × 1.1² = ₹1,210 → CI = ₹210 (SI would be ₹200).", "Mathematics", "Interest", 2),
  Q("Difference between CI and SI on ₹10,000 at 10% for 2 years:", ["₹100", "₹10", "₹200", "₹1,000"], 0, "Trick formula for 2 years: P(r/100)² = 10000 × 0.01 = ₹100.", "Mathematics", "Interest", 3),
  Q("At what rate will ₹5,000 earn ₹500 SI in 2 years?", ["5%", "10%", "2.5%", "8%"], 0, "R = SI×100/(P×T) = 50000/10000 = 5%.", "Mathematics", "Interest", 2),
  Q("₹8,000 becomes ₹9,261 at 5% compound in how many years? (1.05³ = 1.157625)", ["3 years", "2 years", "4 years", "5 years"], 0, "9261/8000 = 1.157625 = 1.05³ → 3 years.", "Mathematics", "Interest", 3),
  Q("If a sum doubles itself in 10 years at simple interest, the rate is:", ["10% per year", "5% per year", "20% per year", "8% per year"], 0, "SI needed = P itself → rate = 100/10 = 10%.", "Mathematics", "Interest", 2),
  Q("SI on ₹2,500 at 6% for 3 years:", ["₹450", "₹300", "₹150", "₹600"], 0, "2500×6×3/100 = ₹450.", "Mathematics", "Interest", 1),
  Q("CI compounded half-yearly means interest is calculated:", ["Every 6 months (rate halved, periods doubled)", "Only once a year", "Every month", "At maturity only once"], 0, "Half-yearly: use r/2 and 2n periods.", "Mathematics", "Interest", 3),

  /* ---------- Reasoning: Coding-Decoding (+8) ---------- */
  Q("In a code, letters shift alternately +1, −1, +1... (A→B, B→A, C→D). Following this, 'CAT' becomes:", ["DZU", "DBU", "EZU", "DAT"], 0, "C+1=D, A−1=Z, T+1=U → DZU.", "Reasoning", "Coding-Decoding", 3),
  Q("If CAT = 24 (sum of positions C3+A1+T20), then DOG =", ["26 (4+15+7)", "24", "30", "22"], 0, "D4+O15+G7 = 26.", "Reasoning", "Coding-Decoding", 2),
  Q("In a code, 'MANGO' is 'NZOHP' (+1 each). Then 'APPLE' is:", ["BQQMF", "ZOOKD", "BPPLE", "APPLF"], 0, "Each letter +1: A→B, P→Q, P→Q, L→M, E→F.", "Reasoning", "Coding-Decoding", 1),
  Q("If 'TEA' is coded as '20-5-1' (positions), 'COFFEE' begins with:", ["3-15 (C-O)", "3-14", "4-15", "3-16"], 0, "C=3, O=15.", "Reasoning", "Coding-Decoding", 1),
  Q("Z → A, Y → B, X → C... this opposite-letter code is called:", ["Atbash-type reversal (A↔Z pairs)", "Caesar +3", "Keyboard shift", "Number code"], 0, "Opposite pairs sum to 27: A(1)+Z(26)=27.", "Reasoning", "Coding-Decoding", 2),
  Q("If BOOK = 43 (2+15+15+11), then PEN =", ["35 (16+5+14)", "33", "36", "34"], 0, "P16+E5+N14 = 35.", "Reasoning", "Coding-Decoding", 2),
  Q("Code: 'sun rises east' = 'ka mi ta'; 'sun sets west' = 'ka zi pa'. Code for 'sun':", ["ka", "mi", "ta", "zi"], 0, "Common word in both sentences = sun; common code = ka.", "Reasoning", "Coding-Decoding", 3),
  Q("If DELHI is written as EFMIJ, KOLKATA will be:", ["LPMLBUB", "JNKJZUZ", "LPMLBUC", "KPLKATA"], 0, "Shift each letter +1: K→L, O→P, L→M, K→L, A→B, T→U, A→B = LPMLBUB.", "Reasoning", "Coding-Decoding", 2),

  /* ---------- English: Tenses (+8) ---------- */
  Q("By this time tomorrow, I ___ my exam.", ["shall have finished", "finish yesterday sense", "am finish", "finished last"], 0, "Future perfect: will/shall + have + V3 for completion before a future point.", "English", "Tenses", 2),
  Q("She ___ to school every day (habit).", ["goes", "go yesterday", "is go", "gone"], 0, "Daily habit = simple present; she → goes.", "English", "Tenses", 1),
  Q("When I reached the station, the train ___ already.", ["had left", "leaves habit", "will leave", "leave"], 0, "Earlier past action = past perfect (had + V3).", "English", "Tenses", 2),
  Q("Look! The baby ___ .", ["is crying", "cries daily habit different sense", "cried yesterday", "will cry tomorrow"], 0, "Happening now (Look!) = present continuous.", "English", "Tenses", 1),
  Q("He has lived here ___ 2015.", ["since", "for 10 years duration style", "from starting only with to", "by"], 0, "Since + point of time; for + duration.", "English", "Tenses", 2),
  Q("If it rains tomorrow, we ___ at home.", ["will stay", "would stayed", "stayed yesterday", "stay habit reading"], 0, "First conditional: if + present, will + verb.", "English", "Tenses", 2),
  Q("The earth ___ round the sun.", ["moves", "moved once", "is move", "will move tomorrow"], 0, "Universal truth = simple present.", "English", "Tenses", 1),
  Q("I ___ this film before (experience by now).", ["have seen", "see daily", "saw yesterday pinpoint", "am see"], 0, "Experience up to now = present perfect (have + V3).", "English", "Tenses", 2),

  /* ---------- WB GK: Kolkata Heritage (+8) ---------- */
  Q("The Asiatic Society of Bengal was founded in 1784 by:", ["Sir William Jones", "Warren Hastings patron-era", "Rammohan Roy 1828 Brahmo year", "Vidyasagar"], 0, "1784, Kolkata — William Jones, father of comparative philology.", "WB GK", "Kolkata Heritage", 2),
  Q("Indian Museum, Kolkata (1814) is India's:", ["Oldest and largest museum", "First zoo 1876 Alipore", "First metro 1984", "First university 1857"], 0, "Founded 1814 — the 'Jadughar' on Chowringhee.", "WB GK", "Kolkata Heritage", 2),
  Q("University of Calcutta was established in:", ["1857 (with Bombay & Madras)", "1862 HC year", "1882", "1916 BHU year"], 0, "1857 — among India's first three modern universities.", "WB GK", "Kolkata Heritage", 2),
  Q("Hindu College (1817), later Presidency University, was co-founded with help of:", ["David Hare (watchmaker-educator)", "Only Carey at Serampore", "Tagore 1901", "Ashutosh Mukherjee VC later"], 0, "David Hare & Rammohan-era reformers; Hare's statue stands nearby.", "WB GK", "Kolkata Heritage", 3),
  Q("Victoria Memorial was opened to the public in:", ["1921 (built 1906–21, Lord Curzon's conception)", "1901 Victoria died", "1947", "1876"], 0, "White Makrana marble icon on the Maidan.", "WB GK", "Kolkata Heritage", 2),
  Q("Rabindra Setu (Howrah Bridge) was commissioned in:", ["1943", "1965 Vidyasagar Setu later", "1936 first plan only", "2000"], 0, "Steel cantilever giant of 1943; renamed Rabindra Setu 1965.", "WB GK", "Kolkata Heritage", 2),
  Q("National Library of India at Belvedere, Kolkata is India's:", ["Largest library by volume count", "First public library at Metcalfe 1836 lineage", "Only children library", "Parliament library Delhi"], 0, "Largest library in India, in the former Lt. Governor's residence.", "WB GK", "Kolkata Heritage", 3),
  Q("Kolkata's Alipore Zoological Gardens opened in:", ["1876 (among India's oldest zoos)", "1814 museum year", "1984", "1956"], 0, "Alipore Zoo (1876) — home once to the Aldabra tortoise Adwaita lore.", "WB GK", "Kolkata Heritage", 3),

  /* ---------- History: Bengal Revolutionaries (+8) ---------- */
  Q("Anushilan Samiti, the revolutionary society, was founded in Calcutta in:", ["1902 (Pramathanath Mitra circle; Dhaka branch under Pulin Behari Das)", "1885 Congress year", "1920", "1942"], 0, "1902 — gymnasium-culture cover for revolutionary training.", "History", "Bengal Revolutionaries", 3),
  Q("Khudiram Bose was hanged in 1908 for the Muzaffarpur bombing attempt on:", ["Kingsford (district judge; the bomb killed the Kennedy ladies instead)", "Curzon viceroy", "Fuller Lt Governor survived Dhaka", "Hardinge 1912 Delhi survived"], 0, "Muzaffarpur, 30 April 1908 with Prafulla Chaki; Khudiram hanged at 18.", "History", "Bengal Revolutionaries", 3),
  Q("In the Alipore Bomb Case (1908), who was acquitted & later became a sage at Pondicherry?", ["Aurobindo Ghose", "Barin Ghose convicted brother", "Kanailal Dutta hanged", "Ullaskar Dutta"], 0, "Aurobindo defended by Chittaranjan Das; acquitted 1909.", "History", "Bengal Revolutionaries", 2),
  Q("The Chittagong Armoury Raid (1930) was led by:", ["Surya Sen (Masterda)", "Bagha Jatin 1915 earlier", "Rash Behari Bose 1912", "Subhas Bose INA 1943"], 0, "18 April 1930 — armouries seized, provisional revolutionary government proclaimed.", "History", "Bengal Revolutionaries", 2),
  Q("Bina Das is remembered for:", ["Shooting at Governor Stanley Jackson at Calcutta University convocation (1932)", "Leading INA women regiment (that was Lakshmi Sahgal)", "Chittagong raid commander", "First woman CM"], 0, "1932 convocation attempt; she survived imprisonment to become an MLA later.", "History", "Bengal Revolutionaries", 3),
  Q("Matangini Hazra, martyred in 1942 at Tamluk, was aged about:", ["73 years (Gandhi-buri of Bengal)", "25", "40", "18"], 0, "Shot holding the flag at Tamluk police station, Quit India — 'Bande Mataram' on her lips.", "History", "Bengal Revolutionaries", 3),
  Q("Bagha Jatin (Jatindranath Mukherjee) died in 1915 after a gunfight at:", ["Balasore (Buribalam river banks, Odisha)", "Chittagong hills", "Delhi", "Midnapore town"], 0, "Indo-German arms plot; died heroically at Balasore, 1915.", "History", "Bengal Revolutionaries", 3),
  Q("The newspaper 'Jugantar' was associated with:", ["Revolutionary nationalism (Barin Ghose-Aurobindo circle)", "Only Congress moderates' Bengal paper at start", "British loyalist press", "Communist party 1942 launch"], 0, "Jugantar (1906) spread the cult of the bomb & shakti among Bengal youth.", "History", "Bengal Revolutionaries", 2),

  /* ---------- Polity: State Government (+8) ---------- */
  Q("The Governor of a state is appointed by:", ["President of India", "Chief Minister", "Prime Minister directly signs", "State Assembly election"], 0, "Article 155: President appoints; Governor holds office at President's pleasure.", "Polity (Indian)", "State Government", 1),
  Q("Real executive head of a state government is:", ["Chief Minister (Governor is nominal head)", "Governor decides all daily", "Chief Secretary appointed IAS", "Speaker"], 0, "Like PM at Centre — CM leads the Council of Ministers (Art 163-164).", "Polity (Indian)", "State Government", 1),
  Q("West Bengal's legislature is:", ["Unicameral (only Vidhan Sabha since 1969 council abolished)", "Bicameral now", "No assembly UT model", "Only council"], 0, "WB Legislative Council abolished in 1969.", "Polity (Indian)", "State Government", 2),
  Q("A state can create/abolish a Legislative Council under:", ["Article 169 (Parliament by law on Assembly resolution)", "Article 368 only", "Governor's order", "President's rule auto"], 0, "Assembly passes special-majority resolution → Parliament legislates.", "Polity (Indian)", "State Government", 3),
  Q("Money Bills in a state can be introduced only in:", ["Legislative Assembly", "Legislative Council equal", "Governor's office", "Rajya Sabha"], 0, "Like Lok Sabha at Centre — Assembly controls money.", "Polity (Indian)", "State Government", 2),
  Q("The Advocate General of a state corresponds to which Union office?", ["Attorney General of India", "Solicitor translator", "CAG auditor", "UPSC chair"], 0, "Art 165 Advocate General ~ Art 76 Attorney General.", "Polity (Indian)", "State Government", 2),
  Q("Governor's power to issue ordinances in a state is under:", ["Article 213", "Article 123 President centre", "Article 352", "Article 356 President rule"], 0, "Art 213 state ordinances when legislature not in session.", "Polity (Indian)", "State Government", 3),
  Q("Which list contains 'police' and 'public order' for states?", ["State List (List II)", "Union List defence side", "Concurrent List marriage side", "Residuary centre"], 0, "Police & public order = State subjects (Entry 1-2, List II).", "Polity (Indian)", "State Government", 2),

  /* ---------- Geography (India): Physical (+8) ---------- */
  Q("The Himalayas extend in an arc of about:", ["2,400 km", "1,200 km", "3,600 km", "800 km"], 0, "Indus to Brahmaputra bend ~2,400 km.", "Geography (India)", "Physical", 2),
  Q("The southernmost Himalayan range (foothills) is:", ["Shiwalik", "Himadri highest snow", "Himachal middle", "Trans-Himalaya Karakoram beyond"], 0, "Shiwalik: youngest, foothill range (bhabar-terai below).", "Geography (India)", "Physical", 1),
  Q("Mt. K2 (Godwin-Austen) lies in the:", ["Karakoram range", "Zaskar", "Pir Panjal", "Shiwalik"], 0, "K2, world's 2nd highest, in Karakoram (PoK region).", "Geography (India)", "Physical", 2),
  Q("The Deccan Plateau is largely made of:", ["Basalt lava rock (Deccan Traps)", "Only sandstone", "Ice deposits", "Coral"], 0, "Volcanic basalt from end-Cretaceous eruptions; black cotton soil.", "Geography (India)", "Physical", 2),
  Q("Western Ghats' highest peak is:", ["Anamudi (2,695 m, Kerala)", "Doddabetta Nilgiri TN", "Mahendragiri Odisha side eastern", "Guru Shikhar Aravali Rajasthan"], 0, "Anamudi — highest peak of peninsular India.", "Geography (India)", "Physical", 2),
  Q("The Tropic of Cancer passes through how many Indian states?", ["8 (incl. West Bengal)", "7", "9", "6"], 0, "Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, WB, Tripura, Mizoram.", "Geography (India)", "Physical", 3),
  Q("The 'Doab' means land between:", ["Two rivers", "Two mountains", "Sea & lagoon", "Desert dunes"], 0, "Do (two) + ab (water) — Ganga-Yamuna doab is the classic.", "Geography (India)", "Physical", 1),
  Q("India's only active volcano is at:", ["Barren Island (Andaman Sea)", "Narcondam dormant", "Lakshadweep coral", "Deccan hills"], 0, "Barren Island erupted in recent decades; Narcondam is dormant.", "Geography (India)", "Physical", 3),

  /* ---------- General Science: Elements & Compounds (+8) ---------- */
  Q("Chemical symbol of gold is:", ["Au", "Ag silver", "Gd gadolinium", "Go no element"], 0, "Au from Latin 'aurum'.", "General Science", "Chemistry Basics", 1),
  Q("Atomic number of carbon is:", ["6", "12 atomic mass", "8 oxygen", "14 silicon"], 0, "Carbon: 6 protons (mass number 12 is the trap).", "General Science", "Chemistry Basics", 1),
  Q("Common name of Ca(OH)₂ is:", ["Slaked lime", "Quick lime CaO", "Limestone CaCO3", "Gypsum"], 0, "CaO + water → slaked lime (whitewash).", "General Science", "Chemistry Basics", 2),
  Q("Which gas is used in balloons & as inert shield in welding — lightest noble gas after hydrogen comparison is:", ["Helium", "Neon sign tubes", "Argon bulb fill", "Xenon lamps"], 0, "Helium: inert, very light, non-flammable.", "General Science", "Chemistry Basics", 1),
  Q("A mixture that can be separated by filtration example:", ["Sand in water", "Salt fully dissolved only evaporation", "Air gases fractional", "Alloys"], 0, "Insoluble solid from liquid → filter paper does it.", "General Science", "Chemistry Basics", 2),
  Q("Brass is an alloy of:", ["Copper + Zinc", "Copper + Tin bronze", "Iron + Carbon steel", "Lead + Tin solder"], 0, "Brass Cu-Zn; bronze Cu-Sn — classic pair.", "General Science", "Chemistry Basics", 2),
  Q("The most abundant element in the universe is:", ["Hydrogen", "Oxygen earth crust top", "Helium stars second", "Carbon"], 0, "Hydrogen ~74% of normal matter in the universe.", "General Science", "Chemistry Basics", 2),
  Q("pH value of a neutral solution is:", ["7", "0 strong acid end", "14 strong base end", "1"], 0, "Below 7 acidic, above 7 basic (at 25°C).", "General Science", "Chemistry Basics", 1),

  /* ---------- Computer: Internet & Web (+8) ---------- */
  Q("WWW was invented by:", ["Tim Berners-Lee (1989, CERN)", "Bill Gates Microsoft founder", "Vint Cerf internet protocol co-father", "Tim Cook Apple"], 0, "Web (pages/links) ≠ Internet (network) — Berners-Lee built the Web on it.", "Computer & IT", "Internet & Web", 2),
  Q("'URL' full form:", ["Uniform Resource Locator", "Universal Radio Link", "United Resource List", "Uniform Register Language"], 0, "The web address of a resource.", "Computer & IT", "Internet & Web", 1),
  Q("Which protocol carries web pages securely?", ["HTTPS", "FTP files", "SMTP mail sending", "POP3 mail receiving"], 0, "HTTPS = HTTP + encryption (TLS).", "Computer & IT", "Internet & Web", 1),
  Q("A web browser's 'cache' stores:", ["Copies of visited pages/files for faster reload", "Passwords only vault different", "Virus copies", "Print queue"], 0, "Clearing cache can fix stale-page problems (seen in site updates too!).", "Computer & IT", "Internet & Web", 2),
  Q("'Download 10 Mbps' speed means approximately:", ["10 megabits/sec ≈ 1.25 MB per second", "10 megabytes/sec exact", "10 GB per second", "Speed of 10 files only"], 0, "Bits vs bytes trap: divide Mbps by 8 for MB/s.", "Computer & IT", "Internet & Web", 3),
  Q("Search engines find pages mainly by:", ["Crawling & indexing the web", "Asking users daily", "Only paid listings (ads are marked separate)", "Guessing URLs"], 0, "Crawler → index → ranking. SEO builds on this.", "Computer & IT", "Internet & Web", 2),
  Q("An 'IP address' identifies:", ["A device/host on a network", "A person's Aadhaar", "A website's owner name only whois", "Email content"], 0, "IPv4 (e.g., 192.168.1.1) / IPv6 addressing.", "Computer & IT", "Internet & Web", 2),
  Q("'Incognito/Private' browsing mainly:", ["Doesn't save history/cookies on that device (not invisibility from ISP/sites)", "Makes you fully anonymous everywhere", "Removes viruses", "Free premium access"], 0, "Private window ≠ anonymous — a very common myth.", "Computer & IT", "Internet & Web", 3),

  /* ---------- Pedagogy: Classroom Management (+8) ---------- */
  Q("The first minutes of a class are best used to:", ["Settle, recap previous learning & state today's goal", "Start scolding latecomers daily", "Dictate notes nonstop", "Give a surprise test always"], 0, "Routine + link + objective = attention anchored (Gagné's opening events).", "Pedagogy (Child Dev & Teaching)", "Classroom Management", 1),
  Q("A 'no-hands-up, cold-call with think time' questioning technique mainly:", ["Makes every student think (not just volunteers)", "Embarrasses weak students aim never", "Saves teacher effort only", "Is only for maths"], 0, "Pose-pause-pounce-bounce: all minds on, supportively.", "Pedagogy (Child Dev & Teaching)", "Classroom Management", 2),
  Q("Positive discipline focuses on:", ["Teaching expected behaviour & logical consequences, not fear", "Corporal punishment banned anyway", "Ignoring all misbehaviour", "Public shaming charts"], 0, "Firm + kind: rules co-created, consequences related & respectful.", "Pedagogy (Child Dev & Teaching)", "Classroom Management", 2),
  Q("Seating a child with low vision best:", ["Front rows near board with good light", "Back bench quiet", "Near door traffic", "Isolated corner"], 0, "Access first: proximity, glare-free board work, large print.", "Pedagogy (Child Dev & Teaching)", "Classroom Management", 1),
  Q("Transitions (activity changes) stay smooth when:", ["Signals & timings are pre-taught routines", "Teacher shouts louder each time", "No instructions given", "Children run freely"], 0, "Practised routines save 5-10 learning minutes daily.", "Pedagogy (Child Dev & Teaching)", "Classroom Management", 2),
  Q("Wait-time after asking a question should ideally be:", ["At least 3–5 seconds before taking answers", "Zero instant hands", "One full minute always", "Only toppers timed"], 0, "Wait-time raises answer length & participation (Mary Budd Rowe research).", "Pedagogy (Child Dev & Teaching)", "Classroom Management", 3),
  Q("A class contract/rules poster works best when:", ["Rules are few, positive & made with students", "50 prohibitions teacher-written", "Only punishments listed", "Hidden in staff room"], 0, "'We listen when others speak' beats 'Don't talk' framing.", "Pedagogy (Child Dev & Teaching)", "Classroom Management", 2),
  Q("The 'proximity & withitness' of Kounin means teacher:", ["Moves around, notices early & prevents disruption quietly", "Sits at desk all period", "Only reacts after chaos", "Uses surveillance fear"], 0, "With-it-ness: aware of everything, everywhere in class.", "Pedagogy (Child Dev & Teaching)", "Classroom Management", 3),

  /* ---------- Economy: Census 2011 (+8) ---------- */
  Q("India's population as per Census 2011 was about:", ["121 crore", "102 crore 2001 count", "136 crore estimate later", "84 crore 1991"], 0, "1.21 billion (17.5% of world then).", "Economy (India)", "Census & Population", 1),
  Q("Census 2011: the most densely populated state was:", ["Bihar (~1,106/km²)", "West Bengal 1,028 second", "Kerala 860", "UP 829"], 0, "Bihar first, West Bengal second among states (Delhi tops overall as UT).", "Economy (India)", "Census & Population", 3),
  Q("India's sex ratio (females per 1000 males) in Census 2011:", ["943", "933 in 2001", "919 child ratio trap", "950 WB figure"], 0, "943 overall; child sex ratio (0-6) was 919 — two different numbers.", "Economy (India)", "Census & Population", 2),
  Q("West Bengal's population rank among Indian states in 2011 was:", ["4th most populous", "2nd after UP", "7th", "10th"], 0, "WB ~9.13 crore — 4th after UP, Maharashtra, Bihar.", "Economy (India)", "Census & Population", 3),
  Q("India's overall literacy rate (7+) in Census 2011:", ["About 73–74%", "64.8% 2001 figure", "82% male only figure", "52% 1991"], 0, "74.04% (male ~82%, female ~65%).", "Economy (India)", "Census & Population", 2),
  Q("The first complete synchronous Census of India was in:", ["1881 (decennial series; 1872 was non-synchronous)", "1901 popular pick", "1951 first after independence", "2011 latest completed at book time"], 0, "Every 10 years since 1881 — a favourite trap.", "Economy (India)", "Census & Population", 3),
  Q("Kerala leads Indian states in (Census indicators):", ["Literacy & sex ratio (favourable to women)", "Population growth highest", "Density over Bihar", "Urban share only top"], 0, "Kerala: ~94% literacy, sex ratio 1084 (2011).", "Economy (India)", "Census & Population", 2),
  Q("'Demographic dividend' refers to advantage from:", ["Large working-age (15–59) share of population", "Only more children", "Only elderly wisdom", "Migration out"], 0, "Bulge in earners vs dependents — India's current window.", "Economy (India)", "Census & Population", 2),

  /* ---------- Bengali Literature: Vidyasagar (+8) ---------- */
  Q("ঈশ্বরচন্দ্র বিদ্যাসাগর জন্মগ্রহণ করেন:", ["১৮২০ সালে (বীরসিংহ গ্রাম, মেদিনীপুর)", "১৭৭২ Rammohan period", "১৮৬১ Tagore birth year", "১৯০১"], 0, "বীরসিংহ গ্রামে দরিদ্র ব্রাহ্মণ পরিবারে জন্ম।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("‘বর্ণপরিচয়’ (১৮৫৫) প্রণেতা:", ["বিদ্যাসাগর", "মদনমোহন তর্কালঙ্কার শিশুশিক্ষা আগে", "রবীন্দ্রনাথ সহজ পাঠ পরে", "অক্ষয়কুমার দত্ত"], 0, "বর্ণপরিচয় প্রথম ও দ্বিতীয় ভাগ—প্রজন্মের পর প্রজন্মের প্রথম পাঠ।", "Bengali / বাংলা", "সাহিত্য", 1),
  Q("বিধবা-বিবাহ আইন পাশ হয় কোন সালে বিদ্যাসাগরের প্রচেষ্টায়?", ["১৮৫৬", "১৮২৯ সতীদাহ নিষেধ", "১৮৭২", "১৯২৯ বাল্যবিবাহ আইন"], 0, "১৮৫৬ হিন্দু বিধবা পুনর্বিবাহ আইন (Lord Canning যুগ)।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("বিদ্যাসাগর কোন কলেজের অধ্যক্ষ ছিলেন?", ["সংস্কৃত কলেজ (কলকাতা)", "প্রেসিডেন্সি 1817 হিন্দু কলেজ", "বিশ্বভারতী 1921 পরে", "বেথুন কলেজ পরে"], 0, "সংস্কৃত কলেজের অধ্যক্ষ হিসেবে সংস্কার করেন।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("বাংলা গদ্যের জনক বলা হয়:", ["ঈশ্বরচন্দ্র বিদ্যাসাগরকে", "রামমোহনকে গদ্যের সূত্রপাত অন্য", "বঙ্কিম উপন্যাস সম্রাট", "মধুসূদন কবি"], 0, "যতিচিহ্ন ও বাক্য-গঠনে আধুনিক গদ্যরূপ তাঁরই সৃষ্টি।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("বিদ্যাসাগরের অনুবাদ/রচনা ‘শকুন্তলা’ ও ‘সীতার বনবাস’ কোন ধরনের?", ["সংস্কৃত থেকে বাংলা গদ্যরূপ", "ইংরেজি নাটক যুগল", "কবিতা সংকলন", "শিশুপাঠ শুধু"], 0, "কালিদাসের শকুন্তলা ও রামকথা গদ্যে এনে তিনি গদ্য-ভাষা গড়েন।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("‘দয়ার সাগর’ নামে খ্যাত ব্যক্তি:", ["বিদ্যাসাগর (দারিদ্র্যে অকাতরে দান)", "বঙ্কিম", "কেশবচন্দ্র সেন", "দ্বারকানাথ ঠাকুর ব্যবসায়ী"], 0, "বিদ্যা + দয়া দুয়েরই সাগর তিনি।", "Bengali / বাংলা", "সাহিত্য", 1),
  Q("বিদ্যাসাগর নারীশিক্ষায় বেথুনকে সহায়তা করেন কোন প্রতিষ্ঠানে?", ["বেথুন স্কুল (১৮৪৯, হিন্দু মহিলা বিদ্যালয়)", "লরেটো কনভেন্ট 1842", "বিশ্বভারতী", "স্কটিশ চার্চ কলেজ"], 0, "১৮৪৯ বেথুন প্রতিষ্ঠিত মেয়েদের স্কুলে বিদ্যাসাগর সম্পাদক/উদ্যোক্তা।", "Bengali / বাংলা", "সাহিত্য", 3),

  /* ---------- Hindi Literature: Premchand (+8) ---------- */
  Q("'गोदान' (1936) के नायक किसान दंपति:", ["होरी-धनिया", "घीसू-माधव कफ़न", "हल्कू पूस की रात", "शंकर कर्जा"], 0, "गोदान — होरी महतो का ऋण व गाय का स्वप्न; हिंदी उपन्यास का शिखर।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("'कफ़न' कहानी के पिता-पुत्र:", ["घीसू-माधव", "होरी-गोबर", "दुखी-चिखुरी एक अलग", "जुम्मन-alagu पंचपरमेश्वर"], 0, "कफ़न (1936) — प्रेमचंद की अंतिम व सबसे विवादित कहानी।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("'ईदगाह' के बालक हामिद ने मेले से खरीदा:", ["चिमटा (दादी के लिए)", "खिलौना सिपाही", "मिठाई रेवड़ी", "गुब्बारा"], 0, "तीन पैसों का चिमटा — हिंदी की सबसे मार्मिक बाल-कहानी।", "Hindi / हिन्दी", "साहित्य", 1),
  Q("प्रेमचंद का असली नाम:", ["धनपत राय (श्रीवास्तव)", "मुंशी दयानरायण निगम संपादक", "नवाब राय बाद का नाम उर्दू काल", "रघुपति सहाय फिराक गोरखपुरी"], 0, "धनपत राय; उर्दू में 'नवाब राय', हिंदी में 'प्रेमचंद'।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("'सेवासदन' (1918) क्यों महत्वपूर्ण है?", ["प्रेमचंद का पहला प्रमुख हिंदी उपन्यास (बाज़ारे हुस्न उर्दू रूप)", "अंतिम उपन्यास गोदान", "नाटक संग्रह", "कविता संग्रह"], 0, "सेवासदन से हिंदी उपन्यास को यथार्थवादी मोड़ मिला।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'नमक का दारोगा' कहानी का ईमानदार दारोगा:", ["वंशीधर", "अलोपीदीन व्यापारी", "मुंशी जी पिता", "पंडित मोटेराम"], 0, "वंशीधर — धन पर धर्म की विजय का पात्र।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("प्रेमचंद किस पत्रिका के संपादक रहे?", ["हंस (व मर्यादा/जागरण भी)", "सरस्वती के संस्थापक महावीर द्विवेदी", "धर्मयुग बाद का", "कादंबिनी"], 0, "हंस (1930) व जागरण — प्रगतिशील साहित्य के मंच।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'पूस की रात' में हल्कू के साथ खेत में रात बिताता है:", ["कुत्ता जबरा", "बैल हीरा", "बेटा मुन्नी बेटी पात्र", "सहना साहूकार"], 0, "जबरा के साथ अलाव — ठंड व गरीबी की अमर कहानी।", "Hindi / हिन्दी", "साहित्य", 2),
];
