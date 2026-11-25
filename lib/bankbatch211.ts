// Batch 212 (Step 239): circle mensuration, data sufficiency, present perfect, Purba Medinipur-Digha, Peshwa, collective responsibility, Ohm law, Padma categories, Kohlberg, databases, HDI-poverty, Mahashweta, Dinkar.
import type { BankQ } from "./questionbank";
function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original", sourceType: "ORIGINAL", difficulty };
}
export const batch211Questions: BankQ[] = [
Q("Circumference of circle radius 7 (π=22/7):", ["44 units", "154 area trap", "22 diameter value", "7"], 0, "2πr = 2×22/7×7 = 44.", "Maths", "Circle Circumference r7 44 A212", 1),
Q("Area of circle radius 7 (π=22/7):", ["154 sq units", "44 perimeter trap", "49 square side", "22"], 0, "πr² = 22/7×49 = 154.", "Maths", "Circle Area r7 154 A212", 1),
Q("Data sufficiency: 'Is x even?' Statement I: x is divisible by 2. Answer logic:", ["I alone sufficient", "I never helps divisibility definition", "Need age of x human", "Both useless"], 0, "Divisible by 2 means even—sufficient.", "Reasoning (বুদ্ধিমত্তা)", "DS Even Divisible By 2 Sufficient A212", 2),
Q("Data sufficiency mindset: question asks age; statement gives height only. That statement is:", ["Not sufficient (irrelevant)", "Sufficient by guess average", "Always both needed copy", "Sufficient if tall"], 0, "Height cannot fix age.", "Reasoning (বুদ্ধিমত্তা)", "DS Height Irrelevant Age A212", 1),
Q("Present perfect: 'I ___ my homework just now (already done).'", ["have finished", "finish yesterday past simple clue just perfect match", "am finish", "will finished"], 0, "Have + finished for just-completed action.", "English", "Present Perfect Have Finished A212", 1),
Q("'She has lived in Malda ___ 2015.' (since/for choice)", ["since", "for 10 years period", "from 2015 to grammar", "at 2015"], 0, "Since + point of time (2015).", "English", "Has Lived Since 2015 A212", 1),
Q("Digha sea beach is in district:", ["Purba Medinipur", "South 24 Sagar", "Purulia Ayodhya", "Howrah Uluberia"], 0, "Digha is Purba Medinipur's famous beach.", "West Bengal (পশ্চিমবঙ্গ)", "Digha Purba Medinipur Beach A212", 1),
Q("Purba Medinipur district HQ:", ["Tamluk", "Midnapore Paschim HQ pair", "Digha tourist town", "Haldia port town"], 0, "Tamluk is HQ of Purba Medinipur.", "West Bengal (পশ্চিমবঙ্গ)", "Purba Medinipur HQ Tamluk A212", 1),
Q("Peshwa in Maratha state became powerful mainly from time of:", ["Balaji Vishwanath & Baji Rao I", "Shivaji coronation minister head title early form diff", "Aurangzeb's court Diwan Mughal", "British resident Pune treaty"], 0, "Peshwas rose as de facto rulers 1713 onward.", "History (ভারতের ইতihাস)", "Peshwa Rise Balaji Bajirao A212", 2),
Q("Third Battle of Panipat (1761) Marathas were defeated by:", ["Ahmad Shah Abdali", "Babur 1526 first", "Akbar Bairam 1556 second", "East India Plassey men"], 0, "Abdali crushed Marathas at Panipat III.", "History (ভারতের ইতihাস)", "Panipat Third 1761 Abdali A212", 1),
Q("Collective responsibility means if Lok Sabha passes no-confidence:", ["Whole Council of Ministers must resign", "Only one minister blamed exits", "PM stays by President order rule", "Rajya Sabha dissolves state"], 0, "Cabinet swims or sinks together.", "Polity (সংবিধান)", "Collective Resign No Confidence A212", 2),
Q("PM's resignation results in:", ["Dissolution/fall of entire Council of Ministers", "Only PM office staff change clerk level", "President resigns pair", "Governors all change"], 0, "PM's exit ends the whole cabinet.", "Polity (সংবিধান)", "PM Resigns Whole Cabinet Falls A212", 2),
Q("Ohm's Law: V equals (I current × R resistance)", ["IR (V=IR)", "I/R division", "R/I", "I+R sum"], 0, "Voltage = current × resistance.", "Science (বিজ্ঞান)", "Ohm Law V IR A212", 1),
Q("SI unit of resistance:", ["Ohm (Ω)", "Volt V", "Ampere A", "Watt W"], 0, "Resistance is measured in ohms.", "Science (বিজ্ঞান)", "Resistance Unit Ohm A212", 1),
Q("Padma awards are given in how many categories (Bharat Ratna separate):", ["Three: Vibhushan, Bhushan, Shri", "One only Shri", "Five like Nobel", "Only sports quota"], 0, "Padma trio in descending order.", "General Knowledge", "Padma Three Categories A212", 1),
Q("Second highest civilian award after Bharat Ratna:", ["Padma Vibhushan", "Padma Shri entry", "Arjuna sports", "Gallantry Ashoka"], 0, "Padma Vibhushan ranks second civilian.", "General Knowledge", "Padma Vibhushan Second Civilian A212", 1),
Q("Kohlberg theory studies development of:", ["Moral reasoning", "Language words Chomsky zone", "Body height", "Memory digits"], 0, "Kohlberg staged moral judgment (Heinz dilemma).", "Pedagogy (शिक्षাশাস্ত्र)", "Kohlberg Moral Reasoning A212", 1),
Q("Child obeys rules only to avoid punishment—Kohlberg level:", ["Pre-conventional (punishment-obedience)", "Conventional law order good boy middle", "Post universal ethics", "Formal Piaget cognitive swap"], 0, "Fear of punishment marks first level.", "Pedagogy (शिक्षাশাস্ত्र)", "Kohlberg Punishment Obedience Pre A212", 2),
Q("A database stores information in (tables of rows & columns):", ["Records in tables", "Only songs mp3", "Only printed files almirah", "Virus colonies"], 0, "Databases organise records in tables.", "Computer & ICT", "Database Tables Records Rows A212", 1),
Q("Roll number as unique ID for each student in database is called:", ["Primary key (unique identifier idea)", "Password OTP", "Folder label", "Font style"], 0, "Primary key identifies each record uniquely.", "Computer & ICT", "Primary Key Unique Roll A212", 2),
Q("HDI (Human Development Index) mainly combines health, education &:", ["Income (standard of living)", "Sensex share", "Rainfall", "Army size"], 0, "HDI: life, learning, livelihood.", "Economy (অর্থনীতি)", "HDI Health Education Income A212", 1),
Q("Poverty line in simple words means minimum income needed for:", ["Basic food & essentials", "Luxury car EMI", "Foreign tour yearly", "Gold jewellery norm"], 0, "Below it, basics can't be met.", "Economy (অর্থনীতি)", "Poverty Line Basic Needs A212", 1),
Q("মহাশ্বেতা দেবীর 'হাজার চুরাশির মা' কোন প্রেক্ষাপটে?", ["নকশাল আন্দোলন ও এক মায়ের খোঁজ", "মুঘল দরবার ইতিহাস", "শুধু শিশু রূপকথা", "বিদেশ ভ্রমণ লন্ডন"], 0, "নকশাল যুগের মা সুজাতার উপন্যাস।", "Bengali (বাংলা)", "Mahashweta Hajar Churashir Ma A212", 1),
Q("মহাশ্বেতা দেবী সারা জীবন কাজ করেছেন (Adivasi অধিকার জগৎ):", ["পুরুলিয়া-ঝাড়খণ্ড আদিবাসী অধিকার ও লেখায়", "শুধু কলকাতা থিয়েটার", "শুধু শিশু পত্রিকা সম্পাদনা", "শুধু রান্নার বই"], 0, "Adivasi জীবনই তাঁর সাহিত্যের প্রাণ।", "Bengali (বাংলা)", "Mahashweta Adivasi Adhikar Lekha A212", 2),
Q("दिनकर की 'उर्वशी' पर उन्हें मिला (ज्ञानपीठ 1972)?", ["ज्ञानपीठ पुरस्कार", "साहित्य अकादेमी केवल प्रथम", "पद्म श्री only", "भारत रत्न कवि"], 0, "Dinkar को उर्वशी पर ज्ञानपीठ मिला।", "Hindi / हिन्दी", "Dinkar Urvashi Jnanpith 1972 A212", 2),
Q("दिनकर का पूरा नाम:", ["Ramdhari Singh 'Dinkar'", "सूर्यकांत निराला", "जयशंकर प्रसाद", "नागार्जुन वैद्य"], 0, "राष्ट्रकवि Ramdhari Singh Dinkar।", "Hindi / हिन्दी", "Dinkar Ramdhari Singh Naam A212", 1),
Q("Diameter 14 circle area (r7):", ["154", "44 C", "98 half square", "28"], 0, "r=7 from diameter.", "Maths", "Diameter 14 Area 154 B212", 1),

Q("Semicircle perimeter trick includes (πr + diameter):", ["πr + 2r", "Only πr arc alone often full answer trap PSC loves", "2πr full", "πr² area"], 0, "Boundary includes straight diameter.", "Maths", "Semicircle Perimeter PiR Plus 2r B212", 2),

Q("Ring (annulus) area between R8 r6 (π=3.14 approx value logic):", ["π(64-36)=28π sq units", "π(8-6)=2π width ring no", "π×48", "Only 14 units"], 0, "Subtract inner circle area.", "Maths", "Ring Area 28Pi B212", 2),

Q("DS: Find Rohit's age. I: He is 5 yrs older than Sita. Logic:", ["Not sufficient (Sita age unknown)", "Sufficient arithmetic obvious trap", "Sufficient if Sita adult guess 18", "Both with no data other needed no II given"], 0, "Relative age alone can't fix age.", "Reasoning (বুদ্ধিমত্তা)", "DS Older 5 Not Sufficient B212", 2),

Q("DS golden rule: statement is sufficient only if it gives:", ["One definite answer to the exact question", "Any true fact in universe", "Longer paragraph trust", "Same words as question copy"], 0, "Sufficiency = definite answer.", "Reasoning (বুদ্ধিমত্তা)", "DS Definite Answer Rule B212", 1),

Q("DS: 'Is plant green?' I: It does photosynthesis in leaves logic (school):", ["Sufficient hint (green leaves implied basic, exam style)", "Leaves can be red exceptions botany advanced may deny, basic follows", "Never colour statements", "Need photo DSLR"], 0, "School logic treats photosynthesis leaves as green.", "Reasoning (বুদ্ধিমত্তা)", "DS Photosynthesis Green School B212", 3),

Q("'We have been waiting ___ two hours.'", ["for", "since 2 o clock point", "from since", "at duration"], 0, "For + duration (two hours).", "English", "Waiting For Two Hours B212", 1),

Q("'He has gone to Delhi yesterday' is WRONG because present perfect with finished past time needs:", ["Past simple: He went to Delhi yesterday", "Has went grammar", "Have gone he", "Will went"], 0, "Yesterday forces past simple.", "English", "Went Yesterday Not Has Gone B212", 2),

Q("Correct: 'I ___ this film before (previous experience).'", ["have seen", "see yesterday", "am see", "will seen"], 0, "Life experience uses present perfect.", "English", "Have Seen Film Before B212", 1),

Q("Haldia port & industrial town is in:", ["Purba Medinipur", "South 24 Diamond river", "Hooghly Serampore", "Paschim Bardhaman Asansol"], 0, "Haldia port city is in Purba Medinipur.", "West Bengal (পশ্চিমবঙ্গ)", "Haldia Port Purba Medinipur B212", 1),

Q("Contai (Kanthi) & Egra are subdiv towns of:", ["Purba Medinipur", "Paschim Medinipur separate dist", "Bankura west", "South 24"], 0, "Contai coast subdivision, Purba Medinipur.", "West Bengal (পশ্চিমবঙ্গ)", "Contai Egra Purba Medinipur B212", 1),

Q("Mandarmani & Tajpur emerging beaches of:", ["Purba Medinipur (near Digha belt)", "Sundarban Sagar", "Hooghly river strand", "Darjeeling Glenary view point"], 0, "New sea beaches in Purba Medinipur.", "West Bengal (পশ্চিমবঙ্গ)", "Mandarmani Tajpur Purba Beaches B212", 1),

Q("Baji Rao I famous for (Maratha expansion north slogan Delhi):", ["Fast cavalry expansion to north India", "Only Karnataka south temples", "Only navy Arabian", "Only defensive forts retirement"], 0, "Baji Rao I carried Marathas to Delhi gates.", "History (ভারতের ইতihাস)", "Baji Rao I North Expansion B212", 2),

Q("Maratha confederacy chief houses included Scindia, Holkar, Bhonsle &:", ["Gaekwad (Baroda)", "Nizam Hyderabad enemy ally flip", "Wodeyar Mysore south", "Travancore Kerala"], 0, "Four great Maratha houses + Peshwa centre.", "History (ভারতের ইতিহাস)", "Maratha Houses Gaekwad Baroda B212", 3),

Q("Chauth & Sardeshmukhi were Maratha:", ["Taxes/claims on revenue (1/4 etc)", "Army ranks mansab", "Coin names tanka", "Fort types sea hill"], 0, "Chauth = one-fourth revenue claim.", "History (ভারতের ইতihাস)", "Chauth Sardeshmukhi Maratha Tax B212", 2),

Q("Cabinet collective responsibility is to Lok Sabha, but ministers individually answerable in:", ["Parliament through questions & debates", "Only family court personal", "Only President diary read", "Only Governor state"], 0, "Daily accountability via Parliament tools.", "Polity (সংবিধান)", "Ministers Answerable Parliament Qs B212", 2),

Q("Cabinet vs Council: Cabinet is smaller inner group of:", ["Senior ministers (Council is bigger whole)", "All MLAs state", "All MPs both houses", "Judges + ministers mix"], 0, "Cabinet ⊂ Council of Ministers.", "Polity (সংবিধান)", "Cabinet Smaller Inner Council B212", 1),

Q("PM can recommend dissolution of (Lok Sabha to President before term):", ["Lok Sabha", "Rajya Sabha permanent never dissolves", "State assemblies wholesale daily", "Supreme Court bench"], 0, "PM may advise early LS dissolution.", "Polity (সংবিধান)", "PM Advise LS Dissolution B212", 2),

Q("Current through wire 2A, resistance 5Ω voltage needed:", ["10 V", "2.5 divide", "7 add", "10 W unit wattage trap answer volts"], 0, "V=2×5=10 V.", "Science (বিজ্ঞান)", "V 2A 5 Ohm 10 Volt B212", 1),

Q("Electric power formula P equals:", ["V × I", "V/I resistance law", "I/R", "Only time hours bill kWh energy"], 0, "Power = voltage × current.", "Science (বিজ্ঞান)", "Power P VI Formula B212", 1),

Q("Thicker wire (more area) has electrical resistance:", ["Lower", "Higher thin easy opposite", "Same all copper lengths equal consider length too school area rule", "Infinite rubber"], 0, "Thick wires resist less.", "Science (বিজ্ঞান)", "Thick Wire Lower Resistance B212", 2),

Q("Padma Shri is which rank among Padma (entry highest last):", ["Fourth highest civilian overall (after BR, Vibhushan, Bhushan)", "Second after BR", "Above Vibhushan list order names", "Only state govt medal"], 0, "Shri is the Padma entry honour.", "General Knowledge", "Padma Shri Fourth Civilian B212", 1),

Q("Padma awards announced yearly around (Republic Day eve):", ["25 January (Republic Day eve)", "15 August always main list sports separate Khel Aug", "2 Oct Gandhi Jayanti", "Only Diwali"], 0, "Padma lists come on Republic Day eve.", "General Knowledge", "Padma Announced Republic Eve B212", 2),

Q("Gallantry awards wartime highest is Param Vir Chakra, peacetime highest:", ["Ashok Chakra", "Kirti second peace", "Shaurya third", "Sena Medal service army"], 0, "Ashok Chakra is top peacetime gallantry.", "General Knowledge", "Ashok Top Peacetime Gallantry B212", 1),

Q("Kohlberg highest stage people judge by:", ["Universal ethical principles", "avoid slap stage1", "please teacher stage3 good boy", "law blind stage4 even unjust nuance post"], 0, "Principled conscience is stage six ideal.", "Pedagogy (शिक्षাশাস্ত्र)", "Kohlberg Highest Universal Ethics B212", 2),

Q("Good boy/good girl orientation (praise seeking) is Kohlberg:", ["Conventional level", "Pre baby fear", "Post universal", "Piaget concrete play"], 0, "Approval seeking = conventional stage 3.", "Pedagogy (शिक्षাশাস্ত्र)", "Good Boy Conventional Kohlberg B212", 2),

Q("Law & order orientation values (duty, rules of society):", ["Conventional stage 4", "Stage 1 punishment", "Stage 6 conscience above unjust argument", "Sensorimotor baby law book"], 0, "Stage four keeps social order focus.", "Pedagogy (शिक्षাশাস্ত्र)", "Law Order Stage Four Kohlberg B212", 2),

Q("Primary key can't be (duplicate or empty rule):", ["Duplicate for two students (must be unique)", "Number roll assigned", "Admission ID official", "Aadhaar masked concept never print"], 0, "Primary key must be unique, non-empty.", "Computer & ICT", "Primary Key No Duplicate B212", 1),

Q("Sorting student data by marks high→low is called:", ["Descending order", "Ascending low-high", "Filtering only girls condition", "Deleting toppers"], 0, "High to low = descending.", "Computer & ICT", "Descending Marks Sort High Low B212", 1),

Q("Filtering in spreadsheet/database shows:", ["Only rows matching condition (hiding others temporarily)", "Deletes rows permanently gone", "Prints bills billing", "Only charts graph"], 0, "Filter displays matching records.", "Computer & ICT", "Filter Matching Rows Show B212", 1),

Q("HDI is published globally by (UNDP):", ["United Nations Development Programme", "World Bank only loans data cousin HDR office moved history UNDP", "IMF money lender", "WTO trade"], 0, "UNDP releases Human Development Reports.", "Economy (অর্থনীতি)", "HDI Published UNDP B212", 1),

Q("Multidimensional poverty counts (health-education-living deprivations beyond money):", ["Many lacks together, not income alone", "Only cash ₹ in pocket daily", "Only gold per family", "Only Sensex down days"], 0, "MPI sees overlapping deprivations.", "Economy (অর্থনীতি)", "Multidimensional Poverty Many Lacks B212", 2),

Q("Tendulkar Committee in India is associated with (poverty estimation):", ["Poverty line methodology", "Cricket selection BCCI", "Bank merger PSU", "GST rates fitment"], 0, "Tendulkar committee recast poverty method.", "Economy (অর্থনীতি)", "Tendulkar Committee Poverty Method B212", 3),

Q("মহাশ্বেতা দেবী রচিত 'অক্লান্ত কৌরব' নয় বরং তাঁর খ্যাতনামা ছোটগল্প সংকলন ধাঁচের কাজ (তাঁর বিখ্যাত উপন্যাস 'সিধু কানুর ডাকে'? সঠিক পরিচিতি বই):", ["অরণ্যের অধিকার", "হাঁসুলি Tarashankar", "অগ্নীশ্বর বনফুল", "তিতাস অদ্বৈত নদী"], 0, "অরণ্যের অধিকার মহাশ্বেতার বিরসা উপন্যাস।", "Bengali (বাংলা)", "Mahashweta Aranyer Adhikar B212", 1),

Q("মহাশ্বেতা দেবী জ্ঞানপীঠ পান কোন সালে (1996)?", ["1996", "1976 Ashapurna", "1981 প্রথম বাঙালি বিভূতি যুগ নয়", "2006 মৃত্যু দশক"], 0, "মহাশ্বেতা জ্ঞানপীঠ পান 1996-এ।", "Bengali (বাংলা)", "Mahashweta Jnanpith 1996 B212", 2),

Q("'সিধু-কানু' মহাশ্বেতার বলয়ে কোন বিদ্রোহের (সাঁওতাল হল 1855)?", ["সাঁওতাল বিদ্রোহ (হুল)", "চুয়াড় Bankura", "নীল চাষ 1859", "সিপাহী 1857 সেনা"], 0, "সিধু-কানু সাঁওতাল হুলের নায়ক।", "Bengali (বাংলা)", "Mahashweta Sidhu Kanu Santhal Hul B212", 2),

Q("दिनकर की 'रश्मिरथी' किस योद्धा पर है?", ["कर्ण (महाभारत)", "अर्जुन गीता", "राम वनवास", "शिव तांडव"], 0, "रश्मिरथी कर्ण की महिमा का काव्य है।", "Hindi / हिन्दी", "Dinkar Rashmirathi Karna B212", 1),

Q("दिनकर को 'राष्ट्रकवि' के साथ मुख्यतः किस रस का कवि कहते हैं?", ["वीर रस", "हास्य रस", "करुण मीरा भक्ति", "शृंगार रीति बिहारी"], 0, "दिनकर वीर रस के सूर्य हैं—नाम भी दिनकर।", "Hindi / हिन्दी", "Dinkar Veer Ras Surya B212", 1),

Q("'हुंकार' व 'कलम आज उनकी जय बोल' दिनकर की कविता पंक्तियाँ किस भाव की हैं?", ["राष्ट्रीय हुंकार व शहीद वंदना", "प्रेम विरह सावन", "बाल लोरी नींद", "भजन आरती"], 0, "दिनकर की कलम हुंकार है।", "Hindi / हिन्दी", "Dinkar Hunkar Shahid Vandana B212", 2),

Q("Wheel circumference 44cm radius logic r:", ["7 cm", "22", "14 diameter same value 7 radius correct diameter 14", "44"], 0, "2×22/7×r=44 → r7 final B212.", "Maths", "Circumference 44 Radius 7 Final212", 1),

Q("DS statement 'x is 10' to 'Is x > 5?' is:", ["Sufficient (10 > 5)", "Insufficient unknown value stated literally trap", "Need caste", "Only if tomorrow"], 0, "Given value answers comparison.", "Reasoning (বুদ্ধিমত্তা)", "DS X10 Greater5 Sufficient Final212", 1),

Q("'I have just eaten' Bengali boy error 'yesterday' add করে Present perfect ভাঙে—rule শিক্ষা:", ["Finished time words (yesterday/ago) take past simple", "Have is god tense every", "Eaten never past", "Just yesterday same meaning calendar no"], 0, "Time words decide tense.", "English", "Just Eaten Yesterday Rule Final212", 2),

Q("Digha-Shankarpur-Tajpur-Mandarmani cluster in one district:", ["Purba Medinipur coast", "South 24 Sagar all", "Darjeeling", "Nadia"], 0, "East Midnapore sea strip.", "West Bengal (পশ্চিমবঙ্গ)", "Digha Shankarpur Cluster Purba Final212", 1),

Q("Treaty of Bassein (1802) Peshwa Baji Rao II accepting British subsidiary became cause of:", ["Second Anglo-Maratha War path", "First Panipat 1526", "1857 sepoy direct sole", "Plassey company Bengal 45 yrs before"], 0, "Bassein treaty pulled British into Maratha politics.", "History (ভারতের ইতিহাস)", "Treaty Bassein 1802 Maratha Final212", 3),

Q("Zero hour in Parliament comes (after Question Hour unlisted urgency):", ["Immediately after Question Hour", "Before oath at 9 am news", "Only midnight budget", "Only Friday prayer gap custom"], 0, "Zero Hour follows Question Hour (~12 noon).", "Polity (সংবিধান)", "Zero Hour After Question Final212", 1),

Q("Fuse wire is made of (low melting alloy safety):", ["Low melting point material (tin-lead type)", "Thick copper never melt short house burns", "Iron high melt rod", "Plastic insulation only"], 0, "Fuse melts first to save wiring.", "Science (বিজ্ঞান)", "Fuse Low Melting Alloy Final212", 1),

Q("Bharat Ratna can be given posthumously & to non-citizens—Khan Abdul Ghaffar example:", ["Frontier Gandhi got Bharat Ratna (foreigner citizen of Pakistan)", "Only Indians by birth law read actually foreigners eligible", "No dead ever Lal Bahadur first posthumous trap", "Only living sports"], 0, "Award crosses citizenship & death.", "General Knowledge", "Bharat Ratna Foreigner Ghaffar Final212", 3),

Q("Moral 'why' matters in Kohlberg more than:", ["Only yes/no choice (reasoning stage judged)", "Height of child", "Handwriting neat", "Marks in maths"], 0, "Kohlberg scores reasons behind choices.", "Pedagogy (शिक्षাশাস্ত्र)", "Kohlberg Why Reason Matters Final212", 2),

Q("Query in database (asking question to data) like:", ["Show students scoring >80", "Print all chairs", "Delete school", "Paint table wood"], 0, "Queries fetch matching records.", "Computer & ICT", "Database Query Marks Above 80 Final212", 1),

Q("Amartya Sen capability approach influenced HDI thinking (development as):", ["Freedom & capabilities of people", "Only factories smoke", "Only army missiles", "Only gold reserve RBI vault"], 0, "Sen made development human freedom.", "Economy (অর্থনীতি)", "Sen New Waves Final212", 3),

Q("মহাশ্বেতা দেবীর পিতা (Manish Ghatak কবি) সাহিত্য পরিবার:", ["কবি Manish Ghatakের কন্যা মহাশ্বেতা (ঋত্বিক ভাই)", "বিভূতি পুত্র তারাদাস পিতা confuse", "শরৎ পুত্র", "রবীন্দ্র সরাসরি বংশ"], 0, "মহাশ্বেতা সাহিত্যিক পরিবারের সন্তান।", "Bengali (বাংলা)", "Mahashweta Pita Manish Ghatak Final212", 2),

Q("दिनकर का जन्म स्थान (सिमरिया, बिहार) स्मृति:", ["बिहार के सिमरिया गाँव", "काशी भारतेंदु", "मिथिला Nagarjun", "प्रयाग महादेवी"], 0, "Dinkar बिहार की मिट्टी के कवि हैं।", "Hindi / हिन्दी", "Dinkar Chale Bhool Bhulaiya Final212", 1),

Q("Circle diameter 20 area:", ["314 (πr² r10)", "62.8 circumference", "200", "400 square"], 0, "r10 area = 314.", "Maths", "Diameter 20 Area 314 Top212", 1),

Q("DS trap: Combining two weak statements still may be:", ["Insufficient (two clouds no rain)", "Sufficient by length", "Always sufficient two > one maths rule", "Answer is option C religiously"], 0, "More irrelevant data is still irrelevant.", "Reasoning (বুদ্ধিমত্তা)", "DS Two Weak Still Insufficient Top212", 2),

Q("'Since morning' vs 'for morning' correct phrase:", ["Since morning (point)", "For morning point of day count noun duration no starts", "At since", "By morning deadline separate"], 0, "Morning is a starting point.", "English", "Since Morning Point Phrase Top212", 1),

Q("Kolaghat thermal & Rupnarayan in Purba Medinipur is also known for (hilsa Kolaghat ilish):", ["Rupnarayan hilsa & power town", "Only tea estates", "Only coal mines Raniganj Paschim", "Ski slopes"], 0, "Kolaghat ilish is famous across Bengal.", "West Bengal (পশ্চিমবঙ্গ)", "Kolaghat Power Hilsa Rupnarayan Top212", 2),

Q("Anglo-Maratha wars ended Maratha power finally in year (1818):", ["1818 (Third war, Peshwa surrender)", "1761 Panipat revival after decade actually power declined but wars later", "1802 treaty year itself end", "1857 last war name"], 0, "1818 closed Maratha sovereignty.", "History (ভারতের ইতihাস)", "Maratha End 1818 Third War Top212", 2),

Q("Cabinet decisions are (collective & confidential, ministers defend publicly rule):", ["All ministers defend in public even if argued inside", "Each minister attacks own govt on TV daily free", "Only PM speaks even in LS answers daily rota actually ministers answer their dept", "Judges defend budget"], 0, "Unity outside, debate inside.", "Polity (সংবিধান)", "Cabinet Unity Public Defence Top212", 3),

Q("Unit of electric energy in bills:", ["kWh (unit)", "Volt pressure", "Ampere flow", "Ohm resist"], 0, "Bijli bill counts kWh units.", "Science (বিজ্ঞান)", "Electric Bill Unit Kwh Top212", 1),

Q("Sports awards Khel Ratna highest name earlier (Rajiv → Dhyan Chand Khel Ratna rename 2021):", ["Major Dhyan Chand Khel Ratna", "Arjuna lifetime all", "Dronacharya players coach swap", "Padma Shri sports only"], 0, "Khel Ratna is India's top sports award.", "General Knowledge", "Khel Ratna Dhyan Chand Top Top212", 1),

Q("Kohlberg used stories/dilemmas (hypothetical) to judge:", ["Moral reasoning levels", "Reading speed fluency", "Body reflex", "Musical memory"], 0, "Dilemmas reveal moral stage.", "Pedagogy (शिक्षাশাস্ত्र)", "Kohlberg Dilemma Moral Levels Top212", 1),

Q("Spreadsheet formula error #DIV/0! means:", ["Dividing by zero/blank", "File deleted cloud", "Virus in cell greedy", "Printer jam code"], 0, "Zero division triggers this error.", "Computer & ICT", "Div0 Error Dividing Zero Top212", 1),

Q("NITI Aayog's poverty/ nutrition indices align with broader (SDG India Index):", ["SDG India Index by NITI", "Sensex green index BSE", "Only CPI monthly RBI", "Only SECC census court"], 0, "NITI tracks state SDG performance.", "Economy (অর্থনীতি)", "NITI SDG India Index Top212", 2),

Q("মহাশ্বেতার 'বায়োস্কোপ' নয়, বিখ্যাত সম্পাদনা পত্রিকা (এক্ষণ) যুগ থেকেই তিনি যুক্ত:", ["এক্ষণ পত্রিকার সম্পাদনা জগৎ", "শুধু কৃত্তিবাস কবিতা", "শুধু শিশু সন্দেশ ফেলুদা ম্যাগ", "কেবল সরকারি গেজেট"], 0, "মহাশ্বেতা এক্ষণ পত্রিকার সম্পাদক ছিলেন।", "Bengali (বাংলা)", "Mahashweta Ekkhon Patrika Top212b", 3),

Q("दिनकर की 'परशुराम की प्रतीक्षा' किस आधुनिक संदर्भ (1962 चीन युद्ध काल) से जुड़ी?", ["राष्ट्रीय सुरक्षा व वीरता आह्वान", "केवल पौराणिक कथा पुनर्कथन", "केवल प्रेम गीत", "केवल वर्षा"], 0, "1962 के बाद दिनकर ने राष्ट्र को जगाया।", "Hindi / हिन्दी", "Dinkar Parashuram Pratiksha 1962 Top212b", 3),

Q("Ring outer 10 inner 6 area:", ["64? compute π(100-36)=64π sq", "16π difference radii square error 4²", "4π", "π×16 diameter"], 0, "R²−r² = 64.", "Maths", "Ring 10 6 Area 64Pi Top212b", 2),

Q("DS: Statement 'He is tallest in class' answers 'Who is shortest?'", ["No (insufficient)", "Yes reverse logic all heights listed no", "Tallest is shortest in mirror joke", "Class photo count"], 0, "Tallest fact can't name shortest.", "Reasoning (বুদ্ধিমত্তা)", "DS Tallest Cannot Shortest Top212b", 1),

Q("'I have not seen him ___ last week' since point:", ["since", "for week duration phrase since last week point from then common exam since", "at week", "by week"], 0, "Since + last week point.", "English", "Not Seen Since Last Week Top212b", 1),

Q("Mecheda & Panskura (flower/vegetable) East Medinipur towns on NH:", ["Purba Medinipur towns", "Paschim HQ side district বিভাগ", "Bankura", "Jhargram"], 0, "Both towns in Purba Medinipur.", "West Bengal (পশ্চিমবঙ্গ)", "Mecheda Panskura Purba Towns Top212b", 1),

Q("Peshwa office location/capital (Poona/Pune):", ["Pune", "Satara Chhatrapati seat separate two powers Maratha polity", "Nagpur Bhonsle house", "Baroda Gaekwad"], 0, "Peshwas ruled from Pune.", "History (ভারতের ইতihাস)", "Peshwa Capital Pune Top212b", 2),

Q("Collective responsibility origin model (Westminster) India adopted cabinet system mainly from:", ["British parliamentary model (with written Constitution)", "US presidential fixed", "Swiss direct all referenda", "No model original caste panchayat"], 0, "Cabinet govt follows Westminster pattern.", "Polity (সংবিধান)", "Cabinet Westminster Model Top212b", 2),

Q("Series & parallel bulb brightness home circuit is parallel because voltage per bulb:", ["Full mains voltage each branch", "Shared voltage series divided", "Battery no mains home AC nuance school DC circuit basics", "Only fuse rating"], 0, "Parallel branches get full voltage.", "Science (বিজ্ঞান)", "Parallel Bulb Full Bright Top212b", 2),

Q("Arjuna Award is for (sports excellence), Dronacharya for:", ["Coaches", "Players only lifetime Khel", "Umpires mandatory no coach also got separated audience", "Sports journalists only"], 0, "Dronacharya honours coaches.", "General Knowledge", "Dronacharya Coaches Award Top212b", 1),

Q("Pre-conventional child steals? 'I won't, teacher will beat' reason level:", ["Stage 1 punishment fear", "Stage 5 contract rights", "Stage 6 conscience", "formal algebra Piaget"], 0, "Fear defines first moral stage.", "Pedagogy (शिक्षাশাস্ত्र)", "Steal Fear Stage One Kohlberg Top212b", 2),

Q("A student table sorted by name A-Z is:", ["Ascending order", "Descending marks", "Filter roll", "Query fees"], 0, "A to Z is ascending.", "Computer & ICT", "Sort Name AZ Ascending Top212b", 1),

Q("World Bank ease/development reports notwithstanding India's own poverty counts come (NITI/multi poverty report uses NFHS data):", ["NFHS-based MPI reports in India (NITI)", "Only Bollywood collections poverty proxy", "Only bank NPA world war", "Only rail census"], 0, "NFHS powers India's MPI estimates.", "Economy (অর্থনীতি)", "NFHS MPI NITI Poverty Top212b", 3),

Q("মহাশ্বেতা দেবীর 'ঝাঁসির রানি' গবেষণা বই তাঁর প্রথম দিকের কাজের এক অধ্যায়:", ["হ্যাঁ, ঝাঁসির রানি তাঁর জীবনীমূলক গবেষণা", "না, তা Bankim উপন্যাস দেবী চৌধুরানী বিভ্রম", "তা শরৎ উপন্যাস", "তা কবিতা গুচ্ছ"], 0, "ঝাঁসির রানি মহাশ্বেতার প্রথম খ্যাত বই (1956)।", "Bengali (বাংলা)", "Mahashweta Jhansir Rani Gabeshana Top212b", 2),

Q("दिनकर के काव्य में 'समर शेष है' पंक्ति किसे जगाती है?", ["राष्ट्र को कर्म के लिए", "सोते बच्चे लोरी", "केवल किसान वर्षा नृत्य", "केवल प्रेमी मिलन"], 0, "दिनकर की वाणी राष्ट्र जागरण है।", "Hindi / हिन्दी", "Dinkar Samar Shesh Rashtriya Top212b", 2),

];
