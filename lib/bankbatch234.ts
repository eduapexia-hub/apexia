// Batch 235 (Step 262): calendar reasoning, sentence improvement, Murshidabad, Aurangzeb, Supreme Court, light revision, capitals-currencies, Thorndike, presentation design, payments, Pramatha Chaudhuri, Shamsher/Agyeya.
import type { BankQ } from "./questionbank";
function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original", sourceType: "ORIGINAL", difficulty };
}
export const batch234Questions: BankQ[] = [
Q("Leap year has days:", ["366", "365 normal", "364 weeks 52 exact 52 weeks +2 leap", "367"], 0, "Feb 29 adds a day.", "Maths", "Leap Year 366 Days A235", 1),
Q("Non-leap February days:", ["28", "29 leap", "30 months rhyme", "31"], 0, "Ordinary Feb has 28.", "Maths", "February 28 Ordinary A235", 1),
Q("100 years has odd days (calendar 5): century odd days standard:", ["5 odd days (100 years)", "Only 7 zero", "Only 2 leap only trap 100y 124? calendar modules 100y=5", "Only 1 ordinary one year"], 0, "Calendar concept staple.", "Maths", "Hundred Years 5 Odd Days A235", 3),
Q("If today is Thursday, after 30 days weekday (30 mod 7=2):", ["Saturday", "Thursday same 28", "Friday +1", "Sunday +3"], 0, "Two days ahead.", "Reasoning (বুদ্ধিমত্তা)", "Thursday Plus30 Saturday A235", 2),
Q("Calendar repetition: ordinary year calendar repeats after? concept trick (next year starts +1 weekday): Jan 1 next year shifts:", ["One weekday forward", "Same", "Two leap only", "Seven"], 0, "365 = 52 weeks + 1.", "Reasoning (বুদ্ধিমত্তা)", "Next Year Shift One Day A235", 2),
Q("Mirror time 3:00 shows:", ["9:00 (mirror clock 12−x rule)", "Only 3 same symmetric hour hand at 3 mirror 9", "Only 6", "Only 12"], 0, "Mirror reverses clock face.", "Reasoning (বুদ্ধিমত্তা)", "Mirror Time 3 To 9 A235", 2),
Q("Improve: 'He is suffering from fever since three days' → use:", ["for three days (duration)", "since Monday point", "from three days illness suffer pattern", "by"], 0, "For + duration, since + point.", "English", "Suffering For Three Days A235", 2),
Q("Improve: 'I am knowing the answer' →", ["I know the answer (stative verb)", "I am know", "I knows", "No improvement spoken"], 0, "Know is not used in -ing form.", "English", "I Know Not Knowing A235", 1),
Q("Improve: 'She returned back home' → remove redundant:", ["back (return itself means back)", "home place", "she", "No error common speech"], 0, "Return back is repetition.", "English", "Returned Back Redundant A235", 2),
Q("Murshidabad district HQ (Berhampore):", ["Berhampore", "Murshidabad town old capital", "Jangipur subdiv", "Lalbagh palace area"], 0, "Berhampore heads district.", "West Bengal (পশ্চিমবঙ্গ)", "Murshidabad HQ Berhampore A235", 1),
Q("Hazarduari Palace is in:", ["Murshidabad", "Cooch palace", "Malda Gour", "Kolkata museum Victoria"], 0, "Thousand-door palace of Nawabs.", "West Bengal (পশ্চিমবঙ্গ)", "Hazarduari Murshidabad Palace A235", 1),
Q("Murshid Quli Khan shifted capital to (Murshidabad named after him):", ["Murshidabad (from Dhaka, early 1700s)", "Only Delhi Mughal", "Only Calcutta British", "Only Patna"], 0, "Capital bore his name.", "West Bengal (পশ্চিমবঙ্গ)", "Murshid Quli Capital Murshidabad A235", 2),
Q("Aurangzeb's Deccan policy result for Mughals was:", ["Empire overstretched/weakened", "Only instant rich Golconda diamonds simplified", "Only north stronger Rajput friendly contrast Akbar", "Only British entered Delhi directly 1707"], 0, "Long Deccan wars drained empire.", "History (ভারতের ইতিহাস)", "Aurangzeb Deccan Overstretch A235", 2),
Q("Shivaji's guerilla warfare in Sahyadri was called (ganimi kava concept):", ["Guerrilla tactics in hills", "Only open pitched always Palkhed Bajirao later", "Only naval only forts sea side part", "Only Mughal mansab"], 0, "Hill guerrilla beat big armies.", "History (ভারতের ইতihাস)", "Shivaji Guerrilla Sahyadri A235", 2),
Q("Third Battle of Panipat fought between Marathas and:", ["Ahmad Shah Abdali (Durrani)", "Only Babur 1526", "Only British", "Only Nadir Shah 1739 Delhi loot before"], 0, "1761: Maratha vs Abdali.", "History (ভারতের ইতihাস)", "Panipat III Abdali Marathas A235", 1),
Q("Supreme Court of India established/inaugurated in:", ["1950 (28 Jan, two days after Republic)", "Only 1937 Federal Court precursor", "Only 1773 Regulating SC Calcutta British court", "Only 1952 first election"], 0, "SC began 28 January 1950.", "Polity (সংবিধান)", "SC Established 1950 Jan A235", 2),
Q("First Chief Justice of India:", ["Justice H.J. Kania", "Only Mehr Chand Constituent", "Only M. Patanjali first AG confusion Kania CJI", "Only Rajendra Prasad"], 0, "Justice Harilal Jekisundas Kania.", "Polity (সংবিধান)", "First CJI HJ Kania A235", 3),
Q("Supreme Court seats strength sanctioned now (CJI + 33 judges total 34):", ["34 total (including CJI)", "Only collegium 5 news", "Only 25 old books outdated", "Only 31 past amendment"], 0, "Current sanctioned strength 34.", "Polity (সংবিধান)", "SC Strength 34 Judges A235", 3),
Q("Periscope uses (mirrors at 45° in submarine) principle:", ["Reflection from two mirrors", "Only refraction lens telescope", "Only dispersion", "Only TIR fibre"], 0, "Two mirrors bend view path.", "Science (বিজ্ঞান)", "Periscope Two Mirrors Reflect A235", 1),
Q("Optical fibre works on:", ["Total internal reflection", "Only refraction normal escape", "Only reflection plane", "Only magnetism cable internet copper"], 0, "Light trapped inside fibre.", "Science (বিজ্ঞান)", "Optical Fibre TIR A235", 2),
Q("Speed of sound increases with (temperature of air rises):", ["Rises (warmer air faster sound)", "Only falls cold faster trap density moisture nuance exam temperature up speed up", "Only same vacuum 0", "Only light speed"], 0, "Warm air carries sound faster.", "Science (বিজ্ঞান)", "Sound Speed Temperature Rise A235", 2),
Q("Capital of Canada:", ["Ottawa", "Toronto biggest", "Vancouver west", "Montreal French"], 0, "Ottawa, not Toronto.", "General Knowledge", "Capital Canada Ottawa A235", 1),
Q("Currency of Brazil (real):", ["Brazilian Real", "Only Peso neighbours Argentina/Mexico", "Only Dollar USA continent", "Only Euro Portugal language"], 0, "Brazil uses Real.", "General Knowledge", "Brazil Currency Real A235", 2),
Q("Capital of Australia read again as world capital pair Sydney trap: Canberra is in territory (ACT):", ["Australian Capital Territory", "Only NSW Sydney state", "Only Victoria Melbourne", "Only Tasmania island"], 0, "Canberra sits in ACT.", "General Knowledge", "Canberra ACT Territory A235", 2),
Q("Thorndike's Law of Readiness means learner learns best when:", ["Ready/motivated to learn", "Only after effect reward alone separate law", "Only exercise repeat alone", "Only punishment"], 0, "Ready mind learns fast.", "Pedagogy (शिक्षाशास्त्र)", "Thorndike Law Readiness A235", 2),
Q("Law of Exercise is about (practice/repetition strengthens bonds):", ["Practice strengthens learning", "Only readiness mood", "Only reward result effect", "Only insight sudden"], 0, "Use strengthens, disuse weakens (original form).", "Pedagogy (शिक्षাশাস্ত्र)", "Thorndike Law Exercise Practice A235", 1),
Q("Slide font size for class presentation should be:", ["Large enough to read from back (24+ guide)", "Only 8pt fit all notes", "Only 100 title body same", "Only any if colour yellow bg white text contrast trap size+contrast"], 0, "Readable slides, not document pages.", "Computer & ICT", "Slide Font Large Readable A235", 1),
Q("Profit on article: CP 5 SP 6 each ratio profit on CP:", ["20%", "16.7 margin SP key exam CP base", "25", "10"], 0, "1/5 profit.", "Maths", "CP5 SP6 Profit20 B235", 1),

Q("Loss percent if CP 250 SP 200:", ["20%", "25 on SP trap", "50 flat rupees percent", "10"], 0, "50/250 loss.", "Maths", "CP250 SP200 Loss20 B235", 1),

Q("By selling at ₹880 gain 10%: CP:", ["₹800", "₹968 reverse multiply myth divide 1.1", "₹792 10 off", "₹8000"], 0, "880/1.1.", "Maths", "SP880 Gain10 CP800 B235", 2),

Q("Calendar: leap year Feb 29 weekday shift next March 1 vs Feb1 (29 days = +1 weekday):", ["One weekday after Feb 1 +1 (29 mod7=1)", "Only same", "Only +2 ordinary 28", "Only +7"], 0, "29-day month shifts one.", "Reasoning (বুদ্ধিমত্তা)", "Leap Feb Shift One B235", 2),

Q("Clock: minute hand in 15 min moves degrees (6°/min):", ["90°", "Only 15 degrees number trap", "Only 30 hr hand 15", "Only 180"], 0, "Quarter circle in quarter hour.", "Reasoning (বুদ্ধিমত্তা)", "Minute Hand 15min 90 B235", 1),

Q("Water image of MOM word letters look:", ["Same MOM (water image symmetric) —choose MOM unchanged", "Only WOW mirror confusion water flips vertical MOM symmetric letters selected", "Only MOW", "Only OMM"], 0, "M O symmetric vertically (water).", "Reasoning (বুদ্ধিমত্তা)", "Water Image MOM Same B235", 3),

Q("Sentence improvement: 'He is best player in team' needs article:", ["the best (superlative the)", "Only a best one of", "Only no article names", "Only an"], 0, "Superlatives take 'the'.", "English", "He Is The Best Player B235", 1),

Q("'One of my friends (lives/live) abroad' subject one:", ["lives", "live friends plural nearest", "are living", "have"], 0, "Head word is One.", "English", "One Of Friends Lives B235", 2),

Q("'Despite of rain' improve:", ["Despite rain (no of) / in spite of", "Only despite of common Indian error key", "Only because rain", "Only although of"], 0, "Despite takes no 'of'.", "English", "Despite No Of Rain B235", 2),

Q("Katra mosque & Motijheel (Murshidabad heritage):", ["Murshidabad", "Malda", "Birbhum", "Cooch"], 0, "Nawabi remains in Murshidabad.", "West Bengal (পশ্চিমবঙ্গ)", "Katra Motijheel Murshidabad B235", 1),

Q("Jangipur & Raghunathganj subdivisions district:", ["Murshidabad", "Malda north, Jangipur Murshidabad", "Birbhum Rampurhat", "Nadia"], 0, "Jangipur in Murshidabad.", "West Bengal (পশ্চিমবঙ্গ)", "Jangipur Raghunathganj Murshidabad B235", 1),

Q("Bhagirathi river & Berhampore town side:", ["Murshidabad on Bhagirathi", "Only Nadia Mayapur across both banks towns Murshidabad Berhampore", "Only Malda Ganga main before Farakka split read Berhampore Bhagirathi", "Only Hooghly"], 0, "Berhampore sits on Bhagirathi.", "West Bengal (পশ্চিমবঙ্গ)", "Berhampore Bhagirathi Murshidabad B235", 2),

Q("Later Mughals period 'king makers' (Sayyid Brothers) in early 18c Delhi politics:", ["Sayyid Brothers (kingmakers)", "Only Maratha Peshwa court Pune power both powers era Sayyid Delhi key", "Only British residents", "Only Sikh misls Punjab"], 0, "Sayyid brothers made emperors puppets.", "History (ভারতের ইতihাস)", "Sayyid Brothers Kingmakers B235", 3),

Q("Nadir Shah invaded India & looted Delhi in:", ["1739 (Peacock throne/Kohinoor era loot)", "Only 1398 Timur", "Only 1761 Abdali Panipat looser Delhi repeatedly shah 1739", "Only 1803 British Delhi"], 0, "1739 broke Mughal prestige.", "History (ভারতের ইতihাস)", "Nadir Shah Delhi 1739 B235", 2),

Q("Battle of Karnal 1739 was between Nadir Shah and (Mughal emperor):", ["Muhammad Shah (Mughal)", "Only Maratha Bajirao I Delhi raid 1737 separate", "Only Bahadur I start century", "Only Farrukhsiyar Sayyid puppet"], 0, "Karnal opened Delhi to loot.", "History (ভারতের ইতihাস)", "Karnal 1739 Muhammad Shah B235", 3),

Q("SC judge removal (impeachment-like address by Parliament special majority): removal only on grounds (proved misbehaviour/incapacity):", ["Proved misbehaviour or incapacity", "Only PM dislike verdict", "Only retirement rumours", "Only media trial"], 0, "Judges protected by tough removal.", "Polity (সংবিধান)", "SC Judge Removal Misbehaviour B235", 2),

Q("Collegium for SC appointments includes CJI + (four senior-most judges):", ["Four senior-most SC judges", "Only all 34 vote", "Only Law minister cabinet NJAC struck", "Only President staff"], 0, "CJI+4 collegium for SC.", "Polity (সংবিধান)", "Collegium CJI Plus Four B235", 3),

Q("PIL in SC can be started even by (letter/epistolary jurisdiction postcard):", ["Treating a letter/postcard as petition", "Only big advocates only fee", "Only MPs", "Only foreign NGOs direct constitution Indian citizens groups courts discretion key letter PIL famous"], 0, "Postcard PIL humanised courts.", "Polity (সংবিধান)", "Postcard PIL Letter Petition B235", 2),

Q("Endoscope doctors' instrument uses (optical fibres TIR):", ["Optical fibres", "Only X ray always", "Only stethoscope sound", "Only thermometer"], 0, "Fibre cameras see inside body.", "Science (বিজ্ঞান)", "Endoscope Optical Fibres B235", 2),

Q("Mirage in desert is due to (TIR hot air layers):", ["Total internal reflection", "Only refraction simple alone incomplete hot layers TIR exam key mirage", "Only scattering blue", "Only reflection mirror road metal"], 0, "Hot air bends light to fake water.", "Science (বিজ্ঞান)", "Mirage TIR Desert B235", 2),

Q("Lightning seen before thunder because:", ["Light travels faster than sound", "Only sound first starts later cloud delay illusion both same time speed diff", "Only eyes quicker organ reaction small", "Only rain"], 0, "Count gap to estimate storm distance.", "Science (বিজ্ঞান)", "Lightning Before Thunder Speed B235", 1),

Q("Capital of New Zealand:", ["Wellington", "Auckland biggest", "Sydney Australia", "Canberra"], 0, "Wellington capital.", "General Knowledge", "Capital NZ Wellington B235", 1),

Q("Currency of South Africa (rand):", ["Rand", "Only Pound sterling colonial", "Only Dollar", "Only Rupee Mauritius"], 0, "South African Rand.", "General Knowledge", "South Africa Rand Currency B235", 2),

Q("Capital of Egypt & Nile city:", ["Cairo", "Only Alexandria port Greek", "Only Luxor temples south", "Only Giza pyramids suburb Cairo metro key capital Cairo"], 0, "Cairo on Nile.", "General Knowledge", "Capital Egypt Cairo B235", 1),

Q("Law of Effect's practical class use (praise correct answers) is:", ["Reinforce successful behaviour", "Only readiness seating mood", "Only exercise copies volume no feedback effect law result key praise", "Only transfer identical elements other Thorndike theory"], 0, "Success breeds repetition.", "Pedagogy (शिक्षाशास्त्र)", "Law Effect Praise Correct B235", 2),

Q("Trial & Error learning (Thorndike cat puzzle box) learns by:", ["Trying, errors reduce gradually", "Only insight sudden Kohler opposite compare", "Only imitation", "Only language signs"], 0, "Gradual stamping in/out.", "Pedagogy (शिक्षাশাস্ত्र)", "Trial Error Thorndike Cat B235", 2),

Q("Bullet points in slides should be:", ["Short phrases, not full paragraphs", "Only 10 lines each bullet", "Only no bullets essay paste", "Only fonts tiny"], 0, "Slides show skeleton, speaker adds flesh.", "Computer & ICT", "Slide Bullets Short Phrases B235", 1),

Q("UPI payment system developed by (NPCI): full NPCI:", ["National Payments Corporation of India", "Only RBI direct product NPCI umbrella banks owned", "Only Paytm company", "Only NITI app BHIM only one app UPI system NPCI"], 0, "NPCI built UPI rails.", "Economy (অर्थনীতি)", "UPI NPCI Developed B235", 2),

Q("BHIM app name honours (B. R. Ambedkar initials concept): BHIM full:", ["Bharat Interface for Money", "Only Bhim of Mahabharat icon app name official expansion Bharat Interface", "Only Bank Hindi India Money", "Only Bharat Internet"], 0, "BHIM: Bharat Interface for Money.", "Economy (অর্থনীতি)", "BHIM Bharat Interface Money B235", 3),

Q("প্রমথ চৌধুরী সম্পাদিত পত্রিকা:", ["সবুজপত্র", "শুধু বঙ্গদর্শন বঙ্কিম", "শুধু কল্লোল", "শুধু প্রবাসী"], 0, "সবুজপত্রে চলিত ভাষার জয়।", "Bengali (বাংলা)", "Pramatha Sabujpatra B235", 1),

Q("প্রমথ চৌধুরীর ছদ্মনাম:", ["বীরবল", "শুধু পরশুরাম রাজশেখর", "শুধু টেকচাঁদ প্যারি", "শুধু কালাপাহাড়"], 0, "বীরবল নামে তাঁর ব্যঙ্গ বিখ্যাত।", "Bengali (বাংলা)", "Pramatha Birbal Chhadmanam B235", 2),

Q("প্রমথ চৌধুরী বাংলা গদ্যে জোর দিলেন:", ["চলিত ভাষায় লেখা", "শুধু সাধু ক্রিয়া কঠিন", "শুধু ইংরেজি মিশেল", "শুধু ছড়া"], 0, "চলিত গদ্যের সেনাপতি তিনি।", "Bengali (বাংলা)", "Pramatha Chalit Bhasha Jor B235", 2),

Q("Shamsher बहादुर सिंह किस सप्तक/धारा से जुड़े कवि हैं (तार सप्तक प्रयोगवाद सहकवि)?", ["तार सप्तक (प्रयोगवाद)", "केवल छायावाद पंत मंडल", "केवल रीति", "केवल भक्ति"], 0, "Shamsher तार सप्तक के कवि हैं।", "Hindi / हिन्दी", "Shamsher Tar Saptak Kavi B235", 2),

Q("Shamsher की कविता 'अमन का राग' किस भाव की है (शांति)?", ["शांति व मानवता", "केवल युद्ध हुंकार दिनकर", "केवल प्रेम", "केवल हास्य"], 0, "Shamsher शांति के कवि हैं।", "Hindi / हिन्दी", "Shamsher Aman Ka Raag B235", 3),

Q("Muktibodh की लंबी कविता 'अंधेरे में' किस बोध की कविता है?", ["आधुनिक मन/समाज की जटिलता", "केवल प्रकृति सुबह", "केवल भक्ति", "केवल बाल"], 0, "अंधेरे में आधुनिक कविता का शिखर है।", "Hindi / हिन्दी", "Muktibodh Andhere Mein B235", 3),

Q("Marked price ₹500 discount 20% gain still 20%: CP (SP 400 = 120% CP):", ["₹333.33 approx", "Only 400 CP equal SP", "Only 480", "Only 300 exact"], 0, "400/1.2 CP.", "Maths", "MP500 Disc20 Gain20 CP Final235", 3),

Q("Time: clock hands overlap first after 12 (approx 1:05 concept): overlaps in 12h:", ["11 times", "12 every hour counting 12 again boundary", "Only 24 day same half", "Only 10"], 0, "Hands meet 11 times per 12 hours.", "Reasoning (বুদ্ধিমত্তা)", "Clock Overlap 11 Times Final235", 3),

Q("'Cousin brother' phrase in standard English exams is:", ["Just 'cousin' (no brother/sister with cousin)", "Cousin brother correct Indian formal key improve cousin", "Only brother real sibling meaning change", "Only cousin's brother separate person grammar context exam phrase wrong"], 0, "Cousin alone is standard.", "English", "Cousin Not Cousin Brother Final235", 2),

Q("Lalgola & Bhagwangola Ganga border side district:", ["Murshidabad", "Malda Manikchak opposite bank", "Nadia", "Cooch"], 0, "Bhagwangola in Murshidabad.", "West Bengal (পশ্চিমবঙ্গ)", "Bhagwangola Murshidabad Final235", 1),

Q("Ahmad Shah Abdali's invasions total repeated (1748-67 multiple) Panipat was which invasion context (third battle during his series):", ["1761 Panipat his major clash", "Only first 1748 Manupur Sirhind", "Only 1757 Delhi Alamgir", "Only 1767 retire"], 0, "Abdali raided India repeatedly.", "History (ভারতের ইতিহাস)", "Abdali Repeated Invasions 1761 Final235", 3),

Q("Basic Structure Doctrine came in case (Kesavananda Bharati 1973):", ["Kesavananda Bharati case (1973)", "Only Golaknath 1967 FR amend before", "Only Minerva 1980 balance after basic already", "Only ADM 1976"], 0, "1973 saved constitution's soul.", "Polity (সংবিধান)", "Kesavananda Basic Structure 1973 Final235", 3),

Q("Ultrasound in bats & SONAR frequency >20kHz; audible human range:", ["20 Hz to 20,000 Hz", "Only 0-20 infra only", "Only above ultra", "Only 200-2000 speech subset range wide exam"], 0, "Human hearing band.", "Science (বিজ্ঞান)", "Human Hearing 20to20k Final235", 1),

Q("Capital of Kenya & safari (Nairobi): currency Kenya (shilling):", ["Kenyan Shilling", "Only Rand SA", "Only Birr Ethiopia neighbour", "Only Pound"], 0, "Nairobi, shilling pair.", "General Knowledge", "Kenya Nairobi Shilling Final235", 2),

Q("Identical elements theory of transfer (Thorndike) says transfer occurs when:", ["Old & new tasks share elements", "Only never general intelligence Spearman", "Only formal discipline Latin mind muscle old view Thorndike challenged", "Only punishment"], 0, "Shared skills carry over.", "Pedagogy (शिक्षाशास्त्र)", "Thorndike Identical Elements Transfer Final235", 3),

Q("Animations: entrance effect on key point only is good slide practice because:", ["Emphasis without chaos", "Only every word fly in slow class time", "Only sound effects marks", "Only no text photo"], 0, "Animate sparingly to highlight.", "Computer & ICT", "Animate Key Point Only Final235", 1),

Q("RuPay is India's (domestic card network by NPCI):", ["India's own card payment network", "Only foreign Visa always", "Only cash", "Only cheque book"], 0, "RuPay: Indian card rails.", "Economy (অर्थনীতি)", "RuPay India Card Network Final235", 2),

Q("প্রমথ চৌধুরীর 'তেল নুন লকড়ি' প্রবন্ধের ব্যঙ্গ ধাঁচ:", ["সমাজ ও সভ্যতা নিয়ে বীরবলী ব্যঙ্গ", "শুধু রান্নাঘর রেসিপি", "শুধু ভ্রমণ", "শুধু শিশু"], 0, "তেল নুন লকড়ি প্রবন্ধের নামেই ব্যঙ্গ।", "Bengali (বাংলা)", "Pramatha Tel Nun Lakri Final235", 3),

Q("Muktibodh का असली नाम (गजानन माधव मुक्तिबोध):", ["गजानन माधव मुक्तिबोध", "केवल अज्ञेय सच्चिदा पूरा", "केवल शमशेर बहादुर middle", "केवल नागार्जुन वैद्यनाथ"], 0, "Muktibodh का यही पूरा नाम है।", "Hindi / हिन्दी", "BodhiBodh Gajanan Madhav Final235", 3),

Q("Clock: minute hand distance in 15 minutes (quarter circle):", ["90°", "15° time confusion", "60°", "180° half"], 0, "Quarter round 90.", "Maths", "Clock 15 Min 90 Degree Top235b", 1),

Q("Needle/hint reasoning: Water:Thirst :: Food:? (hunger):", ["Hunger", "Only plate", "Only cook", "Only sweet"], 0, "Basic needs pairing.", "Reasoning (বুদ্ধিমত্তা)", "Water Thirst Food Hunger Top235b", 1),

Q("'She is proficient ___ maths' preposition:", ["In", "At ability interchangeable proficiency in used formal", "Of", "From"], 0, "Proficient in.", "English", "Proficient In Maths Top235b", 2),

Q("Farakka Barrage district/link (feeds Bhagirathi-Hooghly):", ["Murshidabad (Farakka)", "Malda town south border both river north Malda Farakka block Murshidabad", "Nadia", "Birbhum"], 0, "Farakka stands in Murshidabad.", "West Bengal (পশ্চিমবঙ্গ)", "Farakka Murshidabad Barrage Top235b", 2),

Q("Ahmad Shah Abdali after Panipat left Delhi to (Shah Alam/nominal) returned homeland:", ["Afghanistan (Kandahar)", "Only Punjab permanent annex Lahore side expeditions returned Kabul", "Only Bengal", "Only Deccan"], 0, "Ahmad Shah Abdali returned to Afghanistan.", "History (ভারতের ইতihাস)", "Abdali Returned Afghanistan Top235b", 3),

Q("TIR happens when light passes denser→rarer at angle greater than:", ["Critical angle", "Only 90 always reflection mirror", "Only 0 normal", "Only refraction angle prism colour"], 0, "Beyond critical: total reflection.", "Science (বিজ্ঞান)", "TIR Greater Critical Angle Top235b", 2),

Q("Switzerland capital (de facto Bern) currency:", ["Swiss franc", "Only euro neighbour Germany", "Only krone Norway", "Only pound UK"], 0, "Bern & franc Switzerland.", "General Knowledge", "Switzerland Bern Franc Top235b", 2),

Q("Trial & error's another name (Thorndike learning):", ["Learning by trial and error (selecting & connecting)", "Only insight sudden Gestalt", "Only latent no performance Tolman", "Only imitation"], 0, "Thorndike theory's popular name.", "Pedagogy (शिक्षাশাস্ত्र)", "Thorndike Trial Error Name Top235b", 1),

Q("Header/Footer PPT difference:", ["Header top (except title slide option), footer bottom", "Only same middle", "Only sound", "Only animation pane both"], 0, "Slide info top/bottom.", "Computer & ICT", "Header Footer PPT Top235b", 1),

Q("Ujjivan? NPCI full form:", ["National Payments Corporation of India", "Only New Public Cash India", "Only National Pension", "Only Press Council"], 0, "NPCI runs retail payments.", "Economy (অर्थনীতি)", "NPCI Full Form Top235b", 1),

Q("প্রমথ চৌধুরীর সম্পাদনা (সবুজ পত্র) বাংলা গদ্যে আনে:", ["চলিত ভাষার প্রতিষ্ঠা", "শুধু সাধু গদ্য ফেরত নতুন পত্র, সবুজ চলিত যুগ", "শুধু ছড়া", "শুধু নাটক"], 0, "সবুজ পত্র চলিতের দুর্গ।", "Bengali (বাংলা)", "Pramatha Sabuj Patra Cholito Top235b", 2),

Q("शमशेर बहादुर सिंह की भाषा-छवि बिंब?", ["बिंब-प्रधान नई कविता", "केवल छंद रीति", "केवल उर्दू शेर मात्र कवि दोनों भाष्य कविता बिंब", "केवल बाल"], 0, "शमशेर बिंबों के कवि हैं।", "Hindi / हिन्दी", "Shamsher Bimb Pradhan Top235b", 3),

Q("Mirror clock: reflection 3:00 shows:", ["9:00", "Only 3 exact symmetry", "Only 6 turn", "Only 12"], 0, "Mirror swaps 3 ↔ 9.", "Maths", "Mirror Clock Three Nine Top235c", 2),

Q("Missing relation: Uncle is called when father's/mother's brother; mother's sister:", ["Aunt", "Only uncle female word", "Only niece reverse next gen", "Only cousin"], 0, "Kinship words basics.", "Reasoning (বুদ্ধিমত্তা)", "Mother Sister Aunt Top235c", 1),

Q("Sentence improvement: 'He did not went' correct:", ["He did not go", "Only He did not went did past double error correct base go", "Only He not went", "Only He did goes"], 0, "Did takes base verb.", "English", "Did Not Go Correct Top235c", 1),

Q("Jangipur subdivision & Sagardighi (thermal plant) district:", ["Murshidabad", "Birbhum Bakreswar side both power plants differ Sagardighi Murshidabad", "Malda", "Hooghly"], 0, "Sagardighi in Murshidabad district.", "West Bengal (পশ্চিমবঙ্গ)", "Sagardighi Murshidabad Thermal Top235c", 3),

Q("Maratha confederacy chiefs: Bhonsle at:", ["Nagpur", "Only Pune Peshwa pair city confederacy map Holkar Indore next", "Only Indore Holkar", "Only Gwalior Scindia"], 0, "Bhonsles centred Nagpur.", "History (ভারতের ইতihাস)", "Bhonsle Nagpur Confederacy Top235c", 3),

Q("Speed light vacuum 3×10⁸ m/s in glass it:", ["Decreases", "Only same everywhere medium slows", "Only zero TIR reflect only travel through decreased", "Only increases"], 0, "Media slow light down.", "Science (বিজ্ঞান)", "Light Slower In Glass Top235c", 1),

Q("Norway capital Oslo currency:", ["Norwegian krone", "Only euro EU country Norway non-EU note", "Only krona Sweden same name spelling Norway krone", "Only franc"], 0, "Oslo-krone Norway.", "General Knowledge", "Norway Oslo Krone Top235c", 2),

Q("Law of Effect's law of exercise partner (use/disuse):", ["Law of Exercise (practice strengthens)", "Only readiness mood", "Only effect result", "Only insight"], 0, "Thorndike Three Laws together.", "Pedagogy (शिक्षাশাস্ত्र)", "Law Of Exercise Practice Top235c", 1),

Q("Slide Sorter view use:", ["Rearrange/order slides visually", "Only speaker notes typing notes page", "Only normal editor main", "Only print paper"], 0, "Sorter shows all slides cards.", "Computer & ICT", "Slide Sorter Rearrange Top235c", 1),

Q("Cashless push: Cheque truncation/image clearing system CTS speeds (physical cheque movement stopped):", ["Cheque clearing electronically", "Only banning cheques legal, CTS image transfer physical stops", "Only cash only", "Only ATM games"], 0, "Cheque images travel, not paper.", "Economy (অर्थনীতি)", "CTS Cheque Image Clearing Top235c", 3),

Q("প্রমথের গদ্যে বুদ্ধির ধার:", ["যুক্তি ও পরিমিত বুদ্ধির গদ্য", "শুধু আবেগ উচ্ছ্বাস", "শুধু বর্ণনা পাঁচালি", "শুধু সংস্কৃত"], 0, "বীরবলের হালকা গভীর গদ্য।", "Bengali (বাংলা)", "Pramatha Buddhir Gadya Top235c", 2),

Q("शमशेर की कविता में 'क्षितिज'?", ["नए क्षितिज/बिंब खोज", "केवल पुरानी रीति दीवार", "केवल बालगीत", "केवल नीति दोहा"], 0, "शमशेर नए बिंब-क्षितिज खोलते हैं।", "Hindi / हिन्दी", "Shamsher Kshitij Bimb Top235c", 3),

Q("Analog clock hour hand 6:30 points:", ["Between 6 and 7", "Only exactly 6 marks time passed moves slowly", "Only 7", "Only 12"], 0, "Hour hand creeps hourly.", "Maths", "Hour Hand 630 Between Top235d", 1),

Q("Opposite pair: Brave : Coward :: Honest : ?", ["Dishonest", "Only brave repeat", "Only truth noun", "Only liar negative word option dishonest pair honesty honest dishonest exact"], 0, "Antonym PAIRS", "Reasoning (বুদ্ধিমত্তা)", "Brave Honest Dishonest Top235d", 1),

Q("Improve: 'I am hearing a noise' stative usual:", ["I hear a noise", "Only I am hearing hearing sense stative note live report exception formal key hear", "Only I hearing", "Only I hears"], 0, "Sense verbs often simple.", "English", "Hear Stative Verb Noise Top235d", 3),

Q("Knock? Raghunathganj town (jute/subdiv) Murshidabad Bhagirathi side—district same:", ["Murshidabad", "Only Jangipur town separate district myth subdivision Murshidabad", "Only North Dinajpur Raiganj sound", "Only Malda"], 0, "Raghunathganj in Murshidabad.", "West Bengal (পশ্চিমবঙ্গ)", "Raghunathganj Murshidabad Top235d", 3),

Q("Holkar capital state:", ["Indore", "Only Gwalior Scindia next", "Only Nagpur Bhonsle", "Only Baroda Gaekwad"], 0, "Holkars from Indore.", "History (ভারতের ইতihাস)", "Holkar Indore Capital Top235d", 3),

];
