// Batch 185 (Step 211) GRAND REVISION 7: all-subject grand packs + WB total + exam temperament
import type { BankQ } from "./questionbank";
function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original", sourceType: "ORIGINAL", difficulty };
}
export const batch184Questions: BankQ[] = [
Q("G7: 15% of 300 plus 20% of 150 =", ["75", "60 claim", "45 claim only first", "90 claim"], 0, "45+30=75.", "Maths", "G7 Percent Sum 75", 1),
Q("G7: Next number 5, 11, 23, 47 (×2+1):", ["95", "94 claim", "93 claim", "100 claim"], 0, "47×2+1=95.", "Reasoning (বুদ্ধিমত্তা)", "G7 Series Times2 Plus1 95", 1),
Q("G7: Synonym of 'RAPID':", ["Swift", "Slow claim", "Late claim", "Weak claim"], 0, "Rapid = swift.", "English", "G7 Rapid Swift Synonym", 1),
Q("G7: WB state animal:", ["Fishing Cat (Baghrol)", "Tiger claim national", "Elephant claim", "Deer claim"], 0, "Fishing cat WB state animal.", "West Bengal (পশ্চিমবঙ্গ)", "G7 WB State Animal Fishing Cat", 2),
Q("G7: Indian National Congress founded year:", ["1885", "1905 claim partition", "1920 claim", "1942 claim"], 0, "INC 1885 Bombay Hume.", "History (ভারতের ইতিহাস)", "G7 INC Founded 1885", 1),
Q("G7: Vice-President is ex-officio chairman of:", ["Rajya Sabha", "Lok Sabha claim", "Cabinet claim", "NITI claim"], 0, "VP chairs Rajya Sabha.", "Polity (সংবিধান)", "G7 VP Rajya Sabha Chairman", 1),
Q("G7: Chemical formula of common salt:", ["NaCl", "KCl claim", "NaOH claim caustic", "HCl claim acid"], 0, "Salt NaCl.", "Science (বিজ্ঞান)", "G7 Salt NaCl Formula", 1),
Q("G7: First person to win Bharat Ratna posthumously list teaching:", ["Verify recipient list from official Padma portal", "Memorise only claim", "Never given claim", "Only alive claim rule"], 0, "Awards verify official sources.", "General Knowledge", "G7 Bharat Ratna Verify Official", 1),
Q("G7: If a topic feels very hard first:", ["Read simplest Apexia lesson then easy practice", "Skip forever claim", "Hard book claim", "Mock only claim"], 0, "Simple first is Apexia method.", "Pedagogy (शिक्षাশাস্ত्र)", "G7 Hard Topic Simple First", 1),
Q("G7: Save school notes file name best:", ["Subject_Chapter_Date clear naming", "Only new1 claim", "Only random claim", "Only emoji claim"], 0, "Clear names find files fast.", "Computer & ICT", "G7 File Naming Subject Chapter", 1),
Q("G7: Kolkata metro was India's:", ["First metro rail (1984)", "Second claim Delhi first", "Only tram claim older separate", "Only bus claim"], 0, "Kolkata first metro India 1984.", "Economy (অর্থনীতি)", "G7 Kolkata First Metro 1984", 1),
Q("গ্র্যান্ড৭: বিদ্যাসাগরের 'বর্ণপরিচয়' প্রকাশ সাল:", ["1855", "শুধু 1900 দাবি", "কেবল 1800 দাবি", "শুধু 1950 দাবি"], 0, "বর্ণপরিচয় 1855 বিদ্যাসাগরের শিশু পাঠ।", "Bengali (বাংলা)", "G7 Vidyasagar Barnaparichay 1855", 1),
Q("ग्रैंड7: मीरा बाई के पद किसके प्रति भक्ति में हैं?", ["श्रीकृष्ण", "केवल राम दावा तुलसी", "केवल शिव दावा", "केवल गुरु दावा"], 0, "मीरा कृष्ण भक्ति की कवयित्री हैं।", "Hindi / हिन्दी", "G7 Mirabai Krishna Bhakti Pad", 1),
Q("G7: Perimeter square side 9 cm:", ["36 cm", "81 claim area", "18 claim", "9 claim"], 0, "4×9=36.", "Maths", "G7 Square Perimeter 36", 1),
Q("G7: Odd one: January March May June:", ["June (30 days rest listed 31)", "January claim", "March claim", "May claim"], 0, "June 30 days.", "Reasoning (বুদ্ধিমত্তা)", "G7 Odd June 30 Days", 1),
Q("G7: Article before 'university' (yoo sound):", ["a university", "an claim vowel letter trap", "the only claim", "no article claim generic one"], 0, "University starts consonant sound yu.", "English", "G7 A University Sound", 2),
Q("G7: Bankura horses terracotta famous centre:", ["Panchmura (Bankura horse)", "Only Bishnupur temple town craft too", "Kolkata claim", "Malda claim"], 0, "Panchmura Bankura horse GI craft.", "West Bengal (পশ্চিমবঙ্গ)", "G7 Panchmura Bankura Horse", 1),
Q("G7: Home Rule League Tilak year:", ["1916", "1905 claim", "1920 claim NCM", "1930 claim"], 0, "Tilak Home Rule 1916 (Besant separate).", "History (ভারতের ইতিহাস)", "G7 Home Rule Tilak 1916", 2),
Q("G7: Attorney General article:", ["76", "75 claim", "78 claim", "72 claim"], 0, "AG Article 76 highest law officer India.", "Polity (সংবিধান)", "G7 Attorney General Article 76", 2),
Q("G7: Mirror image of water is:", ["Lateral inversion idea: left-right flip", "Only colour claim", "Only size claim", "Only vanish claim"], 0, "Plane mirror lateral inversion.", "Science (বিজ্ঞান)", "G7 Mirror Lateral Inversion", 1),
Q("G7: World Environment Day date:", ["5 June", "22 April claim Earth Day pair", "5 Sep claim Teachers", "14 Nov claim"], 0, "Environment Day 5 June.", "General Knowledge", "G7 Environment Day 5 June", 1),
Q("G7: Group study best rule for weak friends:", ["Teach each other & test, no copy", "Only copy claim", "Only chat claim", "Only divide no meet claim"], 0, "Teaching fixes memory strongest.", "Pedagogy (शिक्षাশাস্ত्र)", "G7 Group Teach Test No Copy", 1),
Q("G7: Mobile data saver for study videos & notes:", ["Download on Wi-Fi, read offline", "Only stream claim costly", "Only forward claim", "Only delete claim"], 0, "Offline saves data money.", "Computer & ICT", "G7 Download Wifi Offline Study", 1),
Q("G7: Jute is called WB's:", ["Golden fibre", "White gold claim cotton pair", "Black diamond claim coal pair", "Green gold claim tea"], 0, "Jute golden fibre Bengal.", "Economy (অর্থনীতি)", "G7 Jute Golden Fibre WB", 1),
Q("গ্র্যান্ড৭: মাইকেল মধুসূদনের মহাকাব্য:", ["মেঘনাদবধ কাব্য", "শুধু বনলতা দাবি জীবন", "কেবল গীতাঞ্জলি দাবি", "শুধু চর্যাপদ দাবি"], 0, "মেঘনাদবধ মধুসূদনের মহাকাব্য 1861।", "Bengali (বাংলা)", "G7 Madhusudan Meghnadbadh", 1),
Q("ग्रैंड7: रहीम के दोहे किस नीति पर प्रसिद्ध हैं?", ["जीवन नीति व व्यवहार ज्ञान", "केवल युद्ध दावा", "केवल प्रेम दावा", "केवल भक्ति दावा एकमात्र"], 0, "रहीम दोहे नीति के लिए प्रसिद्ध हैं।", "Hindi / हिन्दी", "G7 Rahim Dohe Niti", 1),
Q("G7: Simple interest doubles money rate 10% time:", ["10 years (SI=principal)", "5 claim CI confusion", "20 claim", "2 claim"], 0, "Maths G7 A185.", "Maths", "G7 SI Double 10pc 10yr A185", 2),

Q("G7: Clock mirror water reasoning image types in WB PSC mix:", ["Practice mirror+water both with letters words", "Only mirror claim water differs vertical teach", "Only guess claim", "Only series claim"], 0, "Reasoning G7 A185.", "Reasoning (বুদ্ধিমত্তা)", "G7 Mirror Water Images Mix A185", 2),

Q("G7: Idiom 'burn the midnight oil':", ["Study/work late night", "Only lamp claim wastage", "Only anger claim", "Only sleep claim"], 0, "English idiom G7 A185.", "English", "G7 Burn Midnight Oil Study A185", 1),

Q("G7: WB flower state pride: Palash linked district belt:", ["Purulia spring Palash red belt", "Only Kolkata claim park", "Only Darjeeling claim rhododendron hills pair teach state flower verify list", "Only Nadia claim"], 0, "WB nature G7 A185 verify.", "West Bengal (পশ্চিমবঙ্গ)", "G7 Palash Purulia Spring Verify A185", 1),

Q("G7: Swadeshi movement started after partition year:", ["1905 Bengal partition", "Only 1911 claim annul", "Only 1947 claim", "Only 1857 claim"], 0, "History G7 A185.", "History (ভারতের ইতিহাস)", "G7 Swadeshi 1905 Partition A185", 1),

Q("G7: Election Commission chief CEC removal like:", ["Supreme Court judge process protection", "Only PM claim remove easy no teach", "Only party claim", "Only governor claim"], 0, "Polity G7 A185.", "Polity (সংবিধান)", "G7 CEC Removal SC Judge A185", 2),

Q("G7: Ozone layer protects from sun:", ["Ultraviolet UV rays", "Only heat claim all", "Only light claim visible needed teach UV harm", "Only radio claim"], 0, "Science G7 A185.", "Science (বিজ্ঞান)", "G7 Ozone UV Protection A185", 1),

Q("G7: National Song Vande Mataram from novel:", ["Anandamath Bankim", "Only Gitanjali claim song Tagore national anthem differ teach", "Only Anand claim author movie", "Only Congress claim write"], 0, "GK song G7 A185.", "General Knowledge", "G7 Vande Mataram Anandamath A185", 1),

Q("G7: TET child pedagogy: learning by doing founder idea Dewey spirit:", ["Experience based learning", "Only rote claim", "Only punish claim", "Only test claim"], 0, "Pedagogy G7 A185.", "Pedagogy (शिक्षাশাস্ত्र)", "G7 Dewey Learning By Doing A185", 2),

Q("G7: Keyboard shortcut save file:", ["Ctrl+S", "Ctrl+P claim print pair", "Ctrl+A claim select", "Ctrl+Z claim undo"], 0, "ICT G7 A185.", "Computer & ICT", "G7 Ctrl S Save A185", 1),

Q("G7: Siliguri chicken neck corridor width strategic why:", ["Connects NE narrow land strip", "Only river claim wide sea teach map", "Only tea claim taste", "Only airport claim"], 0, "Economy corridor G7 A185.", "Economy (অর্থনীতি)", "G7 Chicken Neck NE Corridor A185", 2),

Q("গ্র্যান্ড৭ ক: তারাশঙ্কর ও বিভূতি-মানিক ত্রয়ীর রাঢ়-গ্রাম ধারা:", ["তিন কথাকার গ্রাম বাংলার তিন চোখ", "শুধু একজন দাবি", "কেবল শহর দাবি", "শুধু গোয়েন্দা দাবি"], 0, "তিন মহারথীর গ্রাম বাংলা অমর।", "Bengali (বাংলা)", "G7 Tara Bibhuti Manik Trio A185", 2),

Q("ग्रैंड7 क: सूर-तुलसी-कबीर-मीरा भक्ति चौकड़ी सार:", ["चार संत चार भाव एक भक्ति धारा", "केवल एक दावा सब समान भाव नहीं", "केवल राम दावा कबीर निर्गुण अंतर", "केवल कृष्ण दावा तुलसी राम"], 0, "भक्ति चौकड़ी हिंदी की आत्मा है।", "Hindi / हिन्दी", "G7 Sur Tulsi Kabir Mira Chaukadi A185", 2),

Q("G7: Loss 10% SP 540 CP:", ["600", "594 claim add 10 SP trap base CP teach", "540 claim", "486 claim"], 0, "Maths final G7 A185.", "Maths", "G7 Loss SP540 CP600 Final185", 2),

Q("G7: Statement All cats animals, hasty conclusion 'All animals cats' error type:", ["Reverse/illicit conversion logic", "Only true claim", "Only Venn claim centre", "Only blood claim"], 0, "Logic final G7 A185.", "Reasoning (বুদ্ধিমত্তা)", "G7 All Cats Conversion Error Final185", 2),

Q("G7: Choose correct: 'Neither of them ___ ready'", ["is", "are claim common both sense teach exam singular neither", "were claim", "have claim"], 0, "Agreement final G7 A185.", "English", "G7 Neither Of Them Is Final185", 2),

Q("G7: Cooch Behar palace state merged India year history verify:", ["1949 merger Cooch Behar (textbook)", "Only 1905 claim", "Only 1757 claim", "Only 2011 claim district split Alipurduar later teach"], 0, "WB history final G7 A185.", "West Bengal (পশ্চিমবঙ্গ)", "G7 Cooch Behar Merger 1949 Final185", 2),

Q("G7: Civil Disobedience started Dandi salt date year:", ["1930 March-April Dandi march", "Only 1920 claim NCM", "Only 1942 claim Quit", "Only 1919 claim Jallian"], 0, "History final G7 A185.", "History (ভারতের ইতিহাস)", "G7 Dandi 1930 Salt Final185", 1),

Q("G7: Panchayat election SEC tenure safeguard teaching:", ["State body Art 243K independent conduct", "Only DM claim owns teach DEO machinery differ body", "Only ECI claim local not", "Only court claim"], 0, "Polity final G7 A185.", "Polity (সংবিধান)", "G7 SEC 243K Panchayat Final185", 2),

Q("G7: Greenhouse gas extra main human added:", ["Carbon dioxide CO2 fossil", "Only oxygen claim", "Only nitrogen claim inert main air teach", "Only argon claim"], 0, "Science final G7 A185.", "Science (বিজ্ঞান)", "G7 CO2 Greenhouse Fossil Final185", 1),

Q("G7: Jupiter moons & Saturn rings GK method:", ["Verify changing moon counts CA science", "Fixed forever claim counts update discoveries teach", "Only one claim earth", "Only guess claim"], 0, "GK verify final G7 A185.", "General Knowledge", "G7 Planet Moons Verify Counts Final185", 2),

Q("G7: Blank slate 'Tabula Rasa' Locke child mind idea:", ["Experience writes learning (empiricism)", "Only born genius fixed claim", "Only copy claim", "Only punish claim"], 0, "Locke pedagogy final G7 A185.", "Pedagogy (शिक्षাশাস্ত्र)", "G7 Locke Tabula Rasa Experience Final185", 2),

Q("G7: Screenshot of admit card enough at centre? Rule:", ["Carry printed admit + original ID per notification", "Only phone claim may deny teach print rule", "Only forward claim", "Only photo claim friend"], 0, "Exam ICT final G7 A185.", "Computer & ICT", "G7 Printed Admit Original ID Final185", 1),

Q("G7: Darjeeling Gorkha Hill council & tea tourism economy mix:", ["Hills tea tourism local governance verify bodies", "Only Kolkata claim rule direct teach council exists", "Only tea claim workers owners same no", "Only snow claim"], 0, "Hills economy final G7 A185.", "Economy (অর্থনীতি)", "G7 Darjeeling Tea Tourism Council Final185", 2),

Q("গ্র্যান্ড৭ ক শেষ: অন্নদাশঙ্কর রায়ের ছড়া 'তেলের শিশি ভাঙল বলে' ভাব:", ["শিশু মন ও সমাজের মজার ছড়া প্রজ্ঞা", "শুধু তেল দাবি পণ্য", "কেবল যুদ্ধ দাবি", "শুধু রাজা দাবি"], 0, "অন্নদাশঙ্কর বাংলা ছড়ার জাদুকর।", "Bengali (বাংলা)", "G7 Annadashankar Chhada Wisdom Final185", 2),

Q("ग्रैंड7 क अंत: दिनकर की 'उर्वशी' काव्य सम्मान ज्ञानपीठ मिला:", ["हाँ उर्वशी पर दिनकर को ज्ञानपीठ", "केवल रस्म दावा कुरुक्षेत्र प्रसिद्ध भ्रम", "केवल एक दावा पुरस्कार बाद", "केवल युद्ध दावा"], 0, "दिनकर राष्ट्रकवि व ज्ञानपीठ विजेता हैं।", "Hindi / हिन्दी", "G7 Dinkar Urvashi Jnanpith Final185", 2),

Q("G7: HCF LCM product rule two numbers a b:", ["a×b = HCF×LCM", "Only sum claim", "Only diff claim", "Only square claim"], 0, "Maths cap185.", "Maths", "G7 Product HCF LCM Rule Cap185", 1),

Q("G7: Calendar odd days ordinary year:", ["1", "2 claim leap", "0 claim 400", "7 claim week"], 0, "Calendar cap185 reasoning.", "Reasoning (বুদ্ধিমত্তা)", "G7 Ordinary Year Odd Day 1 Cap185", 1),

Q("G7: 'Look forward to' ends with verb form:", ["Gerund -ing (to is preposition here)", "Only base claim trap to infinitive diff teach", "Only past claim", "Only noun claim always person allowed teach verb ing"], 0, "Forward to ing cap185 English.", "English", "G7 Look Forward To Ing Cap185", 3),

Q("G7: Jalpaiguri district split Alipurduar year textbook:", ["2014 Alipurduar WB 20th district then", "Only 1947 claim", "Only 1905 claim", "Only 2022 claim later splits teach verify current list"], 0, "WB districts cap185 verify.", "West Bengal (পশ্চিমবঙ্গ)", "G7 Alipurduar 2014 District Cap185", 2),

Q("G7: Non Cooperation suspended after Chauri Chaura year:", ["1922", "Only 1920 claim start", "Only 1930 claim", "Only 1919 claim"], 0, "History cap185.", "History (ভারতের ইতিহাস)", "G7 Chauri Chaura 1922 Suspend Cap185", 1),

Q("G7: Zila Parishad district panchayat head elected name WB:", ["Sabhadhipati", "Only DM claim officer differ elected head teach", "Only BDO claim block", "Only mayor claim"], 0, "Panchayat cap185 polity.", "Polity (সংবিধান)", "G7 Zila Sabhadhipati WB Cap185", 2),

Q("G7: Acid rain pH rain normal 5.6 acid below due:", ["CO2 natural mild + SO2 NOx worse", "Only pure claim 7 rain teach natural co2", "Only base claim 9", "Only salt claim"], 0, "Acid rain cap185 science.", "Science (বিজ্ঞান)", "G7 Acid Rain pH56 SO2 Cap185", 3),

Q("G7: Booker Prize Booker winner Indian origin list CA method:", ["Verify Booker official winner year book", "Memorise forwards claim", "Only one claim Arundhati 1997 famous teach more winners", "Only Nobel claim same"], 0, "Awards cap185 GK.", "General Knowledge", "G7 Booker Verify Winner Year Cap185", 1),

Q("G7: Rousseau 'natural education' famous book:", ["Emile", "Only Republic claim Plato pair", "Only Locke claim Essay", "Only Montessori claim method book later"], 0, "Rousseau cap185 pedagogy.", "Pedagogy (शिक्षাশাস্ত्र)", "G7 Rousseau Emile Natural Education Cap185", 3),

Q("G7: Two phones OTP scam family rule Apexia:", ["Never share OTP PIN CVV with any caller", "Only bank claim manager asks no teach bank never", "Only police claim digital arrest no", "Only prize claim"], 0, "OTP family cap185 ICT.", "Computer & ICT", "G7 Never Share OTP Family Cap185", 1),

Q("G7: Tea tourism homestay Darjeeling Dooars helps local:", ["Extra income beyond garden wage/plucking season", "Only owners claim hotels teach homestay local families", "Only foreign claim", "Only tax claim"], 0, "Tea tourism cap185 economy.", "Economy (অর্থনীতি)", "G7 Tea Tourism Homestay Income Cap185", 1),

Q("গ্র্যান্ড৭ ক্যাপ: সুভাষ মুখোপাধ্যায় পদাতিক কবি জনজীবনের স্বর:", ["পদাতিক সুভাষ জন কবিতার পথিক", "শুধু রাজসভা দাবি", "কেবল শিশু দাবি", "শুধু প্রকৃতি একা দাবি জীবনানন্দ তুলনা"], 0, "সুভাষ মুখোপাধ্যায় পদাতিক কবি।", "Bengali (বাংলা)", "G7 Subhas Padatik Jan Kabi Cap185", 1),

Q("ग्रैंड7 कैप: नागार्जुन जनकवि की भाषा जनता के करीब:", ["मैथिली-हिंदी जन स्वर बाबा नागार्जुन", "केवल संस्कृत दावा कठिन", "केवल दरबार दावा", "केवल अंग्रेज़ी दावा"], 0, "नागार्जुन जनता के कवि हैं।", "Hindi / हिन्दी", "G7 Nagarjun Jan Kavi Baba Cap185", 1),

Q("G7: Train pole platform bridge all length add rule final:", ["Pole 0 platform add bridge add train", "Only train claim all cases trap teach", "Only platform claim", "Only speed claim forget length"], 0, "Train rules B185 maths.", "Maths", "G7 Pole Platform Bridge Length Rules B185", 2),

Q("G7: Blood series direction alphabet mixed marathon first label each:", ["Write type on rough before solving set", "Only guess claim mixed PSC", "Only series claim all", "Only skip claim"], 0, "Marathon B185 reasoning.", "Reasoning (বুদ্ধিমত্তা)", "G7 Label Type Mixed Marathon B185", 1),

Q("G7: 'Apex' word meaning top: Apexia brand lesson in exam:", ["Aim highest but start simplest step", "Only shortcut claim", "Only fear claim hard", "Only topper claim"], 0, "Brand motivation B185 English.", "English", "G7 Apex Highest Simple Step B185", 1),

Q("G7: Uttarakhand? WB north hill districts Darjeeling Kalimpong Alipurduar Jalpaiguri belt name:", ["North Bengal region", "Only WB claim south delta teach map", "Only one claim Siliguri city hub", "Only Nepal claim country differ districts India"], 0, "North Bengal B185 WB.", "West Bengal (পশ্চিমবঙ্গ)", "G7 North Bengal Districts Belt B185", 1),

Q("G7: Muslim League founded 1906 city:", ["Dhaka", "Only Lahore claim 1940 resolution pair place differ teach", "Only Aligarh claim university 1875", "Only Karachi claim first session teach"], 0, "League B185 history.", "History (ভারতের ইতিহাস)", "G7 Muslim League Dhaka 1906 B185", 2),

Q("G7: Right to Vote constitutional or legal debate teaching:", ["Legal/constitutional Art 326 adult suffrage base", "Only FR claim Part III not teach distinction", "Only DPSP claim", "Only duty claim"], 0, "Vote right B185 polity.", "Polity (সংবিধান)", "G7 Vote 326 Legal Constitutional B185", 3),

Q("G7: Photosynthesis site chloroplast pigment:", ["Chlorophyll green leaf cells", "Only root claim", "Only flower claim colour petal teach leaf main", "Only stem claim bark"], 0, "Chlorophyll B185 science.", "Science (বিজ্ঞান)", "G7 Chlorophyll Photosynthesis Site B185", 1),

Q("G7: Dadasaheb Phalke award field:", ["Cinema contribution lifetime", "Only literature claim Jnanpith pair", "Only sports claim Arjuna", "Only science claim Bhatnagar"], 0, "Phalke B185 GK.", "General Knowledge", "G7 Dadasaheb Phalke Cinema B185", 1),

Q("G7: Tagore education Santiniketan open air idea:", ["Nature + freedom joyful learning", "Only fear claim gurukul strict no teach Tagore open classes", "Only exam claim early", "Only English claim medium only"], 0, "Tagore edu B185 pedagogy.", "Pedagogy (शिक्षাশাস্ত्र)", "G7 Tagore Open Air Santiniketan B185", 2),

Q("G7: Google Drive Docs Sheets free tier limit aspirant caution:", ["Free storage limited verify current quota official", "Unlimited claim always no teach free tier 15GB known verify", "Only paid claim no free", "Only one file claim"], 0, "Cloud free B185 ICT.", "Computer & ICT", "G7 Google Free Storage Verify B185", 2),

Q("G7: Mahananda & Teesta north WB make Dooars:", ["Fertile but flood prone tea forest belt", "Only desert claim", "Only snow claim city Siliguri plain teach hills rivers", "Only sea claim"], 0, "Dooars geo B185 economy.", "Economy (অর্থনীতি)", "G7 Teesta Mahananda Dooars Flood Tea B185", 2),

Q("গ্র্যান্ড৭ খ: শামসুর রাহমান বাংলাদেশ কবি ও বাংলা কবিতার আধুনিক সেতু (নামে রাহমান বানান সতর্ক):", ["শামসুর রাহমান আধুনিক বাংলা কবিতার বড় নাম", "শুধু পশ্চিমবঙ্গ দাবি ঢাকা কবি teach WB readers world Bengali", "কেবল ছড়া দাবি", "শুধু গদ্য দাবি"], 0, "বাংলা কবিতা সীমানা পেরিয়ে এক।", "Bengali (বাংলা)", "G7 Shamsur Rahman Modern Bengali Poet B185", 2),

Q("ग्रैंड7 ख: त्रिलोचन व शमशेर आधुनिक हिंदी कविता जन-सौंदर्य स्वर:", ["आधुनिक कविता के जनवादी सौंदर्य स्वर", "केवल छाया दावा पहले युग अंतर", "केवल भक्ति दावा", "केवल दरबार दावा"], 0, "आधुनिक हिंदी कविता बहु स्वर है।", "Hindi / हिन्दी", "G7 Trilochan Shamsher Modern Hindi B185", 2),

Q("G7: Percentage point vs percent error news maths:", ["Read base carefully DI current claims", "Same claim trap", "Only add claim", "Only guess claim"], 0, "DI caution B185 final maths.", "Maths", "G7 Percentage Point Base Caution FinalB185", 2),

Q("G7: Syllogism Venn: Some A B, All B C conclusion Some A C:", ["Definitely true (A part inside B inside C)", "Only reverse claim all C A false teach", "Only no claim", "Only possibility claim definite here"], 0, "Syllogism B185 final reasoning.", "Reasoning (বুদ্ধিমত্তা)", "G7 Some A B All B C Some AC FinalB185", 2),

Q("G7: One word exam fear overcome daily vocab method:", ["10 words with sentence use daily", "Only list claim 1000 one day forget teach use", "Only dictionary claim read cover", "Only meaning claim Bengali only need sentence"], 0, "Vocab B185 final English.", "English", "G7 10 Words Sentence Daily FinalB185", 1),

Q("G7: WB PSC Clerkship & WBCS difference aspirant first check:", ["Notification post education age pattern official", "Only name claim same teach posts differ", "Only salary claim guess", "Only Kolkata claim posting"], 0, "Exam families B185 final WB.", "West Bengal (পশ্চিমবঙ্গ)", "G7 WBCS Clerkship Notification Difference FinalB185", 1),

Q("G7: INA Delhi Chalo & Jai Hind slogans linked leader:", ["Subhas Bose INA", "Only Gandhi claim Quit slogan differ Do or Die teach", "Only Nehru claim Purna Swaraj session", "Only Patel claim Bardoli"], 0, "Slogans B185 final history.", "History (ভারতের ইতিহাস)", "G7 Delhi Chalo Jai Hind Bose FinalB185", 1),

Q("G7: Gram Sabha village assembly consists:", ["All adult voters of panchayat area", "Only sarpanch claim", "Only officers claim", "Only men claim women voters include teach"], 0, "Gram Sabha B185 final polity.", "Polity (সংবিধান)", "G7 Gram Sabha All Voters FinalB185", 1),

Q("G7: Malaria parasite transmitted by female Anopheles mosquito & fever cycles:", ["Mosquito vector parasite disease", "Only water claim virus dengue Aedes pair differ teach", "Only air claim bacteria TB", "Only food claim cholera"], 0, "Malaria B185 final science.", "Science (বিজ্ঞান)", "G7 Malaria Anopheles Parasite FinalB185", 1),

Q("G7: SAARC & BIMSTEC India groups GK verify members summits CA:", ["Regional groups current verify official MEA", "Static claim members change teach summit CA", "Only one claim same", "Only sports claim"], 0, "Groups GK B185 final.", "General Knowledge", "G7 SAARC BIMSTEC Verify MEA FinalB185", 2),

Q("G7: Herbart lesson steps vs activity method TET compare essence:", ["Teacher presentation vs child activity balance modern class", "Only one claim always best no context teach blend", "Only rote claim Herbart equals", "Only play claim no aim"], 0, "Methods B185 final pedagogy.", "Pedagogy (शिक्षাশাস্ত्र)", "G7 Herbart Activity Balance FinalB185", 3),

Q("G7: Email attachment size & official form upload fail solution:", ["Compress/rescan PDF under notification limit", "Only send claim any size portal reject teach", "Only photo claim blur unreadable avoid", "Only rename claim size same no"], 0, "Upload B185 final ICT.", "Computer & ICT", "G7 Compress PDF Upload Limit FinalB185", 1),

Q("G7: Kolkata leather complex Bantala & Tangra Chinatown food economy culture:", ["Leather industry east Kolkata + Chinese food heritage", "Only port claim", "Only tea claim", "Only coal claim"], 0, "Kolkata economy B185 final.", "Economy (অর্থনীতি)", "G7 Bantala Leather Tangra Food FinalB185", 1),

Q("গ্র্যান্ড৭ খ শেষ: জসীমউদ্দীনের 'নকশী কাঁথার মাঠ' রূপাই সাজু প্রেম-বেদনা:", ["পল্লীকবির অমর কাব্য গাঁথা প্রেম", "শুধু শহর দাবি", "কেবল যুদ্ধ দাবি", "শুধু রাজকথা দাবি"], 0, "নকশী কাঁথার মাঠ বাংলার মাটির কান্না।", "Bengali (বাংলা)", "G7 Jasimuddin Nakshi Kantha Rupai Saju FinalB185", 1),

Q("ग्रैंड7 ख अंत: केदारनाथ सिंह व आधुनिक कविता गाँव-शहर छवि:", ["आधुनिक जन कविता के सशक्त हस्ताक्षर", "केवल छाया दावा", "केवल भक्ति दावा", "केवल दरबार दावा"], 0, "केदारनाथ सिंह आधुनिक कविता के शिखर हैं।", "Hindi / हिन्दी", "G7 Kedarnath Singh Modern Kavita FinalB185", 1),

Q("G7 GRAND CLOSER 185: Bank milestone after this batch honest:", ["~19,200 explained questions live (18,811+416)", "One lakh claim fake never Apexia rule", "Only attempts claim engine lakhs differ core teach", "Only mock claim 300 per subject engine"], 0, "Closer185 honest milestone.", "General Knowledge", "G7 Grand Closer 185 Milestone 19200", 1),

Q("G7: Final 3-4 month only-Apexia promise condition:", ["Complete lessons + practice + mocks + revision daily honestly", "Only join claim pass guarantee never", "Only last week claim", "Only free claim content enough effort yours tagline"], 0, "Promise condition185.", "Pedagogy (शिक्षাশাস্ত्र)", "G7 3to4 Month Only Apexia Effort 185", 1),

Q("G7: Final WB A-Z no gap means continue after grand7:", ["Every syllabus letter still mapped batch by batch owner mandate", "Stop claim done all forever no CA new teach ongoing", "Only grand claim repeat", "Only old claim notifications change"], 0, "AZ continue185.", "West Bengal (পশ্চিমবঙ্গ)", "G7 AZ No Gap Continue Batches 185", 1),

Q("G7: Final teacher without classroom Apexia content must:", ["Teach explain why in every answer simple first", "Only answer claim letter no why weak fail teach Apexia why rule", "Only tough claim language", "Only video claim none here text teaches"], 0, "Content teaches185.", "English", "G7 Content Teaches Why Simple 185", 1),

Q("G7: Final science history polity all grand7 flash done:", ["All subjects revised one more layer deep", "Only one claim subject", "Only marks claim revision never ends CA", "Only guess claim"], 0, "Grand flash185.", "History (ভারতের ইতিহাস)", "G7 All Subjects Flash Layer 185", 1),

Q("G7: Final maths reasoning English speed with accuracy mantra:", ["Accuracy first speed automatic with practice", "Only speed claim guess negative WBPSC teach", "Only slow claim miss easy", "Only formula claim no practice"], 0, "Mantra185.", "Maths", "G7 Accuracy First Speed Later 185", 1),

Q("G7: Final digital safety verify click share pay motto repeat:", ["Verify official before click pay share always family rule", "Only fast claim", "Only OTP claim share officer no", "Only prize claim trust"], 0, "Digital185 ICT.", "Computer & ICT", "G7 Verify Click Pay Share Family 185", 1),

Q("G7: Final economy jobs skills districts honest closing:", ["Skill + district opportunity + preparation no job guarantee", "Guarantee claim job Apexia never promise teach owner honest rule", "Only Kolkata claim jobs", "Only degree claim enough skill needed"], 0, "Economy close185.", "Economy (অর্থনীতি)", "G7 Jobs Skills Districts Honest Close 185", 1),

Q("গ্র্যান্ড৭ চূড়ান্ত: বাংলা মোট সাহিত্য বঙ্কিম-রবীন্দ্র-শরৎ থেকে আধুনিক ধারা পূর্ণ:", ["পূর্ণ ধারা রিভিশন আরও গভীরে চলবে", "শুধু তিনজন দাবি শেষ নয় চলমান", "কেবল কবিতা দাবি", "শুধু পরীক্ষা দাবি পাঠক মন"], 0, "বাংলা সাহিত্য যাত্রা চলমান ১৮৫।", "Bengali (বাংলা)", "G7 Bengali Total Journey Continue 185", 1),

Q("ग्रैंड7 अंतिम: हिंदी माला भारतेन्दु-प्रेमचंद से आधुनिक कविता तक पूर्ण परत:", ["पूरी परत रिविजन आगे और गहराई", "केवल दो नाम दावा", "केवल कविता दावा", "केवल परीक्षा दावा"], 0, "हिंदी साहित्य यात्रा जारी 185।", "Hindi / हिन्दी", "G7 Hindi Total Journey Continue 185", 1),

Q("G7: Extra: Average of 10 20 30 40 50 quick:", ["30 middle", "25 claim", "40 claim", "150 claim total"], 0, "Extra maths185.", "Maths", "G7 Extra Average 30 Topup185", 1),
Q("G7: Extra: First Indian woman in space Kalpana Chawla origin state link:", ["Born Karnal Haryana (verify GK static)", "Only WB claim", "Only Kerala claim", "Only Punjab claim city confusion"], 0, "Extra GK185.", "General Knowledge", "G7 Extra Kalpana Karnal Topup185", 2),
Q("G7: Extra: WBPSC full form:", ["West Bengal Public Service Commission", "Only Police claim service", "Only Panchayat claim", "Only Private claim"], 0, "Extra WB185.", "West Bengal (পশ্চিমবঙ্গ)", "G7 Extra WBPSC Full Form Topup185", 1),
];
