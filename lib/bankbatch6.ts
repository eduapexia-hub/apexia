/* Apexia · Content Batch 7 — STEP 25. 104 ORIGINAL explained questions
   (13 sections ×8), new areas: mensuration, algebra, anaemia-level science,
   light/electricity, fundamental duties depth, music/instruments GK.
   Arithmetic & facts re-verified at authoring. Beginner-proof explanations. */
import type { BankQ } from "./questionbank";

const Q = (q: string, options: string[], answer: number, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ =>
  ({ q, options, answer, why, subject, topic, source: "Content Batch · Step 25", sourceType: "ORIGINAL", difficulty });

export const batch6Questions: BankQ[] = [
  /* ---------- Mathematics (+8) ---------- */
  Q("The area of a square whose perimeter is 40 cm is:", ["100 cm²", "160 cm²", "40 cm²", "200 cm²"], 0, "Side = 40÷4 = 10 cm. Area = 10×10 = 100 cm².", "Mathematics", "Mensuration", 2),
  Q("A rectangle's length is 12 cm and breadth 5 cm. Its diagonal is:", ["13 cm", "17 cm", "15 cm", "11 cm"], 0, "Diagonal = √(12²+5²) = √169 = 13 cm (5-12-13 triple).", "Mathematics", "Mensuration", 2),
  Q("If x + 1/x = 5, then x² + 1/x² equals:", ["25", "23", "27", "20"], 1, "Square both sides: x² + 2 + 1/x² = 25 → x² + 1/x² = 23.", "Mathematics", "Algebra", 3),
  Q("The sum of first 20 natural numbers is:", ["190", "200", "210", "220"], 2, "n(n+1)/2 = 20×21/2 = 210.", "Mathematics", "Number System", 2),
  Q("A cylinder's volume (r=7 cm, h=10 cm) is (π=22/7):", ["1540 cm³", "154 cm³", "440 cm³", "2200 cm³"], 0, "πr²h = 22/7 × 49 × 10 = 1540 cm³.", "Mathematics", "Mensuration", 3),
  Q("Two numbers are in ratio 3:4 and their LCM is 48. The numbers are:", ["9, 12", "12, 16", "15, 20", "6, 8"], 1, "Numbers 3k, 4k; LCM = 12k = 48 → k=4 → 12 and 16.", "Mathematics", "HCF-LCM", 3),
  Q("The selling price of an article is ₹552 and profit is 15%. Cost price is:", ["₹480", "₹469", "₹500", "₹520"], 0, "CP = 552 × 100/115 = ₹480.", "Mathematics", "Profit & Loss", 2),
  Q("How many seconds are there in 2.5 hours?", ["7,200", "9,000", "8,100", "5,400"], 1, "2.5 × 60 × 60 = 9,000 seconds.", "Mathematics", "Units", 1),

  /* ---------- Reasoning (+8) ---------- */
  Q("Analogy: Book : Pages :: Wall : ?", ["Bricks", "Cement", "Roof", "Paint"], 0, "A book is made of pages; a wall is made of bricks.", "Reasoning", "Analogy", 1),
  Q("Analogy: Doctor : Hospital :: Teacher : ?", ["Student", "School", "Book", "Class"], 1, "Workplace relation: doctor works in hospital, teacher in school.", "Reasoning", "Analogy", 1),
  Q("If CAT is coded as FDW (+3 shift), MANGO is coded as:", ["PDQJR", "OCPIQ", "PDQIR", "NBHOP"], 0, "Each letter +3: M→P, A→D, N→Q, G→J, O→R → PDQJR.", "Reasoning", "Coding-Decoding", 2),
  Q("Find the next: 3, 9, 27, 81, ?", ["162", "243", "324", "108"], 1, "×3 each time: 81×3 = 243.", "Reasoning", "Number Series", 1),
  Q("Which word CANNOT be formed from the letters of 'CELEBRATION'?", ["CREATE", "BRACE", "ACTION", "CELEBRATE"], 3, "CELEBRATION has E only twice, but CELEBRATE needs E three times. The other three words fit its letters.", "Reasoning", "Word Formation", 3),
  Q("A is taller than B. C is shorter than B. D is taller than A. The shortest is:", ["A", "B", "C", "D"], 2, "Order: D > A > B > C. Shortest = C.", "Reasoning", "Comparison", 1),
  Q("If today is Wednesday, after 100 days it will be:", ["Thursday", "Friday", "Saturday", "Tuesday"], 1, "100 ÷ 7 = 14 weeks + 2 days. Wednesday + 2 = Friday.", "Reasoning", "Calendar", 2),
  Q("Mirror image of 'b' (lowercase) looks like:", ["d", "q", "p", "b itself"], 0, "In a mirror, left-right flips: b → d. (p flips to q.)", "Reasoning", "Mirror Image", 2),

  /* ---------- English (+8) ---------- */
  Q("Choose: 'The committee ___ divided in its opinion.' (as members separately)", ["is", "was", "were", "has"], 2, "When a collective noun acts as separate members, use a plural verb: were divided.", "English", "Subject-Verb Agreement", 3),
  Q("Fill in: She is good ___ mathematics.", ["in", "at", "for", "with"], 1, "Fixed phrase: good at (a subject/skill).", "English", "Prepositions", 1),
  Q("One word: 'That which cannot be read' —", ["Illegal", "Illegible", "Unread", "Invisible"], 1, "Illegible = handwriting that cannot be read. (Illegal = against law.)", "English", "One Word", 2),
  Q("Change to indirect speech: He said, 'I will come tomorrow.'", ["He said that he will come tomorrow.", "He said that he would come the next day.", "He said that he would come tomorrow.", "He says he will come the next day."], 1, "Will → would, tomorrow → the next day, in reported speech.", "English", "Narration", 2),
  Q("Find the correctly punctuated sentence:", ["Its a nice day, isn't it?", "It's a nice day, isn't it?", "Its a nice day isnt it", "It's a nice day isn't it?"], 1, "It's = it is (apostrophe for contraction); its = belonging to it.", "English", "Punctuation", 2),
  Q("Superlative of 'bad' is:", ["Baddest", "Worse", "Worst", "Most bad"], 2, "Bad → worse → worst (irregular comparison).", "English", "Grammar", 1),
  Q("Idiom: 'A blessing in disguise' means:", ["A hidden curse", "A hidden benefit", "A religious event", "A disguised man"], 1, "Something that seems bad but turns out good.", "English", "Idioms", 1),
  Q("Choose the sentence with correct adjective order:", ["A beautiful old Indian wooden temple", "A wooden old beautiful Indian temple", "An Indian beautiful wooden old temple", "A old beautiful wooden Indian temple"], 0, "Order: opinion (beautiful) → age (old) → origin (Indian) → material (wooden).", "English", "Grammar", 3),

  /* ---------- GK & WB Special (+8) ---------- */
  Q("The 'Gitanjali' Nobel Prize made Tagore the first non-European Literature laureate in:", ["1901", "1913", "1921", "1931"], 1, "Tagore won the Nobel Prize in Literature in 1913 for Gitanjali.", "GK & WB Special", "Awards", 1),
  Q("Kolkata's Victoria Memorial was opened to the public in:", ["1906", "1911", "1921", "1947"], 2, "Construction 1906–1921; opened in 1921. Proposed by Lord Curzon.", "GK & WB Special", "WB Places", 3),
  Q("Which district is called the 'Gateway of North-East India' region's main Bengal hub (Siliguri corridor)?", ["Jalpaiguri", "Darjeeling (Siliguri)", "Cooch Behar", "Malda"], 1, "Siliguri (Darjeeling district plains) guards the narrow corridor to the North-East.", "GK & WB Special", "WB Geography", 2),
  Q("The famous 'Baul' music tradition is most associated with which region?", ["Darjeeling hills", "Birbhum (Kenduli, Joydeb)", "Sundarbans", "Purulia"], 1, "Birbhum's Joydeb-Kenduli is the heartland of Baul; Poush Mela is at Shantiniketan.", "GK & WB Special", "WB Culture", 3),
  Q("Murshidabad was the capital of Bengal under:", ["The Palas", "The Nawabs (Murshid Quli Khan onwards)", "The British directly from 1757", "The Marathas"], 1, "Murshid Quli Khan shifted the capital to Murshidabad (named after him) in the early 1700s.", "GK & WB Special", "WB History", 2),
  Q("India's first railway in the east ran in 1854 from Howrah to:", ["Hooghly (Chinsurah side)", "Burdwan", "Serampore", "Bandel"], 0, "The first eastern train ran Howrah to Hooghly in August 1854.", "GK & WB Special", "WB History", 3),
  Q("Which WB city is famous as the 'City of Palaces' historically?", ["Kolkata", "Murshidabad", "Darjeeling", "Siliguri"], 0, "Kolkata was called the City of Palaces for its grand colonial-era mansions.", "GK & WB Special", "WB Places", 1),
  Q("Ramakrishna Math & Mission headquarters is at:", ["Dakshineswar", "Belur (Howrah)", "Kolkata (Bagbazar)", "Nabadwip"], 1, "Belur Math, founded by Swami Vivekananda, is the headquarters.", "GK & WB Special", "WB Places", 2),

  /* ---------- History (+8) ---------- */
  Q("The Gupta era (Gupta Samvat) is generally dated from the accession of:", ["Samudragupta", "Chandragupta I", "Chandragupta II", "Skandagupta"], 1, "Chandragupta I's accession (c. 319–20 CE) marks the start of the Gupta era; Samudragupta expanded the empire after him.", "History", "Ancient India", 3),
  Q("The famous iron pillar near Qutub Minar (rust-resistant) belongs to which period?", ["Mauryan", "Gupta", "Mughal", "Sultanate"], 1, "The Mehrauli iron pillar is associated with the Gupta age (Chandra).", "History", "Ancient India", 3),
  Q("The Chola dynasty was strongest in:", ["North India", "Tamil country (South)", "Bengal", "Kashmir"], 1, "The imperial Cholas ruled the Tamil country with a famous navy.", "History", "Ancient India", 1),
  Q("The Battle of Khanwa (1527) was fought between Babur and:", ["Ibrahim Lodi", "Rana Sanga", "Medini Rai", "Sher Shah"], 1, "At Khanwa, Babur defeated Rana Sanga of Mewar.", "History", "Medieval India", 2),
  Q("Who wrote 'Ain-i-Akbari'?", ["Akbar", "Abul Fazl", "Faizi", "Badauni"], 1, "Abul Fazl wrote Ain-i-Akbari (part of Akbarnama).", "History", "Medieval India", 2),
  Q("The 'Sulh-i-Kul' (peace with all) policy is associated with:", ["Aurangzeb", "Akbar", "Shah Jahan", "Humayun"], 1, "Akbar's Sulh-i-Kul promoted tolerance across religions.", "History", "Medieval India", 2),
  Q("Vasco da Gama reached Calicut in:", ["1492", "1498", "1502", "1510"], 1, "Vasco da Gama landed at Calicut (Kerala) in 1498, opening the sea route from Europe.", "History", "Modern India", 1),
  Q("The Dual Government (Diwani) in Bengal began after which event year?", ["1757", "1765", "1772", "1784"], 1, "After the Treaty of Allahabad (1765), the Company got Diwani rights; dual government followed.", "History", "Modern India", 2),

  /* ---------- Indian Polity (+8) ---------- */
  Q("Fundamental Duties were added on the recommendation of which committee?", ["Sarkaria", "Swaran Singh Committee", "Balwant Rai Mehta", "Ashok Mehta"], 1, "Swaran Singh Committee (1976) led to Part IV-A via the 42nd Amendment.", "Indian Polity", "Constitution", 3),
  Q("Originally, the Constitution had how many Schedules?", ["8", "10", "12", "9"], 0, "Originally 8 Schedules; now 12.", "Indian Polity", "Schedules", 2),
  Q("The President of India is elected by an electoral college consisting of:", ["All MPs and MLAs", "Elected MPs and elected MLAs", "Only MPs", "MPs, MLAs and MLCs"], 1, "Elected members of Parliament and of State Legislative Assemblies (plus Delhi/Puducherry assemblies).", "Indian Polity", "Constitution", 3),
  Q("Which Article gives the right to move the Supreme Court directly for Fundamental Rights?", ["Article 226", "Article 32", "Article 19", "Article 21"], 1, "Article 32 (to SC); Article 226 is the High Courts' wider writ power.", "Indian Polity", "Judiciary", 2),
  Q("The Governor of a state is appointed by:", ["Chief Minister", "President", "Prime Minister", "State Assembly"], 1, "The Governor is appointed by the President (Article 155).", "Indian Polity", "State Government", 1),
  Q("'Secular' in the Indian context means:", ["State has its own religion", "Equal respect/treatment for all religions", "Ban on religion", "Only majority religion is respected"], 1, "Indian secularism = sarva dharma sama bhava — equal treatment of all religions.", "Indian Polity", "Constitution", 2),
  Q("The minimum voting age in India (since the 61st Amendment) is:", ["21 years", "18 years", "19 years", "20 years"], 1, "The 61st Amendment (1988) lowered voting age from 21 to 18.", "Indian Polity", "Amendments", 2),
  Q("Which body decides whether a bill is a Money Bill?", ["President", "Speaker of Lok Sabha", "Finance Minister", "Supreme Court"], 1, "The Speaker's decision on Money Bill status is final (Article 110).", "Indian Polity", "Parliament", 3),

  /* ---------- Geography (+8) ---------- */
  Q("The Sun rises first in India (among these states) in:", ["Gujarat", "Arunachal Pradesh", "West Bengal", "Assam"], 1, "Arunachal Pradesh is India's easternmost state — sunrise is ~2 hours earlier than Gujarat.", "Geography", "Indian Geography", 1),
  Q("The Deccan Plateau is largely made of:", ["Sandstone", "Basalt (lava rock)", "Marble", "Granite only"], 1, "The north-west Deccan is basalt from ancient volcanic lava flows (Deccan Traps).", "Geography", "Physical Geography", 2),
  Q("Which strait separates India and Sri Lanka?", ["Malacca Strait", "Palk Strait", "Bering Strait", "Hormuz"], 1, "Palk Strait lies between Tamil Nadu and Sri Lanka.", "Geography", "Indian Geography", 1),
  Q("The largest state of India by area is:", ["Madhya Pradesh", "Maharashtra", "Rajasthan", "Uttar Pradesh"], 2, "Rajasthan is the largest state by area; UP is largest by population.", "Geography", "Indian Geography", 1),
  Q("Jog Falls (Gersoppa) is on which river?", ["Kaveri", "Sharavati", "Krishna", "Tungabhadra"], 1, "Jog Falls is formed by the Sharavati river in Karnataka.", "Geography", "Rivers", 3),
  Q("The main cause of seasons on Earth is:", ["Distance from Sun changing", "Tilt of Earth's axis", "Moon's gravity", "Ocean currents"], 1, "Earth's axial tilt (23½°) as it revolves causes seasons — not distance.", "Geography", "Physical Geography", 2),
  Q("Lines joining places with the same temperature are:", ["Isobars", "Isohyets", "Isotherms", "Isobaths"], 2, "Isotherm = equal temperature; isobar = pressure; isohyet = rainfall.", "Geography", "Map Terms", 2),
  Q("Kolkata's climate is mainly:", ["Desert", "Tropical wet-dry (monsoon)", "Mediterranean", "Tundra"], 1, "Kolkata has a tropical wet-and-dry monsoon climate (Aw type).", "Geography", "Climate", 2),

  /* ---------- General Science (+8) ---------- */
  Q("The image formed by a plane mirror is:", ["Real and inverted", "Virtual and erect, same size", "Smaller", "Magnified"], 1, "Plane mirror: virtual, erect, same size, laterally inverted.", "General Science", "Physics", 2),
  Q("Electric current is measured by:", ["Voltmeter", "Ammeter", "Galvanometer only", "Ohmmeter"], 1, "Ammeter measures current (in amperes), connected in series.", "General Science", "Physics", 2),
  Q("A fuse wire should have:", ["High melting point", "Low melting point", "No resistance", "High thickness only"], 1, "Fuse melts quickly when current is excessive — low melting point protects the circuit.", "General Science", "Physics", 2),
  Q("Anaemia is mainly caused by deficiency of:", ["Calcium", "Iron", "Iodine", "Vitamin D"], 1, "Iron is needed to make haemoglobin; its lack causes anaemia.", "General Science", "Biology", 1),
  Q("Which of these is a non-renewable resource?", ["Solar energy", "Wind", "Coal", "Flowing water"], 2, "Coal is a fossil fuel — non-renewable; sun, wind and water renew naturally.", "General Science", "Environment", 1),
  Q("The SI unit of force is:", ["Joule", "Newton", "Watt", "Pascal"], 1, "Force = Newton; energy = Joule; power = Watt; pressure = Pascal.", "General Science", "Physics", 1),
  Q("Dry ice is:", ["Frozen water", "Solid carbon dioxide", "Solid nitrogen", "Compressed air"], 1, "Dry ice is solid CO₂ — it turns directly into gas (sublimation).", "General Science", "Chemistry", 2),
  Q("Plants absorb which gas for photosynthesis?", ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], 2, "Plants take in CO₂ and release oxygen during photosynthesis.", "General Science", "Biology", 1),

  /* ---------- Computer Basics (+8) ---------- */
  Q("Ctrl + P is used to:", ["Paste", "Print", "Preview only", "Protect"], 1, "Ctrl+P opens Print; Ctrl+V pastes.", "Computer Basics", "Shortcuts", 1),
  Q("Which storage is the fastest for a computer to start and load apps (modern)?", ["HDD", "SSD", "CD", "Floppy"], 1, "SSD (Solid State Drive) is much faster than HDD; CD/floppy are obsolete for this.", "Computer Basics", "Fundamentals", 2),
  Q("The small pictures on the desktop representing apps/files are called:", ["Widgets", "Icons", "Tiles only", "Shortcuts keys"], 1, "Desktop pictures are icons; double-clicking opens them.", "Computer Basics", "Fundamentals", 1),
  Q("Which of these is system software?", ["MS Word", "Windows OS", "Chrome", "Calculator app"], 1, "The operating system (Windows) is system software; the rest are applications.", "Computer Basics", "Fundamentals", 2),
  Q("'Spam' emails are:", ["Important emails", "Unwanted bulk/junk emails", "Encrypted emails", "Government emails"], 1, "Spam = unsolicited junk mail — never click unknown links in them.", "Computer Basics", "Cyber Safety", 1),
  Q("A website's address typed in the browser is called:", ["IP only", "URL", "Domain registration", "HTML"], 1, "URL (Uniform Resource Locator) is the full web address.", "Computer Basics", "Internet", 1),
  Q("Which key combination locks many Windows computers quickly (opens security options)?", ["Ctrl + Alt + Delete", "Alt + F4", "Ctrl + S", "Windows + P"], 0, "Ctrl+Alt+Delete opens security options including Lock.", "Computer Basics", "Shortcuts", 2),
  Q("Bluetooth is mainly used for:", ["Long-distance internet", "Short-range wireless connection between nearby devices", "Printing only", "Charging"], 1, "Bluetooth connects nearby devices (headphones, phones) over short distances.", "Computer Basics", "Fundamentals", 2),

  /* ---------- Child Pedagogy (TET) (+8) ---------- */
  Q("Intelligence tests mainly measure:", ["Character", "Mental abilities like reasoning & problem-solving", "Physical strength", "Handwriting"], 1, "IQ tests measure cognitive abilities, not character or physique.", "Child Pedagogy (TET)", "Intelligence", 1),
  Q("A teacher asking 'What would happen if…' mainly develops:", ["Memory only", "Divergent/creative thinking", "Handwriting", "Discipline"], 1, "Open-ended 'what if' questions encourage divergent thinking — many possible answers.", "Child Pedagogy (TET)", "Teaching Methods", 2),
  Q("The term 'curriculum' broadly means:", ["Only textbooks", "All learning experiences planned by the school", "Exam dates", "Marks register"], 1, "Curriculum = the total planned learning experiences, not just books.", "Child Pedagogy (TET)", "Curriculum", 2),
  Q("Remedial teaching is meant for:", ["Only toppers", "Students lagging in specific areas", "New admissions", "Sports"], 1, "Remedial teaching diagnoses and fills specific learning gaps.", "Child Pedagogy (TET)", "Inclusive Education", 1),
  Q("Which is a projective technique in child study (advanced)?", ["MCQ test", "Rorschach ink-blot test", "Running race", "Dictation"], 1, "Projective tests (ink-blot, TAT) explore personality through responses to vague stimuli.", "Child Pedagogy (TET)", "Assessment", 3),
  Q("Emotional development in childhood is strongly influenced by:", ["Only food", "Family atmosphere & relationships", "Only school building", "Uniform"], 1, "A secure, loving family atmosphere is the base of healthy emotional development.", "Child Pedagogy (TET)", "Development", 1),
  Q("The concept of 'readiness' in learning means:", ["Teacher is ready", "Child's maturity level to learn a task", "Room is ready", "Books are ready"], 1, "A child learns best when developmentally ready for that task (Thorndike's Law of Readiness).", "Child Pedagogy (TET)", "Learning", 2),
  Q("Micro-teaching is:", ["Teaching a class of 100", "Scaled-down practice teaching focusing on one skill", "Online teaching only", "Teaching with microscope"], 1, "Micro-teaching: short lesson to a small group to practise one teaching skill at a time.", "Child Pedagogy (TET)", "Teacher Training", 3),

  /* ---------- Indian Economy (+8) ---------- */
  Q("India's first Five Year Plan (1951–56) gave top priority to:", ["Heavy industry", "Agriculture & irrigation", "IT services", "Defence"], 1, "The First Plan focused on agriculture, irrigation and power (Harrod-Domar model).", "Indian Economy", "Planning", 2),
  Q("The Second Five Year Plan is famous for the model of:", ["Gandhian model", "Mahalanobis model (heavy industry)", "Rao-Manmohan model", "Amartya Sen model"], 1, "The P. C. Mahalanobis model emphasised heavy industries in the Second Plan.", "Indian Economy", "Planning", 3),
  Q("NITI Aayog's full form includes:", ["National Institution for Transforming India", "National Institute of Trade India", "New India Tax Initiative", "National Innovation & Technology Institute"], 0, "NITI = National Institution for Transforming India (formed 1 Jan 2015).", "Indian Economy", "Institutions", 2),
  Q("Which sector contributes the largest share to India's GDP today?", ["Agriculture", "Industry", "Services", "Mining"], 2, "Services contribute the largest share of GDP; agriculture employs the largest workforce.", "Indian Economy", "Basics", 2),
  Q("Devaluation of currency mainly aims to:", ["Make exports cheaper & imports costlier", "Reduce exports", "Increase imports", "Stop trade"], 0, "Devaluation makes exports competitive abroad and discourages imports.", "Indian Economy", "Trade", 3),
  Q("'Balance of Payments' records:", ["Only exports", "All economic transactions of a country with the rest of the world", "Only government budget", "Only bank loans"], 1, "BoP = complete record of a country's international economic transactions.", "Indian Economy", "Trade", 3),
  Q("The cooperative dairy movement 'Amul' began in:", ["Punjab", "Gujarat (Anand)", "Haryana", "Maharashtra"], 1, "Amul grew from the Kaira co-operative in Anand, Gujarat ( Verghese Kurien).", "Indian Economy", "Agriculture", 2),
  Q("Minimum Wages in India are fixed by:", ["Only central government", "Appropriate governments (Centre/States) under the Code on Wages framework", "Private companies", "Trade unions alone"], 1, "Wage floors are set by appropriate governments; states notify occupation-wise rates.", "Indian Economy", "Labour", 3),

  /* ---------- Bengali / বাংলা (+8) ---------- */
  Q("'আবোল তাবোল' ছাড়া সুকুমার রায়ের আরেকটি পরিচিতি:", ["বিজ্ঞানী", "'সন্দেশ' পত্রিকার সম্পাদক পরিবারের সদস্য ও শিশুসাহিত্যিক", "চিত্রশিল্পীই শুধু", "রাজনীতিবিদ"], 1, "সুকুমার রায় শিশুসাহিত্যের কিংবদন্তি; তাঁর বাবা উপেন্দ্রকিশোর 'সন্দেশ' পত্রিকা শুরু করেন।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'আমি' কোন পদ?", ["বিশেষ্য", "সর্বনাম", "বিশেষণ", "অব্যয়"], 1, "আমি/তুমি/সে — মানুষ বা বস্তুর বদলে ব্যবহৃত পদ = সর্বনাম।", "Bengali / বাংলা", "পদ", 1),
  Q("'দ্রুত দৌড়ায়' — 'দ্রুত' কোন পদ?", ["বিশেষণ", "ক্রিয়া-বিশেষণ", "সর্বনাম", "সংযোজক"], 1, "ক্রিয়ার (দৌড়ায়) গুণ/ধরন বোঝায় — ক্রিয়া-বিশেষণ।", "Bengali / বাংলা", "পদ", 2),
  Q("'কিন্ত' কোন শ্রেণীর অব্যয়?", ["সংযোজক অব্যয়", "বিশেষণ", "কারক", "ভক্তি"], 0, "কিন্তু/এবং/অথবা বাক্যাংশ যুক্ত করে — সংযোজক অব্যয়।", "Bengali / বাংলা", "অব্যয়", 2),
  Q("'মাতৃভাষা' শব্দে কোন সমাস?", ["দ্বন্দ্ব", "তৎপুরুষ (মাতার ভাষা→ মাতৃভাষা ধাঁচে সম্বন্ধ)", "দ্বিগু", "অব্যয়ীভাব"], 1, "মায়ের ভাষা — সম্বন্ধ তৎপুরুষ ধাঁচে গঠিত (মাতৃ রূপে)।", "Bengali / বাংলা", "সমাস", 3),
  Q("এক কথায়: 'যে পথে চলা দুষ্কর' —", ["দুর্গম", "সুগম", "সরল", "সমতল"], 0, "যে পথে চলা কঠিন তাকে এক কথায় দুর্গম বলে; সুগম মানে যেখানে সহজে যাওয়া যায়।", "Bengali / বাংলা", "এক কথায় প্রকাশ", 2),
  Q("'সাগর' শব্দের সমার্থক নয়:", ["সমুদ্র", "অর্ণব", "পারাবার", "পর্বত"], 3, "পর্বত মানে পাহাড়; বাকিগুলো সাগরের সমার্থক।", "Bengali / বাংলা", "সমার্থক শব্দ", 1),
  Q("'ফেলু মিত্তির' (ফেলুদা) চরিত্রের স্রষ্টা:", ["সত্যজিৎ রায়", "শরদিন্দু বন্দ্যোপাধ্যায়", "নারায়ণ গঙ্গোপাধ্যায়", "প্রেমেন্দ্র মিত্র"], 0, "ফেলুদা সত্যজিৎ রায়ের সৃষ্টি; শরদিন্দুর সৃষ্টি ব্যোমকেশ।", "Bengali / বাংলা", "সাহিত্য", 2),

  /* ---------- Hindi / हिन्दी (+8) ---------- */
  Q("'सूरदास' किस काल के कवि हैं?", ["आदिकाल", "भक्तिकाल", "रीतिकाल", "आधुनिक काल"], 1, "सूरदास भक्तिकाल के कृष्ण-भक्ति कवि हैं (सूरसागर)।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("'तुलसीदास' की रचना है:", ["सूरसागर", "रामचरितमानस", "पृथ्वीराज रासो", "बीजक"], 1, "रामचरितमानस तुलसीदास की अवधी रचना है।", "Hindi / हिन्दी", "साहित्य", 1),
  Q("'कबीर' के गुरु माने जाते हैं:", ["रामानंद", "वल्लभाचार्य", "चैतन्य", "नामदेव"], 0, "कबीर के गुरु स्वामी रामानंद माने जाते हैं।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("'खड़ी बोली' का विकास मुख्यतः किस क्षेत्र से हुआ?", ["ब्रज", "दिल्ली-मेरठ क्षेत्र", "अवध", "मिथिला"], 1, "आधुनिक हिंदी खड़ी बोली दिल्ली-मेरठ-सहारनपुर क्षेत्र की बोली पर आधारित है।", "Hindi / हिन्दी", "भाषा", 3),
  Q("वर्ण 'क्ष' किससे बनता है?", ["क + ष", "क + छ", "च + ष", "क + स"], 0, "क्ष = क + ष; त्र = त + र; ज्ञ = ज + ञ।", "Hindi / हिन्दी", "वर्ण विचार", 2),
  Q("'दिनों-दिन' में समास है:", ["द्वंद्व", "अव्ययीभाव (पुनरुक्ति)", "तत्पुरुष", "कर्मधारय"], 1, "शब्दों की पुनरुक्ति से बना 'दिनों-दिन' अव्ययीभाव के अंतर्गत आता है।", "Hindi / हिन्दी", "समास", 3),
  Q("'लड़का दौड़ता है' — वाक्य में 'दौड़ता है' क्या है?", ["संज्ञा", "अकर्मक क्रिया", "सकर्मक क्रिया", "विशेषण"], 1, "दौड़ने में कर्म नहीं चाहिए — अकर्मक क्रिया।", "Hindi / हिन्दी", "क्रिया", 2),
  Q("'ऊँट के मुँह में जीरा' मुहावरे का अर्थ:", ["बहुत स्वादिष्ट", "आवश्यकता के सामने बहुत कम", "ऊँट को खिलाना", "मसाला डालना"], 1, "बहुत बड़ी जरूरत के सामने बहुत थोड़ा — अपर्याप्त।", "Hindi / हिन्दी", "मुहावरे", 1),
];
