/* Apexia · Content Batch 16 — STEP 41. 104 ORIGINAL explained questions
   (13 sections ×8): mensuration-CSA/counting, writ & court depth,
   atmosphere winds, light & sound numeric basics, file & OS depth,
   teaching aptitude scenarios, money & market economy. */
import type { BankQ } from "./questionbank";

const Q = (q: string, options: string[], answer: number, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ =>
  ({ q, options, answer, why, subject, topic, source: "Content Batch · Step 41", sourceType: "ORIGINAL", difficulty });

export const batch15Questions: BankQ[] = [
  /* ---------- Mathematics (+8) ---------- */
  Q("Curved surface area of a cylinder (r=7 cm, h=10 cm) is (π=22/7):", ["440 cm²", "308 cm²", "4400 cm²", "154 cm²"], 0, "CSA = 2πrh = 2×22/7×7×10 = 440 cm².", "Mathematics", "Mensuration", 2),
  Q("Total surface area of a cube of side 5 cm is:", ["125 cm²", "150 cm²", "100 cm²", "180 cm²"], 1, "TSA = 6a² = 6×25 = 150 cm².", "Mathematics", "Mensuration", 2),
  Q("Volume of a sphere of radius 3 cm (in π terms) is:", ["36π cm³", "27π cm³", "12π cm³", "48π cm³"], 0, "V = 4/3 πr³ = 4/3 π×27 = 36π cm³.", "Mathematics", "Mensuration", 3),
  Q("How many bricks (20×10×5 cm) fit in 1 m³ wall (ignoring mortar)?", ["1000", "500", "100", "2000"], 0, "Brick volume = 1000 cm³; 1 m³ = 10,00,000 cm³ → 1000 bricks.", "Mathematics", "Mensuration", 3),
  Q("If diagonal of square is 10 cm, its area is:", ["100 cm²", "50 cm²", "25 cm²", "70 cm²"], 1, "Area = d²/2 = 100/2 = 50 cm².", "Mathematics", "Mensuration", 3),
  Q("Perimeter of a semicircle of radius 7 cm (π=22/7) is:", ["36 cm", "22 cm", "44 cm", "29 cm"], 0, "πr + 2r = 22 + 14 = 36 cm.", "Mathematics", "Mensuration", 3),
  Q("A room 5 m × 4 m × 3 m needs painting of walls only. Wall area:", ["54 m²", "60 m²", "47 m²", "65 m²"], 0, "Walls = 2h(l+b) = 2×3×9 = 54 m².", "Mathematics", "Mensuration", 3),
  Q("Cost of fencing a 30 m × 20 m field at ₹15/m is:", ["₹1,500", "₹750", "₹3,000", "₹1,000"], 0, "Perimeter 100 m × ₹15 = ₹1,500.", "Mathematics", "Mensuration", 2),

  /* ---------- Reasoning (+8) ---------- */
  Q("If 'TEACHER' codes each letter +2, it becomes:", ["VGCEJGT", "UGBDJFS", "VGCEJGS", "TFBDIFS"], 0, "T→V E→G A→C C→E H→J E→G R→T.", "Reasoning", "Coding-Decoding", 2),
  Q("What is 25% of 25% of 400?", ["25", "100", "50", "16"], 0, "25% of 400 = 100; 25% of 100 = 25.", "Reasoning", "Arithmetic Logic", 2),
  Q("Five friends: P is older than Q, R older than P, S older than R. Youngest:", ["Q", "P", "R", "S"], 0, "Order S>R>P>Q — Q youngest.", "Reasoning", "Ranking", 2),
  Q("Next: 3, 9, 27, 81, ?", ["108", "243", "162", "200"], 1, "Multiply by 3 each time → 243.", "Reasoning", "Number Series", 1),
  Q("Doctor : Hospital :: Teacher : ?", ["Book", "School", "Student", "Class only room"], 1, "Workplace analogy: teacher works in a school.", "Reasoning", "Analogy", 1),
  Q("If a clock shows 3:00, angle between hands is:", ["90°", "60°", "75°", "120°"], 0, "Each hour = 30°; 3 hours apart = 90°.", "Reasoning", "Clock", 2),
  Q("How many times do clock hands overlap in 12 hours?", ["12", "11", "10", "24"], 1, "Hands meet 11 times in 12 hours (not 12 — classic trap).", "Reasoning", "Clock", 3),
  Q("Statement: 'All fruits are sweet. Mango is a fruit.' Conclusion:", ["Mango is sweet", "Some sweet are not fruits — not from statement", "All sweet are fruits", "None"], 0, "Universal + member gives sure conclusion: mango is sweet.", "Reasoning", "Syllogism", 2),

  /* ---------- English (+8) ---------- */
  Q("Fill in: He died ___ cancer. (standard key for disease cause)", ["from", "of", "with", "by the"], 1, "Die of a disease/hunger; die from wounds/effects (modern usage blurs, exam key prefers of).", "English", "Prepositions", 3),
  Q("Correct sentence:", ["Ten miles are a long distance.", "Ten miles is a long distance.", "Ten miles have been long.", "Ten mile is long."], 1, "Measured quantity as one unit takes singular verb.", "English", "Subject-Verb Agreement", 3),
  Q("Synonym of 'Danger' is:", ["Safety", "Peril", "Help", "Calm"], 1, "Peril = serious danger.", "English", "Synonyms", 2),
  Q("One word: 'A place where birds are kept' —", ["Apiary (bees)", "Aviary", "Aquarium", "Stable"], 1, "Aviary = birds; apiary = bees (classic pair).", "English", "One Word", 3),
  Q("Fill in: She has been waiting ___ two hours.", ["since", "for", "from", "till"], 1, "'For' + duration; 'since' + starting point.", "English", "Prepositions", 2),
  Q("Passive: 'They built a bridge.'", ["A bridge is built by them.", "A bridge was built by them.", "A bridge has building.", "Bridge built them."], 1, "Past simple → was/were + built.", "English", "Voice Change", 2),
  Q("Idiom: 'At the eleventh hour' means:", ["At 11 pm", "At the last moment", "Early", "Hourly"], 1, "It means just before it is too late.", "English", "Idioms", 2),
  Q("Antonym of 'Expand' is:", ["Extend", "Contract", "Enlarge", "Spread"], 1, "Expand ↔ contract.", "English", "Antonyms", 1),

  /* ---------- GK & WB Special (+8) ---------- */
  Q("Kolkata's 'Victoria Memorial' was built in memory of:", ["Queen Victoria", "Lord Curzon's wife", "King George V", "Queen Mary only"], 0, "White-marble memorial (1906–21) proposed by Lord Curzon for Queen Victoria.", "GK & WB Special", "WB GK", 2),
  Q("'Marble Palace' in Kolkata is known for:", ["Marble statues & art collection (Mullick family)", "Government offices", "Only a park", "Zoo"], 0, "Raja Rajendra Mullick's Marble Palace holds paintings & statues.", "GK & WB Special", "WB GK", 3),
  Q("The 'Indian Museum' (1814) in Kolkata is India's:", ["Newest museum", "Oldest & largest multipurpose museum", "Only science museum", "Smallest"], 1, "Founded 1814 — among the oldest museums in Asia.", "GK & WB Special", "WB GK", 2),
  Q("'Science City' Kolkata is famous as:", ["A university", "India's large science centre/museum complex", "Only a planetarium", "A lab"], 1, "Science City (1997) is a major interactive science centre.", "GK & WB Special", "WB GK", 3),
  Q("Birla Planetarium Kolkata (1963) was among:", ["Asia's early large planetariums", "World's smallest", "Only a library", "A cinema"], 0, "The Birla Planetarium (MP Birla) was a landmark of its era in Asia.", "GK & WB Special", "WB GK", 3),
  Q("'Eden Gardens' first Test match was played in:", ["1934 (India vs England)", "1950", "1911", "1987"], 0, "Eden hosted its first Test in Jan 1934 vs Douglas Jardine's England.", "GK & WB Special", "Sports", 3),
  Q("Kolkata's 'Maidan' is often called:", ["Only a market", "The lungs of Kolkata (vast urban green)", "A fort", "A river bank"], 1, "The huge Maidan green is Kolkata's breathing space.", "GK & WB Special", "WB GK", 2),
  Q("'Fort William' in Kolkata was rebuilt after 1756 near:", ["The Maidan/Hooghly bank (current site)", "Dum Dum", "Salt Lake", "Howrah station"], 0, "The present Fort William stands by the Hooghly near the Maidan.", "GK & WB Special", "History GK", 3),

  /* ---------- History (+8) ---------- */
  Q("The First World War period Home Rule demand peaked under:", ["1916 Leagues", "1919 Jallianwala only", "1905 Swadeshi only", "1942"], 0, "1916's twin Home Rule Leagues pressed Britain during WWI.", "History", "Modern India", 3),
  Q("The 'August Offer' (1940) promised:", ["Immediate independence", "Dominion status after war + expanded council", "Partition", "Only jobs"], 1, "Linlithgow's offer fell short of Congress demands.", "History", "Modern India", 3),
  Q("Cripps Mission (1942) is remembered for Gandhi's phrase:", ["'Post-dated cheque on a crashing bank'", "'Do or Die'", "'Swaraj in one year'", "'Black Act'"], 0, "Gandhi dismissed the dominion-after-war offer with that famous phrase.", "History", "Modern India", 3),
  Q("Individual Satyagraha (1940) first satyagrahi chosen by Gandhi was:", ["Vinoba Bhave", "Nehru (second)", "Patel", "Rajendra Prasad"], 0, "Vinoba Bhave went first; Nehru followed.", "History", "Modern India", 3),
  Q("The Quit India Resolution was passed at:", ["Bombay (Gowalia Tank, Aug 1942)", "Lahore", "Karachi", "Delhi"], 0, "8 Aug 1942, Bombay — 'Do or Die'.", "History", "Modern India", 2),
  Q("Azad Hind Fauj's famous slogan 'Delhi Chalo' is linked to:", ["Subhas Chandra Bose", "Rash Behari Bose (founder phase)", "Mohan Singh (first INA phase)", "Lakshmi Sahgal (Rani Jhansi Regiment)"], 0, "'Delhi Chalo' & 'You give me blood, I will give you freedom' — Netaji's calls.", "History", "Modern India", 2),
  Q("The Cabinet Mission (1946) proposed:", ["Immediate partition", "A united federal India with grouped provinces", "Only princely rule", "British stay"], 1, "It rejected a sovereign Pakistan, proposing a 3-tier federation (later unworkable).", "History", "Modern India", 3),
  Q("Mountbatten Plan (3 June 1947) led to:", ["Indian Independence Act 1947 & Partition", "Quit India", "Simon report", "Dyarchy"], 0, "Two dominions — India & Pakistan — from 15 Aug 1947 (Pakistan 14 Aug).", "History", "Modern India", 2),

  /* ---------- Indian Polity (+8) ---------- */
  Q("Habeas Corpus writ orders:", ["Produce the person/body before court", "Stop a lower court", "Remove an officer", "Fill a vacancy"], 0, "'You shall have the body' — protects personal liberty from illegal detention.", "Indian Polity", "Judiciary", 2),
  Q("Mandamus writ is issued to:", ["A public authority to do its duty", "A private party always", "Arrest a person", "Stop elections"], 0, "'We command' — courts direct officials to perform legal duties.", "Indian Polity", "Judiciary", 3),
  Q("Certiorari writ does:", ["Transfers/quashes a lower court/tribunal order", "Arrests accused", "Appoints judge", "Collects tax"], 0, "Higher court quashes decisions made beyond jurisdiction/with legal error.", "Indian Polity", "Judiciary", 3),
  Q("Quo Warranto questions:", ["'By what authority' a person holds a public office", "Tax dues", "Election date", "Court fees"], 0, "It challenges illegal occupation of public office.", "Indian Polity", "Judiciary", 3),
  Q("Prohibition writ is issued by:", ["Lower to higher court", "Higher court stopping lower court from exceeding jurisdiction", "Police", "President"], 1, "Prohibition acts before/at decision stage; certiorari after.", "Indian Polity", "Judiciary", 3),
  Q("The Supreme Court's original jurisdiction covers:", ["All crimes", "Inter-state/Centre-State disputes (Art 131)", "Only appeals", "Municipal tax"], 1, "Art 131: federal disputes go straight to the Supreme Court.", "Indian Polity", "Judiciary", 3),
  Q("Judges of the Supreme Court retire at age:", ["62", "65", "60", "68"], 1, "SC judges retire at 65; High Court judges at 62.", "Indian Polity", "Judiciary", 2),
  Q("The collegium system is used for:", ["Bank appointments", "Appointment of higher judiciary judges", "PSC members", "Governors"], 1, "Judges appoint judges via collegium (SC-evolved system).", "Indian Polity", "Judiciary", 3),

  /* ---------- Geography (+8) ---------- */
  Q("Trade winds blow mainly between:", ["Equator & ~30° latitudes", "Poles", "60–90°", "Only over land"], 0, "Tropical easterlies (NE/SE trades) drove sailing trade routes.", "Geography", "Climate", 3),
  Q("'Doldrums' is the calm belt near:", ["Poles", "Equator (ITCZ)", "30° N", "60° S"], 1, "Low-pressure equatorial belt with light winds (sailors feared it).", "Geography", "Climate", 3),
  Q("Monsoon winds are basically:", ["Permanent winds", "Seasonal reversal of winds", "Local breezes only", "Ocean currents"], 1, "Land-sea heating contrast reverses wind direction by season.", "Geography", "Climate", 2),
  Q("Land breeze blows:", ["Day: land→sea false", "Night: land to sea", "Night: sea to land", "Always sea to land"], 1, "Land cools faster at night → air moves land→sea; sea breeze is daytime reverse.", "Geography", "Climate", 2),
  Q("'Loo' is:", ["Cold Himalayan wind", "Hot dry summer wind of north Indian plains", "Sea breeze", "Monsoon rain"], 1, "The loo scorches May-June afternoons (heat-stroke risk).", "Geography", "Climate", 1),
  Q("Western disturbances bring winter rain to north India from:", ["Bay of Bengal", "Mediterranean-origin cyclonic systems", "Pacific typhoons", "Local lakes"], 1, "They travel from the Mediterranean/West Asia ('mahawat' rain for rabi).", "Geography", "Climate", 3),
  Q("Rainfall in India is mainly orographic/relief along:", ["Western Ghats windward side", "Thar", "Ladakh", "Kutch"], 0, "Moist winds rise over the Ghats → heavy windward rain, leeward rain-shadow.", "Geography", "Climate", 2),
  Q("The 'break in monsoon' occurs when:", ["Rain stops forever", "Rainfall pauses over plains while trough shifts to foothills", "Winter begins", "Cyclone hits"], 1, "Monsoon trough moving to Himalayan foothills dries the plains temporarily.", "Geography", "Climate", 3),

  /* ---------- General Science (+8) ---------- */
  Q("Speed of light in vacuum is about:", ["3×10⁸ m/s", "340 m/s", "3×10⁶ m/s", "1500 m/s"], 0, "c ≈ 3 lakh km per second — fastest known speed.", "General Science", "Physics", 2),
  Q("Which colour of light bends most in a prism?", ["Red", "Violet", "Green", "Yellow"], 1, "Violet deviates most, red least (rainbow order VIBGYOR).", "General Science", "Physics", 3),
  Q("A convex lens is used to correct:", ["Myopia", "Hypermetropia (long sight)", "Colour blindness", "Astigmatism only cylinder"], 1, "Long sight needs converging (convex) lens; myopia needs concave.", "General Science", "Physics", 2),
  Q("The sky appears blue due to:", ["Reflection of sea", "Scattering of blue light by air particles", "Blue gases", "Sun colour"], 1, "Rayleigh scattering spreads short (blue) wavelengths most.", "General Science", "Physics", 2),
  Q("Sound cannot travel through:", ["Water", "Vacuum", "Steel", "Air"], 1, "Sound needs a material medium — silence in vacuum.", "General Science", "Physics", 1),
  Q("Echo is due to:", ["Refraction", "Reflection of sound", "Diffraction only", "Absorption"], 1, "Sound bouncing off a distant surface returns as echo (min ~17 m).", "General Science", "Physics", 2),
  Q("Ultrasound frequency is above:", ["20 Hz", "20,000 Hz", "200 Hz", "2 Hz"], 1, "Above human hearing (>20 kHz) — used in sonography & SONAR.", "General Science", "Physics", 3),
  Q("Pitch of sound depends on:", ["Amplitude", "Frequency", "Speed only", "Echo"], 1, "Higher frequency = higher pitch; loudness depends on amplitude.", "General Science", "Physics", 2),

  /* ---------- Computer Basics (+8) ---------- */
  Q("'RAM' loses its data when:", ["Saved", "Power is switched off (volatile)", "Copied", "Printed"], 1, "RAM is temporary working memory; ROM/ storage retain data.", "Computer Basics", "Memory", 2),
  Q("Which is fastest storage typically?", ["HDD", "SSD", "DVD", "Floppy"], 1, "Solid State Drives beat spinning hard disks in speed.", "Computer Basics", "Memory", 2),
  Q("'Booting' means:", ["Deleting files", "Starting up the computer/OS loading", "Virus attack", "Shutting down"], 1, "Boot = power-on loading of the operating system.", "Computer Basics", "Fundamentals", 2),
  Q("A 'driver' in computing is software that:", ["Drives a car sim only", "Lets OS communicate with hardware (printer etc.)", "Cleans virus", "Types letters"], 1, "Device drivers translate between OS and hardware.", "Computer Basics", "Software", 3),
  Q("'Formatting' a drive does what?", ["Repairs screen", "Erases/prepares file system (data lost)", "Speeds internet", "Adds memory"], 1, "Format wipes & rebuilds the storage structure — backup first!", "Computer Basics", "Fundamentals", 3),
  Q("The 'Recycle Bin' holds:", ["Permanent backups", "Deleted files (until emptied/restored)", "Virus only", "System files"], 1, "Files sit there for recovery until you empty it.", "Computer Basics", "Software", 1),
  Q("'Shortcut' icon with a small arrow is:", ["The real file", "A link pointing to a file/program", "A virus sign", "A folder"], 1, "Deleting a shortcut does not delete the original.", "Computer Basics", "Software", 2),
  Q("To select all items, shortcut is:", ["Ctrl+A", "Ctrl+S", "Alt+F4", "Ctrl+P"], 0, "Ctrl+A = All; Ctrl+S save, Ctrl+P print, Alt+F4 close.", "Computer Basics", "Fundamentals", 1),

  /* ---------- Child Pedagogy (TET) (+8) ---------- */
  Q("A teacher notices a child is repeatedly tired & unfocused. Best first step:", ["Punish daily", "Talk kindly, check health/home factors, inform parents", "Ignore forever", "Fail the child"], 1, "Care first: learning problems often have health/emotional roots.", "Child Pedagogy (TET)", "Classroom", 1),
  Q("For first-generation learners, most helpful is:", ["Only English scolding", "Connecting lessons to their home experience & language support", "Extra fees", "Skipping basics"], 1, "Bridge from the known (home) to the unknown (school).", "Child Pedagogy (TET)", "Inclusive Education", 2),
  Q("'Multi-grade teaching' challenge appears when:", ["One teacher handles several classes together (small schools)", "Too many teachers", "Only online", "Big auditorium"], 0, "Common in small rural schools — group by level, peer help works.", "Child Pedagogy (TET)", "Teaching Methods", 3),
  Q("Peer tutoring helps because:", ["Teacher absent", "Children explain in child-friendly language & both learn", "Marks increase only", "It replaces teacher"], 1, "Tutor consolidates own learning; tutee gets patient help.", "Child Pedagogy (TET)", "Teaching Methods", 2),
  Q("A good question paper balances:", ["Only hard questions", "Easy-average-difficult spread & syllabus coverage", "Only MCQs guessable", "Handwriting marks"], 1, "Blueprint-based papers are fair & valid.", "Child Pedagogy (TET)", "Assessment", 2),
  Q("'Activity-based learning' in primary classes means:", ["Only games no learning", "Learning by doing, playing & exploring with purpose", "Copying notes", "Silent sitting"], 1, "Purposeful activity makes concepts stick for young minds.", "Child Pedagogy (TET)", "Teaching Methods", 1),
  Q("Story-telling in class primarily develops:", ["Only memory of dates", "Language, imagination & values together", "Handwriting", "Silence"], 1, "Stories build vocabulary, empathy & moral sense.", "Child Pedagogy (TET)", "Teaching Methods", 1),
  Q("Remedial teaching is for:", ["Toppers only", "Learners who fell behind — reteach differently", "Punishment", "New admission"], 1, "Diagnose the gap, reteach with new methods, re-check.", "Child Pedagogy (TET)", "Assessment", 2),

  /* ---------- Indian Economy (+8) ---------- */
  Q("'Repo rate cut' by RBI generally aims to:", ["Slow loans", "Encourage borrowing & growth", "Raise prices", "Ban credit"], 1, "Cheaper bank funding → cheaper loans → more activity.", "Indian Economy", "Banking", 3),
  Q("Share market index 'Sensex' belongs to:", ["NSE", "BSE (30 companies)", "RBI", "SEBI itself"], 1, "Sensex = Bombay Stock Exchange's 30-share index; Nifty 50 is NSE's.", "Indian Economy", "Markets", 2),
  Q("'Nifty 50' tracks:", ["50 gold firms", "NSE's 50 large companies", "50 banks only", "50 PSUs"], 1, "Nifty is the National Stock Exchange benchmark.", "Indian Economy", "Markets", 2),
  Q("SEBI's main role is to:", ["Print currency", "Regulate securities markets & protect investors", "Fix MSP", "Run banks"], 1, "SEBI (1992 statutory) guards investors from fraud.", "Indian Economy", "Markets", 2),
  Q("A 'share' represents:", ["Loan to company", "Part ownership in a company", "Company's debt", "Government bond"], 1, "Shareholders own a slice; dividends come from profits.", "Indian Economy", "Markets", 2),
  Q("'Mutual fund' means:", ["Only bank FD", "Pool of many investors' money invested professionally", "Chit fund legal name", "Insurance only"], 1, "AMCs invest pooled money in shares/bonds (market risks apply).", "Indian Economy", "Markets", 3),
  Q("Small savings schemes (PPF, NSC) interest is set by:", ["SEBI", "Government (Finance Ministry)", "BSE", "Banks freely"], 1, "The government notifies small-savings rates periodically.", "Indian Economy", "Banking", 3),
  Q("PPF (Public Provident Fund) is popular for:", ["Daily trading", "Long-term safe saving with tax benefits", "Instant loans", "Gold storage"], 1, "15-year government-backed saving (extendable in blocks).", "Indian Economy", "Banking", 3),

  /* ---------- Bengali / বাংলা (+8) ---------- */
  Q("'ছিন্নপত্র' কার পত্রসংকলন?", ["Rabindranath Tagore", "বঙ্কিমচন্দ্র", "শরৎচন্দ্র", "নজরুল"], 0, "শিলাইদহ-পর্বে লেখা Rabindranath-এর পত্রাবলি 'ছিন্নপত্র'।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'বলাকা' ও 'পুনশ্চ' কার কাব্য?", ["Rabindranath Tagore", "জীবনানন্দ", "নজরুল", "শক্তি"], 0, "পরিণত Rabindranath-এর কাব্যগ্রন্থ 'বলাকা' (1916) ও 'পুনশ্চ'।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'সহজ পাঠ' কার লেখা (শিশুপাঠ)?", ["Rabindranath Tagore", "যোগীন্দ্রনাথ", "মদনমোহন তর্কালঙ্কার", "ঈশ্বরচন্দ্র"], 0, "Rabindranath-এর 'সহজ পাঠ' শিশুদের বর্ণপরিচয়ের প্রিয় বই।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'বর্ণপরিচয়' (1855) কার সৃষ্টি?", ["Ishwar Chandra Vidyasagar", "মদনমোহন", "রামমোহন", "বঙ্কিম"], 0, "Vidyasagar-এর 'বর্ণপরিচয়' বাংলা শেখার ভিত্তি।", "Bengali / বাংলা", "সাহিত্য", 1),
  Q("'শিশুশিক্ষা' গ্রন্থের লেখক:", ["মদনমোহন তর্কালঙ্কার", "Vidyasagar", "দীনেশচন্দ্র সেন", "রামনারায়ণ"], 0, "মদনমোহন তর্কালঙ্কারের 'শিশুশিক্ষা' (1849) প্রাচীন শিশুপাঠ।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'কথামালা' ও 'হিতোপদেশ' বাংলা শিক্ষায় এসেছে কোন ঐতিহ্যে?", ["সংস্কৃত পশুকথা/নীতিকথা অনুবাদ ঐতিহ্য", "ইংরেজি নাটক", "ফারসি দাস্তান শুধু", "লোকগান"], 0, "পঞ্চতন্ত্র-হিতোপদেশের নীতিগল্প বাংলায় অনূদিত হয়ে পাঠ্য হয়।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'পথের পাঁচালী' চলচ্চিত্রের পরিচালক:", ["Satyajit Ray", "ঋত্বিক ঘটক", "মৃণাল সেন", "তপন সিংহ"], 0, "1955 সালে Ray-এর প্রথম ছবি 'পথের পাঁচালী' বিশ্বজয়ী।", "Bengali / বাংলা", "সংস্কৃতি", 1),
  Q("'অপুর সংসার' ত্রয়ীর শেষ ছবি; প্রথমটি:", ["পথের পাঁচালী", "অপরাজিত (দ্বিতীয়)", "চারুলতা", "জলসাঘর"], 0, "অপু-ত্রয়ী: পথের পাঁচালী → অপরাজিত → অপুর সংসার।", "Bengali / বাংলা", "সংস্কৃতি", 2),

  /* ---------- Hindi / हिन्दी (+8) ---------- */
  Q("'त्यागपत्र' उपन्यास के लेखक:", ["जैनेंद्र कुमार", "अज्ञेय", "यशपाल", "प्रेमचंद"], 0, "जैनेंद्र का 'त्यागपत्र' मनोवैज्ञानिक उपन्यास है।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'परख' व 'सुनीता' किसके उपन्यास हैं?", ["जैनेंद्र कुमार", "इलाचंद्र जोशी", "भगवतीचरण वर्मा", "उपेंद्रनाथ अश्क"], 0, "जैनेंद्र कुमार हिंदी मनोवैज्ञानिक उपन्यास के प्रवर्तक माने जाते हैं।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'चित्रलेखा' उपन्यास के लेखक:", ["भगवतीचरण वर्मा", "जैनेंद्र", "यशपाल", "वृंदावनलाल वर्मा"], 0, "भगवतीचरण वर्मा की 'चित्रलेखा' पाप-पुण्य पर प्रसिद्ध उपन्यास है।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'झाँसी की रानी लक्ष्मीबाई' पर उपन्यास लिखने वाले:", ["वृंदावनलाल वर्मा", "भगवतीचरण वर्मा", "चतुरसेन शास्त्री", "रांगेय राघव"], 0, "वृंदावनलाल वर्मा के ऐतिहासिक उपन्यास: झाँसी की रानी, मृगनयनी।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'मृगनयनी' किस विधा की रचना है?", ["ऐतिहासिक उपन्यास", "काव्य", "नाटक", "आत्मकथा"], 0, "वृंदावनलाल वर्मा का ग्वालियर-आधारित ऐतिहासिक उपन्यास।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'वैदेही वनवास' काव्य के रचयिता:", ["अयोध्या सिंह उपाध्याय 'हरिऔध'", "मैथिलीशरण गुप्त", "सियारामशरण गुप्त", "रामनरेश त्रिपाठी"], 0, "हरिऔध (प्रियप्रवास प्रसिद्ध) ने 'वैदेही वनवास' लिखा।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'प्रियप्रवास' (1914) को माना जाता है:", ["खड़ी बोली का प्रथम महाकाव्य", "प्रथम उपन्यास", "प्रथम नाटक", "छायावाद का अंत"], 0, "हरिऔध का 'प्रियप्रवास' खड़ी बोली का पहला महाकाव्य कहलाता है।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'पथिक' व 'मिलन' काव्य के कवि:", ["रामनरेश त्रिपाठी", "हरिऔध", "माखनलाल चतुर्वेदी", "बालकृष्ण शर्मा 'नवीन'"], 0, "रामनरेश त्रिपाठी की रचनाएँ: पथिक, मिलन, स्वप्न।", "Hindi / हिन्दी", "साहित्य", 3),
];
