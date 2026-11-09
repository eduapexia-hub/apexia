import type { BankQ } from "./questionbank";
function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original", sourceType: "ORIGINAL", difficulty };
}

export const batch219Questions: BankQ[] = [
Q("A number increased by 20% then decreased by 20% net:", ["4% decrease", "No change", "4% increase", "40% change"], 0, "Successive change: −4% net.", "Maths", "Plus20 Minus20 Net Minus4 A220", 2),
Q("If 40% of x = 240, x:", ["600", "96", "400", "640"], 0, "240 ÷ 0.4 = 600.", "Maths", "40 Percent X 600 A220", 1),
Q("Selling price ₹450 after 10% loss: cost price:", ["₹500", "₹405", "₹495", "₹410"], 0, "450 is 90% of CP.", "Maths", "SP450 Loss10 CP500 A220", 2),
Q("Pointing to a photo, Ravi says 'She is my mother's only daughter.' She is Ravi's:", ["Sister", "Mother", "Aunt", "Cousin"], 0, "Mother's only daughter = sister.", "Reasoning (বুদ্ধিমত্তা)", "Photo Mother Only Daughter Sister A220", 1),
Q("A is B's brother; B is C's mother; A is C's:", ["Maternal uncle (mama)", "Father", "Grandfather", "Brother"], 0, "Mother's brother is mama.", "Reasoning (বুদ্ধিমত্তা)", "A B Mother Maternal Uncle A220", 1),
Q("Wife of my father is my (relation naming):", ["Mother", "Aunt", "Sister", "Grandmother"], 0, "Father's wife is mother in basic relation Qs.", "Reasoning (বুদ্ধিমত্তা)", "Wife Of Father Mother A220", 1),
Q("Antonym of 'Expand':", ["Contract", "Extend", "Enlarge", "Spread"], 0, "Contract opposes expand.", "English", "Antonym Expand Contract A220", 1),
Q("Synonym of 'Rapid' (repeat concept new context, fast train):", ["Swift", "Slow", "Late", "Weak"], 0, "Rapid means swift.", "English", "Synonym Rapid Swift Train A220", 1),
Q("'Look ___ the word in the dictionary.'", ["up", "on", "at only when seeing", "for searching"], 0, "Look up = search meaning.", "English", "Look Up Dictionary A220", 1),
Q("Nadia district, birthplace of Chaitanya Mahaprabhu:", ["Nabadwip", "Krishnanagar HQ clay dolls", "Shantipur", "Ranaghat"], 0, "Nabadwip is Chaitanya's birth town.", "West Bengal (পশ্চিমবঙ্গ)", "Nabadwip Nadia Chaitanya Birth A220", 1),
Q("Krishnanagar in Nadia is famed for:", ["Clay models/dolls (Ghurni)", "Tea", "Marble", "Steel"], 0, "Ghurni clay art is world-famous.", "West Bengal (পশ্চিমবঙ্গ)", "Krishnanagar Clay Ghurni A220", 1),
Q("Battle of Plassey (1757) was fought in:", ["Nadia district (Palashi)", "Murshidabad HQ Nawab", "Kolkata", "Hooghly"], 0, "Palashi ground lies in Nadia.", "West Bengal (পশ্চিমবঙ্গ)", "Plassey 1757 Nadia A220", 2),
Q("Pala dynasty founder of Bengal:", ["Gopala", "Dharmapala", "Devapala", "Mahipala"], 0, "Gopala founded Pala rule c. 750 CE.", "History (ভারতের ইতihাস)", "Gopala Founded Pala A220", 1),
Q("Dharmapala founded the famous university:", ["Vikramshila", "Nalanda older", "Takshashila ancient", "Odantapuri other Bihar monastery"], 0, "Vikramshila was Dharmapala's creation.", "History (ভারতের ইতihাস)", "Dharmapala Vikramshila Founded A220", 2),
Q("Sena dynasty's famous king linked to Kulinism tradition:", ["Ballala Sena", "Vijaya Sena founder", "Lakshmana Sena last", "Hemanta Sena"], 0, "Ballala Sena is linked with Kulinism.", "History (ভারতের ইতihাস)", "Ballala Sena Kulinism A220", 2),
Q("73rd Amendment (1992) gave constitutional status to:", ["Panchayati Raj", "Municipalities 74th pair", "Cooperatives", "Finance Commission"], 0, "73rd = Panchayats; 74th = Municipalities.", "Polity (সংবিধান)", "73rd Panchayati Raj Status A220", 1),
Q("Panchayat elections are conducted by:", ["State Election Commission", "ECI directly", "District Collector alone", "BDO"], 0, "State EC conducts local body polls.", "Polity (সংবিধান)", "Panchayat Polls State EC A220", 1),
Q("Reservation for women in Panchayats (constitutional minimum):", ["One-third (33%)", "50% by Centre directly", "10%", "No reservation"], 0, "73rd Amendment reserves at least 1/3 seats.", "Polity (সংবিধান)", "Panchayat Women One Third A220", 2),
Q("Sound needs ___ to travel:", ["A medium (solid/liquid/gas)", "Vacuum best", "Only light", "Nothing"], 0, "Sound cannot travel in vacuum.", "Science (বিজ্ঞান)", "Sound Needs Medium A220", 1),
Q("Unit of frequency of sound:", ["Hertz", "Decibel loudness", "Ohm", "Joule"], 0, "Frequency is measured in hertz.", "Science (বিজ্ঞান)", "Frequency Unit Hertz A220", 1),
Q("Echo is due to:", ["Reflection of sound", "Refraction", "Absorption", "Dispersion"], 0, "Echo bounces off surfaces.", "Science (বিজ্ঞান)", "Echo Reflection Sound A220", 1),
Q("First Indian to win individual Olympic gold (2008):", ["Abhinav Bindra", "Rajyavardhan Rathore silver 2004", "Leander Paes bronze", "Karnam Malleswari"], 0, "Abhinav Bindra, Beijing shooting gold.", "General Knowledge", "Abhinav Bindra Gold 2008 A220", 2),
Q("Mary Kom is associated with:", ["Boxing", "Wrestling", "Judo", "Archery"], 0, "Mary Kom, champion boxer from Manipur.", "General Knowledge", "Mary Kom Boxing A220", 1),
Q("Neeraj Chopra won Olympic gold in:", ["Javelin throw (Tokyo 2020)", "Shot put", "Discuss", "Hammer"], 0, "Neeraj Chopra javelin gold, 87.58 m.", "General Knowledge", "Neeraj Chopra Javelin Gold A220", 1),
Q("Montessori method stresses:", ["Learning through senses & self-activity", "Only lecture", "Only rote", "Only exams"], 0, "Montessori children learn by doing.", "Pedagogy (शिक्षाशास्त्र)", "Montessori Senses Self Activity A220", 1),
Q("'Play is the work of the child' idea is central to:", ["Kindergarten/Froebel & Montessori thinking", "Only drill method", "Only grammar translation", "Only lecturing"], 0, "Play-way learning respects childhood.", "Pedagogy (शिक्षाशास्त्र)", "Play Work Of Child Froebel A220", 2),
Q("Strong password practice for students:", ["Long, unique, not shared with anyone", "Only name123", "Same for all apps", "Share with friends"], 0, "Unique long passwords protect accounts.", "Computer & ICT", "Password Long Unique Safe A220", 1),
Q("Population grows 10% yearly; after 1 year 11,000 now: before:", ["10,000", "9,900", "10,100", "12,100"], 0, "Divide by 1.1.", "Maths", "Population Before 10000 B220", 1),

Q("Exam pass 70%: 210 passed: total candidates:", ["300", "147", "280", "700"], 0, "210 ÷ 0.7 = 300.", "Maths", "Pass 210 Total 300 B220", 1),

Q("Price falls 25%: new price of ₹800:", ["₹600", "₹775 zero discount copy", "₹200 discount amount sought confusion", "₹825 rise"], 0, "75% of 800 = 600.", "Maths", "Price Falls 800 To 600 B220", 1),

Q("Grandfather's son is my (if that son is my father line direct):", ["Father/uncle: grandfather's son may be father or uncle—direct single answer in basic set: Uncle if not father; standard puzzles mark 'Father or Uncle'", "Only sure son", "Only brother", "Only cousin"], 0, "Relation puzzles love 'father or uncle' care.", "Reasoning (বুদ্ধিমত্তা)", "Grandfather Son Father Or Uncle B220", 2),

Q("Sister of my brother is my:", ["Sister", "Aunt", "Mother", "Cousin"], 0, "Same sibling circle.", "Reasoning (বুদ্ধিমত্তা)", "Sister Of Brother Sister B220", 1),

Q("If A is mother of B, B is father of C: A is C's:", ["Grandmother", "Mother direct gen skip", "Aunt", "Sister"], 0, "Two generations up.", "Reasoning (বুদ্ধিমত্তা)", "Mother Father Grandmother B220", 1),

Q("Antonym of 'Victory' new frame (army):", ["Defeat", "Win", "Trophy", "Pride"], 0, "Army faces victory or defeat.", "English", "Antonym Victory Defeat Army B220", 1),

Q("'Give ___ smoking' phrasal (quit):", ["give up", "give in yield argument", "give off smell", "give away free"], 0, "Give up = quit habit.", "English", "Give Up Smoking Quit B220", 1),

Q("Comparative of 'good':", ["better", "gooder", "more good", "bestest"], 0, "Good→better→best.", "English", "Good Better Best Degree B220", 1),

Q("Shantipur in Nadia is famous for:", ["Handloom sarees (tant)", "Steel", "Tea", "Marble"], 0, "Shantipur tant sarees are famed.", "West Bengal (পশ্চিমবঙ্গ)", "Shantipur Tant Saree Nadia B220", 1),

Q("Mayapur in Nadia (across Nabadwip) is HQ of:", ["ISKCON (Chandrodaya temple)", "Ramakrishna Math Belur", "Only church", "Only mosque"], 0, "Mayapur hosts ISKCON HQ.", "West Bengal (পশ্চিমবঙ্গ)", "Mayapur ISKCON HQ Nadia B220", 1),

Q("Phulia-Shantipur belt district:", ["Nadia", "Birbhum", "Cooch", "Malda"], 0, "Weaving belt of Nadia.", "West Bengal (পশ্চিমবঙ্গ)", "Phulia Shantipur Nadia Belt B220", 1),

Q("Dharmapala's Pala empire capital-side & Somapura monastery (Paharpur in Bangladesh) built under:", ["Dharmapala", "Gopala founder only", "Ballala Sena after dynasty", "Harsha north contemporary before"], 0, "Somapura Mahavihara was Pala glory.", "History (ভারতের ইতihাস)", "Somapura Dharmapala Paharpur B220", 3),

Q("Devapala received envoy from (Suvarnabhumi Balaputradeva for Nalanda monastery):", ["Sailendra king Balaputradeva", "Only Chinese emperor silk", "Only Arab caliph horses", "Only Roman Caesar"], 0, "Nalanda drew Southeast Asian patronage.", "History (ভারতের ইতিহাস)", "Balaputra Nalanda Devapala B220", 3),

Q("Lakshmana Sena's reign ended with raid of (Bakhtiyar Khalji 1204):", ["Bakhtiyar Khalji's Bengal raid", "Alauddin Delhi market later", "Babur Panipat", "Maratha Bargi 1740s"], 0, "1204 changed Bengal's rule.", "History (ভারতের ইতihাস)", "Bakhtiyar Khalji 1204 Bengal B220", 2),

Q("First general election of Panchayats after 73rd & WB Panchayat Act history—WB Panchayat system elections first held:", ["1978", "1993 first ever after act national amendment assumption", "1952 LS first confusion", "2008 only"], 0, "WB led Panchayat polls from 1978.", "Polity (সংবিধান)", "WB Panchayat Elections 1978 B220", 3),

Q("Three tiers of Panchayati Raj in WB:", ["Gram Panchayat, Panchayat Samiti, Zilla Parishad", "Only village & district two", "Only block", "Only municipality wards"], 0, "Three-tier rural governance.", "Polity (সংবিধান)", "WB Panchayat Three Tiers B220", 1),

Q("Zilla Parishad works at:", ["District level", "Village only", "Block only Samiti", "State secretariat"], 0, "Zilla = district tier.", "Polity (সংবিধান)", "Zilla Parishad District Level B220", 1),

Q("Ultrasonic sound frequency is above:", ["20,000 Hz", "20 Hz low", "200 Hz speech", "2 Hz"], 0, "Beyond human hearing upper limit.", "Science (বিজ্ঞান)", "Ultrasound Above 20000Hz B220", 2),

Q("SONAR uses:", ["Ultrasonic waves (echo ranging)", "Only X rays bones", "Only light fibre", "Only magnets"], 0, "SONAR listens to underwater echoes.", "Science (বিজ্ঞান)", "SONAR Ultrasonic Echo B220", 1),

Q("Bats navigate using:", ["Echolocation (ultrasound)", "Only smell maps", "Only star compass birds", "Only touch whiskers cats"], 0, "Bats hear their own echoes.", "Science (বিজ্ঞান)", "Bats Echolocation Ultrasound B220", 1),

Q("PV Sindhu won Olympic silvers/bronze in:", ["Badminton", "Tennis", "Table tennis", "Squash"], 0, "Sindhu, India's badminton queen.", "General Knowledge", "PV Sindhu Badminton Olympics B220", 1),

Q("Saina Nehwal Olympic bronze (London 2012):", ["Badminton", "Boxing Mary Kom year same pair diff sport", "Wrestling Sakshi 2016", "Shooting"], 0, "Saina's 2012 badminton bronze.", "General Knowledge", "Saina Nehwal Bronze 2012 B220", 2),

Q("Lovlina Borgohain Olympic medal sport:", ["Boxing", "Judo", "Karate 2020 new", "Taekwondo"], 0, "Lovlina boxed to Tokyo bronze.", "General Knowledge", "Lovlina Borgohain Boxing Medal B220", 1),

Q("Froebel founded:", ["Kindergarten", "Only university", "Only exam board", "Only library"], 0, "Froebel's 'children's garden' 1837.", "Pedagogy (शिक्षাশাস্ত्र)", "Froebel Founded Kindergarten B220", 2),

Q("Gift & occupation activities belong to:", ["Froebel kindergarten method", "Only lecture PhD", "Only army drill", "Only copy writing"], 0, "Froebel gifts teach through play.", "Pedagogy (शिक्षাশাস্ত्र)", "Froebel Gifts Occupations B220", 2),

Q("OTG/pen drive safety: unknown USB should be:", ["Scanned/avoided (malware risk)", "Plugged instantly everywhere", "Only gifted forward", "Only formatted after opening files"], 0, "Unknown drives can carry malware.", "Computer & ICT", "Unknown USB Malware Scan B220", 1),

Q("Indirect tax example (GST):", ["GST goods/services", "Income tax direct person", "Only property house municipal direct concept overlap, GST clean", "Only corporation tax"], 0, "GST is indirect, paid via price.", "Economy (অর্থনীতি)", "GST Indirect Tax Example B220", 1),

Q("Direct tax falls directly on:", ["Income/wealth of payer (income tax)", "Only soap buyer shifted price", "Only cinema ticket", "Only imports buyer final"], 0, "Direct tax burden can't shift easily.", "Economy (অর্থনীতি)", "Direct Tax Income Payer B220", 1),

Q("নরেন্দ্র মিত্রর? নারায়ণ গঙ্গোপাধ্যায়ের সৃষ্ট ছোটদের চরিত্র:", ["টেনিদা", "ঘনাদা প্রেমেন্দ্র", "ঋজুদা বুদ্ধদেব গুহ", "ফেলুদা সত্যজিৎ"], 0, "টেনিদা বাংলা ছোটগল্পের প্রাণ।", "Bengali (বাংলা)", "Narayan Gangopadhyay Tenida B220", 1),

Q("নারায়ণ গঙ্গোপাধ্যায়ের 'উপনিবেশ' উপন্যাস পটভূমি:", ["উত্তরবঙ্গের চা-বাগান জনজীবন", "শুধু কলকাতা হোটেল", "শুধু সাগর", "শুধু দিল্লি"], 0, "উপনিবেশ চা-বলয়ের কথা।", "Bengali (বাংলা)", "Narayan Upanibesh Cha Bagan B220", 2),

Q("টেনিদার দলনেতা স্বভাব:", ["বড় বড় গল্প ফাঁদা হাস্যরসের রাজা", "ভয়ের গোয়েন্দা গুরুতর", "শুধু দুঃখ", "শুধু খেলোয়াড়"], 0, "টেনিদা মানেই হাসির ঝড়।", "Bengali (বাংলা)", "Tenida Hashir Raja B220", 1),

Q("रामविलास शर्मा किस लिए जाने जाते हैं (आलोचना)?", ["मार्क्सवादी आलोचना व साहित्येतिहास", "केवल गीत फिल्म", "केवल दोहा", "केवल बाल कविता"], 0, "Ramvilas Sharma आलोचना के स्तंभ हैं।", "Hindi / हिन्दी", "Ramvilas Sharma Aalochaan B220", 2),

Q("'निराला की साहित्य साधना' किसकी कृति है?", ["रामविलास शर्मा", "केवल निराला स्वयं आत्मकथा", "केवल प्रेमचंद", "केवल द्विवेदी इतिहास"], 0, "शर्मा ने निराला को समझाया।", "Hindi / हिन्दी", "Ramvilas Sharma Nirala Sadhna B220", 3),

Q("प्रगतिवाद हिंदी साहित्य में जुड़ा:", ["समाज व शोषण की चेतना", "केवल प्रकृति छायावाद पूर्व", "केवल रीति श्रृंगार", "केवल भक्ति पद"], 0, "प्रगतिवाद समाज की आवाज़ है।", "Hindi / हिन्दी", "Pragativad Samaj Chetna B220", 2),

Q("Loss 20% selling ₹640: CP:", ["₹800", "₹512", "₹768", "₹660"], 0, "640 is 80% of CP.", "Maths", "Loss20 SP640 CP800 Final220", 1),

Q("My father's sister is my:", ["Paternal aunt (pishi/bua)", "Maternal aunt mother side", "Sister", "Daughter"], 0, "Father-side aunt.", "Reasoning (বুদ্ধিমত্তা)", "Father Sister Paternal Aunt Final220", 1),

Q("'Hardly ___ he arrived when it rained' (had):", ["had", "has yesterday", "is", "do"], 0, "Hardly had he… when.", "English", "Hardly Had He Arrived Final220", 2),

Q("Bethuadahari wildlife & Nadia link: Bethuadahari is in:", ["Nadia", "Jalpaiguri forest north", "Sundarban", "Purulia hills"], 0, "Bethuadahari sanctuary is Nadia's.", "West Bengal (পশ্চিমবঙ্গ)", "Bethuadahari Nadia Sanctuary Final220", 2),

Q("Khalji ended Sena by surprise attack on (Nadia/Lakshmanavati tradition):", ["Nadia region", "Only Delhi gate", "Only Orissa temple", "Only Assam"], 0, "Bakhtiyar struck Bengal's heart.", "History (ভারতের ইতিহাস)", "Bakhtiyar Nadia Attack Final220", 2),

Q("Gram Panchayat head in West Bengal is called:", ["Pradhan", "Sabhapati block", "Sabhadhipati district", "Mayor"], 0, "Village tier head is Pradhan.", "Polity (সংবিধান)", "Pradhan Gram Panchayat WB Final220", 1),

Q("Speed of sound in air approx:", ["343 m/s", "3×10⁸ light", "1500 water faster pair", "0 vacuum"], 0, "Sound crawls beside light.", "Science (বিজ্ঞান)", "Sound Speed Air 343 Final220", 1),

Q("Mirabai Chanu Olympic silver (Tokyo) sport:", ["Weightlifting", "Boxing Lovlina same games", "Badminton Sindhu", "Hockey team"], 0, "Mirabai lifted silver in 49 kg.", "General Knowledge", "Mirabai Chanu Lifting Silver Final220", 1),

Q("Learning by doing maxim is core of:", ["Activity/project methods", "Only rote recite", "Only lecture dictation", "Only punish copy"], 0, "Doing fixes learning deep.", "Pedagogy (शिक्षाशास्त्र)", "Learning By Doing Activity Final220", 1),

Q("Public Wi-Fi banking safety:", ["Avoid banking on open public Wi-Fi", "Share OTP waiter", "Save password browser all", "Download random VPN ads unknown"], 0, "Open networks invite theft.", "Computer & ICT", "Public Wifi No Banking Final220", 1),

Q("GST launched in India in year:", ["2017", "2014", "2020", "1991 reforms year"], 0, "GST began 1 July 2017.", "Economy (অর্থনীতি)", "GST Launched 2017 Final220", 1),

Q("টেনিদার স্রষ্টা নারায়ণ গঙ্গোপাধ্যায় জন্মসূত্রে (দিনাজপুর ও উত্তরবঙ্গ সংযোগ):", ["উত্তরবঙ্গের মাটির টান তাঁর লেখায়", "শুধু কলকাতা জন্ম হোটেল", "শুধু ঢাকা রাজদরবার", "শুধু পাহাড় চা একমাত্র"], 0, "উত্তরবঙ্গ তাঁর চরিত্রের ঘর।", "Bengali (বাংলা)", "Narayan Uttarer Mati Final220", 2),

Q("Ramvilas Sharma की 'भारत के प्राचीन भाषा परिवार और हिंदी' दर्शाती है:", ["भाषा-इतिहास की गहरी दृष्टि", "केवल कविता संग्रह", "केवल नाटक", "केवल पत्र"], 0, "शर्मा भाषा-चिंतक भी थे।", "Hindi / हिन्दी", "Ramvilas Sharma Bhasha Itihas Final220", 3),

Q("Salary up 10% then new salary ₹11,000: old:", ["₹10,000", "₹9,900", "₹12,100", "₹10,900"], 0, "Reverse percentage divide.", "Maths", "Salary Old 10000 Top220b", 1),

Q("Two successive discounts 10%+10% equal single:", ["19%", "20% add", "21%", "10%"], 0, "0.9×0.9 = 0.81.", "Maths", "Two Discounts 19 Top220b", 2),

Q("Mother is 3× daughter; sum 48: daughter:", ["12", "36 mother asked daughter", "16", "24"], 0, "4 parts = 48.", "Reasoning (বুদ্ধিমত্তা)", "Mother 3x Daughter 12 Top220b", 1),

Q("Father of my son is my (speaker male anchor):", ["Myself/husband relation direct simple: son's father is me (male speaker)", "Only uncle", "Only grandfather", "Only brother"], 0, "Speaker-anchored relations are SSC traps.", "Reasoning (বুদ্ধিমত্তা)", "Father Of My Son Self Top220b", 2),

Q("'Turn ___ the TV, exam tomorrow' (off):", ["turn off", "turn on start", "turn up arrive loud", "turn in submit"], 0, "Off switches close.", "English", "Turn Off TV Top220b", 1),

Q("Superlative of 'bad':", ["worst", "badder", "more bad", "worse comparative pair"], 0, "Bad-worse-worst.", "English", "Bad Worse Worst Top220b", 1),

Q("Farakka? Nadia's Ranaghat subdivision town; Ranaghat is in:", ["Nadia", "North 24 border town Bangaon separate", "Murshidabad", "Hooghly"], 0, "Ranaghat is Nadia town.", "West Bengal (পশ্চিমবঙ্গ)", "Ranaghat Nadia Town Top220b", 1),

Q("Gayeshpur? Kalyani planned university town is in:", ["Nadia", "North 24 Kanchrapara edge confusion town Nadia", "Howrah", "Darjeeling"], 0, "Kalyani is Nadia's planned town.", "West Bengal (পশ্চিমবঙ্গ)", "Kalyani Nadia Planned Top220b", 2),

Q("Mahipala I revived Pala power and is linked to (Sarnath/Bengal recovery inscriptions):", ["Pala revival king", "Sena founder later", "Only Gupta priest", "Only Chola enemy sea"], 0, "Mahipala restored Pala pride.", "History (ভারতের ইতিহাস)", "Mahipala Pala Revival Top220b", 2),

Q("Kaivarta revolt in Varendra was against (Pala Mahipala II, Ramapala later restored with help):", ["Pala rule (Kaivarta uprising)", "Only British indigo", "Only Mughal tax", "Only Maratha raid"], 0, "Kaivarta revolt shook Pala Bengal.", "History (ভারতের ইতিহাস)", "Kaivarta Revolt Pala Top220b", 3),

Q("Panchayat Samiti works at:", ["Block level", "Village Pradhan tier", "District Zilla", "State"], 0, "Samiti is block tier.", "Polity (সংবিধান)", "Panchayat Samiti Block Top220b", 1),

Q("Sabhadhipati heads:", ["Zilla Parishad", "Gram Panchayat Pradhan", "Panchayat Samiti Sabhapati", "Municipality chairman"], 0, "District Panchayat chief.", "Polity (সংবিধান)", "Sabhadhipati Zilla Head Top220b", 2),

Q("Infrasound is below:", ["20 Hz", "20 kHz ultra", "200 Hz", "2 kHz"], 0, "Elephants use infrasound talk.", "Science (বিজ্ঞান)", "Infrasound Below 20Hz Top220b", 1),

Q("Stethoscope uses sound (multiple reflection) principle plus:", ["Reflection of sound in tubes", "Only light", "Only magnetism ECG clash", "Only heat"], 0, "Heartbeat sound reflects to ears.", "Science (বিজ্ঞান)", "Stethoscope Reflection Sound Top220b", 2),

Q("Ravi Kumar Dahiya & Bajrang medals are in:", ["Wrestling", "Boxing gloves", "Judo", "Weightlifting bar"], 0, "Indian wrestling's Olympic heroes.", "General Knowledge", "Ravi Kumar Bajrang Wrestling Top220b", 1),

Q("Indian men's hockey Tokyo 2020 medal (bronze after 41y):", ["Bronze", "Gold 1980 repeat Moscow", "Silver", "No medal 2016"], 0, "Tokyo bronze revived hockey pride.", "General Knowledge", "Hockey Tokyo Bronze 41y Top220b", 2),

Q("Dalton plan/Kindergarten: 'children garden' literal is:", ["Kindergarten", "Montessori house Casa", "Only nursery rhyme hall", "Only play school brand franchise modern generic use original Froebel term"], 0, "Froebel named kindergarten.", "Pedagogy (शिक्षाशাস্ত्र)", "Kindergarten Children Garden Top220b", 1),

Q("Sensitive periods in Montessori mean:", ["Windows when child learns a skill most easily", "Only exam pressure days", "Only illness", "Only punishment age"], 0, "Right help at right window.", "Pedagogy (शिक्षाशास्त्र)", "Montessori Sensitive Periods Top220b", 2),

Q("QR code full form:", ["Quick Response code", "Only Queue Register bank", "Quality Report card", "Quick Rupee payment only UPI use"], 0, "QR = Quick Response.", "Computer & ICT", "QR Quick Response Code Top220b", 1),

Q("GST council decisions are related to (GST rates/structure body):", ["GST Council (Art 279A)", "Only RBI MPC repo", "Only SEBI board", "Only NITI lecture"], 0, "GST Council guides indirect tax.", "Economy (অর্থনীতি)", "GST Council 279A Top220b", 2),

Q("One Nation One Tax slogan is linked to:", ["GST", "Income tax direct", "Only toll roads", "Only customs ships"], 0, "GST unified indirect taxes.", "Economy (অর্থনীতি)", "One Nation One Tax GST Top220b", 1),

Q("টেনিদার লেখক নারায়ণ গঙ্গোপাধ্যায়ের পেশা (অধ্যাপনা কলকাতা বিশ্ববিদ্যালয়):", ["অধ্যাপক ছিলেন", "শুধু রেল ক্লার্ক", "শুধু ডাক্তার", "শুধু সম্পাদক"], 0, "তিনি কলেজে পড়াতেন।", "Bengali (বাংলা)", "Narayan Professor Kolkata Top220b", 2),

Q("রামবিলাস শর্মা 'ভারতেন্দु যুগ ও...' মূল্যায়ন ধারা— Ramvilas Sharma किस युग चिंतन के लिए भी जाने जाते हैं?", ["भारतेन्दु युग", "केवल रीतिकाल श्रृंगार", "केवल आदिकाल वीर", "केवल छायावाद"], 0, "शर्मा साहित्येतिहास के पुनर्मूल्यांकनकर्ता।", "Hindi / हिन्दी", "Ramvilas Sharma Harishchandra Yug Top220b", 3),

Q("Percentage point vs percent: marks 40%→50% rise is:", ["10 percentage points (25% relative)", "10% relative exact", "50% relative", "90 sum"], 0, "News & exam data trap.", "Maths", "Percent Point 10 Relative25 Top220c", 3),

Q("If B is A's daughter and C is B's son, A is C's:", ["Grandparent (Nani/Dadi side depends A gender—neutral grandparent)", "Only sure grandmother name A female unspoken", "Only aunt", "Only mother"], 0, "Count generations safely.", "Reasoning (বুদ্ধিমত্তা)", "Daughter Son Grandparent Top220c", 2),

Q("'No sooner ___ he seen me than he ran' (had):", ["had", "has", "is", "do"], 0, "No sooner had… than.", "English", "No Sooner Had Than Top220c", 2),

Q("Tehatta & Karimpur side Nadia borders (Bangladesh border Nadia):", ["Nadia is Bangladesh-border district", "Only Nepal border hills", "Only Odisha sea", "Only Assam"], 0, "Nadia touches Bangladesh.", "West Bengal (পশ্চিমবঙ্গ)", "Nadia Bangladesh Border Top220c", 1),

Q("Ramapala restored Pala with help of (Samantas, Ramacharitam by Sandhyakar Nandi source):", ["Sandhyakar Nandi's Ramacharitam records Pala revival", "Only Ashokan edicts", "Only Ain-i-Akbari Mughal", "Only Rajatarangini Kashmir"], 0, "Ramacharitam is Pala history source.", "History (ভারতের ইতihাস)", "Ramacharitam Ramapala Source Top220c", 3),

Q("Reservation of Panchayat seats for SC/ST is in proportion to:", ["Their population", "Equal 10 seats fixed", "Only income", "Only literacy rank"], 0, "Population-based local reservation.", "Polity (সংবিধান)", "Panchayat SCST Population Top220c", 2),

];
