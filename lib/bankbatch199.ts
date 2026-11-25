// Batch 200 (Step 227): boats-streams, circular seating, synonyms, Coochbehar, Rana Pratap, Panchayati Raj, vitamins-diseases, WHO-UNESCO, learning disabilities, MS Word, MSME, Sunil, Mahadevi.
import type { BankQ } from "./questionbank";
function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original", sourceType: "ORIGINAL", difficulty };
}
export const batch199Questions: BankQ[] = [
Q("Boat speed in still water 10 km/h, stream 2 km/h: downstream speed:", ["12 km/h", "8 km/h", "5 km/h", "20 km/h"], 0, "Downstream = boat + stream.", "Maths", "Boat Downstream 12 A200", 1),
Q("Upstream speed if boat 15 km/h & stream 3 km/h:", ["12 km/h", "18 km/h", "45 km/h", "5 km/h"], 0, "Upstream = boat − stream.", "Maths", "Boat Upstream 12 A200", 1),
Q("Six friends sit in a circle facing centre. A sits between B and C means:", ["B and C are A's immediate neighbours", "A is opposite B", "C is far from A", "B sits opposite C sure"], 0, "Between in a circle = neighbours on both sides.", "Reasoning (বুদ্ধিমত্তা)", "Circle Between Neighbours A200", 1),
Q("In circular seating facing centre, your right hand side neighbour sits:", ["Anticlockwise from you (viewer check)", "Always opposite you", "Two seats away", "Outside the circle"], 0, "Facing centre, right = anticlockwise seen from above.", "Reasoning (বুদ্ধিমত্তা)", "Circle Facing Centre Right Side A200", 2),
Q("Synonym of 'Rapid':", ["Fast", "Slow", "Weak", "Late"], 0, "Rapid = fast, quick.", "English", "Synonym Rapid Fast A200", 1),
Q("Antonym of 'Ancient':", ["Modern", "Old", "Antique", "Early"], 0, "Ancient ↔ modern.", "English", "Antonym Ancient Modern A200", 1),
Q("Cooch Behar is famous for its historic:", ["Cooch Behar Palace (Rajbari)", "Victoria Memorial", "Hazarduari Palace", "Marble Palace"], 0, "Cooch Behar Rajbari is the landmark palace.", "West Bengal (পশ্চিমবঙ্গ)", "Cooch Behar Rajbari Palace A200", 1),
Q("Madan Mohan Temple & Sagardighi are in which district town?", ["Cooch Behar", "Jalpaiguri", "Alipurduar", "Darjeeling"], 0, "Both landmarks are in Cooch Behar town.", "West Bengal (পশ্চিমবঙ্গ)", "CoochBehar MadanMohan Sagardighi A200", 1),
Q("Battle of Haldighati (1576) was fought between Rana Pratap and:", ["Akbar's forces (Man Singh)", "Babur", "Aurangzeb", "Sher Shah"], 0, "Haldighati: Pratap vs Mughal army led by Man Singh.", "History (ভারতের ইতিহাস)", "Haldighati 1576 Rana Pratap A200", 1),
Q("Rana Pratap beloved horse at Haldighati was:", ["Chetak", "Badal", "Pawan", "Arjun named horse"], 0, "Chetak is famed for saving Pratap.", "History (ভারতের ইতihাস)", "Chetak Rana Pratap Horse A200", 1),
Q("73rd Constitutional Amendment is about:", ["Panchayati Raj", "Municipalities", "Fundamental Duties", "Official language"], 0, "73rd (1992) gave constitutional status to Panchayats.", "Polity (সংবিধান)", "73rd Panchayati Raj A200", 1),
Q("Gram Sabha consists of:", ["All registered voters of the village", "Only Sarpanch family", "Only MLAs", "Only school teachers"], 0, "Gram Sabha = village voters' assembly.", "Polity (সংবিধান)", "Gram Sabha All Voters A200", 1),
Q("Scurvy is caused by deficiency of:", ["Vitamin C", "Vitamin D", "Vitamin A", "Iron only"], 0, "Vitamin C lack causes scurvy.", "Science (বিজ্ঞান)", "Scurvy Vitamin C A200", 1),
Q("Rickets in children is due to deficiency of:", ["Vitamin D", "Vitamin B12", "Vitamin K", "Zinc only"], 0, "Vitamin D deficiency weakens bones (rickets).", "Science (বিজ্ঞান)", "Rickets Vitamin D A200", 1),
Q("WHO headquarters is in:", ["Geneva", "New York", "Paris", "Rome"], 0, "WHO HQ: Geneva, Switzerland.", "General Knowledge", "WHO HQ Geneva A200", 1),
Q("UNESCO mainly works for:", ["Education, science & culture", "World banking only", "Military peace force command", "Trade tariffs"], 0, "UNESCO promotes education/science/culture.", "General Knowledge", "UNESCO Education Science Culture A200", 1),
Q("A child reverses letters b/d and reads slowly. Likely learning difficulty:", ["Dyslexia (reading difficulty)", "Dyscalculia maths only", "ADHD attention only", "Colour blindness"], 0, "Letter reversal & slow reading suggest dyslexia; needs support, not blame.", "Pedagogy (शिक्षাশাস্ত्र)", "Dyslexia Letter Reversal Support A200", 2),
Q("Best first support for a dyslexic learner:", ["Multi-sensory reading practice & extra time", "Punish for careless mistakes", "Make him read aloud before class daily", "Stop giving him books"], 0, "Structured multi-sensory help + time builds reading.", "Pedagogy (शिक्षাশাস্ত्र)", "Dyslexia Multisensory Extra Time A200", 2),
Q("In MS Word, Ctrl+B makes text:", ["Bold", "Bigger page", "Bullet list", "Bookmark"], 0, "Ctrl+B = Bold.", "Computer & ICT", "Word Ctrl B Bold A200", 1),
Q("To save a Word document the shortcut is:", ["Ctrl+S", "Ctrl+P", "Ctrl+N new only", "Ctrl+X"], 0, "Ctrl+S saves the document.", "Computer & ICT", "Word Ctrl S Save A200", 1),
Q("MSME stands for:", ["Micro, Small & Medium Enterprises", "Ministry of Sports & Media", "Modern School Management", "Metro Service Market"], 0, "MSMEs are India's small-business backbone.", "Economy (অর্থনীতি)", "MSME Full Form Enterprises A200", 1),
Q("Udyam registration is for:", ["MSME businesses to get benefits", "Voter ID", "Passport", "School admission"], 0, "Udyam registers MSMEs for schemes & credit ease.", "Economy (অর্থনীতি)", "Udyam MSME Registration A200", 1),
Q("সুনীল গঙ্গোপাধ্যায়ের বিখ্যাত কবিতার চরিত্র 'নীরা' কোন কাব্য ধারায় আসে?", ["নীরা কবিতামালা (প্রেমের কবিতা)", "শিশু কবিতা", "যুদ্ধ কবিতা", "হাসির ছড়া"], 0, "নীরা সুনীলের প্রেম-কবিতার অমর চরিত্র।", "Bengali (বাংলা)", "Sunil Gangopadhyay Neera Poems A200", 2),
Q("সুনীল গঙ্গোপাধ্যায় সৃষ্ট জনপ্রিয় গোয়েন্দা-সাহসী চরিত্র:", ["কাকাবাবু (রাজা রায়চৌধুরী)", "ফেলুদা", "ব্যোমকেশ", "কিরীটী"], 0, "কাকাবাবু সুনীলের সৃষ্টি।", "Bengali (বাংলা)", "Sunil KakababuSantanu A200", 1),
Q("महादेवी वर्मा को किस काव्य संग्रह के लिए ज्ञानपीठ मिला?", ["यामा", "कामायनी", "मधुशाला", "उर्वशी"], 0, "महादेवी को 'यामा' पर ज्ञानपीठ पुरस्कार मिला।", "Hindi / हिन्दी", "Mahadevi Yama Jnanpith A200", 2),
Q("महादेवी वर्मा छायावाद के किस स्तंभ में गिनी जाती हैं?", ["चार स्तंभों में एक", "केवल गद्यकार", "केवल आलोचक", "नई कविता संस्थापक"], 0, "प्रसाद, पंत, निराला, महादेवी — छायावाद के चार स्तंभ।", "Hindi / हिन्दी", "Mahadevi Chhayavad Char Stambh A200", 1),
Q("Downstream 18 km in 3h, upstream 18 km in 6h: boat speed:", ["4.5 km/h", "9 km/h", "6 km/h", "3 km/h"], 0, "Down 6, up 3; boat = (6+3)/2 = 4.5.", "Maths", "Boat Down Up Speed 45 B200", 2),

Q("Stream speed from downstream 12 & upstream 8:", ["2 km/h", "10 km/h", "4 km/h", "20 km/h"], 0, "Stream = (12−8)/2 = 2.", "Maths", "Stream Speed Difference Half B200", 1),

Q("A boat goes 30 km downstream in 2h with stream 5: still-water speed:", ["10 km/h", "15 km/h", "20 km/h", "5 km/h"], 0, "Downstream 15 minus stream 5 = 10.", "Maths", "Boat Still Water From Down B200", 2),

Q("In a circle of 8 facing centre, opposite seat of A (4th from A counting A as 1st):", ["5th person from A (4 steps away)", "Neighbour of A", "A himself", "Impossible in even circle without opposite concept"], 0, "Even circle: opposite is 4 steps away.", "Reasoning (বুদ্ধিমত্তা)", "Circle Of 8 Opposite Seat B200", 2),

Q("Five in circle: B is right of A, C is left of A. Who flanks A?", ["B and C both (neighbours)", "Nobody", "Only B", "Only C"], 0, "Right & left persons are immediate neighbours.", "Reasoning (বুদ্ধিমত্তা)", "Circle Flanked By Right Left B200", 1),

Q("If all face outside (away from centre), your right side becomes:", ["Clockwise (from above) — reverse of facing centre", "Same as facing centre", "Opposite seat", "Random"], 0, "Facing out reverses left-right vs centre.", "Reasoning (বুদ্ধিমত্তা)", "Circle Facing Outside Reverse B200", 3),

Q("Synonym of 'Brave':", ["Courageous", "Cowardly", "Afraid", "Shy"], 0, "Brave = courageous.", "English", "Synonym Brave Courageous B200", 1),

Q("Antonym of 'Generous':", ["Selfish (miserly)", "Kind", "Giving", "Noble"], 0, "Generous ↔ selfish/stingy.", "English", "Antonym Generous Selfish B200", 1),

Q("Synonym of 'Begin' closest:", ["Commence", "End", "Close", "Finish"], 0, "Begin = commence/start.", "English", "Synonym Begin Commence B200", 1),

Q("Cooch Behar was earlier a princely state ruled by:", ["Koch dynasty (Koch Rajbongshi royal line)", "Nawabs of Murshidabad", "British directly since 1757", "Ahoms capital"], 0, "Cooch Behar was Koch kingdom/princely state.", "West Bengal (পশ্চিমবঙ্গ)", "Cooch Behar Koch Princely State B200", 2),

Q("Ras Mela & Rash Chakra are famous festivals of:", ["Cooch Behar", "Darjeeling", "Bankura", "Purulia"], 0, "Cooch Behar's Rash Mela is centuries old.", "West Bengal (পশ্চিমবঙ্গ)", "Cooch Behar Ras Mela Festival B200", 1),

Q("Cooch Behar district touches which international border?", ["Bangladesh (and near Bhutan side region)", "Nepal direct town", "Myanmar", "No border"], 0, "It borders Bangladesh; north near Bhutan.", "West Bengal (পশ্চিমবঙ্গ)", "Cooch Behar Bangladesh Bhutan Border B200", 2),

Q("Haldighati battle year:", ["1576", "1526 Panipat", "1556 Panipat II", "1605 Akbar death"], 0, "Haldighati was fought in 1576.", "History (ভারতের ইতihাস)", "Haldighati Year 1576 B200", 1),

Q("Pratap's capital in Mewar hills was:", ["Udaipur region (Mewar)", "Delhi", "Jaipur founded later", "Agra"], 0, "Mewar's centre was Udaipur/Chittor region.", "History (ভারতের ইতihাস)", "Rana Pratap Mewar Udaipur B200", 2),

Q("Akbar's policy towards Rajputs mainly was:", ["Alliance & matrimonial ties + service", "Total extermination always", "No contact policy", "Only war with Mewar success complete"], 0, "Akbar allied with most Rajputs; Mewar resisted.", "History (ভারতের ইতihাস)", "Akbar Rajput Alliance Policy B200", 2),

Q("74th Amendment is about:", ["Urban local bodies (Municipalities)", "Panchayats rural", "Languages", "Election Commission"], 0, "74th (1992): municipalities, Part IXA.", "Polity (সংবিধান)", "74th Municipalities Urban B200", 1),

Q("Panchayat elections are held every:", ["5 years", "3 years", "6 years RS style", "When Sarpanch wishes"], 0, "Panchayat term is 5 years.", "Polity (সংবিধান)", "Panchayat Term 5 Years B200", 1),

Q("Reservation in Panchayats is provided for:", ["SC, ST & women (not less than 1/3, WB higher by law)", "Only landowners", "Only graduates", "Only men above 60"], 0, "73rd mandates SC/ST & women's reservation.", "Polity (সংবিধান)", "Panchayat Reservation Women SC ST B200", 2),

Q("Vitamin D is made in our body with help of:", ["Sunlight on skin", "Moonlight", "Drinking cola", "Sleep only"], 0, "Skin makes Vitamin D in sunlight.", "Science (বিজ্ঞান)", "Vitamin D Sunlight Skin B200", 1),

Q("Which disease spreads by mosquito (female Anopheles)?", ["Malaria", "Scurvy diet", "Rickets sunlight", "Goitre iodine"], 0, "Malaria parasite spreads via Anopheles bite.", "Science (বিজ্ঞান)", "Malaria Anopheles Mosquito B200", 1),

Q("Dengue is spread by which mosquito?", ["Aedes aegypti", "Anopheles only malaria", "Housefly", "Sandfly kala-azar"], 0, "Dengue virus spreads through Aedes bites.", "Science (বিজ্ঞান)", "Dengue Aedes Mosquito B200", 1),

Q("UNESCO headquarters is in:", ["Paris", "Geneva", "New York", "Rome FAO"], 0, "UNESCO HQ: Paris, France.", "General Knowledge", "UNESCO HQ Paris B200", 1),

Q("World Health Day is on:", ["7 April", "24 October UN", "5 June", "1 December AIDS"], 0, "7 April marks WHO founding day.", "General Knowledge", "World Health Day 7 April B200", 1),

Q("Sundarbans was declared UNESCO World Heritage (India side) mainly for:", ["Mangrove forest & Royal Bengal Tiger habitat", "Tea gardens", "Snow peaks", "Desert"], 0, "Largest mangrove delta & tiger habitat.", "General Knowledge", "Sundarbans UNESCO Mangrove Tiger B200", 1),

Q("Dyscalculia mainly affects ability in:", ["Numbers & maths concepts", "Reading letters only dyslexia", "Hearing", "Colour vision"], 0, "Dyscalculia = difficulty with number sense.", "Pedagogy (शिक्षাশাস্ত्र)", "Dyscalculia Number Difficulty B200", 2),

Q("ADHD in class is best supported by:", ["Short tasks, clear routine & movement breaks", "Sitting still 6 hours punishment", "More homework pile", "Ignoring the child fully"], 0, "Structure + breaks help attention regulation.", "Pedagogy (शिक्षাশাস্ত्र)", "ADHD Short Tasks Routine Breaks B200", 2),

Q("Inclusive education means children with disabilities learn:", ["In regular schools with support", "Only at home", "Only in separate cities", "After age 18"], 0, "Inclusion: same schools, needed support.", "Pedagogy (शिक्षাশাস্ত्र)", "Inclusive Regular School Support B200", 1),

Q("MS Word 'Find & Replace' shortcut:", ["Ctrl+H", "Ctrl+F find only noted pair", "Ctrl+S save", "Ctrl+P print"], 0, "Ctrl+H opens Replace (Ctrl+F is Find).", "Computer & ICT", "Word Ctrl H Replace B200", 1),

Q("Page orientation vertical is called:", ["Portrait", "Landscape horizontal", "Square", "Borderless legal"], 0, "Portrait = vertical page layout.", "Computer & ICT", "Portrait Vertical Page B200", 1),

Q("Which Word feature checks spelling with red underline?", ["Spell check", "Mail merge", "Track changes comments", "Header footer"], 0, "Spell checker flags possible errors.", "Computer & ICT", "Word Spell Check Red Underline B200", 1),

Q("Small industries get loans support mainly through (bank type focus):", ["SIDBI & banks' MSME schemes", "Only village moneylenders legal scheme", "SEBI directly to shops", "RBI printed cash grants"], 0, "SIDBI is the principal bank for MSME finance.", "Economy (অর্থনীতি)", "SIDBI MSME Finance Bank B200", 2),

Q("GST is a tax on:", ["Goods & Services (consumption)", "Only income salary", "Only land", "Only exports"], 0, "GST replaced many indirect taxes, 2017.", "Economy (অর্থনীতি)", "GST Goods Services Tax B200", 1),

Q("One Nation One Tax slogan refers to:", ["GST", "Income tax", "Customs only", "Professional tax"], 0, "GST unified indirect taxes across states.", "Economy (অর্থনীতি)", "One Nation One Tax GST B200", 1),

Q("সুনীল গঙ্গোপাধ্যায়ের আত্মজীবনীমূলক গ্রন্থ (অর্ধেক জীবন):", ["'অর্ধেক জীবন'", "'পথের পাঁচালী'", "'আরণ্যক'", "'গল্পগুচ্ছ'"], 0, "অর্ধেক জীবন সুনীলের স্মৃতিকথা।", "Bengali (বাংলা)", "Sunil Ardhek Jibon Memoir B200", 2),

Q("সুনীলের 'প্রথম আলো' উপন্যাস কোন যুগের পটভূমিতে?", ["উনিশ শতকের বাংলা নবজাগরণ", "মুঘল দরবার", "বর্তমান কর্পোরেট শুধু", "মহাভারত যুগ"], 0, "প্রথম আলো রবীন্দ্র-যুগের উদ্ভাস ধরে।", "Bengali (বাংলা)", "Sunil Prothom Alo Unish Shatak B200", 3),

Q("কাকাবাবুর সহকারী তরুণ চরিত্রের নাম:", ["সন্তু", "টেনিদা", "ঘনাদা", "ফেলু মিত্তির"], 0, "কাকাবাবু-সন্তু জুটি কিশোর অভিযান সিরিজ।", "Bengali (বাংলা)", "Kakababu Santu Juti B200", 1),

Q("महादेवी वर्मा की प्रसिद्ध गद्य कृति 'स्मृति की रेखाएँ' किस विधा में है?", ["रेखाचित्र-संस्मरण", "उपन्यास", "नाटक", "महाकाव्य"], 0, "स्मृति की रेखाएँ उनके रेखाचित्रों का संग्रह है।", "Hindi / हिन्दी", "Mahadevi Smriti Ki Rekhaye B200", 2),

Q("महादेवी की कविता 'मैं नीर भरी दुख की बदली' उनकी किस भावना का प्रतीक है?", ["करुणा व वेदना", "वीर रस युद्ध", "हास्य व्यंग्य", "बाल मन"], 0, "महादेवी की कविता करुणा की गंगा है।", "Hindi / हिन्दी", "Mahadevi Neer Bhari Dukh Badli B200", 2),

Q("महादेवी वर्मा को 'आधुनिक मीरा' क्यों कहा जाता है?", ["विरह-करुणा की गहन भक्ति-भावना से", "केवल गायिका होने से", "राजनीति के कारण", "केवल अनुवाद से"], 0, "उनकी विरह-वेदना उन्हें आधुनिक मीरा बनाती है।", "Hindi / हिन्दी", "Mahadevi Adhunik Meera B200", 1),

Q("Downstream speed 14, upstream 6: stream speed:", ["4 km/h", "10 boat", "8 average", "20 sum"], 0, "Stream = (14−6)/2 = 4.", "Maths", "Stream 14 6 Speed 4 Cap200", 1),

Q("Circle seating first step should be:", ["Fix one person's position as reference", "Place everyone randomly", "Count letters", "Start from answer"], 0, "Anchor one seat, then place others.", "Reasoning (বুদ্ধিমত্তা)", "Circle Fix Reference First Cap200", 1),

Q("'Beautiful' synonym in options closest:", ["Lovely", "Ugly opposite", "Dull", "Weak"], 0, "Beautiful = lovely/pretty.", "English", "Synonym Beautiful Lovely Cap200", 1),

Q("Cooch Behar Palace was modelled partly on which London landmark style?", ["Buckingham Palace style (classical)", "Big Ben tower", "Tower Bridge", "Eiffel Paris"], 0, "Rajbari echoes Buckingham Palace architecture.", "West Bengal (পশ্চিমবঙ্গ)", "Cooch Palace Buckingham Style Cap200", 2),

Q("Chittorgarh is most associated with Rana Pratap family history of:", ["Mewar Rajputs", "Mughal capital", "Maratha Peshwa HQ", "Nawab Bengal"], 0, "Chittor was Mewar's historic fort-capital.", "History (ভারতের ইতিহাস)", "Chittor Mewar Rana Family Cap200", 2),

Q("Mayor heads urban body; village Panchayat head in WB is:", ["Pradhan", "Mayor", "Councillor", "Sabhadhipati district"], 0, "Gram Panchayat chief = Pradhan.", "Polity (সংবিধান)", "Gram Panchayat Pradhan Cap200", 1),

Q("Polio vaccine in India pulse campaigns aim to:", ["Eradicate polio in children", "Cure adult diabetes", "Replace all vaccines", "Treat dengue"], 0, "Pulse Polio immunises under-5 children.", "Science (বিজ্ঞান)", "Pulse Polio Eradicate Children Cap200", 1),

Q("Darjeeling Himalayan Railway UNESCO tag year-type:", ["World Heritage (Mountain Railways)", "Natural heritage forest", "Intangible dance", "No tag myth"], 0, "Toy Train is UNESCO World Heritage (1999).", "General Knowledge", "Darjeeling Toy Train UNESCO Cap200", 1),

Q("A child learns best when new lesson connects to:", ["Prior knowledge & experience", "Nothing known", "Only fear of exam", "Only copying"], 0, "Constructivism: build on what child knows.", "Pedagogy (शिक्षাশাস্ত्र)", "Connect Prior Knowledge Construct Cap200", 2),

Q("Mail Merge in Word is used to:", ["Send same letter to many with names changed", "Merge two photos", "Check spelling", "Print envelopes only no data"], 0, "Mail merge personalises bulk letters.", "Computer & ICT", "Mail Merge Many Letters Names Cap200", 2),

Q("GST was launched in India in year:", ["2017", "2014", "2020", "1991 reforms LPG"], 0, "GST began 1 July 2017.", "Economy (অর্থনীতি)", "GST Launched 2017 Cap200", 1),

Q("সুনীল গঙ্গোপাধ্যায় কোন পত্রিকা/সাহিত্য গোষ্ঠীর সঙ্গে যুক্ত ছিলেন (কৃত্তিবাস)?", ["কৃত্তিবাস কবি গোষ্ঠী", "শুধু শিশু পত্রিকা", "কোনো গোষ্ঠী নয়", "শুধু বিদেশি ম্যাগাজিন"], 0, "সুনীল কৃত্তিবাস পত্রিকার প্রাণ ছিলেন।", "Bengali (বাংলা)", "Sunil Krittibas Gosthi Cap200", 2),

Q("महादेवी वर्मा का कार्यकाल किस विश्वविद्यालय में कुलपति पद से जुड़ा?", ["प्रयाग महिला विद्यापीठ", "BHU संस्थापक", "JNU प्रथम", "दिल्ली विश्वविद्यालय"], 0, "महादेवी प्रयाग महिला विद्यापीठ की कुलपति रहीं।", "Hindi / हिन्दी", "Mahadevi Prayag Mahila Vidyapith Cap200", 3),

Q("Boat speed 11, stream 3: upstream speed:", ["8 km/h", "14 km/h", "33 km/h", "3 km/h"], 0, "Upstream = 11 − 3 = 8.", "Maths", "Upstream 11 Minus 3 Top200", 1),

Q("Six in circle: A opposite D means between them on each side are:", ["Two persons each side", "No one", "Four one side", "One person total"], 0, "6-seat circle opposite leaves 2 per side.", "Reasoning (বুদ্ধিমত্তা)", "Circle Six Opposite Two Side Top200", 1),

Q("Antonym of 'Victory':", ["Defeat", "Win", "Triumph", "Success"], 0, "Victory ↔ defeat.", "English", "Antonym Victory Defeat Top200", 1),

Q("Buxa & Jaldapara near Cooch Behar region are famous for:", ["Forests & wildlife (Dooars)", "Tea only city", "Port", "Coal mine HQ"], 0, "Dooars forests border Cooch Behar/Alipurduar.", "West Bengal (পশ্চিমবঙ্গ)", "Dooars Buxa Jaldapara Cooch Side Top200", 1),

Q("Pratap never fully submitted to Akbar—his resistance symbolises:", ["Mewar's independence spirit", "British alliance", "Naval power", "Coin reform"], 0, "Pratap stands for Rajput honour & freedom.", "History (ভারতের ইতিহাস)", "Pratap Resistance Independence Spirit Top200", 1),

Q("Zila Parishad is at which Panchayat tier?", ["District level (top tier)", "Village level", "Block only middle", "Urban ward"], 0, "Three tiers: Gram, Block (Samiti), District (Zila).", "Polity (সংবিধান)", "Zila Parishad District Tier Top200", 1),

Q("ORS is given mainly to treat:", ["Dehydration from diarrhoea", "Fracture", "Toothache", "Night blindness"], 0, "Oral rehydration saves children in diarrhoea.", "Science (বিজ্ঞান)", "ORS Dehydration Diarrhoea Top200", 1),

Q("Victoria Memorial (Kolkata) is now a:", ["Museum & garden landmark", "Airport", "Secretariat office only closed", "Stadium"], 0, "It is a famous museum in Kolkata Maidan.", "General Knowledge", "Victoria Memorial Museum Top200", 1),

Q("Gifted children in class need:", ["Enrichment & challenges beyond routine work", "Only repetition of easy sums", "Isolation from class", "No homework ever rule"], 0, "Gifted learners need deeper enrichment.", "Pedagogy (शिक्षাশাস্ত्र)", "Gifted Enrichment Challenge Top200", 2),

Q("To undo last action in Word:", ["Ctrl+Z", "Ctrl+Y redo paired", "Ctrl+S save", "Ctrl+B bold"], 0, "Ctrl+Z undoes; Ctrl+Y redoes.", "Computer & ICT", "Word Ctrl Z Undo Top200", 1),

Q("MUDRA scheme mainly supports:", ["Micro & small enterprise loans", "Big corporates only", "Foreign banks entry", "Crypto trade"], 0, "PMMY/MUDRA funds small entrepreneurs.", "Economy (অর্থনীতি)", "MUDRA Micro Small Loans Top200", 1),

Q("'পূর্ব-পশ্চিম' উপন্যাস কার লেখা (দেশভাগের প্রেক্ষাপট)?", ["সুনীল গঙ্গোপাধ্যায়", "সমরেশ বসু কালকূট", "অতীন বন্দ্যোপাধ্যায় নীলকণ্ঠ", "শীর্ষেন্দু মুখোপাধ্যায়"], 0, "পূর্ব-পশ্চিম সুনীলের দেশভাগ-ভিত্তিক উপন্যাস।", "Bengali (বাংলা)", "Sunil Purbo Paschim Deshbhag Top200", 2),

Q("महादेवी की 'दीपशिखा' किस प्रकार की रचना है?", ["काव्य संग्रह (गीत)", "उपन्यास", "आलोचना ग्रंथ", "यात्रा वृत्तांत"], 0, "दीपशिखा महादेवी के गीतों का संग्रह है।", "Hindi / हिन्दी", "Mahadevi Deepshikha Geet Top200", 2),

Q("Two boats speeds: downstream minus upstream = twice:", ["Stream speed", "Boat speed", "Distance", "Time"], 0, "(D−U) = 2 × stream speed.", "Maths", "Down Minus Up Twice Stream Top200b", 2),

Q("Linear seating: A is third from left & fifth from right: total persons:", ["7", "8", "6", "15"], 0, "Total = 3 + 5 − 1 = 7.", "Reasoning (বুদ্ধিমত্তা)", "Row Third Fifth Total Seven Top200b", 1),

Q("'Empty' antonym best:", ["Full", "Vacant same", "Blank same sense trap", "Hollow near synonym"], 0, "Empty ↔ full.", "English", "Antonym Empty Full Top200b", 1),

Q("Mathabhanga & Dinhata are towns of:", ["Cooch Behar", "Jalpaiguri HQ", "Alipurduar new HQ", "Uttar Dinajpur"], 0, "Both are Cooch Behar subdivisions/towns.", "West Bengal (পশ্চিমবঙ্গ)", "Mathabhanga Dinhata Cooch Top200b", 1),

Q("Akbar built Ibadat Khana at Fatehpur Sikri for:", ["Religious discussions", "Elephant fights", "Coin minting", "Grain storage"], 0, "Ibadat Khana hosted inter-faith debates.", "History (ভারতের ইতihাস)", "Ibadat Khana Religious Debate Top200b", 2),

Q("Panchayat Samiti works at level:", ["Block level", "Village only", "District top", "State assembly"], 0, "Samiti is the middle (block) tier.", "Polity (সংবিধান)", "Panchayat Samiti Block Tier Top200b", 1),

Q("Hand hygiene's simplest disease-prevention step taught in schools:", ["Washing hands with soap", "Only perfume use", "Sharing towels", "Skipping bath weeks"], 0, "Soap handwash stops many infections.", "Science (বিজ্ঞান)", "Handwash Soap Prevention Top200b", 1),

Q("Howrah Bridge (Rabindra Setu) connects Kolkata with:", ["Howrah across Hooghly", "Barrackpore only", "Digha sea", "Siliguri"], 0, "Iconic cantilever bridge over Hooghly.", "General Knowledge", "Howrah Bridge Rabindra Setu Top200b", 1),

Q("Slow learner support: best classroom step:", ["Break lesson into small steps with practice", "Give full chapter at once daily", "Compare with topper publicly", "Remove from activities"], 0, "Small steps + practice build success.", "Pedagogy (शिक्षাশাস্ত्र)", "Slow Learner Small Steps Top200b", 2),

Q("Header in Word appears:", ["At top of every page", "Only last page sign", "In footer bottom", "Inside table only"], 0, "Headers repeat at page tops.", "Computer & ICT", "Word Header Top Every Page Top200b", 1),

Q("Jan Dhan Yojana mainly aimed at:", ["Bank account for every household (financial inclusion)", "Free phones", "Crop MSP fixing", "Rail pass"], 0, "Jan Dhan opened crores of basic accounts.", "Economy (অর্থনীতি)", "Jan Dhan Financial Inclusion Top200b", 1),

Q("সুনীল গঙ্গোপাধ্যায় সম্পাদিত পত্রিকা (কৃত্তিবাস) কোন ধরনের?", ["কবিতা পত্রিকা", "শিশু মাসিক শুধু", "খেলার পত্রিকা", "সিনেমা ম্যাগাজিন মাত্র"], 0, "কৃত্তিবাস বাংলা কবিতার ঐতিহাসিক পত্রিকা।", "Bengali (বাংলা)", "Sunil Krittibas Kabita Patrika Top200b", 1),

Q("महादेवी वर्मा के रेखाचित्र 'पथ के साथी' में किनका संस्मरण है?", ["समकालीन साहित्यकारों का", "राजाओं का", "खिलाड़ियों का", "वैज्ञानिकों का"], 0, "पथ के साथी में साहित्यिक साथियों की यादें हैं।", "Hindi / हिन्दी", "Mahadevi Path Ke Sathi Sahityakar Top200b", 2),

];
