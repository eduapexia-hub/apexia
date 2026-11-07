/* Apexia · Content Batch 17 — STEP 42. 104 ORIGINAL explained questions
   (13 sections ×8): probability basics, constitutional bodies depth,
   oceans & currents, metals & alloys, spreadsheets formulas, RTE &
   child rights pedagogy, trade & commerce economy. */
import type { BankQ } from "./questionbank";

const Q = (q: string, options: string[], answer: number, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ =>
  ({ q, options, answer, why, subject, topic, source: "Content Batch · Step 42", sourceType: "ORIGINAL", difficulty });

export const batch16Questions: BankQ[] = [
  /* ---------- Mathematics (+8) ---------- */
  Q("A coin tossed once, probability of head:", ["1/2", "1/4", "1", "0"], 0, "2 equally likely outcomes; 1 favourable → 1/2.", "Mathematics", "Probability", 1),
  Q("A die rolled once, probability of getting 6:", ["1/6", "6", "1/3", "5/6"], 0, "One favourable face out of six.", "Mathematics", "Probability", 1),
  Q("Probability of an impossible event is:", ["1", "0", "1/2", "-1"], 1, "Impossible = 0; certain = 1.", "Mathematics", "Probability", 1),
  Q("From a pack of 52 cards, probability of a king:", ["1/52", "4/52 = 1/13", "13/52", "2/52"], 1, "4 kings out of 52 cards → 1/13.", "Mathematics", "Probability", 2),
  Q("Two coins tossed, probability of both heads:", ["1/2", "1/4", "3/4", "1/3"], 1, "Outcomes HH, HT, TH, TT → 1/4.", "Mathematics", "Probability", 2),
  Q("Probability of getting an even number on a die:", ["1/3", "1/2", "2/3", "1/6"], 1, "Even faces 2,4,6 → 3/6 = 1/2.", "Mathematics", "Probability", 2),
  Q("If P(win) = 0.3, P(lose) (only two outcomes) is:", ["0.7", "0.3", "1.3", "0"], 0, "Total probability = 1 → 1 − 0.3 = 0.7.", "Mathematics", "Probability", 2),
  Q("A bag has 3 red, 2 blue balls. P(red) =", ["3/5", "2/5", "3/2", "1/5"], 0, "3 red out of 5 total balls.", "Mathematics", "Probability", 2),

  /* ---------- Reasoning (+8) ---------- */
  Q("If 2 = 6, 3 = 12, 4 = 20 (n²+n pattern), then 5 =", ["25", "30", "35", "28"], 1, "n²+n: 4+2=6, 9+3=12, 16+4=20 → 25+5=30.", "Reasoning", "Number Series", 3),
  Q("Arrange in dictionary order: Mango, Man, Manage, Manual — first is:", ["Man", "Mango", "Manage", "Manual"], 0, "'Man' is shortest common prefix — comes first.", "Reasoning", "Dictionary Order", 2),
  Q("If all pens are costly and some pens are blue, then:", ["Some blue things are costly", "All blue are costly", "No blue costly", "All costly are pens"], 0, "The blue pens are definitely costly (all pens are).", "Reasoning", "Syllogism", 3),
  Q("A class has 60 students; boys:girls = 7:5. Girls are:", ["25", "35", "30", "20"], 0, "Girls = 5/12 × 60 = 25.", "Reasoning", "Arithmetic Logic", 2),
  Q("What comes next: B, E, J, Q, ?", ["Z", "W", "Y", "V"], 0, "Positions: B=2, E=5 (+3), J=10 (+5), Q=17 (+7). Gaps grow by 2, so next gap is +9: 17+9 = 26 = Z.", "Reasoning", "Letter Series", 3),
  Q("Foot : Shoe :: Hand : ?", ["Glove", "Arm", "Finger", "Watch"], 0, "Protective covering pairing.", "Reasoning", "Analogy", 1),
  Q("If a train leaves at 14:40 and travels 5 h 30 min, it arrives at:", ["20:10", "19:70", "20:30", "21:10"], 0, "14:40 + 5:30 = 20:10.", "Reasoning", "Time Logic", 2),
  Q("Odd one: 8, 27, 64, 100", ["100", "8", "27", "64"], 0, "8,27,64 are perfect cubes (2³,3³,4³); 100 is not.", "Reasoning", "Odd One Out", 2),

  /* ---------- English (+8) ---------- */
  Q("Choose the correct indirect: 'I am ill,' he said.", ["He said that he is ill.", "He said that he was ill.", "He said I am ill.", "He says that he was ill."], 1, "Present simple shifts to past after past reporting verb.", "English", "Narration", 2),
  Q("Fill in: The baby has been crying ___ morning.", ["for", "since", "from", "by"], 1, "Since + point of time (morning).", "English", "Prepositions", 2),
  Q("Correct spelling:", ["Rhythm", "Rythm", "Rhithm", "Rhytham"], 0, "Rhythm — no a/e/i/o/u vowel letters!", "English", "Spelling", 2),
  Q("Synonym of 'Victory' is:", ["Triumph", "Defeat", "Battle", "Prize coin"], 0, "Triumph = great victory/celebration.", "English", "Synonyms", 2),
  Q("One word: 'One who can use both hands equally' —", ["Versatile", "Ambidextrous", "Ambiguous", "Ambivert"], 1, "Ambidextrous; ambiguous = unclear meaning.", "English", "One Word", 3),
  Q("Fill in: Hardly had he left ___ it rained.", ["than", "when", "then", "after"], 1, "Fixed pair: Hardly/Scarcely … when; No sooner … than.", "English", "Grammar", 3),
  Q("Fill in: No sooner did he see me ___ he ran away.", ["when", "than", "then", "after"], 1, "No sooner … than is the correct pair.", "English", "Grammar", 3),
  Q("Choose article: He gave me ___ one-rupee note.", ["an", "a", "the", "none"], 1, "'One' starts with a 'w' sound → a.", "English", "Articles", 2),

  /* ---------- GK & WB Special (+8) ---------- */
  Q("The 'Kolkata Book Fair' (Boi Mela) now held mainly at:", ["Maidan (old venue)", "Boimela Prangan, Salt Lake (Karunamoyee)", "Science City", "Eden Gardens"], 1, "It moved to the Boimela Prangan ground near Karunamoyee, Salt Lake.", "GK & WB Special", "WB Culture", 3),
  Q("Durga Puja of Kolkata got UNESCO recognition (2021) as:", ["World Heritage Site (building)", "Intangible Cultural Heritage of Humanity", "Natural heritage", "Document heritage"], 1, "UNESCO listed Kolkata's Durga Puja in Representative Intangible Heritage.", "GK & WB Special", "WB Culture", 2),
  Q("The theme-based pandal culture of Bengal's Durga Puja became iconic with:", ["Only family pujas", "Barowari/community pujas' creative themes", "Temples only", "Colleges"], 1, "Sarbojanin (community) pujas compete with artistic themes.", "GK & WB Special", "WB Culture", 2),
  Q("'Chhau' dance-drama is inscribed by UNESCO and hails in Bengal from:", ["Purulia", "Bankura town", "Malda", "Cooch Behar"], 0, "Purulia Chhau (with Odisha/Jharkhand forms) is UNESCO-listed (2010).", "GK & WB Special", "WB Culture", 2),
  Q("The 'Bishnupur' temples are built mainly of:", ["Marble", "Terracotta (burnt clay bricks)", "Sandstone only", "Wood"], 1, "Malla kings' terracotta temples (Jor Bangla, Rasmancha) are famed.", "GK & WB Special", "WB Culture", 2),
  Q("Bankura horses are a symbol of:", ["Terracotta craft of Panchmura", "Dokhra only", "Patachitra", "Kantha"], 0, "Long-necked terracotta horses of Panchmura, Bankura.", "GK & WB Special", "WB Culture", 2),
  Q("'Patachitra' scroll painting in WB is famed at:", ["Naya, Pingla (Paschim Medinipur)", "Charida", "Natungram (wood dolls village)", "Bishnupur"], 0, "Pingla's Naya village patuas sing painted scrolls.", "GK & WB Special", "WB Culture", 3),
  Q("'Dokhra (Dokra)' craft is:", ["Lost-wax metal casting (Bikna, Bankura)", "Clay painting", "Silk print", "Bamboo only"], 0, "Ancient lost-wax brass craft of Bankura/Purulia artisans.", "GK & WB Special", "WB Culture", 3),

  /* ---------- History (+8) ---------- */
  Q("Independence Day of Pakistan is celebrated on:", ["14 August 1947", "15 August 1947", "26 January 1950", "23 March 1940"], 0, "Pakistan: 14 Aug; India: 15 Aug 1947 (Mountbatten attended Karachi first).", "History", "Modern India", 2),
  Q("The first Indian Governor-General of free India was:", ["C. Rajagopalachari (1948, after Mountbatten)", "Rajendra Prasad", "Sardar Patel", "Nehru"], 0, "Mountbatten (1947–48) then Rajaji — the only Indian GG.", "History", "Modern India", 3),
  Q("The Indian Constitution was adopted on:", ["26 Nov 1949", "26 Jan 1950 (enforced)", "15 Aug 1947", "2 Oct 1949"], 0, "Constitution Day: 26 Nov (adopted); Republic Day 26 Jan (in force).", "History", "Modern India", 1),
  Q("First President of the Indian Republic was:", ["Dr. Rajendra Prasad", "Dr. Radhakrishnan", "Zakir Husain", "Gyani Zail Singh"], 0, "Rajendra Prasad (1950–62), also Constituent Assembly president.", "History", "Modern India", 1),
  Q("Constituent Assembly's Drafting Committee chairman:", ["Nehru", "B. R. Ambedkar", "Patel", "Rajendra Prasad"], 1, "Dr. B. R. Ambedkar chaired the 7-member Drafting Committee (1947).", "History", "Modern India", 1),
  Q("First general elections of India were held in:", ["1951–52", "1947", "1950 Jan", "1955"], 0, "1951–52: world's largest democratic exercise then (universal adult franchise).", "History", "Modern India", 2),
  Q("States Reorganisation (1956) was mainly on basis of:", ["Language", "Religion", "Rivers", "Population only"], 0, "Fazl Ali Commission → linguistic states (following Potti Sriramulu fast & Andhra 1953).", "History", "Modern India", 2),
  Q("Goa became part of India in:", ["1947", "1961 (Operation Vijay)", "1954", "1975 Sikkim year"], 1, "Portuguese Goa was liberated in Dec 1961.", "History", "Modern India", 2),

  /* ---------- Indian Polity (+8) ---------- */
  Q("Election Commission of India is under Article:", ["324", "280", "263", "352"], 0, "Art 324: superintendence of elections (ECI).", "Indian Polity", "Constitutional Bodies", 2),
  Q("Chief Election Commissioner can be removed like:", ["Any minister", "A Supreme Court judge (impeachment-type process)", "Governor's wish", "PM's order"], 1, "CEC removal mirrors SC judge removal (Art 124(4) process).", "Indian Polity", "Constitutional Bodies", 3),
  Q("UPSC chairman/members hold office for:", ["5 years/62", "6 years or age 65", "4 years/60", "Till pleasure"], 1, "UPSC: 6 years or 65 age (whichever earlier).", "Indian Polity", "Constitutional Bodies", 2),
  Q("State PSC members retire at age:", ["65", "62", "60", "58"], 1, "State PSC: 6 years or 62 years.", "Indian Polity", "Constitutional Bodies", 3),
  Q("CAG of India is appointed by:", ["PM", "President", "CJI", "Parliament"], 1, "The President appoints the Comptroller & Auditor General (Art 148).", "Indian Polity", "Constitutional Bodies", 2),
  Q("CAG reports are examined in Parliament by:", ["Estimates Committee", "Public Accounts Committee (PAC)", "Rules Committee", "Business Advisory"], 1, "PAC (with opposition chair convention) audits CAG findings.", "Indian Polity", "Parliament", 3),
  Q("Attorney General of India is:", ["Chief law officer of the Government of India", "CJI's deputy", "Army legal head", "State advocate"], 0, "AG (Art 76) advises the Union government; can speak in Parliament (no vote).", "Indian Polity", "Constitutional Bodies", 3),
  Q("National Commission for SCs is under Article:", ["338", "338A (ST)", "338B (BC)", "340 only"], 0, "338 SC; 338A ST; 338B Backward Classes (added 2018).", "Indian Polity", "Commissions", 3),

  /* ---------- Geography (+8) ---------- */
  Q("The warm Kuroshio current flows near:", ["Japan (Pacific)", "Peru", "Bengal coast", "Norway only"], 0, "Kuroshio warms Japan's Pacific coast; cold Oyashio meets it (rich fishing).", "Geography", "Oceans", 3),
  Q("Gulf Stream carries warm water towards:", ["Western Europe (Atlantic)", "India", "Australia east only", "Chile"], 0, "It keeps NW-European ports ice-free in winter.", "Geography", "Oceans", 2),
  Q("The cold Peru (Humboldt) current is linked to:", ["Rich fishing & dry Atacama coast", "Heavy rain in Peru always", "cyclones", "Warm beaches"], 0, "Cold upwelling feeds anchovy fisheries; coast stays arid.", "Geography", "Oceans", 3),
  Q("Tides are mainly caused by gravitational pull of:", ["Sun only", "Moon (chiefly) & Sun", "Earth's rotation alone", "Winds"], 1, "Moon's gravity dominates tides; Sun modifies (spring/neap).", "Geography", "Oceans", 2),
  Q("Spring tides (highest) occur on:", ["New & full moon (Sun-Moon aligned)", "Quarter moons", "Only eclipses", "Every Sunday"], 0, "Alignment adds pulls → spring tides; opposite = neap tides.", "Geography", "Oceans", 3),
  Q("The Bay of Bengal stays warmer partly due to:", ["Enclosed tropical basin & river inflow", "Arctic winds", "Deep trenches only", "Snow melt"], 0, "Tropical, land-locked north bay with huge freshwater inflow.", "Geography", "Oceans", 3),
  Q("Continental shelf is:", ["Deep ocean floor", "Shallow submerged edge of continent (rich fishing/oil)", "Beach sand only", "Mid-ocean ridge"], 1, "Shelves host fisheries & petroleum (e.g. Bombay High).", "Geography", "Oceans", 2),
  Q("Bombay High is famous for:", ["Tea", "Offshore oil & gas", "Diamond mines", "Ports only"], 1, "Mumbai offshore field produces petroleum/natural gas.", "Geography", "Resources", 2),

  /* ---------- General Science (+8) ---------- */
  Q("Brass is an alloy of:", ["Copper + Zinc", "Copper + Tin", "Iron + Carbon", "Aluminium + Copper"], 0, "Brass = Cu+Zn; bronze = Cu+Tin.", "General Science", "Chemistry", 2),
  Q("Steel is iron alloyed mainly with:", ["Carbon (small %)", "Zinc", "Tin", "Lead"], 0, "Carbon hardens iron into steel; chromium gives stainless steel.", "General Science", "Chemistry", 2),
  Q("Solder (for electronics) is an alloy of:", ["Lead + Tin", "Copper + Zinc", "Iron + Nickel", "Gold + Silver"], 0, "Low-melting lead-tin solder joins wires (lead-free variants exist).", "General Science", "Chemistry", 3),
  Q("The most abundant metal in Earth's crust is:", ["Iron", "Aluminium", "Copper", "Gold"], 1, "Aluminium ~8% of crust; oxygen is the top element overall.", "General Science", "Chemistry", 2),
  Q("Which metal is liquid at room temperature?", ["Mercury", "Sodium", "Lead", "Tin"], 0, "Mercury (Hg) — used in old thermometers (toxic).", "General Science", "Chemistry", 1),
  Q("Gold purity '22 carat' means:", ["22 grams", "22/24 parts gold", "22% gold", "22 coins"], 1, "22 parts gold + 2 parts other metals; 24 carat is purest.", "General Science", "Chemistry", 2),
  Q("Galvanisation protects iron using coating of:", ["Zinc", "Tin only", "Copper", "Paint only"], 0, "Zinc layer (even scratched, it sacrifices itself for iron).", "General Science", "Chemistry", 3),
  Q("'German silver' (used in utensils) contains:", ["Silver", "Copper, Zinc & Nickel — no silver", "Only nickel", "Tin only"], 1, "It only looks silvery — no silver in it!", "General Science", "Chemistry", 3),

  /* ---------- Computer Basics (+8) ---------- */
  Q("=SUM(A1:A4) in Excel adds:", ["Only A1", "Cells A1 to A4", "A1×A4", "Rows 1-4 all"], 1, "Colon means a continuous range.", "Computer Basics", "Software", 2),
  Q("Which function finds the largest number?", ["=MIN", "=MAX", "=AVG", "=SUM"], 1, "=MAX(range) returns the maximum value.", "Computer Basics", "Software", 2),
  Q("'AVERAGE' function result for 10, 20, 30 is:", ["20", "60", "15", "30"], 0, "(10+20+30)/3 = 20.", "Computer Basics", "Software", 2),
  Q("In Excel, $A$5 is:", ["Money value", "Absolute reference (fixed on copy)", "An error", "Text only"], 1, "Dollar signs lock row/column when formulas are copied.", "Computer Basics", "Software", 3),
  Q("A chart suitable for parts-of-a-whole is:", ["Line chart", "Pie chart", "Scatter", "Radar only"], 1, "Pie shows percentage shares of a total.", "Computer Basics", "Software", 2),
  Q("'Sorting' data A→Z means:", ["Deleting duplicates", "Arranging in alphabetical/numerical order", "Printing", "Merging cells"], 1, "Sort organises rows by chosen column values.", "Computer Basics", "Software", 1),
  Q("Slides in PowerPoint are arranged in:", ["Normal view only one mode", "Slide Sorter view for reordering many slides", "Only reading view", "Notes only"], 1, "Slide Sorter shows thumbnails to rearrange the deck.", "Computer Basics", "Software", 3),
  Q("'Slide transition' is:", ["Text animation on a slide", "Visual effect between slides", "Font change", "Slide size"], 1, "Transitions (fade, wipe) animate slide changes; animations move objects.", "Computer Basics", "Software", 3),

  /* ---------- Child Pedagogy (TET) (+8) ---------- */
  Q("RTE prohibits physical punishment & mental harassment under:", ["Section 17", "Section 12", "Section 21", "Section 28"], 0, "RTE Section 17 bans corporal punishment absolutely.", "Child Pedagogy (TET)", "Education Policy", 3),
  Q("Private tuition by government school teachers is banned under RTE:", ["Sec 28", "Sec 17", "Sec 13", "Sec 25"], 0, "Section 28 prohibits private tuition by teachers.", "Child Pedagogy (TET)", "Education Policy", 3),
  Q("'Pupil-Teacher Ratio' norms (RTE Schedule) for primary (I–V) is:", ["1:30", "1:35", "1:40", "1:50"], 0, "Primary 1:30; upper primary 1:35 (per RTE norms).", "Child Pedagogy (TET)", "Education Policy", 3),
  Q("Child Rights (UNCRC 1989) defines a child as below:", ["14", "18", "16", "21"], 1, "UN Convention on Rights of the Child: under 18 years.", "Child Pedagogy (TET)", "Child Rights", 2),
  Q("POCSO Act (India) protects children from:", ["Only accidents", "Sexual offences", "Exams", "Sports injury"], 1, "Protection of Children from Sexual Offences Act, 2012.", "Child Pedagogy (TET)", "Child Rights", 2),
  Q("'Mid-Day Meal' (PM-POSHAN) primarily aims to:", ["Only jobs", "Improve nutrition, enrolment & attendance", "Only cooking skills", "Replace teachers"], 1, "Hot cooked meals draw children to school & fight malnutrition.", "Child Pedagogy (TET)", "Education Policy", 2),
  Q("Samagra Shiksha covers:", ["Only higher education", "School education from pre-school to Class 12 (integrated)", "Private schools", "Only sports"], 1, "It merged SSA/RMSA/teacher education into one school programme.", "Child Pedagogy (TET)", "Education Policy", 3),
  Q("A child's 'best interest' principle means:", ["Adult convenience first", "Decisions prioritise the child's welfare", "Only marks", "Only discipline"], 1, "Core child-rights principle in UNCRC & Indian law.", "Child Pedagogy (TET)", "Child Rights", 2),

  /* ---------- Indian Economy (+8) ---------- */
  Q("'Balance of Trade' means:", ["Total budget", "Exports minus imports of goods (visible trade)", "Only services", "Only gold"], 1, "BoT covers goods; services go in current account invisible items.", "Indian Economy", "Trade", 3),
  Q("India's largest import item (by value, generally) is:", ["Rice", "Crude petroleum", "Toys", "Tea"], 1, "Crude oil tops India's import bill (gold & electronics follow).", "Indian Economy", "Trade", 2),
  Q("A trade deficit means:", ["Exports > imports", "Imports exceed exports", "No trade", "Only barter"], 1, "Deficit = buying more than selling (goods/services).", "Indian Economy", "Trade", 1),
  Q("'Current account' of BoP includes:", ["Only FDI", "Trade in goods, services, remittances", "Only loans", "Only gold reserves"], 1, "Remittances from Indians abroad strongly support India's current account.", "Indian Economy", "Trade", 3),
  Q("India receives world's highest (in recent years):", ["FDI only", "Remittances from diaspora", "Tourism income", "Tea exports"], 1, "Indians abroad send home the largest remittances globally (over $100 bn/yr recently).", "Indian Economy", "Trade", 3),
  Q("FDI means:", ["Foreign Direct Investment (lasting business stake)", "Foreign donation income", "Free duty imports", "Fiscal deficit index"], 0, "FDI brings factories/jobs; FPI is portfolio (shares) money.", "Indian Economy", "Trade", 3),
  Q("'Special Economic Zone (SEZ)' aims to boost:", ["Only farming", "Exports via duty/tax-friendly enclaves", "Only tourism", "Only mines"], 1, "SEZs attract export production with simplified rules.", "Indian Economy", "Trade", 2),
  Q("WTO headquarters is in:", ["Geneva", "New York", "Paris", "Delhi"], 0, "World Trade Organization HQ: Geneva, Switzerland (est. 1995).", "Indian Economy", "Trade", 2),

  /* ---------- Bengali / বাংলা (+8) ---------- */
  Q("'ঘরে বাইরে' কার উপন্যাস?", ["Rabindranath Tagore", "শরৎচন্দ্র", "বঙ্কিম", "সুনীল"], 0, "স্বদেশী-যুগের প্রেক্ষাপটে 'ঘরে বাইরে' (1916)।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'রক্তকরবী' ও 'ডাকঘর' Rabindranath-এর:", ["নাটক", "উপন্যাস", "কাব্য", "প্রবন্ধ"], 0, "রূপক নাটক 'রক্তকরবী' ও শিশু-নাটক 'ডাকঘর' (অমল চরিত্র)।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'ফাল্গুনী' ও 'মুক্তধারা' কার নাটক?", ["Rabindranath Tagore", "গিরিশচন্দ্র ঘোষ", "দীনবন্ধু মিত্র", "মাইকেল মধুসূদন"], 0, "দুটোই Rabindranath-এর নাটক।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'নীলদর্পণ' (1860) নাটকের লেখক:", ["দীনবন্ধু মিত্র", "গিরিশ ঘোষ", "মাইকেল", "Rabindranath"], 0, "নীলচাষীদের দুর্দশার নাটক — ইংরেজি অনুবাদে আলোড়ন তোলে।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'সধবার একাদশী' প্রহসনের লেখক:", ["দীনবন্ধু মিত্র", "গিরিশচন্দ্র", "অমৃতলাল বসু", "জ্যোতিরিন্দ্রনাথ"], 0, "দীনবন্ধুর বিখ্যাত প্রহসন 'সধবার একাদশী'।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'বুড় সালিকের ঘাড়ে রোঁ' কার ব্যঙ্গরচনা?", ["মাইকেল মধুসূদন দত্ত (প্রহসন)", "বঙ্কিম", "প্যারীচাঁদ মিত্র", "কালীপ্রসন্ন সিংহ"], 0, "মাইকেলের প্রথম দিকের প্রহসন 'বুড় সালিকের ঘাড়ে রোঁ' (1860)।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'হুতোম প্যাঁচার নকশা' (1862) কার লেখা?", ["কালীপ্রসন্ন সিংহ", "প্যারীচাঁদ মিত্র", "ভূদেব মুখোপাধ্যায়", "অক্ষয়কুমার দত্ত"], 0, "'হুতোম' ছদ্মনামে কলকাতার ব্যঙ্গচিত্র আঁকেন কালীপ্রসন্ন।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'আলালের ঘরের দুলাল' (1857) কার রচনা (বাংলা উপন্যাসের আদি নমুনা)?", ["প্যারীচাঁদ মিত্র (টেকচাঁদ ঠাকুর)", "বঙ্কিমচন্দ্র", "রামমোহন", "মীর মশাররফ"], 0, "টেকচাঁদ ঠাকুর ছদ্মনামে প্যারীচাঁদ মিত্রের এই রচনা উপন্যাসের পূর্বসূরি।", "Bengali / বাংলা", "সাহিত্য", 3),

  /* ---------- Hindi / हिन्दी (+8) ---------- */
  Q("'पुष्प की अभिलाषा' कविता के कवि:", ["माखनलाल चतुर्वेदी", "बालकृष्ण शर्मा नवीन", "सियारामशरण गुप्त", "रामनरेश त्रिपाठी"], 0, "'चाह नहीं मैं सुरबाला के गहनों में गूँथा जाऊँ' — माखनलाल चतुर्वेदी।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'हिमकिरीटिनी' किसकी रचना है?", ["माखनलाल चतुर्वेदी", "दिनकर", "सुभद्रा कुमारी चौहान", "सोहराब मोदी"], 0, "चतुर्वेदी जी की काव्य-कृति 'हिमकिरीटिनी'।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'कुकुरमुत्ता' कविता किसकी है?", ["निराला", "पंत", "महादेवी", "बच्चन"], 0, "निराला ने 'कुकुरमुत्ता' में पूँजीवाद पर व्यंग्य किया।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'सरोज स्मृति' किसकी रचना है?", ["निराला (पुत्री की स्मृति में)", "पंत", "प्रसाद", "दिनकर"], 0, "निराला ने दिवंगता पुत्री सरोज पर मार्मिक 'सरोज स्मृति' लिखी।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'बादल राग' कविता के कवि:", ["निराला", "केदारनाथ अग्रवाल", "नागार्जुन", "त्रिलोचन"], 0, "निराला की प्रकृति-कविता 'बादल राग' प्रसिद्ध है।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'मैं नीर भरी दुख की बदली' किसकी पंक्ति/गीत-पहचान है?", ["महादेवी वर्मा", "सुभद्रा कुमारी चौहान", "मीरा", "रामकुमारी"], 0, "महादेवी वर्मा की वेदना-भरी काव्य-पहचान यही है।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'झरना' व 'लहर' किसके काव्य-संग्रह हैं?", ["जयशंकर प्रसाद", "पंत", "निराला", "महादेवी"], 0, "प्रसाद के संग्रह: झरना, आँसू, लहर, कामायनी।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'कंकाल' उपन्यास के लेखक:", ["जयशंकर प्रसाद", "प्रेमचंद", "जैनेंद्र", "वृंदावनलाल वर्मा"], 0, "प्रसाद का उपन्यास 'कंकाल'; नाटकों में ध्रुवस्वामिनी आदि।", "Hindi / हिन्दी", "साहित्य", 3),
];
