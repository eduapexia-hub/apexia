// Apexia Step 85 — Content Batch 59: partnership-ages / input-output machines / articles advanced / WB schemes deep / Gupta science-Nalanda / LS-RS compare / electromagnetism / states & folk / 5E constructivism / data units / monetary scenarios / Nazrul deep / Mahadevi Varma. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch58Questions: BankQ[] = [
// ── Partnership & Ages Combined ──
Q("A invests ₹5,000 for 12 months, B ₹6,000 for 8 months. Profit ratio A:B?", ["5:6", "60:48 = 5:4", "1:1", "4:5"], 1, "Capital × time decides profit share.", "Maths", "Partnership", 2),
Q("Father is 3 times son's age. In 12 years he'll be twice. Son now?", ["12 years", "18", "9", "15"], 0, "3x+12 = 2(x+12) → x = 12.", "Maths", "Age Problems", 2),
Q("Two partners share profit 3:5 from total ₹24,000. Difference in shares?", ["₹3,000", "₹6,000", "₹9,000", "₹7,500"], 1, "8 parts; diff 2 parts = ₹6,000.", "Maths", "Partnership", 1),
Q("Ages of A & B sum 45, ratio 4:5. B's age?", ["20", "25", "22", "28"], 1, "9 parts → B = 25.", "Maths", "Age Problems", 1),
Q("Active partner gets 10% of profit for managing then rest shared by capital 2:3. Profit ₹50,000: managing partner (also 2-capital partner) total?", ["₹23,000", "₹24,000", "₹20,000", "₹25,000"], 0, "Managing ₹5,000 + 2/5 of ₹45,000 (₹18,000) = ₹23,000.", "Maths", "Partnership", 3),
Q("Mother & daughter average age 28; ratio 7:1. Mother's age?", ["49", "42", "48", "45"], 0, "Sum 56; 8 parts → mother 7×7=49.", "Maths", "Age Problems", 3),
Q("A joins business after 4 months with double capital of B who invested for full year. Ratio B:A profit?", ["1:2", "12 : 16 = 3:4 (B 12 units vs A 2×8=16)", "1:1", "2:1"], 1, "Time corrects late entry advantage.", "Maths", "Partnership", 3),
Q("Present ages of A & B are in ratio 5:7. Six years ago the ratio was 2:3. Sum of present ages?", ["48 years", "60 years", "54 years", "72 years"], 3, "(5x−6)/(7x−6) = 2/3 → 15x−18 = 14x−12 → x = 6. Ages 30 & 42; sum = 72.", "Maths", "Age Problems", 3),

// ── Input-Output Machines ──
Q("Machine input: 'sun moon star sky' — Step1 swaps 1st-4th, Step2 reverses all. After Step1 output is:", ["sky moon star sun", "sun star moon sky", "yks rats noom nus", "moon sun sky star"], 0, "Only ends exchanged.", "Reasoning (বুদ্ধিমত্তা)", "Input-Output", 2),
Q("Number machine: each step multiplies by 2 & subtracts 1. Input 3 → after 3 steps:", ["11", "17 sequence 3→5→9→17", "21", "13"], 1, "Apply step thrice.", "Reasoning (বুদ্ধিমত্তা)", "Input-Output", 2),
Q("Words arranged alphabetically in each step moving one word to front-order. Input: 'dog cat ant bee' — final arrangement reached when:", ["ant bee cat dog", "dog cat bee ant", "cat ant dog bee", "bee ant cat dog"], 0, "Dictionary order.", "Reasoning (বুদ্ধিমত্তা)", "Input-Output", 1),
Q("Input '8 3 5 1' machine sorts ascending left in each step (one smallest placed). Step1:", ["1 8 3 5", "3 8 5 1", "8 3 1 5", "1 3 5 8 direct final in 1"], 0, "Smallest moves first, rest same order.", "Reasoning (বুদ্ধিমত্তা)", "Input-Output", 2),
Q("Machine step doubles even numbers, halves (if even) odd? Rule: odd numbers +1, even numbers ÷2. Input 7:", ["3.5", "8", "14", "6"], 1, "7 is odd → 7+1 = 8.", "Reasoning (বুদ্ধিমত্তা)", "Input-Output", 2),
Q("In word-number mixed machine, generally words & numbers are arranged alternately. Tactic to solve fast:", ["Solve all steps fully always", "Track only asked element's positions step-wise", "Guess middle", "Reverse input"], 1, "Target-tracking saves exam time.", "Reasoning (বুদ্ধিমত্তা)", "Input-Output", 3),
Q("If step III of input is '42 ink 17 pen 9', and rule is numbers descending then words alphabetical in final, final likely form:", ["ink pen 42 17 9 (words separate)", "42 17 9 ink pen (numbers desc first)", "9 17 42 ink pen", "pen ink 9"], 1, "As per stated rule order.", "Reasoning (বুদ্ধিমত্তা)", "Input-Output", 3),
Q("Machine repeats Input after Step IV = Step I. Such questions test:", ["Memory of log", "Cycle/periodicity detection", "Alphabet", "Maths only"], 1, "Spot the repeating cycle instead of endless steps.", "Reasoning (বুদ্ধিমত্তা)", "Input-Output", 3),

// ── Articles Advanced ──
Q("'___ Ganga is a sacred river' — article:", ["A", "The", "An", "No article"], 1, "River names take 'The'.", "English", "Articles", 1),
Q("'She is ___ honest woman' —", ["a", "an (honest has vowel sound)", "the", "no article"], 1, "Silent h → 'an honest'.", "English", "Articles", 1),
Q("'___ Mount Everest' article usage:", ["The", "No article (peaks generally no 'the')", "A", "An"], 1, "Single peaks generally zero article; ranges take The (The Himalayas).", "English", "Articles", 2),
Q("'He went to ___ school to meet the teacher' (not as student):", ["the (specific visit purpose)", "no article would mean as student", "a only", "an"], 0, "Primary purpose drops article; other purpose uses 'the'.", "English", "Articles", 3),
Q("'___ English live in England' pattern for nationality people:", ["An", "The English", "A English", "No"], 1, "The + adjective = people class (The English, The rich).", "English", "Articles", 2),
Q("'She plays ___ flute but her brother plays football' — music instrument normally:", ["no article", "the (plays the flute); sports no article", "a always", "an"], 1, "Instruments with 'the', games without.", "English", "Articles", 2),
Q("'I saw ___ one-eyed man' article:", ["an", "a (one begins with 'w' sound)", "the sure", "no"], 1, "Sound decides: 'a one-rupee note', 'an hour'.", "English", "Articles", 2),
Q("Superlative: 'Kalidas is ___ Shakespeare of India' article before Shakespeare as common noun:", ["a", "the ('the Shakespeare' = the greatest dramatist type)", "an", "none"], 1, "Proper noun as type takes 'the'.", "English", "Articles", 3),

// ── WB Government Schemes Deep ──
Q("'Lakshmir Bhandar' provides monthly support to:", ["All men", "Women (general & SC/ST higher amount as revised)", "Only students", "Farmers only"], 1, "WB women empowerment cash support (2021).", "West Bengal GK", "WB Schemes", 1),
Q("'Sabooj Sathi' scheme gives students:", ["Laptops", "Bicycles (Class IX-XII govt school)", "Books only", "Tablets"], 1, "Green bicycles for school travel.", "West Bengal GK", "WB Schemes", 1),
Q("'Rupashree' (2018) supports:", ["Widow pension", "One-time grant for adult daughters' marriage in poor families", "Business loan", "Hostel"], 1, "₹25,000 marriage assistance pattern at launch.", "West Bengal GK", "WB Schemes", 2),
Q("'Yuvashree' (Arpita) gives assistance mainly to:", ["Employed youth", "Unemployed youth registered in Employment Bank", "Retired", "Students abroad"], 1, "Monthly assistance with skill conditions pattern.", "West Bengal GK", "WB Schemes", 3),
Q("'Khadya Sathi' ensures:", ["Free mobiles", "Food security — subsidised/free ration reach incl. Jangalmahal-tea garden focus", "Gas cylinders all", "Seeds only"], 1, "WB's food security umbrella.", "West Bengal GK", "WB Schemes", 2),
Q("'Shishu Sathi' covers:", ["School bags", "Free heart surgery for children", "Cycles", "Exams"], 1, "Paediatric cardiac care scheme.", "West Bengal GK", "WB Schemes", 2),
Q("'Pathasathi' refers to roadside:", ["Toll booths", "Wayside amenities (toilet, rest, food) on highways with safety for women (Pink Pathasathi)", "Bus stops only sign", "Petrol pumps"], 1, "Traveller rest houses on WB highways.", "West Bengal GK", "WB Schemes", 3),
Q("'Banglar Bari' housing scheme aims to:", ["Cities flats rich", "Rural housing assistance for poor households (WB)", "Offices", "Hostels"], 1, "State rural housing support scheme.", "West Bengal GK", "WB Schemes", 3),

// ── Gupta Science & Nalanda ──
Q("Nalanda University's great library complex was called:", ["Ratnasagar (Dharmaganja with Ratnasagar, Ratnodadhi, Ratnaranjaka)", "Takshila hall", "Granthalaya Saral", "Pustakalaya Nine"], 0, "Dharmaganja — three grand library buildings.", "History (ভারতের ইতিহাস)", "Gupta Age Science", 3),
Q("Aryabhata explained correctly that day-night occurs due to:", ["Sun moving round earth", "Earth's rotation on its axis", "Moon shadow", "Ocean tides"], 1, "Aryabhatiya (499 CE) revolutionary astronomy.", "History (ভারতের ইতিহাস)", "Gupta Age Science", 1),
Q("The concept of zero & decimal place-value matured in India during:", ["Vedic age fully printed", "Gupta-era mathematics (Aryabhata-Brahmagupta line)", "Mughal", "British"], 1, "Brahmagupta later gave zero rules (628 CE, post-Gupta edge).", "History (ভারতের ইতিহাস)", "Gupta Age Science", 2),
Q("Sushruta Samhita is foundational text of:", ["Astronomy", "Surgery (plastic surgery, cataract methods)", "Chemistry only", "Music"], 1, "Rhinoplasty described — 'father of surgery' epithet.", "History (ভারতের ইতিহাস)", "Gupta Age Science", 1),
Q("Rust-free Iron Pillar of Delhi (Mehrauli) belongs to era of:", ["Ashoka", "Chandragupta II (Chandra inscription)", "Harsha", "Akbar"], 1, "Gupta metallurgy marvel.", "History (ভারতের ইতিহাস)", "Gupta Age Science", 2),
Q("Nalanda was destroyed by Bakhtiyar Khalji around:", ["1193 CE (late 12th century)", "712", "1526", "1025"], 0, "Flames ended the ancient world's great university.", "History (ভারতের ইতিহাস)", "Gupta Age Science", 2),
Q("Varahamihira's 'Brihat Samhita' is an encyclopaedia of:", ["Only stars names", "Astronomy, weather, agriculture, architecture & omens", "Only wars", "Poetry"], 1, "6th century polymath at Ujjain tradition.", "History (ভারতের ইতিহাস)", "Gupta Age Science", 3),
Q("Chinese monk Yijing & Xuanzang both studied at:", ["Taxila later era", "Nalanda", "Vikramshila only both", "Kashi"], 1, "Nalanda's 10,000-student international fame.", "History (ভারতের ইতিহাস)", "Gupta Age Science", 2),

// ── Lok Sabha vs Rajya Sabha ──
Q("Which House is more powerful in financial matters?", ["Rajya Sabha", "Lok Sabha", "Equal", "State assemblies"], 1, "Money bills & budget control with LS.", "Polity (সংবিধান)", "LS vs RS", 1),
Q("Joint sitting of Parliament is presided by:", ["President", "Lok Sabha Speaker", "RS Chairman", "PM"], 1, "Art 108; LS numerical strength dominates outcome usually.", "Polity (সংবিধান)", "LS vs RS", 1),
Q("No-confidence motion can be moved only in:", ["RS", "Lok Sabha", "Both", "State assembly"], 1, "Council of Ministers collectively responsible to LS (Art 75).", "Polity (সংবিধান)", "LS vs RS", 1),
Q("Constitution Amendment Bill must be passed by:", ["LS alone", "Each House separately with special majority (no joint sitting)", "RS alone", "President order"], 1, "Disagreement = bill fails.", "Polity (সংবিধান)", "LS vs RS", 2),
Q("Rajya Sabha's special edge:", ["Money control", "Permanent body & state representation + Arts 249/312 powers", "Dissolve LS", "Elect PM"], 1, "House of Elders/States.", "Polity (সংবিধান)", "LS vs RS", 2),
Q("Ordinance must be approved by Parliament within:", ["6 months", "6 weeks from reassembly", "1 year", "No approval"], 1, "Else lapses; max life 6 months + 6 weeks.", "Polity (সংবিধান)", "LS vs RS", 2),
Q("Deputy Chairman of Rajya Sabha is elected by:", ["President", "RS members from among themselves", "LS", "Governors"], 1, "Art 89.", "Polity (সংবিধান)", "LS vs RS", 1),
Q("Cut motions & Demands for Grants are voted in:", ["RS vote binding", "Lok Sabha only", "Both equally", "Finance Commission"], 1, "RS discusses but cannot vote demands.", "Polity (সংবিধান)", "LS vs RS", 2),

// ── Electromagnetism ──
Q("An electromagnet becomes stronger when:", ["Current reduced", "Current increased & more coil turns", "Wood core used", "Wire removed"], 1, "Iron core + turns + current.", "Science (বিজ্ঞান)", "Electromagnetism", 1),
Q("Electric motor converts:", ["Mechanical → electrical", "Electrical → mechanical (rotation)", "Heat → light", "Sound → electrical"], 1, "Force on current-carrying coil in magnetic field.", "Science (বিজ্ঞান)", "Electromagnetism", 1),
Q("Generator does the reverse using:", ["Battery rule", "Electromagnetic induction (Faraday)", "Electrolysis", "Friction only"], 1, "Moving magnet/coil induces current.", "Science (বিজ্ঞান)", "Electromagnetism", 1),
Q("Fleming's left-hand rule gives direction of:", ["Induced current", "Force on conductor (motor rule)", "Magnetic field compass", "Heat"], 1, "Left = Motor; Right-hand = Generator (GR mnemonic).", "Science (বিজ্ঞান)", "Electromagnetism", 3),
Q("A compass needle deflects near a current wire because current produces:", ["Gravity", "Magnetic field (Oersted discovery)", "Light", "Static only"], 1, "Oersted 1820 linked electricity & magnetism.", "Science (বিজ্ঞান)", "Electromagnetism", 2),
Q("Transformer works only with:", ["DC battery steady", "AC (changing current)", "Any current equally", "No current"], 1, "Mutual induction needs changing flux.", "Science (বিজ্ঞান)", "Electromagnetism", 2),
Q("Earth's magnetic north pole behaves physically as magnetic:", ["North polarity seeking same", "Magnetic south (attracts compass north)", "No polarity", "Electric charge"], 1, "Opposite poles attract — compass N seeks earth's magnetic south near Arctic.", "Science (বিজ্ঞান)", "Electromagnetism", 3),
Q("Loudspeaker converts electrical signals to sound using:", ["Solar cell", "Electromagnet moving a diaphragm", "Motor generator set only", "Antenna"], 1, "Coil vibrates with audio current.", "Science (বিজ্ঞান)", "Electromagnetism", 2),

// ── States, Capitals & Culture ──
Q("Capital of Arunachal Pradesh:", ["Dispur", "Itanagar", "Kohima", "Imphal"], 1, "NE capitals chant: Itanagar, Dispur, Imphal, Shillong, Aizawl, Kohima, Agartala.", "General Knowledge", "States & Capitals", 1),
Q("'Hornbill Festival' state:", ["Assam", "Nagaland (Kisama, December)", "Manipur", "Mizoram"], 1, "Naga heritage mega festival.", "General Knowledge", "States & Capitals", 1),
Q("Largest state by area:", ["MP", "Rajasthan", "Maharashtra", "UP"], 1, "Rajasthan ~342,239 km².", "General Knowledge", "States & Capitals", 1),
Q("Most populous state (2011):", ["Maharashtra", "Uttar Pradesh", "Bihar", "West Bengal"], 1, "UP ~20 crore in 2011.", "General Knowledge", "States & Capitals", 1),
Q("'Cheraw' bamboo dance belongs to:", ["Mizoram", "Assam", "Kerala", "Odisha"], 0, "Mizo bamboo dance.", "General Knowledge", "States & Capitals", 2),
Q("State formed on linguistic basis first (1953):", ["Andhra Pradesh (from Madras, Potti Sriramulu fast)", "Maharashtra 1960", "Punjab 1966", "Haryana"], 0, "Sparked States Reorganisation 1956.", "General Knowledge", "States & Capitals", 2),
Q("Capital of Uttarakhand (summer/winter debate settled):", ["Dehradun (winter) & Gairsain (summer)", "Only Haridwar", "Nainital (HC seat)", "Roorkee"], 0, "Bhararisen, Gairsain summer capital (2020).", "General Knowledge", "States & Capitals", 3),
Q("'One District One Product' (ODOP) scheme promotes:", ["Imports", "District speciality products & balanced regional growth", "Only metro malls", "Mining"], 1, "UP-born, now national push.", "General Knowledge", "States & Capitals", 2),

// ── Constructivism & 5E ──
Q("5E model phases in right order:", ["Explain first", "Engage, Explore, Explain, Elaborate, Evaluate", "Evaluate, Engage, End", "Explore only"], 1, "BSCS/Roger Bybee constructivist cycle.", "Pedagogy (शिक्षाशास्त्र)", "Constructivism", 2),
Q("In 'Explore' phase, teacher should:", ["Lecture all answers", "Let students investigate with minimal guidance first", "Test finally only", "Dictate notes"], 1, "Experience before formal explanation.", "Pedagogy (शिक्षाशাস্ত্র)", "Constructivism", 2),
Q("Constructivism says learners build knowledge by:", ["Empty vessel filling", "Connecting new experience to prior knowledge actively", "Copying only", "Birth only"], 1, "Piaget-Vygotsky rooted learning science.", "Pedagogy (शिक्षাশাস্ত্র)", "Constructivism", 1),
Q("'Prior knowledge activation' in Engage phase can be:", ["Punishment quiz", "KWL chart (Know-Want-Learned)", "Final exam", "Silent copy"], 1, "Surface misconceptions early.", "Pedagogy (शिक्षাশাস্ত্র)", "Constructivism", 2),
Q("A common misconception children hold in science:", ["Plants eat soil as food (photosynthesis correction needed)", "Sun rises east false no", "Water boils 100 false", "All children none"], 0, "Conceptual change teaching targets it.", "Pedagogy (शिक्षাশাস্ত্র)", "Constructivism", 3),
Q("'Elaborate' phase mainly:", ["Ends lesson", "Applies concept to new real situations", "Repeats definition", "Marks test"], 1, "Transfer proves real learning.", "Pedagogy (शिक्षাশास्त্র)", "Constructivism", 2),
Q("Social constructivism stresses most:", ["Isolated drill", "Dialogue, group work & language (Vygotsky)", "Silent reading only", "Competition"], 1, "Learning through interaction.", "Pedagogy (शिक्षाशাস্ত্র)", "Constructivism", 1),
Q("Teacher is 'facilitator' in constructivist class, meaning:", ["Absent role", "Designs experiences, questions & guides discovery", "Only answers key", "Sits idle"], 1, "Guide on the side with intent.", "Pedagogy (शिक्षাশাস্ত্র)", "Constructivism", 1),

// ── Data Units & Storage ──
Q("1 GB equals (commonly in storage marketing & exams):", ["100 MB", "1024 MB (binary convention)", "1000 KB", "8 bits"], 1, "1 KB=1024 B, MB=1024 KB in classic exam convention.", "Computer & ICT", "Data Units", 1),
Q("Arrange ascending: KB, TB, MB, GB", ["KB<TB<MB<GB", "KB<MB<GB<TB", "TB<KB<MB<GB", "MB<KB<TB<GB"], 1, "Kilo-Mega-Giga-Tera ladder.", "Computer & ICT", "Data Units", 1),
Q("A byte stores roughly:", ["One character (in basic encoding)", "One photo", "One movie", "8 files"], 0, "8 bits = 1 byte ≈ 1 ASCII character.", "Computer & ICT", "Data Units", 1),
Q("'SSD' is faster than HDD mainly because:", ["Magnets bigger", "No moving parts, flash memory access", "Louder spin", "More heat"], 1, "Solid-state storage.", "Computer & ICT", "Data Units", 2),
Q("RAM '8 GB' means the computer's:", ["Permanent photo store size", "Temporary workspace capacity for active apps", "Screen size", "Hard disk"], 1, "More RAM = smoother multitasking.", "Computer & ICT", "Data Units", 1),
Q("Pen drive uses which memory type?", ["Magnetic tape", "Flash (EEPROM NAND)", "Optical laser pits", "Paper"], 1, "Same flash family as SSD/memory cards.", "Computer & ICT", "Data Units", 2),
Q("Blu-ray disc stores data by:", ["Magnetic stripes", "Blue laser reading optical layers", "Flash chips", "Radio"], 1, "~25 GB single layer vs DVD 4.7 GB.", "Computer & ICT", "Data Units", 3),
Q("'Cache memory' sits close to CPU to:", ["Slow work", "Supply frequently used data ultra-fast", "Print", "Backup photos"], 1, "L1/L2/L3 caches speed processing.", "Computer & ICT", "Data Units", 2),

// ── Monetary Policy Scenarios ──
Q("If inflation rises sharply, RBI most likely:", ["Cuts repo", "Raises repo rate", "Lowers CRR unlimited prints", "Stops banks"], 1, "Costlier credit cools demand.", "Economy (অর্থনীতি)", "Monetary Scenarios", 1),
Q("Repo cut generally makes home loans:", ["Costlier", "Cheaper (banks may lower lending rates)", "Illegal", "Fixed forever"], 1, "Transmission through EBLR loans.", "Economy (অর্থনীতি)", "Monetary Scenarios", 2),
Q("RBI buys government securities in OMO → money supply:", ["Contracts", "Expands (RBI pays cash into system)", "No effect", "Vanishes"], 1, "Open Market Operations inject liquidity.", "Economy (অর্থনীতি)", "Monetary Scenarios", 3),
Q("'Liquidity trap'/weak transmission in India partly due to:", ["No banks", "NPAs & cash preference limiting rate pass-through", "Zero inflation", "High literacy only"], 1, "Banks fear lending despite cheap funds.", "Economy (অর্থনীতি)", "Monetary Scenarios", 3),
Q("Inflation targeting framework: RBI's target CPI:", ["10% ±2", "4% ±2%", "2% fixed", "No target"], 1, "2016 law-backed flexible inflation targeting.", "Economy (অর্থনীতি)", "Monetary Scenarios", 2),
Q("Standing Deposit Facility (SDF) introduced 2022 as:", ["Loan window", "Floor rate absorbing excess liquidity without collateral", "New bank", "Tax"], 1, "SDF replaced fixed reverse repo as LAF floor.", "Economy (অর্থনীতি)", "Monetary Scenarios", 3),
Q("When rupee falls fast, RBI may sell dollars to:", ["Weaken rupee more", "Curb volatility (supply dollars)", "Print rupees", "Stop trade"], 1, "Forex intervention smooths disorderly moves.", "Economy (অর্থনীতি)", "Monetary Scenarios", 2),
Q("'Real interest rate' is:", ["Bank board rate", "Nominal rate minus inflation", "Only savings rate", "Loan EMI"], 1, "Savers watch real return.", "Economy (অর্থনীতি)", "Monetary Scenarios", 2),

// ── Nazrul Deep ──
Q("নজরুলের 'বিদ্রোহী' কবিতা প্রথম প্রকাশিত হয় (1922) কোন পত্রিকায়?", ["মোসলেম ভারত", "বিজলী (সাপ্তাহিক)", "ধূমকেতু নিজে সম্পাদিত পরে", "সওগাত"], 1, "বিজলী পত্রিকায় প্রকাশে রাতারাতি খ্যাতি।", "Bengali (বাংলা)", "Nazrul Deep", 3),
Q("'অগ্নিবীণা' (1922) নজরুলের:", ["প্রথম কাব্যগ্রন্থ", "উপন্যাস", "গানের সংকলন শেষ", "নাটক"], 0, "বিদ্রোহীসহ প্রথম কাব্য — যুগের ঘণ্টাধ্বনি।", "Bengali (বাংলা)", "Nazrul Deep", 1),
Q("নজরুল সম্পাদিত পত্রিকা:", ["ধূমকেতু (1922) ও লাঙল", "প্রবাসী", "দেশ", "ভারতবর্ষ শুধু"], 0, "ধূমকেতুর সম্পাদকীয়ে ব্রিটিশ-বিরোধী আগুন।", "Bengali (বাংলা)", "Nazrul Deep", 2),
Q("'সাম্যবাদী' কাব্যে নজরুল ঘোষণা করেন:", ["শুধু প্রেম", "মানব-সাম্য ও শোষণ-মুক্তির বাণী", "যুদ্ধের মহিমা", "সম্পদ পূজা"], 1, "'মানুষের চেয়ে বড় কিছু নাই' — সাম্যের কবি।", "Bengali (বাংলা)", "Nazrul Deep", 1),
Q("নজরুলের 'বিষের বাঁশী' ও 'ভাঙার গান' ব্রিটিশ আমলে:", ["পুরস্কৃত", "নিষিদ্ধ/বাজেয়াপ্ত হয়েছিল", "পাঠ্য হয় সরকারি", "অনূদিত হয় লন্ডনে শুধু"], 1, "বিপ্লবী উত্তেজনার জন্য বাজেয়াপ্ত।", "Bengali (বাংলা)", "Nazrul Deep", 2),
Q("ইসলামি সঙ্গীত ও শ্যামাসঙ্গীত — দুই ধারাতেই নজরুল:", ["ব্যর্থ", "সমান সিদ্ধহস্ত (সম্প্রীতির সাধক)", "একটি নকল", "বিতর্কিত ব্যর্থ"], 1, "হামদ-নাত থেকে শ্যামা-সংগীত — অনন্য সম্প্রীতি।", "Bengali (বাংলা)", "Nazrul Deep", 1),
Q("নজরুলের রোগ (1942) তাঁকে:", ["গান বন্ধ করে দিলেও লেখা চলল", "বাক্ ও স্মৃতিশক্তিহীন করে দীর্ঘ নীরবতায় নিয়ে যায়", "বিদেশে পাঠায় ব্রিটিশ", "কবিতা ভুলিয়ে পুরোপুরি সুস্থ করে"], 1, "Picks disease (মস্তিষ্ক) — 1976 ঢাকায় মৃত্যু, জাতীয় কবির মর্যাদা বাংলাদেশে।", "Bengali (বাংলা)", "Nazrul Deep", 2),
Q("'দোলনচাঁপা', 'ছায়ানট' প্রভৃতি প্রথম দিকের কাব্যে নজরুলের প্রধান স্বর:", ["রোমান্টিক প্রেম ও প্রকৃতি (বিদ্রোহের আগের লিরিক)", "শুধু রাজনীতি", "হাস্য", "ধর্মশাস্ত্র"], 0, "প্রথম পর্বের নজরুল মূলত প্রেম-প্রকৃতির কবি।", "Bengali (বাংলা)", "Nazrul Deep", 3),

// ── Mahadevi Varma ──
Q("महादेवी वर्मा के काव्य-संग्रह 'नीहार', 'रश्मि', 'नीरजा' व 'सांध्यगीत' को संयुक्त रूप से बाद में छपा गया:", ["'यामा' (1939, ज्ञानपीठ 1982 इसी पर)", "कामायनी", "मधुशाला", "चिदंबरा पंत"], 0, "यामा — महादेवी की प्रतिनिधि कृति।", "Hindi / हिन्दी", "महादेवी वर्मा", 2),
Q("महादेवी वर्मा का प्रसिद्ध रेखाचित्र-संस्मरण संग्रह है:", ["अतीत के चलचित्र", "कामायनी", "मधुशाला", "चिदंबरा"], 0, "'अतीत के चलचित्र' व 'स्मृति की रेखाएँ' उनके अमर रेखाचित्र हैं।", "Hindi / हिन्दी", "महादेवी वर्मा", 2),
Q("'श्रृंखला की कड़ियाँ' में महादेवी का विषय:", ["यात्रा", "नारी-जीवन की समस्याएँ व मुक्ति विचार", "प्रकृति", "बाल-कथा"], 1, "नारी-विमर्श की अग्रणी गद्य-कृति।", "Hindi / हिन्दी", "महादेवी वर्मा", 2),
Q("महादेवी को किस उपाधि से 'आधुनिक मीरा' के अलावा उनके गद्य हेतु याद किया जाता है?", ["केवल गायिका", "हिंदी गद्य की सूक्ष्म शैलीकार (सरस्वती सम्मान  ? )", "नाटककार", "केवल आलोचक"], 1, "उनका गद्य छायावादी भावुकता से भरा है।", "Hindi / हिन्दी", "महादेवी वर्मा", 3),
Q("महादेवी ने प्रयाग में किस संस्था को सशक्त बनाया?", ["महिला विद्यापीठ (प्रयाग महिला विद्यापीठ)", "केवल आश्रम", "संगीत विद्यालय", "छात्रावास मात्र"], 0, "नारी-शिक्षा हेतु जीवन समर्पित।", "Hindi / हिन्दी", "महादेवी वर्मा", 3),
Q("'मैं नीर भरी दुःख की बदली' — किसकी आत्म-पहचान पंक्ति?", ["महादेवी वर्मा", "सुभद्रा", "मीरा मूल", "पंत"], 0, "वेदना-वर्षा की कवयित्री।", "Hindi / हिन्दी", "महादेवी वर्मा", 1),
Q("महादेवी के गीतों का केंद्रीय भाव:", ["वीरता", "विरह-वेदना व आत्मा की परमात्मा-खोज (रहस्यभाव)", "हास्य", "राजभक्ति"], 1, "छायावादी रहस्यवाद की शिखर अभिव्यक्ति।", "Hindi / हिन्दी", "महादेवी वर्मा", 1),
Q("'मेरा परिवार' में महादेवी ने किसका चित्रण किया?", ["नेताओं का", "पालतू पशु-पक्षियों का सजीव संस्मरण (गिल्लू आदि)", "युद्ध", "विदेश यात्रा"], 1, "गिल्लू (गिलहरी) अमर चरित्र बन गया।", "Hindi / हिन्दी", "महादेवी वर्मा", 2),
];
