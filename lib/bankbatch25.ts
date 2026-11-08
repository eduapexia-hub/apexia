/* Apexia · Content Batch 26 — STEP 52. 104 ORIGINAL explained questions
   (13 sections ×8): mensuration final-revision, Constitutional values &
   Preamble depth, soils final & minerals, human health & hygiene,
   search & research skills online, guidance & counselling pedagogy,
   planning & five-year history economy. */
import type { BankQ } from "./questionbank";

const Q = (q: string, options: string[], answer: number, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ =>
  ({ q, options, answer, why, subject, topic, source: "Content Batch · Step 52", sourceType: "ORIGINAL", difficulty });

export const batch25Questions: BankQ[] = [
  /* ---------- Mathematics (+8) ---------- */
  Q("Area of a rhombus with diagonals 10 cm & 24 cm:", ["120 cm²", "240 cm²", "34 cm²", "60 cm²"], 0, "½ × d1 × d2 = ½ × 240 = 120.", "Mathematics", "Mensuration", 2),
  Q("Perimeter of an equilateral triangle of side 9 cm:", ["27 cm", "81 cm", "18 cm", "36 cm"], 0, "3 × 9 = 27 cm.", "Mathematics", "Mensuration", 1),
  Q("Volume of a cuboid 5×4×3 cm:", ["60 cm³", "120 cm³", "47 cm³", "24 cm³"], 0, "l×b×h = 60 cm³.", "Mathematics", "Mensuration", 1),
  Q("Surface area of a sphere radius 7 (π=22/7):", ["616 cm²", "154 cm²", "308 cm²", "462 cm²"], 0, "4 × 22/7 × 49 = 616 cm².", "Mathematics", "Mensuration", 3),
  Q("How many litres in a tank of 2 m × 1 m × 1 m?", ["2000 litres", "200 litres", "20,000 litres", "1000 litres"], 0, "1 m³ = 1000 L → 2 m³ = 2000 L.", "Mathematics", "Mensuration", 2),
  Q("Circumference of circle diameter 14 cm (π=22/7):", ["44 cm", "22 cm", "154 cm", "88 cm"], 0, "πd = 22/7 × 14 = 44 cm.", "Mathematics", "Mensuration", 1),
  Q("Area of a trapezium: parallel sides 8 & 12, distance 5:", ["50 sq units", "100 sq units", "40 sq units", "48 sq units"], 0, "½ × (sum of parallels) × height.", "Mathematics", "Mensuration", 3),
  Q("A square's side doubles. Its area becomes:", ["Double", "4 times", "8 times", "Same"], 1, "Area scales with square of side (2² = 4).", "Mathematics", "Mensuration", 2),

  /* ---------- Reasoning (+8) ---------- */
  Q("If 'BOOK' → 'CPPL' (+1), 'PEN' → ?", ["QFO", "ODM", "QDM", "PFO"], 0, "P→Q, E→F, N→O.", "Reasoning", "Coding-Decoding", 1),
  Q("Series: 100, 50, 25, 12.5, ? (halving)", ["6.25", "10", "5", "0"], 0, "Divide by 2 each time.", "Reasoning", "Number Series", 2),
  Q("Father of my father's wife is my:", ["Maternal grandfather (nana)", "Paternal grandfather (dada)", "Uncle", "Brother"], 0, "Father's wife is mother; mother's father is nana (maternal grandfather).", "Reasoning", "Blood Relation", 3),
  Q("Select the related pair: 'Carpenter : Wood' ::", ["Tailor : Cloth", "Doctor : Medicine", "Teacher : Book", "Driver : Road"], 0, "Professional + material worked upon.", "Reasoning", "Analogy", 2),
  Q("If it rains every Sunday and today is Sunday with clear sky at 9 AM, conclusion 'it will rain today' by that (false) rule is:", ["Unsound — the general rule itself is false", "Surely no rain", "Logic error in form", "Irrelevant"], 0, "Exam lesson: a valid form on a false general premise gives an unreliable conclusion.", "Reasoning", "Logic", 3),
  Q("How many letters in 'CONSTITUTION'?", ["12", "11", "13", "10"], 0, "Count carefully: CONSTITUTION has 12 letters, not 13 (trick of long words).", "Reasoning", "Letter Logic", 3),
  Q("Next in months chain: April, June, September, ?", ["February", "November", "October", "December"], 1, "30-day months: April, June, September, November.", "Reasoning", "Series", 3),
  Q("A rope 24 m cut into pieces of 3/4 m each gives:", ["32 pieces", "18", "24", "36"], 0, "24 ÷ 0.75 = 32.", "Reasoning", "Arithmetic Logic", 2),

  /* ---------- English (+8) ---------- */
  Q("Fill in: One should keep ___ promise.", ["his", "one's", "their", "my"], 1, "One → one's (possessive agreement in formal grammar).", "English", "Grammar", 2),
  Q("Choose correct: 'Neither of the boys ___ present.'", ["was", "were", "are", "have"], 0, "Neither is singular → was.", "English", "Subject-Verb Agreement", 2),
  Q("Synonym of 'Crucial' is:", ["Trivial", "Critical/very important", "Easy", "Slow"], 1, "Crucial = decisive & essential.", "English", "Synonyms", 2),
  Q("One word: 'A tank where fish are kept' —", ["Aquarium", "Aviary", "Apiary", "Terrarium vague"], 0, "Aquarium (water creatures) vs terrarium (land).", "English", "One Word", 2),
  Q("Fill in: He has recovered ___ illness.", ["from", "of", "with", "by"], 0, "Recover from an illness.", "English", "Prepositions", 2),
  Q("Idiom: 'To face the music' means:", ["Sing", "Face consequences/criticism bravely", "Dance", "Play band"], 1, "Accept the result of your actions.", "English", "Idioms", 2),
  Q("Passive: 'Please close the door.' (polite form key)", ["You are requested to close the door.", "Door is closed please.", "Close door requested passive crude", "You close door."], 0, "Polite imperative passive uses 'You are requested to…'.", "English", "Voice Change", 3),
  Q("Antonym of 'Optimistic' is:", ["Hopeful synonym", "Pessimistic", "Realistic neutral", "Cheerful synonym"], 1, "Optimist expects good; pessimist expects bad.", "English", "Antonyms", 2),

  /* ---------- GK & WB Special (+8) ---------- */
  Q("West Bengal's 'Pather Panchali' village 'Nischindipur' is fictional in district imagination of:", ["Birbhum-like rural Bengal (author's Boral influence for film)", "Darjeeling", "Kolkata city", "Sundarbans"], 0, "Bibhutibhushan's village world draws on rural Bengal (film shot at Boral).", "GK & WB Special", "WB Culture", 3),
  Q("'Hirak Rajar Deshe' satirises (through the tyrant king):", ["Dictatorship & blind obedience", "Only a fairytale no meaning", "Only British", "Only exams"], 0, "Ray's musical allegory is loved across generations.", "GK & WB Special", "WB Culture", 3),
  Q("Satyajit Ray received which lifetime honour from France & Academy?", ["Honorary Oscar (1992) & Légion d'honneur", "Only Padma Shri start list", "Only national award", "Nobel nomination claim"], 0, "He got an Honorary Academy Award shortly before his death (Bharat Ratna too, 1992).", "GK & WB Special", "WB Culture", 3),
  Q("'Charulata' (1964) is based on Tagore's novella:", ["Nashtanirh (The Broken Nest)", "Chokher Bali", "Ghare Baire", "Shesher Kabita"], 0, "Tagore's 'Nashtanirh' became Ray's Charulata.", "GK & WB Special", "WB Culture", 3),
  Q("'Apur Sansar' introduced actor:", ["Soumitra Chatterjee", "Uttam Kumar debut claim wrong-era", "Chhabi Biswas (Jalsaghar star)", "Rabi Ghosh"], 0, "Soumitra debuted as Apu (1959).", "GK & WB Special", "WB Culture", 2),
  Q("'Jalsaghar' (1958) iconic music-room film stars:", ["Chhabi Biswas", "Soumitra as Apu only", "Uttam Kumar", "Pahari Sanyal support"], 0, "Chhabi Biswas as the fading zamindar Biswambhar Roy.", "GK & WB Special", "WB Culture", 3),
  Q("Uttam Kumar is called (Bengali cinema):", ["Mahanayak (the great hero)", "Only comedian", "Only villain", "Only singer"], 0, "Uttam-Suchitra pair defined Bengali romance.", "GK & WB Special", "WB Culture", 1),
  Q("Suchitra Sen's Hindi classic film (Mamata-film pair with Devdas 1955 as Paro in Bimal Roy version):", ["She played Parvati in 'Devdas' (1955)", "Only Bengali films ever", "Only Aandhi later famous Hindi", "Mamata"], 0, "Suchitra Sen as Paro (Dilip Kumar's Devdas), later 'Aandhi' (1975) fame too.", "GK & WB Special", "WB Culture", 3),

  /* ---------- History (+8) ---------- */
  Q("The Preamble was amended only once so far (words added) by:", ["42nd Amendment 1976", "44th 1978", "Never", "GST 101"], 0, "Socialist, Secular & Integrity entered in 1976.", "History", "Modern India", 2),
  Q("Liberty of thought/expression/belief/faith & worship comes in:", ["Preamble", "Only Article 19-25 articles later", "Schedules", "DPSP only"], 0, "The Preamble itself secures these to all citizens.", "History", "Modern India", 1),
  Q("Equality of status & opportunity in the Preamble relates to articles:", ["14-18 (Right to Equality)", "19 only", "21 only", "32 only"], 0, "The Preamble mirrors into enforceable rights.", "History", "Modern India", 2),
  Q("Fraternity promoting 'dignity of the individual & unity-integrity of the Nation' is in:", ["Preamble closing words", "Article 51A(e) duty echoes it", "Both reference each other — exam key Preamble", "Ninth Schedule"], 2, "The ideal is stated in the Preamble and echoed in Fundamental Duties (51A(e)).", "History", "Modern India", 3),
  Q("The Constitution Day is celebrated on:", ["26 November", "26 January Republic Day", "15 August", "2 October"], 0, "Samvidhan Diwas since 2015 (125th Ambedkar anniversary year).", "History", "Modern India", 1),
  Q("Dr. Rajendra Prasad signed the Constitution as:", ["President of the Constituent Assembly", "First PM title wrong", "CJI", "Governor-General only"], 0, "He presided over the Assembly (later first President of the Republic).", "History", "Modern India", 2),
  Q("The Indian Constitution borrowed 'procedure established by law' phrase from:", ["Japan (Art 21 jurisprudence later widened)", "USA due process exact phrase split", "Ireland", "Canada"], 0, "Article 21's wording came from Japan; Maneka Gandhi then read fairness into it.", "History", "Modern India", 3),
  Q("Emergency provisions were influenced by constitution of:", ["Germany (Weimar)", "Ireland", "France only Fifth", "Australia"], 0, "Suspension-of-rights design studied Weimar Germany (used with caution).", "History", "Modern India", 3),

  /* ---------- Indian Polity (+8) ---------- */
  Q("'We, the People of India' signifies:", ["Popular sovereignty (power flows from people)", "King grants rights", "Only army", "Only Parliament supreme"], 0, "The Constitution derives authority from the people.", "Indian Polity", "Preamble", 1),
  Q("India as a 'Union of States' wording (Art 1) implies:", ["States cannot secede; Union is indestructible", "States can exit freely", "Only treaty union", "Only currency union"], 0, "Ambedkar: indestructible Union of destructible (reorganisable) states.", "Indian Polity", "Constitution", 3),
  Q("The Preamble is:", ["Justiciable (directly enforceable by court)", "Not enforceable but is the Constitution's soul/key to interpretation", "Only decoration", "Above all articles overrules"], 1, "Courts use it to interpret, citizens can't sue 'on Preamble' alone.", "Indian Polity", "Preamble", 2),
  Q("Berubari case (1960) earlier said Preamble is not a part; Kesavananda (1973) held it:", ["Is a part of the Constitution", "Only a preface page", "Can be deleted freely", "Only history"], 0, "Kesavananda recognised Preamble as part & basic-structure guide.", "Indian Polity", "Preamble", 3),
  Q("Secularism in Indian sense means:", ["Hostility to religion", "Equal respect/principled distance (Sarva Dharma Sama Bhava spirit)", "Only majority rule", "State religion"], 1, "The State treats all religions equally without having one.", "Indian Polity", "Preamble", 2),
  Q("Socialist in the Preamble aims at:", ["Only state owning everything old sense", "Reducing inequality (democratic socialism, mixed economy)", "Banning private property fully still not case", "Only taxes"], 1, "Indian socialism is democratic & welfare-oriented.", "Indian Polity", "Preamble", 3),
  Q("Democracy in India is both political & (per Ambedkar's aim):", ["Only voting ritual", "Social & economic democracy as goal", "Only majority wins all", "Only parties"], 1, "One person-one vote must grow into one person-one value.", "Indian Polity", "Preamble", 3),
  Q("Republic means head of state is:", ["Hereditary", "Elected (President)", "Only nominated by court", "Army chief"], 1, "India's President is elected indirectly for 5 years.", "Indian Polity", "Preamble", 1),

  /* ---------- Geography (+8) ---------- */
  Q("Laterite soil is rich in:", ["Iron & aluminium oxides", "Only lime", "Only humus", "Salt"], 0, "Leaching removes silica; bricks can be cut from it (name from Latin 'later' brick).", "Geography", "Soils", 2),
  Q("Soil suitable for tea gardens (hilly, well-drained, acidic) is found in:", ["Assam & Darjeeling hills (laterite/mountain soils)", "Only black soil", "Only delta clay", "Only desert"], 0, "Acidic, drained slopes suit tea bushes.", "Geography", "Soils", 3),
  Q("Saline-alkaline (usar) soils are reclaimed using:", ["Gypsum + leaching/drainage", "Only more salt water", "Only sand", "Only urea"], 0, "Gypsum replaces sodium; water washes salts down.", "Geography", "Soils", 3),
  Q("Peaty/marshy soils of Kerala (Kari) & deltas are:", ["Rich in organic matter, acidic & waterlogged", "Pure sand", "Dry always", "Only frozen"], 0, "They grow special paddy varieties below sea level (Kuttanad).", "Geography", "Soils", 3),
  Q("Kuttanad (Kerala) is famous for:", ["Farming below sea level", "Desert farms", "Only spices estate", "Tea only"], 0, "Polders & bunds protect fields (Globally Important Agricultural Heritage).", "Geography", "Agriculture", 3),
  Q("Iron ore mines of India: a leading region is:", ["Odisha-Jharkhand-Chhattisgarh belt (also Goa/Karnataka)", "Only WB Raniganj coal name", "Only Assam", "Only Kerala"], 0, "Bailadila, Keonjhar & Singhbhum are rich iron belts.", "Geography", "Resources", 2),
  Q("Coal of India is mostly of which type ( Gondwana fields)?", ["Bituminous (Gondwana, ~200+ million yrs)", "Only lignite", "Only anthracite in plains", "Peat only"], 0, "Damodar valley Gondwana coal powers India.", "Geography", "Resources", 2),
  Q("'Raniganj' (WB) is historic for:", ["India's early coal mining (1774)", "Only iron", "Only tea", "Only jute"], 0, "Commercial coal mining began at Raniganj.", "Geography", "Industry", 2),

  /* ---------- General Science (+8) ---------- */
  Q("Hand hygiene's simple rule (WHO moments) uses soap for at least:", ["20 seconds scrub", "2 seconds rinse", "Only water splash", "Only sanitizer always superior claim"], 0, "Soap + 20-sec scrub breaks germ membranes.", "General Science", "Health", 1),
  Q("Vaccines work by:", ["Killing all germs instantly in body", "Training immunity with weakened/killed/parts of germs (or instructions)", "Only vitamins", "Only antibiotics"], 1, "Memory cells then fight the real germ faster.", "General Science", "Health", 2),
  Q("Antibiotics act against:", ["Bacteria (not viruses like common cold)", "All viruses", "Only pain", "Only allergy"], 0, "Misuse breeds antibiotic resistance.", "General Science", "Health", 2),
  Q("'Herd immunity' means:", ["Only cattle", "Enough immune people slow a disease's spread, protecting the vulnerable", "Everyone must catch disease", "Only quarantine"], 1, "High vaccination blocks transmission chains.", "General Science", "Health", 3),
  Q("Safe drinking water methods include:", ["Only colour check", "Boiling, chlorination, filtration (as advised locally)", "Only storing long uncovered", "Only sunlight taste"], 1, "Boiling is the household gold-standard.", "General Science", "Health", 1),
  Q("Mosquito breeding is prevented by:", ["Storing open water weekly", "Emptying/scrubbing containers, no stagnant water", "Only sprays monthly", "Only nets claim"], 1, "'Dry day' once a week breaks Aedes life cycle.", "General Science", "Health", 2),
  Q("First aid for a minor burn: ", ["Apply toothpaste", "Cool running water 10-20 min, cover clean; no home pastes", "Ice directly long", "Burst blisters"], 1, "Cool (not ice/cold) water first; seek care for serious burns.", "General Science", "Health", 2),
  Q("ORS should be given in diarrhoea to prevent:", ["Dehydration", "Only hunger", "Fever direct cure", "Only vomiting by force"], 0, "Fluid + salts replace what the body loses.", "General Science", "Health", 1),

  /* ---------- Computer Basics (+8) ---------- */
  Q("A good search uses:", ["Full long story always", "Key words (+ quotes for exact phrase, site: for official sites)", "Only one letter", "Only images"], 1, "site:gov.in / official board domains find true notices.", "Computer Basics", "Internet", 2),
  Q("To verify an exam notice seen on WhatsApp, best check:", ["Forward count", "Board's official website/notification section & PDF", "Only group admin", "Only coaching page"], 1, "Source-first habit defeats fake notices.", "Computer Basics", "Cyber Safety", 1),
  Q("'Bookmark/favourite' in a browser:", ["Saves money", "Saves a page link for quick return", "Downloads the whole site", "Hides history"], 1, "Bookmark official boards (WBPSC, WBPRB) once.", "Computer Basics", "Internet", 1),
  Q("Browser 'history' shows:", ["Only passwords listed", "Pages you visited (clear it on shared PCs)", "Only downloads", "Only bookmarks"], 1, "Privacy hygiene on shared devices: log out + clear.", "Computer Basics", "Cyber Safety", 2),
  Q("'Cache' speeds browsing by:", ["Storing copies of visited page parts", "Only blocking sites", "Only cookies", "Only ads"], 0, "Old cache sometimes shows stale pages — refresh (Ctrl+R).", "Computer Basics", "Internet", 2),
  Q("If a page shows outdated info, quick fix:", ["Buy new phone", "Hard refresh / clear cache for that site", "Only wait a year", "Change SIM"], 1, "Cached old files are a common 'site not updated' illusion.", "Computer Basics", "Internet", 3),
  Q("'Reader mode' in browsers:", ["Only darkens", "Shows clean article text without clutter", "Only prints", "Only translates"], 1, "Useful for long notices/lessons (not on all pages).", "Computer Basics", "Internet", 3),
  Q("For banking & exam payments, safest network:", ["Café free Wi-Fi", "Home Wi-Fi / own mobile data", "Neighbour unknown Wi-Fi", "Airport open"], 1, "Private networks reduce interception risk.", "Computer Basics", "Cyber Safety", 2),

  /* ---------- Child Pedagogy (TET) (+8) ---------- */
  Q("Career guidance in school mainly helps students:", ["Only choose by marks force", "Understand interests/abilities & choose suitable paths", "Only copy friends", "Only government jobs one"], 1, "Aptitude + interest + opportunity mapping (NEP stresses guidance).", "Child Pedagogy (TET)", "Guidance", 2),
  Q("A school counsellor's role includes:", ["Only punishment records", "Emotional support, study skills, career & referral help", "Only fees", "Only exams hall duty"], 1, "Counselling is preventive & developmental, not only crisis.", "Child Pedagogy (TET)", "Guidance", 2),
  Q("'Vocational guidance' differs from educational guidance as:", ["Same thing", "Career/job choice vs course/study choice focus", "Only interview", "Only tests"], 1, "Both use tests, interviews & information services.", "Child Pedagogy (TET)", "Guidance", 3),
  Q("An aptitude test predicts:", ["Only past marks", "Potential to succeed in a field with training", "Only honesty", "Only height"], 1, "Different from achievement (already learned).", "Child Pedagogy (TET)", "Assessment", 2),
  Q("Interest inventories (e.g., Kuder-type) map:", ["Only marks", "What activities/fields a student likes", "Only IQ", "Only memory"], 1, "Likes guide satisfying career choices.", "Child Pedagogy (TET)", "Guidance", 3),
  Q("A child facing exam anxiety first needs:", ["More fear lectures", "Calm routine, practice tests, sleep & teacher-parent support", "Only medicines claim", "Only rank goals"], 1, "Desensitisation through mock practice works best.", "Child Pedagogy (TET)", "Guidance", 1),
  Q("Confidentiality in counselling means:", ["Tell all teachers all details", "Keep child's disclosures private (except safety risks)", "Only principal hears all", "Publish on notice board"], 1, "Trust is the counsellor's foundation.", "Child Pedagogy (TET)", "Guidance", 3),
  Q("Group guidance is efficient for:", ["Only private secrets", "Common topics (study habits, careers) for many students", "Only discipline cases", "Only toppers"], 1, "Individual counselling handles personal issues.", "Child Pedagogy (TET)", "Guidance", 2),

  /* ---------- Indian Economy (+8) ---------- */
  Q("First Five-Year Plan (1951-56) mainly emphasised:", ["Agriculture & irrigation (Harrod-Domar model)", "Only heavy industry", "Only IT", "Only defence"], 0, "Post-partition food/refugee crisis shaped it.", "Indian Economy", "Planning", 2),
  Q("Second Plan (Mahalanobis) stressed:", ["Heavy industries & capital goods", "Only agriculture", "Only services", "Only exports"], 0, "Steel plants (Bhilai, Durgapur, Rourkela) rose then.", "Indian Economy", "Planning", 2),
  Q("'Plan Holiday' (1966-69) resulted from:", ["Wars, drought & economic strain (annual plans instead)", "Only elections", "Only bank strike", "Only floods of Bengal"], 0, "Three annual plans bridged to the Fourth Plan.", "Indian Economy", "Planning", 3),
  Q("Green Revolution was the star of which plan era (late 1960s)?", ["Fourth Plan period strategy from 1966 seeds (HYV programme)", "First Plan", "Tenth Plan only", "Only 12th"], 0, "HYV Programme (1966-67) transformed wheat output.", "Indian Economy", "Planning", 3),
  Q("The 'Rolling Plan' experiment (1978-80) was by:", ["Janata government (rolling targets yearly)", "Only NITI idea later", "British era", "Only states"], 0, "Plans rolled forward annually before returning to 5-year format.", "Indian Economy", "Planning", 3),
  Q("Liberalisation era begins with which plan's backdrop (1991 reforms mid-plan)?", ["Eighth Plan (1992-97 launched reforms-era)", "Fifth", "Second", "Twelfth only"], 0, "1991 crisis reforms preceded the Eighth Plan's market turn.", "Indian Economy", "Planning", 3),
  Q("Twelfth Plan (2012-17) was:", ["The last Five-Year Plan (NITI Aayog replaced Planning Commission 2015)", "Still running", "First plan", "Only state plan"], 0, "After 2017, only 3-year action agendas under NITI.", "Indian Economy", "Planning", 2),
  Q("NITI Aayog's '3-year action agenda' replaced:", ["Only budgets", "The five-year plan cycle (from 2017-18)", "Only state plans", "Finance Commission"], 1, "Strategy documents (15-yr vision, 7-yr strategy, 3-yr agenda).", "Indian Economy", "Planning", 3),

  /* ---------- Bengali / বাংলা (+8) ---------- */
  Q("'দেবী' (1960) ও 'তিন কন্যা' কার চলচ্চিত্র?", ["Satyajit Ray", "ঋত্বিক", "মৃণাল সেন", "তপন সিংহ"], 0, "'তিন কন্যা' Rabindranath-এর (পোস্টমাস্টার সহ) গল্পত্রয়ী নিয়ে।", "Bengali / বাংলা", "সংস্কৃতি", 3),
  Q("'সীমাবদ্ধ' ও 'জন অরণ্য' Ray-এর কোন ট্রিলজির অংশ?", ["কলকাতা ট্রিলজি (প্রতিদ্বন্দ্বী, সীমাবদ্ধ, জন অরণ্য)", "অপু ট্রিলজি", "ফেলুদা ছবি", "শতরঞ্জ সিরিজ"], 0, "শহুরে মধ্যবিত্তের নৈতিক সংকট এই ট্রিলজিতে।", "Bengali / বাংলা", "সংস্কৃতি", 3),
  Q("'প্রতিদ্বন্দ্বী' ছবির নায়ক সিদ্ধার্থ চরিত্রে:", ["ধৃতিমান চট্টোপাধ্যায়", "সৌমিত্র", "উত্তম কুমার", "রবি ঘোষ"], 0, "ধৃতিমানের সিদ্ধার্থ যুব-বেকারত্বের প্রতীক।", "Bengali / বাংলা", "সংস্কৃতি", 3),
  Q("'আগন্তুক' (1991) Ray-এর:", ["শেষ চলচ্চিত্র", "প্রথম ছবি", "একমাত্র হিন্দি", "অসম্পূর্ণ"], 0, "উৎপল দত্ত অভিনীত 'আগন্তুক' Ray-এর বিদায়-বার্তা ধরা হয়।", "Bengali / বাংলা", "সংস্কৃতি", 2),
  Q("'সত্যজিৎ রায়' প্রথম জীবনে কাজ করতেন:", ["বিজ্ঞাপন সংস্থায় (গ্রাফিক ডিজাইন) ও বই-প্রচ্ছদে", "শিক্ষকতায়", "রেলে", "ব্যাংকে"], 0, "D.J. Keymer-এ কমার্শিয়াল আর্টিস্ট; Signet Press-এর প্রচ্ছদ খ্যাত।", "Bengali / বাংলা", "সংস্কৃতি", 3),
  Q("'সন্দেশ' পত্রিকা (শিশু) পুনরুজ্জীবিত করেন (1961):", ["Satyajit Ray (পিতা Sukumar-প্রতিষ্ঠিত পত্রিকা দাদু Upendrokishore শুরু 1913)", "শুধু লীলা মজুমদার সম্পাদনা একা", "রবীন্দ্রনাথ", "Sunil"], 0, "সুকুমার-পরবর্তী বিরতির পর Ray সন্দেশ ফের চালু করেন।", "Bengali / বাংলা", "সংস্কৃতি", 3),
  Q("'একেই বলে শুটিং' ও ফেলুদা-গ্রন্থের লেখক পরিচয়ে Ray:", ["লেখক-চিত্রশিল্পী-সুরকার বহুমুখী প্রতিভা", "শুধু পরিচালক", "শুধু অভিনেতা", "শুধু সমালোচক"], 0, "Ray চলচ্চিত্রের বাইরেও সাহিত্য-শিল্পে সক্রিয় ছিলেন।", "Bengali / বাংলা", "সংস্কৃতি", 2),
  Q("'বাদশাহী আংটি' ও 'গোরস্থানে সাবধান' কোন গোয়েন্দার অভিযান?", ["ফেলুদা", "ব্যোমকেশ", "কিরীটি রায়", "কাকাবাবু (সন্তুসহ)"], 0, "দুটো ফেলুদা-উপন্যাস (লখনউ ও কলকাতা পটভূমি)।", "Bengali / বাংলা", "সাহিত্য", 3),

  /* ---------- Hindi / हिन्दी (+8) ---------- */
  Q("'चंद्रधर शर्मा गुलेरी' की अमर कहानी:", ["'उसने कहा था'", "'कफ़न' प्रेमचंद की", "'आकाशदीप' प्रसाद की", "'ईदगाह' प्रेमचंद"], 0, "प्रथम विश्वयुद्ध-पृष्ठभूमि की यह कहानी अमर है।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("'बूढ़ी काकी' व 'ठाकुर का कुआँ' किसकी कहानियाँ हैं?", ["प्रेमचंद", "गुलेरी", "सुदर्शन", "कौशिक"], 0, "दोनों प्रेमचंद की सामाजिक कहानियाँ हैं।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("'शतरंज के खिलाड़ी' कहानी पर सत्यजित Ray ने:", ["हिंदी फ़िल्म बनाई (1977)", "केवल अनुवाद किया", "नाटक लिखा", "कुछ नहीं"], 0, "प्रेमचंद की कहानी पर Ray की एकमात्र प्रमुख हिंदी फ़िल्म।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'सद्गति' कहानी पर Ray की:", ["टेलीफ़िल्म/फ़िल्म रूपांतरण (1981)", "कोई रचना नहीं", "केवल रेडियो", "केवल चित्र"], 0, "प्रेमचंद की 'सद्गति' पर Ray ने दूरदर्शन-फ़िल्म बनाई।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'पंच परमेश्वर' में न्याय का आदर्श:", ["मित्रता से ऊपर कर्तव्य (अलगू का न्याय)", "केवल धन", "केवल जाति", "केवल बदला"], 0, "पंच में परमेश्वर बसता है — यही कहानी का सार।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("'मंत्र' व 'दूध का दाम' किसकी कहानियाँ हैं?", ["प्रेमचंद", "जैनेंद्र", "अज्ञेय", "यशपाल"], 0, "दोनों प्रेमचंद की प्रसिद्ध कहानियाँ हैं।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'रोज़' व 'गैंग्रीन' कहानियों के लेखक:", ["अज्ञेय", "जैनेंद्र", "इलाचंद्र जोशी", "यशपाल"], 0, "अज्ञेय की कहानियाँ: रोज़, गैंग्रीन, विपथगा।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'परिंदे' कहानी व 'शेखर' धारा के सहयात्री कथाकार:", ["निर्मल वर्मा", "कमलेश्वर", "राजेंद्र यादव", "मोहन राकेश"], 0, "'परिंदे' (1959) निर्मल वर्मा का प्रथम कहानी-संग्रह है।", "Hindi / हिन्दी", "साहित्य", 3),
];
