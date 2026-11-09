// Batch 246 (Step 273): ages-problems, synonyms, North Dinajpur-Raiganj, Khalji-Tughlaq, Attorney General, heat transfer, badminton, Tagore education, MS Access basics, IMF WorldBank, Atin Bandyopadhyay, Nirala. PWA v18.
import type { BankQ } from "./questionbank";
function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original", sourceType: "ORIGINAL", difficulty };
}
export const batch245Questions: BankQ[] = [
Q("Father 3x son age, sum 48, son age (x+3x=48):", ["12 years", "36 father answer asked son", "16 divide 3 only", "24 half"], 0, "Son = 48/4.", "Maths", "Father 3x Son Sum48 A246", 2),
Q("After 5 years Rina will be 20, present:", ["15", "25 add reverse", "20 statement future copy", "5 age start"], 0, "Subtract future years.", "Maths", "Future Age Minus Present A246", 1),
Q("Series: 1, 1, 2, 3, 5, 8 Fibonacci next:", ["13", "Only 10 double last-ish", "Only 11 +3", "Only 16 power"], 0, "Add previous two.", "Reasoning (বুদ্ধিমত্তা)", "Fibonacci Next 13 A246", 1),
Q("If A>B and B>C then A vs C sure:", ["A > C", "Only A=C possible equal chain greater transit", "Only C>A reverse", "Only unknown equal signs"], 0, "Greater chain transitivity.", "Reasoning (বুদ্ধিমত্তা)", "ABC Greater Chain A246", 1),
Q("Synonym 'Brilliant (idea/student)':", ["Excellent/very intelligent", "Only dark dull opposite", "Only shiny bulb only literal bright intelligent idiom both key excellent", "Only late"], 0, "Brilliant means excellent.", "English", "Synonym Brilliant Excellent A246", 1),
Q("Correct: 'One of the students ___ absent':", ["Was (one singular)", "Only were students plural attraction one was", "Only are", "Only have gone pair"], 0, "One of takes singular.", "English", "One Of Students Was A246", 2),
Q("Raiganj HQ district (North Dinajpur Uttar Dinajpur):", ["Uttar Dinajpur", "Only Dakshin Dinajpur Balurghat pair Raiganj north HQ", "Only Malda south", "Only Jalpaiguri"], 0, "Raiganj North Dinajpur HQ.", "West Bengal (পশ্চিমবঙ্গ)", "Raiganj Uttar Dinajpur HQ A246", 2),
Q("Kulick? Kulik bird sanctuary Raiganj famous (Asian openbill) at:", ["Raiganj (Kulik Bird Sanctuary)", "Only Kolkata zoo", "Only Sundarbans tiger", "Only Darjeeling Singalila red panda"], 0, "Kulik birds near Raiganj.", "West Bengal (পশ্চিমবঙ্গ)", "Kulik Sanctuary Raiganj A246", 3),
Q("Muhammad bin Tughlaq shifted capital Delhi to (Daulatabad/Devagiri experiment):", ["Daulatabad", "Only Agra Sikandra later Mughal Tughlaq Devagiri south capital failed return", "Only Lahore Punjab", "Only Jaunpur Sharqi"], 0, "Capital shift failed painfully.", "History (ভারতের ইতihাস)", "Tughlaq Capital Daulatabad A246", 2),
Q("Token currency (copper jital/brass) experiment & capital shift king:", ["Muhammad bin Tughlaq", "Only Alauddin market control Tughlaq token leather/copper token forgery fail", "Only Babur rupee Sher Shah rupiya standard", "Only Akbar dam"], 0, "Tughlaq ideas ahead failed execution.", "History (ভারতের ইতihাস)", "Token Currency Tughlaq A246", 2),
Q("Attorney General India (Art76 highest law officer) appointed by:", ["President", "Only CJI court", "Only PM personal clerk president appoints AG pleasure", "Only LS vote"], 0, "AG advises Union government.", "Polity (সংবিধান)", "Attorney General President 76 A246", 2),
Q("Advocate General state highest law officer parallel (Art165):", ["State Advocate General (Governor appoints)", "Only AG Delhi state AG governor state law officer", "Only District judge", "Only AG India both levels separate"], 0, "State version of AG.", "Polity (সংবিধান)", "Advocate General State 165 A246", 2),
Q("Heat reaches Earth from Sun by (no medium):", ["Radiation", "Only conduction touch solid vacuum radiation waves", "Only convection fluid air space empty", "Only current wire"], 0, "Radiation crosses vacuum.", "Science (বিজ্ঞান)", "Sun Heat Radiation Vacuum A246", 1),
Q("Sea breeze day: land heats faster air rises sea air moves (convection): due to:", ["Land hotter than sea daytime", "Only sea hotter day night reverse land breeze night sea retains", "Only moon tide daily wind", "Only Earth stop"], 0, "Day breeze sea to land.", "Science (বিজ্ঞান)", "Sea Breeze Day Land Hot A246", 2),
Q("Badminton India star (PV Sindhu earlier) male star (Kidambi Srikanth) game:", ["Badminton", "Only tennis ball shuttle Srikanth badminton Andhra", "Only TT", "Only squash"], 0, "Shuttle stars of India.", "General Knowledge", "Srikanth Badminton India A246", 2),
Q("Saina Nehwal Olympic bronze year (2012 London badminton first India):", ["2012", "Only Sindhu 2016 silver sequence Saina bronze first shuttle medal", "Only 2020 Tokyo team", "Only 2008"], 0, "Saina bronze London.", "General Knowledge", "Saina Bronze 2012 London A246", 2),
Q("Tagore education idea (Santiniketan open air) against (rote bookish) believed learning in:", ["Nature & freedom (naturalistic education)", "Only exam fear Tagore school under trees creativity freedom", "Only only English force mother medium + nature", "Only military"], 0, "Tagore school under sky.", "Pedagogy (शिक्षাশাস্ত्र)", "Tagore Nature Freedom Education A246", 2),
Q("Gandhi Basic Education (Nai Talim Wardha 1937) learning through:", ["Craft/productive work (self reliant)", "Only book free no work Nai Talim craft centred mother tongue free compulsory Zakir", "Only spinning tax charkha symbol craft dignity labour syllabus around craft", "Only English job clerk colonial Gandhi oppose"], 0, "Learning by useful craft.", "Pedagogy (शिक्षাশাস্ত्र)", "Gandhi Nai Talim Craft A246", 3),
Q("MS Access is (database software tables queries):", ["Database Management (DBMS)", "Only spreadsheet Excel grids Access relational DBMS forms reports", "Only presentation", "Only browser"], 0, "Access stores records structured.", "Computer & ICT", "Access Database DBMS A246", 1),
Q("Primary key in database table:", ["Unique ID for each record (no duplicate)", "Only first password key field unique not null Aadhaar style roll primary", "Only colour key legend chart", "Only foreign country key relation other table foreign key distinction"], 0, "Primary key identifies row.", "Computer & ICT", "Primary Key Unique Record A246", 2),
Q("IMF full & role (global money stability loans):", ["International Monetary Fund", "Only International Military Force IMF money HQ Washington loans crisis currency", "Only Indian Money Fund RBI national", "Only trade WTO goods"], 0, "IMF watches world money.", "Economy (অर्थনীতি)", "IMF Monetary Fund Role A246", 1),
Q("World Bank mainly gives (long development loans/projects IBRD): focus:", ["Development projects & poverty reduction", "Only war weapons bank development infra health education poor nations loans grants IDA soft", "Only gold trading market", "Only cricket funds"], 0, "World Bank builds development.", "Economy (অर्थনীতি)", "World Bank Development Loans A246", 1),
Q("অতীন বন্দ্যোপাধ্যায়ের 'নীলকণ্ঠ পাখির খোঁজে' দেশভাগ প্রেক্ষাপট:", ["দেশভাগ ও উদ্বাস্তু জীবন", "শুধু শহর প্রেম", "শুধু শিশু ছড়া", "শুধু রাজবংশ ইতিহাস"], 0, "নীলকণ্ঠ দেশভাগের মহাকাব্য।", "Bengali (বাংলা)", "Atin Nilkantha Deshbhag A246", 2),
Q("অতীন বন্দ্যোপাধ্যায়ের জন্ম (পূর্ববঙ্গ ঢাকা অঞ্চল):", ["পূর্ববঙ্গে (বর্তমান বাংলাদেশ)", "শুধু কলকাতা জন্ম কর্ম বিভাজন শেকড় পূর্ববঙ্গ লেখায় নদী", "শুধু বর্ধমান", "শুধু ত্রিপুরা"], 0, "পূর্ববঙ্গ তাঁর শেকড়।", "Bengali (বাংলা)", "Atin Janm Purba Banga A246", 3),
Q("सूर्यकांत त्रिपाठी 'निराला' की प्रसिद्ध कविता 'राम की शक्ति पूजा' छंद मुक्त?", ["छायावाद की दीर्घ कविता", "केवल छोटा दोहा निराला शक्ति पूजा लंबी कविता छायावाद शक्ति", "केवल ग़ज़ल", "केवल बालगीत"], 0, "निराला शक्ति के कवि हैं।", "Hindi / हिन्दी", "Nirala Ram Shakti Puja A246", 2),
Q("निराला की 'जुही की कली' व 'tोड़ती पत्थर' श्रम नारी चित्र?", ["श्रमिक नारी का सम्मान", "केवल प्रेम कली केवल तोड़ती पत्थर इलाहाबाद नारी श्रम निराला सामाजिक", "केवल राजा स्तुति", "केवल प्रकृति शुद्ध"], 0, "निराला श्रम को पूजते हैं।", "Hindi / हिन्दी", "Nirala Todti Patthar Shram A246", 3),
Q("Sum ages mother+child 35 diff 25 child age (solve (35-25)/2):", ["5 years", "Only 25 mother near diff adult child diff method small=(sum-diff)/2", "Only 30 mother", "Only 10 double child assumption"], 0, "Small = (sum-diff)/2.", "Maths", "Ages Sum Diff Child5 Top246", 3),

Q("Fibonacci check 21 next after 13 (13+8 actually sequence ...8,13 next sums 8+13):", ["21", "Only 18 +5 pattern differences Fibonacci add last two 21", "Only 26 double", "Only 20 round"], 0, "Fibonacci golden chain.", "Reasoning (বুদ্ধিমত্তা)", "Fibonacci 13 Next 21 Top246", 1),

Q("'Brilliant' cut diamond also means bright shining noun phrase 'brilliant student' choose intelligence sense:", ["Very intelligent", "Only gem buyer student metaphor brilliant bright mind", "Only dull weak", "Only absent"], 0, "Context bright mind.", "English", "Brilliant Student Intelligent Top246", 1),

Q("Islamapur & Chopra (Uttar Dinajpur Bihar border) Chopra side district:", ["Uttar Dinajpur", "Only Kishanganj Bihar town across Chopra WB north Dinajpur subdivision Islamapur", "Only Malda", "Only Darjeeling Siliguri"], 0, "Islamapur subdivision Uttar Dinajpur.", "West Bengal (পশ্চিমবঙ্গ)", "Islamapur Chopra Uttar Top246", 2),

Q("Iltutmish? Tughlaq dynasty founder (Ghiyasuddin Tughlaq 1320): after Khalji:", ["Ghiyasuddin Tughlaq", "Only Muhammad bin son famous father founder governor Dipalpur", "Only Firoz nephew later", "Only Babur"], 0, "Tughlaq line begins 1320.", "History (ভারতের ইতihাস)", "Ghiyasuddin Tughlaq Founder Top246", 3),

Q("AG can participate Parliament proceedings (Art88) but cannot:", ["Vote in Parliament", "Only speak never house AG right audience both houses no vote not MP", "Only enter house allowed 88", "Only advise court only govt legal parliament participation special"], 0, "AG speaks, never votes.", "Polity (সংবিধান)", "AG Speak No Vote Art88 Top246", 3),

Q("Land breeze night: sea warmer relative land cools fast wind blows:", ["Land to sea (land breeze)", "Only sea to land day reverse night land cool high pressure sea", "Only hill top always valley mountain night related", "Only no breeze equal late"], 0, "Night breeze land→sea.", "Science (বিজ্ঞান)", "Land Breeze Night To Sea Top246", 2),

Q("Thomas Cup badminton India historic win year (2022 men team):", ["2022", "Only never final 2022 Bangkok beat Indonesia first Thomas Cup Sindhu women Uber separate", "Only 2011 Saina era", "Only 2024 Paris"], 0, "India Thomas Cup 2022 glory.", "General Knowledge", "Thomas Cup India 2022 Top246", 3),

Q("Santiniketan school founded Tagore year (1901 Patha Bhavana):", ["1901", "Only Visva Bharati university 1921 school experimental 1901 five students father Debendranath ashram land", "Only 1913 Nobel after school before Nobel 1901", "Only 1951 central govt VB act university status timeline"], 0, "School before university.", "Pedagogy (शिक्षাশাস্ত्र)", "Santiniketan School 1901 Top246", 3),

Q("Database table rows called (records) columns fields:", ["Records (rows)", "Only cells Excel each row record student one record fields name roll columns", "Only sheets only", "Only keys first col values"], 0, "Row = one full record.", "Computer & ICT", "Database Row Record Top246", 1),

Q("IMF loans currency unit SDR full (Special Drawing Rights basket):", ["Special Drawing Rights", "Only State Dollar Reserve IMF SDR basket USD EUR CNY JPY GBP weighted", "Only Indian rupee SDR global reserve asset 1969", "Only silver coin physical SDR bookkeeping"], 0, "SDR IMF reserve asset.", "Economy (অर्थনীতি)", "SDR Special Drawing IMF Top246", 3),

Q("অতীনের 'মানুষের ঘরবাড়ি' উদ্বাস্তু পুনর্বাসন জীবন:", ["উদ্বাস্তু মানুষের বাসা সংগ্রাম", "শুধু রাজবাড়ি স্থাপত্য মানুষ ঘরবাড়ি দেশভাগ পর কলকাতা বসতি মানবিক", "শুধু শিশু খেলা", "শুধু চাকরি অফিস"], 0, "ঘর হারানো মানুষের গল্প।", "Bengali (বাংলা)", "Atin Manusher Gharbari Top246b", 3),

Q("निराला का उपनाम व जन्म (बंगाल/UP गढ़ाकोला): जन्म स्थान?", ["गढ़ाकोला, उन्नाव (UP)", "केवल काशी प्रसाद निराला उन्नाव गढ़ाकोला बचपन बंगाल महिषादल नौकरी जीवन साहित्य कलकत्ता", "केवल इलाहाबाद माँ सरस्वती पत्रिका संपादन शहर कर्म", "केवल पटना"], 0, "निराला गढ़ाकोला के हैं।", "Hindi / हिन्दी", "Nirala Janm Garhakola Top246b", 3),

Q("Age ratio present A:B=2:3 after? sum ages if total50 A:", ["20", "Only 30 B 3 parts", "Only 25 equal ignore ratio", "Only 10 part value asked A 2x10"], 0, "Part=10 years.", "Maths", "Age Ratio 23 A20 Top246b", 1),

Q("If P<Q<R tallest:", ["R", "Only P first alphabet order symbols chain P smallest R greatest", "Only Q middle", "Only equal signs strict"], 0, "Inequality ladder.", "Reasoning (বুদ্ধিমত্তা)", "PQR Tallest R Top246b", 1),

Q("One student phrase 'one of my friends ___ (singular one)':", ["Is", "Only are friends attraction one is", "Only were books", "Only have car"], 0, "One is pattern burn.", "English", "One Of Friends Is Top246b", 2),

Q("Goalpokher & Karandighi blocks Uttar Dinajpur subdivision (Raiganj/Islampur area Karandighi):", ["Uttar Dinajpur", "Only Dakshin Itahar border Dinajpur both north Karandighi Raiganj subdiv", "Only Malda Habibpur", "Only Cooch Dinhata"], 0, "Karandighi North Dinajpur.", "West Bengal (পশ্চিমবঙ্গ)", "Goalpokher Karandighi Uttar Top246b", 3),

Q("Muhammad bin Tughlaq capital shift cause logic (central empire Devagiri south control) result:", ["Failed, returned Delhi (hardship)", "Only success forever capital Pune modern MB foresight execution distance Delhi empty danger Mongol south logic NCERT debate result return", "Only Agra became Mughal later unrelated", "Only Calcutta port"], 0, "Idea failed in execution.", "History (ভারতের ইতihাস)", "Capital Shift Failed Return Top246b", 3),

Q("State AG appointment Art165 by Governor, AG office term:", ["Pleasure of Governor (no fixed term)", "Only 5 years governor election AG pleasure qualified HC judge no removal procedure constitution silence exam", "Only assembly vote daily", "Only CJI tenure judge security AG political law officer contrast"], 0, "AG holds pleasure office.", "Polity (সংবিধান)", "State AG Pleasure Governor Top246b", 3),

Q("Conduction fastest in solids because particles:", ["Close together vibrations pass", "Only far gas vacuum no conduction liquids slower molecular spacing NCERT metals electrons best", "Only colour black radiation factor", "Only evaporation surface"], 0, "Tight particles pass heat.", "Science (বিজ্ঞান)", "Conduction Solids Close Particles Top246b", 2),

Q("Lakshya Sen badminton (Commonwealth gold 2022) state origin (Uttarakhand hills Almora):", ["Badminton", "Only tennis Lakshya shuttler CWG Birmingham champion Satwik pair doubles different", "Only squash", "Only archery"], 0, "Lakshya shuttle youth star.", "General Knowledge", "Lakshya Sen Badminton CWG Top246b", 2),

Q("Wardha scheme committee chairman education (Zakir Husain Committee 1937):", ["Dr Zakir Husain", "Only Gandhi chair Wardha conference Gandhi scheme Zakir committee report basic education details later president India", "Only Tagore VB", "Only Nehru"], 0, "Zakir shaped Nai Talim report.", "Pedagogy (शिक्षাশাস্ত्र)", "Zakir Husain Wardha Committee Top246b", 3),

Q("Foreign key field links record to:", ["Primary key another table", "Only password foreign country citizenship database relation student class_id foreign to class primary relational join basis", "Only duplicate primary same table auto", "Only sorted key index only physical"], 0, "Foreign key joins tables.", "Computer & ICT", "Foreign Key Links Table Top246b", 3),

Q("World Bank soft loans window IDA for poorest (concessional):", ["IDA (International Development Association)", "Only IBRD market rate IDA credits grants poorest World Bank group arms IFC private MIGA guarantee distinctions", "Only IMF SDR", "Only WTO aid trade"], 0, "IDA helps poorest nations.", "Economy (অर्थনীতি)", "IDA Soft Loans Poorest Top246b", 3),

Q("অতীন বন্দ্যোপাধ্যায় সাহিত্য আকাদেমি (নীলকণ্ঠ উপন্যাস সম্মান):", ["সাহিত্য আকাদেমি পুরস্কার প্রাপক", "শুধু বঙ্কিম পুরস্কার কেবল অতীন সাহিত্য আকাদেমি 2001 নীলকণ্ঠ পাখির খোঁজে জন্য তথ্য", "শুধু শিশু পুরস্কার", "কোনো সম্মান নয়"], 0, "নীলকণ্ঠ সর্বভারতীয় সম্মান পায়।", "Bengali (বাংলা)", "Atin Sahitya Akademi Nilkantha Top246b", 3),

Q("निराला की कविता 'वह तोड़ती पत्थर' स्थान (इलाहाबाद सड़क) नारी:", ["इलाहाबाद में पत्थर तोड़ती नारी", "केवल काल्पनिक महल कविता स्मृति इलाहाबाद देखा श्रम सौंदर्य निराला सरोज स्मृति अलग लंबी", "केवल खेत गाँव", "केवल कारखाना मशीन"], 0, "पत्थर में भी कविता देखी।", "Hindi / हिन्दी", "Nirala Todti Patthar Allahabad Top246b", 3),

Q("Present ages x and x+10 sum 30 younger:", ["10", "Only 20 elder x+10", "Only 15 half ignore 10 gap algebra", "Only 30 sum copy"], 0, "2x+10=30.", "Maths", "Ages x x10 Sum30 Top246c", 2),

Q("Fibonacci wrong term spot 2,3,5,9,13 expected (5+? sequence sums):", ["8 instead of 9", "Only 13 final additions 3+5=8 then 5+8=13 given 9 breaks", "Only 2 first seed pair 2,3 starts valid custom", "Only all primes theme Fibonacci not prime 8 21 composite"], 0, "Add previous two test.", "Reasoning (বুদ্ধিমত্তা)", "Fibonacci Spot Wrong 9 Top246c", 3),

Q("Brilliant diamond phrase 'brilliant idea' exam synonym among opposite 'dull':", ["Dull is antonym (idea sense)", "Only brilliant synonym dull question antonym brilliant excellent dull weak idea light sense both", "Only diamond noun", "Only expensive cost"], 0, "Dual sense brilliance.", "English", "Brilliant Dull Antonym Idea Top246c", 2),

Q("Itahar & Hemtabad Uttar Dinajpur close Dakshin border Itahar in:", ["Uttar Dinajpur", "Only Dakshin Harirampur pair north south Itahar Raiganj sub north side", "Only Malda Ratua", "Only Jalpaiguri"], 0, "Itahar Northern Dinajpur.", "West Bengal (পশ্চিমবঙ্গ)", "Itahar Hemtabad Uttar Top246c", 3),

Q("Jital token currency material (copper/brass billon) Doab tax and token linked reign:", ["Muhammad bin Tughlaq", "Only Sher Shah silver rupiya reform successful contrast Tughlaq token failed counterfeit no state monopoly mint control lessons", "Only Gupta gold dinar", "Only Ashoka punch silver ancient"], 0, "Token failed without control.", "History (ভারতের ইতihাস)", "Token Currency Failure Counterfeit Top246c", 3),

Q("AG qualification (judge HC/SC eligibility citizen) Art76(1) appointed if qualified:", ["Qualified to be SC judge", "Only any lawyer 2y AG highest law officer qualification Supreme judge president appoints eminent jurist route included constitution phrase", "Only MLA", "Only IAS law sec"], 0, "Top law officer top qualification.", "Polity (সংবিধান)", "AG Qualified SC Judge Top246c", 3),

Q("Black clothes hot sun feel hotter because black surfaces:", ["Absorb radiation more", "Only reflect all white black absorb heat emit too hot touch day exam radiation absorption", "Only no sunlight night same experiment sun", "Only thick cloth only winter use black heat absorber solar cooker paint"], 0, "Black absorbs sunlight.", "Science (বিজ্ঞান)", "Black Absorbs Radiation Hot Top246c", 1),

Q("Satwiksairaj & Chirag Shetty badminton pair type:", ["Men's doubles badminton", "Only singles rivals pair Thomas/Asian games golds Sat-Chi world no1 pair", "Only mixed XD one male pair both men", "Only tennis Davis"], 0, "Sat-Chi doubles rockets.", "General Knowledge", "Satwik Chirag Doubles Badminton Top246c", 1),

Q("Nai Talim craft chosen local (spinning agriculture pottery) curriculum integration maths via:", ["Craft-centred correlation all subjects", "Only craft separate PT Nai Talim knowledge through productive work arithmetic measuring cotton accounts science material history geography correlated centre craft", "Only prayer only", "Only English grammar textbook despite mother medium craft"], 0, "One craft teaches all.", "Pedagogy (शिक्षাশাস্ত्र)", "Nai Talim Craft Correlation Top246c", 3),

Q("Query in Access asks database to:", ["Retrieve/filter records matching criteria", "Only question teacher verbal DBMS query SQL select form report output query data extraction", "Only delete all compulsory criteria safe select query vs action query nuance basic retrieve", "Only password lock"], 0, "Queries find records fast.", "Computer & ICT", "Access Query Retrieve Criteria Top246c", 2),

Q("Bretton Woods 1944 created twins (IMF & World Bank) conference country:", ["USA (Bretton Woods New Hampshire)", "Only London Britain Bretton Woods USA 44 nations postwar finance Keynes vs White plans HQ Washington both", "Only Geneva WTO 1995", "Only Delhi NAM"], 0, "1944 rebuilt world finance.", "Economy (অर्थনীতি)", "Bretton Woods IMF WB 1944 Top246c", 3),

Q("অতীনের গল্প ভাষা (পূর্ববঙ্গের নদী মানুষ মুখের টান):", ["নদীমাতৃক পূর্ববঙ্গের জীবন", "শুধু কলকাতা আড্ডা নাগরিক অতীন নৌকা নদী শেকড় ছিন্ন মানুষ ভাষা ছবি", "শুধু পাহাড় উপজাতি", "শুধু রাজবাড়ি"], 0, "শেকড়ের টান তাঁর প্রাণ।", "Bengali (বাংলা)", "Atin Nodi Purba Jiban Top246c", 2),

Q("निराला की 'सरोज स्मृति' किसकी याद में (पुत्री सरोज)?", ["पुत्री सरोज की मृत्यु पर शोक-कविता", "केवल पत्नी मनोहरा निराला सरोज बेटी असामयिक मृत्यु लंबी आत्मकथ्य कविता हिन्दी श्रेष्ठ शोकगीत", "केवल मां", "केवल प्रेमिका काल्पनिक"], 0, "सरोज स्मृति पिता का दर्द है।", "Hindi / हिन्दी", "Nirala Saroj Smriti Putri Top246c", 3),

Q("Twice age trick: Maya 12 brother double after? brother now 2x12:", ["24", "Only 6 half younger word double elder", "Only 14 +2", "Only 12 same"], 0, "Double multiplies present.", "Maths", "Double Age 12 24 Top246d", 1),

Q("Greater chain A>B>C>D smallest:", ["D", "Only A first greatest", "Only C second last", "Only B"], 0, "Ends of inequality.", "Reasoning (বুদ্ধিমত্তা)", "ABCD Smallest D Chain Top246d", 1),

Q("'One of the best players ___ (one)' choose:", ["Is", "Only are players nearby one member singular of-phrase", "Only were all team", "Only have medals"], 0, "One is rule repeat weak point.", "English", "One Best Players Is Top246d", 2),

Q("Kushmandi & Banshihari Dakshin Dinajpur towns (Banshihari): in south district check pair Kushmandi north actually:", ["Kushmandi Uttar, Banshihari Dakshin", "Only both Dakshin option combined districts correctly maps two towns trap Dinajpur split", "Only both Malda", "Only both Jalpaiguri"], 0, "Dinajpur twin district care.", "West Bengal (পশ্চিমবঙ্গ)", "Kushmandi Banshihari Dinajpur Top246d", 3),

Q("Daulatabad old name (Devagiri Yadava fort Maharashtra Aurangabad):", ["Devagiri", "Only Golconda diamond Deccan Devagiri renamed Daulatabad Tughlaq capital geography Maharashtra not WB", "Only Bidar", "Only Delhi Tughlaqabad fort founder city Delhi"], 0, "Devagiri became Daulatabad.", "History (ভারতের ইতihাস)", "Daulatabad Devagiri Old Top246d", 3),

Q("Law officers in court AG duty advice government & represent (Union litigation SC): role:", ["Chief legal adviser Union", "Only judge decides AG argues government advocate law officer Art76 duties president assigned legal", "Only EC counsel private any", "Only police prosecutor district criminal state"], 0, "AG government top counsel.", "Polity (সংবিধান)", "AG Chief Legal Adviser Top246d", 2),

Q("Solar cooker box black inside & glass top works (absorb + trap radiation greenhouse):", ["Black absorbs, glass traps heat", "Only mirror only cooker mirror boosts glass prevents heat escape paint absorb NCERT renewable kitchen", "Only battery electric solar PV panel difference cooker thermal direct panel current", "Only lens burns paper only focal cooker slow box"], 0, "Sun trapped cooks food.", "Science (বিজ্ঞান)", "Solar Cooker Black Glass Top246d", 2),

Q("An Se-young Korean opponent not India; Indian men's singles HS Prannoy famous win (World medal): country:", ["India (HS Prannoy)", "Only Denmark Axelsen Prannoy Kerala Indian Worlds bronze 2023 Thomas star", "Only China Lin", "Only Malaysia Lee state name confusion"], 0, "Prannoy Indian shuttler.", "General Knowledge", "HS Prannoy India Badminton Top246d", 2),

Q("Tagore Visva Bharati motto ancient (Yatra visvam bhavatyekanidam world one nest):", ["World in one nest (global unity)", "Only Bengal only university international Tagore East West meet Santiniketan motto Sanskrit", "Only exam competition nations unity Ashram international scholars China Japan links Cheena Bhavana", "Only job placement slogan"], 0, "World nest education philosophy.", "Pedagogy (शिक्षাশাস্ত्र)", "Visva Bharati World One Nest Top246d", 3),

Q("Form in Access used for:", ["Easy data entry/view record screens", "Only festival form govt online paper database form UI one record fields report print query retrieve distinctions", "Only query SQL only", "Only table raw only"], 0, "Forms friendlier than tables.", "Computer & ICT", "Access Form Data Entry Top246d", 1),

Q("Quota IMF determines member (voting & borrowing access) based mainly:", ["Economic size (quota subscription)", "Only population only India quota IMF share votes SDR allocation contributions relative economy formula GDP etc", "Only gold mines", "Only army"], 0, "Quota is IMF shareholding.", "Economy (অर्थনীতি)", "IMF Quota Voting Borrowing Top246d", 3),

Q("অতীন বন্দ্যোপাধ্যায়ের প্রয়াণ পরেও নীলকণ্ঠ পাখি প্রতীক:", ["হারানো স্বদেশের খোঁজ", "শুধু পাখি বিজ্ঞান গবেষণা উপন্যাস রূপক নীলকণ্ঠ শেকড় মাতৃভূমি স্মৃতি দেশভাগ সাহিত্য", "শুধু শিকার গল্প", "শুধু শিশু ছড়া পাখি"], 0, "নীলকণ্ঠ হারানো ঘরের ডাক।", "Bengali (বাংলা)", "Atin Nilkantha Harano Desh Top246d", 3),

Q("निराला का वास्तविक नाम (सूर्यकांत त्रिपाठी) निराला उपनाम अर्थ?", ["सूर्यकांत त्रिपाठी 'निराला'", "केवल रामधारी दिनकर असली निराला अनोखा स्वभाव कलकत्ता मतवाला निराला नाम सूर्यकांत जन्म नाम", "केवल सूरदास भ्रम सूर्यकांत छायावाद", "केवल अज्ञेय सच्चिदानंद"], 0, "निराला सचमुच निराले थे।", "Hindi / हिन्दी", "Nirala Suryakant Tripathi Naam Top246d", 2),

Q("Age after 10y sum: now son10 father40 after decade sum:", ["70 (each +10)", "Only 50 now sum decade add 20 two persons common trap +10 once", "Only 60 one person", "Only 100 double"], 0, "Every person ages.", "Maths", "After10 Sum Ages 70 Top246e", 2),

Q("Smallest in chain X<Y<Z is:", ["X", "Only Z greater side", "Only Y middle", "Only equal weak sign"], 0, "Less-than ladder reverse reading.", "Reasoning (বুদ্ধিমত্তা)", "XYZ Smallest X Less Top246e", 1),

Q("Pronoun agreement 'Each student brought ___ book' gender neutral modern:", ["Their (singular each common exam traditionally his/his or her)", "Only his only boys class each their accepted modern inclusive old books his answer context WB exams may expect his/her option design their safest neutral here", "Only its things", "Only my speaker"], 0, "Modern exams accept their.", "English", "Each Student Their Book Top246e", 3),

Q("Raiganj University & Kulik in Uttar Dinajpur HQ combined district fact:", ["Raiganj (Uttar Dinajpur)", "Only Balurghat south university Raiganj north district HQ university sanctuary combo geography WB GK", "Only Malda College", "Only Siliguri NBU"], 0, "Raiganj anchors north Dinajpur.", "West Bengal (পশ্চিমবঙ্গ)", "Raiganj University Kulik Uttar Top246e", 2),

Q("Doab tax increase & experiments made Tughlaq (unpopular despite ideas): result reign:", ["Rebellions & empire strain", "Only golden peace only token capital Doab famine timing taxes revolts nobles provinces break later Firoz repair", "Only Mughal start direct no Sultan disorder Timur", "Only Gupta trade"], 0, "Bold ideas poor timing failed.", "History (ভারতের ইতihাস)", "Tughlaq Experiments Rebellion Top246e", 3),

Q("Solicitor General second law officer assists AG (not constitutional post same):", ["Solicitor General of India", "Only AG state district SG statutory/appointed second Union law officer Art76 only AG constitutional nuance exam", "Only CJI deputy judge", "Only ASG first SG after AG hierarchy"], 0, "SG assists AG team.", "Polity (সংবিধান)", "Solicitor General Second AG Top246e", 3),

Q("Thermos flask keeps hot by reducing conduction convection radiation (vacuum+silver):", ["Vacuum between walls stops conduction/convection", "Only ice only cold both hot cold silver radiation vacuum NCERT flask physics kitchen", "Only plastic colour", "Only lid only air escape minor vacuum key walls"], 0, "Flask fights heat paths.", "Science (বিজ্ঞান)", "Thermos Vacuum Silver Top246e", 2),

Q("Treesa-Gayatri Indian pair sport (women doubles badminton):", ["Badminton", "Only tennis Treesa Jolly Gayatri Gopichand shuttle pair CWG medal academy relation father coach Gayatri", "Only TT bat", "Only squash"], 0, "Treesa-Gayatri shuttle pair.", "General Knowledge", "Treesa Gayatri Badminton Pair Top246e", 2),

Q("Rabindranath coeducation & crafts Santiniketan Sriniketan rural reconstruction founded (1922 Elmhirst):", ["Sriniketan rural welfare institute", "Only Patha school Sriniketan agriculture crafts village uplift Tagore rural reconstruction education extension Leonard Elmhirst", "Only Visva central library", "Only Cheena language"], 0, "Education serves villages.", "Pedagogy (शिक्षাশাস্ত्र)", "Sriniketan Rural Tagore Top246e", 3),

Q("Report in Access creates:", ["Printable formatted summary", "Only oral speech report output grouping totals marksheets database reports not entry forms distinction", "Only raw virus scan", "Only query question retrieve reports present results"], 0, "Reports present database nicely.", "Computer & ICT", "Access Report Printable Summary Top246e", 3),

Q("India IMF quota rank among top (approx 8th) SDR currency basket includes India rupee?", ["No, INR not SDR basket (USD EUR CNY JPY GBP)", "Only yes G20 economy basket five currencies INR not included despite big economy reserve currency criteria exports freely usable", "Only only dollar one SDR basket composite value based 5", "Only gold only backing"], 0, "SDR basket has five majors.", "Economy (অर्थনীতি)", "SDR Basket No Rupee Five Top246e", 3),

Q("অতীন পরবর্তী প্রজন্ম পাঠে নীলকণ্ঠ আজও পাঠ্য কারণ:", ["দেশভাগের মানবিক দলিল", "শুধু ভ্রমণ কাহিনি সহজ দেশভাগ ট্রমা শেকড় পরিচয় আজও প্রাসঙ্গিক এপার ওপার সাহিত্য", "শুধু পরীক্ষা নাম মুখস্থ কারণ শিল্প গভীরতা", "শুধু পাখি নাম আকর্ষণ"], 0, "ইতিহাসের কান্না সাহিত্যে বেঁচে।", "Bengali (বাংলা)", "Atin Nilkantha Manabik Dalil Top246e", 1),

Q("निराला ने 'मतवाला' पत्रिका संपादन कलकत्ता से छायावाद युग?", ["कलकत्ता 'मतवाला' से 'निराला' प्रसिद्ध", "केवल सरस्वती प्रयाग मुख्य निराला मतवाला हास्य साहित्य पहचान वहाँ उपनाम दृढ़ জীবন संघर्ष कलकत्ता", "केवल हंस बाद प्रेमचंद", "केवल चाँद"], 0, "मतवाला ने निराला को नाम दिया।", "Hindi / हिन्दी", "Nirala Matwala Kolkata Patrika Top246e", 3),

Q("Age square trick: son age x father x²? age word trap valid ages option concept identify equation from 'father age is square son' if son 6 father:", ["36", "Only 12 double 6 square valid father could 36 rare puzzle constraints adult age plausible", "Only 42 sum", "Only 6 equal"], 0, "Square grows fast ages.", "Maths", "Father Square Son6 36 Top246f", 3),

Q("Transitivity equal: A=B B=C then:", ["A=C", "Only A>C size unknown equality chain identity maths logic", "Only C>A reverse no", "Only B only middle unique"], 0, "Equality chains equal ends.", "Reasoning (বুদ্ধিমত্তা)", "Equality Chain A C Top246f", 1),

Q("'Everyone ___ ready' indefinite singular:", ["Is", "Only are crowd sense everyone singular verb competitive are distraction collective grammar", "Only were always past unknown is present sentence no time is exam", "Only have their plural verb confusion everyone has/is singular indefinite"], 0, "Everyone is one body.", "English", "Everyone Is Ready Singular Top246f", 2),

Q("Dinajpur district split year bifurcated West Dinajpur into Uttar/Dakshin (1992):", ["1992 split", "Only 1947 partition district Radcliffe Dinajpur divided India Bangladesh West Dinajpur later 1992 north south WB admin", "Only 2017 Kalimpong latest", "Only 2002 Medinipur"], 0, "Dinajpur twins 1992.", "West Bengal (পশ্চিমবঙ্গ)", "Dinajpur Split 1992 Uttar Dakshin Top246f", 3),

Q("Copper token failed people (counterfeited at home no recall control) economy lesson:", ["Fake tokens flooded market", "Only king rich only state lost trust token withdrawn exchange loss treasury historic monetary lesson modern currency security monopoly", "Only British banned Delhi sultan not colonial", "Only gold shortage only reason design enforcement"], 0, "Money needs trust control.", "History (ভারতের ইতihাস)", "Token Fake Flood Lesson Top246f", 3),

Q("AG can be removed (pleasure President no fixed tenure Art76):", ["At pleasure of President", "Only judge impeachment protection AG government law officer pleasure no term constitution unlike CAG CEC exam contrasts", "Only LS no confidence ministers collective AG individual not minister", "Only SC collegium"], 0, "AG serves pleasure tenure.", "Polity (সংবিধান)", "AG Pleasure President Tenure Top246f", 3),

Q("Good radiator car engine fins increase (surface area radiate heat): principle:", ["More surface loses heat faster", "Only paint black shade fins surface convection radiation engine cooling fans airflow water coolant combined design black fins area", "Only vacuum stop thermos opposite engine wants lose heat", "Only ice melting only"], 0, "Fins dump heat fast.", "Science (বিজ্ঞান)", "Radiator Fins Surface Heat Top246f", 2),

Q("Commonwealth Games Birmingham Indian badminton mixed/team traditions: Kidambi former world no1 year (2017/18 peak) country:", ["India (Kidambi Srikanth)", "Only China Chen Kidambi Indian world no1 2018 BWF Super series titles Guntur", "Only Denmark Viktor name world ranking nationality fact", "Only Japan Momota"], 0, "Srikanth world No.1 Indian.", "General Knowledge", "Kidambi World No1 India Top246f", 3),

Q("Gandhi craft respect dignity labour aims remove (manual vs mental hierarchy): Basic ed social goal:", ["Dignity of labour equality", "Only cheap child labour abuse danger criticism Nai Talim productive pedagogy not exploitation hours craft learning self support part Gandhi ideals debate exam positive dignity", "Only caste job fix hereditary occupations danger wary craft choice education liberation", "Only British clerk supply reverse oppose"], 0, "Hands and head equal respect.", "Pedagogy (शिक्षাশাস্ত्र)", "Nai Talim Dignity Labour Top246f", 3),

Q("Normalization database reduces (duplication anomalies organizing tables):", ["Data redundancy/duplication", "Only speed only normalization structure rules 1NF tables keys duplicate student address departments integrity advanced Access concept", "Only deletes records archive", "Only Normal temperature"], 0, "Organise data once cleanly.", "Computer & ICT", "Normalization Reduces Duplication Top246f", 3),

Q("World Bank president traditionally nationality (US largest shareholder nominee):", ["American (tradition)", "Only Indian IMF MD Europe tradition WB US president IMF European MD Bretton conventions criticised reform debates factual tradition not rule constitution", "Only British Keynes revenge", "Only Japanese SDR"], 0, "Old Bretton power tradition.", "Economy (অर्थনীতি)", "WB President American Tradition Top246f", 3),

Q("অতীন বন্দ্যোপাধ্যায়ের স্মৃতিকথা ধরন লেখায় নদী বারবার:", ["স্মৃতি ও শেকড়ের টান", "শুধু কাল্পনিক শহর নদী পূর্ববঙ্গ শৈশব হারানো ভূমি তাঁর সৃজন জ্বালানি", "শুধু যুদ্ধ রিপোর্ট", "শুধু রান্না বই"], 0, "নদী তাঁর স্মৃতির ঠিকানা।", "Bengali (বাংলা)", "Atin Smriti Sekar Nodi Top246f", 2),

Q("निराला कविता में छंद तोड़ मुक्तछंद विद्रोह (रबड़ छंद आलोचना)?", ["मुक्त छंद के प्रवर्तक हिंदी में", "केवल दोहा बंधे निराला छंद मुक्ति राम शक्ति लंबा बंधन प्रयोग जुही प्रथम मुक्त गीत विद्रोही स्वभाव साहित्य इतिहास", "केवल ग़ज़ल रदीफ", "केवल संस्कृत वृत्त"], 0, "निराला बंधन तोड़ते हैं।", "Hindi / हिन्दी", "Nirala Mukt Chhand Pravartak Top246f", 3),

];
