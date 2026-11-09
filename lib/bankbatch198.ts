// Batch 199 (Step 226): profit-loss discount, direction sense, narration, Dakshin Dinajpur, Sher Shah, DPSP, nutrition, UN, Bloom, cyber safety, NABARD-SEBI, Satyendranath Dutta, Nirala.
import type { BankQ } from "./questionbank";
function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original", sourceType: "ORIGINAL", difficulty };
}
export const batch198Questions: BankQ[] = [
Q("CP ₹800, SP ₹880: profit %:", ["10%", "80%", "8%", "88%"], 0, "Profit 80 on 800 = 10%.", "Maths", "Profit 800 880 10pct A199", 1),
Q("Marked price ₹500, 20% discount: selling price:", ["₹400", "₹480", "₹100", "₹600"], 0, "500 − 20% (100) = 400.", "Maths", "Discount 500 20pct SP400 A199", 1),
Q("A man faces North, turns 90° clockwise, then 180°. He now faces:", ["West", "East", "South", "North"], 0, "North → East → West.", "Reasoning (বুদ্ধিমত্তা)", "Direction North Clock Anticlock End A199", 1),
Q("If South-East becomes North, North-East becomes:", ["West", "East", "South", "North"], 0, "Directions rotate 135° anticlockwise: NE → West.", "Reasoning (বুদ্ধিমত্তা)", "Direction SE North NE West A199", 2),
Q("Direct to indirect: He said, 'I am busy.'", ["He said that he was busy", "He said that I am busy", "He says he busy", "He said I was busy today now"], 0, "Past reporting: am → was, I → he.", "English", "Narration He Said I Am Busy A199", 1),
Q("Indirect to direct: She told me that she would come.", ["She said to me, 'I will come.'", "She said me I come", "She told, 'She will come'", "She says, 'I would come'"], 0, "Would → will in direct speech.", "English", "Narration She Would Come Direct A199", 1),
Q("Dakshin Dinajpur district headquarters:", ["Balurghat", "Raiganj", "Malda town", "English Bazar"], 0, "Balurghat is HQ of Dakshin Dinajpur.", "West Bengal (পশ্চিমবঙ্গ)", "Dakshin Dinajpur HQ Balurghat A199", 1),
Q("Balurghat stands on which river bank (Atrai)?", ["Atrai river", "Ganga river", "Teesta river", "Mahananda river"], 0, "Balurghat is on the Atrai (Atreyee).", "West Bengal (পশ্চিমবঙ্গ)", "Balurghat Atrai River A199", 1),
Q("Sher Shah built the famous road from Kolkata side to Peshawar called:", ["Grand Trunk Road (Sadak-e-Azam)", "NH-2 new only", "Silk Road", "Konkan Road"], 0, "Sher Shah rebuilt GT Road / Sadak-e-Azam.", "History (ভারতের ইতihাস)", "Sher Shah Grand Trunk Road A199", 1),
Q("Sher Shah introduced the silver coin called:", ["Rupiya", "Tanka", "Dinar", "Mohur"], 0, "Sher Shah's rupiya became the modern rupee base.", "History (ভারতের ইতিহাস)", "Sher Shah Rupiya Coin A199", 1),
Q("Directive Principles are in which Part of the Constitution?", ["Part IV", "Part III", "Part II", "Part V"], 0, "DPSP: Part IV, Articles 36–51.", "Polity (সংবিধান)", "DPSP Part IV A199", 1),
Q("DPSPs are:", ["Non-justiciable guidelines", "Enforceable fundamental rights", "Emergency laws", "State list subjects"], 0, "Courts cannot enforce DPSPs directly.", "Polity (সংবিধান)", "DPSP Non Justiciable A199", 1),
Q("Deficiency of Vitamin A causes:", ["Night blindness", "Scurvy", "Rickets", "Beri-beri"], 0, "Vitamin A lack → night blindness.", "Science (বিজ্ঞান)", "Vitamin A Night Blindness A199", 1),
Q("Which nutrient is the body's main energy source?", ["Carbohydrates", "Vitamins", "Minerals", "Water"], 0, "Carbohydrates give main energy.", "Science (বিজ্ঞান)", "Carbohydrate Main Energy A199", 1),
Q("UN Headquarters is located in:", ["New York", "Geneva", "Paris", "The Hague court only"], 0, "UN HQ: New York, USA.", "General Knowledge", "UN Headquarters New York A199", 1),
Q("How many permanent members in UN Security Council?", ["Five", "Ten", "Fifteen total only", "Two"], 0, "P5: USA, UK, France, Russia, China with veto.", "General Knowledge", "UNSC Five Permanent Veto A199", 1),
Q("Bloom's taxonomy highest level (revised) is:", ["Create", "Remember", "Apply", "Understand"], 0, "Revised Bloom: Remember→…→Create at top.", "Pedagogy (शिक्षाशास्त्र)", "Bloom Create Highest A199", 2),
Q("Asking students to summarise in own words tests which Bloom level?", ["Understand", "Remember verbatim", "Create", "Evaluate"], 0, "Own-words summary = Understanding.", "Pedagogy (शिक्षाशास्त्र)", "Bloom Summarise Understand A199", 1),
Q("You get an SMS 'Your account will be blocked, click link'. Best action:", ["Call the bank on its official number", "Click the link fast", "Share OTP to stop blocking", "Forward SMS to friends"], 0, "Verify through official channels; never share OTP.", "Computer & ICT", "Bank SMS Fraud Verify Official A199", 1),
Q("Antivirus software mainly:", ["Detects & removes malware", "Speeds up typing", "Prints documents", "Makes Wi-Fi free"], 0, "Antivirus protects against malicious software.", "Computer & ICT", "Antivirus Detects Malware A199", 1),
Q("NABARD mainly works for:", ["Agriculture & rural development finance", "Stock market regulation", "Printing currency", "Foreign trade policy"], 0, "NABARD refinances rural/agri credit.", "Economy (অর্থনীতি)", "NABARD Agriculture Rural Finance A199", 1),
Q("SEBI regulates:", ["Stock markets & securities", "Bank note printing", "Railway fares", "School fees"], 0, "SEBI = Securities & Exchange Board of India.", "Economy (অর্থনীতি)", "SEBI Stock Market Regulator A199", 1),
Q("'সত্যেন্দ্রনাথ দত্ত' কোন ছদ্মনামপদবীতে পরিচিত ('ছন্দের যাদুকর')?", ["ছন্দের যাদুকর", "কবিগুরু", "বিদ্রোহী কবি", "রূপসী বাংলার কবি"], 0, "ছন্দের যাদুকর = সত্যেন্দ্রনাথ দত্ত।", "Bengali (বাংলা)", "Satyendranath Chhander Jadukar A199", 1),
Q("সত্যেন্দ্রনাথ দত্তের বিখ্যাত কবিতা 'ছিন্নপত্রের' নয় — তাঁর অন্যতম খ্যাতনামা কবিতা (Palash):", ["'পালকি চলে'", "'রূপসী বাংলা'", "'বিদ্রোহী'", "'সোনার তরী'"], 0, "পালকি চলে সত্যেন্দ্রনাথ দত্তের বিখ্যাত কবিতা।", "Bengali (বাংলা)", "Satyendranath Palki Chale A199", 2),
Q("निराला की प्रसिद्ध कविता 'राम की शक्तिपूजा' किस छंद मुक्त भाव में है?", ["वीर भाव की लंबी कविता", "बाल गीत", "दोहा संग्रह", "पत्र कविता"], 0, "राम की शक्तिपूजा निराला की महाकाव्यात्मक कविता है।", "Hindi / हिन्दी", "Nirala Ram Ki Shaktipuja A199", 2),
Q("निराला का पूरा नाम:", ["सूर्यकांत त्रिपाठी", "जयशंकर प्रसाद", "सुमित्रानंदन पंत", "रामधारी सिंह"], 0, "निराला = सूर्यकांत त्रिपाठी 'निराला'।", "Hindi / हिन्दी", "Nirala Suryakant Tripathi A199", 1),
Q("CP ₹250, loss 10%: SP:", ["₹225", "₹275", "₹25", "₹240"], 0, "SP = 250 − 25 = 225.", "Maths", "Loss 10pct SP 225 B199", 1),

Q("Double discount 10% + 10% equals single:", ["19%", "20%", "10%", "21%"], 0, "Successive: 100→90→81, so 19% off.", "Maths", "Double Discount 19 Percent B199", 2),

Q("Marked ₹1000, sold ₹850: discount %:", ["15%", "85%", "150%", "8.5%"], 0, "Discount 150 on 1000 = 15%.", "Maths", "Discount Percent 850 1000 B199", 1),

Q("Sun rises in East; at noon in India sun is roughly towards:", ["South", "North", "East point", "West point"], 0, "In northern hemisphere midday sun is southerly.", "Reasoning (বুদ্ধিমত্তা)", "Noon Sun South India B199", 1),

Q("Your shadow at sunrise points towards:", ["West", "East", "North", "South"], 0, "Sun in east → shadow to west.", "Reasoning (বুদ্ধিমত্তা)", "Sunrise Shadow West B199", 1),

Q("A walks 3 km North, 4 km East: shortest distance from start:", ["5 km", "7 km", "12 km", "1 km"], 0, "3-4-5 triangle hypotenuse.", "Reasoning (বুদ্ধিমত্তা)", "Walk 3 North 4 East 5 B199", 1),

Q("Narration: She said, 'I will help you.'", ["She said that she would help me (listener)", "She said I will help you now", "She told that she will help", "She said that I would help"], 0, "Will → would, pronouns shift.", "English", "Narration She Will Help B199", 1),

Q("Correct indirect: Ram said, 'I have done it.'", ["Ram said that he had done it", "Ram said that I have done it", "Ram says he do it", "Ram said he has did it"], 0, "Present perfect → past perfect.", "English", "Narration Ram Has Done Had B199", 2),

Q("'Open the window,' he said to me → indirect:", ["He told me to open the window", "He said me open window that", "He told that window open", "He ordered window was opened"], 0, "Imperative → told + to-infinitive.", "English", "Narration Imperative Told To Open B199", 1),

Q("Atrai river at Balurghat flows towards which country downstream?", ["Bangladesh", "Nepal", "Bhutan", "China"], 0, "Atrai flows south into Bangladesh.", "West Bengal (পশ্চিমবঙ্গ)", "Atrai Flows Bangladesh Balurghat B199", 2),

Q("Gangarampur & Kushmandi are in:", ["Dakshin Dinajpur", "Uttar Dinajpur", "Malda", "Murshidabad"], 0, "Both blocks/towns in Dakshin Dinajpur.", "West Bengal (পশ্চিমবঙ্গ)", "Gangarampur Kushmandi Dakshin B199", 1),

Q("Dakshin Dinajpur's district town Balurghat is near border of:", ["Bangladesh", "Nepal", "Bhutan", "No border"], 0, "District borders Bangladesh.", "West Bengal (পশ্চিমবঙ্গ)", "Dakshin Dinajpur Bangladesh Border B199", 1),

Q("Sher Shah's tomb is at:", ["Sasaram", "Delhi", "Agra", "Patna city centre"], 0, "Sher Shah's grand tomb stands in Bihar.", "History (ভারতের ইতihাস)", "Sher Shah Tomb Sasaram B199", 1),

Q("Sher Shah defeated Humayun at which battle (1539)?", ["Chausa", "Panipat I", "Talikota", "Plassey"], 0, "Chausa 1539, then Kannauj 1540 exiled Humayun.", "History (ভারতের ইতিহাস)", "Chausa 1539 Sher Humayun B199", 2),

Q("The 'Sarais' built by Sher Shah were:", ["Rest houses for travellers", "War forts only", "Tax offices only", "Coin mints"], 0, "Sarais sheltered travellers along GT Road.", "History (ভারতের ইতihাস)", "Sher Shah Sarai Rest Houses B199", 1),

Q("DPSP article for free & compulsory education originally was (before 86th):", ["Article 45 (now early childhood care)", "Article 21 life only", "Article 32 remedy", "Article 51A duties"], 0, "Art 45 originally aimed at 6–14 education; 86th made 21A right.", "Polity (সংবিধান)", "DPSP Article 45 Education B199", 2),

Q("Uniform Civil Code is mentioned in Article:", ["44", "40 panchayat", "39 policy", "48 agriculture"], 0, "Article 44: State shall endeavour UCC.", "Polity (সংবিধান)", "Article 44 Uniform Civil Code B199", 1),

Q("Panchayat organisation DPSP is Article:", ["40", "44", "43 cottage", "47 health"], 0, "Article 40 directs organising village panchayats.", "Polity (সংবিধান)", "Article 40 Village Panchayats B199", 1),

Q("Vitamin C rich food among these:", ["Amla / guava / lemon", "Pure ghee", "White sugar", "Polished rice only"], 0, "Citrus & Amla are rich in Vitamin C.", "Science (বিজ্ঞান)", "Vitamin C Amla Guava Lemon B199", 1),

Q("Beri-beri is due to lack of:", ["Vitamin B1 (thiamine)", "Vitamin C", "Vitamin D", "Calcium only"], 0, "Thiamine deficiency causes beri-beri.", "Science (বিজ্ঞান)", "Beri Beri Vitamin B1 B199", 1),

Q("Iron deficiency in blood causes:", ["Anaemia", "Scurvy", "Goitre iodine", "Rickets"], 0, "Low iron → low haemoglobin → anaemia.", "Science (বিজ্ঞান)", "Iron Deficiency Anaemia B199", 1),

Q("UN Day is celebrated on:", ["24 October", "10 December HR", "5 June env", "1 January"], 0, "UN Charter came into force 24 Oct 1945.", "General Knowledge", "UN Day 24 October B199", 1),

Q("International Court of Justice sits at:", ["The Hague", "New York HQ", "Geneva WHO", "Paris UNESCO"], 0, "ICJ is at The Hague, Netherlands.", "General Knowledge", "ICJ The Hague B199", 1),

Q("Which UN body mainly looks after refugees?", ["UNHCR", "UNESCO", "WHO", "FAO food"], 0, "UNHCR protects refugees worldwide.", "General Knowledge", "UNHCR Refugees B199", 1),

Q("Bloom: 'arrange, classify, summarise' mainly shows:", ["Understand", "Create brand new", "Evaluate judge", "Remember exact lines"], 0, "Classifying/summarising = understanding.", "Pedagogy (शिक्षाशास्त्र)", "Bloom Classify Summarise Understand B199", 1),

Q("Bloom: choosing the best solution with reasons is:", ["Evaluate", "Remember", "Apply only", "Understand only"], 0, "Judging with criteria = Evaluate.", "Pedagogy (शिक्षाशास्त्र)", "Bloom Best Solution Evaluate B199", 2),

Q("A good MCQ question should have:", ["One clear best answer & plausible distractors", "All options correct", "No correct option trick", "Longest option always right clue"], 0, "Fair MCQs: one key, working distractors.", "Pedagogy (शिक्षाशास्त्र)", "Good MCQ One Best Answer B199", 2),

Q("Never share OTP because banks use it to:", ["Verify it is really you—fraudsters steal money with it", "Give gifts", "Increase marks", "Speed internet"], 0, "OTP is a key to your account/money.", "Computer & ICT", "Never Share OTP Bank Key B199", 1),

Q("Software updates should be installed because they:", ["Patch security holes & bugs", "Delete all files by rule", "Make phone costly", "Share passwords"], 0, "Updates close security weaknesses.", "Computer & ICT", "Updates Patch Security B199", 1),

Q("Public Wi-Fi is risky for banking because:", ["Others may spy on the network", "It is always fastest", "Banks ban phones", "It uses battery only"], 0, "Open networks can be monitored by attackers.", "Computer & ICT", "Public Wifi Banking Risk Spy B199", 1),

Q("NABARD was established in year:", ["1982", "1935 RBI", "1992 SEBI act", "1969 banks"], 0, "NABARD set up in 1982.", "Economy (অর্থনীতি)", "NABARD Established 1982 B199", 1),

Q("SEBI headquarters is in:", ["Mumbai", "Delhi", "Kolkata", "Chennai"], 0, "SEBI HQ: Mumbai (BKC).", "Economy (অর্থনীতি)", "SEBI HQ Mumbai B199", 1),

Q("Sensex is index of which exchange?", ["BSE (Bombay Stock Exchange)", "NSE Nifty", "Kolkata only defunct", "RBI list"], 0, "Sensex = BSE's 30-share index.", "Economy (অর্থনীতি)", "Sensex BSE Index B199", 1),

Q("সত্যেন্দ্রনাথ দত্তের অন্যতম বিখ্যাত কবিতা (কাজলা দিদি ভেবে নয়):", ["'ঝর্ণা'", "'কাজলা দিদি' যতীন্দ্রমোহন", "'বিদ্রোহী' নজরুল", "'সোনার তরী' রবীন্দ্র"], 0, "ঝর্ণা সত্যেন্দ্রনাথের ছন্দময় কবিতা।", "Bengali (বাংলা)", "Satyendranath Jharna Poem B199", 2),

Q("সত্যেন্দ্রনাথ দত্ত অনুবাদে কিসে বিখ্যাত ছিলেন?", ["বিদেশি কবিতার সুন্দর অনুবাদে", "শুধু নাটক অনুবাদ", "কোনো অনুবাদ নয়", "শুধু গদ্য"], 0, "তিনি বহু বিদেশি কবিতা বাংলায় এনেছেন ছন্দে।", "Bengali (বাংলা)", "Satyendranath Anubad Chhanda B199", 2),

Q("ছন্দের যাদুকরের ছন্দ-নৈপুণ্যের সেরা উদাহরণ পাওয়া যায় তাঁর:", ["কবিতার ধ্বনি ও তালে", "গদ্যের ভূমিকায়", "চিঠিতে মাত্র", "ছড়ার হিসেবে শুধু"], 0, "তাঁর ছন্দের কারিগরি কবিতাতেই ঝলমলে।", "Bengali (বাংলা)", "Chhander Jadukar Chhanda Naipunya B199", 1),

Q("निराला की 'जूही की कली' किस प्रकार की कविता है?", ["छायावादी प्रकृति-प्रेम कविता", "युद्ध गाथा", "बाल नाटक", "पत्र साहित्य"], 0, "जूही की कली निराला की प्रसिद्ध छायावादी कविता है।", "Hindi / हिन्दी", "Nirala Juhi Ki Kali Chhayavad B199", 2),

Q("निराला की कविता 'वह तोड़ती पत्थर' किस पर है?", ["मज़दूर स्त्री का श्रम", "राजकुमारी", "युद्ध वीर", "मेला वर्णन"], 0, "पत्थर तोड़ती स्त्री श्रम की अमर छवि है।", "Hindi / हिन्दी", "Nirala Wah Todti Patthar Mazdoor B199", 2),

Q("निराला ने किस छंद-बंधन को तोड़कर मुक्त छंद को बढ़ावा दिया?", ["परंपरागत छंद की कठोरता", "दोहा ही एकमात्र नियम बनाया", "सभी लय समाप्त की", "केवल गद्य लिखा"], 0, "निराला मुक्त छंद के प्रवर्तक माने जाते हैं।", "Hindi / हिन्दी", "Nirala Mukt Chhand Pravartak B199", 2),

Q("SP ₹720, profit 20%: CP:", ["₹600", "₹864", "₹700", "₹144"], 0, "CP = 720/1.2 = 600.", "Maths", "SP 720 Profit 20 CP 600 Cap199", 1),

Q("Evening shadow of a pole points East means sun is in:", ["West", "East", "North", "South"], 0, "Shadow opposite the sun: sun west in evening.", "Reasoning (বুদ্ধিমত্তা)", "Evening Shadow East Sun West Cap199", 1),

Q("Indirect: The teacher said, 'Work hard.' (to students)", ["The teacher advised students to work hard", "Teacher said work hard that", "Students were hard worked", "Teacher told hard work done"], 0, "Advice imperative → advised + to-infinitive.", "English", "Narration Teacher Work Hard Advice Cap199", 1),

Q("Tapan & Hili in Dakshin Dinajpur—Hili is famous as:", ["Border town/checkpost area", "Hill station", "Sea beach", "Tea garden"], 0, "Hili is a Bangladesh-border town.", "West Bengal (পশ্চিমবঙ্গ)", "Hili Border Town Dakshin Cap199", 1),

Q("Sher Shah's currency reform: copper coin was called:", ["Dam", "Rupiya silver", "Mohur gold", "Jital only"], 0, "Sher Shah: silver rupiya, copper Dam.", "History (ভারতের ইতihাস)", "Sher Shah Copper Dam Cap199", 2),

Q("Right to education became fundamental right by which amendment?", ["86th (Article 21A)", "42nd mini", "73rd panchayat", "101st GST"], 0, "86th Amendment 2002 inserted 21A.", "Polity (সংবিধান)", "86th Amendment 21A Education Cap199", 1),

Q("Goitre is caused by deficiency of:", ["Iodine", "Iron", "Vitamin A", "Protein only"], 0, "Iodine lack enlarges thyroid (goitre).", "Science (বিজ্ঞান)", "Goitre Iodine Deficiency Cap199", 1),

Q("UN Secretary-General is appointed on recommendation of:", ["Security Council (to General Assembly)", "WHO", "ICJ judges", "UNESCO"], 0, "GA appoints SG on SC recommendation.", "General Knowledge", "UN SG Security Council Recommend Cap199", 2),

Q("Diagnostic assessment is done to:", ["Find learning gaps before/within teaching", "Give final rank only", "Punish weak students", "End the course"], 0, "Diagnosis finds gaps so teaching can fix them.", "Pedagogy (शिक्षাশাস্ত्र)", "Diagnostic Find Learning Gaps Cap199", 2),

Q("Lock icon + https on a payment page means:", ["Encrypted connection (still verify site name)", "Guaranteed cheapest price", "Government owned site surely", "No need to check anything ever"], 0, "HTTPS encrypts; still check correct domain.", "Computer & ICT", "HTTPS Lock Verify Domain Cap199", 2),

Q("Nifty index belongs to:", ["NSE", "BSE Sensex", "RBI", "Kolkata exchange only"], 0, "Nifty 50 is NSE's benchmark index.", "Economy (অর্থনীতি)", "Nifty NSE Index Cap199", 1),

Q("সত্যেন্দ্রনাথ দত্ত মারা যান অল্প বয়সে—তাঁর জীবনকালের ভাষা-ছন্দ সাধনা শেখায়:", ["অল্প সময়েও গভীর সাধনা অমর হয়", "দেরি করে শুরু করাই ভালো", "ছন্দ শেখা বৃথা", "কেবল দীর্ঘ জীবন সাফল্য"], 0, "মাত্র ৪০ বছরে ছন্দের যাদুকর অমর হন।", "Bengali (বাংলা)", "Satyendranath Alpo Boyos Sadhana Cap199", 2),

Q("निराला का उपन्यास 'अप्सरा' व 'अलका' किस क्षेत्र में आते हैं?", ["सामाजिक उपन्यास", "जासूसी उपन्यास", "ऐतिहासिक युद्ध मात्र", "बाल साहित्य"], 0, "निराला के उपन्यास सामाजिक चेतना के हैं।", "Hindi / हिन्दी", "Nirala Apsara Alka Upanyas Cap199", 3),

Q("Article bought ₹450 sold ₹405: loss %:", ["10%", "45%", "90%", "5%"], 0, "Loss 45/450 = 10%.", "Maths", "Loss 450 405 10pct Top199", 1),

Q("Walking 5 km South then 5 km East, direction from start:", ["South-East", "North-West", "South-West diagonal west wrong", "East only"], 0, "Net displacement is south-east.", "Reasoning (বুদ্ধিমত্তা)", "Walk South East Net SE Top199", 1),

Q("Direct: She says, 'I am ready.' (habitual reporting)", ["She says that she is ready", "She said was ready past", "She says I ready", "She told ready be"], 0, "Present reporting verb keeps tense.", "English", "Narration She Says Ready Top199", 1),

Q("Dakshin Dinajpur formed by bifurcation in year:", ["1992", "1947", "2001", "2017"], 0, "West Dinajpur split in 1992.", "West Bengal (পশ্চিমবঙ্গ)", "Dakshin Dinajpur Formed 1992 Top199", 1),

Q("Kannauj battle 1540 completed Sher Shah victory over:", ["Humayun", "Babur dead 1530", "Akbar born later", "Rana Pratap"], 0, "Kannauj exiled Humayun for 15 years.", "History (ভারতের ইতihাস)", "Kannauj 1540 Humayun Exile Top199", 2),

Q("DPSP for international peace is Article:", ["51", "48A env", "49 monuments", "50 judiciary"], 0, "Article 51 promotes international peace.", "Polity (সংবিধান)", "Article 51 International Peace Top199", 1),

Q("Marasmus/Kwashiorkor relate to deficiency of:", ["Protein-energy (food)", "Vitamin C only", "Iodine only", "Sunlight only"], 0, "Severe protein-energy malnutrition in children.", "Science (বিজ্ঞান)", "Kwashiorkor Protein Energy Top199", 2),

Q("UNICEF works mainly for:", ["Children", "Bankers", "Soldiers", "Refugees adults only UNHCR"], 0, "UNICEF = UN Children's Fund.", "General Knowledge", "UNICEF Children Top199", 1),

Q("Rubric in assessment is:", ["Scoring guide with criteria/levels", "Red pen brand", "Final mark list", "Attendance register"], 0, "Rubrics make scoring clear & fair.", "Pedagogy (शिक्षাশাস্ত्र)", "Rubric Scoring Guide Criteria Top199", 1),

Q("Clearing browser cache/cookies can help when:", ["A site loads old/broken pages", "You want free marks", "OTP arrives late surely", "Wi-Fi is off"], 0, "Fresh load fixes many stale-page issues.", "Computer & ICT", "Clear Cache Old Page Fix Top199", 1),

Q("Primary role of a stock exchange is to:", ["Let investors buy/sell shares in companies", "Print money", "Give home loans directly", "Set MSP crops"], 0, "Exchanges provide share-trading markets.", "Economy (অর্থনীতি)", "Stock Exchange Buy Sell Shares Top199", 1),

Q("'তুলিরেখা' কার কাব্য—সত্যেন্দ্রনাথ দত্তের একটি কাব্যগ্রন্থ:", ["সত্যেন্দ্রনাথ দত্ত", "রবীন্দ্রনাথ", "নজরুল", "জীবনানন্দ"], 0, "তুলিরেখা সত্যেন্দ্রনাথ দত্তের কাব্য।", "Bengali (বাংলা)", "Satyendranath Tulirekha Kabya Top199", 2),

Q("निराला की आत्मकथा-झलक वाली रचना 'कुल्ली भाट' किस विधा में आती है?", ["रेखाचित्र/संस्मरण गद्य", "महाकाव्य", "नाटक", "बाल कविता"], 0, "कुल्ली भाट निराला का प्रसिद्ध रेखाचित्र है।", "Hindi / हिन्दी", "Nirala Kulli Bhat Rekhachitra Top199", 3),

Q("Discount is always calculated on:", ["Marked Price", "Cost Price always", "Selling Price", "Profit"], 0, "Discount % base is marked price.", "Maths", "Discount On Marked Price Top199b", 1),

Q("At sunset your shadow falls towards:", ["East", "West sun side", "North always", "No shadow daily"], 0, "Sun west → shadow east.", "Reasoning (বুদ্ধিমত্তা)", "Sunset Shadow East Top199b", 1),

Q("'Why did you cry?' asked mother → indirect:", ["Mother asked why I had cried", "Mother asked that why cry", "Mother told why cried you", "Mother asked why do cry"], 0, "Wh-question: asked + why + past perfect.", "English", "Narration Why Did You Cry Top199b", 2),

Q("Balurghat College & Balurghat town are in:", ["Dakshin Dinajpur", "Malda", "Uttar Dinajpur HQ Raiganj", "Coochbehar"], 0, "Balurghat is the district HQ town.", "West Bengal (পশ্চিমবঙ্গ)", "Balurghat Town Dakshin HQ Top199b", 1),

Q("Sher Shah's administrative unit 'Sarkar' & 'Pargana' system was later followed by:", ["Akbar's administration", "British East India Co only new", "No ruler ever", "Panchayat modern"], 0, "Mughals adopted many Sur reforms.", "History (ভারতের ইতihাস)", "Sher Shah Sarkar Pargana Akbar Top199b", 2),

Q("Promotion of cottage industries DPSP Article:", ["43", "44 UCC", "40 panchayat", "39A legal aid"], 0, "Article 43 includes cottage industries.", "Polity (সংবিধান)", "Article 43 Cottage Industries Top199b", 1),

Q("Balanced diet plate should contain:", ["Cereals, pulses, vegetables, milk & fruits in balance", "Only rice full plate", "Only fried snacks", "Only sweets"], 0, "Variety covers carbs, protein, vitamins.", "Science (বিজ্ঞান)", "Balanced Diet Plate Variety Top199b", 1),

Q("FAO UN body deals with:", ["Food & Agriculture", "Health WHO", "Children UNICEF", "Culture UNESCO"], 0, "FAO fights hunger, HQ Rome.", "General Knowledge", "FAO Food Agriculture Rome Top199b", 1),

Q("Peer assessment means students:", ["Assess each other's work with guidance", "Copy toppers' answers", "Mark their own final board paper officially", "Teach no one"], 0, "Guided peer feedback builds learning.", "Pedagogy (शिक्षাশাস্ত्र)", "Peer Assessment Guided Feedback Top199b", 1),

Q("Incognito/private browsing mainly:", ["Doesn't save history on that device", "Makes you invisible to police/sites fully", "Free internet hack", "Removes viruses"], 0, "Private mode limits local history saving only.", "Computer & ICT", "Incognito Local History Limit Top199b", 2),

Q("A demat account is used to hold:", ["Shares electronically", "Cash in locker", "Land papers only", "Exam admit cards"], 0, "Demat holds shares in electronic form.", "Economy (অর্থনীতি)", "Demat Shares Electronic Top199b", 1),

Q("সত্যেন্দ্রনাথ দত্তের 'চম্পা' ও 'তুলিরেখা' পাঠে প্রধান শিক্ষনীয়:", ["ছন্দের বৈচিত্র্য ও ধ্বনি", "শুধু কথা কঠিন", "কেবল তালিকা মুখস্থ", "শুধু জীবনী"], 0, "তাঁর কাব্যে ছন্দের রকমফেরই আসল পাঠ।", "Bengali (বাংলা)", "Satyendranath Chhanda Baichitra Path Top199b", 2),

Q("निराला के गद्य 'बिल्लेसुर बकरिहा' में किसका चित्रण है?", ["ग्रामीण चरित्र का हास्य-करुण चित्र", "राजमहल षड्यंत्र", "युद्ध सेना", "विदेश यात्रा"], 0, "बिल्लेसुर बकरिहा निराला का प्रसिद्ध रेखाचित्र है।", "Hindi / हिन्दी", "Nirala Billesur Bakriha Rekhachitra Top199b", 3),

];
