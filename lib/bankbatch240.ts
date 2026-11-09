// Batch 241 (Step 268): GRAND REVISION 21 + new mix, PWA v16-step268.
import type { BankQ } from "./questionbank";
function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original", sourceType: "ORIGINAL", difficulty };
}
export const batch240Questions: BankQ[] = [
Q("G21 Maths closer: 15% of 200:", ["30", "15 rate copy", "45 15x3 wrong base", "3 decimal"], 0, "10% 20 + 5% 10.", "Maths", "G21 15pc 200 30 Closer A241", 1),
Q("G21 Series: 100, 90, 81, 73, 66 (diff -10,-9,-8,-7) next:", ["60", "59 diff -7 repeat", "61", "50 -16 jump"], 0, "Difference shrinks by 1.", "Reasoning (বুদ্ধিমত্তা)", "G21 Series 66 60 Closer A241", 2),
Q("G21 English: 'Neither answer ___ correct' verb (singular):", ["Was (neither singular)", "Only were plural look two options neither one", "Only are", "Only be yesterday"], 0, "Neither takes singular.", "English", "G21 Neither Was Singular A241", 2),
Q("G21 WB: Bishnupur terracotta temples district:", ["Bankura", "Only Birbhum Shantiniketan neighbour west", "Only Nadia terracotta Kalna Burdwan close pair Bankura Bishnupur", "Only Malda"], 0, "Bishnupur in Bankura.", "West Bengal (পশ্চিমবঙ্গ)", "G21 Bishnupur Bankura Closer A241", 1),
Q("G21 History: Battle of Plassey year once more memory burn:", ["1757", "Only 1764 Buxar pair", "Only 1772", "Only 1857 century"], 0, "Plassey 1757 turning point.", "History (ভারতের ইতihাস)", "G21 Plassey 1757 Burn A241", 1),
Q("G21 Polity: Fundamental Rights part:", ["Part III", "Only Part IV DPSP", "Only Part II citizenship", "Only Part IVA duties"], 0, "Rights live in Part III.", "Polity (সংবিধান)", "G21 Part III Rights Closer A241", 1),
Q("G21 Science: Unit of force newton named after:", ["Isaac Newton", "Only Newton village fake", "Only Pascal pressure unit person also scientist pair force newton", "Only Joule energy"], 0, "Newton unit honours Newton.", "Science (বিজ্ঞান)", "G21 Newton Force Unit A241", 1),
Q("G21 GK: National animal of India:", ["Bengal Tiger", "Only lion Gir Gujarat state pride national tiger", "Only elephant heritage animal separate title", "Only rhino Assam"], 0, "Tiger is national animal.", "General Knowledge", "G21 National Animal Tiger A241", 1),
Q("G21 Pedagogy: Blackboard most used aid category:", ["Visual aid (chalk-talk)", "Only audio radio", "Only 3D model touch", "Only film audio-visual"], 0, "Seen, not heard only.", "Pedagogy (शिक्षাশাস্ত्र)", "G21 Blackboard Visual Aid A241", 1),
Q("G21 ICT: CPU speed measured in (GHz):", ["Gigahertz", "Only GB storage confuse", "Only grams weight", "Only gallons"], 0, "Clock speed in hertz family.", "Computer & ICT", "G21 CPU Gigahertz Speed A241", 2),
Q("G21 Economy: Budget is presented in Parliament by:", ["Finance Minister", "Only PM always speech PM budget FM presents", "Only RBI Governor money policy separate", "Only President address opening differ"], 0, "FM presents Union Budget.", "Economy (অर्थনীতি)", "G21 Budget FM Presents A241", 1),
Q("G21 বাংলা: 'আমার সোনার বাংলা' কার লেখা ও জাতীয় সংগীত বাংলাদেশের:", ["রবীন্দ্রনাথ ঠাকুর", "শুধু নজরুল চল চল", "শুধু সুকান্ত", "শুধু জীবনানন্দ রূপসী"], 0, "রবির গান দুই বাংলার সেতু।", "Bengali (বাংলা)", "G21 Amar Shonar Bangla Rabi A241", 1),
Q("G21 Hindi: भारत का राष्ट्रीय पशु?", ["बंगाल टाइगर", "केवल शेर गिर", "केवल हाथी स्मारक", "केवल गैंडा"], 0, "बाघ राष्ट्रीय पशु है।", "Hindi / हिन्दी", "G21 Rashtriya Pashu Bagh A241", 1),
Q("Percent to fraction: 25% =", ["1/4", "Only 1/25 value copy", "Only 4/1 invert", "Only 25/10 unsimplified exam simplest"], 0, "Quarter is 25%.", "Maths", "Percent 25 One Fourth A241", 1),
Q("Coding: If A=1 Z=26, 'BEE' sum (2+5+5):", ["12", "Only 10 B+E only third E miss", "Only 7", "Only 255 concat trap"], 0, "Add positions.", "Reasoning (বুদ্ধিমত্তা)", "Bee Sum 12 Positions A241", 2),
Q("'Look forward to' means:", ["Await eagerly", "Only see front physically", "Only ignore past idiom opposite look back nostalgia pair phrase eager", "Only search lost"], 0, "Looking forward = excited wait.", "English", "Look Forward Eager A241", 1),
Q("Bankura horse terracotta famous village (Panchmura):", ["Panchmura Bankura", "Only Bishnupur town temple horse craft Panchmura village", "Only Kumartuli Kolkata clay Durga", "Only Shantiniketan"], 0, "Bankura horse from Panchmura.", "West Bengal (পশ্চিমবঙ্গ)", "Panchmura Bankura Horse A241", 2),
Q("Buxar battle 1764 defeated (Mir Qasim + Shuja + Shah Alam II) company commander:", ["Hector Munro (Company)", "Only Clive Plassey 1757 pair commander Buxar Munro", "Only Wellesley governor later", "Only Hastings governor"], 0, "Buxar won by Munro.", "History (ভারতের ইতihাস)", "Buxar Hector Munro 1764 A241", 3),
Q("Right to Equality articles (14–18) abolishes untouchability Art:", ["Article 17", "Only 21 life", "Only 19 speech", "Only 32 remedy heart"], 0, "17 ends untouchability.", "Polity (সংবিধান)", "Article 17 Untouchability A241", 2),
Q("Sound speed in air approx (343 m/s room temp):", ["~343 m/s", "Only 3 lakh km light confusion", "Only 33 m/s decimal", "Only 1500 water faster pair air value"], 0, "Sound crawls vs light.", "Science (বিজ্ঞান)", "Sound Speed Air 343 A241", 2),
Q("National bird of India:", ["Indian Peacock", "Only sparrow house old Delhi state", "Only eagle foreign symbol", "Only parrot green"], 0, "Peacock national bird.", "General Knowledge", "National Bird Peacock A241", 1),
Q("Activity-based learning ABL believes children learn by:", ["Doing activities (learning by doing)", "Only lecture sit silent", "Only homework copy", "Only ranking fear"], 0, "Hands learn faster.", "Pedagogy (शिक्षাশাস্ত्र)", "ABL Learning By Doing A241", 1),
Q("RAM full form again burn memory:", ["Random Access Memory", "Only Read Always Memory ROM confusion read only permanent pair", "Only Rapid Arithmetic Machine", "Only Remote"], 0, "RAM temporary workspace.", "Computer & ICT", "RAM Full Form Burn A241", 1),
Q("NITI Aayog replaced Planning Commission year:", ["2015", "Only 1950 planning start invert", "Only 1991 LPG", "Only 2014 election year policy 1 Jan 2015"], 0, "NITI from 1 Jan 2015.", "Economy (অर्थনীতি)", "NITI Aayog 2015 Replace A241", 2),
Q("সত্যজিৎ রায়ের পথের পাঁচালী চলচ্চিত্র (১৯৫৫) প্রথম ছবি:", ["পথের পাঁচালী তাঁর প্রথম চলচ্চিত্র", "শুধু অপুর সংসার তৃতীয়", "শুধু চারুলতা পরের", "শুধু গুপী গাইন শিশু"], 0, "প্রথম ছবিতেই বিশ্বজয়।", "Bengali (বাংলা)", "Ray First Film Pather Panchali A241", 2),
Q("सत्यजित राय की पहली फिल्म?", ["पथेर पांचाली (1955)", "केवल अपराजितो दूसरी", "केवल चारुलता", "केवल शतरंज बाद"], 0, "राय की शुरुआत विश्व-प्रसिद्ध हुई।", "Hindi / हिन्दी", "Satyajit Pehli Pather Panchali A241", 2),
Q("Fraction revision 1/2 + 1/4:", ["3/4", "Only 2/6 add tops bottoms myth common denom 3/4", "Only 1/8 multiply", "Only 2/4 unsimplified"], 0, "Half plus quarter.", "Maths", "Half Plus Quarter Top241", 1),

Q("Statement revision All roses flowers, some flowers fade quickly: sure conclusion:", ["Some roses may fade not sure (flowers may be others)", "Only all roses fade all trap some others", "Only no rose flower reverse data", "Only roses never"], 0, "Some does not pin roses.", "Reasoning (বুদ্ধিমত্তা)", "Roses Some Fade Logic Top241", 3),

Q("'It's a long way' It's expands:", ["It is", "Only belongs its possessive", "Only it has perfect here it is", "Only its'"], 0, "Apostrophe verb contraction.", "English", "Its It Is Way Top241", 1),

Q("Bishnupur Malla kings temples laterite/brick (Rasmancha oldest 1600): style:", ["Terracotta temples", "Only marble Victoria city", "Only cave rock Pallava", "Only mosque dome centre"], 0, "Ekoratna terracotta art.", "West Bengal (পশ্চিমবঙ্গ)", "Bishnupur Rasmancha Terracotta Top241", 3),

Q("Mir Qasim shifted capital (Murshidabad to Monghyr) to escape company:", ["Munger/Monghyr Bihar", "Only Patna Danapur canton", "Only Calcutta fort enemy house", "Only Dhaka"], 0, "Mir Qasim moved to Monghyr.", "History (ভারতের ইতihাস)", "Mir Qasim Monghyr Capital Top241", 3),

Q("Article 21 revision protection:", ["Life & Personal Liberty", "Only voting 326 adult", "Only religion 25", "Only education 21A child separate insertion"], 0, "Art 21 golden right.", "Polity (সংবিধান)", "Article 21 Life Liberty Top241", 1),

Q("Force formula F = (mass × acceleration) Newton law:", ["F = m × a (Second Law)", "Only E=mc2 relativity", "Only V=IR circuits", "Only density mv"], 0, "Second law equation.", "Science (বিজ্ঞান)", "F ma Second Law Top241", 2),

Q("Peacock feather national bird male dance season:", ["Monsoon courtship dance", "Only winter hibernate snake", "Only daily hunt", "Only no dance female"], 0, "Peacock dances in rain.", "General Knowledge", "Peacock Monsoon Dance Top241", 1),

Q("Flash cards revision aid falls under (visual self study):", ["Visual study aid", "Only audio song memory card visual word", "Only model 3D", "Only punishment card red"], 0, "Cards speed up recall.", "Pedagogy (शिक्षাশাস্ত्र)", "Flash Cards Visual Recall Top241", 1),

Q("SSD storage vs HDD speed:", ["SSD faster no moving disks", "Only HDD faster spinning", "Only same tape", "Only RAM volatile storage confusion SSD permanent fast"], 0, "SSD chips beat spinning.", "Computer & ICT", "SSD Faster Than HDD Top241", 1),

Q("Planning Commission replaced body NITI chairperson:", ["Prime Minister", "Only FM budget", "Only RBI", "Only President nominal planning NITI PM chairs"], 0, "PM chairs NITI Aayog.", "Economy (অर्थনীতি)", "NITI Chair PM Top241", 1),

Q("সত্যজিতের 'অপুর পাঁচালী' যন্ত্রণা: চলচ্চিত্রের চিত্রনাট্য বিভূতির কোন কাঠামো:", ["পথের পাঁচালী+অপরাজিত মিলিত রূপ", "শুধু নিজের মৌলিক গল্প গুপী", "শুধু রবীন্দ্র গল্প চারুলতা অন্য", "শুধু শরৎ"], 0, "অপু-ত্রয় বই থেকে ছবি।", "Bengali (বাংলা)", "Ray Apu Trilogy Books Top241", 3),

Q("सत्यजित राय को ऑस्कर (मानद जीवन-उपलब्धि 1992)?", ["मानद ऑस्कर (Honorary Oscar)", "केवल बर्लिन पथेर पुरस्कार ऑस्कर लाइफ 1992 सत्यजीत", "केवल राष्ट्रीय दादासाहेब अलग 1984 भी ऑस्कर 92", "केवल कोई नहीं"], 0, "राय को मानद ऑस्कर मिला।", "Hindi / हिन्दी", "Ray Honorary Oscar 1992 Top241", 3),

Q("Decimal 0.5 as fraction:", ["1/2", "Only 5/100 0.05 place", "Only 1/5", "Only 50"], 0, "Point five is half.", "Maths", "0.5 Half Fraction Top241b", 1),

Q("Only son of my mother is (speaker's):", ["Brother or self (care context)", "Only sure brother speaker female possible self male wording exam brother/self ambiguity option combined correct safe", "Only father gen", "Only mama"], 0, "Think speaker gender trap.", "Reasoning (বুদ্ধিমত্তা)", "Mother Only Son Ambiguity Top241b", 3),

Q("'Its colour' apostrophe test (belonging):", ["Its (no apostrophe)", "Only it's = it is", "Only its'", "Only it"], 0, "Possessive its no apostrophe.", "English", "Its Colour No Apostrophe Top241b", 2),

Q("Bankura district craft (Dokhra metal craft Bikna):", ["Dokhra lost-wax metal art", "Only Darjeeling tea", "Only Kolkata tram", "Only Nadia tant saree region also Bankura dokra key"], 0, "Dokhra of Bankura famous.", "West Bengal (পশ্চিমবঙ্গ)", "Bankura Dokhra Craft Top241b", 2),

Q("Dual system Diarchy 1919 in provinces by Act:", ["Government of India Act 1919 (Montagu-Chelmsford)", "Only 1935 provincial autonomy next diarchy centre fail 1919 provinces", "Only 1909 councils Morley", "Only 1773 Regulating"], 0, "Diarchy came 1919.", "History (ভারতের ইতihাস)", "Diarchy 1919 Act Top241b", 3),

Q("21A free education ages:", ["6–14 years children", "Only 0-6 anganwadi ECCE DPSP", "Only 15-18 secondary", "Only college all"], 0, "RTE age band 6-14.", "Polity (সংবিধান)", "21A Age 6 14 RTE Top241b", 1),

Q("Acceleration unit:", ["m/s²", "Only m/s speed", "Only newton force", "Only kg mass"], 0, "Per second per second.", "Science (বিজ্ঞান)", "Acceleration Unit ms2 Top241b", 1),

Q("Tiger population India world share (India hosts majority wild tigers):", ["About 70%+ world wild tigers", "Only 10% Africa none wild Asia India majority", "Only 1%", "Only zero zoo only"], 0, "India tiger capital world.", "General Knowledge", "India 70pc Wild Tigers Top241b", 2),

Q("Mnemonics memory tricks (VIBGYOR) help by:", ["Association hooks for recall", "Only magic forgetting no revision association aids first recall", "Only punishment memory", "Only copying 100x alone blind"], 0, "Hooks hang facts.", "Pedagogy (शिक्षাশাস্ত्र)", "Mnemonics Association Recall Top241b", 1),

Q("Pendrive uses which memory type (flash):", ["Flash memory (SSD family)", "Only magnetic tape old", "Only RAM volatile unplug lose pendrive permanent flash", "Only optical CD laser"], 0, "Flash stores without power.", "Computer & ICT", "Pendrive Flash Memory Top241b", 1),

Q("NITI Aayog vice chairperson appointed by:", ["Prime Minister", "Only elected MLAs federal council members CMs vice appointed PM", "Only RBI board", "Only President UPSC pattern"], 0, "PM appoints NITI VC.", "Economy (অर्थনীতি)", "NITI VC Appointed PM Top241b", 2),

Q("রায়ের চারুলতা মূল গল্প রবীন্দ্রের:", ["'নষ্টনীড়' উপন্যাসিকা", "শুধু গোরা বড় উপন্যাস", "শুধু ঘরে বাইরে সন্দীপ", "শুধু শেষের কবিতা"], 0, "চারুলতা নষ্টনীড়ের ছবি।", "Bengali (বাংলা)", "Charulata Nashtanir Ray Top241b", 3),

Q("राय की 'शतरंज के खिलाड़ी' मूल लेखक प्रेमचंद भाषा मूल:", ["उर्दू कहानी प्रेमचंद", "केवल हिंदी गोदान उपन्यासकार कहानी उर्दू मूल फिल्म हिंदी-उर्दू", "केवल बांग्ला रवींद्र", "केवल अंग्रेजी"], 0, "प्रेमचंद की कहानी फिल्म बनी।", "Hindi / हिन्दी", "Shatranj Premchand Urdu Top241b", 3),

Q("LCM idea: LCM of 4 and 6:", ["12", "Only 24 product always multiples 4: 4 8 12 6:6 12", "Only 2 HCF opposite", "Only 10 add"], 0, "First common multiple.", "Maths", "LCM 4 6 12 Top241c", 1),

Q("Mirror letter: which looks same capital (H):", ["H symmetric", "Only F changes", "Only R", "Only P"], 0, "Symmetric letters survive mirror.", "Reasoning (বুদ্ধিমত্তা)", "Mirror Same H Top241c", 1),

Q("'Blue moon' once phrase time meaning again consolidation:", ["Rarely (long gap)", "Only colour moon science blue moon second full month roots idiom rare", "Only every night", "Only sad song only"], 0, "Rare idiom revision.", "English", "Blue Moon Rare Consolidate Top241c", 2),

Q("Purulia Chhau dance mask village famous (Charida mask):", ["Charida Purulia", "Only Kolkata Kumartuli idol Charida chhau masks Purulia", "Only Bankura horse", "Only Darjeeling"], 0, "Charida masks world famous.", "West Bengal (পশ্চিমবঙ্গ)", "Charida Chhau Mask Purulia Top241c", 2),

Q("Dyarchy subjects divided (Reserved & Transferred) transferred given to:", ["Indian ministers (education/agri)", "Only British reserved police finance transferred welfare subjects", "Only princes", "Only judges"], 0, "Indians got softer subjects.", "History (ভারতের ইতihাস)", "Transferred Subjects Ministers 1919 Top241c", 3),

Q("Article 32 called heart & soul by:", ["Dr B. R. Ambedkar", "Only Gandhi Harijan", "Only Nehru speech tryst", "Only Patel iron"], 0, "Ambedkar on writs right.", "Polity (সংবিধান)", "Article32 Heart Soul Ambedkar Top241c", 2),

Q("Velocity vs speed difference velocity has:", ["Direction (vector)", "Only same always scalar speed direction velocity", "Only unit diff km same unit direction key", "Only no zero"], 0, "Direction makes vector.", "Science (বিজ্ঞান)", "Velocity Direction Vector Top241c", 1),

Q("Project Tiger launched 1973 first reserve (Corbett):", ["Jim Corbett (Uttarakhand)", "Only Bandipur Karnataka south first list Corbett first", "Only Sundarbans WB", "Only Kaziranga rhino"], 0, "Tiger project began Corbett.", "General Knowledge", "Project Tiger 1973 Corbett Top241c", 2),

Q("SQ3R study method includes Question step before:", ["Reading fully (preview questions)", "Only sleeping read rote SQ3R survey question read recite review", "Only exam hall", "Only summary only"], 0, "Question guides reading.", "Pedagogy (शिक्षাশাস্ত्र)", "SQ3R Question Before Read Top241c", 3),

Q("Cloud storage example benefit:", ["Access files anywhere internet", "Only files rain weather cloud computing remote servers", "Only one pen drive", "Only print always"], 0, "Files follow you.", "Computer & ICT", "Cloud Access Anywhere Top241c", 1),

Q("Cooperative federalism NITI promotes via:", ["States as partners (Team India)", "Only centre orders states federal cooperative NITI governing council CMs", "Only districts abolish states", "Only RBI"], 0, "NITI = Team India spirit.", "Economy (অर्थনীতি)", "NITI Team India States Top241c", 2),

Q("সত্যজিতের গুপী গাইন বাঘা বাইন মূল কাহিনি উপেন্দ্রকিশোর:", ["ঠাকুরদা উপেন্দ্রকিশোর রায়চৌধুরী", "শুধু নিজের দাদু সত্যজিত পিতা সুকুমার পিতামহ উপেন্দ্র গুপী", "শুধু রবীন্দ্র", "শুধু লীলা মজুমদার সন্দেশ পরিবার সম্পাদক লেখক উপেন্দ্র"], 0, "তিন প্রজন্মের সৃষ্টি মিলন।", "Bengali (বাংলা)", "Goopy Upendrakishore Ray Top241c", 3),

Q("सत्यजित राय के पिता सुकुमार राय प्रसिद्ध:", ["बांग्ला बाल-साहित्य व nonsense कविता (अबोल ताबोल)", "केवल चित्रकार उपेन्द्र पुत्र सुकुमार अबोल", "केवल वैज्ञानिक जगदीश समकालीन अन्य", "केवल राजा"], 0, "सुकुमार बाल-साहित्य के जादूगर हैं।", "Hindi / हिन्दी", "Sukumar Abol Tabol Top241c", 3),

Q("HCF of 12, 18:", ["6", "Only 36 LCM pair", "Only 3", "Only 72 product"], 0, "Greatest common divisor.", "Maths", "HCF 12 18 6 Top241d", 1),

Q("Water reflection/mirror in lake reasoning: image orientation top-bottom in water:", ["Vertically inverted (water image)", "Only left-right mirror pair water flips vertical", "Only same exact coin", "Only rotated 90"], 0, "Water flips up-down.", "Reasoning (বুদ্ধিমত্তা)", "Water Image Vertical Flip Top241d", 2),

Q("Formal letter closing 'Yours faithfully' when salutation:", ["Dear Sir/Madam (unknown name)", "Only Dear Ramesh named sincerely pair UK faithful unknown", "Only Dear friend yours lovingly", "Only Respected father pranams"], 0, "Faithfully for unknown.", "English", "Yours Faithfully Unknown Top241d", 2),

Q("Jhargram district (2017 from Paschim Medinipur) known (Jhargram Raj palace forests):", ["Jhargram new district 2017", "Only same old Midnapore all history district 2017 Jhargram", "Only Bankura neighbour", "Only Purulia"], 0, "Jhargram district formed 2017.", "West Bengal (পশ্চিমবঙ্গ)", "Jhargram District 2017 Top241d", 2),

Q("Simon Commission 1928 boycott slogan (Go back Simon) because:", ["No Indian member in commission", "Only Simon PM name commission all British Indians excluded", "Only tax salt 1930", "Only Jallian 1919"], 0, "All-white commission insult.", "History (ভারতের ইতihাস)", "Simon No Indian Boycott Top241d", 2),

Q("Writ Habeas Corpus means courts order:", ["Produce the person (release illegal detention)", "Only stop lower court certiorari", "Only do duty mandamus", "Only office quo warranto"], 0, "Body before court remedy.", "Polity (সংবিধান)", "Habeas Corpus Produce Person Top241d", 2),

Q("Momentum formula p =", ["Mass × Velocity", "Only force ma product momentum mv", "Only energy half mv2 square KE", "Only work fd"], 0, "p=mv quantity motion.", "Science (বিজ্ঞান)", "Momentum Mass Velocity Top241d", 2),

Q("Corbett national park old name (Hailey) first national park India year 1936:", ["India's first National Park (1936)", "Only latest 2020 list Corbett 1936 first Hailey", "Only first zoo Delhi", "Only first biosphere Nilgiri 1986"], 0, "Corbett first park 1936.", "General Knowledge", "Corbett First Park 1936 Top241d", 2),

Q("Mind mapping helps revision by:", ["Connecting ideas visually around centre", "Only rote lines linear map branches association", "Only sleeping notes under pillow myth study active map", "Only colouring waste time tool misuse warning map links"], 0, "Maps show links.", "Pedagogy (शिक्षাশাস্ত्र)", "Mind Map Connect Ideas Top241d", 1),

Q("Backup copies protect against:", ["Data loss (crash/theft)", "Only slow internet speed backup files safety", "Only virus create backup clean version restore", "Only screen break physical files inside loss backup external"], 0, "Backup saves work.", "Computer & ICT", "Backup Data Loss Protect Top241d", 1),

Q("Governing Council NITI includes:", ["All CMs & LGs chaired PM", "Only governors RBI", "Only MPs LS", "Only judges"], 0, "Federal council of states.", "Economy (অर्थনীতি)", "NITI Governing CMs PM Top241d", 2),

Q("বাংলা শিশু সাহিত্য সত্যজিতের ঠাকুরদা ম্যাগাজিন 'সন্দেশ' প্রতিষ্ঠাতা:", ["উপেন্দ্রকিশোর রায়চৌধুরী", "শুধু সুকুমার পুত্র পুনরুজ্জীবন সত্যজিত প্রতিষ্ঠা উপেন্দ্র", "শুধু রবীন্দ্র বালক পত্রিকা অন্য", "শুধু প্রমথ"], 0, "সন্দেশ উপেন্দ্রর সৃষ্টি।", "Bengali (বাংলা)", "Sandesh Upendrakishore Start Top241d", 3),

Q("सुकुमार राय की मृत्यु कम उम्र व पुत्र सत्यजित बचपन: परिवार मेघ?", ["रायचौधुरी साहित्य परिवार बंगाल", "केवल ठाकुर परिवार जोड़ दोनों साहित्य परिवार राय अलग", "केवल बनर्जी", "केवल घोष"], 0, "राय परिवार कला-साहित्य का घर है।", "Hindi / हिन्दी", "Ray Parivar Sahitya Ghar Top241d", 2),

Q("Prime check 29:", ["Prime (divisors 1,29)", "Only 29 odd all prime myth test 29 prime true answer method divide 2,3,5 none", "Only composite 29x1 table", "Only even rule"], 0, "29 is prime.", "Maths", "29 Prime Check Top241e", 2),

Q("Mirror clock 12:00 vertical symmetry image:", ["12:00 same", "Only 6:00", "Only 0:00 format 12h mirror noon same axis hands up", "Only 12:30"], 0, "Symmetry keeps noon.", "Reasoning (বুদ্ধিমত্তা)", "Mirror Clock 12 Same Top241e", 2),

Q("'Yours sincerely' used when letter starts:", ["Dear + name (known person)", "Only Dear Sir unknown faithfully pair sincerely named", "Only Respected Sir exam application formal Indians mixed key naming rule", "Only Hello friend cheers"], 0, "Named = sincerely.", "English", "Yours Sincerely Named Top241e", 3),

Q("Purulia district famous lake & hill (Ayodhya Hills Baghmundi): Chhau heartland:", ["Purulia Ayodhya Hills", "Only Bankura Susunia hill Purulia Ayodhya westmost", "Only Jhargram Belpahari", "Only Birbhum"], 0, "Ayodhya Hills Purulia crown.", "West Bengal (পশ্চিমবঙ্গ)", "Ayodhya Hills Purulia Top241e", 2),

Q("Lala Lajpat Rai died injuries lathi charge protesting (1928 Lahore): commission", ["Simon Commission", "Only Hunter 1919 report protest Simon lathi Lala died", "Only Cripps 1942 offer", "Only Cabinet 1946"], 0, "Lala died anti-Simon.", "History (ভারতের ইতihাস)", "Lala Died Simon Protest Top241e", 3),

Q("Mandamus writ orders public authority to:", ["Do its duty", "Only release prisoner habeas", "Only stop court prohibition higher", "Only remove officer quo"], 0, "Mandamus = we command duty.", "Polity (সংবিধান)", "Mandamus Do Duty Top241e", 2),

Q("Work done formula (force × distance in direction):", ["W = F × d", "Only power wt time work fd", "Only energy mc2", "Only pressure fa"], 0, "Push far, more work.", "Science (বিজ্ঞান)", "Work Force Distance Top241e", 1),

Q("Sundarbans tiger reserve habitat mangrove delta formed rivers:", ["Ganga-Brahmaputra delta", "Only Godavari east delta pair Sundarbans GBM biggest", "Only Mahanadi Bhitarkanika croc", "Only Kaveri"], 0, "World's largest delta.", "General Knowledge", "Sundarbans GB Delta Top241e", 1),

Q("Teach-back method (student explains to others) strengthens:", ["Own mastery (Feynman style)", "Only teacher rest only student teaching reveals gaps learning", "Only show off marks", "Only copy notes"], 0, "Teach to learn deeply.", "Pedagogy (शिक्षাশাস্ত्र)", "Teach Back Mastery Feynman Top241e", 1),

Q("Password safety strong example practice:", ["Long unique passphrase + 2FA", "Only name123 guessable", "Only same all sites reuse breach domino", "Only write on desk public"], 0, "Unique long passwords.", "Computer & ICT", "Strong Password 2FA Top241e", 1),

Q("Aspirational Blocks programme NITI focuses:", ["Backward blocks development push", "Only Delhi blocks building aspirational districts/blocks governance development", "Only sports blocks", "Only tax blocks"], 0, "Develop lagging blocks first.", "Economy (অर्थনীতি)", "Aspirational Blocks NITI Top241e", 3),

Q("সত্যজিত রায়ের জন্ম শতবর্ষ (১৯২১) কলকাতা জন্ম:", ["1921 Kolkata", "শুধু 1955 পাঁচালী ছবি বছর", "শুধু 1901 রবি নোবেল", "শুধু 1971"], 0, "রায়ের জন্ম ১৯২১।", "Bengali (বাংলা)", "Ray Janm 1921 Kolkata Top241e", 1),

Q("सत्यजित राय का जन्म वर्ष फिर स्मरण:", ["1921", "केवल 1955 फिल्म", "केवल 1901", "केवल 1947"], 0, "1921 में जन्मे राय।", "Hindi / हिन्दी", "Ray Janm 1921 Smaran Top241e", 1),

Q("Even divisor count squares: 36 factors count (1,2,3,4,6,9,12,18,36):", ["9 odd (square number sign)", "Only 8 miss self squares odd factors rule", "Only 6", "Only 12"], 0, "Squares have odd factors.", "Maths", "36 Factors 9 Square Top241f", 3),

Q("Direction: North-east opposite direction:", ["South-west", "Only south", "Only west", "Only north-west adjacent"], 0, "Opposite diagonal.", "Reasoning (বুদ্ধিমত্তা)", "NE Opposite SW Top241f", 1),

Q("Email subject line purpose:", ["Brief summary for inbox", "Only full story body in subject practice subject short", "Only signature name end", "Only attachment name only"], 0, "Subject previews message.", "English", "Email Subject Summary Top241f", 1),

Q("Mukutmanipur dam (Kangsabati) tourist spot district:", ["Bankura", "Only Purulia Ajodhya dam Bankura Mukutmanipur", "Only Jhargram Subarnarekha", "Only Paschim Medinipur town"], 0, "Mukutmanipur Bankura blue water.", "West Bengal (পশ্চিমবঙ্গ)", "Mukutmanipur Bankura Dam Top241f", 2),

Q("Bhagat Singh in Delhi Assembly bomb 1929 aim (make deaf hear, not kill) partner:", ["Batukeshwar Dutt", "Only Rajguru Sukhdev execution trio Assembly pair Dutt", "Only Azad pistol", "Only Bose INA"], 0, "Singh-Dutt Assembly bomb.", "History (ভারতের ইতihাস)", "Bhagat Dutt Assembly 1929 Top241f", 3),

Q("Prohibition writ issued by higher court to:", ["Stop lower court exceeding jurisdiction", "Only do duty mandamus", "Only produce body habeas", "Only question office"], 0, "Prohibition prevents excess.", "Polity (সংবিধান)", "Prohibition Stop Lower Court Top241f", 3),

Q("Power formula P = work/time unit watt: faster work means:", ["More power", "Only same energy total power rate time less more", "Only less force always", "Only zero"], 0, "Power is work speed.", "Science (বিজ্ঞান)", "Power Work Rate Time Top241f", 2),

Q("Kaziranga famous one-horned rhino state (Assam Brahmaputra): WB rhino parks Jaldapara-Gorumara smaller:", ["Assam (Kaziranga)", "Only WB Sundarbans tiger", "Only Gujarat lion", "Only MP Kanha tiger"], 0, "Kaziranga rhino capital.", "General Knowledge", "Kaziranga Rhino Assam Top241f", 1),

Q("Error notebook revision (mistake diary) revisit timing best:", ["Same day + spaced weekly revisits", "Only exam night panic diary daily+spaced use", "Only never see shame hide errors repeat", "Only teacher keeps"], 0, "Own mistakes best teacher.", "Pedagogy (शिक्षাশাস্ত्र)", "Error Notebook Spaced Top241f", 1),

Q("Two-factor authentication second factor often:", ["OTP on phone (something you have)", "Only second password same know OTP possession factor", "Only nickname", "Only birthday public info"], 0, "OTP adds second lock.", "Computer & ICT", "2FA OTP Second Lock Top241f", 1),

Q("SDG India Index by NITI measures states on:", ["Sustainable Development Goals progress", "Only cricket scores index development SDG states NITI", "Only tax collection only", "Only rainfall"], 0, "NITI tracks SDG progress.", "Economy (অर्थনীতি)", "NITI SDG India Index Top241f", 3),

Q("ফেলুদা চরিত্র স্রষ্টা সত্যজিত; সহকারী তোপসে ও জটায়ু লেখক:", ["সত্যজিত রায়", "শুধু শরদিন্দু ব্যোমকেশ অন্য গোয়েন্দা", "শুধু সুকুমার পিতা", "শুধু প্রেমেন্দ্র ঘনাদা"], 0, "ফেলুদা সত্যজিতের সৃষ্টি।", "Bengali (বাংলা)", "Feluda Satyajit Srishti Top241f", 1),

Q("फेलुदा का साथी जटायु असली नाम (लालमोहन गांगुली)?", ["लालमोहन गांगुली (जटायु)", "केवल तपेश भतीजा", "केवल मगनलाल खलनायक", "केवल सिधु चाचा"], 0, "जटायु फेलुदा की शान हैं।", "Hindi / हिन्दी", "Jatayu Lalmohan Ganguly Top241f", 3),

];
