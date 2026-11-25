import type { BankQ } from "./questionbank";
function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original", sourceType: "ORIGINAL", difficulty };
}

export const batch217Questions: BankQ[] = [
Q("Ratio 3:5, sum 40: larger part:", ["25", "15", "24", "8"], 0, "5 parts of 8 = 25.", "Maths", "Ratio 3to5 Sum40 Larger A218", 1),
Q("If A:B=2:3 and B:C=4:5, A:C:", ["8:15", "2:5", "6:9", "5:8"], 0, "Make B common (12): 8:12:15.", "Maths", "Ratio ABC Chain 8to15 A218", 2),
Q("Divide ₹900 in 1:2:3: middle share:", ["₹300", "₹150", "₹450", "₹600"], 0, "2 of 6 parts = 300.", "Maths", "Divide 900 Middle 300 A218", 1),
Q("Next in series 2, 6, 12, 20, 30, __:", ["42", "40", "36", "44"], 0, "Gaps 4,6,8,10,12.", "Reasoning (বুদ্ধিমত্তা)", "Series Gaps Even 42 A218", 1),
Q("Odd one out: Apple, Mango, Banana, Potato:", ["Potato", "Apple", "Mango", "Banana"], 0, "Potato is a vegetable (underground stem).", "Reasoning (বুদ্ধিমত্তা)", "Odd Potato Vegetable A218", 1),
Q("If BOOK = 43 (letter positions sum 2+15+15+11), PEN =:", ["35", "30", "27", "40"], 0, "16+5+14 = 35.", "Reasoning (বুদ্ধিমত্তা)", "Code PEN Sum 35 A218", 2),
Q("Synonym of 'Brave':", ["Valiant", "Timid", "Weak", "Dull"], 0, "Valiant means brave.", "English", "Synonym Brave Valiant A218", 1),
Q("Antonym of 'Ancient':", ["Modern", "Old", "Antique", "Primeval"], 0, "Modern opposes ancient.", "English", "Antonym Ancient Modern A218", 1),
Q("'A blessing in ___' (hidden good):", ["disguise", "disaster", "danger", "delay"], 0, "Fixed English idiom.", "English", "Blessing In Disguise A218", 1),
Q("Howrah district HQ and twin city of Kolkata across Hooghly:", ["Howrah city", "Barrackpore", "Serampore", "Chandannagar"], 0, "Howrah faces Kolkata across the river.", "West Bengal (পশ্চিমবঙ্গ)", "Howrah Twin City Kolkata A218", 1),
Q("Howrah's famous botanical garden (Great Banyan) at:", ["Shibpur", "Bally", "Liluah", "Uluberia"], 0, "AJC Bose Botanical Garden is at Shibpur, Howrah.", "West Bengal (পশ্চিমবঙ্গ)", "Shibpur Botanical Great Banyan A218", 1),
Q("Belur Math, HQ of Ramakrishna Mission, is in:", ["Howrah district", "Kolkata district", "North 24 Parganas", "Hooghly district"], 0, "Belur Math stands in Howrah.", "West Bengal (পশ্চিমবঙ্গ)", "Belur Math Howrah A218", 1),
Q("Delhi Sultanate was founded by:", ["Qutb-ud-din Aibak", "Iltutmish", "Balban", "Alauddin Khalji"], 0, "Aibak founded the Sultanate in 1206.", "History (ভারতের ইতিহাস)", "Aibak Founded Sultanate 1206 A218", 1),
Q("Qutb Minar's construction was completed mainly under:", ["Iltutmish", "Aibak only", "Firoz Tughlaq", "Babur"], 0, "Iltutmish completed the Qutb Minar.", "History (ভারতের ইতিহাস)", "Qutb Minar Iltutmish Completed A218", 2),
Q("Balban's court policy stressed (king divine, strict discipline):", ["Theory of kingship & blood-iron rule", "Total democracy", "Free trade only", "No army"], 0, "Balban ruled with awe and firmness.", "History (ভারতের ইতihাস)", "Balban Kingship Blood Iron A218", 2),
Q("President of India can grant pardon under Article:", ["72", "161 Governor pair", "32", "356"], 0, "Art 72 gives presidential pardon power.", "Polity (সংবিধান)", "President Pardon Article 72 A218", 1),
Q("Money Bill can be introduced only in:", ["Lok Sabha", "Rajya Sabha", "Both simultaneously", "State Assembly"], 0, "Money Bills originate in Lok Sabha.", "Polity (সংবিধান)", "Money Bill Only Lok Sabha A218", 1),
Q("President's Rule in a state is under Article:", ["356", "352 war emergency", "360 finance", "368"], 0, "Art 356 covers state emergency.", "Polity (সংবিধান)", "President Rule Article 356 A218", 1),
Q("Two bulbs in series: if one fuses, the other:", ["Also goes off (circuit breaks)", "Glows brighter", "No change", "Explodes"], 0, "Series is a single path.", "Science (বিজ্ঞান)", "Series Bulb Fuse Both Off A218", 1),
Q("Unit of electrical resistance:", ["Ohm", "Volt", "Ampere", "Watt"], 0, "Resistance is measured in ohms.", "Science (বিজ্ঞান)", "Resistance Unit Ohm A218", 1),
Q("Fuse wire is made of alloy with:", ["Low melting point", "High melting point", "No metal", "Only copper thick"], 0, "Fuse melts first to protect the circuit.", "Science (বিজ্ঞান)", "Fuse Low Melting Point A218", 1),
Q("India's men's hockey Olympic golds total (1928–1980 era):", ["8 golds", "3 golds", "1 gold", "12 golds"], 0, "India won 8 Olympic hockey golds.", "General Knowledge", "India Hockey 8 Olympic Golds A218", 1),
Q("Dhyan Chand is called the (hockey):", ["Wizard of Hockey", "Wall", "Flying Sikh", "Little Master"], 0, "Major Dhyan Chand was the hockey wizard.", "General Knowledge", "Dhyan Chand Hockey Wizard A218", 1),
Q("First Asian Games (1951) were held at:", ["New Delhi", "Tokyo", "Bangkok", "Jakarta"], 0, "Delhi hosted the first Asiad.", "General Knowledge", "First Asian Games Delhi 1951 A218", 2),
Q("Vygotsky's ZPD means:", ["Zone of Proximal Development (can do with help)", "Zero Practice Day", "Zone of Pure Difficulty", "Zonal Primary Division"], 0, "ZPD = gap between solo and guided ability.", "Pedagogy (शिक्षाशास्त्र)", "Vygotsky ZPD Guided Help A218", 2),
Q("Scaffolding in teaching means:", ["Temporary support removed as learner gains skill", "Permanent crutch forever", "Only exam cheating help", "Building paint"], 0, "Support fades as mastery grows.", "Pedagogy (शिक्षাশাস্ত्र)", "Scaffolding Temporary Support A218", 1),
Q("In MS Word, a table's intersection of row & column is:", ["Cell", "Field only database", "Slide", "Chart"], 0, "Each box in a table is a cell.", "Computer & ICT", "Word Table Cell A218", 1),
Q("Ratio of boys:girls 4:3 in class of 35: girls:", ["15", "20", "12", "21"], 0, "3 of 7 parts = 15.", "Maths", "Boys Girls 4to3 Girls15 B218", 1),

Q("Fourth proportional to 4, 8, 12 (4:8::12:x):", ["24", "16", "20", "10"], 0, "x = 8×12/4.", "Maths", "Fourth Proportional 24 B218", 2),

Q("Duplicate ratio shortcut: if a:b = 3:4, (a+b):b:", ["7:4", "3:7", "4:7", "1:4"], 0, "Add parts directly.", "Maths", "Ratio AplusB To B 7to4 B218", 1),

Q("Series: 5, 10, 20, 40, __:", ["80", "60", "50", "45"], 0, "Doubles each step.", "Reasoning (বুদ্ধিমত্তা)", "Series Double 80 B218", 1),

Q("Coding: if CAT=3120 by positions, DOG positions joined:", ["4157", "3 only count", "2616 sum", "7154 reverse"], 0, "D4 O15 G7 concatenated style.", "Reasoning (বুদ্ধিমত্তা)", "Code DOG Positions B218", 2),

Q("Odd one: 121, 144, 169, 190:", ["190", "121", "144", "169"], 0, "190 is not a perfect square.", "Reasoning (বুদ্ধিমত্তা)", "Odd 190 Not Square B218", 1),

Q("Synonym of 'Happy':", ["Joyful", "Gloomy", "Angry", "Tired"], 0, "Joyful means happy.", "English", "Synonym Happy Joyful B218", 1),

Q("'Cut ___ the burden' phrasal (reduce): 'cut down':", ["cut down", "cut up chop injury", "cut in queue", "cut off supply stop"], 0, "Cut down = reduce.", "English", "Cut Down Reduce Phrase B218", 1),

Q("Plural of 'child':", ["children", "childs", "childes", "childrens"], 0, "Irregular plural.", "English", "Plural Children Irregular B218", 1),

Q("Saraighat? Howrah station is one of India's (busiest/oldest rail terminals, 1854 line to Hooghly):", ["Among oldest & busiest terminals", "Newest airport station", "Only tram depot", "Only goods shed"], 0, "Howrah station began 1854 era.", "West Bengal (পশ্চিমবঙ্গ)", "Howrah Station 1854 Busy B218", 2),

Q("Howrah district's Uluberia lies on (Hooghly river industrial belt):", ["Hooghly river side", "Damodar source hills", "Teesta bank", "Sea beach"], 0, "Uluberia is a Hooghly-side town.", "West Bengal (পশ্চিমবঙ্গ)", "Uluberia Hooghly Side B218", 1),

Q("Second Hooghly bridge (Vidyasagar Setu) type:", ["Cable-stayed bridge", "Cantilever steel first bridge", "Floating pontoon", "Arch stone old"], 0, "Vidyasagar Setu hangs on cables.", "West Bengal (পশ্চিমবঙ্গ)", "Vidyasagar Setu Cable Stayed B218", 2),

Q("Iltutmish shifted capital effectively and made (Delhi true Sultanate centre, iqta system):", ["Delhi capital + iqta administration", "Only Lahore border camp", "Only Devagiri south fort", "Only Bengal port"], 0, "Delhi became Sultanate heart.", "History (ভারতের ইতিহাস)", "Iltutmish Delhi Iqta System B218", 2),

Q("Alauddin Khalji's market control aimed chiefly to:", ["Keep prices low for a large army", "Free all trade no rules", "Only jewellery luxury", "Ban grain"], 0, "Cheap grain fed his huge army.", "History (ভারতের ইতিহাস)", "Alauddin Market Army Prices B218", 2),

Q("Muhammad bin Tughlaq shifted capital to:", ["Daulatabad (Devagiri)", "Agra later Mughal", "Jaunpur", "Lahore"], 0, "Delhi→Daulatabad experiment failed.", "History (ভারতের ইতিহাস)", "Tughlaq Capital Daulatabad B218", 1),

Q("President gives resignation to:", ["Vice-President", "Chief Justice", "PM", "Speaker"], 0, "Art 56: resignation to VP.", "Polity (সংবিধান)", "President Resigns To VP B218", 1),

Q("President can return a non-Money Bill:", ["Once for reconsideration", "Unlimited times", "Never", "Only to states"], 0, "Suspensive veto: one return.", "Polity (সংবিধান)", "President Return Bill Once B218", 2),

Q("Ordinance-making power of President (Art 123) applies when:", ["Parliament not in session", "Any day serial law bypass forever", "Only states", "Only courts"], 0, "Ordinance is temporary session-gap law.", "Polity (সংবিধান)", "Ordinance 123 Not In Session B218", 2),

Q("Domestic wiring: appliances are connected in:", ["Parallel", "Series all one fuse path", "Mixed no rule", "Only battery"], 0, "Parallel keeps each appliance full voltage.", "Science (বিজ্ঞান)", "Home Wiring Parallel Why B218", 1),

Q("Electric power formula:", ["P = V × I", "P = V / I", "P = I / R only", "P = R²"], 0, "Power = voltage × current.", "Science (বিজ্ঞান)", "Power V Times I Formula B218", 2),

Q("MCB protects home circuit by:", ["Tripping (switching off) on overload", "Only making current stronger", "Only storing charge", "Only lighting"], 0, "MCB cuts unsafe current.", "Science (বিজ্ঞান)", "MCB Trip Overload Protect B218", 1),

Q("Asian Games are held every:", ["4 years", "2 years", "Every year", "5 years Olympic gap"], 0, "Asiad follows 4-year cycle.", "General Knowledge", "Asian Games Every 4 Years B218", 1),

Q("First Indian woman Olympic medallist (repeat GK anchor): Karnam Malleswari sport:", ["Weightlifting", "Boxing", "Wrestling", "Athletics"], 0, "Malleswari lifted India's first women's medal.", "General Knowledge", "Karnam Malleswari Lifting B218", 1),

Q("Olympic rings total:", ["5", "4", "6", "7"], 0, "Five interlocked rings.", "General Knowledge", "Olympic Five Rings B218", 1),

Q("MK Gandhi? Vygotsky said learning leads:", ["Development (learning first, growth follows)", "Only age brings all", "Only exams measure", "Only genes"], 0, "Good teaching runs ahead of development.", "Pedagogy (शिक्षाशास्त्र)", "Vygotsky Learning Leads Dev B218", 2),

Q("Peer tutoring helps weak students because:", ["Near-level explanation feels easier", "Topper does all homework", "Teacher never needed", "Only copying"], 0, "Peers speak student's language.", "Pedagogy (शिक्षाशास्त्र)", "Peer Tutor Near Level B218", 1),

Q("Word shortcut to make text bold:", ["Ctrl+B", "Ctrl+I italic", "Ctrl+U underline", "Ctrl+P"], 0, "B for bold.", "Computer & ICT", "Ctrl B Bold Word B218", 1),

Q("CPI inflation measures price change mainly by:", ["Consumer price basket", "Only gold", "Only shares", "Only exports"], 0, "CPI tracks household basket.", "Economy (অর্থনীতি)", "CPI Consumer Basket Inflation B218", 2),

Q("Repo rate rise generally makes loans:", ["Costlier", "Cheaper", "Free", "No link"], 0, "Higher repo pushes interest up.", "Economy (অর্থনীতি)", "Repo Rise Loans Costly B218", 1),

Q("শরদিন্দু বন্দ্যোপাধ্যায়ের সৃষ্ট গোয়েন্দা:", ["ব্যোমকেশ বক্সী", "ফেলুদা সত্যজিৎ", "কিরীটী নৃপেন", "জয়ন্ত মার্জার"], 0, "ব্যোমকেশ বাংলা গোয়েন্দা সাহিত্যের রাজা।", "Bengali (বাংলা)", "Sharadindu Byomkesh Bakshi B218", 1),

Q("ব্যোমকেশ নিজেকে বলেন:", ["সত্যান্বেষী", "শুধু পুলিশ", "শুধু উকিল", "শুধু সাংবাদিক"], 0, "তিনি সত্যের অন্বেষী।", "Bengali (বাংলা)", "Byomkesh Satyanweshi B218", 1),

Q("শরদিন্দুর 'তুঙ্গভদ্রার তীরে' কোন ধাঁচের উপন্যাস?", ["ঐতিহাসিক উপন্যাস", "শুধু শিশু", "শুধু প্রেম ছড়া", "শুধু বিজ্ঞান"], 0, "বিজয়নগর যুগের ঐতিহাসিক কাহিনি।", "Bengali (বাংলা)", "Sharadindu Tungabhadra Historical B218", 2),

Q("Hazari Prasad Dwivedi की प्रसिद्ध कृति 'बाणभट्ट की आत्मकथा' विधा:", ["उपन्यास (ऐतिहासिक-पुनर्रचना)", "केवल कविता", "केवल नाटक", "केवल आत्मकथा सचमुच बनभट्ट"], 0, "Dwivedi ने बाण को जीवंत किया।", "Hindi / हिन्दी", "Hazari Prasad Dwivedi Banabhatt A218", 2),

Q("Hazari Prasad Dwivedi किसके लिए विख्यात हैं (हिंदी गद्य/इतिहास-दृष्टि)?", ["साहित्येतिहास व निबंध के आचार्य", "केवल फिल्म गीत", "केवल दोहा", "केवल व्याकरण सूची"], 0, "Dwivedi आचार्य-परंपरा के शिखर हैं।", "Hindi / हिन्दी", "Hazari Prasad Dwivedi Acharya Itihas B218", 2),

Q("द्विवेदी का निबंध संग्रह 'अशोक के फूल' किसका प्रतीक है (संस्कृति चिंतन)?", ["भारतीय संस्कृति चिंतन का", "केवल बागवानी", "केवल युद्ध", "केवल बाजार"], 0, "अशोक के फूल संस्कृति-निबंध है।", "Hindi / हिन्दी", "Hazari Prasad Dwivedi Ashok Ke Phool B218", 3),

Q("Mean proportion between 4 and 9 (√ab):", ["6", "6.5 average arithmetic diff", "13 sum", "36 product"], 0, "√36 = 6.", "Maths", "Mean Proportion 6 Final218", 2),

Q("Next letters AZ, BY, CX, __:", ["DW", "EV jump", "WD reverse", "AZ again"], 0, "First +1, second −1.", "Reasoning (বুদ্ধিমত্তা)", "AZ BY CX DW Final218", 2),

Q("'Neither Ram nor Shyam ___ present.'", ["was", "were two names plural grab", "are", "have"], 0, "Neither…nor takes singular here.", "English", "Neither Nor Was Present Final218", 1),

Q("Howrah's Andul & Sankrail industrial side is in:", ["Howrah district", "Darjeeling hills", "Cooch", "Sundarban"], 0, "Hooghly-side Howrah industry.", "West Bengal (পশ্চিমবঙ্গ)", "Andul Sankrail Howrah Final218", 1),

Q("Firoz Shah Tughlaq is known for (canals/towns welfare works):", ["Canals, towns & public works", "Only wars south", "Only coin token fail father", "Only caves"], 0, "Firoz built canals and towns.", "History (ভারতের ইতিহাস)", "Firoz Tughlaq Canals Towns Final218", 2),

Q("Joint sitting of Parliament is presided by:", ["Lok Sabha Speaker", "VP always RS chair confusion", "President himself", "PM"], 0, "Art 118: Speaker presides.", "Polity (সংবিধান)", "Joint Sitting Speaker Presides Final218", 2),

Q("kWh is unit of:", ["Electrical energy", "Power instant watt", "Resistance", "Charge only"], 0, "Units on your bill are kWh.", "Science (বিজ্ঞান)", "kWh Energy Unit Bill Final218", 1),

Q("Winter Games (Winter Olympics) first held 1924 at:", ["Chamonix", "Delhi Asiad", "Tokyo summer", "London"], 0, "Winter Olympics began 1924.", "General Knowledge", "Winter Olympics Chamonix Top218", 2),

Q("A difference between formative & summative (school): summative is:", ["End-of-course judgement", "During lesson help", "Only thumbs poll", "Only one-minute paper"], 0, "Summative judges final learning.", "Pedagogy (शिक्षাশাস্ত्र)", "Summative End Judgement Final218", 1),

Q("Word: to centre-align heading shortcut:", ["Ctrl+E", "Ctrl+L left", "Ctrl+R right", "Ctrl+J justify"], 0, "Ctrl+E centres text.", "Computer & ICT", "Ctrl E Centre Word Final218", 1),

Q("WPI measures:", ["Wholesale price changes", "Only retail soap", "Only rent", "Only wages"], 0, "WPI tracks wholesale basket.", "Economy (অর্থনীতি)", "WPI Wholesale Prices Final218", 1),

Q("ব্যোমকেশের সহকারী বন্ধু:", ["অজিত", "তোপসে ফেলু দল", "লালমোহন জটায়ু", "প্রদোষ"], 0, "অজিত ব্যোমকেশের কথক-বন্ধু।", "Bengali (বাংলা)", "Byomkesh Ajit Bondhu Final218", 1),

Q("द्विवेदी युग (हिंदी) किसके नाम पर है (महावीर प्रसाद द्विवेदी संपादक सरस्वती)?", ["महावीर प्रसाद द्विवेदी", "केवल प्रेमचंद उपन्यास", "केवल निराला कविता", "केवल प्रसाद नाटक"], 0, "सरस्वती संपादक द्विवेदी युग-निर्माता।", "Hindi / हिन्दी", "Hazari Prasad Dwivedi Yug Saraswati Final218", 3),

Q("Ratio shares: ₹1200 in 2:3:7: largest:", ["₹700", "₹500", "₹300", "₹200"], 0, "7 of 12 parts.", "Maths", "Ratio 1200 Largest 700 Top218b", 1),

Q("If x:y = 5:6, y:z = 6:7 chain x:z:", ["5:7", "11:13 sum", "6:6", "7:5"], 0, "Chain cancels y.", "Maths", "Ratio Chain XZ 5to7 Top218b", 1),

Q("Series: 100, 90, 81, 73, 66 gaps −10,−9,−8,−7 next:", ["60", "59", "58", "65"], 0, "Gap shrinks by 1.", "Reasoning (বুদ্ধিমত্তা)", "Series Gaps Shrink 60 Top218b", 2),

Q("Word code: HAND letters count value = letters in word (4): BOOK same value:", ["4", "43 position sum other code clash exam read rule stated letters count", "11 K only", "2 vowels"], 0, "Follow given rule, not another.", "Reasoning (বুদ্ধিমত্তা)", "Code Rule Letters Count Top218b", 2),

Q("'A stitch in time saves ___':", ["nine", "time itself", "money bank", "face"], 0, "Classic proverb.", "English", "Stitch In Time Nine Top218b", 1),

Q("Correct article: '___ honest man' (an):", ["an", "a vowel letter h silent rule", "the definite known only", "no article name"], 0, "Honest begins with vowel sound.", "English", "An Honest Man Article Top218b", 1),

Q("Howrah Maidan-Shibpur belt district again anchor repeat-safe new stem (Bally canal Howrah): Bally is in:", ["Howrah", "Hooghly district town across Bally pair name confusion Uttarpara Hooghly side distinct", "Kolkata", "Darjeeling"], 0, "Bally town is Howrah side.", "West Bengal (পশ্চিমবঙ্গ)", "Bally Howrah Side Top218b", 2),

Q("Tughlaq token currency experiment used:", ["Copper/brass tokens equal to silver tanka value", "Only gold bars", "Only paper notes RBI", "Only cowries village"], 0, "Token currency failed famously.", "History (ভারতের ইতিহাস)", "Tughlaq Token Currency Copper Top218b", 2),

Q("Sultanate's land revenue iqta holders were called (muqtis/iqtadars):", ["Iqtadars (muqtis)", "Only zamindars Mughal later term", "Only ryots cultivators", "Only qazis judges"], 0, "Iqta system ran provinces.", "History (ভারতের ইতিহাস)", "Iqtadar Muqti Sultanate Top218b", 3),

Q("President is part of Parliament? President is (integral part of Parliament Art 79):", ["Yes, integral part (though not member)", "Only visitor Republic Day", "Only Rajya Sabha member chair VP clash", "Only voter candidate"], 0, "Parliament = President + 2 Houses.", "Polity (সংবিধান)", "President Part Parliament 79 Top218b", 2),

Q("Impeachment of President needs (special majority both Houses Art 61 charge):", ["Two-thirds of total membership Houses (procedure)", "Only simple 50% one house", "Only SC judges family", "Only state assemblies"], 0, "Art 61 sets tough process.", "Polity (সংবিধান)", "President Impeachment 61 Top218b", 3),

Q("Three 2Ω resistors in parallel: equivalent:", ["2/3 Ω", "6 Ω series add", "2 Ω one only", "1.5"], 0, "Parallel lowers resistance.", "Science (বিজ্ঞান)", "Parallel 2ohm Third Top218b", 2),

Q("Earth wire colour in Indian homes (green):", ["Green (earthing)", "Red live", "Black neutral", "Blue Europe neutral variation India old green earth anchor"], 0, "Green wire guards from shock.", "Science (বিজ্ঞান)", "Earth Wire Green Home Top218b", 1),

Q("Asian Games 2023 (Hangzhou held 2023) mascot/India medals anchor: India's best haul crossed:", ["100 medals", "Only 10", "Only 50", "Only hockey one"], 0, "India crossed 100 medals at Hangzhou.", "General Knowledge", "India 100 Medals Hangzhou Top218b", 3),

Q("Vygotsky MKO means:", ["More Knowledgeable Other", "Most Kind Officer", "Main Knowledge Office", "My Known Own"], 0, "Guide in ZPD is the MKO.", "Pedagogy (शিক্ষাশাস্ত्र)", "MKO More Knowledgeable Other Top218b", 2),

Q("Collaborative group project marks fairness needs:", ["Individual accountability + group goal", "Only group mark free ride", "Only topper works", "Only teacher guess"], 0, "Both together keep fairness.", "Pedagogy (शिक्षাশাস্ত्र)", "Group Fair Accountability Top218b", 1),

Q("Word mail merge mainly:", ["Personal letters to many from one template", "Only merge photos", "Only delete spam", "Only merge bank accounts"], 0, "Merge prints many personal copies.", "Computer & ICT", "Mail Merge Letters Many Top218b", 1),

Q("Deflation is opposite of inflation meaning (general price fall):", ["Prices generally fall", "Only salary doubles", "Only tax rises", "Only notes vanish"], 0, "Deflation = falling price level.", "Economy (অর্থনীতি)", "Deflation Prices Fall Top218b", 1),

Q("শরদিন্দুর ঐতিহাসিক 'গৌড়মল্লার' পটভূমি:", ["প্রাচীন গৌড় বাংলার যুগ", "শুধু আধুনিক কলকাতা", "শুধু মোগল দিল্লি", "শুধু বৃন্দাবন"], 0, "গৌড়মল্লার প্রাচীন বাংলার সুর।", "Bengali (বাংলা)", "Sharadindu Gourmallar Ancient Bengal Top218b", 2),

Q("ব্যোমকেশ কাহিনি 'চোরাবালি/পথের কাঁটা' ধাঁচ:", ["গোয়েন্দা রহস্য (ব্যোমকেশ সিরিজ)", "শুধু ভূত", "শুধু ছড়া", "শুধু ইতিহাস পাঠ্য"], 0, "ব্যোমকেশ রহস্যের রাজা।", "Bengali (বাংলা)", "Byomkesh Rahasya Series Top218b", 1),

Q("Hazari Prasad Dwivedi ने 'कबीर' ग्रंथ से किसे समझाया?", ["कबीर के व्यक्तित्व-साधना को", "केवल तुलसी रामायण टीका", "केवल रहीम दोहे सूची", "केवल मीरा"], 0, "Dwivedi का कबीर अध्ययन प्रसिद्ध है।", "Hindi / हिन्दी", "Dwivedi Kabir Granth Top218b", 3),

Q("द्विवेदी का इतिहास ग्रंथ 'हिंदी साहित्य की भूमिका' किस दृष्टि देता है?", ["साहित्येतिहास की नई दृष्टि", "केवल तारीख सूची", "केवल कवि नाम", "केवल छंद"], 0, "भूमिका ने इतिहास-दृष्टि बदली।", "Hindi / हिन्दी", "Dwivedi Sahitya Bhumika Top218b", 3),

Q("Ages ratio 2:3 after 5y? Classic: present sum 25 avg concept separate—quick ratio part value: 2:3 sum 50 larger:", ["30", "20", "25", "10"], 0, "3 of 5 parts.", "Maths", "Ratio Sum50 Larger30 Top218c", 1),

Q("If 7, 14, 28 are x2, next 56 logic in money doubling years at bank scheme stem:", ["56", "35 add7", "42 add14", "49 square"], 0, "Doubling pattern.", "Reasoning (বুদ্ধিমত্তা)", "Series Double 56 Top218c", 1),

Q("'Too many cooks spoil the ___':", ["broth", "kitchen walls", "market", "exam"], 0, "Proverb staple.", "English", "Too Many Cooks Broth Top218c", 1),

Q("Andul Road botanical approach is in:", ["Howrah", "Nadia", "Cooch", "Bankura"], 0, "Howrah's garden belt.", "West Bengal (পশ্চিমবঙ্গ)", "Andul Botanical Howrah Top218c", 1),

Q("Raziyya Sultan was daughter of:", ["Iltutmish", "Aibak founder", "Balban slave officer", "Alauddin"], 0, "Raziyya, Delhi's only woman Sultan.", "History (ভারতের ইতিহাস)", "Raziyya Daughter Iltutmish Top218c", 2),

Q("Vice-President is ex-officio chairman of:", ["Rajya Sabha", "Lok Sabha speaker post", "NITI", "ECI"], 0, "VP chairs the Rajya Sabha.", "Polity (সংবিধান)", "VP Chairman Rajya Sabha Top218c", 1),

Q("Step-down transformer lowers:", ["Voltage", "Only frequency cycles", "Only resistance wire", "Only charge"], 0, "Chargers step voltage down.", "Science (বিজ্ঞান)", "Step Down Voltage Low Top218c", 1),







];
