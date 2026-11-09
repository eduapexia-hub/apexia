// Batch 230 (Step 257): averages, arrangement basics, synonyms, Cooch Behar, Maratha decline, writs, heart, national parks, Erikson, data validation, WTO, Satyajit Ray (writer), Mahadevi Varma.
import type { BankQ } from "./questionbank";
function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original", sourceType: "ORIGINAL", difficulty };
}
export const batch229Questions: BankQ[] = [
Q("Average of 12, 18, 24, 30:", ["21", "20", "22", "84 sum"], 0, "Sum 84 ÷ 4.", "Maths", "Average 12 18 24 30 A230", 1),
Q("Class average 40 for 10 students; total marks:", ["400", "40", "4", "410"], 0, "Average × count.", "Maths", "Total From Average 400 A230", 1),
Q("Average of first five even numbers (2..10):", ["6", "5 odd count myth", "30 sum", "8"], 0, "Middle even number.", "Maths", "Avg First Five Even 6 A230", 1),
Q("Ways to arrange 3 books in a row (3!):", ["6", "3", "9 square", "27 cube"], 0, "3×2×1 = 6.", "Reasoning (বুদ্ধিমত্তা)", "Arrange 3 Books 6 Ways A230", 2),
Q("First letter arrangement puzzles: number of arrangements of letters A,B (AB, BA):", ["2", "1", "4", "3"], 0, "2! = 2.", "Reasoning (বুদ্ধিমত্তা)", "Arrange AB Two Ways A230", 1),
Q("In QUEUE word, repeated letter is:", ["U and E repeat pattern (U×2, E×2)", "Only Q", "Only one unique all", "Only 3 letters"], 0, "QUEUE has double U and E.", "Reasoning (বুদ্ধিমত্তা)", "Queue Repeated U E A230", 2),
Q("Synonym of 'Wealthy':", ["Affluent", "Poor", "Needy", "Empty"], 0, "Affluent means rich.", "English", "Synonym Wealthy Affluent A230", 1),
Q("Synonym of 'Difficult':", ["Hard", "Easy", "Soft only touch", "Simple"], 0, "Hard task synonym.", "English", "Synonym Difficult Hard A230", 1),
Q("Synonym of 'Famous':", ["Renowned", "Unknown", "Hidden", "Ordinary only common opposite peak"], 0, "Renowned = well known.", "English", "Synonym Famous Renowned A230", 1),
Q("Cooch Behar district is famous for (royal palace):", ["Cooch Behar Palace (Rajbari)", "Only tea port", "Only beach", "Only steel"], 0, "Italian-style palace of Koch kings.", "West Bengal (পশ্চিমবঙ্গ)", "Cooch Behar Palace Rajbari A230", 1),
Q("Cooch Behar's historic kingdom was ruled by:", ["Koch dynasty", "Only Nawabs Murshid", "Only Guptas", "Only British direct always"], 0, "Koch kings built Cooch Behar state.", "West Bengal (পশ্চিমবঙ্গ)", "Koch Dynasty Cooch Behar A230", 2),
Q("Rasikbil & Baneswar (Shiva temple tortoise pond) side in:", ["Cooch Behar", "Jalpaiguri Gorumara", "Malda", "Bankura"], 0, "Cooch Behar's nature-temple points.", "West Bengal (পশ্চিমবঙ্গ)", "Rasikbil Baneswar Cooch A230", 2),
Q("Third Anglo-Maratha War ended Maratha power in (1818):", ["1818, Peshwa rule ended", "Only 1761 Panipat Afghan war event before decline factor not British end", "Only 1857", "Only 1680 Shivaji death"], 0, "1818 closed Maratha confederacy.", "History (ভারতের ইতিহাস)", "Maratha End 1818 British A230", 2),
Q("Peshwa Bajirao I is remembered as (greatest Peshwa expansion):", ["Maratha expansion northwards", "Only poet", "Only Mughal emperor Delhi throne own claim peshwa minister role", "Only British ally founder"], 0, "Bajirao carried Marathas to Delhi gates.", "History (ভারতের ইতিহাস)", "Bajirao I Expansion North A230", 2),
Q("Battle of Bhima Koregaon / Maratha decline factors include (internal division major):", ["Internal conflicts among Maratha chiefs", "Only British ships alone simplified factors", "Only famine one", "Only Maratha no army myth"], 0, "Division weakened confederacy.", "History (ভারতের ইতিহাস)", "Maratha Decline Internal Division A230", 3),
Q("Writ Habeas Corpus means:", ["Produce the person (release illegal detention)", "Only stop lower court prohibition", "Only command duty mandamus", "Only transfer case certiorari"], 0, "Court frees unlawfully held person.", "Polity (সংবিধান)", "Habeas Corpus Produce Person A230", 1),
Q("Writ Mandamus means:", ["Command to do public duty", "Only body produce", "Only stop trial", "Only cancel order quashing certiorari near"], 0, "Mandamus orders duty performance.", "Polity (সংবিধান)", "Mandamus Command Duty A230", 2),
Q("Writ Prohibition is issued to:", ["Stop lower court exceeding jurisdiction", "Only jail release", "Only officer duty positive", "Only election"], 0, "Higher court prohibits lower excess.", "Polity (সংবিধান)", "Prohibition Stop Lower Court A230", 2),
Q("Human heart has chambers:", ["4", "2 fish", "3 frog/amphibian", "1"], 0, "Two atria + two ventricles.", "Science (বিজ্ঞান)", "Heart Four Chambers A230", 1),
Q("Heart's natural pacemaker:", ["SA node", "Only AV valve", "Only aorta arch", "Only lungs"], 0, "SA node starts heartbeat.", "Science (বিজ্ঞান)", "SA Node Pacemaker Heart A230", 2),
Q("Valve between left atrium & ventricle (mitral/bicuspid):", ["Mitral (bicuspid) valve", "Tricuspid right side", "Only aortic exit", "Only pulmonary exit"], 0, "Left side valve is bicuspid.", "Science (বিজ্ঞান)", "Mitral Bicuspid Left Valve A230", 3),
Q("Kaziranga National Park (one-horned rhino) state:", ["Assam", "WB Jaldapara also rhino second home confusion Kaziranga Assam key", "Only Odisha", "Only MP Kanha tiger"], 0, "Kaziranga is Assam's rhino world.", "General Knowledge", "Kaziranga Rhino Assam A230", 1),
Q("Jim Corbett National Park is India's (first national park 1936) in:", ["Uttarakhand", "Only MP first by area logic Corbett oldest Uttarakhand", "Only Assam", "Only Rajasthan desert"], 0, "Corbett: first NP, 1936.", "General Knowledge", "Jim Corbett First Park Uttarakhand A230", 2),
Q("Gir National Park (Asiatic lions) state:", ["Gujarat", "Only MP", "Only Rajasthan", "Only Maharashtra Tadoba tiger"], 0, "Gir is the lion's only wild home.", "General Knowledge", "Gir Lions Gujarat A230", 1),
Q("Erikson's theory covers (psychosocial stages across lifespan):", ["Psychosocial development (trust vs mistrust etc)", "Only moral Dilemma Kohlberg", "Only cognitive jars Piaget", "Only psychosexual Freud id stages cousin both Erik psychosocial"], 0, "Erikson mapped eight life stages.", "Pedagogy (शिक्षাশাস্ত्र)", "Erikson Psychosocial Lifespan A230", 1),
Q("Trust vs Mistrust is Erikson's stage for:", ["Infancy (first year)", "Only teens identity famous", "Only old age integrity", "Only school industry"], 0, "Babies learn world is safe.", "Pedagogy (शिक्षাশাস্ত्र)", "Trust Mistrust Infancy Erikson A230", 2),
Q("Excel data validation can:", ["Restrict what can be typed in a cell (list/range)", "Only delete sheet", "Only print", "Only hack"], 0, "Validation prevents wrong entries.", "Computer & ICT", "Data Validation Restrict Cell A230", 2),
Q("Average remains same when (new member = average joins group): joining member value equals:", ["Existing average", "Zero", "Double average", "Sum"], 0, "Equal entrant does not move mean.", "Maths", "Joining Member Equals Average B230", 2),

Q("Average of 5 numbers is 20; if one 30 removed, thinking starts with total:", ["100 total first", "20 always remain myth changed group", "50", "4 only"], 0, "Totals unlock average puzzles.", "Maths", "Average Total 100 First B230", 1),

Q("Runs average: 10 matches avg 50; total runs:", ["500", "50", "60 overs confusion", "5"], 0, "Average × matches.", "Maths", "Cricket Avg Total Runs 500 B230", 1),

Q("Arrangements of word 'CAT' (all different letters):", ["6", "3", "1", "9"], 0, "3! arrangements.", "Reasoning (বুদ্ধিমত্তা)", "CAT Arrangements 6 B230", 1),

Q("Circular arrangement 4 people (fix one, (4-1)!):", ["6", "24 linear", "4", "16"], 0, "Circle removes rotations.", "Reasoning (বুদ্ধিমত্তা)", "Circle Arrange 4 is 6 B230", 3),

Q("If letters of EXAM rearranged question asks 'how many begin with E' start fix E, remaining 3!:", ["6", "24 total", "1", "12"], 0, "Fix first, arrange rest.", "Reasoning (বুদ্ধিমত্তা)", "Begin With E Arrangements 6 B230", 3),

Q("Synonym of 'Quick':", ["Rapid", "Slow", "Lazy", "Late"], 0, "Rapid pace.", "English", "Synonym Quick Rapid B230", 1),

Q("Synonym of 'Silent':", ["Quiet", "Loud stage", "Noisy class", "Angry voice"], 0, "Quiet room.", "English", "Synonym Silent Quiet B230", 1),

Q("'A ___ of bees' collective (swarm):", ["swarm", "herd", "pack wolves", "flock sheep birds"], 0, "Swarm of bees.", "English", "Collective Swarm Bees B230", 1),

Q("Madan Mohan temple & Rasmancha city-of district anchor Cooch? Baneswar Shiva temple district:", ["Cooch Behar", "Nadia Mayapur", "Birbhum Tarapith", "Jalpaiguri"], 0, "Baneswar in Cooch Behar.", "West Bengal (পশ্চিমবঙ্গ)", "Baneswar Cooch Shiva B230", 1),

Q("Cooch Behar merged with India/WB as district (1950 merger princely state):", ["1950 (merged into West Bengal)", "Only 1947 lapse automatic distinction merger agreement 1949 effective 1950 WB district", "Only 1971", "Only 2000"], 0, "Princely Cooch Behar joined WB 1950.", "West Bengal (পশ্চিমবঙ্গ)", "Cooch Behar Merger 1950 B230", 3),

Q("Torsa river flows through (Cooch plains):", ["Cooch Behar", "Only Kolkata", "Only Darjeeling ridge source Bhutan hills river enters Cooch plains key", "Only Bankura"], 0, "Torsa waters Cooch Behar.", "West Bengal (পশ্চিমবঙ্গ)", "Torsa River Cooch B230", 2),

Q("Ahilyabai Holkar (Maratha queen of Indore) famed for:", ["Just rule & temples/public works", "Only war loot", "Only Mughal court", "Only British pension"], 0, "Devi Ahilya rebuilt Kashi Vishwanath ghats era.", "History (ভারতের ইতihাস)", "Ahilyabai Holkar Just Rule B230", 2),

Q("Maratha 'Chauth' was:", ["Tax (¼ revenue) collected from neighbouring territories", "Only marriage custom", "Only fort name", "Only navy ship"], 0, "Chauth = one-fourth levy.", "History (ভারতের ইতihাস)", "Chauth Maratha Tax Quarter B230", 2),

Q("Sardeshmukhi over chauth additional (10% claim as deshmukh):", ["Additional 10% levy", "Only 50% half", "Only land gift free", "Only port tax Portuguese"], 0, "Maratha fiscal claims pair.", "History (ভারতের ইতihাস)", "Sardeshmukhi Ten Percent B230", 3),

Q("Writ Quo Warranto asks:", ["By what Authority you hold public office", "Only release body", "Only do duty", "Only stop court"], 0, "Challenges illegal office-holding.", "Polity (সংবিধান)", "Quo Warranto Authority Office B230", 2),

Q("Writ Certiorari does:", ["Quashes order of lower court/tribunal", "Only commands start duty mandamus forward certiorari backward cancel", "Only jail", "Only election recount booth"], 0, "Higher court cancels bad orders.", "Polity (সংবিধান)", "Certiorari Quashes Lower Order B230", 3),

Q("Writs can be issued by SC under (32) and HC under:", ["226", "Only 32 HC copy mistaken HC is 226 wider", "Only 136", "Only 368"], 0, "HC writ power Article 226 (wider).", "Polity (সংবিধান)", "HC Writs Article 226 B230", 1),

Q("Pulmonary artery is unusual because it carries:", ["Deoxygenated blood (artery to lungs)", "Only pure blood all arteries rule exception exam", "Only veins impure rule pair pulmonary vein oxygenated exception", "Only lymph"], 0, "Pulmonary pair reverses colour logic.", "Science (বিজ্ঞান)", "Pulmonary Artery Impure Blood B230", 3),

Q("Aorta is body's:", ["Largest artery", "Only vein legs", "Only heart chamber", "Only lung tube"], 0, "Aorta distributes blood from heart.", "Science (বিজ্ঞান)", "Aorta Largest Artery B230", 1),

Q("Blood pressure normal textbook value (120/80 mmHg): systolic number is:", ["120 (upper)", "80 upper swap lower diastolic", "200 sum", "40 diff only pulse pressure"], 0, "120/80 healthy anchor.", "Science (বিজ্ঞান)", "BP 120 Systolic Upper B230", 2),

Q("Periyar National Park (elephant/tiger) state:", ["Kerala", "Only TN Mudumalai neighbour Western ghats chain Periyar Kerala", "Only Karnataka Bandipur", "Only AP"], 0, "Periyar in Kerala hills.", "General Knowledge", "Periyar Park Kerala B230", 1),

Q("Bandipur & Nagarhole parks are in:", ["Karnataka", "Only Kerala Periyar", "Only TN", "Only Goa Mollem"], 0, "Karnataka's tiger forests.", "General Knowledge", "Bandipur Nagarhole Karnataka B230", 1),

Q("Ranthambore (fort tiger) state:", ["Rajasthan", "Only MP Kanha", "Only Gujarat Gir lions", "Only UK Corbett"], 0, "Tigers roam Ranthambore fort ruins.", "General Knowledge", "Ranthambore Rajasthan Tiger B230", 1),

Q("Identity vs Role Confusion is Erikson's stage for:", ["Adolescents (teen identity)", "Only babies trust", "Only adults intimacy next", "Only old"], 0, "Teens ask 'Who am I?'", "Pedagogy (शिक्षাশাস্ত्र)", "Erikson Identity Adolescents B230", 2),

Q("Industry vs Inferiority stage age group (school children competence):", ["School-age (6–12 approx)", "Only infants", "Only teens", "Only elderly"], 0, "School success builds industry.", "Pedagogy (शिक्षাশাস্ত्र)", "Industry Inferiority School Age B230", 2),

Q("Excel filter does:", ["Show rows matching criteria (hide others temporarily)", "Only delete rows permanent sort confusion filter hides", "Only sum", "Only chart"], 0, "Filters focus data view.", "Computer & ICT", "Excel Filter Show Matching B230", 1),

Q("WTO full form & role (world trade rules body, 1995):", ["World Trade Organization (sets trade rules)", "Only World Tourism Org UNWTO initials trap", "Only World Teachers Org", "Only WB Trade Office"], 0, "WTO replaced GATT in 1995.", "Economy (অর্থনীতি)", "WTO World Trade 1995 B230", 2),

Q("GATT was WTO's (predecessor agreement trade):", ["Predecessor (GATT 1948→WTO 1995)", "Only child scheme 2020", "Only bank IMF cousin", "Only food FAO"], 0, "GATT grew into WTO.", "Economy (অর্থনীতি)", "GATT Predecessor WTO B230", 3),

Q("সত্যজিৎ রায়ের লেখা গোয়েন্দা চরিত্র:", ["ফেলুদা (প্রদোষ চন্দ্র মিত্র)", "ব্যোমকেশ শরদিন্দু", "কিরীটী নৃপেন", "টেনিদা নারায়ণ"], 0, "ফেলুদা সত্যজিতের সৃষ্টি।", "Bengali (বাংলা)", "Satyajit Feluda Srishti B230", 1),

Q("সত্যজিতের 'প্রোফেসর শঙ্কু' কোন ধারার চরিত্র?", ["বৈজ্ঞানিক/কল্পবিজ্ঞান", "শুধু ভূত", "শুধু ইতিহাস রাজা", "শুধু প্রেম"], 0, "শঙ্কু বিজ্ঞানী-আবিষ্কারক।", "Bengali (বাংলা)", "Satyajit Professor Shanku Bigyan B230", 1),

Q("সত্যজিৎ রায়ের ছোটগল্প পত্রিকা/শিশু পত্রিকা পুনঃপ্রকাশ (সন্দেশ সম্পাদনা):", ["সন্দেশ পত্রিকা সম্পাদনা করেন", "শুধু দেশ পত্রিকা আনন্দ", "শুধু কৃত্তিবাস", "শুধু শুকতারা প্রতিদ্বন্দ্বী উভয় শিশু পত্রিকা সন্দেশ তাঁর পারিবারিক"], 0, "সন্দেশ সত্যজিতের প্রাণের পত্রিকা।", "Bengali (বাংলা)", "Satyajit Sandesh Patrika B230", 2),

Q("महादेवी वर्मा के गद्य 'शृंखला की कड़ियाँ' विषय:", ["नारी जीवन व समाज चिंतन", "केवल युद्ध", "केवल प्रकृति कविता छाया गद्य में समाज", "केवल आत्मकथा खंड"], 0, "महादेवी का गद्य भी तेज है।", "Hindi / हिन्दी", "Mahadevi Shrinkhala Kadiyan B230", 2),

Q("महादेवी की 'नीरजा/नीहार' काव्य धारा छायावाद में (वेदना/रहस्य):", ["छायावादी वेदना-रहस्य भाव", "केवल वीर रस भूषण", "केवल हास्य", "केवल रीति श्रृंगार"], 0, "महादेवी छायावाद की आत्मा हैं।", "Hindi / हिन्दी", "Mahadevi Neerja Chhayavad Vedona B230", 2),

Q("महादेवी को किस उपनाम से पुकारा (आधुनिक मीरा)?", ["आधुनिक मीरा", "केवल सरस्वती पदवी अन्य कवि", "केवल झाँसी", "केवल वाणी"], 0, "महादेवी आधुनिक मीरा कहलाईं।", "Hindi / हिन्दी", "Mahadevi Adhunik Mira B230", 1),

Q("Average speed of round trip same road 30 out 60 return (harmonic):", ["40", "45 average", "90", "20"], 0, "2×30×60/90 = 40.", "Maths", "Round Trip Avg 40 Final230", 2),

Q("Arrange letters in 'BANK' begin with B fixed rest 3!:", ["6", "24 all", "4", "12"], 0, "Fix B, shuffle ANK.", "Reasoning (বুদ্ধিমত্তা)", "Bank Begin B Six Final230", 2),

Q("'A ___ of ships' (fleet):", ["fleet", "herd", "swarm bees", "bunch keys"], 0, "Fleet of ships.", "English", "Fleet Of Ships Collective Final230", 1),

Q("Gosanimari & Dinhata side of:", ["Cooch Behar", "Jalpaiguri", "Malda", "Darjeeling"], 0, "Old Koch capital side, Cooch Behar.", "West Bengal (পশ্চিমবঙ্গ)", "Gosanimari Dinhata Cooch Final230", 1),

Q("Shivaji's council Ashta Pradhan had (eight ministers): Ashta means:", ["Eight", "Only one peshwa chief list", "Only four", "Only sixteen"], 0, "Ashta Pradhan = council of eight.", "History (ভারতের ইতihাস)", "Ashta Pradhan Eight Ministers Final230", 2),

Q("Five writ types count in Indian constitution remedies:", ["Five writs", "Only 2 SC HC", "Only 32 total articles illusion", "Only 7"], 0, "Habeas, Mandamus, Prohibition, Quo, Certiorari.", "Polity (সংবিধান)", "Five Writs Count Final230", 1),

Q("Left ventricle wall thickest because pumps:", ["Blood to whole body", "Only lungs right ventricle short", "Only itself heart muscle coronary small", "Only collects impure atrium"], 0, "Body circuit needs pressure.", "Science (বিজ্ঞান)", "Left Ventricle Thickest Body Final230", 2),

Q("Sunderbans National Park is UNESCO & tiger reserve in:", ["West Bengal", "Only Assam Kaziranga", "Only Odisha Bhitarkanika croc", "Only Kerala"], 0, "Sundarbans mangrove tiger land WB.", "General Knowledge", "Sunderbans Park WB UNESCO Final230", 1),

Q("Generativity vs stagnation is Erikson stage of:", ["Middle adulthood (care for next generation)", "Only teens identity", "Only old integrity", "Only play age initiative"], 0, "Middle age gives back.", "Pedagogy (शिक्षাশাস্ত्र)", "Generativity Middle Adult Erikson Final230", 3),

Q("Excel sorting ascending marks will:", ["Arrange low to high (rank reverse view useful)", "Only hide", "Only delete low", "Only chart"], 0, "Sort reveals topper at bottom—use descending for rank first.", "Computer & ICT", "Excel Sort Ascending Marks Final230", 1),

Q("IMF mainly deals with (global monetary stability/loans to nations):", ["International monetary cooperation", "Only world trade rules WTO", "Only health WHO", "Only food"], 0, "IMF watches money world.", "Economy (অর্থনীতি)", "IMF Monetary Cooperation Final230", 2),

Q("সত্যজিৎ রায়ের বাবা (সুকুমার রায় আবোল তাবোল):", ["সুকুমার রায়", "শুধু উপেন্দ্রকিশোর দাদু সন্দেশ founder পিতা সুকুমার", "শুধু রবীন্দ্রনাথ", "শুধু Satyajit নিজে শিশু লেখক বংশ"], 0, "সুকুমার সত্যজিতের পিতা।", "Bengali (বাংলা)", "Satyajit Pita Sukumar Ray Final230", 2),

Q("महादेवी का गद्य 'अतीत के चलचित्र' किस विधा का है (रेखाचित्र/संस्मरण)?", ["रेखाचित्र-संस्मरण", "केवल उपन्यास", "केवल नाटक", "केवल कविता"], 0, "महादेवी के रेखाचित्र प्रसिद्ध हैं।", "Hindi / हिन्दी", "Mahadevi Ateet Chalchitra Rekha Final230", 3),

Q("GPA style step: individual subject toppers board tactic: Apexia mock score jump strategy weakest-first:", ["Fix weakest subject first for fastest jump", "Only strongest polish ego", "Only new books", "Only ignore weak"], 0, "Weak areas give biggest gains.", "Maths", "Weakest First Score Jump Top230b", 1),

Q("If average of 3 is 15 & two are 10, 20 third:", ["15", "30 sum lite", "45 total look", "5"], 0, "Total 45 minus 30.", "Maths", "Third Number Avg 15 Top230b", 1),

Q("Arrangement with repetition: 2-letter codes from A/B (AA AB BA BB):", ["4", "2", "3", "8 cube"], 0, "2×2 with repetition.", "Reasoning (বুদ্ধিমত্তা)", "Two Letter Codes Repetition Top230b", 2),

Q("Circular 5 friends rotations counted same: fix one rest (4!):", ["24", "120 linear 5!", "5", "20"], 0, "Circle formula (n−1)!.", "Reasoning (বুদ্ধিমত্তা)", "Circle Five 24 Ways Top230b", 2),

Q("Odd synonym choice: Choose synonym of 'Angry':", ["Furious", "Calm lake", "Happy", "Kind"], 0, "Furious: extreme anger.", "English", "Synonym Angry Furious Top230b", 1),

Q("'A ___ of wolves' (pack):", ["pack", "flock", "herd", "swarm"], 0, "Pack of wolves.", "English", "Pack Wolves Collective Top230b", 1),

Q("Cooch's Madan Mohan Bari & sagar dighi town identity district:", ["Cooch Behar town", "Alipurduar", "Jalpaiguri Siliguri", "Malda"], 0, "Royal town Cooch Behar.", "West Bengal (পশ্চিমবঙ্গ)", "Madan Mohan Cooch Town Top230b", 1),

Q("Jalpaiguri-Cooch rail/Dooars: Mekhliganj & Mathabhanga side is:", ["Cooch Behar", "Jalpaiguri Baikunth", "Alipurduar Buxa", "Darjeeling"], 0, "Mathabhanga in Cooch Behar.", "West Bengal (পশ্চিমবঙ্গ)", "Mathabhanga Mekhliganj Cooch Top230b", 1),

Q("Rani Lakshmibai's Maratha link (Jhansi Maratha fort under Peshwa history): Jhansi queen fought in:", ["1857 Revolt", "Only 1818 Maratha end", "Only 1757", "Only 1942"], 0, "Jhansi Rani icon of 1857.", "History (ভারতের ইতihাস)", "Rani Jhansi 1857 Link Top230b", 2),

Q("Tatya Tope was associate of (1857 Nana Saheb/Rani side):", ["1857 revolt leaders circle", "Only 1905 swadeshi", "Only INA", "Only Mughal Akbar"], 0, "Tatya Tope: guerrilla hero 1857.", "History (ভারতের ইতihাস)", "Tatya Tope 1857 Leaders Top230b", 2),

Q("All five writs issued under HC 226 for FR & 'for any other purpose' makes HC power:", ["Wider than SC 32 in purpose", "Only narrower no FR myth 226 also FR plus other", "Only same text", "Only state tax"], 0, "226 wider wording.", "Polity (সংবিধান)", "226 Wider Than 32 Purpose Top230b", 3),

Q("PIL is exception to (locus standi rule relaxed): PIL relaxed:", ["Who can approach court (any public-spirited person)", "Only fees rich", "Only evidence rules crime", "Only voting age"], 0, "PIL opened court doors.", "Polity (সংবিধান)", "PIL Locus Relaxed Public Top230b", 2),

Q("Septum of heart separates:", ["Left & right sides of heart", "Only lungs chest", "Only brain lobes corpus highway", "Only stomach"], 0, "Wall prevents mixing blood sides.", "Science (বিজ্ঞান)", "Septum Heart Separates Sides Top230b", 2),

Q("Capillaries are (thinnest blood vessels exchange site):", ["Thinnest vessels where exchange happens", "Only biggest aorta", "Only heart valves", "Only bone tubes"], 0, "Exchange at capillary beds.", "Science (বিজ্ঞান)", "Capillaries Thinnest Exchange Top230b", 1),

Q("Chilika lake & birds: Keoladeo Ghana bird park state (Bharatpur):", ["Rajasthan", "Only Odisha Chilika lagoon state", "Only WB Kulik", "Only Assam"], 0, "Bharatpur birds Rajasthan.", "General Knowledge", "Keoladeo Bharatpur Rajasthan Top230b", 1),

Q("Mudumalai tiger/biosphere state:", ["Tamil Nadu", "Only Kerala Periyar", "Only Karnataka Bandipur joins Nilgiri complex three states each park own", "Only AP"], 0, "Nilgiri biosphere TN side.", "General Knowledge", "Mudumalai Tamil Nadu Top230b", 2),

Q("Ego integrity vs despair final Erikson stage (old age review):", ["Old age looks back (integrity)", "Only baby trust", "Only teen", "Only play"], 0, "Life review stage.", "Pedagogy (शिक्षাশাস্ত्र)", "Integrity Old Age Erikson Top230b", 2),

Q("Excel freeze top row shortcut concept used for (students marks sheet long lists):", ["Keep headings visible", "Only delete weak rows", "Only print money", "Only speed internet"], 0, "Already in your Excel toolkit.", "Computer & ICT", "Freeze Top Row Headings Top230b", 1),

Q("World Bank mainly gives (development loans to countries):", ["Long-term development finance", "Only personal home loans citizens", "Only cricket funds", "Only army"], 0, "IBRD/IDA lend for development.", "Economy (অর্থনীতি)", "World Bank Development Loans Top230b", 1),

Q("SDR of IMF is called (paper gold reserve asset):", ["Special Drawing Rights", "Only State Dev Rupees India", "Only Swiss Dollar", "Only Solar"], 0, "IMF reserve asset nickname.", "Economy (অর্থনীতি)", "SDR Special Drawing Rights Top230b", 3),

Q("সত্যজিতের গল্প 'অপদার্থ/অনাথবাবুর ভয়' ভূতের ধাঁচ: শিশু সাহিত্যে তাঁর পত্রিকা বংশ সন্দেশ প্রতিষ্ঠাতা:", ["উপেন্দ্রকিশোর রায়চৌধুরী (ঠাকুরদা)", "শুধু সুকুমার পিতা second gen", "শুধু সত্যজিৎ নিজেই প্রতিষ্ঠাতা 1913 তিনি শিশু তখন impossible", "শুধু রবীন্দ্র"], 0, "সন্দেশ উপেন্দ্রকিশোরের সৃষ্টি ১৯১৩।", "Bengali (বাংলা)", "Satyajit Sandesh Upendra Top230b", 2),

Q("সত্যজিতের 'ফটিকচাঁদ' উপন্যাস চলচ্চিত্রায়িত কিশোর গল্প হলেও মূলত:", ["কিশোর উপন্যাস", "শুধু গোয়েন্দা ফেলুদা ছোটগল্প", "শুধু ভূত", "শুধু ইতিহাস"], 0, "ফটিকচাঁদ কিশোর প্রিয়।", "Bengali (বাংলা)", "Satyajit Fatikchand Kishore Top230b", 2),

Q("Mahadevi की कहानी/रेखाचित्र 'गौरा' गाय पर आधारित किस विधा-भाव को दर्शाता है?", ["पशु-प्रेम रेखाचित्र", "केवल युद्ध वीर", "केवल राजनामा", "केवल व्याकरण"], 0, "गौरा महादेवी का प्रिय रेखाचित्र है।", "Hindi / हिन्दी", "Mahadevi Gaura Gay Rekha Top230b", 3),

Q("Mahadevi वर्मा पद्म भूषण व ज्ञानपीठ दोनों से सम्मानित हैं—ज्ञानपीठ वर्ष (1982):", ["1982", "केवल 1956 अकादेमी", "केवल 2010", "केवल 1936"], 0, "1982 में महादेवी को ज्ञानपीठ मिला।", "Hindi / हिन्दी", "Mahadevi Jnanpith 1982 Top230b", 3),

Q("Age average: class 20 avg 15 total age:", ["300", "35", "15", "200"], 0, "Multiply both.", "Maths", "Class Avg Age Total Top230c", 1),

Q("Arranging 'APEXIA' letters distinct count starts concept (all different except A repeats—word has A twice): total distinct arrangements formula:", ["6!/2! = 360", "Only 720 all distinct trap A repeat", "Only 120", "Only 6"], 0, "Divide for repeated A.", "Reasoning (বুদ্ধিমত্তা)", "Apexia Arrangements 360 Top230c", 3),

Q("Choose synonym 'Begin a journey (set out)' phrase:", ["set out", "only give up", "only break down machine", "only put off postpone"], 0, "Set out: start journey.", "English", "Set Out Journey Synonym Top230c", 1),

Q("Sitai & Sitalkuchi side district border Bangladesh:", ["Cooch Behar", "Jalpaiguri", "Alipurduar", "Malda"], 0, "Sitalkuchi in Cooch Behar.", "West Bengal (পশ্চিমবঙ্গ)", "Sitalkuchi Sitai Cooch Top230c", 1),

Q("Nana Saheb in 1857 was linked city (Kanpur):", ["Kanpur", "Only Jhansi Rani", "Only Delhi Bahadur Shah", "Only Lucknow Begum"], 0, "Kanpur rose under Nana Saheb.", "History (ভারতের ইতihাস)", "Nana Saheb Kanpur 1857 Top230c", 1),

];
