/* Apexia · Content Batch 9 — STEP 29. 104 ORIGINAL explained questions
   (13 sections ×8): share-market & income-tax basics, oceanography, sound/light
   depth, constitutional bodies, micro/macro economics, medieval Bengal.
   Facts standard syllabus; arithmetic re-verified; beginner-proof reasons. */
import type { BankQ } from "./questionbank";

const Q = (q: string, options: string[], answer: number, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ =>
  ({ q, options, answer, why, subject, topic, source: "Content Batch · Step 29", sourceType: "ORIGINAL", difficulty });

export const batch8Questions: BankQ[] = [
  /* ---------- Mathematics (+8) ---------- */
  Q("A sum of ₹12,000 at 5% p.a. simple interest for 146 days (ordinary year) earns:", ["₹240", "₹260", "₹300", "₹200"], 0, "SI = 12000×5×(146/365)/100 = 12000×5×0.4/100 = ₹240.", "Mathematics", "Simple Interest", 3),
  Q("The price after two successive increases of 10% and 20% on ₹500 is:", ["₹650", "₹660", "₹640", "₹630"], 1, "500×1.1 = 550; 550×1.2 = ₹660. (Net increase 32%, not 30%.)", "Mathematics", "Percentage", 2),
  Q("A 90 m train at 54 km/h crosses a pole in:", ["5 sec", "6 sec", "7.5 sec", "4 sec"], 1, "54 km/h = 15 m/s. Time = 90/15 = 6 seconds.", "Mathematics", "Speed & Distance", 2),
  Q("The median of 3, 7, 5, 9, 1 is:", ["3", "5", "7", "1"], 1, "Sorted: 1,3,5,7,9. Middle value = 5.", "Mathematics", "Statistics", 2),
  Q("Mean of first 5 multiples of 3 is:", ["9", "12", "15", "6"], 0, "Multiples: 3,6,9,12,15. Mean = middle = 9 (sum 45/5).", "Mathematics", "Average", 1),
  Q("If a:b = 2:3 and b:c = 5:4, a:c is:", ["10:12", "5:6", "8:15", "3:5"], 1, "a:b:c = 10:15:12 → a:c = 10:12 = 5:6.", "Mathematics", "Ratio", 3),
  Q("A shop gives 'buy 2 get 1 free'. The effective discount is:", ["50%", "33⅓%", "25%", "20%"], 1, "You pay for 2 and get 3: discount = 1/3 = 33⅓%.", "Mathematics", "Profit & Loss", 3),
  Q("√144 + √81 − √25 equals:", ["16", "14", "18", "12"], 0, "12 + 9 − 5 = 16.", "Mathematics", "Squares", 1),

  /* ---------- Reasoning (+8) ---------- */
  Q("If 'APPLE' is written as 'ZOOKD' (each −1 with Z wrap), 'BALL' is:", ["AZKK", "AZKJ", "BYKK", "CZMM"], 0, "A→Z, P→O, P→O, L→K, E→D. So B→A, A→Z, L→K, L→K = AZKK.", "Reasoning", "Coding-Decoding", 2),
  Q("Next in series: 5, 11, 23, 47, ?", ["71", "95", "94", "69"], 1, "×2+1 each: 47×2+1 = 95.", "Reasoning", "Number Series", 2),
  Q("A man facing North turns 90° clockwise, then 180° anti-clockwise. He faces:", ["South", "West", "East", "North"], 1, "North →(CW 90) East →(ACW 180) West.", "Reasoning", "Direction Sense", 2),
  Q("Choose odd: 2, 3, 5, 7, 9, 11", ["5", "7", "9", "11"], 2, "All are prime except 9 (3×3).", "Reasoning", "Odd One Out", 1),
  Q("In a code, 123 means 'hot sunny day' and 345 means 'bright sunny morning'. The digit for 'sunny' is:", ["1", "2", "3", "5"], 2, "'sunny' is the common word; the only common digit between 123 and 345 is 3. So sunny = 3.", "Reasoning", "Coding-Decoding", 2),
  Q("If P is the brother of Q, Q is the sister of R, R is the father of S. P is S's:", ["Father", "Uncle (paternal)", "Grandfather", "Brother"], 1, "P is brother of S's father R → paternal uncle.", "Reasoning", "Blood Relation", 2),
  Q("A square is divided by both its diagonals. The total number of triangles formed is:", ["4", "8", "6", "12"], 1, "4 small triangles at the centre corners + 4 larger triangles each forming half the square = 8.", "Reasoning", "Figure Counting", 3),
  Q("A clock shows 4:20. The minute hand points at:", ["4", "5", "6", "3"], 0, "Minute hand at 20 minutes = the '4' numeral (20÷5).", "Reasoning", "Clock", 1),

  /* ---------- English (+8) ---------- */
  Q("Choose the correct indirect speech: She said, 'I have finished my work.'", ["She said that she has finished her work.", "She said that she had finished her work.", "She said she finished her work yesterday.", "She says she had finished."], 1, "Present perfect in direct speech becomes past perfect in indirect (when reporting verb is past).", "English", "Narration", 2),
  Q("Fill in: He is suffering ___ dengue.", ["with", "from", "by", "of"], 1, "Fixed collocation: suffer from a disease.", "English", "Prepositions", 1),
  Q("The word 'Frequently' is an:", ["Adjective", "Adverb", "Noun", "Conjunction"], 1, "Frequently tells how often an action happens — adverb of frequency.", "English", "Parts of Speech", 1),
  Q("Correct plural of 'Phenomenon' is:", ["Phenomenons", "Phenomena", "Phenomenae", "Phenomenas"], 1, "Greek-origin words: phenomenon → phenomena (like criterion → criteria).", "English", "Grammar", 3),
  Q("Synonym of 'Reluctant' is:", ["Willing", "Unwilling/hesitant", "Eager", "Ready"], 1, "Reluctant = unwilling, hesitant to do something.", "English", "Synonyms", 2),
  Q("Idiom: 'To burn the midnight oil' means:", ["To waste oil", "To study/work late into night", "To light a lamp", "To cook at night"], 1, "It means working or studying late at night.", "English", "Idioms", 1),
  Q("Choose correctly spelt:", ["Government", "Goverment", "Governence", "Governmant"], 0, "Government — note the 'n' after 'govern'.", "English", "Spelling", 2),
  Q("Fill in: ___ Ganga is a sacred river.", ["A", "An", "The", "No article"], 2, "River names take 'the': the Ganga, the Hooghly.", "English", "Articles", 1),

  /* ---------- GK & WB Special (+8) ---------- */
  Q("The second Hooghly bridge is officially named:", ["Vivekananda Setu", "Vidyasagar Setu", "Nivedita Setu", "Rabindra Setu"], 1, "Vidyasagar Setu (opened 1992) is the second Hooghly bridge; Nivedita Setu is the newer Bally bridge.", "GK & WB Special", "WB Places", 2),
  Q("Vivekananda Setu connects:", ["Howrah–Kolkata at Bally side (Howrah & North 24 Parganas near Dakshineswar)", "Nadia–Murshidabad", "Haldia–Kolkata", "Siliguri–Jalpaiguri"], 0, "Vivekananda Setu (Bally Bridge) links Howrah with the Dakshineswar side.", "GK & WB Special", "WB Places", 3),
  Q("The 'Terai' region of West Bengal lies in:", ["The Sundarbans", "Foot-hills south of Darjeeling/Siliguri plains", "Purulia plateau", "Kolkata"], 1, "Terai is the marshy foothill belt below the Darjeeling Himalaya (Siliguri region).", "GK & WB Special", "WB Geography", 2),
  Q("'Doklam' plateau frequently in news is near the tri-junction of India, China and:", ["Nepal", "Bhutan", "Bangladesh", "Myanmar"], 1, "Doklam sits at the India–China–Bhutan tri-junction near Sikkim.", "GK & WB Special", "Geography-GK", 3),
  Q("The West Bengal State Animal 'Fishing Cat' is mainly found in:", ["Dry forests", "Wetlands & mangroves", "High mountains", "Tea gardens only"], 1, "Fishing cats live in wetlands, marshes and mangrove edges.", "GK & WB Special", "WB GK", 2),
  Q("Kolkata's tram service began (horse-drawn) in:", ["1853", "1873", "1905", "1884 (metro)"], 1, "Horse-drawn trams started in 1873; electric trams came later (1902).", "GK & WB Special", "WB History", 3),
  Q("Which place is called the 'Scotland of the East' in the Bengal-adjacent region (often in WB exam GK)?", ["Darjeeling", "Shillong (Meghalaya)", "Gangtok", "Kalimpong"], 1, "Shillong is called the Scotland of the East.", "GK & WB Special", "India GK", 1),
  Q("Darjeeling's famous 'Toy Train' runs on which gauge?", ["Broad gauge", "Narrow gauge (2 ft)", "Metre gauge", "Standard gauge"], 1, "The Darjeeling Himalayan Railway is a 2-ft narrow-gauge line.", "GK & WB Special", "WB GK", 2),

  /* ---------- History (+8) ---------- */
  Q("The Indian Councils Act 1909 is better known as:", ["Morley-Minto Reforms", "Montagu-Chelmsford Reforms", "Cripps Mission", "August Offer"], 0, "Morley-Minto Reforms (1909) introduced separate electorates.", "History", "Modern India", 2),
  Q("The Government of India Act 1919 introduced:", ["Dyarchy in provinces", "Complete independence", "Separate Bengal", "Universal adult franchise"], 0, "The 1919 (Montagu-Chelmsford) Act brought dyarchy — subjects divided into reserved & transferred.", "History", "Modern India", 3),
  Q("The Simon Commission (1928) was boycotted because:", ["It came late", "It had no Indian member", "It supported partition", "It was a military body"], 1, "'Simon Go Back' — the all-British commission had no Indian representation.", "History", "Freedom Movement", 2),
  Q("The first Round Table Conference was held in:", ["1929", "1930", "1931", "1932"], 1, "First Round Table Conference: London, Nov 1930–Jan 1931 (Congress absent).", "History", "Freedom Movement", 3),
  Q("Poona Pact (1932) was signed between Gandhi and:", ["Ambedkar", "Jinnah", "Nehru", "Subhas Chandra Bose"], 0, "Poona Pact between Gandhi and Dr. B. R. Ambedkar settled separate electorates for Depressed Classes.", "History", "Freedom Movement", 3),
  Q("The 'Indian National Army' (Azad Hind Fauj) was first formed with Japanese help by:", ["Rash Behari Bose (revived/expanded later by Subhas Bose)", "Bhagat Singh", "Chandra Shekhar Azad", "Lala Lajpat Rai"], 0, "INA was first organised under Rash Behari Bose/Mohan Singh in 1942 and revived by Subhas Chandra Bose in 1943.", "History", "Freedom Movement", 3),
  Q("'Do or Die' was the slogan of:", ["Non-Cooperation", "Quit India Movement 1942", "Civil Disobedience", "Swadeshi Movement"], 1, "Gandhi gave 'Do or Die' during Quit India, August 1942.", "History", "Freedom Movement", 1),
  Q("The Wavell Plan was proposed in:", ["1942", "1945", "1946", "1947"], 1, "Lord Wavell's plan and the Shimla Conference took place in 1945.", "History", "Freedom Movement", 3),

  /* ---------- Indian Polity (+8) ---------- */
  Q("The Union Public Service Commission's chairman is appointed for a term of:", ["5 years or 65 age", "6 years or 65 years of age", "6 years or 62 age", "Till pleasure"], 1, "UPSC members hold office for 6 years or until age 65, whichever earlier.", "Indian Polity", "Institutions", 3),
  Q("State Public Service Commission members retire at age:", ["60", "62", "65", "58"], 1, "State PSC: 6 years term or age 62 (UPSC is 65 — the favourite trap).", "Indian Polity", "Institutions", 3),
  Q("The Inter-State Council is set up under Article:", ["263", "280", "312", "368"], 0, "Article 263 empowers the President to establish an Inter-State Council.", "Indian Polity", "Constitution", 3),
  Q("Which is a constitutional body?", ["NITI Aayog", "Election Commission", "CBI", "SEBI"], 1, "Election Commission is constitutional (Art. 324); NITI Aayog, CBI and SEBI are not in the Constitution.", "Indian Polity", "Institutions", 2),
  Q("The Zonal Councils in India are:", ["Constitutional bodies", "Statutory bodies (States Reorganisation Act 1956)", "Created by President's order only", "NGOs"], 1, "Five Zonal Councils are statutory, created by the States Reorganisation Act, 1956.", "Indian Polity", "Institutions", 3),
  Q("Article 312 relates to:", ["Finance Commission", "All-India Services", "Emergency", "Amendment"], 1, "Article 312 empowers Parliament to create All-India Services (like IAS, IPS).", "Indian Polity", "Constitution", 3),
  Q("The 'Inner Line Permit' system relates to:", ["Entry restriction in certain North-Eastern states", "Fishing permits", "Railway permits", "Forest entry"], 0, "ILP regulates entry of outsiders into protected NE states like Arunachal, Nagaland, Mizoram, Manipur.", "Indian Polity", "Special Provisions", 3),
  Q("Official Language Commission is provided under Article:", ["343", "344", "351", "348"], 1, "Article 344 provides for an Official Language Commission.", "Indian Polity", "Constitution", 3),

  /* ---------- Geography (+8) ---------- */
  Q("The study of oceans is called:", ["Oceanology only (informal)", "Oceanography", "Hydrology", "Limnology"], 1, "Oceanography studies oceans; limnology studies inland waters/lakes.", "Geography", "Branches", 2),
  Q("The Challenger Deep is located in:", ["Atlantic Ocean", "Mariana Trench, Pacific", "Indian Ocean", "Arctic"], 1, "Challenger Deep is the deepest known point, in the Mariana Trench.", "Geography", "World Geography", 2),
  Q("Which current is a cold ocean current?", ["Kuroshio", "Oyashio (Kuril)", "Gulf Stream", "Agulhas"], 1, "Oyashio is cold; Gulf Stream and Kuroshio are warm currents.", "Geography", "Oceanography", 3),
  Q("Tides are mainly caused by gravitational pull of:", ["Sun only", "Moon (chiefly) and Sun", "Earth's rotation alone", "Wind"], 1, "The Moon's gravity is the main tidal force; the Sun modifies it (spring/neap tides).", "Geography", "Oceanography", 2),
  Q("The salinity of sea water is commonly around:", ["35 parts per thousand", "3.5 per thousand", "350 per thousand", "0.35%"], 0, "Average ocean salinity ≈ 35‰ (35 grams per litre).", "Geography", "Oceanography", 3),
  Q("Sargasso Sea is in the:", ["Indian Ocean", "North Atlantic Ocean", "South Pacific", "Arctic Ocean"], 1, "The Sargasso Sea is a calm region of the North Atlantic, famous for seaweed.", "Geography", "Oceanography", 3),
  Q("The Great Barrier Reef lies off the coast of:", ["Brazil", "Australia (Queensland)", "South Africa", "Japan"], 1, "The world's largest coral reef system is off north-east Australia.", "Geography", "World Geography", 2),
  Q("Which is the largest ocean by area?", ["Atlantic", "Indian", "Pacific", "Arctic"], 2, "The Pacific is the largest and deepest ocean.", "Geography", "World Geography", 1),

  /* ---------- General Science (+8) ---------- */
  Q("The speed of sound in air (at ~20°C) is about:", ["150 m/s", "343 m/s", "500 m/s", "1,000 m/s"], 1, "Sound travels ≈343 m/s in air; much faster in water (~1480 m/s) and steel.", "General Science", "Physics", 2),
  Q("Ultrasonic sound means frequency:", ["Below 20 Hz", "Above 20,000 Hz", "Exactly 20 Hz", "Only for music"], 1, "Above human hearing (>20 kHz) = ultrasound; below 20 Hz = infrasound.", "General Science", "Physics", 2),
  Q("A convex mirror is used as a vehicle's rear-view mirror because it:", ["Magnifies", "Gives wider field of view with erect image", "Inverts image", "Focuses light"], 1, "Convex mirrors give erect, diminished images and a wide view — safer for traffic.", "General Science", "Physics", 3),
  Q("The unit of frequency is:", ["Watt", "Hertz", "Joule", "Tesla"], 1, "Frequency is measured in Hertz (cycles per second).", "General Science", "Physics", 1),
  Q("Which colour of light bends most in a prism?", ["Red", "Violet", "Green", "Yellow"], 1, "Violet deviates most, red least — VIBGYOR spread in dispersion.", "General Science", "Physics", 2),
  Q("The human ear can hear roughly between:", ["2–200 Hz", "20 Hz–20,000 Hz", "200–2,00,000 Hz", "1–10 Hz"], 1, "The audible range is about 20 Hz to 20 kHz.", "General Science", "Physics", 2),
  Q("Total internal reflection is used in:", ["Plane mirror", "Optical fibres", "Convex lens camera only", "Periscope tubes"], 1, "Optical fibres carry light/internet signals by total internal reflection.", "General Science", "Physics", 3),
  Q("Decibel (dB) is a unit of:", ["Light intensity", "Sound level", "Speed", "Temperature"], 1, "Decibel measures sound intensity level.", "General Science", "Physics", 1),

  /* ---------- Computer Basics (+8) ---------- */
  Q("The internet was originally developed from:", ["ARPANET", "INTRANET", "TELNET only", "WWW"], 0, "The internet grew out of ARPANET (US defence research network); WWW came later (Tim Berners-Lee).", "Computer Basics", "Internet", 3),
  Q("'Wi-Fi' connects devices using:", ["Cables", "Radio waves", "Infrared only", "Bluetooth satellites"], 1, "Wi-Fi uses radio waves within a local area.", "Computer Basics", "Networking", 1),
  Q("Which is an input device used to read cheques in banks (MICR)?", ["Printer", "MICR reader", "Plotter", "Speaker"], 1, "MICR reads magnetic ink characters on bank cheques.", "Computer Basics", "Fundamentals", 3),
  Q("OneDrive and Google Drive are examples of:", ["Operating systems", "Cloud storage", "Antivirus", "Browsers"], 1, "They store files online ('in the cloud') for access from anywhere.", "Computer Basics", "Fundamentals", 1),
  Q("The shortcut to select all text/content is:", ["Ctrl + A", "Ctrl + S", "Ctrl + E", "Alt + A"], 0, "Ctrl+A = Select All.", "Computer Basics", "Shortcuts", 1),
  Q("'Malware' is a general name for:", ["Mail software", "Malicious software (virus, trojan etc.)", "Hardware", "Free apps"], 1, "Malware = harmful programs designed to damage or steal.", "Computer Basics", "Cyber Safety", 1),
  Q("Which device prints large maps and engineering drawings?", ["Dot matrix", "Plotter", "Scanner", "Joystick"], 1, "Plotters draw large-format technical designs.", "Computer Basics", "Fundamentals", 3),
  Q("A touchscreen works as:", ["Only input", "Both input and output", "Only output", "Storage"], 1, "It displays (output) and accepts touch (input).", "Computer Basics", "Fundamentals", 2),

  /* ---------- Child Pedagogy (TET) (+8) ---------- */
  Q("The 'father of Kindergarten' is:", ["Montessori", "Froebel", "Dewey", "Pestalozzi"], 1, "Friedrich Froebel founded the Kindergarten ('children's garden').", "Child Pedagogy (TET)", "Teacher Training", 2),
  Q("John Dewey is associated with:", ["Learning by doing / pragmatism in education", "Only rote learning", "Only exams", "Conditioning only"], 0, "Dewey championed experiential, activity-based education.", "Child Pedagogy (TET)", "Learning Theories", 2),
  Q("The Montessori method emphasises:", ["Lectures", "Self-directed activity with didactic materials", "Only group recitation", "Only homework"], 1, "Maria Montessori children learn through hands-on materials at their own pace.", "Child Pedagogy (TET)", "Teaching Methods", 2),
  Q("Summative assessment is conducted:", ["During teaching daily", "At the end of a term/course", "Before admission only", "Never"], 1, "Summative = end-of-period judgement (term exams); formative = during learning.", "Child Pedagogy (TET)", "Assessment", 1),
  Q("A 'blueprint' in test construction is:", ["Answer key colour", "Table of specifications (content × objectives)", "Question paper size", "Marks list"], 1, "A blueprint maps questions to topics and learning objectives before setting a paper.", "Child Pedagogy (TET)", "Assessment", 3),
  Q("Validity of a test means it:", ["Is easy", "Measures what it intends to measure", "Is lengthy", "Has only MCQs"], 1, "Validity = accuracy of purpose; reliability = consistency of results.", "Child Pedagogy (TET)", "Assessment", 3),
  Q("The most important quality of a primary teacher is:", ["Strictness", "Patience & love for children", "Loud voice", "Fast syllabus completion"], 1, "Young children learn best with patient, affectionate guidance.", "Child Pedagogy (TET)", "Teaching", 1),
  Q("'Activity-based learning' in WB primary schools was promoted under:", ["Only private schools", "Sarva Shiksha Abhiyan (SSA) era reforms", "University grants", "Sports policy"], 1, "SSA pushed activity-based, joyful learning in elementary schools.", "Child Pedagogy (TET)", "Education Policy", 3),

  /* ---------- Indian Economy (+8) ---------- */
  Q("Income tax in India is an example of:", ["Indirect tax", "Direct tax", "Customs duty", "Excise"], 1, "Direct tax is paid by the person on whom it is imposed (income tax); GST is indirect.", "Indian Economy", "Taxation", 1),
  Q("GST is an example of:", ["Direct tax", "Indirect tax", "Wealth tax", "Gift tax"], 1, "GST is collected through sellers but borne by consumers — an indirect tax.", "Indian Economy", "Taxation", 1),
  Q("The 'Laffer Curve' concept relates tax rate with:", ["Inflation", "Tax revenue", "Exports", "Population"], 1, "It suggests beyond a point, higher rates can reduce total revenue.", "Indian Economy", "Taxation", 3),
  Q("A 'bull market' means:", ["Falling share prices", "Rising share prices", "Closed market", "Only gold rising"], 1, "Bull = rising/optimistic market; bear = falling market.", "Indian Economy", "Markets", 1),
  Q("The term 'GDP' measures:", ["Only farm output", "Total value of final goods & services produced in a country in a year", "Government income", "Exports only"], 1, "GDP counts final production within the country's borders.", "Indian Economy", "Basics", 1),
  Q("Per capita income is:", ["Total income of government", "National income divided by population", "Income of capital city", "Average factory wage"], 1, "Per capita income = national income ÷ total population.", "Indian Economy", "Basics", 2),
  Q("'Mixed economy' means coexistence of:", ["Two currencies", "Public and private sectors", "Two governments", "Cash and card only"], 1, "India follows a mixed economy — state and private enterprise both operate.", "Indian Economy", "Basics", 1),
  Q("Disinvestment means:", ["Government buying PSU shares", "Government selling its stake in PSUs", "Closing all PSUs", "Printing money"], 1, "Disinvestment = selling government equity in public sector undertakings.", "Indian Economy", "PSU", 2),

  /* ---------- Bengali / বাংলা (+8) ---------- */
  Q("'কৃত্তিবাস ওঝা' কোন মহাকাব্যের বাংলা অনুবাদক হিসেবে বিখ্যাত?", ["মহাভারত", "রামায়ণ", "মেঘদূত", "গীতা"], 1, "কৃত্তিবাস ওঝা রামায়ণের বাংলা রূপান্তরের জন্য অমর।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'কাশীদাস' কোন গ্রন্থের সঙ্গে যুক্ত?", ["বাংলা মহাভারত", "রামায়ণ", "চর্যাপদ", "বৈষ্ণব পদাবলী"], 0, "Kashidash (Kashiram Das) বাংলা মহাভারতের রচয়িতা হিসেবে পরিচিত।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'মনসামঙ্গল' কাব্যের প্রধান দেবী:", ["দুর্গা", "মনসা", "লক্ষ্মী", "সরস্বতী"], 1, "মনসামঙ্গলে সাপের দেবী মনসা ও বণিক চাঁদ সওদাগরের কাহিনী।", "Bengali / বাংলা", "মঙ্গলকাব্য", 2),
  Q("'চণ্ডীমঙ্গল' কবি হিসেবে বিখ্যাত:", ["Mukundaram Chakrabarty", "Bharatchandra Ray", "Alaol", "Daulat Kazi"], 0, "Mukundaram Chakrabarty 'কবিকঙ্কণ' চণ্ডীমঙ্গলের কবি।", "Bengali / বাংলা", "মঙ্গলকাব্য", 3),
  Q("'অন্নদামঙ্গল' কার রচনা?", ["Bharatchandra Ray", "Ramprasad Sen", "Ishwar Gupta", "Rangalal Bandyopadhyay"], 0, "Bharatchandra Ray অন্নদামঙ্গল রচনা করেন (Nodiya রাজসভা)।", "Bengali / বাংলা", "মঙ্গলকাব্য", 3),
  Q("বাংলা নাটকের জনক হিসেবে অনেকেই মানেন:", ["দীনবন্ধু মিত্র", "Girish Chandra Ghosh", "Michael Madhusudan Dutt", "দ্বিজেন্দ্রলাল রায়"], 1, "Girish Chandra Ghoshকে বাংলা রঙ্গমঞ্চের জনক বলা হয়; দীনবন্ধু 'নীলদর্পণ'-এর নাট্যকার।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'নীলদর্পণ' নাটক কোন প্রেক্ষাপটে রচিত?", ["চা বাগান", "নীল চাষীদের উপর অত্যাচার", "জমিদারি উচ্ছেদ", "রেল ধর্মঘট"], 1, "দীনবন্ধু মিত্রের নীলদর্পণ (1860) নীলকর সাহেবদের অত্যাচার তুলে ধরে।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'সধবার একাদশী' কার প্রহসন?", ["দীনবন্ধু মিত্র", "Michael Madhusudan Dutt", "বঙ্কিমচন্দ্র", "রবীন্দ্রনাথ"], 0, "সধবার একাদশী দীনবন্ধু মিত্রের বিখ্যাত প্রহসন।", "Bengali / বাংলা", "সাহিত্য", 3),

  /* ---------- Hindi / हिन्दी (+8) ---------- */
  Q("'रामायण' का हिंदी में सरल अनुवाद/रूप से जुड़े संत कवि:", ["सूरदास", "तुलसीदास (रामचरितमानस)", "कबीर", "मीरा"], 1, "तुलसीदास ने रामकथा को अवधी में रामचरितमानस रूप दिया।", "Hindi / हिन्दी", "साहित्य", 1),
  Q("'मीराबाई' किस भक्ति धारा से जुड़ी हैं?", ["निर्गुण", "सगुण (कृष्ण भक्ति)", "नाथ", "सूफी"], 1, "Meera कृष्ण की सगुण भक्ति की प्रमुख कवयित्री हैं।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("'दिनकर' की प्रसिद्ध रचना है:", ["मधुशाला", "रश्मिरथी", "कामायनी", "साकेत"], 1, "रश्मिरथी रामधारी सिंह 'दिनकर' की वीर-रस प्रधान रचना है।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("'मैथिलीशरण गुप्त' की रचना है:", ["साकेत", "यशोधरा दोनों", "केवल साकेत", "उपरोक्त दोनों (साकेत व यशोधरा)"], 3, "गुप्त जी की प्रसिद्ध रचनाएँ साकेत और यशोधरा दोनों हैं।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'सुभद्रा कुमारी चौहान' की प्रसिद्ध कविता है:", ["झाँसी की रानी", "मधुशाला", "रश्मिरथी", "हल्दीघाटी"], 0, "'खूब लड़ी मर्दानी वह तो झाँसी वाली रानी थी' — Subhadra Kumari Chauhan।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("'आधुनिक हिंदी कविता के जनक' अक्सर किसे कहा जाता है?", ["भारतेन्दु हरिश्चंद्र", "महावीर प्रसाद द्विवेदी", "जयशंकर प्रसाद", "निराला"], 0, "भारतेन्दु को आधुनिक हिंदी साहित्य का प्रवर्तक/जनक माना जाता है।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'प्रेमचंद' का असली नाम था:", ["धनपत राय", "मुंशी सदासुखलाल", "नवाब राय केवल", "शिवरानी देवी"], 0, "प्रेमचंद का मूल नाम धनपत राय श्रीवास्तव था; प्रारंभ में 'नवाब राय' नाम से भी लिखा।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'होरी' किस उपन्यास का पात्र है?", ["गोदान", "गबन", "निर्मला", "सेवासदन"], 0, "होरी प्रेमचंद के 'गोदान' का केंद्रीय किसान पात्र है।", "Hindi / हिन्दी", "साहित्य", 2),
];
