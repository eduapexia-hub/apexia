/* Apexia · Content Batch 12 — STEP 36. 104 ORIGINAL explained questions
   (13 sections ×8): alligation/partnership depth, Directive Principles vs
   Rights face-offs, rock systems & volcanoes, nutrition deficiency suite,
   storage units & generations, Gardner/creativity pedagogy, monetary policy
   instruments. Facts verified at authoring; reasons simple-first. */
import type { BankQ } from "./questionbank";

const Q = (q: string, options: string[], answer: number, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ =>
  ({ q, options, answer, why, subject, topic, source: "Content Batch · Step 36", sourceType: "ORIGINAL", difficulty });

export const batch11Questions: BankQ[] = [
  /* ---------- Mathematics (+8) ---------- */
  Q("By mixing rice at ₹40/kg and ₹60/kg in ratio 3:2, the mixture price per kg is:", ["₹48", "₹50", "₹52", "₹45"], 0, "Total cost 3×40 + 2×60 = 240 for 5 kg → ₹48/kg.", "Mathematics", "Mixture", 2),
  Q("A, B, C start a business with 4:5:6 capital for 12, 8, 6 months. Profit ratio is:", ["48:40:36 = 12:10:9", "4:5:6", "6:5:4", "10:9:8"], 0, "Profit ∝ capital × months: 48 : 40 : 36 = 12 : 10 : 9.", "Mathematics", "Partnership", 3),
  Q("The average of 7 consecutive odd numbers is 25. The largest number is:", ["31", "29", "33", "27"], 0, "Middle (4th) number = 25. Numbers: 19,21,23,25,27,29,31. Largest 31.", "Mathematics", "Average", 2),
  Q("A tap fills a tank in 6 h, another empties in 8 h. Together, tank fills in:", ["24 h", "14 h", "7 h", "48 h"], 0, "Net rate = 1/6 − 1/8 = 1/24 per hour → 24 hours.", "Mathematics", "Pipes & Cistern", 3),
  Q("Selling an article at ₹840 gives 20% profit. Cost price is:", ["₹700", "₹672", "₹720", "₹800"], 0, "CP = 840 ÷ 1.2 = ₹700.", "Mathematics", "Profit & Loss", 2),
  Q("If x + 1/x = 5, then x² + 1/x² equals:", ["25", "23", "27", "10"], 1, "Square both sides: x² + 1/x² + 2 = 25 → x² + 1/x² = 23.", "Mathematics", "Algebra", 3),
  Q("The diagonal of a square of area 200 cm² is:", ["20 cm", "10 cm", "28 cm", "14 cm"], 0, "Side = √200 ≈ 14.14; diagonal = side × √2 = √400 = 20 cm.", "Mathematics", "Mensuration", 3),
  Q("What is 15% of 40% of 500?", ["30", "60", "45", "75"], 0, "40% of 500 = 200; 15% of 200 = 30.", "Mathematics", "Percentage", 2),

  /* ---------- Reasoning (+8) ---------- */
  Q("If BOOK = 43 (B2+O15+O15+K11), then PEN = ?", ["35", "30", "26", "40"], 0, "P16 + E5 + N14 = 35.", "Reasoning", "Coding-Decoding", 2),
  Q("A man faces North-West. He turns 90° clockwise, then 180° anti-clockwise. He now faces:", ["South-West", "North-East", "South", "West"], 0, "NW →(90° CW)→ NE →(180°)→ SW.", "Reasoning", "Direction Sense", 3),
  Q("Pointing to a photo, Rita says: 'She is the daughter of my grandfather's only son.' The lady is Rita's:", ["Mother", "Sister", "Aunt", "Grandmother"], 1, "Grandfather's only son = Rita's father. Father's daughter = sister (Rita herself possible, but standard key: sister).", "Reasoning", "Blood Relation", 2),
  Q("Complete: AZ, BY, CX, ?", ["DW", "EV", "DU", "FW"], 0, "First letters A,B,C,D; second letters from the end Z,Y,X,W → DW.", "Reasoning", "Letter Series", 2),
  Q("How many days are there between 15 Aug and 2 Oct (excluding both end dates)?", ["47", "48", "46", "49"], 0, "Days strictly between: Aug 16–31 = 16 days, all of September = 30, Oct 1 = 1 day. Total 16 + 30 + 1 = 47.", "Reasoning", "Calendar", 3),
  Q("Odd one out: January, March, May, June", ["June", "January", "March", "May"], 0, "June has 30 days; the others have 31.", "Reasoning", "Odd One Out", 1),
  Q("If '→' means +, '×' means −, and value of 8 → 4 × 2 is:", ["10", "14", "6", "12"], 0, "Replace: 8 + 4 − 2 = 10.", "Reasoning", "Symbol Operations", 2),
  Q("Statements: 'Some doctors are teachers. All teachers are honest.' Sure conclusion:", ["Some doctors are honest", "All doctors are honest", "No doctor is honest", "Some honest are not doctors"], 0, "The doctor-teachers are definitely honest → some doctors are honest.", "Reasoning", "Syllogism", 3),

  /* ---------- English (+8) ---------- */
  Q("Change to passive: 'The teacher punished the boy.'", ["The boy is punished by the teacher.", "The boy was punished by the teacher.", "The boy has punished by the teacher.", "The boy punished by the teacher."], 1, "Past simple active → was/were + past participle: The boy was punished…", "English", "Voice Change", 2),
  Q("Direct to indirect: He said, 'I am busy today.'", ["He said that he is busy today.", "He said that he was busy that day.", "He said that I was busy today.", "He says he was busy."], 1, "Past reporting verb: am→was, today→that day.", "English", "Narration", 3),
  Q("Fill in: One of the boys ___ absent yesterday.", ["were", "was", "are", "have"], 1, "'One of the…' takes a singular verb: was.", "English", "Subject-Verb Agreement", 2),
  Q("Antonym of 'Ancient' is:", ["Old", "Modern", "Antique", "Early"], 1, "Ancient ↔ modern.", "English", "Antonyms", 1),
  Q("Phrasal verb: 'Put off' means:", ["Wear", "Postpone", "Cancel forever", "Start"], 1, "Put off = delay/postpone.", "English", "Phrasal Verbs", 2),
  Q("Correct spelling:", ["Occassion", "Occasion", "Ocassion", "Occation"], 1, "Occasion — double c, single s.", "English", "Spelling", 1),
  Q("Fill in: I prefer tea ___ coffee.", ["than", "to", "from", "over only"], 1, "'Prefer' takes 'to', not 'than': prefer tea to coffee.", "English", "Prepositions", 3),
  Q("Choose the correctly punctuated sentence:", ["Ram said \"I am happy.\"", "Ram said, \"I am happy.\"", "Ram said I am happy.", "Ram, said I am happy"], 1, "Reporting clause takes a comma before the quote: Ram said, \"I am happy.\"", "English", "Grammar", 2),

  /* ---------- GK & WB Special (+8) ---------- */
  Q("West Bengal's 'Duare Sarkar' programme mainly means:", ["Online-only services", "Government services delivered at doorstep camps", "A new tax", "A housing board"], 1, "Duare Sarkar camps bring scheme services (Swasthya Sathi, Khadyasathi etc.) to people's doorsteps — scheme names change; verify current rounds officially.", "GK & WB Special", "WB Schemes", 2),
  Q("'Kanyashree' scheme of West Bengal supports:", ["Farm loans", "Girls' education & delaying early marriage", "Only college boys", "Pensions"], 1, "Kanyashree (2013, UN-awarded) gives scholarships/annual grants to schoolgirls to continue education.", "GK & WB Special", "WB Schemes", 2),
  Q("'Swasthya Sathi' is West Bengal's:", ["Crop insurance", "Cashless health insurance card scheme", "Road project", "Water mission"], 1, "Swasthya Sathi provides cashless family health cover through empanelled hospitals.", "GK & WB Special", "WB Schemes", 2),
  Q("'Sabuj Sathi' scheme distributes:", ["Books", "Bicycles to school students", "Laptops to all", "Uniforms only"], 1, "Sabuj Sathi gives free bicycles to students (Classes IX–XII of govt schools).", "GK & WB Special", "WB Schemes", 2),
  Q("The Kolkata Metro's first run (1984) was between:", ["Dum Dum–Tollygunge fully", "Esplanade–Bhowanipore (a section)", "Howrah–Sealdah", "Airport–Garia"], 1, "India's first metro ran a small Esplanade–Bhowanipore stretch in 1984; the full Dum Dum–Tollygunge line came later.", "GK & WB Special", "WB GK", 3),
  Q("West Bengal's only 'dry port' (inland container depot major) is at:", ["Durgapur region (Panagarh ICD)", "Siliguri only tea depot", "Haldia sea port itself", "Kharagpur air base"], 0, "The Panagarh (Durgapur) Inland Container Depot serves as a dry port for EXIM cargo in the region.", "GK & WB Special", "WB GK", 3),
  Q("The famous 'Chhau dance' masks come from:", ["Purulia (Charida village)", "Darjeeling", "Murshidabad", "Cooch Behar"], 0, "Charida in Purulia is famed for Chhau masks (Gambhir Singh Mura tradition).", "GK & WB Special", "WB Culture", 2),
  Q("Bankim Chandra composed 'Vande Mataram' as part of the novel:", ["Anandamath", "Durgeshnandini", "Kapalkundala", "Devi Chaudhurani"], 0, "The song appears in Anandamath (1882).", "GK & WB Special", "WB Culture", 2),

  /* ---------- History (+8) ---------- */
  Q("The 'Subsidiary Alliance' system was introduced by:", ["Lord Wellesley", "Lord Dalhousie", "Warren Hastings", "Lord Cornwallis"], 0, "Wellesley's alliances made Indian states keep British troops at their own cost.", "History", "Modern India", 2),
  Q("The Doctrine of Lapse annexed Satara first in:", ["1848", "1856", "1801", "1824"], 0, "Satara (1848) was Dalhousie's first lapse annexation.", "History", "Modern India", 3),
  Q("The Permanent Settlement (1793) fixed revenue with:", ["Peasants directly", "Zamindars", "Village heads only", "Company servants"], 1, "Cornwallis settled with zamindars as proprietors (Bengal, Bihar, Odisha).", "History", "Modern India", 2),
  Q("Ryotwari system was mainly introduced in:", ["Bengal", "Madras & Bombay presidencies", "Punjab only", "Assam only"], 1, "Thomas Munro's Ryotwari settled directly with ryots in Madras/Bombay areas.", "History", "Modern India", 2),
  Q("The 'Safety Valve' theory is attached to the founding of:", ["Muslim League", "Indian National Congress", "INA", "Home Rule League"], 1, "Critics said Congress (1885) was Hume's 'safety valve' for discontent.", "History", "Modern India", 3),
  Q("The Ilbert Bill controversy (1883) was during the viceroyalty of:", ["Lord Ripon", "Lord Lytton", "Lord Curzon", "Lord Minto"], 0, "Ripon's bill to let Indian judges try Europeans sparked fierce European opposition.", "History", "Modern India", 3),
  Q("The Vernacular Press Act (1878) was passed by:", ["Lord Lytton", "Lord Ripon", "Lord Mayo", "Lord Northbrook"], 0, "Lytton's Act gagged Indian-language newspapers; Ripon repealed it.", "History", "Modern India", 2),
  Q("Bengal's first Lieutenant Governor under the 1853 arrangement / Bengal Presidency split discussions culminated in Bihar-Orissa separation in:", ["1905", "1912", "1866", "1893"], 1, "Bihar & Orissa became a separate province in 1912 (Delhi Durbar announcements).", "History", "Modern India", 3),

  /* ---------- Indian Polity (+8) ---------- */
  Q("Directive Principles are borrowed mainly from the constitution of:", ["USA", "Ireland", "Canada", "Australia"], 1, "Part IV DPSPs follow the Irish model.", "Indian Polity", "Constitution", 2),
  Q("Which DPSP relates to free legal aid?", ["Article 38", "Article 39A", "Article 43", "Article 48A"], 1, "Article 39A (added 1976) — free legal aid & equal justice.", "Indian Polity", "DPSP", 3),
  Q("Article 44 of the Constitution speaks of:", ["Uniform Civil Code", "Village panchayats", "Cow protection", "Prohibition"], 0, "Art 44: State shall endeavour a Uniform Civil Code (DPSP).", "Indian Polity", "DPSP", 2),
  Q("The idea of 'Fundamental Duties' was borrowed from:", ["USSR (Russia)", "Japan only name", "France", "Germany"], 0, "Duties were inspired by the USSR constitution (Swaran Singh Committee).", "Indian Polity", "Fundamental Duties", 2),
  Q("Right to vote in India is a:", ["Fundamental Right", "Constitutional/Legal right", "Natural right", "Moral right"], 1, "Voting is a constitutional right (Art 326) shaped by law — not in Part III.", "Indian Polity", "Rights", 3),
  Q("Article 21A guarantees free & compulsory education to ages:", ["5–12", "6–14", "3–18", "14–18"], 1, "6–14 years (RTE Act implements it).", "Indian Polity", "Rights", 1),
  Q("The President can proclaim financial emergency under:", ["Art 352", "Art 356", "Art 360", "Art 365"], 2, "Article 360 — financial emergency (never proclaimed so far).", "Indian Polity", "Emergency", 2),
  Q("'Judicial review' in India flows from articles like:", ["Art 13 & 32/226", "Only Art 370", "Art 51A", "Art 263"], 0, "Art 13 plus writ powers (32/226) give courts review of laws.", "Indian Polity", "Judiciary", 3),

  /* ---------- Geography (+8) ---------- */
  Q("Igneous rocks are formed from:", ["Sediments", "Cooling of molten magma/lava", "Only pressure", "Plant remains"], 1, "Granite & basalt form when magma/lava cools and solidifies.", "Geography", "Rocks", 2),
  Q("Marble is the metamorphic form of:", ["Sandstone", "Limestone", "Shale", "Coal"], 1, "Heat/pressure turns limestone into marble; sandstone→quartzite, shale→slate.", "Geography", "Rocks", 2),
  Q("The Deccan plateau is largely made of:", ["Granite only", "Basalt (lava) rocks", "Sandstone", "Marble"], 1, "Flood-basalt lava flows built the Deccan traps.", "Geography", "Physical", 2),
  Q("An active volcano 'Barren Island' belongs to:", ["Lakshadweep", "Andaman & Nicobar", "Odisha coast", "Gujarat"], 1, "Barren Island (Andaman Sea) is India's active volcano.", "Geography", "Physical", 2),
  Q("Earthquakes are measured in magnitude by:", ["Barometer", "Richter scale", "Beaucourt scale", "pH scale"], 1, "Richter (and modern moment magnitude) scales measure energy; Mercalli measures intensity/effects.", "Geography", "Physical", 2),
  Q("The point inside Earth where an earthquake starts is:", ["Epicentre", "Focus (hypocentre)", "Crater", "Fault line end"], 1, "Focus/hypocentre is underground; epicentre is the surface point above it.", "Geography", "Physical", 2),
  Q("'Ring of Fire' surrounds which ocean?", ["Atlantic", "Pacific", "Indian", "Arctic"], 1, "The Pacific rim hosts most active volcanoes & quakes.", "Geography", "Physical", 1),
  Q("Tsunami is mainly caused by:", ["Cyclones", "Undersea earthquakes", "Full moon", "River floods"], 1, "Seabed quakes displace huge water volumes → tsunami waves.", "Geography", "Physical", 2),

  /* ---------- General Science (+8) ---------- */
  Q("Night blindness is caused by deficiency of:", ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin B12"], 0, "Vitamin A (retinol) is essential for low-light vision.", "General Science", "Nutrition", 1),
  Q("Scurvy is prevented by:", ["Vitamin D", "Vitamin C", "Iron", "Calcium"], 1, "Vitamin C (citrus, amla) prevents scurvy (bleeding gums).", "General Science", "Nutrition", 1),
  Q("Rickets in children is due to lack of:", ["Vitamin A", "Vitamin D & calcium", "Vitamin K", "Protein only"], 1, "Vitamin D helps absorb calcium; deficiency softens bones (rickets/osteomalacia).", "General Science", "Nutrition", 2),
  Q("Anaemia is commonly due to deficiency of:", ["Iodine", "Iron", "Zinc", "Fluoride"], 1, "Iron is needed to make haemoglobin; its lack → anaemia.", "General Science", "Nutrition", 1),
  Q("Kwashiorkor in children is mainly due to severe lack of:", ["Fats", "Proteins", "Vitamins", "Water"], 1, "Protein-energy malnutrition: kwashiorkor (protein lack) & marasmus (overall energy lack).", "General Science", "Nutrition", 3),
  Q("Which mineral keeps bones/teeth strong along with Vitamin D?", ["Iron", "Calcium", "Sodium", "Copper"], 1, "Calcium (milk, ragi, leafy greens) builds bones & teeth.", "General Science", "Nutrition", 1),
  Q("Beri-beri is caused by deficiency of:", ["Vitamin B1 (thiamine)", "Vitamin A", "Vitamin E", "Vitamin K"], 0, "Thiamine (B1) lack → beri-beri affecting nerves & heart.", "General Science", "Nutrition", 2),
  Q("Pellagra is linked with deficiency of:", ["Niacin (Vitamin B3)", "Vitamin C", "Vitamin D", "Biotin only"], 0, "Niacin deficiency causes pellagra (dermatitis, diarrhoea, dementia).", "General Science", "Nutrition", 3),

  /* ---------- Computer Basics (+8) ---------- */
  Q("1 Terabyte (TB) equals (exam convention):", ["1000 KB", "1024 GB", "1024 MB", "100 GB"], 1, "1024 KB=1MB, 1024 MB=1GB, 1024 GB=1TB (binary convention used in exams).", "Computer Basics", "Memory", 2),
  Q("Which is the largest among these?", ["1 GB", "1024 KB", "2048 MB (2 GB)", "500 MB"], 2, "2048 MB = 2 GB — larger than 1 GB, 500 MB and 1024 KB (1 MB).", "Computer Basics", "Memory", 2),
  Q("The first generation of computers used:", ["Transistors", "Vacuum tubes", "IC chips", "Microprocessors"], 1, "First generation (1940s–50s) ran on vacuum tubes; transistors came 2nd, ICs 3rd, VLSI/microprocessor 4th.", "Computer Basics", "Fundamentals", 3),
  Q("ENIAC is remembered as an early:", ["Laptop", "Electronic general-purpose computer", "Printer", "Mobile phone"], 1, "ENIAC (1945) was among the first electronic general-purpose computers.", "Computer Basics", "Fundamentals", 3),
  Q("An 'operating system' mainly:", ["Types letters", "Manages hardware & runs applications", "Prints photos", "Designs websites"], 1, "The OS (Windows, Android, Linux) manages memory, files and apps.", "Computer Basics", "Fundamentals", 1),
  Q("'Ctrl + V' is the shortcut for:", ["Copy", "Paste", "Cut", "Save"], 1, "Ctrl+C copy, Ctrl+X cut, Ctrl+V paste, Ctrl+S save.", "Computer Basics", "Fundamentals", 1),
  Q("A website's address typed in the browser is called:", ["IP only", "URL", "HTML", "Server"], 1, "URL = Uniform Resource Locator, the web address.", "Computer Basics", "Internet", 1),
  Q("Which file extension usually indicates an image?", [".docx", ".jpg", ".xlsx", ".mp3"], 1, ".jpg/.png are images; .docx document, .xlsx sheet, .mp3 audio.", "Computer Basics", "Fundamentals", 1),

  /* ---------- Child Pedagogy (TET) (+8) ---------- */
  Q("Howard Gardner is famous for the theory of:", ["Multiple Intelligences", "Classical conditioning", "Psychoanalysis", "Trial & error"], 0, "Gardner proposed many intelligences (musical, bodily, interpersonal…), not one IQ.", "Child Pedagogy (TET)", "Intelligence", 2),
  Q("'Creativity' thinking mainly involves:", ["Convergent thinking only", "Divergent thinking", "Memorising", "Copying"], 1, "Creative minds produce many different ideas — divergent thinking (Guilford).", "Child Pedagogy (TET)", "Creativity", 2),
  Q("A gifted child in class best grows with:", ["Only repetition", "Enrichment & challenging tasks", "Skipping all basics", "Isolation"], 1, "Enrichment (deeper, open-ended work) nurtures gifted learners.", "Child Pedagogy (TET)", "Individual Differences", 2),
  Q("Inclusive education means:", ["Separate schools only", "All children learning together with support", "Only toppers together", "Home tuition only"], 1, "Inclusion brings children with diverse needs into common classrooms with support.", "Child Pedagogy (TET)", "Inclusive Education", 2),
  Q("Learning disability in reading is called:", ["Dyscalculia", "Dyslexia", "Dysgraphia", "ADHD only"], 1, "Dyslexia = reading difficulty; dyscalculia = maths; dysgraphia = writing.", "Child Pedagogy (TET)", "Learning Disability", 2),
  Q("The term 'CWSN' stands for:", ["Children With Special Needs", "Child Welfare Social Network", "Central School Network", "Children With Sports Needs"], 0, "CWSN is the standard inclusive-education term.", "Child Pedagogy (TET)", "Inclusive Education", 2),
  Q("'Zone of Proximal Development' says learning is best when tasks are:", ["Far too easy", "Just beyond solo ability, with guidance", "Impossible", "Only exams"], 1, "Vygotsky's ZPD: guided challenge grows the child fastest.", "Child Pedagogy (TET)", "Learning Theories", 2),
  Q("Continuous & Comprehensive Evaluation (CCE) stresses:", ["One final exam only", "Regular assessment of scholastic + co-scholastic growth", "Only marks", "Only attendance"], 1, "CCE tracks learning continuously across academics, skills and attitudes.", "Child Pedagogy (TET)", "Assessment", 2),

  /* ---------- Indian Economy (+8) ---------- */
  Q("Repo rate is the rate at which:", ["Banks lend to public", "RBI lends to banks", "Banks keep cash", "Govt borrows abroad"], 1, "Repo = RBI's lending rate to banks against securities; raising it fights inflation.", "Indian Economy", "Banking", 2),
  Q("Reverse repo rate is:", ["RBI borrows from banks (absorbs liquidity)", "Banks borrow from RBI", "Loan rate to farmers", "FD rate"], 0, "Reverse repo: banks park surplus funds with RBI and earn this rate.", "Indian Economy", "Banking", 2),
  Q("CRR (Cash Reserve Ratio) is the share of deposits banks must keep:", ["With themselves in any form", "As cash with RBI", "As gold bonds only", "In shares"], 1, "CRR balances sit with RBI; SLR is kept by banks in liquid assets.", "Indian Economy", "Banking", 3),
  Q("An increase in repo rate generally makes loans:", ["Cheaper", "Costlier", "Unchanged", "Free"], 1, "Higher repo → banks' cost rises → lending rates rise → demand cools.", "Indian Economy", "Banking", 2),
  Q("RBI's 'Monetary Policy Committee' has how many members?", ["3", "6", "9", "12"], 1, "MPC: 6 members (3 RBI + 3 Govt-appointed), Governor chairs with casting vote.", "Indian Economy", "Banking", 3),
  Q("Inflation target set for RBI is mainly:", ["CPI 4% ± 2%", "WPI 10%", "GDP 8%", "Zero always"], 0, "India targets CPI inflation 4% within a 2–6% band.", "Indian Economy", "Banking", 3),
  Q("'Open Market Operations' means RBI:", ["Opens new branches", "Buys/sells govt securities to manage liquidity", "Sells gold only", "Prints notes directly"], 1, "OMO buying injects money; selling absorbs it.", "Indian Economy", "Banking", 3),
  Q("The 'bank rate' historically is:", ["Rate for very long-term RBI lending to banks", "Savings account rate", "Credit card rate", "FD rate"], 0, "Bank rate = RBI's long-term lending/rediscount rate (now aligned with MSF/penal rates).", "Indian Economy", "Banking", 3),

  /* ---------- Bengali / বাংলা (+8) ---------- */
  Q("'টুনটুনির বই' কার লেখা?", ["Upendrokishore Ray Chowdhury", "Sukumar Ray", "দক্ষিণারঞ্জন মিত্র মজুমদার", "যোগীন্দ্রনাথ সরকার"], 0, "Upendrokishore Ray Chowdhuryর 'টুনটুনির বই' শিশুসাহিত্যের ধ্রুপদি।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'ঠাকুরমার ঝুলি' সংকলক:", ["দক্ষিণারঞ্জন মিত্র মজুমদার", "Upendrokishore", "Sukumar Ray", "লীলা মজুমদার"], 0, "দক্ষিণারঞ্জন মিত্র মজুমদারের 'ঠাকুরমার ঝুলি' (১৯০৭) রূপকথার ভাণ্ডার।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'আবোল তাবোল' কার রচনা?", ["Sukumar Ray", "Upendrokishore", "সত্যেন্দ্রনাথ দত্ত", "নজরুল"], 0, "Sukumar Ray-এর 'আবোল তাবোল' অর্থহীন-ছন্দের (nonsense) শ্রেষ্ঠ নমুনা।", "Bengali / বাংলা", "সাহিত্য", 1),
  Q("'হ-য-ব-র-ল' কার সৃষ্টি?", ["Sukumar Ray", "লীলা মজুমদার", "শিবরাম চক্রবর্তী", "নারায়ণ গঙ্গোপাধ্যায়"], 0, "'হ-য-ব-র-ল' ও Sukumar Ray-এর বিখ্যাত কল্পকাহিনি।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'ফেলুদা' চরিত্রের স্রষ্টা:", ["Satyajit Ray", "শরদিন্দু বন্দ্যোপাধ্যায়", "Sunil Gangopadhyay", "অতীন বন্দ্যোপাধ্যায়"], 0, "Satyajit Ray-এর গোয়েন্দা ফেলুদা (প্রদোষ চন্দ্র মিত্র); শরদিন্দুর সৃষ্টি ব্যোমকেশ।", "Bengali / বাংলা", "সাহিত্য", 1),
  Q("'ব্যোমকেশ বক্সী' কার সৃষ্টি?", ["শরদিন্দু বন্দ্যোপাধ্যায়", "Satyajit Ray", "হেমেন্দ্রকুমার রায়", "নীহাররঞ্জন গুপ্ত"], 0, "শরদিন্দুর 'সত্যান্বেষী' ব্যোমকেশ বাঙালির প্রিয় গোয়েন্দা।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'কাকাবাবু' সিরিজের লেখক:", ["Sunil Gangopadhyay", "Samaresh Majumdar", "শীর্ষেন্দু মুখোপাধ্যায়", "অতীন বন্দ্যোপাধ্যায়"], 0, "Sunil Gangopadhyay-এর কাকাবাবু-সন্তু অভিযান সিরিজ কিশোরদের প্রিয়।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'প্রফেসর শঙ্কু' কার সৃষ্টি?", ["Satyajit Ray", "প্রেমেন্দ্র মিত্র (ঘনাদা খ্যাত)", "লীলা মজুমদার", "নারায়ণ সান্যাল"], 0, "Satyajit Ray-এর বিজ্ঞানী চরিত্র প্রফেসর ত্রিলোকেশ্বর শঙ্কু।", "Bengali / বাংলা", "সাহিত্য", 2),

  /* ---------- Hindi / हिन्दी (+8) ---------- */
  Q("'मधुशाला' के रचयिता:", ["हरिवंश राय बच्चन", "दिनकर", "निराला", "पंत"], 0, "हरिवंश राय बच्चन की 'मधुशाला' (1935) हिंदी की अमर काव्य-कृति है।", "Hindi / हिन्दी", "साहित्य", 1),
  Q("'कुरुक्षेत्र' काव्य के रचयिता:", ["रामधारी सिंह दिनकर", "मैथिलीशरण गुप्त", "जयशंकर प्रसाद", "सुभद्रा कुमारी चौहान"], 0, "दिनकर का 'कुरुक्षेत्र' (1946) युद्ध व शांति पर विचार-काव्य है।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("'झाँसी की रानी' कविता किसकी है?", ["सुभद्रा कुमारी चौहान", "महादेवी वर्मा", "मीराबाई", "सरोजिनी नायडू"], 0, "'खूब लड़ी मर्दानी…' सुभद्रा कुमारी चौहान की प्रसिद्ध कविता है।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("'नीरजा' व 'यामा' किसकी रचनाएँ हैं?", ["महादेवी वर्मा", "सुभद्रा कुमारी चौहान", "अमृता प्रीतम", "मन्नू भंडारी"], 0, "महादेवी वर्मा के काव्य-संग्रह: नीहार, रश्मि, नीरजा, यामा (ज्ञानपीठ)।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'परीक्षा गुरु' (1882) के लेखक:", ["श्रीनिवास दास", "भारतेन्दु", "प्रताप नारायण मिश्र", "बालमुकुंद गुप्त"], 0, "श्रीनिवास दास का 'परीक्षा गुरु' हिंदी का प्रथम उपन्यास माना जाता है।", "Hindi / हिन्दी", "साहित्य इतिहास", 3),
  Q("'चंद्रकांता' उपन्यास के लेखक:", ["देवकीनंदन खत्री", "प्रेमचंद", "किशोरीलाल गोस्वामी", "गोपालराम गहमरी"], 0, "देवकीनंदन खत्री की 'चंद्रकांता' तिलिस्मी उपन्यास-परंपरा की शुरुआत है।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("'तमस' उपन्यास के लेखक:", ["भीष्म साहनी", "कमलेश्वर", "मोहन राकेश", "राजेंद्र यादव"], 0, "भीष्म साहनी का 'तमस' विभाजन की पृष्ठभूमि पर लिखा महान उपन्यास है।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'मैला आँचल' के लेखक:", ["फणीश्वरनाथ रेणु", "नागार्जुन", "राही मासूम रज़ा", "श्रीलाल शुक्ल"], 0, "रेणु का 'मैला आँचल' (1954) आंचलिक उपन्यास की श्रेष्ठ कृति है।", "Hindi / हिन्दी", "साहित्य", 3),
];
