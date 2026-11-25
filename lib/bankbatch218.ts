import type { BankQ } from "./questionbank";
function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original", sourceType: "ORIGINAL", difficulty };
}

export const batch218Questions: BankQ[] = [
Q("A does work in 12 days, B in 15: together per day:", ["9/60 = 3/20 of work", "27 days sum", "13.5 average days direct", "1/27"], 0, "1/12 + 1/15 = 9/60.", "Maths", "Work AB Together Per Day A219", 2),
Q("Pipe fills tank in 6h, leak empties in 10h: net fill time:", ["15 hours", "4 hours", "16 hours", "Never fills logic fills slower but fills"], 0, "1/6 − 1/10 = 1/15.", "Maths", "Pipe Leak Net 15h A219", 2),
Q("3 men = 5 women in work; conversion questions first need:", ["Equal work units (efficiency rates)", "Age of workers", "Names", "Salary only"], 0, "Convert everyone to one unit.", "Maths", "Work Convert Efficiency Units A219", 1),
Q("Alphabet test: which letter is 7th from right in A–Z:", ["T", "G", "S", "U"], 0, "27 − 7 = 20th = T.", "Reasoning (বুদ্ধিমত্তা)", "Seventh From Right T A219", 2),
Q("Dictionary order first among: Mango, Man, Manage, Manual:", ["Man", "Mango", "Manage", "Manual"], 0, "Shortest 'Man' comes first.", "Reasoning (বুদ্ধিমত্তা)", "Dictionary Man First A219", 1),
Q("If yesterday was Friday, day after tomorrow:", ["Monday", "Sunday", "Tuesday", "Saturday"], 0, "Today Saturday, +2 = Monday.", "Reasoning (বুদ্ধিমত্তা)", "Yesterday Friday Monday A219", 1),
Q("'He has been suffering ___ fever since Monday.'", ["from", "with only", "by", "of"], 0, "Suffer from a disease.", "English", "Suffering From Fever A219", 1),
Q("'She is good ___ mathematics.'", ["at", "in only", "for", "on"], 0, "Good at a subject.", "English", "Good At Mathematics A219", 1),
Q("Correct: 'I prefer tea ___ coffee.'", ["to", "than", "over only", "from"], 0, "Prefer X to Y.", "English", "Prefer Tea To Coffee A219", 1),
Q("Darjeeling district's world-famous product:", ["Tea", "Jute", "Silk only", "Coal"], 0, "Darjeeling tea is world-renowned.", "West Bengal (পশ্চিমবঙ্গ)", "Darjeeling Tea Famous A219", 1),
Q("Toy Train of Darjeeling is a UNESCO:", ["World Heritage railway", "Only metro", "Goods line", "Tram"], 0, "DHR is a World Heritage Site (1999).", "West Bengal (পশ্চিমবঙ্গ)", "Darjeeling Toy Train UNESCO A219", 1),
Q("Tiger Hill near Darjeeling is famous for:", ["Sunrise over Kanchenjunga", "Tea auction", "Zoo only", "River rafting"], 0, "Tiger Hill sunrise draws the world.", "West Bengal (পশ্চিমবঙ্গ)", "Tiger Hill Sunrise Kanchenjunga A219", 1),
Q("Vijayanagara Empire was founded by:", ["Harihara & Bukka", "Krishnadevaraya only peak king", "Shivaji", "Hyder Ali"], 0, "Sangama brothers founded it in 1336.", "History (ভারতের ইতihাস)", "Harihara Harihara Bukka Vijayanagara A219", 1),
Q("Battle of Talikota (1565) destroyed:", ["Vijayanagara power", "Mughal empire", "British EIC", "Maurya"], 0, "Talikota ended Vijayanagara's glory.", "History (ভারতের ইতihাস)", "Talikota 1565 Vijayanagara A219", 2),
Q("Hampi ruins are UNESCO site in modern state:", ["Karnataka", "Tamil Nadu", "Kerala", "Goa"], 0, "Hampi stands in Karnataka.", "History (ভারতের ইতihাস)", "Hampi Karnataka UNESCO A219", 1),
Q("Governor is appointed by:", ["President (Art 155)", "Chief Minister", "Chief Justice", "State voters"], 0, "President appoints Governors.", "Polity (সংবিধান)", "Governor Appointed President 155 A219", 1),
Q("Governor's pardon power article:", ["161", "72 President pair", "356", "368"], 0, "Art 161 mirrors pardon at state level.", "Polity (সংবিধান)", "Governor Pardon Article 161 A219", 1),
Q("State Governor holds office during pleasure of:", ["President", "CM", "Assembly Speaker", "CJI"], 0, "Governor serves at President's pleasure.", "Polity (সংবিধান)", "Governor Pleasure President A219", 2),
Q("Plane mirror image distance vs object distance:", ["Equal", "Double", "Half", "Zero"], 0, "Mirror image is as far behind as object in front.", "Science (বিজ্ঞান)", "Plane Mirror Equal Distance A219", 1),
Q("Speed of light in vacuum approx:", ["3 × 10⁸ m/s", "3 × 10⁶", "340 m/s sound", "1.5 × 10⁸"], 0, "Light travels 3 lakh km per second.", "Science (বিজ্ঞান)", "Light Speed 3e8 A219", 1),
Q("Twinkling of stars is due to:", ["Atmospheric refraction", "Reflection", "Dispersion rainbow", "Total internal reflection"], 0, "Air layers bend starlight.", "Science (বিজ্ঞান)", "Stars Twinkle Refraction A219", 2),
Q("Milkha Singh was called:", ["Flying Sikh", "Hockey Wizard", "Wall", "Master Blaster"], 0, "Milkha Singh, the Flying Sikh sprinter.", "General Knowledge", "Milkha Singh A219", 1),
Q("P.T. Usha is associated with:", ["Athletics (track)", "Weightlifting", "Boxing", "Shooting"], 0, "Usha, queen of Indian track.", "General Knowledge", "PT Usha Athletics A219", 1),
Q("Olympic motto 'Faster, Higher, Stronger' in Latin begins:", ["Citius, Altius, Fortius", "Veni Vidi Vici", "Carpe Diem", "E Pluribus"], 0, "Citius Altius Fortius.", "General Knowledge", "Olympic Motto Latin A219", 2),
Q("Bruner's spiral curriculum means:", ["Revisit topics at rising difficulty", "Teach once never repeat", "Only circles in geometry", "Only play no books"], 0, "Any subject can be taught in honest form, spiralling up.", "Pedagogy (शिक्षाशास्त्र)", "Bruner Spiral Curriculum A219", 2),
Q("Discovery learning is linked to:", ["Bruner", "Pavlov", "Thorndike only", "Skinner only"], 0, "Bruner championed learning by discovery.", "Pedagogy (शिक्षाशास्त्र)", "Bruner Discovery Learning A219", 1),
Q("Excel function for average of marks:", ["AVERAGE", "SUM only", "COUNT only", "MAX"], 0, "=AVERAGE(range) gives the mean.", "Computer & ICT", "Excel AVERAGE Function A219", 1),
Q("A+B finish in 10 days, A alone 15: B alone:", ["30 days", "5 days", "25 days", "12 days"], 0, "1/10 − 1/15 = 1/30.", "Maths", "B Alone 30 Days Work B219", 2),

Q("2 pipes fill in 4h & 6h together:", ["2.4 hours", "5 average simple", "10 sum", "2 exact half 4"], 0, "1/4+1/6 = 5/12, so 12/5 h.", "Maths", "Two Pipes 2point4 Hours B219", 2),

Q("Wages ratio work: same work, A thrice fast as B: time ratio A:B:", ["1:3", "3:1 speed copy", "1:1", "9:1"], 0, "Faster takes less time (inverse).", "Maths", "Time Ratio Inverse 1to3 B219", 2),

Q("Which comes first in dictionary: Zebra, Zero, Zinc, Zone:", ["Zebra", "Zero", "Zinc", "Zone"], 0, "Ze-b before Ze-r.", "Reasoning (বুদ্ধিমত্তা)", "Dictionary Zebra First B219", 1),

Q("If today is Wednesday, 10 days later weekday:", ["Saturday", "Friday +7 loop half", "Sunday", "Monday"], 0, "10 mod 7 = 3 days ahead.", "Reasoning (বুদ্ধিমত্তা)", "Wednesday Plus10 Saturday B219", 2),

Q("Statement: All pens are books. All books are chairs. Conclusion: All pens are chairs:", ["Follows", "Never", "Opposite", "Only some chairs pens reverse"], 0, "Chain syllogism.", "Reasoning (বুদ্ধিমত্তা)", "Pens Books Chairs Follows B219", 1),

Q("'The train arrived ___ time (as scheduled).'", ["on time", "in under", "at clock", "by over"], 0, "On time = as scheduled.", "English", "Arrived On Time Phrase Fix219", 1),

Q("'He died ___ cholera' disease preposition:", ["of", "from fever suffer contrast", "by", "with"], 0, "Die of a disease.", "English", "Died Of Cholera B219", 1),

Q("'She resembles ___ her mother.'", ["no preposition (resembles directly)", "with", "to", "like as verb here"], 0, "Resemble takes direct object.", "English", "Resembles No Preposition B219", 2),

Q("Darjeeling district HQ town:", ["Darjeeling town", "Kurseong sub town", "Kalimpong separate district now", "Mirik lake town"], 0, "HQ is Darjeeling town.", "West Bengal (পশ্চিমবঙ্গ)", "Darjeeling HQ Town B219", 1),

Q("Kalimpong was carved as separate district from Darjeeling in:", ["2017", "2011 census year", "2001", "2021"], 0, "Kalimpong district formed 2017.", "West Bengal (পশ্চিমবঙ্গ)", "Kalimpong District 2017 B219", 2),

Q("Kanchenjunga is the world's ___ highest peak:", ["Third", "First Everest", "Second K2", "Fifth"], 0, "Kanchenjunga is third highest.", "West Bengal (পশ্চিমবঙ্গ)", "Kanchenjunga Third Highest B219", 1),

Q("Krishnadevaraya wrote Amuktamalyada in:", ["Telugu", "Sanskrit court epic", "Kannada region", "Tamil"], 0, "The emperor-poet wrote in Telugu.", "History (ভারতের ইতihাস)", "Amuktamalyada Telugu Krishna B219", 2),

Q("Vijayanagara's foreign traveller Abdur Razzaq came from:", ["Persia", "Italy horse trade Nicolo", "Portugal Paes later", "China monk"], 0, "Persian envoy praised the city.", "History (ভারতের ইতihাস)", "Abdur Razzaq Persia Vijayanagara B219", 3),

Q("Hampi's Virupaksha temple is dedicated to:", ["Shiva", "Vishnu Tirupati south", "Surya Konark", "Durga"], 0, "Virupaksha is Shiva at Hampi.", "History (ভারতের ইতihাস)", "Hampi Virupaksha Shiva B219", 1),

Q("Governor can reserve a state bill for:", ["President's consideration (Art 200)", "Himself final no take", "CJI desk", "Election Commission"], 0, "Art 200 allows reservation.", "Polity (সংবিধান)", "Governor Reserve Bill 200 B219", 2),

Q("State budget is presented in the name of (Art 202 by Governor cause to be laid):", ["Governor", "CM private wallet", "Finance Secretary own", "CAG auditor"], 0, "Governor causes the budget to be laid.", "Polity (সংবিধান)", "Governor Budget Laid 202 B219", 3),

Q("Governor's address to Assembly after election/ first session relates Art:", ["176", "175 message any time", "163 aid advice", "200 bills"], 0, "Special address under 176.", "Polity (সংবিধান)", "Governor Address Article 176 B219", 2),

Q("Concave mirror used by dentists to:", ["Get magnified image of teeth", "Reduce image torch", "Only colour", "Only burn paper sun convex"], 0, "Concave mirror magnifies close objects.", "Science (বিজ্ঞান)", "Dentist Concave Magnify B219", 2),

Q("Solar cooker uses which mirror:", ["Concave (concentrates rays)", "Convex wide car", "Plane bathroom", "No mirror lens only"], 0, "Concave focuses sunlight to heat.", "Science (বিজ্ঞান)", "Solar Cooker Concave Focus B219", 1),

Q("Rear-view mirror in cars is:", ["Convex (wide view)", "Concave dentist", "Plane equal small", "Cylindrical"], 0, "Convex shows wider field.", "Science (বিজ্ঞান)", "Car Mirror Convex Wide B219", 1),

Q("Olympic Games are organised by (body):", ["IOC (International Olympic Committee)", "FIFA football", "ICC cricket", "IOA only world"], 0, "IOC owns the Olympic movement.", "General Knowledge", "Olympics Organised IOC B219", 1),

Q("India first participated in Olympics (1900 Norman Pritchard):", ["1900 Paris", "1928 hockey team gold start", "1948 London independent", "1908"], 0, "Pritchard raced in 1900.", "General Knowledge", "India Olympics 1900 Pritchard B219", 3),

Q("'Flying Sikh' Milkha Singh missed bronze in (Rome 1960, 400m):", ["Rome 1960 400m fourth", "Tokyo 1964 relay", "London 1948 debut", "Delhi Asiad home"], 0, "Rome 1960 heartbreak fourth.", "General Knowledge", "Milkha Singh Rome 1960 Fourth B219", 2),

Q("Bruner's three modes: enactive means learning by:", ["Action/doing", "Only pictures iconic next", "Only symbols language last", "Only exams"], 0, "Enactive → iconic → symbolic.", "Pedagogy (शिक्षাশास्त्र)", "Bruner Enactive Doing B219", 2),

Q("Socratic questioning in class develops:", ["Thinking through guided questions", "Only silence", "Only dictation copy", "Only scolding"], 0, "Questions midwife ideas.", "Pedagogy (शिक्षাশास्त्र)", "Socratic Questions Thinking B219", 1),

Q("Excel: symbol to start a formula:", ["=", "+", "only numbers first", "@"], 0, "Formulas begin with equals sign.", "Computer & ICT", "Excel Formula Equals Start B219", 1),

Q("Revenue deficit means:", ["Revenue spending exceeds revenue receipts", "Only capital factory profit", "Only exports deficit trade diff", "Only fiscal minus interest"], 0, "Day-to-day account in red.", "Economy (অর্থনীতি)", "Revenue Deficit Receipts B219", 2),

Q("Primary deficit = fiscal deficit minus:", ["Interest payments", "Tax", "Borrowings all", "Exports"], 0, "Primary deficit excludes past interest.", "Economy (অর্থনীতি)", "Primary Deficit Minus Interest B219", 3),

Q("সুনীল গঙ্গোপাধ্যায়ের 'অরণ্যের দিনরাত্রি' বিখ্যাত কারণ:", ["সত্যজিৎ রায়ের চলচ্চিত্রে রূপ পায়", "শুধু ছড়া", "শুধু ইতিহাস", "শুধু গোয়েন্দা"], 0, "উপন্যাস থেকে সত্যজিতের বিখ্যাত ছবি।", "Bengali (বাংলা)", "Sunil Aranyer Dinratri Film B219", 2),

Q("সুনীলের ছদ্মনাম (সাক্ষর গল্প/নীলকণ্ঠ?) সম্পাদনা: তিনি সম্পাদক ছিলেন:", ["কৃত্তিবাস পত্রিকার সঙ্গে যুক্ত কবি-সম্পাদক", "শুধু আনন্দবাজার বার্তা সম্পাদক সর্বদা", "শুধু শিশু সন্দেশ", "শুধু দেশ পত্রিকা একক প্রতিষ্ঠাতা"], 0, "কৃত্তিবাস প্রজন্মের কবি সুনীল।", "Bengali (বাংলা)", "Sunil Krittibas Kobi B219", 2),

Q("কালকূট ছদ্মনাম লেখক সমরেশ বসুর; সুনীলের বিখ্যাত কবিতা 'কেউ কথা রাখেনি' আবেগ:", ["ভাঙা প্রতিশ্রুতির বেদনা", "শুধু হাসি", "শুধু যুদ্ধ", "শুধু প্রকৃতি বর্ণনা"], 0, "কেউ কথা রাখেনি সুনীলের অমর লাইন।", "Bengali (বাংলা)", "Sunil Keu Kotha Rakheni B219", 1),

Q("Bhisham साहनी का उपन्यास 'तमस' किस पृष्ठभूमि पर है?", ["विभाजन की त्रासदी", "केवल प्रेम", "केवल गाँव मेला", "केवल राजा"], 0, "तमस विभाजन-साहित्य का शिखर है।", "Hindi / हिन्दी", "Bhisham Tamas Vibhajan B219", 1),

Q("Bhisham साहनी की कहानी 'चीफ़ की दावत' व्यंग्य किस पर?", ["मध्यवर्गीय दिखावे व माँ की उपेक्षा", "केवल खाना मेनू", "केवल युद्ध", "केवल खेती"], 0, "चीफ़ की दावत मन हिला देती है।", "Hindi / हिन्दी", "Bhisham Chief Ki Daawat Maa B219", 2),

Q("Bhisham साहनी किस आंदोलन/रंगमंच से भी जुड़े (इप्टा/प्रगतिशील)?", ["प्रगतिशील/Ipta रंग-परंपरा", "केवल दरबारी कवि", "केवल बाल पत्रिका", "केवल फिल्म विज्ञापन"], 0, "Bhisham प्रगतिशील साहित्य के स्तंभ।", "Hindi / हिन्दी", "SAHNI Ipta Pragatisheel B219", 3),

Q("Work: 6 men finish in 8 days; 4 men same work days:", ["12", "6 proportion direct", "8 same", "4"], 0, "Less men, more days (inverse).", "Maths", "6Men8 4Men12 Final219", 1),

Q("Which is different: Tomato, Brinjal, Pea, Rose:", ["Rose", "Tomato kitchen veg", "Brinjal", "Pea"], 0, "Rose is a flower, rest kitchen vegetables.", "Reasoning (বুদ্ধিমত্তা)", "Odd Rose Flower Final219", 1),

Q("'The quality of mercy is not strained' poet-play:", ["Shakespeare (Merchant of Venice)", "Tagore Nobel", "Wordsworth daffodils", "Milton epic"], 0, "Portia's speech, exam GK line.", "English", "Quality Mercy Shakespeare Final219", 2),

Q("Kurseong in Darjeeling hills known 'land of':", ["White orchids", "Only tea HQ town", "Only apples Shimla", "Only coal mines"], 0, "Kurseong, land of white orchids.", "West Bengal (পশ্চিমবঙ্গ)", "Kurseong White Orchids Final219", 2),

Q("Ashtadiggajas were court poets of:", ["Krishnadevaraya", "Akbar navratna Hindustani", "Harsha Bana one", "Shivaji ashtapradhan ministers confusion"], 0, "Eight Telugu poets graced Vijayanagara.", "History (ভারতের ইতihাস)", "Ashtadiggajas Krishnadevaraya Final219", 2),

Q("State List law on epidemic? Governor can dissolve:", ["State Legislative Assembly", "Only Lok Sabha centre", "Only Panchayat film", "Only HC bench"], 0, "Governor summons/dissolves Assembly.", "Polity (সংবিধান)", "Governor Dissolve Assembly Final219", 1),

Q("Rainbow formation combines refraction + (internal reflection + dispersion):", ["Dispersion of sunlight in drops", "Only mirror plane", "Only shadow earth", "Only lightning"], 0, "Drops split sunlight into colours.", "Science (বিজ্ঞান)", "Rainbow Dispersion Drops Final219", 2),

Q("Indian Olympic Association formed year GK (1927):", ["1927", "1947", "1900", "2000"], 0, "IOA founded 1927.", "General Knowledge", "IOA Formed 1927 Final219", 3),

Q("Graphic organiser (mind map) helps learners:", ["See connections of ideas visually", "Only copy blind", "Only colour pass time", "Only exam cheat"], 0, "Maps organise thinking.", "Pedagogy (शिक्षাশাস্ত्र)", "Mind Map Connections Final219", 1),

Q("Excel COUNT function counts:", ["Cells with numbers", "Only empty", "Only text colours", "Only max"], 0, "COUNT tallies numeric cells.", "Computer & ICT", "Excel COUNT Numbers Final219", 1),

Q("Budget is presented in Parliament by:", ["Finance Minister", "RBI Governor", "CAG", "PM always"], 0, "FM presents the Union Budget.", "Economy (অর্থনীতি)", "Budget Finance Minister Final219", 1),

Q("সুনীলের 'প্রথম আলো' উপন্যাসের যুগ (উনবিংশ শতক কলকাতা রেনেসাঁ পট):", ["ঊনবিংশ শতকের কলকাতা", "শুধু আধুনিক আইটি", "শুধু মোগল দরবার", "শুধু পলাশী যুদ্ধ গ্রাম"], 0, "প্রথম আলো রেনেসাঁ-কলকাতার মহাকাব্য।", "Bengali (বাংলা)", "Sunil Prothom Alo Renaissance Final219", 3),

Q("'बसन्ती' Bhisham साहनी की किस विधा की रचना है?", ["उपन्यास", "केवल एक पंक्ति", "केवल ग़ज़ल", "केवल जीवनी तारीख"], 0, "बसन्ती Bhisham का उपन्यास है।", "Hindi / हिन्दी", "SAHNI Final219", 2),

Q("Efficiency double means time becomes:", ["Half", "Double", "Same", "Quarter always any"], 0, "Double speed, half time.", "Maths", "Efficiency Double Time Half Top219b", 1),

Q("Statement course: snake in grass, safest action:", ["Stay away & inform others", "Catch bare hand hero", "Feed milk film", "Stone crowd"], 0, "Safety first in reasoning-action Qs.", "Reasoning (বুদ্ধিমত্তা)", "Snake Stay Away Action Top219b", 1),

Q("Choose article: 'He is ___ MA' degree title sound:", ["an MA (em sound)", "a MA letter", "the only batch", "no article caste"], 0, "MA starts with vowel sound 'em'.", "English", "An MA Degree Article Top219b", 2),

Q("'Abide ___ the rules.'", ["by", "with person stay", "from", "over"], 0, "Abide by rules.", "English", "Abide By Rules Top219b", 1),

Q("Mirik lake & orange orchards are in:", ["Darjeeling district", "Kalimpong separate district town list read district change, Mirik stays Darjeeling side", "Cooch", "Malda"], 0, "Mirik is Darjeeling's lake town.", "West Bengal (পশ্চিমবঙ্গ)", "Mirik Lake Darjeeling Top219b", 2),

Q("Sandakphu, highest point of West Bengal, lies in:", ["Darjeeling district (Singalila)", "Kalimpong", "Jalpaiguri plains", "Cooch"], 0, "Sandakphu crowns WB.", "West Bengal (পশ্চিমবঙ্গ)", "Sandakphu Highest WB Top219b", 2),

Q("Tenali Rama stories belong to court of:", ["Krishnadevaraya", "Akbar Birbal pair Delhi", "Harsha Bana", "Shivaji"], 0, "Tenali adorned Vijayanagara court.", "History (ভারতের ইতিহাস)", "Tenali Rama Krishnadevaraya Top219b", 2),

Q("Vittala temple musical pillars are at:", ["Hampi", "Madurai Meenakshi Tamil big", "Konark wheel Odisha", "Khajuraho MP"], 0, "Hampi's stone music wonder.", "History (ভারতের ইতিহাস)", "Vittala Musical Pillars Hampi Top219b", 2),

Q("Governor appoints State (PSC chairman members via Art 316 state side):", ["Governor appoints State PSC", "CM direct pen", "UPSC Delhi state list", "CJI"], 0, "State PSC is Governor-appointed (removal by President).", "Polity (সংবিধান)", "Governor State PSC 316 Top219b", 3),

Q("Chief Minister is appointed by:", ["Governor (Art 164)", "President direct state", "Speaker votes first secret", "ECI"], 0, "Governor appoints CM.", "Polity (সংবিধান)", "CM Appointed Governor 164 Top219b", 1),

Q("Focal length of plane mirror is:", ["Infinity", "Zero cm", "1 m fixed", "Half radius no sphere"], 0, "Plane mirror never focuses.", "Science (বিজ্ঞান)", "Plane Mirror Focal Infinity Top219b", 2),

Q("Myopia can also be caused by eyeball being:", ["Too long", "Too short hyperopia", "Only lens colour cataract white", "Only cornea scratch"], 0, "Long eyeball focuses before retina.", "Science (বিজ্ঞান)", "Myopia Eyeball Too Long Top219b", 2),

Q("2023 Asian Games host city:", ["Hangzhou", "Delhi 2010 CWG", "Tokyo Olympics", "Doha"], 0, "Hangzhou Asiad held 2023.", "General Knowledge", "Asian Games Hangzhou 2023 Top219b", 1),

Q("Concept attainment model is linked to:", ["Bruner", "Pavlov dog", "Maslow needs", "Erikson"], 0, "Bruner taught concepts by examples.", "Pedagogy (शिक्षাশাস্ত्र)", "Bruner Concept Attainment Top219b", 2),

Q("Excel MAX gives:", ["Largest value", "Smallest MIN", "Average middle", "Count only"], 0, "MAX finds the topper number.", "Computer & ICT", "Excel MAX Largest Top219b", 1),

Q("Capital expenditure creates:", ["Assets (roads, buildings)", "Only salary daily revenue nature", "Only interest past revenue", "Only subsidy food revenue"], 0, "Capex builds assets.", "Economy (অর্থনীতি)", "Capex Creates Assets Top219b", 2),

Q("Revenue expenditure example:", ["Salaries & subsidies", "New highway asset", "New school building asset", "Dam asset"], 0, "Running costs are revenue spend.", "Economy (অর্থনীতি)", "Revenue Salaries Subsidies Top219b", 1),

Q("সুনীলের আত্মজীবনীমূলক ছোঁয়া 'অর্ধেক জীবন':", ["তাঁর আত্মস্মৃতির বই", "শুধু অন্যের জীবনী", "শুধু কবিতা", "শুধু নাটক"], 0, "অর্ধেক জীবন সুনীলের স্মৃতিকথা।", "Bengali (বাংলা)", "Sunil Ardhek Jiban Smriti Top219b", 2),

Q("Bhisham साहनी की आत्मकथा 'आज के अतीत' किस विधा का ग्रंथ है?", ["आत्मकथा", "केवल उपन्यास काल्पनिक", "केवल नाटक", "केवल आलोचना"], 0, "आज के अतीत Bhisham की स्मृति है।", "Hindi / हिन्दी", "Bhisham Aaj Ke Ateet Top219b", 2),

Q("12 men or 15 women do work in 20 days—unit conversion base: total work LCM style:", ["Take total work units & compare rates", "Add men+women heads 27 direct team answer trap", "Only ages", "Only salary ratio"], 0, "Work units standardise.", "Maths", "Men Women Unit Rate Top219c", 2),

Q("Conclusion care: Some cats are black. Conclusion 'All black are cats':", ["Does not follow (reverse error)", "Sure", "Opposite sure none black cat", "Only dogs"], 0, "Some can never become all.", "Reasoning (বুদ্ধিমত্তা)", "Some Cats Reverse Error Top219c", 1),

Q("'I am looking forward ___ you' (to meet):", ["to meeting (look forward to + ing)", "to meet school grammar common key ing rule", "meet only", "met"], 0, "To here is preposition, verb takes -ing.", "English", "Look Forward To Meeting Top219c", 2),

Q("Ghoom monastery & highest station Ghoom are in:", ["Darjeeling hills", "Kalimpong town new district", "Siliguri plain gate", "Cooch"], 0, "Ghoom is Darjeeling heritage.", "West Bengal (পশ্চিমবঙ্গ)", "Ghoom Darjeeling Station Top219c", 1),

Q("Bukka/Harihara belonged to (Sangama dynasty):", ["Sangama dynasty", "Tuluva Krishna line later", "Aravidu last", "Salva first usurper"], 0, "Founders were Sangama brothers.", "History (ভারতের ইতিহাস)", "Sangama Dynasty Founders Top219c", 2),

Q("Advocate General of state is appointed by:", ["Governor (Art 165)", "President centre law officer AG India 76", "CM office clerk", "HC Chief alone"], 0, "State AG mirrors Union AG.", "Polity (সংবিধান)", "Advocate General Governor 165 Top219c", 2),

Q("Hyperopia image forms:", ["Behind retina", "On retina perfect", "Before retina myopia", "No image blind"], 0, "Short eyeball/weak lens delays focus.", "Science (বিজ্ঞান)", "Hyperopia Behind Retina Top219c", 1),

Q("India hosted Asian Games in years (1951 & 1982 Delhi):", ["1951 & 1982", "Only 2010 CWG Delhi clash", "Only 2023", "Never"], 0, "Delhi hosted Asiad twice.", "General Knowledge", "India Asiad 1951 1982 Top219c", 2),

Q("Advance organiser concept (Ausubel) is presented:", ["Before new lesson to bridge ideas", "After final result", "Only during punishment", "Only exam hall"], 0, "Bridge old to new knowledge.", "Pedagogy (शिक्षাশাস্ত्र)", "Ausubel Advance Organiser Top219c", 2),

Q("Sorting A→Z marks in Excel helps teacher:", ["Rank & analyse quickly", "Delete weak students hide", "Only print colour", "Only cheat marks"], 0, "Sorted data shows patterns.", "Computer & ICT", "Sort Marks Analyse Excel Top219c", 1),

];
