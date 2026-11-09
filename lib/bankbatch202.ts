// Batch 203 (Step 230): averages, classification, idioms, Murshidabad, Jahangir painting, Fundamental Duties, heart, rivers world, Montessori, Excel formulas, fiscal-monetary, Sharatchandra, Tulsidas.
import type { BankQ } from "./questionbank";
function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original", sourceType: "ORIGINAL", difficulty };
}
export const batch202Questions: BankQ[] = [
Q("Average of 10, 20, 30, 40:", ["25", "100 total as average", "20 median trap same here watch", "30"], 0, "Sum 100 ÷ 4 = 25.", "Maths", "Average 10 20 30 40 25 A203", 1),
Q("First 5 even numbers average:", ["6", "5 odd centre trap", "10 sum part", "30 total"], 0, "2+4+6+8+10=30 ÷5 = 6.", "Maths", "Average First 5 Even 6 A203", 1),
Q("Odd one out: Apple, Mango, Banana, Potato", ["Potato (vegetable, others fruit)", "Apple foreign", "Mango summer", "Banana yellow"], 0, "Potato is a vegetable; rest fruits.", "Reasoning (বুদ্ধিমত্তা)", "Odd One Potato Fruit A203", 1),
Q("Odd one out: 2, 3, 5, 9, 11", ["9 (not prime)", "2 only even prime trap keep prime test", "11 biggest", "3 odd"], 0, "9 = 3×3, not prime; others prime.", "Reasoning (বুদ্ধিমত্তা)", "Odd One 9 Not Prime A203", 1),
Q("Idiom 'To bite the dust' means:", ["To fail / fall down", "To eat quickly", "To clean floor", "To start farming"], 0, "Bite the dust = suffer defeat/failure.", "English", "Idiom Bite The Dust Fail A203", 1),
Q("'A blessing in disguise' means:", ["Hidden benefit in a bad-looking event", "Secret prayer", "Costly gift wrapped", "Teacher's punishment"], 0, "Apparent trouble that turns good.", "English", "Blessing In Disguise Hidden Good A203", 1),
Q("Hazarduari Palace (Palace of a Thousand Doors) is in:", ["Murshidabad", "Malda", "Kolkata", "Hooghly"], 0, "Hazarduari stands in Murshidabad.", "West Bengal (পশ্চিমবঙ্গ)", "Hazarduari Murshidabad A203", 1),
Q("Last Nawab capital, Murshidabad, lies on which river?", ["Bhagirathi", "Damodar", "Teesta", "Rupnarayan"], 0, "Murshidabad is on the Bhagirathi (Hooghly).", "West Bengal (পশ্চিমবঙ্গ)", "Murshidabad Bhagirathi River A203", 1),
Q("Mughal painting reached its peak under:", ["Jahangir", "Babur founder war years", "Aurangzeb who discouraged most", "Humayun exile only"], 0, "Jahangir's atelier perfected naturalistic painting.", "History (ভারতের ইতিহাস)", "Mughal Painting Peak Jahangir A203", 2),
Q("Jahangir original name was:", ["Salim", "Khurram Shah Jahan", "Dara Shikoh", "Murad"], 0, "Prince Salim became Jahangir.", "History (ভারতের ইতihাস)", "Jahangir Name Salim A203", 1),
Q("Fundamental Duties are in Article:", ["51A", "32 remedy", "21A education", "370 repealed topic"], 0, "42nd Amendment added 51A in 1976.", "Polity (সংবিধান)", "Fundamental Duties 51A A203", 1),
Q("Originally Fundamental Duties numbered (now 11):", ["10 (11th added 2002)", "11 from 1950 day one trap", "12 DPSP count", "7 freedoms"], 0, "10 in 1976; parent duty added by 86th.", "Polity (সংবিধান)", "Duties Ten Then Eleven A203", 2),
Q("Human heart has how many chambers?", ["Four", "Two", "Three frog trap", "Five"], 0, "2 atria + 2 ventricles = 4 chambers.", "Science (বিজ্ঞান)", "Heart Four Chambers A203", 1),
Q("Which blood vessel carries blood away from heart?", ["Artery", "Vein to heart", "Capillary exchange", "Nerve"], 0, "Arteries carry blood away (mostly oxygenated).", "Science (বিজ্ঞান)", "Artery Away From Heart A203", 1),
Q("Longest river in the world (commonly cited):", ["Nile", "Amazon discharge biggest confusion", "Yangtze Asia", "Mississippi"], 0, "Nile ~6650 km is longest by length.", "General Knowledge", "Longest River Nile A203", 1),
Q("Sahara is the world's largest:", ["Hot desert", "Cold desert Antarctica type differs", "Forest Amazon", "Island Greenland"], 0, "Sahara: biggest hot desert in Africa.", "General Knowledge", "Sahara Largest Hot Desert A203", 1),
Q("Montessori method mainly stresses:", ["Self-learning with hands-on materials", "Lectures for toddlers", "Only exams at age 4", "No play allowed"], 0, "Montessori: child-led practical activity.", "Pedagogy (शिक्षাশাস্ত्र)", "Montessori Self Learning Materials A203", 1),
Q("Froebel is called father of:", ["Kindergarten", "University exams", "Correspondence course", "Coaching tests"], 0, "Froebel started Kindergarten (child garden).", "Pedagogy (शिक्षাশাস্ত्र)", "Froebel Kindergarten Father A203", 1),
Q("In Excel, a formula always begins with:", ["= sign", "# hash", "@ at", "% percent"], 0, "All Excel formulas start with '='.", "Computer & ICT", "Excel Formula Equals Sign A203", 1),
Q("Excel function to add a range of cells:", ["SUM", "ADD typed word no function", "TOTAL official", "PLUS"], 0, "=SUM(A1:A10) adds the range.", "Computer & ICT", "Excel SUM Function Range A203", 1),
Q("Monetary policy is made by RBI; fiscal policy (tax/spend) by:", ["Government (Finance Ministry)", "SEBI", "NABARD", "Supreme Court"], 0, "Tax & spending = government's fiscal policy.", "Economy (অর্থনীতি)", "Fiscal Policy Government Monetary RBI A203", 1),
Q("Direct tax example:", ["Income Tax", "GST goods", "Customs duty goods", "Old sales tax"], 0, "Income tax is paid directly on earnings.", "Economy (অর্থনীতি)", "Direct Tax Income Tax A203", 1),
Q("শরৎচন্দ্রের বিখ্যাত উপন্যাস 'দেবদাস' ছাড়া তাঁর অন্যতম সেরা সৃষ্টি:", ["'শ্রীকান্ত'", "'পথের পাঁচালী' বিভূতি trap", "'অগ্নিবীণা' নজরুল কাব্য", "'গল্পগুচ্ছ' রবীন্দ্র"], 0, "শ্রীকান্ত শরৎচন্দ্রের আত্মজৈবনিক উপন্যাস।", "Bengali (বাংলা)", "Sarat Chandra Shrikanta A203", 1),
Q("শরৎচন্দ্র চট্টোপাধ্যায়ের ছদ্মনামপদবী জনপ্রিয়ভাবে:", ["'কথাসাহিত্যিক' খ্যাতি (অপরাজেয় কথাশিল্পী)", "'কবিগুরু' রবি trap", "'বিদ্রোহী' নজরুল", "'ছন্দের যাদুকর'"], 0, "শরৎচন্দ্র অপরাজেয় কথাশিল্পী নামে খ্যাত।", "Bengali (বাংলা)", "Sarat Aporajeyo Kathashilpi A203", 2),
Q("तुलसीदास की महान कृति:", ["रामचरितमानस", "कामायनी प्रसाद", "सूरसागर सूर", "बीजक कबीर"], 0, "तुलसी ने अवधी में रामचरितमानस रची।", "Hindi / हिन्दी", "Tulsidas Ramcharitmanas A203", 1),
Q("रामचरितमानस किस भाषा में रचित है?", ["अवधी", "ब्रज सूर", "खड़ी बोली आधुनिक", "मैथिली विद्यापति"], 0, "मानस अवधी में लिखा गया महाकाव्य है।", "Hindi / हिन्दी", "Ramcharitmanas Awadhi Bhasha A203", 1),
Q("Average of 6, 8, 10, 12, 14:", ["10", "50 sum", "12 middle-ish fourth trap count again", "8"], 0, "Sum 50 ÷ 5 = 10.", "Maths", "Average 6 8 10 12 14 B203", 1),

Q("Class avg 40 (20 students) & 30 students avg 50: combined avg:", ["46", "45 mid simple trap weights differ", "90 sums", "35"], 0, "(800+1500)/50 = 46.", "Maths", "Weighted Average 46 Classes B203", 2),

Q("Teacher joins 30 students avg age 12, with teacher avg becomes 13 (31 people): teacher age:", ["43 years", "31 years count as age", "13 years", "25 years"], 0, "31×13 − 30×12 = 403−360 = 43.", "Maths", "Teacher Age Average 43 B203", 2),

Q("Odd one: Rose, Lotus, Jasmine, Cauliflower", ["Cauliflower (vegetable)", "Rose red", "Lotus water", "Jasmine white"], 0, "Others are flowers; cauliflower is eaten vegetable (though flower veg nuance exam key).", "Reasoning (বুদ্ধিমত্তা)", "Odd Cauliflower Flower Veg B203", 1),

Q("Odd one: 121, 144, 169, 190", ["190 (not a perfect square)", "121 is 11 sq", "144 is 12 sq", "169 is 13 sq"], 0, "190 is not a square; others 11²,12²,13².", "Reasoning (বুদ্ধিমত্তা)", "Odd 190 Not Square B203", 1),

Q(" odd series: 3, 6, 11, 18, 27 differences grow 3,5,7,9—next diff 11 gives:", ["38", "36 +9 repeat", "40 +13 jump", "27 same"], 0, "Differences odd numbers; 27+11=38.", "Reasoning (বুদ্ধিমত্তা)", "Series Diff Odd Next 38 B203", 1),

Q("Idiom 'To burn the midnight oil' means:", ["Study/work late at night", "Waste oil lamp", "Cook at midnight", "Start fire"], 0, "Burning midnight oil = late-night work.", "English", "Idiom Midnight Oil Late Work B203", 1),

Q("'Cut corners' means:", ["Do something cheaply/quickly, skipping quality", "Cut paper corners nicely", "Take a short road always good sense", "Trim garden"], 0, "Cut corners = save effort at quality's cost.", "English", "Idiom Cut Corners Quality B203", 1),

Q("Phrase 'At the eleventh hour' means:", ["At the last moment", "At 11 a.m. fixed", "Early morning", "After deadline year"], 0, "Eleventh hour = last possible moment.", "English", "Eleventh Hour Last Moment B203", 1),

Q("Murshidabad was capital of Bengal under:", ["Nawabs (Murshid Quli Khan onward)", "British Governors only Fort William start", "Gupta kings", "Pala monks"], 0, "Nawabi Bengal's capital was Murshidabad.", "West Bengal (পশ্চিমবঙ্গ)", "Murshidabad Nawab Capital B203", 1),

Q("Murshid Quli Khan shifted Bengal capital to Murshidabad from:", ["Dhaka (Jahangirnagar)", "Gour ruins only", "Kolkata village", "Hooghly port"], 0, "Capital moved Dhaka → Murshidabad (1704 era).", "West Bengal (পশ্চিমবঙ্গ)", "Murshid Shift Dhaka Capital B203", 2),

Q("Katra Mosque & Motijheel in WB are in:", ["Murshidabad", "Malda Gour", "Bishnupur Bankura", "Siliguri"], 0, "Both are Murshidabad heritage sites.", "West Bengal (পশ্চিমবঙ্গ)", "Katra Motijheel Murshidabad B203", 1),

Q("Jahangir's queen who wielded great power (coins in her name):", ["Nur Jahan", "Mumtaz Mahal Shah Jahan wife", "Jodha Bai popular name debates", "Razia Sultan earlier"], 0, "Nur Jahan was Jahangir's powerful empress.", "History (ভারতের ইতিহাস)", "Nur Jahan Power Jahangir B203", 2),

Q("Mughal painting style Jahangir loved most (nature studies):", ["Birds, animals & flowers realism", "Only war panoramas", "Only calligraphy no figures", "Only court maps"], 0, "Jahangir's atelier painted nature realistically (Mansur).", "History (ভারতের ইতihাস)", "Jahangir Nature Painting Mansur B203", 2),

Q("Ustad Mansur was famous Jahangir-era painter of:", ["Birds & animals (zebra, Siberian crane)", "Taj marble inlay", "Cave murals Ajanta ancient", "Company school bazaars"], 0, "Mansur, 'Wonder of the Age', painted fauna.", "History (ভারতের ইতihাস)", "Ustad Mansur Birds Painter B203", 3),

Q("Fundamental Duties borrowed concept-wise from constitution of:", ["Erstwhile USSR (Russia)", "USA Bill of Rights FR source diff", "Britain unwritten", "Japan post war"], 0, "Duties idea came from Soviet constitution.", "Polity (সংবিধান)", "Duties Borrowed USSR B203", 2),

Q("Duty to protect public property & abjure violence is in:", ["51A(i) list item", "Article 19 speech", "Article 32 writ", "Article 370"], 0, "Fundamental Duties list includes protecting public property.", "Polity (সংবিধান)", "Duty Protect Public Property 51A B203", 2),

Q("Swaran Singh Committee recommended:", ["Fundamental Duties (1976)", "Panchayat 73rd 1992", "GST council", "NEP 2020"], 0, "Swaran Singh Committee led to 42nd duties.", "Polity (সংবিধান)", "Swarn Singh Duties Committee B203", 2),

Q("Blood from heart to lungs goes through which artery (deoxygenated exception):", ["Pulmonary artery", "Aorta oxygenated", "Vena cava vein", "Coronary heart wall"], 0, "Pulmonary artery carries deoxygenated blood—famous exception.", "Science (বিজ্ঞান)", "Pulmonary Artery Exception B203", 2),

Q("Heart's natural pacemaker is:", ["SA node (sinoatrial)", "Liver bile", "Brain stem breath center diff", "Bone marrow"], 0, "SA node starts each heartbeat.", "Science (বিজ্ঞান)", "SA Node Pacemaker Heart B203", 2),

Q("Normal resting heart rate of healthy adult approx:", ["72 beats/min (60–100 range)", "200 always", "30", "72 per hour unit trap"], 0, "About 72 bpm at rest.", "Science (বিজ্ঞান)", "Resting Heart Rate 72 B203", 1),

Q("Amazon river mainly flows through continent:", ["South America", "Africa Nile", "Asia China", "North America Mississippi"], 0, "Amazon drains South America's rainforest.", "General Knowledge", "Amazon South America River B203", 1),

Q("Mount Everest lies on border of Nepal &:", ["China (Tibet side)", "India direct border peak trap Sikkim near view", "Bhutan", "Pakistan Karakoram K2"], 0, "Everest straddles Nepal–China border.", "General Knowledge", "Everest Nepal China Border B203", 1),

Q("Largest ocean on Earth:", ["Pacific Ocean", "Atlantic second", "Indian third", "Arctic smallest icy"], 0, "Pacific is largest & deepest ocean.", "General Knowledge", "Pacific Largest Ocean B203", 1),

Q("Kindergarten word literally means:", ["Children's garden", "Exam hall", "Book house library German trap", "Play banned school"], 0, "Froebel named it a garden for children.", "Pedagogy (शिक्षাশাস্ত्र)", "Kindergarten Children Garden B203", 1),

Q("Montessori material like pink tower mainly develops:", ["Sense/motor & size discrimination", "Only alphabet rote", "Only exam speed", "Only singing"], 0, "Sensorial materials train senses & order.", "Pedagogy (शिक्षাশাস্ত्र)", "Montessori Pink Tower Sensorial B203", 2),

Q("Play-way method in early class was championed by ( Caldwell/Cook link):", ["Learning through play activities", "Only lectures long", "Only punishment drills", "Only written tests weekly"], 0, "Play-way makes learning joyful & active.", "Pedagogy (शिक्षাশাস্ত्र)", "Play Way Learning Joyful B203", 1),

Q("Excel =AVERAGE(B2:B6) finds:", ["Mean of those cells", "Sum only SUM pair", "Biggest MAX", "Count only COUNT"], 0, "AVERAGE gives the mean value.", "Computer & ICT", "Excel AVERAGE Function B203", 1),

Q("Cell address of 3rd row, 2nd column:", ["B3", "3B reverse", "C2 column trap", "B2 above"], 0, "Column letter + row number: B3.", "Computer & ICT", "Cell Address B3 Excel B203", 1),

Q("Excel chart best for marks share of subjects (parts of whole):", ["Pie chart", "Line only trend", "Bar only compare also ok but pie is parts queen", "Scatter physics"], 0, "Pie shows parts of a whole.", "Computer & ICT", "Pie Chart Parts Whole Excel B203", 1),

Q("Indirect tax burden is finally borne mostly by:", ["Consumer (shifted)", "Only shopkeeper fixed", "Only RBI", "No one tax free"], 0, "GST-type taxes shift to final consumer.", "Economy (অর্থনীতি)", "Indirect Tax Consumer Burden B203", 1),

Q("GST Council is chaired by:", ["Union Finance Minister", "RBI Governor", "PM NITI diff", "Chief Justice"], 0, "GST Council: FM chairs, states members.", "Economy (অর্থনীতি)", "GST Council FM Chair B203", 2),

Q("Customs duty is tax on:", ["Imports/exports at border", "Salary income direct", "House property municipal", "Exam fees"], 0, "Customs is border tax on goods.", "Economy (অর্থনীতি)", "Customs Duty Border Tax B203", 1),

Q("'দেবদাস' উপন্যাসের শেষ পরিণতি শেখায় (সাহিত্যিক মূল্য):", ["অসংযম প্রেমের করুণ পতন", "শুধু গ্রামের মেলা", "যুদ্ধ জয়গাথা", "গোয়েন্দা সমাধান"], 0, "দেবদাস বাংলা করুণ প্রেমের প্রতীক।", "Bengali (বাংলা)", "Devdas Karun Prem Parinati B203", 1),

Q("শরৎচন্দ্রের 'পরিণীতা' ও 'দত্তা' কোন ধারার উপন্যাস?", ["সামাজিক-প্রেম উপন্যাস", "ঐতিহাসিক যুদ্ধ", "ভ্রমণ কাহিনি", "শিশু রূপকথা"], 0, "শরৎচন্দ্র সামাজিক প্রেমের কথাশিল্পী।", "Bengali (বাংলা)", "Sarat Parineeta Datta Samajik B203", 2),

Q("শরৎচন্দ্রের লেখায় সবচেয়ে জীবন্ত:", ["গ্রামের গরিব ও নারী চরিত্র", "শুধু রাজদরবার", "শুধু শহুরে অফিস", "শুধু সাধু জীবন"], 0, "তাঁর কলমে সাধারণ মানুষের মন জ্বলজ্বলে।", "Bengali (বাংলা)", "Sarat Chaitanya Jibanta B203", 1),

Q("तुलसीदास की अन्य कृति 'विनय पत्रिका' किस भाव की है?", ["भक्ति-विनय के पद", "युद्ध वीर गाथा रासो", "रीति शृंगार दरबारी", "बाल कथा"], 0, "विनय पत्रिका राम-भक्ति की विनम्र पुकार है।", "Hindi / हिन्दी", "Tulsi Vinay Returns B203", 2),

Q("'हनुमान चालीसा' के रचयिता परंपरा से:", ["तुलसीदास", "कबीर दोहे", "सूर सागर", "मीरा पद"], 0, "हनुमान चालीसा तुलसीदास रचित मानी जाती है।", "Hindi / हिन्दी", "Hanuman Chalisa Tulsidas B203", 1),

Q("तुलसी के राम किस रूप में पूजे जाते हैं (मर्यादा)?", ["मर्यादा पुरुषोत्तम", "लीला पुरुष खेल मात्र सूर Krishna side diff", "केवल योद्धा राजा", "केवल संन्यासी"], 0, "तुलसी के राम मर्यादा के आदर्श हैं।", "Hindi / हिन्दी", "Tulsi Ram Maryada Purushottam B203", 1),

Q("Runs avg: 40,42,38,44,41 sum 205 average:", ["41", "205 itself", "45 guess", "39"], 0, "205÷5=41 final maths B203.", "Maths", "Cricket Average 41 Final203", 1),

Q("Choose odd: January, March, May, June (31-day club break)", ["June (30 days)", "January 31", "March 31", "May 31"], 0, "June has 30 days; rest 31.", "Reasoning (বুদ্ধিমত্তা)", "Odd June 30 Days Final203", 1),

Q("'Hit the books' idiom for a student means:", ["Start studying seriously", "Throw books in anger", "Buy new books only", "Beat dust off covers"], 0, "Hit the books = begin studying.", "English", "Idiom Hit Books Study Final203", 1),

Q("Murshidabad silk & mango share WB with Malda—this central belt economy runs on:", ["Bhagirathi river plains farming & craft", "Snow tourism", "Tea slopes", "Sea fish ports only"], 0, "River plains feed silk, mango & history tourism.", "West Bengal (পশ্চিমবঙ্গ)", "Central Belt Bhagirathi Economy Final203", 1),

Q("Moti Jheel palace Murshidabad was built by Nawab (Alivardi era link):", ["Alivardi Khan's family era (Nawabi Murshidabad)", "Clive's own house myth Company office later use", "Akbar camp", "Krishna Raja"], 0, "Motijheel was Nawabi-era palace lake.", "West Bengal (পশ্চিমবঙ্গ)", "Motijheel Alivardi Nawabi Final203", 3),

Q("Number of Fundamental Duties today:", ["11", "10 original 1976", "12 with RTE act", "51 sub clauses count myth"], 0, "Now eleven duties in 51A.", "Polity (সংবিধান)", "Duties Eleven Today Final203", 1),

Q("ECG machine records activity of:", ["Heart (electrical)", "Brain EEG diff", "Lungs spirometer diff", "Bones X-ray"], 0, "ECG traces the heart's electrical signals.", "Science (বিজ্ঞান)", "ECG Heart Electrical Final203", 1),

Q("Greenland is world's largest:", ["Island", "Country Russia area trap", "Desert ice Antarctica continent diff", "Lake Caspian"], 0, "Greenland: biggest island (not continent).", "General Knowledge", "Greenland Largest Island Final203", 1),

Q("Prepared child environment is heart of:", ["Montessori classrooms", "Lecture halls", "Exam-only coaching", "Punishment corners"], 0, "Montessori prepares environment for self-work.", "Pedagogy (शिक्षাশাস্ত्र)", "Montessori Prepared Environment Final203", 2),

Q("=MAX(C1:C9) in Excel gives:", ["Largest value in range", "Sum total", "Mean AVERAGE", "Smallest MIN pair"], 0, "MAX returns the maximum number.", "Computer & ICT", "Excel MAX Largest Final203", 1),

Q("Excise/GST type taxes are called indirect because:", ["Collected from seller, borne by buyer", "Paid by RBI", "No receipts exist", "Only online paid"], 0, "Seller collects, consumer bears.", "Economy (অর্থনীতি)", "Indirect Seller Collects Buyer Bears Final203", 1),

Q("'শ্রীকান্ত' উপন্যাসের ভ্রমণ শরৎচন্দ্রকে কোন দেশের অভিজ্ঞতা দেয় (বার্মা পর্ব)?", ["বার্মা (মিয়ানমার) প্রবাস জীবন", "লন্ডন বিলেত", "জাপান যুদ্ধ", "আমেরিকা"], 0, "শরৎচন্দ্র বার্মায় চাকরি জীবন কাটান।", "Bengali (বাংলা)", "Sarat Shrikanta Sheesh Final203", 2),

Q("तुलसीदास का जन्मस्थान परंपरा (राजापुर/सोरों विवाद में प्रसिद्ध):", ["राजापुर (चित्रकूट) प्रसिद्ध मत", "काशी केवल कबीर", "वृंदावन सूर", "अयोध्या जन्मभूमि राम कथा स्थान confusion"], 0, "राजापुर तुलसी जन्म से जुड़ा प्रसिद्ध स्थान है।", "Hindi / हिन्दी", "Tulsi Rajapur Janm Sthan Final203", 3),

Q("Average speed full journey use total distance ÷:", ["Total time", "Two speeds simple mean always", "Half distance", "Only return speed"], 0, "Average speed needs total distance/time.", "Maths", "Avg Speed Total Distance Time Top203", 1),

Q("Odd one: 8, 27, 64, 100", ["100 (not a cube)", "8 is 2 cube", "27 is 3 cube", "64 is 4 cube"], 0, "100 is not a perfect cube.", "Reasoning (বুদ্ধিমত্তা)", "Odd 100 Not Cube Top203", 1),

Q("'By leaps and bounds' means:", ["Very quickly (progress)", "Jumping exercise", "Slowly steadily tortoise", "Bound book pages"], 0, "Leaps and bounds = rapid progress.", "English", "Leaps Bounds Quickly Top203", 1),

Q("Nabadwip (Nadia) near Krishnanagar is birthplace link of:", ["Chaitanya Mahaprabhu", "Ramakrishna Dakshineswar", "Vivekananda Belur", "Chaitanya at Puri only work"], 0, "Nabadwip is Chaitanya's birthplace, Nadia.", "West Bengal (পশ্চিমবঙ্গ)", "Nabadwip Chaitanya Nadia Near Top203", 2),

Q("Chain of Rocks? Mughal capital shift: Jahangir's court mostly at:", ["Agra/Lahore imperial courts", "Only Fatehpur abandoned fully forever", "Delhi Shahjahanabad Shah Jahan later", "Bengal Murshidabad"], 0, "Jahangir ruled from Agra/Lahore courts.", "History (ভারতের ইতihাস)", "Jahangir Court Agra Lahore Top203", 3),

Q("Duty to develop scientific temper is:", ["51A(h) fundamental duty", "A court case right", "DPSP 48A env pair", "Article 21 expansion case law"], 0, "Scientific temper, humanism—51A(h).", "Polity (সংবিধান)", "Duty Scientific Temper 51Ah Top203", 2),

Q("Defibrillator/shock treatment relates to organ:", ["Heart rhythm emergency", "Liver dialysis kidney diff", "Brain surgery", "Bone setting"], 0, "Defibrillation resets dangerous heart rhythm.", "Science (বিজ্ঞান)", "Defibrillator Heart Rhythm Top203", 3),

Q("Currency of Japan:", ["Yen", "Yuan China", "Won Korea", "Ringgit Malaysia"], 0, "Japan's currency is the Yen.", "General Knowledge", "Japan Currency Yen Top203", 1),

Q("Learning by doing slogan is core of:", ["Activity-based / experiential learning", "Dictation only", "Rote chanting", "Only homework"], 0, "Doing builds real understanding (Dewey line).", "Pedagogy (शिक्षাশাস্ত्र)", "Learning By Doing Activity Top203", 1),

Q("Spreadsheet rows are numbered, columns are:", ["Lettered (A, B, C...)", "Also numbered roman always", "Coloured only", "Named by date"], 0, "Columns A–Z, rows 1,2,3…", "Computer & ICT", "Columns Lettered Rows Numbered Top203", 1),

Q("Income tax slab means tax rate depends on:", ["Income level brackets", "Age only fixed", "State of birth", "Bank name"], 0, "Higher income slabs carry higher rates.", "Economy (অর্থনীতি)", "Income Tax Slab Brackets Top203", 1),

Q("শরৎচন্দ্রের 'গৃহদাহ' উপন্যাসের কেন্দ্রীয় টানাপোড়েন:", ["ত্রিভুজ প্রেম ও সামাজিক মন", "যুদ্ধ সৈন্য জীবন", "গোয়েন্দা রহস্য", "ভ্রমণ বর্ণনা"], 0, "গৃহদাহ প্রেম-মনের জটিল উপন্যাস।", "Bengali (বাংলা)", "Sarat Grihadaha Prem Mon Top203", 2),

Q("तुलसी की 'कवितावली' किस छंद-भाव में प्रसिद्ध है?", ["वीर व भक्ति काव्य संग्रह", "केवल दोहा नीति", "केवल पत्र", "केवल नाटक"], 0, "कवितावली तुलसी के कवित्तों का संग्रह है।", "Hindi / हिन्दी", "Tulsi Kavitavali Sangrah Top203", 2),

Q("If average of 7 numbers is 14, sum:", ["98", "21", "2", "14"], 0, "14×7=98.", "Maths", "Average 14 Of 7 Sum 98 Top203b", 1),

Q("Odd one out: Mercury, Venus, Earth, Jupiter", ["Jupiter (gas giant, others rocky)", "Mercury smallest trap", "Venus hottest trap", "Earth life trap"], 0, "Jupiter is a gas giant; the other three are rocky planets.", "Reasoning (বুদ্ধিমত্তা)", "Odd Jupiter Gas Giant Top203b", 2),

Q("'Spill the beans' means:", ["Reveal a secret", "Cook dal spill", "Waste food", "Plant garden"], 0, "Spill the beans = disclose secret.", "English", "Spill Beans Secret Top203b", 1),

Q("Imambara & clock tower (Ghanta Ghar) in Hooghly district, but Murshidabad has (Katra):", ["Katra Mosque by Murshid Quli Khan tomb below steps", "Only Christian church", "Only Sikh gurudwara", "Only Jain temple"], 0, "Katra Mosque (1724) holds founder's tomb.", "West Bengal (পশ্চিমবঙ্গ)", "Katra Murshid Tomb Mosque Top203b", 2),

Q("Nur Jahan's father Mirza Ghiyas Beg got title:", ["Itimad-ud-Daulah", "Asaf Khan son-in-law line", "Sher Afghan husband first", "Mahabat Khan general"], 0, "Ghiyas Beg became Itimad-ud-Daulah.", "History (ভারতের ইতিহাস)", "Nur Jahan Father Itimad Top203b", 3),

Q("Parliament can make duties enforceable by:", ["Making laws with penalties", "Court suo motu jail all", "President order alone Constitution amend shortcut", "No way possible under any law myth"], 0, "Duties get teeth only through separate laws.", "Polity (সংবিধান)", "Duties Enforce By Law Top203b", 3),

Q("Stethoscope helps doctor listen to:", ["Heart & lung sounds", "Bones density", "Blood sugar", "Eye pressure"], 0, "Stethoscope amplifies body sounds.", "Science (বিজ্ঞান)", "Stethoscope Heart Lung Sounds Top203b", 1),

Q("First country to host modern Olympics twice early (Athens 1896, 2004) GK anchor Greece:", ["Greece, Olympics birthplace Olympia", "Italy Rome 1960", "France Paris 1900", "UK London thrice"], 0, "Olympia, Greece birthed ancient games.", "General Knowledge", "Olympia Greece Birthplace Top203b", 1),

Q("CCE: Scholastic areas mean:", ["Subject learning (maths, language...)", "Only dance drama", "Only games", "Only moral talk"], 0, "Scholastic = academic subjects.", "Pedagogy (शिक्षাশাস্ত्र)", "CCE Scholastic Subjects Top203b", 1),

Q("Freeze top row in Excel keeps:", ["Headings visible while scrolling", "Deletes rows below", "Prints headings only", "Locks marks from teacher myth"], 0, "Freeze panes holds header rows.", "Computer & ICT", "Freeze Top Row Excel Top203b", 1),

Q("TDS full form (salary tax cut at source):", ["Tax Deducted at Source", "Total Deposit Scheme bank", "Tax Department Service office", "Trade Discount System"], 0, "TDS collects income tax at payment source.", "Economy (অর্থনীতি)", "TDS Tax Deducted Source Top203b", 1),

Q("'বিন্দুর ছেলে' ও 'নিষ্কৃতি' কার গল্প-উপন্যাস জগৎ?", ["শরৎচন্দ্রের পারিবারিক কাহিনি", "বঙ্কিম ঐতিহাসিক", "মধু কাব্য", "জীবনানন্দ কবিতা"], 0, "শরৎের কলমে পরিবার-মন সবচেয়ে গভীর।", "Bengali (বাংলা)", "Sarat Bindur Chele Paribar Top203b", 2),

Q("तुलसीदास की भक्ति किस देवता पर केंद्रित है?", ["राम", "Krishna सखा सूर धारा", "शिव कैलास मुख्य काव्य", "दुर्गा सप्तशती"], 0, "तुलसी राम-भक्ति के सर्वोच्च कवि हैं।", "Hindi / हिन्दी", "Tulsi Ram Bhakti Kendrit Top203b", 1),

];
