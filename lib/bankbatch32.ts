/* Apexia · Content Batch 33 — STEP 59. 104 ORIGINAL explained questions
   (13 sections ×8): mensuration 2D finale, dice & cubes, mini comprehension,
   WB tourism & heritage sites, British economic policies, DPSP & Duties,
   sound waves, Indian honours, teaching methods, data & AI basics,
   flagship welfare schemes, Bibhutibhushan, Ritikal poetry. */
import type { BankQ } from "./questionbank";

const Q = (q: string, options: string[], answer: number, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ =>
  ({ q, options, answer, why, subject, topic, source: "Content Batch · Step 59", sourceType: "ORIGINAL", difficulty });

export const batch32Questions: BankQ[] = [
  /* ---------- Mathematics: Mensuration 2D (+8) ---------- */
  Q("Area of a triangle with base 10 cm and height 8 cm:", ["40 cm²", "80 cm²", "18 cm²", "90 cm²"], 0, "½ × base × height = ½×10×8 = 40.", "Mathematics", "Mensuration 2D", 1),
  Q("A rectangular park 60 m × 40 m has a 2 m-wide path inside along all four sides. The lawn inside the path has dimensions:", ["56 m × 36 m", "58 × 38 m two sides trap", "60 × 40 same", "52 × 32"], 0, "Inner path shrinks each dimension by 2+2 = 4 m.", "Mathematics", "Mensuration 2D", 3),
  Q("Circumference of a wheel is 88 cm. Its radius (π=22/7):", ["14 cm", "28 cm diameter confusion", "7 cm", "44 cm"], 0, "r = C/(2π) = 88 × 7/44 = 14 cm.", "Mathematics", "Mensuration 2D", 2),
  Q("Area of a circle of radius 7 cm (π=22/7):", ["154 cm²", "44 cm² circumference trap", "308 cm² double", "49 cm² r² only"], 0, "πr² = 22/7 × 49 = 154 cm².", "Mathematics", "Mensuration 2D", 1),
  Q("A square and a rectangle have same perimeter 36. Square's side & area:", ["9, 81 sq units", "6, 36 square-of-side trap", "12, 72 rectangle guess", "9, 18"], 0, "Side = 36/4 = 9 → area 81 (square maximises area for given perimeter).", "Mathematics", "Mensuration 2D", 2),
  Q("Diagonal of a square of side 7 cm:", ["7√2 cm", "14 cm double side", "49 cm", "7 cm"], 0, "Diagonal = side × √2.", "Mathematics", "Mensuration 2D", 2),
  Q("How many tiles 25 cm × 25 cm cover a floor 5 m × 4 m?", ["320 tiles", "80 tiles m-cm mix trap", "200", "160"], 0, "Floor = 500×400 cm = 2,00,000 cm²; tile = 625 cm²; 200000/625 = 320.", "Mathematics", "Mensuration 2D", 3),
  Q("Area of a rhombus whose side is 5 and one diagonal 6 — other diagonal is 8 (3-4-5 halves). Area:", ["24 sq units", "30 side×diag trap", "48 double", "20"], 0, "Diagonals bisect at right angles: halves 3 & 4 → other diagonal 8; area = ½×6×8 = 24.", "Mathematics", "Mensuration 2D", 3),

  /* ---------- Reasoning: Dice & Cubes (+8) ---------- */
  Q("Opposite faces of a standard die always sum to:", ["7", "6 faces count", "11 max pips pair", "5"], 0, "1↔6, 2↔5, 3↔4 — standard die rule.", "Reasoning", "Dice & Cubes", 1),
  Q("A cube painted on all faces is cut into 27 small cubes (3×3×3). Cubes with 3 faces painted:", ["8 (corners)", "12 edges centres", "6 face centres", "1 core"], 0, "Only corner cubes have 3 painted faces — always 8.", "Reasoning", "Dice & Cubes", 2),
  Q("In the same 27-cube, cubes with NO paint:", ["1 (centre core)", "0", "8", "6"], 0, "(n−2)³ = 1³ = 1 for n=3.", "Reasoning", "Dice & Cubes", 3),
  Q("Cubes with exactly 2 faces painted in an n×n×n big cube:", ["12(n−2) — edge cubes", "6(n−2)² face type", "8 corners", "(n−2)³ inner"], 0, "12 edges × (n−2) middle cubes per edge.", "Reasoning", "Dice & Cubes", 3),
  Q("A die shows 2 on top and 5 at bottom. If rolled so 1 comes on top, bottom will be:", ["6", "3 arbitrary", "4 arbitrary", "2 same rest"], 0, "Opposite of 1 is 6 (sums to 7).", "Reasoning", "Dice & Cubes", 2),
  Q("Two positions of a die show face '3' with neighbours 1,2,4,5. The face opposite 3 must be:", ["6", "1 seen neighbour", "2", "4"], 0, "If 1,2,4,5 surround 3, the only unseen number 6 is opposite.", "Reasoning", "Dice & Cubes", 3),
  Q("A cube has volume 64 cm³. Its edge:", ["4 cm", "8 cm 8² confusion", "16 cm", "64 cm"], 0, "Edge = ∛64 = 4 cm.", "Reasoning", "Dice & Cubes", 1),
  Q("Net of a cube has how many squares?", ["6", "5 pyramid base mix", "8 octahedron faces", "4"], 0, "Cube = 6 square faces; 11 valid net arrangements.", "Reasoning", "Dice & Cubes", 1),

  /* ---------- English: Mini Comprehension (+8) ---------- */
  Q("Passage: 'The Sundarbans, the world's largest mangrove forest, protects Bengal's coast from cyclones and shelters the swimming Bengal tiger.' — The forest mainly protects the coast from:", ["Cyclones", "Earthquakes", "Drought only", "Snowfall"], 0, "Directly stated — reading questions reward locating lines, not memory.", "English", "Comprehension", 1),
  Q("Same passage: 'shelters the swimming Bengal tiger' means the tiger here is known to:", ["Swim (in tidal waters)", "Climb snow peaks", "Live in desert", "Fly between islands"], 0, "'Swimming tiger' = tigers that swim across creeks.", "English", "Comprehension", 1),
  Q("Passage: 'Regular revision, even for fifteen minutes daily, beats a night-long cramming before the exam, because memory strengthens each time we recall.' — The writer advises:", ["Short daily revision over last-night cramming", "Only night study", "No revision ever", "Only reading once"], 0, "Main idea: spaced recall beats cramming.", "English", "Comprehension", 2),
  Q("Same passage: memory strengthens when we:", ["Recall (bring back to mind)", "Copy notes silently only", "Sleep less", "Buy new books"], 0, "Retrieval practice — recalling strengthens memory.", "English", "Comprehension", 2),
  Q("Passage: 'A library is a hospital for the mind.' This line is an example of:", ["Metaphor (direct comparison without like/as)", "Simile uses like/as", "Alliteration sound", "Personification of book only near"], 0, "'Is' comparison = metaphor.", "English", "Comprehension", 2),
  Q("Passage: 'When the monsoon fails, the farmer looks at the empty sky; when it bursts, he looks at his flooded field. His life hangs between too little and too much.' — The farmer's problem is:", ["Rainfall extremes — both drought & flood", "Only laziness", "City jobs", "Price of seeds only stated no"], 0, "Inference: between too little & too much rain.", "English", "Comprehension", 3),
  Q("Choose the best title for the monsoon-farmer passage:", ["Between Drought and Flood", "How to Build a Dam (not discussed)", "City Weather Report", "The Price of Rice"], 0, "Title must cover the whole passage idea.", "English", "Comprehension", 3),
  Q("'Despite being tired, she finished the work.' — 'Despite' shows:", ["Contrast", "Cause only", "Time order", "Addition"], 0, "Despite/In spite of = contrast connectors.", "English", "Comprehension", 2),

  /* ---------- WB Geography: Tourism & Heritage (+8) ---------- */
  Q("Darjeeling Himalayan Railway (Toy Train) got UNESCO World Heritage status in:", ["1999", "1981 built era", "2021 Durga Puja list", "2005 Nilgiri pair"], 0, "DHR inscribed 1999 (later extended as Mountain Railways of India).", "Geography (WB)", "Tourism & Heritage", 2),
  Q("Shantiniketan was inscribed as a UNESCO World Heritage Site in:", ["2023", "2021", "1999 DHR year", "2016 Nalanda"], 0, "Sept 2023 — Tagore's Santiniketan on the World Heritage List.", "Geography (WB)", "Tourism & Heritage", 3),
  Q("Bishnupur (Bankura) is world-famous for:", ["Terracotta temples (Malla dynasty, e.g. Raas Mancha)", "Marble Taj style", "Tea gardens", "Ski slopes"], 0, "Laterite-brick terracotta temples of the Malla rajas.", "Geography (WB)", "Tourism & Heritage", 1),
  Q("Hazarduari Palace (Thousand Doors) is in:", ["Murshidabad", "Kolkata Alipore", "Malda Gour ruins", "Cooch Behar palace pair"], 0, "Nawab Nazim Humayun Jah's 1837 palace on the Bhagirathi.", "Geography (WB)", "Tourism & Heritage", 2),
  Q("Henry Island, Bakkhali & Frasergunj are beach spots of which district?", ["South 24 Parganas", "Purba Medinipur Digha belt other district", "Darjeeling hills", "Jalpaiguri"], 0, "Namkhana block beach strip, South 24 Parganas.", "Geography (WB)", "Tourism & Heritage", 3),
  Q("'Ayodhya Hills' & Chau dance mask village Charida are in:", ["Purulia", "Bankura Bishnupur district neighbour", "Birbhum", "Darjeeling"], 0, "Purulia — Ayodhya range, Charida masks, Chau heartland.", "Geography (WB)", "Tourism & Heritage", 2),
  Q("Cooch Behar Palace is modelled broadly after:", ["Buckingham Palace, London (Italian Renaissance style)", "Taj Mahal Agra", "Victoria Memorial Kolkata replica claim", "Red Fort Delhi"], 0, "Maharaja Nripendra Narayan's 1887 palace echoes Buckingham Palace.", "Geography (WB)", "Tourism & Heritage", 3),
  Q("The 'Queen of Hills' Darjeeling's famous sunrise viewpoint is:", ["Tiger Hill (Kanchenjunga view)", "Sandakphu trek highest WB", "Observatory only Ghoom", "Batasia loop"], 0, "Tiger Hill — Kanchenjunga & Everest glimpse on clear dawns.", "Geography (WB)", "Tourism & Heritage", 1),

  /* ---------- History: British Economic Policies (+8) ---------- */
  Q("'Drain of Wealth' theory accused Britain of:", ["Transferring India's wealth to Britain without adequate return", "Draining rivers delta", "Importing gold to India", "Building only canals"], 0, "Naoroji-P. & R.C. Dutt: home charges, remittances & unequal trade.", "History", "Colonial Economy", 2),
  Q("Ryotwari settlement (Madras-Bombay) fixed revenue directly with:", ["Individual cultivators (ryots)", "Zamindars Bengal PS", "Village community mahal", "Company itself farms"], 0, "Munro system — state ↔ ryot direct.", "History", "Colonial Economy", 2),
  Q("Charter Act 1813 is remembered for:", ["Allocating ₹1 lakh/year for education & ending Company trade monopoly (except tea/China)", "Ending company rule 1858", "Railway budget first", "Local self gov Ripon 1882"], 0, "1813: first state step towards education funding debate (Anglicist-Orientalist followed).", "History", "Colonial Economy", 3),
  Q("Macaulay's Minute (1835) decided education funds for:", ["English-medium Western learning ('class of interpreters')", "Only Sanskrit pathshala", "Only Persian court", "Free primary for all then"], 0, "1835 — English education policy milestone.", "History", "Colonial Economy", 2),
  Q("Deindustrialisation debate refers to:", ["Decline of India's famed handloom/textile crafts under machine imports", "More factories in Bengal at start", "Steel plants 1907 Jamshedpur later growth", "IT decline"], 0, "Dhaka muslin's fall is the iconic example.", "History", "Colonial Economy", 3),
  Q("The first railway in India (1853) ran between:", ["Bombay–Thane (34 km)", "Howrah–Hooghly 1854 Bengal first", "Delhi–Agra", "Madras–Arcot 1856"], 0, "16 April 1853 — Bombay to Thane.", "History", "Colonial Economy", 1),
  Q("Wood's Despatch (1854) is called:", ["'Magna Carta' of English education in India (universities recommended)", "Railway minute Dalhousie", "Press act", "Army reform"], 0, "Charles Wood's despatch → universities of 1857.", "History", "Colonial Economy", 2),
  Q("Commercialisation of agriculture under the British meant:", ["Forced cash crops (indigo, opium, tea) over food crops", "Free choice farming always", "Only food crops Tulsi", "Cooperative farms"], 0, "Plantation & export crops squeezed food security (famine links debated).", "History", "Colonial Economy", 3),

  /* ---------- Polity: DPSP & Fundamental Duties (+8) ---------- */
  Q("Fundamental Duties were added by which amendment (1976)?", ["42nd Amendment (on Swaran Singh Committee advice)", "44th 1978 property", "52nd defection", "86th RTE"], 0, "Originally 10 duties, Article 51A (now 11 after 2002).", "Polity (Indian)", "DPSP & Duties", 2),
  Q("The 11th Fundamental Duty (parent to send child 6-14 to school) came with:", ["86th Amendment 2002 (with Art 21A)", "42nd 1976 set of 10", "97th co-operative", "73rd panchayat"], 0, "21A + 45 change + 51A(k) — the RTE triangle.", "Polity (Indian)", "DPSP & Duties", 3),
  Q("DPSPs are:", ["Non-justiciable (cannot be enforced by courts)", "Enforceable like FRs", "Only for states' governors", "Part of Preamble text"], 0, "Directive Principles guide governance; courts cannot compel them.", "Polity (Indian)", "DPSP & Duties", 1),
  Q("'Organisation of village panchayats' is directed by which Article?", ["Article 40", "Article 44 UCC", "Article 39A legal aid", "Article 51 foreign"], 0, "Art 40 — Gandhi's gram swaraj ideal in DPSP.", "Polity (Indian)", "DPSP & Duties", 2),
  Q("Uniform Civil Code for citizens is urged in:", ["Article 44", "Article 370 removed", "Article 25 religion FR", "Article 19"], 0, "Art 44 DPSP — Goa often cited as having a common code legacy.", "Polity (Indian)", "DPSP & Duties", 2),
  Q("Free legal aid & equal justice is in Article:", ["39A", "38 welfare state", "43 living wage", "48A environment"], 0, "39A (42nd Amendment) — legal aid to the poor.", "Polity (Indian)", "DPSP & Duties", 3),
  Q("In Minerva Mills case (1980) Supreme Court held:", ["FRs & DPSPs must be balanced; neither has supremacy", "DPSP always above FR", "FR abolishable", "DPSP are laws"], 0, "Harmony & balance between Parts III & IV is basic-structure logic.", "Polity (Indian)", "DPSP & Duties", 3),
  Q("Which duty pairs with Article 48A (environment DPSP)?", ["51A(g) — protect environment, lakes, forests & wildlife", "51A(a) constitution abide first", "51A(j) excellence last original", "51A(c) unity"], 0, "48A (state) + 51A(g) (citizen) — the green pair of 42nd Amendment.", "Polity (Indian)", "DPSP & Duties", 3),

  /* ---------- General Science: Sound & Waves (+8) ---------- */
  Q("Speed of sound is maximum in:", ["Solids (steel)", "Liquids water", "Air 343 m/s", "Vacuum zero no medium"], 0, "Steel ~5000+ m/s > water 1500 > air 343; vacuum = silence.", "General Science", "Sound & Waves", 2),
  Q("Sound waves in air are:", ["Longitudinal (compressions-rarefactions)", "Transverse light type", "Stationary always", "Electromagnetic"], 0, "Air molecules vibrate along the direction of travel.", "General Science", "Sound & Waves", 2),
  Q("Frequency is measured in:", ["Hertz (cycles/second)", "Decibel loudness", "Watt power", "Newton force"], 0, "Pitch ↔ frequency; loudness ↔ amplitude (dB).", "General Science", "Sound & Waves", 1),
  Q("Human audible range is roughly:", ["20 Hz – 20,000 Hz", "0-20 infrasound only", "Above 20 kHz ultrasound all", "100-500 Hz only speech"], 0, "Below 20 = infrasonic; above 20 kHz = ultrasonic (bats, SONAR).", "General Science", "Sound & Waves", 1),
  Q("SONAR uses:", ["Ultrasonic waves' echo timing", "Radio waves radar air", "X-rays", "Light lasers lidar"], 0, "Depth = (speed × time)/2.", "General Science", "Sound & Waves", 2),
  Q("Echo returns after 2 seconds. Distance of hill (sound 340 m/s):", ["340 m", "680 m go-return total", "170 m half-second", "1020 m"], 0, "Sound travelled 680 m both ways → hill at 340 m.", "General Science", "Sound & Waves", 3),
  Q("Loudness is measured in:", ["Decibel (dB)", "Hertz pitch", "Ampere", "Lux light"], 0, "Above ~85 dB prolonged exposure harms hearing.", "General Science", "Sound & Waves", 1),
  Q("On a hotter day, sound travels:", ["Faster in warmer air", "Slower cold dense", "Same always", "Stops at noon"], 0, "Speed of sound rises ~0.6 m/s per °C in air.", "General Science", "Sound & Waves", 3),

  /* ---------- General Awareness: Indian Honours (+8) ---------- */
  Q("Padma Awards were instituted in:", ["1954 (with Bharat Ratna)", "1947", "1961 Arjuna", "1965 Jnanpith"], 0, "Padma Vibhushan, Bhushan & Shri began 1954.", "General Awareness", "Indian Honours", 2),
  Q("India's second-highest civilian award:", ["Padma Vibhushan", "Bharat Ratna top", "Padma Bhushan third", "Padma Shri fourth"], 0, "Order: Bharat Ratna > Padma Vibhushan > Bhushan > Shri.", "General Awareness", "Indian Honours", 1),
  Q("First Jnanpith Award (1965) went to:", ["G. Sankara Kurup (Malayalam poet)", "Sumitranandan Pant first Hindi 1968", "Ashapurna first woman 1976", "Tarashankar Bengali 1966"], 0, "Kurup for 'Odakkuzhal'; Pant was the first Hindi winner.", "General Awareness", "Indian Honours", 3),
  Q("First woman to receive the Jnanpith:", ["Ashapurna Devi (1976, Bengali)", "Mahadevi Varma 1982 Hindi pair", "Indira Goswami Assamese 2000", "Qurratulain Hyder Urdu"], 0, "Ashapurna Devi — also first woman Sahitya Akademi Fellow honours line.", "General Awareness", "Indian Honours", 3),
  Q("Dadasaheb Phalke Award (film) first recipient (1969):", ["Devika Rani", "Prithviraj Kapoor 1971 posthumous line", "Satyajit Ray 1984", "Ruby Myers early star"], 0, "Devika Rani — 'First Lady of Indian cinema'.", "General Awareness", "Indian Honours", 3),
  Q("Arjuna Award is given for:", ["Consistent outstanding sports performance (4-year window)", "Lifetime coaching Dronacharya", "One match only", "Sports journalism"], 0, "Instituted 1961 for sportspersons.", "General Awareness", "Indian Honours", 1),
  Q("Saraswati Samman (1991 onwards) honours:", ["Outstanding literary work in any Schedule language (10-year window)", "Only Hindi poetry", "Films", "Science labs"], 0, "K. K. Birla Foundation's literary honour; first to Harivansh Rai Bachchan.", "General Awareness", "Indian Honours", 3),
  Q("Bharat Ratna can be awarded to (in a year, normal guideline):", ["Maximum 3 persons", "Unlimited", "Only 1 fixed", "Only living persons (posthumous allowed actually)"], 0, "Guideline caps at 3 per year (exceptions have occurred).", "General Awareness", "Indian Honours", 3),

  /* ---------- Pedagogy: Teaching Methods (+8) ---------- */
  Q("Project Method is associated with:", ["William Kilpatrick (on Dewey's pragmatism)", "Herbart steps", "Froebel kindergarten gifts", "Skinner teaching machine"], 0, "Learning by purposeful real projects (1918 essay fame).", "Pedagogy (Child Dev & Teaching)", "Teaching Methods", 2),
  Q("Heuristic method (learning by discovery/trial) is linked to:", ["H. E. Armstrong (science teaching)", "Montessori apparatus", "Herbart 5 steps", "Pavlov"], 0, "'Place the learner in the position of a discoverer.'", "Pedagogy (Child Dev & Teaching)", "Teaching Methods", 3),
  Q("Kindergarten system with 'gifts & occupations' was started by:", ["Froebel", "Montessori Italy later", "Pestalozzi object lessons influence", "Rousseau naturalism book"], 0, "Froebel's 'children's garden' (1837) with play gifts.", "Pedagogy (Child Dev & Teaching)", "Teaching Methods", 2),
  Q("Dalton Plan of self-paced assignments was designed by:", ["Helen Parkhurst", "Maria Montessori", "Caldwell Cook play way", "John Dewey lab school"], 0, "Parkhurst's Dalton (1920): contracts, labs, freedom with responsibility.", "Pedagogy (Child Dev & Teaching)", "Teaching Methods", 3),
  Q("'Play Way' method in education is associated with:", ["Caldwell Cook", "Kilpatrick projects", "Herbart instruction", "Thorndike laws"], 0, "Learning through play — Caldwell Cook's 'The Play Way' (1917).", "Pedagogy (Child Dev & Teaching)", "Teaching Methods", 3),
  Q("Herbart's formal steps begin with:", ["Preparation (linking to previous knowledge)", "Presentation second", "Generalisation late", "Application last"], 0, "Preparation → Presentation → Association → Generalisation → Application.", "Pedagogy (Child Dev & Teaching)", "Teaching Methods", 2),
  Q("Demonstration method is most suitable when:", ["Showing a process/experiment safely before learners practise", "Only theory debate", "No apparatus exists", "Exam revision only"], 0, "Watch-then-do: ideal for science skills & safety.", "Pedagogy (Child Dev & Teaching)", "Teaching Methods", 1),
  Q("Micro-teaching (Stanford, 1960s) trains teachers by:", ["Practising one small skill at a time in short scaled-down lessons", "Teaching 100 students first day", "Only theory lectures", "Watching films only"], 0, "Teach-reteach cycles of 5-10 minutes per skill.", "Pedagogy (Child Dev & Teaching)", "Teaching Methods", 2),

  /* ---------- Computer: Data & AI Basics (+8) ---------- */
  Q("'AI' in simple words means:", ["Machines performing tasks that need human-like intelligence (learn, reason, perceive)", "Any computer with internet", "Only robots with hands", "Automatic typing"], 0, "Machine learning is the main modern engine of AI.", "Computer & IT", "Data & AI", 1),
  Q("Machine learning systems improve mainly from:", ["Data (examples) rather than only fixed rules", "Magic", "Bigger screens", "More cables"], 0, "Models learn patterns from training data.", "Computer & IT", "Data & AI", 1),
  Q("A 'chatbot' like those answering on websites mainly uses:", ["Natural Language Processing (NLP)", "Only spreadsheets", "Photo printing", "GPS maps"], 0, "NLP lets machines understand & generate human language.", "Computer & IT", "Data & AI", 2),
  Q("'Big Data' is characterised by 3 Vs: Volume, Velocity &", ["Variety", "Voltage", "Victory", "Video"], 0, "Huge, fast & varied data (text, photo, sensor...).", "Computer & IT", "Data & AI", 2),
  Q("Facial recognition attendance works through:", ["Computer vision comparing facial features", "Fingerprint sensor", "Voice only", "QR on forehead"], 0, "Computer vision = AI 'seeing' images/video.", "Computer & IT", "Data & AI", 2),
  Q("Training an AI on biased data will:", ["Produce biased/unfair outputs (garbage in, garbage out)", "Auto-correct itself always", "Remove all data", "Make it human"], 0, "Data quality decides fairness — key digital-citizenship lesson.", "Computer & IT", "Data & AI", 3),
  Q("'Deepfake' videos are dangerous because:", ["AI can fake faces/voices realistically — verify before believing/sharing", "They are always funny", "They improve exam marks", "Government uploads them"], 0, "Check source, look for odd blinking/edges, don't forward blindly.", "Computer & IT", "Data & AI", 2),
  Q("A spreadsheet's job vs a database: databases are best for:", ["Large structured records with relations & queries", "Only charts", "Only typing letters", "Games"], 0, "Excel handles tables; DBMS (MySQL etc.) handles lakhs of linked records.", "Computer & IT", "Data & AI", 3),

  /* ---------- Economy: Flagship Schemes (Static) (+8) ---------- */
  Q("Kanyashree Prakalpa (West Bengal, 2013) won which global honour?", ["UN Public Service Award (2017, first place in its category)", "Nobel Peace share", "UNESCO heritage tag", "World Bank loan prize"], 0, "Kanyashree topped its category at UN Public Service Awards 2017 (The Hague).", "Economy (India)", "Welfare Schemes", 3),
  Q("Pradhan Mantri Jan Dhan Yojana was launched in:", ["2014", "2016 Ujjwala year", "2018 Ayushman", "2005 MGNREGA act"], 0, "28 Aug 2014 — zero-balance accounts mission.", "Economy (India)", "Welfare Schemes", 1),
  Q("Ayushman Bharat (PM-JAY) provides:", ["Health cover of ₹5 lakh per family per year for hospitalisation (eligible families)", "Free medicines forever all", "₹5 lakh cash in bank", "Only OPD free"], 0, "World's largest health assurance scheme (2018).", "Economy (India)", "Welfare Schemes", 2),
  Q("PM Ujjwala Yojana (2016) aimed to give:", ["Deposit-free LPG connections to women of low-income households", "Free petrol", "Solar lamps only", "Electricity meters"], 0, "Launched from Ballia, UP (May 2016) — clean cooking fuel.", "Economy (India)", "Welfare Schemes", 2),
  Q("MGNREGA guarantees how many days of wage employment (rural household/year)?", ["100 days", "150 always core", "50", "365"], 0, "100 days guaranteed (more in calamity/specific cases by notification).", "Economy (India)", "Welfare Schemes", 1),
  Q("Swachh Bharat Mission was launched on:", ["2 October 2014 (Gandhi Jayanti)", "15 August 2014 speech only", "26 January 2015", "5 June 2016 env day"], 0, "ODF & cleanliness mission from Gandhi's 145th birth anniversary.", "Economy (India)", "Welfare Schemes", 2),
  Q("'Sabuj Sathi' of West Bengal provides:", ["Bicycles to school students (classes IX–XII)", "Green tractors", "Saplings only", "Solar pumps"], 0, "Sabuj Sathi (2015) — cycles for students of govt/aided schools.", "Economy (India)", "Welfare Schemes", 2),
  Q("Soil Health Card scheme gives farmers:", ["Lab-tested nutrient report of their soil (every cycle) for balanced fertiliser use", "Free seeds yearly", "Land ownership card record other", "Crop insurance only PMFBY pair"], 0, "2015 scheme — 'Swasth Dharaa, Khet Haraa'.", "Economy (India)", "Welfare Schemes", 2),

  /* ---------- Bengali Literature: Bibhutibhushan (+8) ---------- */
  Q("‘পথের পাঁচালী’ উপন্যাস প্রকাশিত হয়:", ["১৯২৯ সালে", "১৯৫৫ চলচ্চিত্রের বছর", "১৯০১", "১৯১৭ দেবদাস প্রকাশ"], 0, "পত্রিকা ধারাবাহিকের পর গ্রন্থাকারে ১৯২৯—অপু-দুর্গার অমর কাহিনি।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("‘চাঁদের পাহাড়’ (১৯৩৭) উপন্যাসের নায়ক যুবক:", ["শঙ্কর (আফ্রিকা অভিযান)", "অপু বড় হয়ে", "তারানাথ তান্ত্রিক", "সত্যচরণ আরণ্যক"], 0, "শঙ্কর ও আলভারেজ—বাংলা অ্যাডভেঞ্চারের মাইলফলক।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("‘আরণ্যক’ উপন্যাসের পটভূমি:", ["বিহারের অরণ্য-জীবন (ভাগলপুর অঞ্চল)", "সুন্দরবন", "দার্জিলিং চা বাগান", "কলকাতা শহর"], 0, "সত্যচরণের চোখে প্রকৃতি ও সাঁওতাল জীবনের বিলুপ্তি-বেদনা (১৯৩৯)।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("বিভূতিভূষণের ‘অপরাজিত’ উপন্যাসটি কার পরবর্তী জীবন?", ["অপুর (পথের পাঁচালীর উত্তরখণ্ড)", "শঙ্করের", "গফুরের", "দেবদাসের"], 0, "অপু ত্রয়ীর দ্বিতীয় খণ্ড—অপরাজিত (সত্যজিতের অপরাজিত ছবি ১৯৫৬)।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("‘আশনি সংকেত’ উপন্যাসের প্রেক্ষাপট:", ["১৯৪৩-এর মন্বন্তর (দুর্ভিক্ষ)", "১৯৭১ যুদ্ধ পরবর্তী", "নদী ভাঙন আজ", "চা বাগান ধর্মঘট"], 0, "গঙ্গাচরণের গ্রামে দুর্ভিক্ষের ছায়া—সত্যজিৎ রায়ের চলচ্চিত্র (১৯৭৩)।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("বিভূতিভূষণের সৃষ্ট অতিপ্রাকৃত-রহস্য চরিত্র:", ["তারানাথ তান্ত্রিক", "ফেলুদা সত্যজিৎ সৃষ্টি", "ব্যোমকেশ শরদিন্দু", "কিরীটী নিহাররঞ্জন"], 0, "তারানাথ তান্ত্রিকের গল্পগুলি বাংলা রহস্য-সাহিত্যের ধন।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("‘ইছামতী’ উপন্যাস বিভূতিভূষণের কোন অঞ্চল-জীবন তুলে ধরে?", ["ইছামতী নদী-তীরের গ্রামবাংলা ও নীলকর ইতিহাস-ছায়া", "পাহাড়ি জনপদ", "শহুরে মিল শ্রমিক", "মরু অঞ্চল"], 0, "ইছামতী (১৯৫০, মরণোত্তর রবীন্দ্র পুরস্কার প্রাপ্ত)।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("পথের পাঁচালীর দুর্গা চরিত্রের পরিণতি:", ["অসুখে মৃত্যু (ঝড়ের রাতের পর জ্বর)", "শহরে বিয়ে সুখী", "স্কুল শিক্ষিকা হয়", "বিদেশ যায়"], 0, "ইন্দির ঠাকরুনের মৃত্যু ও দুর্গার অকাল প্রয়াণ—উপন্যাসের হৃদয়বিদারক অংশ।", "Bengali / বাংলা", "সাহিত্য", 2),

  /* ---------- Hindi Literature: Ritikal (+8) ---------- */
  Q("रीतिकाल के सर्वश्रेष्ठ कवि माने जाते हैं (सतसईकार):", ["बिहारी लाल ('बिहारी सतसई')", "केशवदास रसिकप्रिया शास्त्र", "भूषण वीरकाव्य", "घनानंद रीतिमुक्त"], 0, "सतसई के दोहे — गागर में सागर।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("'कविप्रिया' व 'रसिकप्रिया' ग्रंथों के रचयिता आचार्य-कवि:", ["केशवदास", "बिहारी शिष्य परंपरा", "पद्माकर अंतिम रीतिकाल", "मतिराम"], 0, "केशवदास — रीतिकाव्य के आचार्य, रामचंद्रिका भी उनकी।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("शिवाजी व छत्रसाल की वीरता के कवि:", ["भूषण ('शिवा बावनी')", "बिहारी श्रृंगार मुख्य", "देव रीतिबद्ध", "सूदन"], 0, "भूषण — वीर रस के रीतिकालीन शिखर कवि।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("रीतिमुक्त धारा के प्रतिनिधि कवि (स्वच्छंद प्रेम):", ["घनानंद", "केशव आचार्य धारा विपरीत", "बिहारी रीतिबद्ध श्रेणी", "भिखारीदास काव्यनिर्णय"], 0, "घनानंद — सुजान-प्रेम के स्वच्छंद कवि।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("बिहारी सतसई में दोहों की संख्या (परंपरागत):", ["लगभग 713 दोहे", "सात सौ नाम से सतसई 700 भाव", "108 भक्ति माला संख्या", "1000 सहस्र"], 0, "लगभग 713 दोहे — शृंगार, नीति व भक्ति का संगम।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("रीतिकाल की प्रमुख भाषा:", ["ब्रजभाषा", "अवधी मानस युग", "खड़ी बोली आधुनिक", "मैथिली विद्यापति"], 0, "रीतिकाव्य ब्रजभाषा में लिखा गया।", "Hindi / हिन्दी", "साहित्य", 1),
  Q("'रामचंद्रिका' के रचयिता:", ["केशवदास", "तुलसी रामचरितमानस अवधी", "वाल्मीकि संस्कृत मूल", "कंबन तमिल"], 0, "केशवदास की रामचंद्रिका — रीतिकालीन महाकाव्य प्रयास।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("पद्माकर किस काल के अंतिम प्रमुख कवि माने जाते हैं?", ["रीतिकाल (हिम्मत बहादुर विरुदावली आदि)", "आदिकाल वीरगाथा", "छायावाद", "नई कविता"], 0, "पद्माकर (1753-1833) — रीतिकाल के संध्या-कवि।", "Hindi / हिन्दी", "साहित्य", 3),
];
