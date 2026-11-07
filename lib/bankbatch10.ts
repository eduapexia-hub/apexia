/* Apexia · Content Batch 11 — STEP 33. 104 ORIGINAL explained questions
   (13 sections ×8): trains-time graphs, constitutional amendments depth,
   atmosphere/ocean currents, endocrine glands, software licencing & AI basics,
   RTE/NCF depth, Mughal administration. Facts verified; reasons simple-first. */
import type { BankQ } from "./questionbank";

const Q = (q: string, options: string[], answer: number, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ =>
  ({ q, options, answer, why, subject, topic, source: "Content Batch · Step 33", sourceType: "ORIGINAL", difficulty });

export const batch10Questions: BankQ[] = [
  /* ---------- Mathematics (+8) ---------- */
  Q("A train passes a 220 m platform in 20 sec at 72 km/h. Train length is:", ["180 m", "200 m", "220 m", "400 m"], 0, "72 km/h = 20 m/s. In 20 sec it covers 400 m = train + platform. Train = 400−220 = 180 m.", "Mathematics", "Speed & Distance", 3),
  Q("If 3 men or 4 women finish a work in 43 days, 7 men and 5 women together will finish it in:", ["12 days", "18 days", "15 days", "24 days"], 0, "Total work = 3 men × 43 = 129 man-days. Since 4 women = 3 men, 5 women = 3.75 men. Team = 7 + 3.75 = 10.75 men. Days = 129 ÷ 10.75 = 12.", "Mathematics", "Time & Work", 3),
  Q("A bar graph shows sales: Mon 20, Tue 30, Wed 25, Thu 35. Average daily sale is:", ["27.5", "26", "28", "30"], 0, "Total 110 ÷ 4 = 27.5.", "Mathematics", "Data Interpretation", 2),
  Q("The price of sugar rises 25%. By how much % must consumption fall to keep expenditure same?", ["25%", "20%", "16⅔%", "30%"], 1, "Use 100/(100+25) trick: reduction = 25/125 × 100 = 20%.", "Mathematics", "Percentage", 3),
  Q("HCF and LCM of 48 and 64 (product check) — LCM is:", ["192", "128", "256", "96"], 0, "48=2⁴×3, 64=2⁶. LCM = 2⁶×3 = 192. (HCF 16; 16×192 = 3072 = 48×64 ✓)", "Mathematics", "HCF-LCM", 2),
  Q("A cone and cylinder have same base radius and height. Ratio of volumes (cone:cylinder) is:", ["1:3", "1:2", "3:1", "2:3"], 0, "Cone = ⅓πr²h; cylinder = πr²h → 1:3.", "Mathematics", "Mensuration", 2),
  Q("The interest on ₹9,000 at 6% p.a. compounded half-yearly for 1 year is:", ["₹540", "₹548.10", "₹531", "₹560"], 1, "Half-year rate 3%: 9000×1.03² = 9548.10 → CI = ₹548.10.", "Mathematics", "Interest", 3),
  Q("Mode of 2, 5, 2, 7, 2, 9, 5 is:", ["5", "2", "7", "9"], 1, "2 appears most often (3 times).", "Mathematics", "Statistics", 1),

  /* ---------- Reasoning (+8) ---------- */
  Q("If 'SUN' is coded as 'QSL' (−2 each), 'MOON' is:", ["KMMK", "KMML", "JMML", "KNNL"], 1, "M→K, O→M, O→M, N→L → KMML.", "Reasoning", "Coding-Decoding", 2),
  Q("Complete: 2, 3, 7, 16, 32, ?", ["57", "48", "64", "45"], 0, "Differences: 1, 4, 9, 16 — squares! Next difference 25 → 32+25 = 57.", "Reasoning", "Number Series", 3),
  Q("Six people sit around a circle. A is between B and C. D is opposite A. E is next to D. Who is between D and B if F completes and order is B-A-C-E-D-F (clockwise)? Between D and B sits:", ["E", "F", "C", "A"], 1, "In the given circular order, D's neighbours are E and F; B's neighbours are A and F. Between D and B on the short side sits F.", "Reasoning", "Seating", 3),
  Q("If it was Friday on 1 January, and the year is not a leap year, 31 December is:", ["Friday", "Saturday", "Thursday", "Sunday"], 0, "365 days = 52 weeks + 1 day. Jan 1 Friday → Dec 31 also Friday (364 days later = same weekday).", "Reasoning", "Calendar", 3),
  Q("A girl introduces a boy as 'the son of my mother's husband's daughter'. The boy is her:", ["Brother", "Nephew (sister's son)", "Son", "Cousin"], 1, "Mother's husband = father. Father's daughter = her sister. Sister's son = nephew.", "Reasoning", "Blood Relation", 3),
  Q("Find the missing number: 3, 15, 35, 63, ?", ["95", "99", "80", "120"], 1, "Pattern n²−1 shifted: 2²−1=3, 4²−1=15, 6²−1=35, 8²−1=63, 10²−1=99 (even squares minus 1).", "Reasoning", "Number Series", 3),
  Q("Statement: 'All pens are books. Some books are chairs.' Conclusion 'Some pens are chairs' is:", ["True", "Not necessarily true", "False always", "Both"], 1, "Pens may lie outside the chair part of books. No sure link — not necessarily true.", "Reasoning", "Syllogism", 3),
  Q("Which capital letter looks exactly the same in a mirror?", ["H", "F", "G", "J"], 0, "H has both vertical and horizontal symmetry, so its mirror image is identical. F, G and J flip visibly.", "Reasoning", "Mirror Image", 2),

  /* ---------- English (+8) ---------- */
  Q("Choose the correct sentence for an action continuing from morning till now:", ["I am working since morning.", "I have been working since morning.", "I was working since morning.", "I work since morning."], 1, "Actions continuing from a past point to now take present perfect continuous: have been + verb-ing + since/for.", "English", "Tenses", 2),
  Q("Choose correct: 'Not only he but also his friends ___ invited.'", ["was", "were", "is", "has"], 1, "With 'not only…but also', verb agrees with the nearer subject (friends) → were.", "English", "Subject-Verb Agreement", 3),
  Q("Fill in: The committee submitted its report ___ time.", ["in", "on", "at", "by the"], 0, "'In time' means before the deadline; 'on time' means exactly at the fixed moment. Submitting a report before its deadline takes 'in time'.", "English", "Prepositions", 3),
  Q("Synonym of 'Vivid' is:", ["Dull", "Clear & bright", "Weak", "Vague"], 1, "Vivid = clear, bright, strongly felt.", "English", "Synonyms", 1),
  Q("One word: 'A speech delivered without preparation' —", ["Debate", "Extempore", "Lecture", "Oration"], 1, "Extempore = spoken without preparation.", "English", "One Word", 2),
  Q("Idiom: 'In the blink of an eye' means:", ["Slowly", "Very quickly", "Carefully", "Secretly"], 1, "Something happening in the blink of an eye happens instantly.", "English", "Idioms", 1),
  Q("Correct sentence:", ["The sceneries of Darjeeling are beautiful.", "The scenery of Darjeeling is beautiful.", "The sceneries of Darjeeling is beautiful.", "Scenery are beautiful."], 1, "'Scenery' is uncountable — no plural, singular verb.", "English", "Grammar", 2),
  Q("Fill in the tag: 'You are coming, ___?'", ["are you", "aren't you", "isn't it", "do you"], 1, "Positive statement takes a negative tag: aren't you?", "English", "Grammar", 2),

  /* ---------- GK & WB Special (+8) ---------- */
  Q("The 'Salt Lake Stadium' (Vivekananda Yuba Bharati Krirangan) is in:", ["Kolkata (Bidhannagar)", "Howrah", "Siliguri", "Durgapur"], 0, "The stadium stands in Bidhannagar (Salt Lake), Kolkata — among India's largest football stadiums.", "GK & WB Special", "Sports", 1),
  Q("Mohammedan Sporting Club of Kolkata was founded in:", ["1889", "1891", "1911", "1920"], 1, "Mohammedan Sporting was founded in 1891; Mohun Bagan in 1889; East Bengal in 1920.", "GK & WB Special", "Sports", 3),
  Q("The first Indian football club to win the IFA Shield defeating a British regimental team (1911) was:", ["East Bengal", "Mohun Bagan", "Mohammedan", "Aryan Club"], 1, "Mohun Bagan's barefoot heroes beat East Yorkshire Regiment in 1911.", "GK & WB Special", "Sports", 2),
  Q("Bengal's 'Nabanna' is a harvest festival celebrating:", ["New rice (aman harvest)", "Monsoon arrival", "New Year only", "Fishing season"], 0, "Nabanna celebrates the new aman rice harvest (Agrahayan).", "GK & WB Special", "WB Culture", 2),
  Q("'Poush Sankranti' is also famous in Bengal for:", ["Kite flying only", "Pitha-puli (rice cakes) festival", "Boat race", "Book fair"], 1, "Poush Parbon is celebrated with pitha, puli and patishapta.", "GK & WB Special", "WB Culture", 1),
  Q("The 'Ganga Sagar Mela' is held at the confluence of:", ["Hooghly & Bay of Bengal (Sagar Island)", "Teesta & Brahmaputra", "Padma & Meghna", "Damodar & Hooghly"], 0, "Lakhs gather at Sagar Island where the Ganga meets the sea, on Makar Sankranti.", "GK & WB Special", "WB Culture", 2),
  Q("Shantiniketan's 'Poush Mela' was started during the time of:", ["Rabindranath Tagore", "Debendranath Tagore", "Dwarkanath Tagore", "Rathindranath only"], 1, "Debendranath Tagore began the Poush Mela tradition (with Brahmo fair roots); Rabindranath expanded it.", "GK & WB Special", "WB Culture", 3),
  Q("Kolkata's famous 'Kumartuli' is known for:", ["Terracotta horses", "Clay idol making (Durga idols)", "Silk weaving", "Brass work"], 1, "Kumartuli potters craft Kolkata's Durga idols.", "GK & WB Special", "WB Culture", 1),

  /* ---------- History (+8) ---------- */
  Q("The Zabt system of land revenue measurement is associated with:", ["Sher Shah only", "Akbar & Todar Mal", "Aurangzeb", "Babur"], 1, "Raja Todar Mal, Akbar's revenue minister, systematised Zabt (measured land assessment).", "History", "Medieval India", 3),
  Q("The 'Din-i-Ilahi' was promulgated by:", ["Babur", "Akbar (1582)", "Jahangir", "Shah Jahan"], 1, "Akbar propounded Din-i-Ilahi/Tauhid-i-Ilahi in 1582 — a courtly ethical order, not a mass religion.", "History", "Medieval India", 2),
  Q("The Mughal painting reached a high point under:", ["Babur", "Jahangir", "Aurangzeb", "Humayun only"], 1, "Jahangir, a nature lover, took Mughal miniature painting to its peak.", "History", "Medieval India", 2),
  Q("The 'Red Fort' of Delhi was built by:", ["Akbar", "Shah Jahan", "Aurangzeb", "Babur"], 1, "Shah Jahan built the Red Fort (Shahjahanabad) in 1638–48; Agra Fort is mainly Akbar's.", "History", "Medieval India", 1),
  Q("Shivaji's council of ministers was called:", ["Ashtapradhan", "Navaratna", "Mantri Parishad only", "Panchayat"], 0, "The Ashtapradhan Mandal had eight ministers (Peshwa chief among them).", "History", "Medieval India", 3),
  Q("The Third Battle of Panipat weakened most:", ["Mughals terminally only", "Maratha power in North India", "British", "Afghans permanently"], 1, "1761 broke Maratha expansion in the north (though they recovered partially later).", "History", "Medieval India", 2),
  Q("The 'Battle of Plassey' was fought on the banks of which river?", ["Hooghly (Bhagirathi)", "Damodar", "Padma", "Ichamati"], 0, "Plassey (Palashi) field lay by the Bhagirathi-Hooghly in Nadia.", "History", "Modern India", 3),
  Q("After Buxar, the Treaty of Allahabad (1765) gave the Company:", ["Only trade rights", "Diwani of Bengal, Bihar & Odisha", "Delhi throne", "Madras"], 1, "Shah Alam II granted Diwani (revenue rights) to the East India Company.", "History", "Modern India", 2),

  /* ---------- Indian Polity (+8) ---------- */
  Q("The 42nd Amendment (1976) is called 'Mini Constitution' because it:", ["Shortened the Constitution", "Made sweeping changes (Preamble words, Duties, Directive changes)", "Added 1 article", "Only renamed articles"], 1, "It inserted 'Socialist, Secular', added Fundamental Duties (Part IV-A) and made many structural changes.", "Indian Polity", "Amendments", 2),
  Q("The 44th Amendment (1978) mainly:", ["Added Duties", "Removed Right to Property from Fundamental Rights", "Created Panchayats", "Lowered voting age"], 1, "It deleted Article 31 (property) making it a legal right under 300A, and protected Articles 20-21 even in Emergency.", "Indian Polity", "Amendments", 2),
  Q("The 52nd Amendment (1985) relates to:", ["Anti-defection (Tenth Schedule)", "Panchayati Raj", "GST", "Education"], 0, "Anti-defection law came via the 52nd Amendment.", "Indian Polity", "Amendments", 2),
  Q("The 61st Amendment lowered the voting age to 18 in:", ["1985", "1988", "1991", "1978"], 1, "61st Amendment Act, 1988 (effective 1989).", "Indian Polity", "Amendments", 2),
  Q("The 86th Amendment (2002) is linked with:", ["Right to Education (21A + duty change)", "GST", "Women reservation", "Anti-defection"], 0, "It added Article 21A, changed Article 45, and added the 11th Fundamental Duty.", "Indian Polity", "Amendments", 2),
  Q("The 97th Amendment (2011) gave constitutional status to:", ["Cooperative societies", "Municipalities", "Tribunals", "Commissions"], 0, "Cooperative societies got constitutional recognition (Part IX-B).", "Indian Polity", "Amendments", 3),
  Q("The 101st Amendment enabled:", ["GST", "EWS reservation", "Panchayats", "Education"], 0, "101st Amendment (2016) introduced the Goods and Services Tax framework.", "Indian Polity", "Amendments", 2),
  Q("The 103rd Amendment (2019) provided:", ["10% reservation for Economically Weaker Sections (EWS)", "Women reservation", "OBC creamy layer rule", "SC promotion quota"], 0, "EWS quota in education and public employment came via the 103rd Amendment.", "Indian Polity", "Amendments", 3),

  /* ---------- Geography (+8) ---------- */
  Q("The layer of atmosphere where weather phenomena occur is:", ["Stratosphere", "Troposphere", "Ionosphere", "Exosphere"], 1, "All weather — clouds, rain, storms — happens in the troposphere (lowest layer).", "Geography", "Climate", 2),
  Q("Ozone layer is mainly found in:", ["Troposphere", "Stratosphere", "Mesosphere", "Thermosphere"], 1, "The ozone shield sits in the stratosphere, absorbing UV rays.", "Geography", "Climate", 2),
  Q("The westerlies blow between roughly:", ["Equator only", "30°–60° latitudes", "Poles", "0°–10°"], 1, "Westerlies flow in mid-latitudes (30°–60°) in both hemispheres.", "Geography", "Climate", 3),
  Q("El Niño is associated with warming of:", ["Atlantic", "Central/Eastern Pacific Ocean", "Indian Ocean only", "Arctic"], 1, "El Niño warms Pacific waters near Peru, often weakening India's monsoon.", "Geography", "Climate", 3),
  Q("The 'Horse Latitudes' are calm zones around:", ["Equator", "30° N/S subtropical highs", "60°", "Poles"], 1, "Subtropical high-pressure belts (~30°) are the horse latitudes.", "Geography", "Climate", 3),
  Q("Cyclones in the Bay of Bengal are most frequent during:", ["Winter only", "Pre & post-monsoon (Apr-May, Oct-Nov)", "Peak July", "January"], 1, "Severe Bay cyclones cluster before and after the monsoon.", "Geography", "Climate", 2),
  Q("The retreating monsoon brings rain mainly to:", ["Punjab", "Tamil Nadu coast (NE monsoon)", "Rajasthan", "Gujarat"], 1, "Oct–Dec north-east monsoon waters Tamil Nadu's coast.", "Geography", "Climate", 2),
  Q("'Norwesters' (Kalbaisakhi) hit Bengal in:", ["Mid-winter", "Summer afternoons (Mar-May)", "Post-monsoon", "Monsoon peak"], 1, "Kalbaisakhi are violent summer evening storms of Bengal & Assam.", "Geography", "Climate", 1),

  /* ---------- General Science (+8) ---------- */
  Q("Which gland is called the 'master gland'?", ["Thyroid", "Pituitary", "Adrenal", "Pancreas"], 1, "The pituitary controls many other endocrine glands.", "General Science", "Biology", 2),
  Q("Adrenaline is secreted by:", ["Liver", "Adrenal glands", "Spleen", "Kidney"], 1, "Adrenal glands (above kidneys) release adrenaline in stress — 'fight or flight'.", "General Science", "Biology", 2),
  Q("Thyroxine hormone requires which element for its formation?", ["Iron", "Iodine", "Calcium", "Zinc"], 1, "The thyroid needs iodine to make thyroxine; lack enlarges it (goitre).", "General Science", "Biology", 2),
  Q("Diabetes mellitus is linked to deficiency of:", ["Insulin", "Adrenaline", "Thyroxine", "Growth hormone"], 0, "Insulin from pancreas controls blood sugar; its shortage/action failure causes diabetes.", "General Science", "Biology", 1),
  Q("The largest endocrine gland is:", ["Pituitary", "Thyroid", "Pancreas", "Adrenal"], 1, "The thyroid is the largest purely endocrine gland (pancreas is mixed).", "General Science", "Biology", 3),
  Q("Photosynthesis releases oxygen that comes from:", ["CO₂", "Water (photolysis)", "Glucose", "Air"], 1, "Experiments show released O₂ comes from splitting water, not CO₂.", "General Science", "Biology", 3),
  Q("Respiration in cells releases energy in the form of:", ["ATP", "DNA", "Cellulose", "Starch"], 0, "Cellular respiration stores energy as ATP.", "General Science", "Biology", 2),
  Q("Which is the 'voice box'?", ["Pharynx", "Larynx", "Trachea", "Bronchus"], 1, "The larynx contains vocal cords — the voice box.", "General Science", "Biology", 1),

  /* ---------- Computer Basics (+8) ---------- */
  Q("'Open-source' software means:", ["Free of cost only", "Source code available to view/modify (licence-based)", "No licence ever", "Only for governments"], 1, "Open source gives access to source code under licences like GPL (often free, but freedom is about code).", "Computer Basics", "Fundamentals", 3),
  Q("Which of these is an open-source operating system?", ["Windows", "Linux", "macOS", "iOS"], 1, "Linux is the classic open-source OS; Android is built on the Linux kernel.", "Computer Basics", "Fundamentals", 2),
  Q("'AI' in modern apps like chat assistants stands for:", ["Automatic Internet", "Artificial Intelligence", "Advanced Input", "Applied Information"], 1, "AI systems learn patterns from data to generate answers, images and more.", "Computer Basics", "Technology", 1),
  Q("A computer program written by humans in code languages is converted to machine code by:", ["Scanner", "Compiler/Interpreter", "Printer", "Modem"], 1, "Compilers/interpreters translate code (Python, Java) into machine instructions.", "Computer Basics", "Fundamentals", 3),
  Q("Which is NOT a programming language?", ["Python", "Java", "HTML is a markup language (not programming)", "All are programming"], 2, "HTML structures web pages (markup); Python/Java are programming languages.", "Computer Basics", "Fundamentals", 3),
  Q("'QR code' stores information in:", ["Sound", "A square pattern of black & white modules", "Only numbers on paper", "Magnetic strip"], 1, "QR (Quick Response) codes encode data in a 2D pattern scanned by cameras.", "Computer Basics", "Technology", 2),
  Q("UPI payments require mainly:", ["Cash", "Linked bank account + PIN/MPIN on a phone app", "Cheque book", "Credit card only"], 1, "UPI transfers instantly between bank accounts using a phone and secret PIN — never share the PIN.", "Computer Basics", "Cyber Safety", 2),
  Q("Which practice protects your phone data best?", ["No lock screen", "Screen lock + official app-store downloads + updates", "Sharing OTP", "Rooting with unknown tools"], 1, "Lock, trusted sources and updates form the basic safety trio.", "Computer Basics", "Cyber Safety", 1),

  /* ---------- Child Pedagogy (TET) (+8) ---------- */
  Q("NCF 2005 was prepared under the chairmanship of:", ["Krishna Kumar committee for textbooks only", "Prof. Yash Pal (National Steering Committee)", "Kothari", "Mudaliar"], 1, "Prof. Yash Pal chaired the National Steering Committee for NCF 2005.", "Child Pedagogy (TET)", "Education Policy", 3),
  Q("The Kothari Commission (1964-66) is famous for recommending:", ["Only higher education", "Common school system & 'Education and National Development'", "Only vocational courses", "Private universities"], 1, "Kothari Commission viewed education as national development's key instrument.", "Child Pedagogy (TET)", "Education Policy", 3),
  Q("National Education Policy 2020 replaced the policy of:", ["1968", "1986", "1992 only name", "2005"], 1, "NEP 2020 succeeded the National Policy on Education 1986 (modified 1992).", "Child Pedagogy (TET)", "Education Policy", 2),
  Q("Under NEP 2020, the 10+2 structure is replaced by:", ["5+3+3+4", "8+4", "6+4+2", "10+2+3 same"], 0, "Foundational 5 + Preparatory 3 + Middle 3 + Secondary 4 (ages 3–18 design).", "Child Pedagogy (TET)", "Education Policy", 2),
  Q("RTE's Section 12 reservation in private schools is:", ["10%", "25% for EWS/disadvantaged", "50%", "5%"], 1, "Private unaided schools reserve 25% entry-level seats under RTE Sec. 12(1)(c).", "Child Pedagogy (TET)", "Education Policy", 2),
  Q("'No detention' debate under RTE was amended (2019) to allow detention at:", ["Classes 1-4", "Classes 5 & 8 with re-exam opportunity (state decision)", "Every class", "Class 12 only"], 1, "RTE Amendment 2019 permits holding back in Classes 5 and 8 after re-examination, as states decide.", "Child Pedagogy (TET)", "Education Policy", 3),
  Q("School Management Committee (SMC) under RTE consists largely of:", ["Officials only", "Parents/guardians (75%)", "Only teachers", "Students only"], 1, "SMCs are parent-majority bodies (three-fourths parents) for school oversight.", "Child Pedagogy (TET)", "Education Policy", 3),
  Q("'Learning outcomes' are:", ["Marks only", "What a learner is expected to know/do after learning", "Syllabus pages", "Exam dates"], 1, "NCERT learning outcomes define expected competencies per class & subject.", "Child Pedagogy (TET)", "Curriculum", 2),

  /* ---------- Indian Economy (+8) ---------- */
  Q("The 'Planning Commission' was replaced by NITI Aayog on:", ["1 Jan 2015", "15 Aug 2014", "26 Jan 2016", "1 Apr 2017"], 0, "NITI Aayog was formed on 1 January 2015.", "Indian Economy", "Institutions", 2),
  Q("The chairman of NITI Aayog is:", ["Finance Minister", "Prime Minister", "RBI Governor", "President"], 1, "The PM chairs NITI Aayog; a Vice-Chairperson handles daily work.", "Indian Economy", "Institutions", 1),
  Q("'Cooperative federalism' is the stated spirit of:", ["GST Council & NITI Aayog", "Only RBI", "SEBI", "Election Commission"], 0, "Both bodies emphasise Centre–States working together.", "Indian Economy", "Institutions", 2),
  Q("The GST Council is chaired by:", ["PM", "Union Finance Minister", "RBI Governor", "CAG"], 1, "The Union Finance Minister chairs the GST Council (Article 279A).", "Indian Economy", "Taxation", 2),
  Q("India's 'FRBM Act' targets mainly:", ["Foreign trade", "Fiscal deficit & government debt discipline", "Bank mergers", "Exports"], 1, "FRBM (2003) set fiscal-deficit and debt targets for the government.", "Indian Economy", "Budget", 3),
  Q("'Revenue deficit' means:", ["Total borrowing", "Revenue expenditure exceeds revenue receipts", "Capital loss", "Export shortfall"], 1, "It shows the government's day-to-day borrowing need (current expenses over current income).", "Indian Economy", "Budget", 3),
  Q("The biggest item of revenue expenditure of the Union is generally:", ["Defence salaries only", "Interest payments", "Space", "Sports"], 1, "Interest payment on past borrowings is the single largest revenue expense.", "Indian Economy", "Budget", 3),
  Q("'Ways and Means Advances' are given by RBI to:", ["Private banks only", "Government (temporary cash-flow help)", "Companies", "Foreign nations"], 1, "WMA lets governments bridge short-term receipt-payment gaps with RBI.", "Indian Economy", "Banking", 3),

  /* ---------- Bengali / বাংলা (+8) ---------- */
  Q("'প্রথম আলো' উপন্যাসের লেখক:", ["Sunil Gangopadhyay", "শীর্ষেন্দু মুখোপাধ্যায়", "অতীন বন্দ্যোপাধ্যায়", "শংকর"], 0, "Sunil Gangopadhyay-এর 'প্রথম আলো' ঊনবিংশ শতাব্দীর বাংলার মহাকাব্যিক উপন্যাস।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'সেই সময়' কার রচনা?", ["Sunil Gangopadhyay", "Bibhutibhushan", "Tarashankar", "Manik"], 0, "'সেই সময়' ও Sunil Gangopadhyay-এর বিখ্যাত ঐতিহাসিক উপন্যাস।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'হাঁসুলী বাঁকের উপকথা' রচয়িতা:", ["তারাশঙ্কর বন্দ্যোপাধ্যায়", "মানিক", "বিভূতিভূষণ", "শরৎচন্দ্র"], 0, "তারাশঙ্করের 'হাঁসুলী বাঁকের উপকথা' কাহার সম্প্রদায়ের জীবনচিত্র।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'গণদেবতা' উপন্যাসের লেখক:", ["তারাশঙ্কর বন্দ্যোপাধ্যায়", "শরদিন্দু", "প্রেমেন্দ্র মিত্র", "নারায়ণ গঙ্গোপাধ্যায়"], 0, "তারাশঙ্করের 'গণদেবতা' (1942) গ্রামবাংলার মহাকাব্যিক চিত্র।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'আগুনপাখি' আত্মজীবনীমূলক রচনার লেখক:", ["Hasan Azizul Huq", "Akhtaruzzaman Elias", "সৈয়দ শামসুল হক", "শওকত ওসমান"], 0, "Hasan Azizul Huq-এর 'আগুনপাখি' (2006) দেশভাগ-প্রেক্ষিতের উপন্যাস।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'চিলেকোঠার সেপাই' কার উপন্যাস?", ["Akhtaruzzaman Elias", "Hasan Azizul Huq", "Shahidul Zahir", "Mamunur Rashid"], 0, "Akhtaruzzaman Eliasের 'চিলেকোঠার সেপাই' ঊনসত্তরের গণঅভ্যুত্থান-কেন্দ্রিক।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'খোয়াবনামা' কার রচনা?", ["Akhtaruzzaman Elias", "Sunil", "Samaresh Majumdar", "Atin"], 0, "Akhtaruzzaman Eliasের আরেক কালজয়ী উপন্যাস 'খোয়াবনামা' (1996)।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'উত্তরাধিকার' ও 'কালবেলা' ত্রয়ীর লেখক:", ["সমরেশ মজুমদার", "Sunil Gangopadhyay", "শীর্ষেন্দু", "বুদ্ধদেব গুহ"], 0, "সমরেশ মজুমদারের অনিমেষ-ত্রয়ী: উত্তরাধিকার, কালবেলা, কালপুরুষ।", "Bengali / বাংলা", "সাহিত্য", 3),

  /* ---------- Hindi / हिन्दी (+8) ---------- */
  Q("'आधुनिक काल' को हिंदी साहित्य में कब से माना जाता है (लगभग)?", ["1850 ई. से", "1900 से", "1947 से", "1700 से"], 0, "सामान्यतः 1850 के बाद (भारतेन्दु युग से) आधुनिक काल गिना जाता है।", "Hindi / हिन्दी", "साहित्य इतिहास", 2),
  Q("'द्विवेदी युग' का नाम किसके नाम पर है?", ["महावीर प्रसाद द्विवेदी", "हजारी प्रसाद द्विवेदी", "रामचंद्र शुक्ल", "भारतेन्दु"], 0, "महावीर प्रसाद द्विवेदी (सरस्वती संपादक) के नाम पर द्विवेदी युग (1900–1920)।", "Hindi / हिन्दी", "साहित्य इतिहास", 3),
  Q("'छायावाद' का काल सामान्यतः माना जाता है:", ["1850–1900", "1918–1936", "1936–1943", "1943–1953"], 1, "छायावाद लगभग 1918–1936; उसके बाद प्रगतिवाद (1936 से)।", "Hindi / हिन्दी", "साहित्य इतिहास", 3),
  Q("'प्रगतिवाद' साहित्य का केंद्र था:", ["भक्ति", "सामाजिक यथार्थ व शोषण-विरोध", "केवल प्रेम", "रीति"], 1, "प्रगतिवादी साहित्य किसान-मज़दूर व समाजिक समानता की बात करता है।", "Hindi / हिन्दी", "साहित्य इतिहास", 2),
  Q("'तारसप्तक' (1943) के संपादक:", ["अज्ञेय", "निराला", "दिनकर", "महादेवी"], 0, "अज्ञेय ने तारसप्तक से प्रयोगवाद/नई कविता की शुरुआत की।", "Hindi / हिन्दी", "साहित्य इतिहास", 3),
  Q("'नई कहानी' आंदोलन से जुड़े लेखक:", ["मोहन राकेश, राजेंद्र यादव, कमलेश्वर", "केवल प्रेमचंद", "केवल जयशंकर प्रसाद", "बिहारी"], 0, "1950 के दशक की नई कहानी त्रयी: मोहन राकेश, राजेंद्र यादव, कमलेश्वर।", "Hindi / हिन्दी", "साहित्य इतिहास", 3),
  Q("'ध्रुवस्वामिनी' नाटक के लेखक:", ["जयशंकर प्रसाद", "मोहन राकेश", "भारतेन्दु", "लक्ष्मीनारायण Lal"], 0, "जयशंकर प्रसाद के ऐतिहासिक नाटक: ध्रुवस्वामिनी, स्कंदगुप्त, चंद्रगुप्त।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'आधे-अधूरे' नाटक के लेखक:", ["मोहन राकेश", "धर्मवीर भारती", "सुरेंद्र वर्मा", "गिरीश कर्नाड"], 0, "मोहन राकेश का 'आधे-अधूरे' (1969) आधुनिक हिंदी नाटक की मील-पत्थर रचना है।", "Hindi / हिन्दी", "साहित्य", 3),
];
