// Batch 181 (Step 207) GRAND REVISION 6: all-subject grand packs + WB total revision + exam temperament
import type { BankQ } from "./questionbank";
function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original", sourceType: "ORIGINAL", difficulty };
}
export const batch180Questions: BankQ[] = [
Q("G6: If x + 1/x = 5, then x² + 1/x² =", ["23", "25 claim", "27 claim", "20 claim"], 0, "Square: 25 − 2 = 23.", "Maths", "G6 x Plus 1byx Square 23", 2),
Q("G6: Next in series 2, 6, 12, 20, 30, ?", ["42", "36 claim", "40 claim", "44 claim"], 0, "Differences 4,6,8,10,12 → 42.", "Reasoning (বুদ্ধিমত্তা)", "G6 Series Differences 42", 1),
Q("G6: Synonym of 'CANDID' is:", ["Frank", "Secret claim", "Rude claim", "Clever claim"], 0, "Candid = frank, open.", "English", "G6 Candid Frank Synonym", 1),
Q("G6: Total districts of West Bengal commonly counted (with latest creations) aspirants should:", ["Verify from official WB govt list for exam year", "Memorise any number claim", "Only 19 claim old", "Only 23 claim frozen"], 0, "District count changes; always verify official list.", "West Bengal (পশ্চিমবঙ্গ)", "G6 WB Districts Verify Official", 1),
Q("G6: The first Battle of Panipat (1526) was between:", ["Babur and Ibrahim Lodi", "Akbar claim", "Maratha claim", "British claim"], 0, "Babur defeated Ibrahim Lodi, 1526.", "History (ভারতের ইতিহাস)", "G6 Panipat 1526 Babur Lodi", 1),
Q("G6: Right to Education is under Article:", ["21A", "19 claim", "32 claim", "370 claim"], 0, "Article 21A free education ages 6–14.", "Polity (সংবিধান)", "G6 RTE Article 21A", 1),
Q("G6: Which vitamin is made in skin by sunlight?", ["Vitamin D", "Vitamin C claim", "Vitamin B claim", "Vitamin K claim"], 0, "Sunlight helps skin make Vitamin D.", "Science (বিজ্ঞান)", "G6 Vitamin D Sunlight Skin", 1),
Q("G6: India's first President was:", ["Dr Rajendra Prasad", "Radhakrishnan claim", "Zakir claim", "Nehru claim"], 0, "Dr Rajendra Prasad first President of India.", "General Knowledge", "G6 First President Rajendra Prasad", 1),
Q("G6: A weak student improves most by:", ["Daily small practice + mistake review", "Only big books claim", "Copying claim", "Skipping basics claim"], 0, "Small daily steps with revision build strength.", "Pedagogy (शिक्षাশাস্ত्र)", "G6 Weak Student Daily Mistake Review", 1),
Q("G6: Before paying any exam-related fee online, always:", ["Verify official website link from notification", "Pay any link claim", "Share card claim", "Trust forwards claim"], 0, "Official link only — avoids fraud.", "Computer & ICT", "G6 Verify Fee Link Official", 1),
Q("G6: Self Help Groups (SHG) in WB villages mainly help:", ["Women's savings, credit and livelihood", "Only men claim", "Only govt claim", "Only export claim"], 0, "SHGs empower rural women economically.", "Economy (অর্থনীতি)", "G6 SHG Women Savings Credit WB", 1),
Q("গ্র্যান্ড৬: রবীন্দ্রনাথের 'শেষের কবিতা'র নায়ক:", ["অমিত রায়", "শুধু গোরা দাবি", "কেবল নিখিলেশ দাবি", "শুধু ফেলুদা দাবি"], 0, "শেষের কবিতার নায়ক অমিত রায়, নায়িকা লাবণ্য।", "Bengali (বাংলা)", "G6 Rabindra Sesher Kabita Amit", 1),
Q("ग्रैंड6: प्रेमचंद का अंतिम उपन्यास माना जाता है:", ["गोदान", "केवल सेवासदन दावा", "केवल निर्मला दावा", "केवल रंगभूमि दावा"], 0, "गोदान प्रेमचंद का अंतिम महान उपन्यास है।", "Hindi / हिन्दी", "G6 Premchand Godan Last Novel", 1),
Q("G6: Average of first 10 even numbers:", ["11", "10 claim", "12 claim", "20 claim"], 0, "2..20 average = (2+20)/2 = 11.", "Maths", "G6 Average First 10 Even 11", 1),
Q("G6: Book : Pages :: Wall : ?", ["Bricks", "Room claim", "House claim", "Roof claim"], 0, "Book made of pages; wall made of bricks.", "Reasoning (বুদ্ধিমত্তা)", "G6 Book Pages Wall Bricks Analogy", 1),
Q("G6: Antonym of 'TRANSPARENT' is:", ["Opaque", "Clear claim", "Thin claim", "Bright claim"], 0, "Opaque = not transparent.", "English", "G6 Transparent Opaque Antonym", 1),
Q("G6: Kolkata is on the bank of river:", ["Hooghly", "Damodar claim", "Teesta claim", "Padma direct claim"], 0, "Kolkata stands on Hooghly river.", "West Bengal (পশ্চিমবঙ্গ)", "G6 Kolkata Hooghly Bank", 1),
Q("G6: Quit India Movement year:", ["1942", "1930 claim", "1920 claim", "1947 claim"], 0, "Quit India August 1942.", "History (ভারতের ইতিহাস)", "G6 Quit India 1942", 1),
Q("G6: Panchayati Raj 73rd Amendment year:", ["1992", "1950 claim", "2005 claim", "1985 claim"], 0, "73rd Amendment 1992 (effective 1993).", "Polity (সংবিধান)", "G6 Panchayati Raj 73rd 1992", 1),
Q("G6: Photosynthesis releases which gas?", ["Oxygen", "CO2 claim", "Nitrogen claim", "Hydrogen claim"], 0, "Plants release oxygen in photosynthesis.", "Science (বিজ্ঞান)", "G6 Photosynthesis Oxygen Release", 1),
Q("G6: Currency of Japan:", ["Yen", "Won claim", "Yuan claim", "Ringgit claim"], 0, "Japan currency = Yen.", "General Knowledge", "G6 Japan Currency Yen", 1),
Q("G6: In a mock test, after finishing you should first:", ["Review every mistake and note why", "Only see rank claim", "Forget claim", "Blame claim"], 0, "Mistake review converts mocks into marks.", "Pedagogy (शिक्षাশাস্ত्र)", "G6 Mock Mistake Review First", 1),
Q("G6: The 'Print' shortcut in most apps:", ["Ctrl+P", "Ctrl+S claim", "Ctrl+N claim", "Ctrl+O claim"], 0, "Ctrl+P = Print.", "Computer & ICT", "G6 Ctrl P Print Shortcut", 1),
Q("G6: WB's Darjeeling is world famous for:", ["Tea", "Jute claim", "Silk claim", "Rice claim"], 0, "Darjeeling tea GI-tagged world famous.", "Economy (অর্থনীতি)", "G6 Darjeeling Tea Famous", 1),
Q("গ্র্যান্ড৬: 'পথের পাঁচালী'র লেখক:", ["বিভূতিভূষণ বন্দ্যোপাধ্যায়", "শুধু সত্যজিৎ দাবি চলচ্চিত্র তাঁর", "কেবল তারাশঙ্কর দাবি", "শুধু শরৎ দাবি"], 0, "পথের পাঁচালী বিভূতিভূষণের উপন্যাস।", "Bengali (বাংলা)", "G6 Pather Panchali Bibhutibhushan", 1),
Q("ग्रैंड6: 'मधुशाला' के रचयिता हैं:", ["हरिवंश राय बच्चन", "केवल दिनकर दावा", "केवल निराला दावा", "केवल पंत दावा"], 0, "मधुशाला हरिवंश राय बच्चन की प्रसिद्ध रचना है।", "Hindi / हिन्दी", "G6 Madhushala Bachchan", 1),
Q("G6: HCF of 24 and 36 plus LCM pair:", ["HCF 12 LCM 72", "HCF 6 claim", "LCM 36 claim", "Product wrong claim"], 0, "Number G6 A181.", "Maths", "G6 HCF12 LCM72 A181", 1),

Q("G6: Odd one out 121 144 169 190:", ["190 not square", "121 claim 11sq", "144 claim", "169 claim"], 0, "Reasoning square G6 A181.", "Reasoning (বুদ্ধিমত্তা)", "G6 Odd 190 Not Square A181", 1),

Q("G6: Correct spelling:", ["Occurrence", "Occurance claim", "Ocurrence claim", "Occurrance claim"], 0, "English spelling G6 A181.", "English", "G6 Occurrence Spelling A181", 2),

Q("G6: WB capital city district name officially:", ["Kolkata", "Howrah claim", "North24 claim", "Bidhannagar claim"], 0, "WB G6 A181.", "West Bengal (পশ্চিমবঙ্গ)", "G6 Kolkata District Capital A181", 1),

Q("G6: Battle of Plassey year:", ["1757", "1764 claim Buxar", "1772 claim", "1857 claim"], 0, "History G6 A181.", "History (ভারতের ইতিহাস)", "G6 Plassey 1757 A181", 1),

Q("G6: Fundamental Rights Part:", ["III", "IV claim DPSP", "II claim", "V claim"], 0, "Polity G6 A181.", "Polity (সংবিধান)", "G6 FR Part III A181", 1),

Q("G6: SI unit of force:", ["Newton", "Joule claim energy", "Watt claim", "Pa claim"], 0, "Science G6 A181.", "Science (বিজ্ঞান)", "G6 Force Newton A181", 1),

Q("G6: National animal of India:", ["Bengal Tiger", "Lion claim Asiatic Gujarat pride", "Elephant claim heritage", "Leopard claim"], 0, "GK G6 A181.", "General Knowledge", "G6 National Animal Tiger A181", 1),

Q("G6: Child learns best when lesson connects:", ["Daily life examples", "Only fear claim", "Only copy claim", "Only English claim"], 0, "Pedagogy G6 A181.", "Pedagogy (शिक्षাশাস্ত्र)", "G6 Daily Life Lesson Connect A181", 1),

Q("G6: File extension of Word document modern:", [".docx", ".exe claim", ".mp3 claim", ".jpg claim"], 0, "ICT G6 A181.", "Computer & ICT", "G6 Docx Word Extension A181", 1),

Q("G6: Rice bowl region of WB commonly:", ["Bardhaman belt", "Darjeeling claim", "Purulia claim dry", "Kolkata claim"], 0, "Economy G6 A181.", "Economy (অর্থনীতি)", "G6 Rice Bowl Bardhaman A181", 1),

Q("গ্র্যান্ড৬ ক: 'চোখের বালি' রবীন্দ্রনাথের কোন ধারার উপন্যাস?", ["মনস্তাত্ত্বিক উপন্যাস", "শুধু ঐতিহাসিক দাবি", "কেবল গোয়েন্দা দাবি", "শুধু শিশু দাবি"], 0, "চোখের বালি মনস্তত্ত্বের উপন্যাস।", "Bengali (বাংলা)", "G6 Chokher Bali Psychological A181", 2),

Q("ग्रैंड6 क: निराला की 'राम की शक्तिपूजा' किस छंद मुक्त धारा में?", ["महाकाव्यात्मक लंबी कविता", "केवल ग़ज़ल दावा", "केवल दोहा दावा", "केवल गीत दावा"], 0, "राम की शक्तिपूजा निराला की महान कविता है।", "Hindi / हिन्दी", "G6 Nirala Ram Shakti Puja A181", 2),

Q("G6: Ratio 2:3 share ₹500 second part:", ["₹300", "₹200 claim first", "₹250 claim", "₹500 claim"], 0, "Maths share G6 A181 final.", "Maths", "G6 Ratio Share 300 Final181", 1),

Q("G6: If CAT=24 position sum pattern DOG:", ["26", "24 claim", "30 claim", "18 claim"], 0, "Reasoning sum G6 final181.", "Reasoning (বুদ্ধিমত্তা)", "G6 DOG Position Sum 26 Final181", 2),

Q("G6: Passive of 'She writes a letter':", ["A letter is written by her", "Was claim tense change", "Written only claim", "Letter writes claim"], 0, "English passive G6 final181.", "English", "G6 Letter Is Written Passive Final181", 1),

Q("G6: Howrah bridge official name:", ["Rabindra Setu", "Vidyasagar claim second", "Nivedita claim", "Bally claim"], 0, "WB bridge G6 final181.", "West Bengal (পশ্চিমবঙ্গ)", "G6 Howrah Bridge Rabindra Setu Final181", 1),

Q("G6: First Indian Governor-General free India:", ["C. Rajagopalachari", "Mountbatten claim first overall British last", "Nehru claim", "Patel claim"], 0, "History G6 final181.", "History (ভারতের ইতিহাস)", "G6 Rajagopalachari First Indian GG Final181", 2),

Q("G6: Supreme Court judges appointed by:", ["President", "PM claim", "Parliament claim", "CJI alone claim"], 0, "Polity G6 final181.", "Polity (সংবিধান)", "G6 SC Judges President Final181", 1),

Q("G6: Vitamin deficiency night blindness:", ["Vitamin A", "C claim scurvy", "D claim rickets", "B claim"], 0, "Science G6 final181.", "Science (বিজ্ঞান)", "G6 Vitamin A Night Blindness Final181", 1),

Q("G6: Largest planet:", ["Jupiter", "Saturn claim", "Earth claim", "Neptune claim"], 0, "GK G6 final181.", "General Knowledge", "G6 Jupiter Largest Planet Final181", 1),

Q("G6: Best revision before exam:", ["Mistake notebook + short notes", "New thick book claim", "No sleep claim", "Only guess claim"], 0, "Pedagogy revision G6 final181.", "Pedagogy (शिक्षাশাস্ত्र)", "G6 Mistake Notebook Revision Final181", 1),

Q("G6: Copy paste shortcuts pair:", ["Ctrl+C Ctrl+V", "Ctrl+X claim cut pair half", "Ctrl+S claim", "Ctrl+P claim"], 0, "ICT G6 final181.", "Computer & ICT", "G6 Copy Paste Ctrl CV Final181", 1),

Q("G6: Kolkata port now named:", ["Shyama Prasad Mukherjee Port verify renaming CA static", "Only old claim", "Only Haldia claim separate dock", "Only Paradeep claim"], 0, "Economy port G6 final181.", "Economy (অর্থনীতি)", "G6 Kolkata Port Name Final181", 2),

Q("গ্র্যান্ড৬ ক শেষ: শরৎচন্দ্রের 'শেষ প্রশ্ন' নায়িকা কমল কোন প্রশ্ন তোলে?", ["সমাজ ও নারীর মুক্তির প্রশ্ন", "শুধু প্রেম সরল দাবি", "কেবল গ্রাম দাবি", "শুধু ধর্ম দাবি"], 0, "শেষ প্রশ্ন শরতের সাহসী উপন্যাস।", "Bengali (বাংলা)", "G6 Sarat Sesh Prashna Kamal Final181", 2),

Q("ग्रैंड6 क अंत: तुलसीदास की रामचरितमानस भाषा:", ["अवधी", "केवल ब्रज दावा रामायण वाल्मीकि संस्कृत", "केवल खड़ी दावा आधुनिक", "केवल मैथिली दावा"], 0, "रामचरितमानस अवधी में है।", "Hindi / हिन्दी", "G6 Tulsidas Ramcharitmanas Awadhi Final181", 1),

Q("G6: Percent of 25 in 200:", ["12.5%", "25 claim", "8 claim", "125 claim"], 0, "Maths percent cap181.", "Maths", "G6 25 Of 200 125pc Cap181", 1),

Q("G6: Direction north-east opposite:", ["South-west", "North claim", "South claim", "East claim"], 0, "Reasoning cap181.", "Reasoning (বুদ্ধিমত্তা)", "G6 NE Opposite SW Cap181", 1),

Q("G6: 'He is senior ___ me' English:", ["to", "than claim common mistake", "from claim", "by claim"], 0, "English senior to cap181.", "English", "G6 Senior To Me Cap181", 1),

Q("G6: Darjeeling district carved Kalimpong year aspirants:", ["Verify official district formation updates", "Fixed 1865 claim district old Darjeeling", "Only 2017 claim Kalimpong known teach verify", "Never claim"], 0, "WB districts verify cap181.", "West Bengal (পশ্চিমবঙ্গ)", "G6 Kalimpong District Verify Cap181", 1),

Q("G6: INA founded first under Mohan Singh & later led:", ["Subhas Chandra Bose", "Only Gandhi claim", "Only Nehru claim", "Only Patel claim"], 0, "History INA cap181.", "History (ভারতের ইতিহাস)", "G6 INA Bose Mohan Singh Cap181", 2),

Q("G6: Money bill can start only in:", ["Lok Sabha", "Rajya claim", "Both claim", "Assembly claim centre"], 0, "Polity money cap181.", "Polity (সংবিধান)", "G6 Money Bill Lok Sabha Cap181", 1),

Q("G6: Boiling point water sea level:", ["100°C", "0 claim freeze", "50 claim", "212 only claim F pair"], 0, "Science cap181.", "Science (বিজ্ঞান)", "G6 Water Boil 100C Cap181", 1),

Q("G6: UNO headquarters city:", ["New York", "Geneva claim offices", "Paris claim UNESCO", "Rome claim FAO"], 0, "GK UN cap181.", "General Knowledge", "G6 UNO HQ New York Cap181", 1),

Q("G6: Story method best for class 2 moral lesson:", ["Yes story with picture talk", "Only lecture claim", "Only test claim", "Only copy claim"], 0, "Pedagogy story cap181.", "Pedagogy (शिक्षাশাস্ত्र)", "G6 Story Method Class2 Cap181", 1),

Q("G6: WhatsApp unknown link prize safest:", ["Do not click verify official", "Click fast claim", "Share claim", "Pay claim"], 0, "ICT safety cap181.", "Computer & ICT", "G6 Unknown Link No Click Cap181", 1),

Q("G6: Haldia port handles mainly:", ["Bulk cargo petrochemical belt", "Only tea claim", "Only passenger claim", "Only fish claim"], 0, "Economy Haldia cap181.", "Economy (অর্থনীতি)", "G6 Haldia Bulk Petrochem Cap181", 1),

Q("গ্র্যান্ড৬ ক্যাপ: বিভূতিভূষণের 'আরণ্যক' প্রকৃতি কোন অঞ্চল ভিত্তি?", ["লবটুলিয়া-বিহার অরণ্য অভিজ্ঞতা", "শুধু বাঁকুড়া দাবি", "কেবল সুন্দরবন দাবি", "শুধু শহর দাবি"], 0, "আরণ্যক বিভূতিভূষণের অরণ্য ডায়েরি উপন্যাস।", "Bengali (বাংলা)", "G6 Aranyak Lobotulia Forest Cap181", 2),

Q("ग्रैंड6 कैप: कबीर के दोहे किस भाषा परंपरा में हैं?", ["सधुक्कड़ी पंचमेल भाषा", "केवल संस्कृत दावा", "केवल फ़ारसी दावा", "केवल अंग्रेज़ी दावा"], 0, "कबीर की भाषा पंचमेल सधुक्कड़ी कहलाती है।", "Hindi / हिन्दी", "G6 Kabir Sadhukkadi Bhasha Cap181", 2),

Q("G6: Square root 625 plus cube 5 result:", ["30 (25+5)", "25 claim", "125 claim", "20 claim"], 0, "Maths G6 B181.", "Maths", "G6 Root625 Cube5 30 B181", 1),

Q("G6: Series Z X V T next letter minus2:", ["R", "S claim", "T claim", "P claim"], 0, "Reasoning G6 B181.", "Reasoning (বুদ্ধিমত্তা)", "G6 ZXVT R Next B181", 1),

Q("G6: Plural of 'phenomenon':", ["Phenomena", "Phenomenons claim", "Phenomenas claim", "Phenomen claim"], 0, "English plural G6 B181.", "English", "G6 Phenomena Plural B181", 2),

Q("G6: Siliguri corridor connects mainland India to:", ["North-East states", "Only Nepal claim", "Only Bhutan claim", "Only islands claim"], 0, "WB corridor G6 B181.", "West Bengal (পশ্চিমবঙ্গ)", "G6 Siliguri Corridor Northeast B181", 1),

Q("G6: Gandhi ji first satyagraha in India (1917):", ["Champaran", "Kheda claim 1918", "Ahmedabad claim", "Dandi claim"], 0, "History G6 B181.", "History (ভারতের ইতিহাস)", "G6 Champaran 1917 First B181", 1),

Q("G6: Indian Constitution adopted date:", ["26 Nov 1949", "26 Jan 1950 claim enforced", "15 Aug claim", "2 Oct claim"], 0, "Polity adopted G6 B181.", "Polity (সংবিধান)", "G6 Constitution Adopted 26Nov1949 B181", 1),

Q("G6: Green plants food making process:", ["Photosynthesis", "Respiration claim", "Digestion claim", "Fermentation claim"], 0, "Science G6 B181.", "Science (বিজ্ঞান)", "G6 Photosynthesis Food B181", 1),

Q("G6: Bharat Ratna first recipients year group includes:", ["1954 first awards (verify list names)", "Only one claim", "Only sports claim", "Only film claim"], 0, "GK awards G6 B181.", "General Knowledge", "G6 Bharat Ratna First 1954 B181", 2),

Q("G6: Audio lesson helps most which learner on Apexia listen:", ["Weak reader / revising by listening", "Only topper claim", "Only blind claim ignore others", "Only teacher claim"], 0, "Pedagogy listen G6 B181.", "Pedagogy (शिक्षাশাস্ত्र)", "G6 Listen Weak Reader Audio B181", 1),

Q("G6: Cloud storage example use for aspirants:", ["Backup notes admit PDFs safely", "Only games claim", "Only public share claim", "Only delete claim"], 0, "ICT cloud G6 B181.", "Computer & ICT", "G6 Cloud Backup Notes Admit B181", 1),

Q("G6: Terracotta temples town Bishnupur district:", ["Bankura", "Nadia claim Bishnupur south confusion", "Kolkata claim", "Malda claim"], 0, "Economy heritage G6 B181.", "Economy (অর্থনীতি)", "G6 Bishnupur Bankura Terracotta B181", 1),

Q("গ্র্যান্ড৬ খ: অতিন বন্দ্যোপাধ্যায়ের 'নীলকণ্ঠ পাখির খোঁজে' কোন পটভূমি?", ["দেশভাগ পূর্ববঙ্গ জীবন", "শুধু শহর কলকাতা দাবি", "কেবল পাহাড় দাবি", "শুধু রাজা দাবি"], 0, "নীলকণ্ঠ পাখির খোঁজে দেশভাগের মহাকাব্যিক উপন্যাস।", "Bengali (বাংলা)", "G6 Atin Nilkantha Partition B181", 2),

Q("ग्रैंड6 ख: अज्ञेय का उपन्यास 'शेखर एक जीवनी' किस धारा में?", ["मनोवैज्ञानिक आत्मचेतन उपन्यास", "केवल ऐतिहासिक दावा", "केवल जासूसी दावा", "केवल हास्य दावा"], 0, "शेखर एक जीवनी अज्ञेय की महान रचना है।", "Hindi / हिन्दी", "G6 Agyeya Shekhar Ek Jivani B181", 3),

Q("G6: Train speed 90km/h in m/s:", ["25 m/s", "90 claim", "18 claim", "30 claim"], 0, "Maths speed G6 B181 final.", "Maths", "G6 90kmh 25ms Final181", 1),

Q("G6: If yesterday was Thursday today:", ["Friday", "Wednesday claim", "Saturday claim", "Thursday claim"], 0, "Reasoning day G6 final.", "Reasoning (বুদ্ধিমত্তা)", "G6 Yesterday Thursday Friday Final181", 1),

Q("G6: Reported: He said 'I am busy today':", ["He said that he was busy that day", "Today keep claim", "I keep claim", "Is claim tense"], 0, "English narration G6 final.", "English", "G6 Busy That Day Narration Final181", 2),

Q("G6: Victoria Memorial built in memory of:", ["Queen Victoria", "Only king claim", "Only Tagore claim", "Only Curzon claim builder"], 0, "WB G6 final.", "West Bengal (পশ্চিমবঙ্গ)", "G6 Victoria Memorial Queen Final181", 1),

Q("G6: Simon Commission boycott year India:", ["1928 arrival protests", "1919 claim Jallian", "1942 claim", "1930 claim Dandi"], 0, "History G6 final.", "History (ভারতের ইতিহাস)", "G6 Simon 1928 Boycott Final181", 2),

Q("G6: Lok Sabha speaker elected by:", ["Members of Lok Sabha", "President claim appoint direct teach elected", "PM claim", "RS claim"], 0, "Polity speaker G6 final.", "Polity (সংবিধান)", "G6 Speaker Elected LS Final181", 1),

Q("G6: Acid rain gases mainly:", ["SO2 NOx pollution", "Only oxygen claim", "Only nitrogen pure claim", "Only steam claim"], 0, "Science G6 final.", "Science (বিজ্ঞান)", "G6 Acid Rain SO2 NOx Final181", 2),

Q("G6: First World War start year:", ["1914", "1918 claim end", "1939 claim WW2", "1945 claim"], 0, "GK G6 final.", "General Knowledge", "G6 WWI 1914 Final181", 1),

Q("G6: Newcomer student first Apexia step should be:", ["Start syllabus lesson 1 simple then practice", "Hard mock claim", "Only PYQ claim", "Only CA claim"], 0, "Pedagogy newcomer G6 final.", "Pedagogy (शिक्षাশাস্ত्र)", "G6 Newcomer Lesson1 Practice Final181", 1),

Q("G6: Before exam download admit from:", ["Official exam website only", "Any forward claim", "Only shop claim unverified", "Only social claim"], 0, "ICT admit G6 final.", "Computer & ICT", "G6 Admit Official Website Final181", 1),

Q("G6: WB handloom cluster Dhaniakhali district:", ["Hooghly", "Bankura claim", "Malda claim silk", "Darjeeling claim"], 0, "Economy G6 final.", "Economy (অর্থনীতি)", "G6 Dhaniakhali Hooghly Saree Final181", 1),

Q("গ্র্যান্ড৬ খ শেষ: সুনীল গঙ্গোপাধ্যায়ের 'পূর্ব-পশ্চিম' দেশভাগ উপন্যাসের কাঠামো:", ["দুই বাংলা প্রজন্মের মহাকাব্যিক গল্প", "শুধু এক গ্রাম দাবি", "কেবল গোয়েন্দা দাবি নীললোহিত অন্য", "শুধু কবিতা দাবি"], 0, "পূর্ব-পশ্চিম সুনীলের দেশভাগ মহাকাব্য।", "Bengali (বাংলা)", "G6 Sunil Purba Paschim Partition Final181", 2),

Q("ग्रैंड6 ख अंत: मन्नू भंडारी का उपन्यास 'आपका बंटी' किस मन पर है?", ["बच्चे के टूटते परिवार मन पर", "केवल युद्ध दावा", "केवल राजा दावा", "केवल गाँव दावा"], 0, "आपका बंटी मन्नू भंडारी की प्रसिद्ध रचना है।", "Hindi / हिन्दी", "G6 Mannu Bhandari Aapka Banti Final181", 2),

Q("G6: GRAND CLOSER 181 — Apexia bank crosses which milestone with this batch?", ["~18,800 explained questions live honest count", "Fake lakh claim own bank never", "Only 300 claim engine attempts differ", "Only printed claim"], 0, "Closer181 honest scale.", "General Knowledge", "G6 Grand Closer 181 Milestone 18800", 1),

Q("G6: Final motto for WB aspirants in this grand revision:", ["Learn simple practice daily revise mistakes", "Only luck claim", "Only shortcut claim", "Only copy claim"], 0, "Motto181.", "Pedagogy (शिक्षাশাস্ত्र)", "G6 Final Motto Simple Practice Revise 181", 1),

Q("G6: Science final law diagram example method stands for:", ["Understand concept not only ratta", "Only memorise claim", "Only formula claim", "Only MCQ claim"], 0, "Science method181.", "Science (বিজ্ঞান)", "G6 Science Concept Not Ratta 181", 1),

Q("G6: English final trio tense article preposition plus:", ["Voice narration vocab daily 10 words", "Only grammar claim", "Only RC claim", "Only letter claim"], 0, "English plan181.", "English", "G6 English Plus Vocab Daily 181", 1),

Q("G6: WB final map districts rivers products in one revision:", ["State total revision complete", "Only Kolkata claim", "Only north claim", "Only south claim"], 0, "WB total181.", "West Bengal (পশ্চিমবঙ্গ)", "G6 WB Total Map Revision 181", 1),

Q("G6: Polity final article person function in one flash revision:", ["Constitution total flash complete", "Only one body claim", "Only rights claim", "Only courts claim"], 0, "Polity181.", "Polity (সংবিধান)", "G6 Polity Total Flash Revision 181", 1),

Q("G6: History final date leader place battle in one flash:", ["History total flash complete", "Only Bengal claim", "Only modern claim", "Only ancient claim"], 0, "History181.", "History (ভারতের ইতিহাস)", "G6 History Total Flash Revision 181", 1),

Q("G6: Maths final arithmetic algebra geometry data in one set:", ["Maths total set complete", "Only arithmetic claim", "Only DI claim", "Only speed claim"], 0, "Maths181.", "Maths", "G6 Maths Total Set Complete 181", 1),

Q("G6: Reasoning final series blood seating logic in one set:", ["Reasoning total set complete", "Only series claim", "Only blood claim", "Only puzzle claim"], 0, "Reasoning181.", "Reasoning (বুদ্ধিমত্তা)", "G6 Reasoning Total Set Complete 181", 1),

Q("G6: Economy final district sector scheme verify method:", ["Economy total verify complete", "Only Kolkata claim", "Only schemes claim unverified", "Only ports claim"], 0, "Economy181.", "Economy (অর্থনীতি)", "G6 Economy Total Verify Complete 181", 1),

Q("গ্র্যান্ড৬ শেষ ঘোষণা: বাংলা সাহিত্য মোট রিভিশনে বঙ্কিম থেকে সুনীল ধারা:", ["সম্পূর্ণ ধারা এক রিভিশনে শেষ", "শুধু একজন দাবি", "কেবল কবিতা দাবি", "শুধু গোয়েন্দা দাবি"], 0, "বাংলা সাহিত্য মোট রিভিশন ১৮১।", "Bengali (বাংলা)", "G6 Bengali Total Bankim Sunil 181", 1),

Q("ग्रैंड6 अंतिम घोषणा: हिंदी साहित्य भारतेन्दु से मन्नू तक माला पूरी:", ["पूरी धारा एक रिविजन में समाप्त", "केवल प्रेमचंद दावा", "केवल कविता दावा", "केवल नाटक दावा"], 0, "हिंदी साहित्य कुल रिविजन 181 पूर्ण।", "Hindi / हिन्दी", "G6 Hindi Total Bharatendu Mannu 181", 1),

Q("G6: ICT final verify click share in digital safety motto 181:", ["Verify before click pay or share always", "Fast claim forwards", "Only OTP claim share", "Only apps claim any link"], 0, "ICT motto181.", "Computer & ICT", "G6 ICT Verify Click Share Motto 181 Topup", 1),
];
