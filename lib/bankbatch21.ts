/* Apexia · Content Batch 22 — STEP 47. 104 ORIGINAL explained questions
   (13 sections ×8): simple equation & age problems, Supreme Court &
   constitutional interpretation, Indian federal water & energy geography,
   light-refraction in life, mobile & app literacy, joyful learning &
   storytelling pedagogy, industries & industrial policy economy. */
import type { BankQ } from "./questionbank";

const Q = (q: string, options: string[], answer: number, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ =>
  ({ q, options, answer, why, subject, topic, source: "Content Batch · Step 47", sourceType: "ORIGINAL", difficulty });

export const batch21Questions: BankQ[] = [
  /* ---------- Mathematics (+8) ---------- */
  Q("If x + 7 = 15, x equals:", ["8", "22", "7", "15"], 0, "Subtract 7 from both sides: x = 8.", "Mathematics", "Algebra", 1),
  Q("Solve: 3x − 5 = 16.", ["7", "5", "9", "11"], 0, "3x = 21 → x = 7.", "Mathematics", "Algebra", 1),
  Q("A father's age is 3 times son's. Sum is 48. Son's age:", ["12", "16", "36", "10"], 0, "x + 3x = 48 → x = 12.", "Mathematics", "Age Problems", 2),
  Q("After 5 years, Rina will be 27. Her present age:", ["22", "32", "20", "25"], 0, "27 − 5 = 22.", "Mathematics", "Age Problems", 1),
  Q("Two numbers sum 30 and differ by 6. The larger is:", ["18", "12", "20", "15"], 0, "(30+6)/2 = 18; the other is 12.", "Mathematics", "Algebra", 2),
  Q("If 5x = 45 + 5, x equals:", ["10", "9", "11", "8"], 0, "5x = 50 → x = 10.", "Mathematics", "Algebra", 2),
  Q("A number multiplied by 4 and increased by 7 gives 43. Number:", ["9", "10", "8", "12"], 0, "4x = 36 → x = 9.", "Mathematics", "Algebra", 2),
  Q("Sum of three consecutive numbers is 51. Middle number:", ["17", "16", "18", "15"], 0, "Middle = 51/3 = 17 (16+17+18).", "Mathematics", "Algebra", 2),

  /* ---------- Reasoning (+8) ---------- */
  Q("If APPLE = 50 by adding letter positions (A=1…Z=26), then BALL =", ["27", "26", "25", "30"], 0, "Check APPLE: 1+16+16+12+5 = 50 ✓. BALL: B(2)+A(1)+L(12)+L(12) = 27.", "Reasoning", "Coding-Decoding", 2),
  Q("Next: Z, Y, X, W, ?", ["V", "U", "T", "A"], 0, "Simple reverse alphabet: V.", "Reasoning", "Letter Series", 1),
  Q("A boy ranks 8th in class of 40. Rank from bottom:", ["33rd", "32nd", "34th", "31st"], 0, "40 − 8 + 1 = 33rd.", "Reasoning", "Ranking", 2),
  Q("Statements: All pens are blue. Some blue are costly. Sure:", ["Some pens are costly", "Nothing about pens-cost link is sure", "All blue are pens", "No pens costly sure"], 1, "Pens may lie outside the costly part of blue.", "Reasoning", "Syllogism", 3),
  Q("If CAT is coded as ACT (alphabetical rearrangement), DOG becomes:", ["DGO", "GOD", "OGD", "DOG"], 0, "Sort letters: D,G,O → DGO.", "Reasoning", "Coding-Decoding", 2),
  Q("Find odd: 2, 3, 5, 7, 9", ["9", "2", "5", "7"], 0, "9 is composite; others are prime.", "Reasoning", "Odd One Out", 1),
  Q("One hour before midnight is 11 PM. Two hours after that is:", ["1 AM", "12 AM", "2 AM", "10 PM"], 0, "11 PM + 2h = 1 AM (next day).", "Reasoning", "Time Logic", 2),
  Q("If 'M' is 13th letter, the 20th letter is:", ["T", "S", "U", "R"], 0, "20th = T (count: M13 N14 O15 P16 Q17 R18 S19 T20).", "Reasoning", "Letter Series", 2),

  /* ---------- English (+8) ---------- */
  Q("Fill in: The sun ___ in the east.", ["rise", "rises", "rose", "risen"], 1, "Universal truth takes present simple: rises.", "English", "Tenses", 1),
  Q("Fill in: Water ___ at 100°C.", ["boil", "boils", "boiled", "boiling only"], 1, "Scientific fact: boils (singular subject water).", "English", "Tenses", 2),
  Q("Choose: 'Two and two ___ four.'", ["make/makes valid both; exam key:", "makes (arithmetical statement)", "are plural verb only", "making"], 1, "In arithmetic statements, singular agreement is preferred: Two and two makes four (makes/make both heard; school key uses makes).", "English", "Subject-Verb Agreement", 3),
  Q("Synonym of 'Ancient' (repeat focus): 'Old'", ["Old/very old", "New", "Modern", "Fresh"], 0, "Ancient = extremely old (exist vs modern).", "English", "Synonyms", 1),
  Q("One word: 'A story with moral, animals as characters' —", ["Fable", "Epic", "Novel", "Ballad"], 0, "Fables (Panchatantra, Aesop) teach through animal tales.", "English", "One Word", 1),
  Q("Fill in: He is afraid ___ dogs.", ["from", "of", "with", "by"], 1, "Fixed: afraid of.", "English", "Prepositions", 1),
  Q("Narration: 'Let us play,' he said to his friends. (suggestion)", ["He suggested to his friends that they should play.", "He said let us play to friends long", "He ordered playing us.", "He told friends let us play directly"], 0, "Suggestions use suggested that… should / proposed to.", "English", "Narration", 3),
  Q("Idiom: 'To turn a deaf ear' means:", ["Hear poorly", "Ignore/refuse to listen", "Listen twice", "Use hearing aid"], 1, "He turned a deaf ear to advice.", "English", "Idioms", 2),

  /* ---------- GK & WB Special (+8) ---------- */
  Q("Kolkata's 'Rabindra Sarobar' lakes area is in:", ["South Kolkata (Dhakuria lakes)", "Salt Lake", "Howrah", "Dum Dum"], 0, "The lakes by Southern Avenue — morning walkers' paradise.", "GK & WB Special", "WB GK", 2),
  Q("'Subhas Sarovar' is located in:", ["East Kolkata (Beliaghata side)", "South only", "Howrah", "Barrackpore"], 0, "Subhas Sarobar is the eastern lake near Beliaghata/EM Bypass.", "GK & WB Special", "WB GK", 3),
  Q("The Kolkata 'Eco Park' (Prakriti Tirtha), among India's largest urban parks, is at:", ["New Town (Rajarhat)", "Sector V office area only", "Howrah", "Barasat"], 0, "Eco Park on a huge waterbody at New Town Action Area II.", "GK & WB Special", "WB GK", 2),
  Q("'Millennium Park' in Kolkata stands on:", ["Strand Road along the Hooghly", "Park Street", "Salt Lake", "Airport Road"], 0, "Riverside park by the Hooghly near Babughat.", "GK & WB Special", "WB GK", 3),
  Q("'Prinsep Ghat' was built in memory of:", ["James Prinsep (scholar who deciphered Brahmi)", "Lord Hastings", "A prince of Wales only", "A judge"], 0, "James Prinsep read Ashokan Brahmi script.", "GK & WB Special", "History GK", 3),
  Q("'Shaheed Minar' (Ochterlony Monument) in Kolkata was renamed for:", ["Martyrs of freedom struggle (1969 renaming)", "Only soldiers of WWI", "Poets", "Kings"], 0, "Originally 1828 for David Ochterlony; renamed Shaheed Minar in 1969.", "GK & WB Special", "WB GK", 3),
  Q("Kolkata's 'Town Hall' (1813) in classical style stands at:", ["BBD Bagh area (Esplanade)", "Salt Lake", "New Town", "Howrah"], 0, "Roman-Doric Town Hall by the Maidan edge/esplanade west.", "GK & WB Special", "WB GK", 3),
  Q("'General Post Office (GPO)' Kolkata site is historically linked to:", ["Old Fort William area (Black Hole episode site tradition)", "Airport", "Zoo", "University"], 0, "GPO stands where the old Fort William once stood.", "GK & WB Special", "History GK", 3),

  /* ---------- History (+8) ---------- */
  Q("The 'Bengal Renaissance' is most associated with city:", ["Kolkata (Calcutta)", "Dhaka city exams", "Murshidabad", "Patna"], 0, "19th-century intellectual awakening centred in Calcutta.", "History", "Modern India", 2),
  Q("The Hindu College (1817), Kolkata was founded with efforts of:", ["David Hare & Rammohan Roy circle", "Only British govt order", "Tagore family only", "Missionaries only"], 0, "Hare, Radhakanta Deb & others created modern higher education.", "History", "Modern India", 3),
  Q("The 'Young Bengal' movement was led by students of:", ["Henry Vivian Derozio (Hindu College)", "Vidyasagar", "Keshab Sen", "Rammohan only"], 0, "Derozio's free-thinking students questioned orthodoxy.", "History", "Modern India", 3),
  Q("Atmiya Sabha (1815) & Brahmo Sabha (1828) are linked to:", ["Raja Rammohan Roy", "Dayananda", "Vivekananda", "Ramakrishna"], 0, "Roy's reform journey towards monotheism & social change.", "History", "Modern India", 2),
  Q("The 'Tattvabodhini Sabha' (1839) was founded by:", ["Debendranath Tagore", "Keshab Sen", "Akshay Dutta only editor", "Shivanath Shastri"], 0, "It spread Brahmo philosophy & rational thought.", "History", "Modern India", 3),
  Q("Brahmo Samaj split (1866) saw Keshab Chandra Sen form:", ["Brahmo Samaj of India", "Sadharan Brahmo Samaj (later 1878 split)", "Adi Samaj remains Debendranath wing name", "Prarthana Samaj Bombay"], 0, "1866: Keshab's Brahmo Samaj of India; 1878 further Sadharan split.", "History", "Modern India", 3),
  Q("Swami Vivekananda founded Ramakrishna Mission in:", ["1897", "1886 Math year", "1893 Chicago year", "1905"], 0, "Mission founded 1897 (Belur Math HQ established 1898/99).", "History", "Modern India", 2),
  Q("The Parliament of Religions (Chicago) speech was in:", ["1893", "1897", "1902", "1883"], 0, "'Sisters and brothers of America' — September 1893.", "History", "Modern India", 1),

  /* ---------- Indian Polity (+8) ---------- */
  Q("The Supreme Court's power of judicial review is traced also to Art:", ["13 (laws violating FR are void)", "368 only", "356", "263"], 0, "Art 13 makes inconsistent laws void; courts enforce it.", "Indian Polity", "Judiciary", 2),
  Q("PIL (Public Interest Litigation) allows:", ["Only victim can file", "Any public-spirited person to approach court for public cause", "Only MPs", "Only government"], 1, "PIL relaxed locus standi (Hussainara Khatoon, S.P. Gupta era).", "Indian Polity", "Judiciary", 2),
  Q("'Judicial activism' means courts:", ["Only clerical work", "Actively protect rights/public interest beyond passive role", "Run elections", "Make budgets"], 1, "Pro-active directions (environment, governance) define it (debated).", "Indian Polity", "Judiciary", 3),
  Q("The 'basic structure' list includes (per Kesavananda & later):", ["Supremacy of Constitution, judicial review, secularism, federalism etc.", "Only tax rates", "Only official language", "Cricket rules"], 0, "Features beyond Parliament's amending reach.", "Indian Polity", "Judiciary", 3),
  Q("Article 137 gives the Supreme Court power to:", ["Review its own judgments", "Impeach President", "Amend Constitution", "Appoint governors"], 0, "Review jurisdiction of the Supreme Court.", "Indian Polity", "Judiciary", 3),
  Q("Article 141 states:", ["Law declared by SC is binding on all courts in India", "Only advice", "HC can ignore SC", "States can override"], 0, "SC precedents bind every Indian court.", "Indian Polity", "Judiciary", 2),
  Q("Advisory jurisdiction of SC is under:", ["Article 143 (President may seek opinion)", "Article 32", "Article 226", "Article 368"], 0, "Opinion is advisory, not binding judgment.", "Indian Polity", "Judiciary", 3),
  Q("Contempt of court power for SC/HC comes from:", ["Articles 129 & 215", "Only CPC", "Only IPC", "Article 356"], 0, "Courts of record can punish contempt.", "Indian Polity", "Judiciary", 3),

  /* ---------- Geography (+8) ---------- */
  Q("Rivers of the Deccan mostly flow:", ["West to east (into Bay of Bengal)", "East to west all", "North only", "Underground"], 0, "Peninsular slope tilts east — Godavari, Krishna, Kaveri.", "Geography", "Rivers", 2),
  Q("The 'rift valley' rivers of India are:", ["Narmada & Tapi (west-flowing through grabens)", "Ganga-Yamuna", "Brahmaputra", "Kaveri"], 0, "Fault-trough valleys guide them to the Arabian Sea.", "Geography", "Rivers", 3),
  Q("The Yamuna joins the Ganga at:", ["Prayagraj (Triveni with Saraswati belief)", "Varanasi", "Kanpur", "Patna"], 0, "Sangam at Prayagraj hosts Kumbh Mela.", "Geography", "Rivers", 2),
  Q("Kumbh Mela rotates among Prayagraj, Haridwar, Nashik & :", ["Ujjain", "Varanasi", "Ayodhya", "Mathura"], 0, "Four river-bank cities host the Kumbh cycle.", "Geography", "Culture GK", 2),
  Q("The Ganga is declared National River and its dolphin is:", ["National aquatic animal (Gangetic dolphin)", "National fish", "Only turtle reserve", "Not protected"], 0, "Declared in 2009 along the Ganga Action efforts.", "Geography", "Rivers", 3),
  Q("'Namami Gange' programme aims to:", ["Only build dams", "Clean & rejuvenate the Ganga", "Only tourism ads", "Only fishing"], 1, "Integrated mission for pollution control & river health.", "Geography", "Environment", 2),
  Q("The largest delta in the world is formed by:", ["Nile", "Ganga-Brahmaputra (Bengal delta)", "Amazon mouth", "Mississippi"], 1, "The Bengal delta is Earth's largest river delta.", "Geography", "Rivers", 2),
  Q("The Hooghly is a distributary of:", ["Ganga (Bhagirathi-Hooghly)", "Brahmaputra", "Damodar", "Padma only name"], 0, "At Nabadwip side the Bhagirathi flows as Hooghly past Kolkata.", "Geography", "Rivers", 2),

  /* ---------- General Science (+8) ---------- */
  Q("A concave mirror is used in:", ["Rear-view mirrors", "Shaving/torch reflectors (converging)", "Periscopes only", "Magnifying glass"], 1, "Concave converges light (dentist, torch); convex in rear-view (wide view).", "General Science", "Physics", 3),
  Q("The image formed by a plane mirror is:", ["Real & inverted", "Virtual, erect, same size", "Smaller always", "On screen catchable"], 1, "Plane mirror: virtual (behind mirror), upright, laterally inverted.", "General Science", "Physics", 2),
  Q("Myopia (short sight) image forms:", ["On retina", "In front of retina (corrected by concave lens)", "Behind retina", "No image"], 1, "Diverging (concave) lens pushes focus back.", "General Science", "Physics", 3),
  Q("Twinkling of stars is due to:", ["Their blinking", "Atmospheric refraction", "Clouds only", "Earth rotation only"], 1, "Air layers bend starlight variably.", "General Science", "Physics", 2),
  Q("The Sun appears flattened at sunrise/sunset due to:", ["Refraction", "Scattering only", "Reflection", "Eclipse"], 0, "Atmospheric bending lifts & squashes the solar disc.", "General Science", "Physics", 3),
  Q("A swimming pool looks shallower than real because of:", ["Reflection", "Refraction (rays bend away at surface)", "Scattering", "Shadow"], 1, "Light from pool bottom bends, raising apparent depth.", "General Science", "Physics", 2),
  Q(" mirage in deserts is caused by:", ["Total internal reflection (hot air layers)", "Rain", "Magnetism", "Dust only"], 0, "Gradual refraction → TIR creates water-like shine.", "General Science", "Physics", 3),
  Q("The unit of power of a lens is:", ["Dioptre", "Metre", "Candela", "Weber"], 0, "P = 1/f (metres); eye specialists prescribe in dioptres.", "General Science", "Physics", 3),

  /* ---------- Computer Basics (+8) ---------- */
  Q("A smartphone's 'app permission' for location means:", ["App can sell phone", "App may access your location data when allowed", "Only battery use", "App updates"], 1, "Grant only needed permissions (maps yes, torch no).", "Computer Basics", "Cyber Safety", 2),
  Q("' airplane mode' switches off:", ["Only screen", "All radios (mobile, Wi-Fi, Bluetooth)", "Battery", "Apps deleted"], 1, "It suspends wireless communication (Wi-Fi can re-enable).", "Computer Basics", "Fundamentals", 2),
  Q("Mobile 'hotspot' shares:", ["Your photos", "Your mobile internet with other devices", "Contacts", "Battery charge"], 1, "Phone becomes a small Wi-Fi router (set a password).", "Computer Basics", "Internet", 2),
  Q("'Bluetooth' is used for:", ["Long-distance internet", "Short-range links (earphones, sharing)", "Charging only", "TV signal"], 1, "Named after King Harald Bluetooth; ~10 m class links.", "Computer Basics", "Technology", 2),
  Q("An 'OS update' mainly brings:", ["Only new wallpapers", "Security fixes & improvements — install them", "Virus", "Data loss always"], 1, "Updates patch security holes; backup before major ones.", "Computer Basics", "Cyber Safety", 1),
  Q("'Factory reset' will:", ["Only change theme", "Erase all data & restore original settings", "Boost network", "Unlock free apps"], 1, "Backup everything before resetting/selling a phone.", "Computer Basics", "Fundamentals", 2),
  Q("The 'IMEI' number identifies:", ["Your SIM only", "Your mobile handset uniquely", "Your bank account", "Your email"], 1, "Dial *#06#; useful for lost-phone complaints.", "Computer Basics", "Technology", 3),
  Q("Public charging USB ports can risk ('juice jacking'):", ["Only slow charge", "Data theft/malware — use own charger/plug", "Free Wi-Fi", "Nothing ever"], 1, "Carry your own adapter; avoid unknown USB cables/ports.", "Computer Basics", "Cyber Safety", 3),

  /* ---------- Child Pedagogy (TET) (+8) ---------- */
  Q("Joyful learning in primary school means:", ["Only jokes no study", "Fear-free activity, play & curiosity-led classes", "No books", "Only dance"], 1, "Joy comes from engagement, not dilution of learning.", "Child Pedagogy (TET)", "Teaching Methods", 1),
  Q("Storytelling before a lesson mainly:", ["Wastes time", "Hooks attention & connects prior experience", "Tests memory", "Punishes noise"], 1, "The 3-5 second hook grows into full attention with a good story.", "Child Pedagogy (TET)", "Teaching Methods", 1),
  Q("Using local examples (market, river, harvest) in class follows:", ["Only NCF slogan", "Connecting school knowledge to the child's lived world", "Only exam trick", "Only rural rule"], 1, "Contextual examples make abstract ideas stick.", "Child Pedagogy (TET)", "Curriculum", 2),
  Q("A 'no-detention' friendly classroom handles failure by:", ["Fail tag forever", "Extra support & re-assessment chances", "Ignoring gaps", "Only marks"], 1, "Remediation > retention in foundational years.", "Child Pedagogy (TET)", "Assessment", 2),
  Q("Peer group learning can sometimes cause:", ["Only gains", "Copying & dominance by a few — teacher must structure roles", "No issues", "Only fights"], 1, "Roles, rotation & individual accountability fix group work.", "Child Pedagogy (TET)", "Teaching Methods", 3),
  Q("Children asking 'silly' questions should be:", ["Scolded", "Welcomed — curiosity is learning's engine; clarify kindly", "Ignored", "Sent out"], 1, "Every question is prior-knowledge data for the teacher.", "Child Pedagogy (TET)", "Classroom", 1),
  Q("Multilingual classroom is a:", ["Problem only", "Resource — children bridge languages to learn", "Exam ban", "Urban only"], 1, "Home languages support concept growth (NCF/NEP stance).", "Child Pedagogy (TET)", "Curriculum", 2),
  Q("Assessment 'as learning' means students:", ["Only take tests", "Self-check & reflect on their own progress", "Only rank", "Only copy"], 1, "Self/peer assessment builds ownership (formative spirit).", "Child Pedagogy (TET)", "Assessment", 3),

  /* ---------- Indian Economy (+8) ---------- */
  Q("'Sunrise industries' means:", ["Old declining", "New fast-growing sectors (IT, renewable, EVs)", "Only morning markets", "Only agriculture"], 1, "Emerging sectors with bright future prospects.", "Indian Economy", "Industry", 2),
  Q("Industrial Policy Resolution 1956 classified industries into:", ["3 schedules (state-led model)", "Only private", "Only PPP", "2 lists"], 0, "It was called the 'economic constitution' of industrial India (Mahalanobis era).", "Indian Economy", "Industry", 3),
  Q("'Maharatna, Navratna, Miniratna' are categories of:", ["Private banks", "CPSEs (public sector enterprises) by autonomy/scale", "Only railways", "States"], 1, "Greater financial powers accompany higher categories.", "Indian Economy", "Industry", 3),
  Q("'Disinvestment' means government:", ["Buys more PSU shares only", "Sells part of its stake in PSUs", "Closes all PSUs always", "Only renames"], 1, "Strategic sale = management transfer; minority sale = partial.", "Indian Economy", "Industry", 2),
  Q("'Make in India' (2014) aimed at:", ["Only importing", "Boosting manufacturing & jobs in India", "Only tourism", "Only films"], 1, "Ease of business + FDI to raise manufacturing share.", "Indian Economy", "Industry", 2),
  Q("'Startup India' supports:", ["Only big firms", "New ventures (recognition, tax/process ease via DPIIT)", "Only foreign startups", "Only IT parks"], 1, "Self-certification & fund-of-funds architecture.", "Indian Economy", "Industry", 3),
  Q("MSME 'Udyam' registration helps units get:", ["Only a name", "Recognition for loans, schemes & delayed-payment protection", "Free land always", "Tax zero forever"], 1, "Formal identity unlocks credit & government support.", "Indian Economy", "Industry", 3),
  Q("'One District One Product' (ODOP) promotes:", ["Only one crop per state", "District-specialty products (crafts/food) for markets", "Only exports ban", "Only GI registration"], 1, "Balanced regional development through local specialities.", "Indian Economy", "Industry", 2),

  /* ---------- Bengali / বাংলা (+8) ---------- */
  Q("'একেই কি বলে সভ্যতা' প্রহসন কার?", ["মাইকেল মধুসূদন দত্ত", "দীনবন্ধু মিত্র", "গিরিশ ঘোষ", "অমৃতলাল"], 0, "মাইকেলের ব্যঙ্গপ্রহসন (1860)।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'জমিদার দর্পণ' নাটক কার?", ["মীর মশাররফ হোসেন", "দীনবন্ধু মিত্র", "মাইকেল", "গিরিশচন্দ্র"], 0, "জমিদারি অত্যাচারের নাটক 'জমিদার দর্পণ'।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("বাংলা রঙ্গমঞ্চে 'নটসম্রাট' ও ন্যাশনাল থিয়েটার (1872) যুগের পুরোধা:", ["গিরিশচন্দ্র ঘোষ", "দীনবন্ধু", "অর্ধেন্দুশেখর মুস্তাফি", "বিনোদিনী দাসী (অভিনেত্রী)"], 0, "গিরিশচন্দ্রকে বাংলা নাটকের জনক/নটসম্রাট বলা হয়; বিনোদিনী সেই যুগের মহান অভিনেত্রী।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'চৈতন্যলীল' ও 'ভক্তি' ভাবধারায় গিরিশের বিখ্যাত নাটক:", ["চৈতন্যলীল (1884)", "নীলদর্পণ", "সধবার একাদশী", "জমিদার দর্পণ"], 0, "রামকৃষ্ণের প্রশংসা পেয়েছিল গিরিশের 'চৈতন্যলীল'।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'শর্মিষ্ঠা' (1859) কার প্রথম নাটক?", ["মাইকেল মধুসূদন দত্ত (বাংলা নাটকে নতুন যুগ)", "গিরিশ", "দীনবন্ধু", "জ্যোতিরিন্দ্রনাথ"], 0, "পাশ্চাত্য ধারায় বাংলা নাটকের সূচনা 'শর্মিষ্ঠা'।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'কুলীনকুল সর্বস্ব' (1854) কার সামাজিক নাটক?", ["রামনারায়ণ তর্করত্ন (কুলীন প্রথা-বিদ্রূপ)", "মাইকেল", "গিরিশ", "দীনবন্ধু"], 0, "বাংলা সামাজিক নাটকের আদিযুগের রচনা।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'নবান্ন' (1944) নাটক কার (IPTAA ধারা, দুর্ভিক্ষ-প্রেক্ষিত)?", ["বিজন ভট্টাচার্য", "মনোরঞ্জন ভট্টাচার্য", "তুলসী লাহিড়ী", "শম্ভু মিত্র (অভিনয় ধারা)"], 0, "গণনাট্য আন্দোলনের মাইলফলক 'নবান্ন'।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("বহুরূপী নাট্যদল (1948) ও 'রক্তকরবী' মঞ্চায়নের পুরোধা:", ["শম্ভু মিত্র", "বিজন ভট্টাচার্য", "উৎপল দত্ত", "বাদল সরকার"], 0, "শম্ভু মিত্র-তৃপ্তি মিত্রের বহুরূপী আধুনিক বাংলা থিয়েটারের প্রাণ।", "Bengali / বাংলা", "সাহিত্য", 3),

  /* ---------- Hindi / हिन्दी (+8) ---------- */
  Q("'अंधेर नगरी' नाटक के लेखक:", ["भारतेन्दु हरिश्चंद्र", "जयशंकर प्रसाद", "मोहन राकेश", "लक्ष्मीनारायण Lal"], 0, "भारतेन्दु का व्यंग्य-नाटक 'अंधेर नगरी चौपट राजा'।", "Hindi / हिन्दी", "साहित्य", 2),
  Q("'भारत दुर्दशा' नाटक किसका है?", ["भारतेन्दु हरिश्चंद्र", "प्रतापनारायण मिश्र", "राधाकृष्ण दास", "बालमुकुंद गुप्त"], 0, "भारतेन्दु ने देश-दशा पर चिंतन इसी नाटक में किया।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'सत्य हरिश्चंद्र' नाटक के लेखक:", ["भारतेन्दु हरिश्चंद्र", "गोपाल प्रसाद", "श्रीनिवास दास", "राधाचरण गोस्वामी"], 0, "भारतेन्दु का प्रसिद्ध नाटक (पिता की कथा-प्रेरणा)।", "Hindi / हिन्दी", "साहित्य", 3),
  Q("'रानी केतकी की कहानी' (1803) के लेखक:", ["इंशा अल्ला खाँ", "सदल मिश्र (नासिकेतोपाख्यान)", "लल्लूलाल (प्रेमसागर)", "सदासुखलाल"], 0, "इंशा अल्ला खाँ की यह रचना खड़ी बोली गद्य की प्रारंभिक कृति है।", "Hindi / हिन्दी", "साहित्य इतिहास", 3),
  Q("'प्रेमसागर' के लेखक:", ["लल्लूलाल", "सदल मिश्र", "इंशा अल्ला खाँ", "बृजरत्नदास"], 0, "फोर्ट विलियम कॉलेज परंपरा में लल्लूलाल ने 'प्रेमसागर' लिखा।", "Hindi / हिन्दी", "साहित्य इतिहास", 3),
  Q("'नासिकेतोपाख्यान' किसकी रचना है?", ["सदल मिश्र", "लल्लूलाल", "राजा शिवप्रसाद 'सितारे हिंद'", "भारतेन्दु"], 0, "सदल मिश्र की गद्य-रचना प्रारंभिक खड़ी बोली का नमूना है।", "Hindi / हिन्दी", "साहित्य इतिहास", 3),
  Q("'भाग्यवती' (1877) उपन्यास-परंपरा में किसका नाम आता है?", ["श्रद्धाराम फिल्लौरी", "श्रीनिवास दास (परीक्षा गुरु 1882 प्रथम प्रसिद्ध)", "देवकीनंदन खत्री", "किशोरीलाल गोस्वामी"], 0, "'भाग्यवती' हिंदी के आरंभिक उपन्यासों में गिनी जाती है।", "Hindi / हिन्दी", "साहित्य इतिहास", 3),
  Q("'देवकीनंदन खत्री' की चंद्रकांता-संतति धारा ने लोकप्रिय किया:", ["तिलिस्मी-ऐयारी उपन्यास", "ऐतिहासिक नाटक", "छायावादी काव्य", "निबंध"], 0, "चंद्रकांता ने हिंदी पाठक-वर्ग का विस्तार किया।", "Hindi / हिन्दी", "साहित्य इतिहास", 3),
];
