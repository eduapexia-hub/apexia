// Batch 223 (Step 250): profit-loss, alphabet test, spelling, Birbhum, Gupta, DPSP, diseases, continents, Herbart, spreadsheets, poverty, Tarashankar, Nagarjun.
import type { BankQ } from "./questionbank";
function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original", sourceType: "ORIGINAL", difficulty };
}
export const batch222Questions: BankQ[] = [
Q("CP ₹800, SP ₹920: profit %:", ["15%", "12%", "20%", "10%"], 0, "120/800 = 15%.", "Maths", "CP800 SP920 Profit15 A223", 1),
Q("Article sold at 20% loss for ₹640: CP:", ["₹800", "₹768", "₹512", "₹820"], 0, "640 is 80% of CP.", "Maths", "Loss20 SP640 CP800 A223", 1),
Q("Marked price ₹1000, discount 10%, then SP:", ["₹900", "₹990", "₹800", "₹1100"], 0, "Pay 90%.", "Maths", "MP1000 Discount10 SP900 A223", 1),
Q("Alphabet: letter midway between A and G (4th):", ["D", "C", "E", "B"], 0, "D is 4th, centre of 1–7.", "Reasoning (বুদ্ধিমত্তা)", "Midway A G Letter D A223", 1),
Q("Which letter is 10th to the right of 5th from left (15th):", ["O", "N", "P", "J"], 0, "5+10 = 15th = O.", "Reasoning (বুদ্ধিমত্তা)", "Fifth Plus Ten O A223", 2),
Q("If letters reversed, 8th from left equals original position:", ["19th (S)", "8th H same", "18th R", "26th Z"], 0, "27 − 8 = 19 = S.", "Reasoning (বুদ্ধিমত্তা)", "Reversed Eighth S A223", 2),
Q("Correct spelling:", ["Occasion", "Ocassion", "Occassion", "Ocasion"], 0, "O-C-C-A-S-I-O-N.", "English", "Spelling Occasion Correct A223", 1),
Q("Correct spelling:", ["Committee", "Commitee", "Comittee", "Committe"], 0, "Double m, double t, double e at end pattern.", "English", "Spelling Committee Correct A223", 1),
Q("Correct spelling:", ["Government", "Goverment", "Governence", "Govarnment"], 0, "Govern + ment.", "English", "Spelling Government Correct A223", 1),
Q("Birbhum district HQ:", ["Suri", "Bolpur university town", "Rampurhat", "Dubrajpur"], 0, "Suri is Birbhum HQ.", "West Bengal (পশ্চিমবঙ্গ)", "Birbhum HQ Suri A223", 1),
Q("Shantiniketan in Birbhum was founded by:", ["Rabindranath Tagore", "Debendranath only ashram 1863 seed Rabindranath school 1901", "Vidyasagar", "Kazi Nazrul"], 0, "Tagore founded the school (1901) & Visva-Bharati.", "West Bengal (পশ্চিমবঙ্গ)", "Shantiniketan Tagore Birbhum A223", 1),
Q("Tarapith temple (Shakti peeth) is in:", ["Birbhum", "Bankura", "Nadia", "Malda"], 0, "Tarapith is Birbhum's pilgrim town.", "West Bengal (পশ্চিমবঙ্গ)", "Tarapith Birbhum Shakti A223", 1),
Q("Samudragupta is called (Napoleon of India by V.A. Smith):", ["Napoleon of India", "Only poet king Prayaga prashasti also", "Only monk", "Only Gupta founder Sri Gupta"], 0, "Smith praised his conquests so.", "History (ভারতের ইতিহাস)", "Samudragupta Napoleon India A223", 2),
Q("Prayaga Prashasti was composed by:", ["Harishena", "Banabhatta Harsha", "Kalidasa", "Fa-Hien"], 0, "Harishena praised Samudragupta.", "History (ভারতের ইতihাস)", "Prayaga Prashasti Harishena A223", 2),
Q("Kalidasa lived in court tradition of:", ["Chandragupta II (Vikramaditya)", "Ashoka", "Harsha prose Bana court", "Akbar"], 0, "Kalidasa jewel of Gupta age.", "History (ভারতের ইতihাস)", "Kalidasa Chandragupta II Court A223", 2),
Q("Directive Principles are in Part:", ["IV", "III FR", "IVA duties", "II"], 0, "Part IV, Articles 36–51.", "Polity (সংবিধান)", "DPSP Part IV A223", 1),
Q("DPSP are (non-justiciable means):", ["Cannot be enforced by courts", "Same as FR court direct", "Only state law criminal", "Only election promises legal FIR"], 0, "DPSPs guide, courts can't enforce.", "Polity (সংবিধান)", "DPSP Non Justiciable A223", 2),
Q("Article 40 directs organisation of:", ["Village panchayats", "Only courts", "Only army", "Only banks"], 0, "Gandhian DPSP: panchayats.", "Polity (সংবিধান)", "Article40 Village Panchayats A223", 1),
Q("Malaria is spread by:", ["Female Anopheles mosquito", "Housefly food cholera", "Rat flea plague", "Dog bite rabies"], 0, "Anopheles carries malaria parasite.", "Science (বিজ্ঞান)", "Malaria Anopheles Mosquito A223", 1),
Q("Dengue is spread by:", ["Aedes mosquito", "Anopheles malaria pair", "Sandfly kala-azar", "Tick"], 0, "Aedes aegypti spreads dengue.", "Science (বিজ্ঞান)", "Dengue Aedes Mosquito A223", 1),
Q("Cholera spreads mainly through:", ["Contaminated water/food", "Only air kiss", "Only mosquito", "Only soil rust"], 0, "Dirty water carries cholera.", "Science (বিজ্ঞান)", "Cholera Contaminated Water A223", 1),
Q("Largest continent:", ["Asia", "Africa", "Europe", "Australia"], 0, "Asia is biggest by area & people.", "General Knowledge", "Largest Continent Asia A223", 1),
Q("Smallest continent:", ["Australia", "Europe", "Antarctica ice", "Africa"], 0, "Australia is smallest continent.", "General Knowledge", "Smallest Continent Australia A223", 1),
Q("Equator passes through which continent most centrally (Congo basin):", ["Africa", "Only Asia islands", "Only Europe", "Only Australia"], 0, "Equator crosses central Africa.", "General Knowledge", "Equator Central Africa A223", 2),
Q("Herbart's lesson steps begin with (preparation/introduction):", ["Preparation (link previous knowledge)", "Only test first", "Only homework", "Only presentation direct"], 0, "Herbartian steps start by preparing mind.", "Pedagogy (शिक्षाशास्त्र)", "Herbart Preparation Step First A223", 2),
Q("Generalisation step in Herbart means:", ["Drawing the rule/principle from examples", "Only copying notes", "Only dictation", "Only marks"], 0, "Examples lead to the rule.", "Pedagogy (शिक्षाशास्त्र)", "Herbart Generalisation Rule A223", 2),
Q("Spreadsheet rows are identified by:", ["Numbers", "Letters columns", "Colours", "Only names"], 0, "Rows 1,2,3…; columns A,B,C…", "Computer & ICT", "Spreadsheet Rows Numbers A223", 1),
Q("Discount 20% on ₹750: pay:", ["₹600", "₹730", "₹150 only discount sought confusion", "₹900"], 0, "80% of 750.", "Maths", "Pay 600 After 20off 750 B223", 1),

Q("Two items CP same, one +10% one −10%: net (always in such equal CP pair):", ["1% loss (classic x²/100)", "No loss profit each cancel school myth", "10% loss big", "1% profit"], 0, "Successive-style trap: 1% loss.", "Maths", "PlusMinus10 EqualCP Loss1 B223", 3),

Q("If SP of 15 pens = CP of 20 pens, profit% (per unit logic):", ["33⅓%", "25% diff divide 15 key", "20%", "5%"], 0, "Gain 5 on CP base 15 units.", "Maths", "SP15 CP20 Profit Third B223", 3),

Q("MIDDLE position: in word 'EXAMINATION' middle letter (11 letters, 6th):", ["N (E X A M I N... 6th N)", "I 5th count", "A", "T later"], 0, "Odd word middle counting.", "Reasoning (বুদ্ধিমত্তা)", "Examination Middle N B223", 2),

Q("Pairs: which pair is same logic (Book:Pages :: Wall:?)", ["Bricks", "Roof top part", "House full", "Painter man"], 0, "Made of units analogy.", "Reasoning (বুদ্ধিমত্তা)", "Book Pages Wall Bricks B223", 2),

Q("Analogy: Doctor:Hospital :: Teacher:?", ["School", "Student taught person", "Book tool", "Exam"], 0, "Workplace analogy.", "Reasoning (বুদ্ধিমত্তা)", "Doctor Hospital Teacher School B223", 1),

Q("Misspelt word find: 'Seperate / Separate / Definate / Occured' misspelt in key standard:", ["Separate is correct; 'Seperate' spelling shown first is wrong form", "Separate never", "Definate correct", "Occured correct"], 0, "Exam often asks correct spelling.", "English", "Separate Correct Spelling Note B223", 2),

Q("Correct spelling:", ["Necessary", "Neccessary", "Necesary", "Nesessary"], 0, "One c, double s: necessary.", "English", "Spelling Necessary Correct B223", 1),

Q("Correct spelling:", ["Rhythm", "Rythm", "Rhythum", "Rhithm"], 0, "Rhythm has no vowel letter aeiou.", "English", "Spelling Rhythm Correct B223", 2),

Q("Bolpur in Birbhum is known due to:", ["Shantiniketan/Visva-Bharati", "Only coal port", "Only steel", "Only airport"], 0, "Bolpur hosts Tagore's university.", "West Bengal (পশ্চিমবঙ্গ)", "Bolpur Shantiniketan Visva B223", 1),

Q("Visva-Bharati became Central University in:", ["1951", "1901 school year", "1921 university founded act centre later", "2011"], 0, "Parliament made it central in 1951.", "West Bengal (পশ্চিমবঙ্গ)", "Visva Bharati Central 1951 B223", 3),

Q("Bakreswar hot springs are in:", ["Birbhum", "Bankura Susunia", "Purulia", "Darjeeling"], 0, "Bakreswar is Birbhum pilgrim spot.", "West Bengal (পশ্চিমবঙ্গ)", "Bakreswar Hot Spring Birbhum B223", 2),

Q("Chandragupta II's title (Shakari/Vikramaditya tradition):", ["Vikramaditya", "Only Samrat Ashoka", "Only Maharajadhiraj founder generic", "Only Devaputra Kushan"], 0, "Vikramaditya legend roots here.", "History (ভারতের ইতihাস)", "Chandragupta II Vikramaditya B223", 2),

Q("Chinese pilgrim Fa-Hien visited India during:", ["Chandragupta II (Gupta)", "Ashoka monk before opposite", "Harsha Xuanzang pair swap names", "Akbar"], 0, "Fa-Hien: Gupta age traveller.", "History (ভারতের ইতিহাস)", "Fa Hien Chandragupta II Visit B223", 2),

Q("Nalanda's destruction is linked to (Bakhtiyar Khalji raids c.1193-1200s):", ["Bakhtiyar Khalji era raids", "Only Alexander BC", "Only British library sale", "Only Harsha fire worship"], 0, "Raids ended Nalanda glory.", "History (ভারতের ইতিহাস)", "Nalanda Bakhtiyar Destruction B223", 3),

Q("Article 51A lists:", ["Fundamental Duties", "Only DPSP 36-51 number clash", "Only FR 12-35", "Only panchayat"], 0, "51A in Part IVA.", "Polity (সংবিধান)", "Article 51A Duties List B223", 1),

Q("Uniform civil code DPSP article:", ["44", "40 panchayat", "43 cottage", "48 agriculture"], 0, "Art 44: UCC goal.", "Polity (সংবিধান)", "UCC Article 44 DPSP B223", 2),

Q("Free legal aid DPSP (39A) & legal services concept supports:", ["Equal justice & free legal aid", "Only rich cases court fee", "Only police", "Only jail"], 0, "39A inserted 1976.", "Polity (সংবিধান)", "Free Legal Aid 39A B223", 2),

Q("Tuberculosis (TB) is caused by:", ["Bacteria (Mycobacterium)", "Only virus flu", "Only mosquito", "Only vitamin lack"], 0, "TB is bacterial, curable.", "Science (বিজ্ঞান)", "TB Bacteria Mycobacterium B223", 1),

Q("Rabies spreads through:", ["Dog/animal bites", "Only water cholera", "Only air", "Only plants"], 0, "Rabies via infected saliva.", "Science (বিজ্ঞান)", "Rabies Animal Bites B223", 1),

Q("Polio vaccine pioneers names (OPV Sabin, IPV Salk) exam pair OPV is:", ["Oral Polio Vaccine (Sabin)", "Only injection Salk swap", "Only BCG TB", "Only Covid"], 0, "OPV drops by mouth (India drives).", "Science (বিজ্ঞান)", "OPV Oral Sabin Polio B223", 2),

Q("Which is the 'Dark Continent' old nickname:", ["Africa", "Australia smallest", "Europe peninsula", "Antarctica ice"], 0, "Old GK nickname for Africa.", "General Knowledge", "Africa Dark Continent Nick B223", 2),

Q("Suez Canal connects:", ["Mediterranean & Red Sea", "Pacific Atlantic Panama pair", "Only Ganga ports", "Only lakes Canada"], 0, "Suez joins two seas (Egypt).", "General Knowledge", "Suez Med Red Sea B223", 2),

Q("Panama Canal connects:", ["Atlantic & Pacific", "Med Red Suez", "Only Indian Bay", "Only rivers Amazon"], 0, "Panama crosses the Americas.", "General Knowledge", "Panama Atlantic Pacific B223", 1),

Q("Application step in Herbart (final step apply knowledge) Bengali exam word (prayog):", ["Application/Use of learned rule", "Only preparation intro", "Only presentation examples", "Only compare"], 0, "Learning ends in use.", "Pedagogy (शिक्षাশাস্ত्र)", "Herbart Application Final Step B223", 2),

Q("Unit plan in teaching is:", ["Plan for a complete topic/unit over days", "Only one bell timetable", "Only exam paper set", "Only diary attendance"], 0, "Unit planning organises lessons.", "Pedagogy (शिक्षাশাস্ত्र)", "Unit Plan Topic Days B223", 1),

Q("Spreadsheet columns are labelled:", ["Letters (A, B, C…)", "Numbers rows", "Only colours", "Only dates"], 0, "A1 cell = column A row 1.", "Computer & ICT", "Spreadsheet Columns Letters B223", 1),

Q("Poverty line in India is based mainly on (consumption expenditure basket):", ["Minimum consumption spending", "Only car owners", "Only income tax filers", "Only gold"], 0, "Basic needs basket defines it.", "Economy (অর্থনীতি)", "Poverty Line Consumption Basket B223", 2),

Q("Tendulkar Committee related to:", ["Poverty estimation", "Only bank NPAs", "Only GST rates", "Only census towns"], 0, "Tendulkar reformed poverty method.", "Economy (অর্থনীতি)", "Tendulkar Committee Poverty B223", 3),

Q("তারাশঙ্কর বন্দ্যোপাধ্যায়ের 'গণদেবতা' উপন্যাসের পট:", ["বীরভূমের গ্রাম সমাজ", "শুধু কলকাতা হোটেল", "শুধু পাহাড়", "শুধু রাজধানী"], 0, "গণদেবতা বীরভূমের মাটির কথা।", "Bengali (বাংলা)", "Tarashankar Ganadevata Birbhum B223", 1),

Q("তারাশঙ্করের 'হাঁসুলী বাঁকের উপকথা' নদী-গ্রাম:", ["কোপাই নদীর তীরের কাহিনি জগৎ", "শুধু গঙ্গা বন্দর", "শুধু তিস্তা", "শুধু দামোদর কয়লা"], 0, "হাঁসুলী বাঁক কোপাইয়ের গল্প।", "Bengali (বাংলা)", "Tarashankar Hansuli Kopai B223", 2),

Q("তারাশঙ্কর জ্ঞানপীঠ পান (রবীন্দ্র পুরস্কার ছাড়া, জ্ঞানপীঠ 1966 গণদেবতার ইংরেজি পর):", ["জ্ঞানপীঠ প্রাপক", "শুধু অকাদেমি", "কোনো নয়", "শুধু শিশু"], 0, "তারাশঙ্কর জ্ঞানপীঠ সম্মানিত।", "Bengali (বাংলা)", "Tarashankar Jnanpith B223", 3),

Q("Nagarjun को 'बाबा' Nagarjun कहा जाता है; उनकी भाषा झलक (मैथिली-हिंदी जनभाषा):", ["जन-जन की भाषा", "केवल दरबारी फारसी", "केवल संस्कृत श्लोक", "केवल अंग्रेजी"], 0, "Nagarjun जनता के कवि हैं।", "Hindi / हिन्दी", "Nagarjun Jan Bhasha Baba B223", 1),

Q("Nagarjun की कविता 'अकाल और उसके बाद' भाव:", ["अकाल-पीड़ा व जन चेतना", "केवल प्रेम गीत", "केवल राज स्तुति", "केवल हास्य"], 0, "Nagarjun जनवादी कवि हैं।", "Hindi / हिन्दी", "Akash Akaal Kavita B223", 2),

Q("Nagarjun का उपन्यास 'रतिनाथ की चाची' किस अंचल से जुड़ा?", ["मिथिला अंचल", "केवल लखनऊ शहर नागर", "केवल दिल्ली", "केवल बंगाल"], 0, "रतिनाथ की चाची मिथिला बोलती है।", "Hindi / हिन्दी", "Nagarjun Ratinath Mithila B223", 2),

Q("Faulty average: 5 numbers average 27, one 25 read as 52: correct avg shift:", ["Original sum uses 52, correct sum less 27 → avg 21.6 (27 − 27/5)", "27 same", "32.4 plus", "25"], 0, "Correct the sum, redivide.", "Maths", "Faulty Average Correct 21.6 Final223", 3),

Q("Analogy: Ear:Hearing :: Eye:?", ["Seeing", "Tears glands", "Spectacles tool", "Blind opposite"], 0, "Sense organ function analogy.", "Reasoning (বুদ্ধিমত্তা)", "Ear Hearing Eye Seeing Final223", 1),

Q("'Beautiful' correct spelling among:", ["Beautiful", "Beautifull", "Beautyful", "Biutiful"], 0, "Beau-ti-ful pattern.", "English", "Spelling Beautiful Correct Final223", 1),

Q("Kenduli (Jaydev) & Nanoor (Chandidas) villages tie Birbhum to:", ["Bengali Vaishnav poet heritage", "Only coal ports", "Only modern IT", "Only tea"], 0, "Birbhum is poet-soil too.", "West Bengal (পশ্চিমবঙ্গ)", "Kenduli Nanoor Birbhum Poets Final223", 2),

Q("Gupta empire founder:", ["Sri Gupta", "Samudra warrior son line, Chandra I first Maharajadhiraj upgrade read founder Sri Gupta", "Skanda Huna", "Harsha"], 0, "Sri Gupta founded the line.", "History (ভারতের ইতihাস)", "Sri Gupta Founder Line Final223", 2),

Q("Right to constitutional remedies is called (Ambedkar heart & soul):", ["Article 32", "Article 19 speech", "Article 226 HC only", "Article 368"], 0, "32 moves SC directly for FR.", "Polity (সংবিধান)", "Article32 Heart Soul Final223", 2),

Q("BCG vaccine protects against:", ["TB (Tuberculosis)", "Only polio drops", "Only measles MMR", "Only rabies"], 0, "BCG given at birth in India schedule.", "Science (বিজ্ঞান)", "BCG Vaccine TB Final223", 1),

Q("Strait of Gibraltar connects Atlantic to (Mediterranean) between Spain &:", ["Morocco", "Only Italy island", "Only Egypt Suez", "Only Turkey Bosphorus"], 0, "Gibraltar gates the Mediterranean.", "General Knowledge", "Gibraltar Spain Morocco Final223", 2),

Q("Lesson plan's first written part usually (objectives):", ["Learning objectives", "Only homework last", "Only marks register", "Only bell time"], 0, "Aim before activity.", "Pedagogy (शिक्षাশাস্ত्र)", "Lesson Plan Objectives First Final223", 1),

Q("Cell address B3 means:", ["Column B, Row 3", "Only Book 3 library", "Only Battery 3", "Row B Column 3 swap trap"], 0, "Letter column, number row.", "Computer & ICT", "Cell B3 Column Row Final223", 1),

Q("Multidimensional poverty counts (health, education, living standard beyond income by MPI):", ["Deprivations in many dimensions", "Only cash income Tendulkar basket", "Only gold holdings", "Only land size"], 0, "MPI widens poverty lens.", "Economy (অর্থনীতি)", "MPI Many Dimensions Final223", 2),

Q("তারাশঙ্করের জন্ম বীরভূমের যে গ্রামে (লাভপুর):", ["লাভপুর গ্রাম (বীরভূম)", "শুধু কলকাতা", "শুধু নদীয়া", "শুধু বাঁকুড়া"], 0, "লাভপুরই তাঁর মাটি।", "Bengali (বাংলা)", "Tarashankar Labhpur Birbhum Final223", 1),

Q("Nagarjun का असली उपन्यास 'बलचनमा' किसके लिए जाना जाता है?", ["मिथिला किसान जीवन", "केवल शहर गैंग", "केवल प्रेम", "केवल युद्ध राजपूत"], 0, "बलचनमा Nagarjun की पहचान है।", "Hindi / हिन्दी", "Nagarjun Bhojan Final223", 2),

Q("Shopkeeper marks 25% above CP & gives 10% discount: net profit:", ["12.5%", "15 add", "35", "10"], 0, "1.25×0.9 = 1.125.", "Maths", "Mark25 Discount10 Profit12.5 Top223b", 2),

Q("False weight 900 g as 1 kg: profit% cheat (gain on cost goods 900 sold as 1000 price logic):", ["11⅑% approx 11.11", "10 flat", "9 only", "100"], 0, "Cheat gain = 100/900.", "Maths", "False Weight 900 Profit Top223b", 3),

Q("FIRST & last letters swap in 'BENGAL' gives:", ["LENGAB first-last swap read (L E N G A B)", "BENGAL same", "ANGLEB anagram", "GABNEL"], 0, "Swap only end letters.", "Reasoning (বুদ্ধিমত্তা)", "BENGAL Swap Ends LENGAB Top223b", 2),

Q("If all vowels are removed from 'EDUCATION', how many letters remain?", ["4", "5", "9", "3"], 0, "Vowels E,U,A,I,O leave D, C, T, N = 4 letters.", "Reasoning (বুদ্ধিমত্তা)", "Education Vowels Removed Four Fix223", 2),

Q("Correct spelling:", ["Accommodation", "Accomodation", "Acommodation", "Accommadation"], 0, "Double c + double m.", "English", "Spelling Accommodation Top223b", 1),

Q("Correct spelling:", ["Millennium", "Milennium", "Millenium", "Mellinium"], 0, "Double l + double n.", "English", "Spelling Millennium Top223b", 2),

Q("Nanoor in Birbhum is linked to poet (Chandidas):", ["Chandidas", "Jaydev Kenduli pair both Birbhum", "Vidyapati Mithila court", "Krittibas Ramayan"], 0, "Chandidas of Nanoor in tradition.", "West Bengal (পশ্চিমবঙ্গ)", "Nanoor Chandidas Birbhum Top223b", 2),

Q("Rampurhat & Nalhati side rocks/stone industry district:", ["Birbhum", "Bankura", "Cooch", "Nadia"], 0, "Birbhum's stone belt.", "West Bengal (পশ্চিমবঙ্গ)", "Rampurhat Stone Belt Birbhum Top223b", 1),

Q("Aryabhata belonged to (Gupta-age India astronomy) broadly:", ["Gupta age", "Only Maurya Ashoka", "Only Mughal observatory Jai Singh later", "Only British survey"], 0, "Aryabhatiya c. 499 CE.", "History (ভারতের ইতihাস)", "Aryabhata Gupta Age Astro Top223b", 2),

Q("Zero & decimal place value system is India's gift from (ancient mathematicians):", ["Indian mathematicians", "Only Greek Euclid geometry diff stream", "Only Arab traders carried so credit transmission both read origin India", "Only China paper"], 0, "Zero grew in Indian mathematics.", "History (ভারতের ইতihাস)", "Zero Decimal India Gift Top223b", 2),

Q("Separation of judiciary from executive is DPSP Article:", ["50", "44 UCC", "40 panchayat", "39A legal aid"], 0, "Art 50 guards judicial independence.", "Polity (সংবিধান)", "Judiciary Separation Article50 Top223b", 2),

Q("Promotion of international peace is DPSP Article:", ["51", "48A environment", "43B coops", "38 welfare"], 0, "Art 51: peace & just relations.", "Polity (সংবিধান)", "International Peace Article51 Top223b", 1),

Q("Hookworm/miners anaemia route: deficiency diseases test by (blood haemoglobin low means):", ["Anaemia (low Hb)", "Only sugar high diabetes", "Only BP", "Only thyroid"], 0, "Hb report reads anaemia.", "Science (বিজ্ঞান)", "Low Haemoglobin Anaemia Test Top223b", 1),

Q("Vaccine for Hepatitis B & DPT: DPT protects diphtheria, pertussis &:", ["Tetanus", "Only polio", "Only TB BCG", "Only measles"], 0, "DPT triple vaccine.", "Science (বিজ্ঞান)", "DPT Tetanus Third Top223b", 1),

Q("Bermuda/Bosphorus: strait between Europe-Asia at Istanbul:", ["Bosphorus", "Gibraltar Spain", "Malacca SE Asia", "Palk India Lanka"], 0, "Bosphorus splits Istanbul.", "General Knowledge", "Bosphorus Istanbul Strait Top223b", 2),

Q("Palk Strait lies between India &:", ["Sri Lanka", "Only Bangladesh Padma", "Only Maldives Lakshadweep sea", "Only Myanmar"], 0, "Palk joins India-Lanka waters.", "General Knowledge", "Palk Strait Sri Lanka Top223b", 1),

Q("Bloom lesson plan objectives should be (observable verbs):", ["Measurable action verbs (state, solve, draw)", "Only 'know everything' vague", "Only teacher acts", "Only page numbers"], 0, "Objectives must be checkable.", "Pedagogy (शिक्षাশास्त्र)", "Objectives Measurable Verbs Top223b", 1),

Q("Freeze panes in Excel keeps:", ["Headings visible while scrolling", "Only colours frozen print", "Only file locked password diff protect sheet", "Only charts"], 0, "Headings stay on screen.", "Computer & ICT", "Freeze Panes Headings Excel Top223b", 1),

Q("Black revolution (petroleum) & Grey (fertiliser) mnemonic: petroleum production call:", ["Black revolution", "Only White milk", "Only Green crop", "Only Blue fish"], 0, "Revolution colours by sector.", "Economy (অর্থনীতি)", "Black Revolution Petroleum Top223b", 2),

Q("Green GDP idea adjusts GDP for:", ["Environmental damage/costs", "Only exports dollars", "Only population", "Only taxes"], 0, "Green accounting counts nature loss.", "Economy (অর্থনীতি)", "Green GDP Environment Cost Top223b", 3),

Q("তারাশঙ্করের 'কবি' উপন্যাসের কবিয়াল চরিত্র:", ["নিতাই কবিয়াল", "শুধু অপু বিভূতি", "শুধু দেবদাস শরৎ", "শুধু ফেলুদা"], 0, "নিতাই কবি বাংলা সাহিত্যের প্রাণ।", "Bengali (বাংলা)", "Tarashankar Kabi Nitai Top223b", 2),

Q("তারাশঙ্করের ছোটগল্প 'জলসাঘর' খ্যাতি (সত্যজিৎ চলচ্চিত্র):", ["সত্যজিৎ রায়ের ছবিতে অমর", "শুধু মঞ্চ নাটক প্রথম", "শুধু ছড়া", "শুধু রেডিও"], 0, "জলসাঘর বিশ্ব চলচ্চিত্রের রত্ন।", "Bengali (বাংলা)", "Tarashankar Jalsaghar Film Top223b", 2),

Q("Nagarjun की कविता संग्रह 'युगधारा' किस स्वर की है?", ["जन-युग की आवाज़", "केवल राज स्तुति", "केवल प्रेम विरह", "केवल प्रकृति छायावाद पूर्व चरण"], 0, "युगधारा जनकवि की पहचान है।", "Hindi / हिन्दी", "Akash Yugdhara Jan Top223b", 2),

Q("CP with GST shop concept no: dishonest shop uses 800g weight: cheat gain ratio base (200/800):", ["25%", "20 simple diff", "80 only weight", "8"], 0, "Less goods, same price math.", "Maths", "False Weight 800 Gain25 Top223c", 3),

Q("Word 'QUESTION' vowels are:", ["5 vowels? letters Q U E S T I O N: vowels U,E,I,O = 4", "Only U start", "8 letters answer", "3"], 0, "Count A E I O U hits.", "Reasoning (বুদ্ধিমত্তা)", "Question Vowels Four Top223c", 1),

Q("Correct spelling:", ["Questionnaire", "Questionaire", "Questtionaire", "Questionnar"], 0, "Double n questionnaire.", "English", "Spelling Questionnaire Top223c", 1),

Q("Dubrajpur & Pahareshwar side is in:", ["Birbhum", "Hooghly", "Cooch", "Darjeeling"], 0, "Mama-Bhagne hills, Birbhum.", "West Bengal (পশ্চিমবঙ্গ)", "Dubrajpur Birbhum Hills Top223c", 1),

Q("Sushruta is father of (ancient Indian surgery):", ["Surgery (Sushruta Samhita)", "Only yoga Patanjali", "Only astronomy Aryabhata", "Only grammar Panini"], 0, "Sushruta Samhita surgical classic.", "History (ভারতের ইতihাস)", "Sushruta Father Surgery Top223c", 2),

Q("Environment protection DPSP Article (48A) & FR duty pair also:", ["48A state + 51A(g) citizen duty", "Only 32", "Only 370", "Only 19"], 0, "Constitution guards nature twice.", "Polity (সংবিধান)", "Environment 48A 51Ag Top223c", 2),

];
