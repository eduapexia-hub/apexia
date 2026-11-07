/* Apexia · Content Batch 15 — STEP 40. 104 ORIGINAL explained questions
   (13 sections ×8): geometry basics, local governance depth, climate zones,
   electricity & magnetism basics, MS Office & internet depth, learning
   styles & Bloom taxonomy, poverty/unemployment/skill economy. */
import type { BankQ } from "./questionbank";

const Q = (q: string, options: string[], answer: number, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ =>
  ({ q, options, answer, why, subject, topic, source: "Content Batch · Step 40", sourceType: "ORIGINAL", difficulty });

export const batch14Questions: BankQ[] = [
  /* ---------- Mathematics (+8) ---------- */
  Q("Sum of angles of a triangle is:", ["180°", "360°", "90°", "270°"], 0, "Always 180° in plane geometry.", "Mathematics", "Geometry", 1),
  Q("Each angle of an equilateral triangle is:", ["60°", "90°", "45°", "120°"], 0, "180 ÷ 3 = 60°.", "Mathematics", "Geometry", 1),
  Q("A triangle with sides 3, 4, 5 is:", ["Acute always only", "Right-angled", "Obtuse", "Equilateral"], 1, "3² + 4² = 5² (9+16=25) → Pythagoras holds.", "Mathematics", "Geometry", 2),
  Q("The longest side of a right triangle is:", ["Base", "Hypotenuse", "Perpendicular", "Median"], 1, "Hypotenuse sits opposite the 90° angle.", "Mathematics", "Geometry", 1),
  Q("Area of a triangle with base 10 cm, height 8 cm:", ["80 cm²", "40 cm²", "18 cm²", "90 cm²"], 1, "½ × 10 × 8 = 40 cm².", "Mathematics", "Geometry", 1),
  Q("How many diagonals in a hexagon?", ["6", "9", "12", "15"], 1, "n(n−3)/2 = 6×3/2 = 9.", "Mathematics", "Geometry", 3),
  Q("Sum of interior angles of a pentagon is:", ["540°", "360°", "450°", "720°"], 0, "(n−2)×180 = 3×180 = 540°.", "Mathematics", "Geometry", 2),
  Q("If two angles are complementary and one is 35°, the other is:", ["55°", "145°", "65°", "35°"], 0, "Complementary sums to 90° → 90−35 = 55°.", "Mathematics", "Geometry", 2),

  /* ---------- Reasoning (+8) ---------- */
  Q("If 'MANGO' is coded as 'NBOHP' (+1), 'APPLE' becomes:", ["BQQMF", "ZOOKD", "BPPLE", "AQQMF"], 0, "Each letter +1: A→B, P→Q, P→Q, L→M, E→F.", "Reasoning", "Coding-Decoding", 2),
  Q("Which comes next: Z, X, V, T, ?", ["R", "S", "Q", "P"], 0, "Going back by 2: Z X V T R.", "Reasoning", "Letter Series", 2),
  Q("A man walks 5 km East, turns left, walks 3 km. He is facing (after left turn from East):", ["North", "South", "West", "East"], 0, "Left of East is North.", "Reasoning", "Direction Sense", 2),
  Q("Odd one: Copper, Iron, Aluminium, Wood", ["Wood", "Copper", "Iron", "Aluminium"], 0, "Wood is the only non-metal/insulator in the list.", "Reasoning", "Odd One Out", 1),
  Q("If pen costs ₹10 and price rises by ₹2 every year, cost after 4 rises is:", ["₹18", "₹14", "₹20", "₹16"], 0, "10 + 4×2 = ₹18.", "Reasoning", "Arithmetic Logic", 1),
  Q("Find the missing: 1, 4, 9, 16, ?, 36", ["20", "25", "24", "30"], 1, "Squares: 1²..6² → 5² = 25.", "Reasoning", "Number Series", 1),
  Q("A is taller than B, B taller than C. Shortest is:", ["A", "B", "C", "Cannot say"], 2, "A > B > C → C is shortest.", "Reasoning", "Ranking", 1),
  Q("Statements: Some cats are dogs (given false-world logic excluded) — 'Some dogs are cats' conversion is:", ["Valid (converse of some)", "Invalid", "Both false", "None"], 0, "'Some A are B' safely converts to 'Some B are A'.", "Reasoning", "Syllogism", 3),

  /* ---------- English (+8) ---------- */
  Q("Fill in: She is good ___ mathematics.", ["in", "at", "for", "with"], 1, "'Good at' a subject/skill; 'weak in' is also heard, but standard key: good at.", "English", "Prepositions", 2),
  Q("Plural of 'phenomenon' is:", ["phenomenons", "phenomena", "phenomenas", "phenomenon"], 1, "Greek plurals: phenomenon→phenomena, criterion→criteria.", "English", "Grammar", 2),
  Q("Correct: 'The news ___ good.'", ["are", "is", "were", "have"], 1, "'News' looks plural but takes singular verb.", "English", "Subject-Verb Agreement", 2),
  Q("Synonym of 'Begin' is:", ["Commence", "End", "Delay", "Stop"], 0, "To commence = to begin (formal).", "English", "Synonyms", 1),
  Q("Fill in: I look forward ___ you.", ["meet", "to meet", "to meeting", "meets"], 2, "'Look forward to' takes a gerund: to meeting you.", "English", "Grammar", 3),
  Q("Idiom: 'Once in a blue moon' means:", ["Nightly", "Very rarely", "Monthly", "Yearly"], 1, "It means extremely rarely.", "English", "Idioms", 1),
  Q("Choose correct spelling:", ["Seperate", "Separate", "Separete", "Seprate"], 1, "Separate — remember 'a-rat' inside: sep-A-RAT-e.", "English", "Spelling", 2),
  Q("Direct speech punctuation: Ram said, \"I am happy.\" — the comma comes:", ["After the quote", "Before opening quote, after said", "No comma needed ever", "Inside end quote only"], 1, "Pattern: Ram said, \"…\" — comma after the reporting verb.", "English", "Grammar", 3),

  /* ---------- GK & WB Special (+8) ---------- */
  Q("West Bengal's state animal is:", ["Royal Bengal Tiger", "Fishing Cat", "One-horned Rhino", "Elephant"], 1, "The Fishing Cat (baghrol) is WB's state animal; tiger is national animal.", "GK & WB Special", "WB GK", 3),
  Q("West Bengal's state bird is:", ["White-throated Kingfisher", "Peacock", "Sparrow", "Hornbill"], 0, "The white-breasted/white-throated kingfisher is WB's state bird.", "GK & WB Special", "WB GK", 3),
  Q("State flower of West Bengal is:", ["Lotus", "Night-flowering Jasmine (Sheuli/Shiuli)", "Marigold", "Palash only"], 1, "Shiuli (parijat) is WB's state flower; lotus is national flower.", "GK & WB Special", "WB GK", 3),
  Q("West Bengal's state tree is:", ["Banyan", "Chatim (Alstonia scholaris)", "Neem", "Sal"], 1, "Chatim/Devil's tree is the state tree of WB.", "GK & WB Special", "WB GK", 3),
  Q("The Sundarbans is famous as the largest:", ["Tea garden", "Mangrove forest (delta)", "Desert forest", "Pine forest"], 1, "It is the world's largest mangrove delta forest — home of the swimming tiger.", "GK & WB Special", "WB GK", 1),
  Q("Jaldapara National Park is famous for:", ["One-horned rhinoceros", "Snow leopard", "Lion", "Red panda only"], 0, "Jaldapara (Alipurduar) protects the Indian one-horned rhino.", "GK & WB Special", "WB GK", 2),
  Q("Gorumara National Park is in which district?", ["Jalpaiguri", "Darjeeling town", "Purulia", "Bankura"], 0, "Gorumara lies in Jalpaiguri district (Dooars).", "GK & WB Special", "WB GK", 3),
  Q("'Buxa Tiger Reserve' is near:", ["Alipurduar", "Kolkata", "Siliguri city only", "Malda"], 0, "Buxa is in Alipurduar district near the Bhutan foothills.", "GK & WB Special", "WB GK", 2),

  /* ---------- History (+8) ---------- */
  Q("The 'Nehru Report' (1928) demanded mainly:", ["Complete independence immediately", "Dominion Status with rights charter", "Separate electorates extension", "Princely rule"], 1, "Motilal Nehru's committee drafted a dominion-status constitution (1928).", "History", "Modern India", 3),
  Q("Lahore Session (1929) of Congress declared:", ["Dominion status", "Purna Swaraj (complete independence)", "Partition accepted", "Quit India"], 1, "Jawaharlal Nehru presided; 26 Jan 1930 was fixed as Independence Day.", "History", "Modern India", 2),
  Q("Dandi March began on:", ["12 March 1930", "6 April 1930 (arrival)", "26 Jan 1930", "15 Aug 1930"], 0, "Gandhi marched 12 Mar–6 Apr 1930, breaking the salt law at Dandi.", "History", "Modern India", 2),
  Q("Civil Disobedience Movement's first act was:", ["Burning cloth only", "Making salt at Dandi", "No-tax in Bardoli earlier (1928 separate)", "Assembly bomb"], 1, "Picking up natural salt on 6 April 1930 sparked nationwide law-breaking.", "History", "Modern India", 2),
  Q("The Gandhi-Irwin Pact (1931) led to:", ["First Round Table", "Congress joining Second Round Table Conference", "Quit India", "Partition talks"], 1, "Civil Disobedience was suspended; Gandhi attended RTC-II in London.", "History", "Modern India", 3),
  Q("The 'Communal Award' (1932) was announced by:", ["Ramsay MacDonald", "Irwin", "Willingdon only court", "Linlithgow"], 0, "British PM MacDonald's award extended separate electorates (incl. Depressed Classes).", "History", "Modern India", 3),
  Q("Poona Pact (1932) was between Gandhi and:", ["Ambedkar", "Jinnah", "Nehru", "Patel"], 0, "It replaced separate electorates with reserved seats for Depressed Classes.", "History", "Modern India", 2),
  Q("Government of India Act 1935 introduced:", ["Provincial autonomy & federation proposal", "Complete independence", "Only dyarchy in provinces 1919 style", "Universal adult franchise"], 0, "1935 Act: provincial autonomy, proposed federation, RBI & Federal Court followed.", "History", "Modern India", 3),

  /* ---------- Indian Polity (+8) ---------- */
  Q("Panchayati Raj was first inaugurated (1959) at:", ["Nagaur (Rajasthan)", "Shadnagar (AP)", "Both Nagaur & Andhra on 1959 Gandhi Jayanti", "Only Rajasthan claim alone"], 2, "Nehru inaugurated PRIs at Nagaur (2 Oct 1959); Andhra Pradesh followed the same season.", "Indian Polity", "Panchayati Raj", 3),
  Q("Balwant Rai Mehta Committee (1957) recommended:", ["Two-tier", "Three-tier Panchayati Raj", "Only district boards", "No panchayats"], 1, "Gram Panchayat–Panchayat Samiti–Zila Parishad three tiers.", "Indian Polity", "Panchayati Raj", 2),
  Q("Ashok Mehta Committee (1977) suggested mainly:", ["Two-tier system", "Three tiers same", "Abolish samiti", "Only urban bodies"], 0, "Ashok Mehta favoured a two-tier structure (district + mandal).", "Indian Polity", "Panchayati Raj", 3),
  Q("73rd Amendment gave Panchayats:", ["Only advisory role", "Constitutional status, 5-year elections, reservations", "Tax-free status", "Judicial powers"], 1, "Part IX: regular SEC-run elections, SC/ST/women reservation, 29 subjects (11th Schedule).", "Indian Polity", "Panchayati Raj", 2),
  Q("Eleventh Schedule contains how many subjects?", ["29", "18", "12", "33"], 0, "29 subjects for Panchayats; 18 for Municipalities (12th Schedule).", "Indian Polity", "Panchayati Raj", 2),
  Q("State Election Commission conducts elections of:", ["Assembly", "Panchayats & Municipalities", "Lok Sabha", "President"], 1, "SEC (Art 243K/243ZA) runs local-body elections.", "Indian Polity", "Panchayati Raj", 2),
  Q("Minimum age to contest Panchayat elections is:", ["18", "21", "25", "30"], 1, "21 years for Panchayat/Municipal contests (25 for Assembly/LS).", "Indian Polity", "Panchayati Raj", 2),
  Q("74th Amendment relates to:", ["Municipalities (urban local bodies)", "Panchayats", "Cooperatives", "Tribunals"], 0, "Part IX-A for Nagarpalikas; 73rd is rural Panchayats.", "Indian Polity", "Local Governance", 2),

  /* ---------- Geography (+8) ---------- */
  Q("The hottest zone of Earth is:", ["Temperate", "Torrid (tropical between tropics)", "Frigid", "Subpolar"], 1, "Sun's rays fall most directly between Tropic of Cancer & Capricorn.", "Geography", "Climate", 1),
  Q("Frigid zones lie:", ["Near equator", "Between polar circles & poles", "Mid-latitudes", "Only oceans"], 1, "Very slanting rays → very cold polar regions.", "Geography", "Climate", 1),
  Q("The Tropic of Cancer passes through how many Indian states?", ["8", "6", "10", "5"], 0, "8 states incl. West Bengal (also Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, Tripura, Mizoram).", "Geography", "India GK", 3),
  Q("IST (Indian Standard Time) is based on longitude:", ["82°30′ E", "88° E", "72° E", "90° E"], 0, "Mirzapur (Allahabad region) longitude sets IST = GMT+5:30.", "Geography", "India GK", 2),
  Q("When it is 12 noon IST, London (GMT) time is:", ["6:30 AM", "5:30 PM", "12:30 PM", "7 AM"], 0, "India is 5h30m ahead of GMT.", "Geography", "World GK", 3),
  Q("The International Date Line roughly follows:", ["0° longitude", "180° longitude", "90° E", "Equator"], 1, "Crossing it changes the calendar date by a day.", "Geography", "World GK", 2),
  Q("Equinox (day = night) occurs around:", ["21 March & 23 September", "21 June only", "22 December only", "15 August"], 0, "Sun over equator on ~21 Mar & ~23 Sep gives equal day-night.", "Geography", "Physical", 3),
  Q("Longest day in the Northern Hemisphere is around:", ["21 June", "22 December", "21 March", "1 January"], 0, "Summer solstice ~21 June (longest day north, longest night south).", "Geography", "Physical", 2),

  /* ---------- General Science (+8) ---------- */
  Q("Electric current is measured in:", ["Volt", "Ampere", "Ohm", "Watt"], 1, "Ampere (A) measures current; volt = potential, ohm = resistance.", "General Science", "Physics", 1),
  Q("The unit of electrical resistance is:", ["Ohm", "Ampere", "Volt", "Joule"], 0, "Ohm (Ω), from Ohm's law V = IR.", "General Science", "Physics", 1),
  Q("A fuse wire should have:", ["High melting point", "Low melting point & high resistance", "Only copper thick", "Zero resistance"], 1, "Excess current melts the fuse first, protecting the circuit.", "General Science", "Physics", 2),
  Q("Household electricity in India is supplied as:", ["DC 220V", "AC, about 220V, 50 Hz", "AC 110V 60Hz", "DC 12V"], 1, "Indian homes get alternating current ~220 volts at 50 hertz.", "General Science", "Physics", 2),
  Q("The device that steps up/down AC voltage is:", ["Motor", "Transformer", "Battery", "Fuse"], 1, "Transformers work only with AC (mutual induction).", "General Science", "Physics", 3),
  Q("A bar magnet's poles are:", ["Separable by cutting", "Always paired (N+S in every piece)", "Only north exists", "Only at centre"], 1, "Cutting a magnet creates smaller complete magnets — no isolated pole.", "General Science", "Physics", 2),
  Q("Earth's magnetism protects us mainly from:", ["Gravity", "Charged solar wind particles", "Moonlight", "Earthquakes"], 1, "The magnetosphere deflects harmful charged particles.", "General Science", "Physics", 3),
  Q("An electromagnet becomes stronger by:", ["Removing core", "More turns/current + iron core", "Using wood core", "Less current"], 1, "More coil turns, higher current & soft-iron core strengthen it.", "General Science", "Physics", 2),

  /* ---------- Computer Basics (+8) ---------- */
  Q("MS Word is mainly used for:", ["Spreadsheets", "Documents & letters", "Presentations", "Databases"], 1, "Word = word processing; Excel = sheets; PowerPoint = slides.", "Computer Basics", "Software", 1),
  Q("'Ctrl + B' in Word makes text:", ["Italic", "Bold", "Underline", "Bigger"], 1, "B-Bold, I-Italic, U-Underline.", "Computer Basics", "Software", 1),
  Q("In Excel, a formula must begin with:", ["#", "= (equals sign)", "@", "%"], 1, "Formulas start with = (e.g. =SUM(A1:A5)).", "Computer Basics", "Software", 2),
  Q(" intersection of a row and column in Excel is called:", ["Box only", "Cell", "Field", "Block"], 1, "Each cell has an address like B3.", "Computer Basics", "Software", 1),
  Q("PowerPoint files usually end with:", [".docx", ".pptx", ".xlsx", ".txt"], 1, ".pptx for presentations (newer Office formats).", "Computer Basics", "Software", 2),
  Q("'Cc' in email means:", ["Closed copy", "Carbon copy (others receive a copy)", "Cost copy", "Chief copy"], 1, "Cc recipients see each other; Bcc hides recipients.", "Computer Basics", "Internet", 2),
  Q("A browser is used to:", ["Store files only", "Open & view websites", "Print only", "Type documents"], 1, "Chrome/Edge/Firefox render web pages.", "Computer Basics", "Internet", 1),
  Q("'Download' means:", ["Sending to server", "Receiving data to your device", "Deleting data", "Printing"], 1, "Download = in-coming; upload = out-going.", "Computer Basics", "Internet", 1),

  /* ---------- Child Pedagogy (TET) (+8) ---------- */
  Q("Bloom's Taxonomy arranges learning from:", ["Hard to easy randomly", "Remember → Understand → Apply → Analyse → Evaluate → Create", "Only memory", "Play to exam"], 1, "Bloom (revised) climbs from remembering to creating.", "Child Pedagogy (TET)", "Curriculum", 2),
  Q("'Applying' in Bloom's means:", ["Recalling facts", "Using knowledge in a new situation", "Judging value", "Inventing new"], 1, "Apply = use rules/methods in real problems.", "Child Pedagogy (TET)", "Curriculum", 2),
  Q("A child who learns best by doing/moving is:", ["Visual", "Kinesthetic learner", "Auditory only", "Reading only"], 1, "Learning styles: visual (see), auditory (hear), kinesthetic (do).", "Child Pedagogy (TET)", "Learning Styles", 2),
  Q("According to Piaget, children actively:", ["Absorb passively", "Construct knowledge through experience", "Only imitate", "Wait for teaching"], 1, "Piaget's constructivism: learning by doing and adapting schemas.", "Child Pedagogy (TET)", "Learning Theories", 2),
  Q("'Assimilation' (Piaget) means:", ["Changing scheme fully", "Fitting new experience into existing scheme", "Forgetting old", "Copying teacher"], 1, "Assimilation adds to a schema; accommodation modifies it.", "Child Pedagogy (TET)", "Learning Theories", 3),
  Q("Object permanence develops in Piaget's:", ["Sensorimotor stage (0–2 yrs)", "Formal stage", "Concrete stage", "Pre-teen"], 0, "Babies learn hidden objects still exist (~8–12 months onwards).", "Child Pedagogy (TET)", "Child Development", 3),
  Q("Egocentrism (seeing only own view) is typical of:", ["Pre-operational stage (2–7)", "Sensorimotor", "Formal operational", "Adulthood"], 0, "Young children struggle to take another's perspective (Piaget).", "Child Pedagogy (TET)", "Child Development", 2),
  Q("Moral development theory is associated with:", ["Erikson only", "Kohlberg", "Freud only dreams", "Watson"], 1, "Kohlberg's stages: obedience → social order → universal principles.", "Child Pedagogy (TET)", "Child Development", 3),

  /* ---------- Indian Economy (+8) ---------- */
  Q("'Unemployment' means a person:", ["Not working by choice only", "Willing & able to work at current wage but jobless", "Retired", "Student always"], 1, "It counts job-seekers without work (labour-force concept).", "Indian Economy", "Employment", 2),
  Q("Seasonal unemployment is common in:", ["IT offices", "Agriculture (between crop seasons)", "Banks", "Railways"], 1, "Farm workers may be idle part of the year.", "Indian Economy", "Employment", 2),
  Q("Disguised unemployment means:", ["No one works", "More workers than needed; removing some doesn't reduce output", "Hidden jobs", "Part-time only"], 1, "Common in overcrowded family farms.", "Indian Economy", "Employment", 3),
  Q("MGNREGA guarantees rural households:", ["365 days", "100 days of wage employment/year", "Only cash without work", "Urban jobs"], 1, "100 days per rural household per year (mainly unskilled manual work).", "Indian Economy", "Employment", 2),
  Q("'Skill India' mission focuses on:", ["Only degrees", "Vocational skills & employability", "Only IT", "Sports"], 1, "Skill development (PMKVY etc.) for job-ready youth.", "Indian Economy", "Employment", 2),
  Q("Poverty line in India is mainly based on:", ["Income only one rupee", "Minimum calorie/consumption expenditure norms", "House size", "Car ownership"], 1, "Committees (Tendulkar, Rangarajan) set consumption-based cut-offs.", "Indian Economy", "Poverty", 3),
  Q("'Multidimensional Poverty Index' counts deprivations in:", ["Only income", "Health, education & living standards", "Only assets", "Only food"], 1, "MPI (UNDP/NITI) covers nutrition, schooling, sanitation, housing etc.", "Indian Economy", "Poverty", 3),
  Q("Self-Help Groups (SHGs) mainly empower:", ["Big companies", "Rural women via micro-savings & credit", "Only students", "Foreign banks"], 1, "SHGs (with bank linkage) are the backbone of rural women's finance.", "Indian Economy", "Employment", 2),

  /* ---------- Bengali / বাংলা (+8) ---------- */
  Q("'কপালকুণ্ডলা' কার উপন্যাস?", ["বঙ্কিমচন্দ্র চট্টোপাধ্যায়", "Rabindranath", "শরৎচন্দ্র", "তারাশঙ্কর"], 0, "বঙ্কিমের 'কপালকুণ্ডলা' (1866) ঐতিহাসিক রোমান্স।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'বিষবৃক্ষ' ও 'আনন্দমঠ' কার সৃষ্টি?", ["বঙ্কিমচন্দ্র", "শরৎচন্দ্র", "মানিক", "বিভূতিভূষণ"], 0, "দুটোই Bankim Chandra Chatterjee-এর।", "Bengali / বাংলা", "সাহিত্য", 2),
  Q("'দুর্গেশনন্দিনী' (1865) কার প্রথম উপন্যাস?", ["বঙ্কিমচন্দ্রের", "Rabindranath-এর", "শরৎচন্দ্রের", "মীর মশাররফের"], 0, "'দুর্গেশনন্দিনী' বাংলা উপন্যাসের সূচনা-কীর্তি।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'রাজসিংহ' ও 'দেবী চৌধুরাণী' কার রচনা?", ["বঙ্কিমচন্দ্র", "রমেশচন্দ্র দত্ত", "শরৎচন্দ্র", "তারাশঙ্কর"], 0, "দুটোই Bankim Chandra-র ঐতিহাসিক উপন্যাস।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'বিষাদ-সিন্ধু' কার লেখা?", ["মীর মশাররফ হোসেন", "কায়কোবাদ", "বেগম রোকেয়া", "ইসমাইল হোসেন সিরাজী"], 0, "মীর মশাররফ হোসেনের 'বিষাদ-সিন্ধু' করুণ মহাকাব্যিক গদ্য।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'সুলতানার স্বপ্ন' (Sultana's Dream) কার লেখা?", ["Begum Rokeya", "সুফিয়া কামাল", "আশাপূর্ণা দেবী", "লীলা মজুমদার"], 0, "Begum Rokeya Sakhawat Hossain (1905) নারীমুক্তির কল্পকাহিনি।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'প্রথম প্রতিশ্রুতি' কার উপন্যাস?", ["আশাপূর্ণা দেবী", "মহাশ্বেতা দেবী", "লীলা মজুমদার", "প্রতিভা বসু"], 0, "আশাপূর্ণা দেবীর ত্রয়ীর প্রথম খণ্ড 'প্রথম প্রতিশ্রুতি' (জ্ঞানপীঠ পান)।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'হাজার চুরাশির মা' কার রচনা?", ["মহাশ্বেতা দেবী", "আশাপূর্ণা দেবী", "সুনীল", "শংকর"], 0, "নকশাল-যুগের মা সুজাতার কাহিনি — মহাশ্বেতা দেবী।", "Bengali / বাংলা", "সাহিত্য", 3),

  /* ---------- Hindi / हिन्दी (+8) ---------- */
  Q("'आँसू' काव्य के कवि:", ["जयशंकर प्रसाद", "पंत", "निराला", "महादेवी"], 0, "प्रसाद का 'आँसू' वियोग-शृंगार का छायावादी काव्य है।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'कामायनी' में मुख्य पात्र हैं:", ["मनु व श्रद्धा", "राम-सीता", "अर्जुन", "कृष्ण"], 0, "प्रसाद के महाकाव्य 'कामायनी' (1935) में मनु, श्रद्धा, इड़ा प्रमुख हैं।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'ग्राम्या' व 'युगांत' किसके काव्य हैं?", ["सुमित्रानंदन पंत", "निराला", "दिनकर", "बच्चन"], 0, "पंत के संग्रह: वीणा, ग्रंथि, पल्लव, गुंजन, ग्राम्या, युगांत।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'चिदंबरा' पर ज्ञानपीठ पाने वाले कवि:", ["सुमित्रानंदन पंत", "दिनकर", "अज्ञेय", "मुक्तिबोध"], 0, "पंत को 'चिदंबरा' पर हिंदी का प्रथम ज्ञानपीठ (1968) मिला।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'उर्वशी' पर दिनकर को कौन-सा सम्मान मिला?", ["ज्ञानपीठ (1972)", "साहित्य अकादेमी केवल", "पद्मश्री केवल", "भारत रत्न"], 0, "दिनकर को 'उर्वशी' पर ज्ञानपीठ पुरस्कार (1972) मिला।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'कितनी नावों में कितनी बार' के कवि (ज्ञानपीठ 1978):", ["अज्ञेय", "मुक्तिबोध", "नागार्जुन", "केदारनाथ सिंह"], 0, "अज्ञेय (सच्चिदानंद हीरानंद वात्स्यायन) को 1978 में ज्ञानपीठ मिला।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'मुक्तिबोध' की प्रसिद्ध लंबी कविता है:", ["अँधेरे में", "मधुशाला", "कुरुक्षेत्र", "रश्मिरथी"], 0, "'अँधेरे में' गजानन माधव मुक्तिबोध की प्रमुख लंबी कविता है।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'नदी के द्वीप' काव्य-संग्रह किसका है?", ["अज्ञेय", "मुक्तिबोध", "रघुवीर सहाय", "सर्वेश्वर दयाल सक्सेना"], 0, "'नदी के द्वीप' अज्ञेय का प्रसिद्ध काव्य-संग्रह है।", "Hindi / हिन्दी", "साहित्य", 3),
];
