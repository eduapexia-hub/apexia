// Batch 227 (Step 254): SI, number series, phrases, Malda, Jahangir-Shah Jahan, state legislature, light, cricket, Piaget, charts, fiscal policy, Bankim, Tulsidas.
import type { BankQ } from "./questionbank";
function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original", sourceType: "ORIGINAL", difficulty };
}
export const batch226Questions: BankQ[] = [
Q("SI on ₹4000 at 5% for 3y:", ["₹600", "₹200 a year miss", "₹630 CI diff", "₹4600 amount"], 0, "4000×5×3/100.", "Maths", "SI 4000 5pct 3y 600 A227", 1),
Q("Principal ₹2000, SI ₹400, rate 5%: time:", ["4 years", "2 years", "5 years", "10 years"], 0, "T = 400×100/(2000×5).", "Maths", "SI Time 4 Years 2000 A227", 2),
Q("Amount after SI: P 3000, r 10%, t 2:", ["₹3600", "₹3300 one yr", "₹3630 CI", "₹6000"], 0, "SI 600 + principal.", "Maths", "Amount SI 3600 2y A227", 1),
Q("Series 1, 3, 6, 10, 15, __:", ["21", "18 add3 flat", "20", "25 square"], 0, "Triangular numbers +2,+3,+4,+5,+6.", "Reasoning (বুদ্ধিমত্তা)", "Triangular Series 21 A227", 2),
Q("Series 100, 50, 25, 12.5, __:", ["6.25", "10 subtract", "5", "0 end"], 0, "Halving each time.", "Reasoning (বুদ্ধিমত্তা)", "Halving Series 6.25 A227", 1),
Q("Next prime after 13:", ["17", "15 composite", "19 skip 17", "14"], 0, "Primes: 13, 17, 19.", "Reasoning (বুদ্ধিমত্তা)", "Next Prime After 13 A227", 1),
Q("Phrase 'in the long run' means:", ["Over a long period/finally", "Marathon only race", "Run fast", "Long road trip"], 0, "Time idiom.", "English", "In The Long Run Finally A227", 1),
Q("'At a loss' phrase means:", ["Confused/unable to explain", "Only shop loss money literal also confusion key", "Always profit", "Lost station"], 0, "At a loss = puzzled.", "English", "At A Loss Confused A227", 2),
Q("Verb phrase 'look into the matter' means:", ["Investigate", "See inside box", "Ignore", "Print paper"], 0, "Look into = investigate.", "English", "Look Into Investigate A227", 1),
Q("Malda district is famous for:", ["Mangoes (Fazli/Langra)", "Only tea", "Only silk Murshidabad neighbour", "Only apples"], 0, "Malda is mango land.", "West Bengal (পশ্চিমবঙ্গ)", "Malda Mangoes Famous A227", 1),
Q("Gour (Gauda), old capital ruins, is in:", ["Malda", "Nadia Plassey", "Murshidabad Nawab", "Birbhum"], 0, "Gauda ruins lie in Malda.", "West Bengal (পশ্চিমবঙ্গ)", "Gour Gauda Ruins Malda A227", 1),
Q("English Bazar is HQ town of:", ["Malda", "Murshidabad Berhampore", "Raiganj", "Balurghat"], 0, "English Bazar = Malda HQ.", "West Bengal (পশ্চিমবঙ্গ)", "English Bazar Malda HQ A227", 1),
Q("Jahangir's real name:", ["Salim", "Khurram Shah Jahan birth", "Aurangzeb Alamgir", "Babur Zahir"], 0, "Prince Salim became Jahangir.", "History (ভারতের ইতিহাস)", "Jahangir Real Name Salim A227", 1),
Q("Shah Jahan built Taj Mahal in memory of:", ["Mumtaz Mahal", "Nur Jahan aunt step", "Jodha Akbar mother popular", "Roshanara daughter"], 0, "Taj honours Mumtaz Mahal.", "History (ভারতের ইতিহাস)", "Taj Mumtaz Mahal Memory A227", 1),
Q("Red Fort of Delhi was built by:", ["Shah Jahan", "Akbar Agra fort earlier", "Aurangzeb", "Lodi tombs"], 0, "Shah Jahan built Shahjahanabad's fort.", "History (ভারতের ইতihাস)", "Red Fort Shah Jahan Built A227", 1),
Q("State Legislative Council is also called:", ["Vidhan Parishad", "Vidhan Sabha assembly", "Lok Sabha", "Zilla Parishad"], 0, "Upper house of state = Parishad.", "Polity (সংবিধান)", "Vidhan Parishad Council State A227", 1),
Q("West Bengal has (legislature type):", ["Unicameral (only Vidhan Sabha)", "Bicameral council exists UP Bihar type", "No assembly Governor rule", "Only panchayat"], 0, "WB has one house since 1969.", "Polity (সংবিধান)", "WB Unicameral Legislature A227", 2),
Q("Vidhan Sabha normal term:", ["5 years", "6 RS style", "4", "Permanent"], 0, "Assembly lasts 5 years.", "Polity (সংবিধান)", "Vidhan Sabha Term 5 Years A227", 1),
Q("Which colour has longest wavelength (visible):", ["Red", "Violet shortest", "Green mid", "Yellow"], 0, "Red light bends least.", "Science (বিজ্ঞান)", "Red Longest Wavelength A227", 2),
Q("Sky appears blue due to:", ["Scattering of blue light", "Reflection of sea", "Only dust", "Absorption red only night"], 0, "Air scatters blue most (Rayleigh).", "Science (বিজ্ঞান)", "Sky Blue Scattering A227", 1),
Q("Danger signals are red because red:", ["Scatters least, visible far", "Only festival colour", "Cheapest paint", "Only stop police law"], 0, "Red travels farthest in fog.", "Science (বিজ্ঞান)", "Red Signal Visible Far A227", 2),
Q("First Cricket World Cup India won captain:", ["Kapil Dev (1983)", "Dhoni 2011 second", "Ganguly 2003 final", "Azhar"], 0, "Kapil lifted 1983 cup at Lord's.", "General Knowledge", "Kapil Dev 1983 Captain A227", 1),
Q("Sachin Tendulkar's nickname:", ["Master Blaster / Little Master", "Only Wall Dravid", "Only Prince", "Only Captain Cool Dhoni"], 0, "Cricket's Little Master.", "General Knowledge", "Sachin Master Blaster A227", 1),
Q("Cricket pitch length:", ["22 yards (20.12 m)", "20 yards round", "100 feet", "11 yards"], 0, "22 yards between wickets.", "General Knowledge", "Cricket Pitch 22 Yards A227", 1),
Q("Piaget's first stage (0–2 years):", ["Sensorimotor", "Preoperational 2-7", "Concrete 7-11", "Formal 11+"], 0, "Babies learn via senses & action.", "Pedagogy (शिक्षাশাস্ত्र)", "Piaget Sensorimotor First A227", 1),
Q("Object permanence develops in (Piaget stage):", ["Sensorimotor", "Formal only teens", "Concrete school", "Preop egocentric"], 0, "Hidden toy still exists—sensorimotor win.", "Pedagogy (शिक्षাশাস্ত्र)", "Object Permanence Sensorimotor A227", 2),
Q("Bar chart best shows:", ["Comparison between categories", "Only trend one line better line graph cousin bar compares amounts exam key categories", "Only parts pie", "Only steps flow"], 0, "Bars compare groups.", "Computer & ICT", "Bar Chart Comparison Categories A227", 1),
Q("SI ₹2500, rate 6%, time 2y interest:", ["₹300", "₹150", "₹315 CI", "₹2800"], 0, "2500×6×2/100.", "Maths", "SI 2500 6pct 300 B227", 1),

Q("Doubling SI in 5 years: rate (100/5):", ["20%", "5%", "10%", "50%"], 0, "Rate = 100/time.", "Maths", "SI Double 5y Rate20 B227", 1),

Q("Amount formula SI (A = P + PRT/100) if P=1000 SI=200 A:", ["1200", "800 difference", "200 only", "120"], 0, "Amount adds interest.", "Maths", "Amount 1000 plus 200 B227", 1),

Q("Series: 7, 14, 28, 56, __:", ["112", "84 +28 flat", "63", "70"], 0, "Doubling series.", "Reasoning (বুদ্ধিমত্তা)", "Series Seven Doubling 112 B227", 1),

Q("Missing: 2, 3, 5, 7, 11, 13 are (primes) next:", ["17", "15", "16", "21 odd all prime myth 21=3x7"], 0, "Prime chain.", "Reasoning (বুদ্ধিমত্তা)", "Prime Chain Next 17 B227", 1),

Q("If 1 Jan is Monday, 8 Jan is:", ["Monday (7 days same weekday)", "Sunday day before count", "Tuesday", "Friday"], 0, "Weeks repeat weekdays.", "Reasoning (বুদ্ধিমত্তা)", "Jan1 Mon Jan8 Monday B227", 1),

Q("'By and large' phrase means:", ["Generally/on the whole", "Near sea ships buy", "Big & small shop", "Side by side only"], 0, "General sense phrase.", "English", "By And Large Generally B227", 1),

Q("'In a nutshell' means:", ["Briefly", "Inside nut food", "Hard shell crack exam long", "Secret"], 0, "Short summary phrase.", "English", "In A Nutshell Briefly B227", 1),

Q("'Out of question (old usage no possibility) vs out of the question': standard modern 'out of the question' means:", ["Impossible", "Only extra question paper bonus", "Always possible", "Out syllabus"], 0, "Modern idiom = impossible.", "English", "Out Of The Question Impossible B227", 3),

Q("Adina Mosque (Sikandar Shah) at Pandua is in:", ["Malda (Pandua)", "Murshidabad", "Nadia", "Hooghly Pandua namesake clash Hooghly Pandua station diff Adina Malda"], 0, "Adina ruins in Malda.", "West Bengal (পশ্চিমবঙ্গ)", "Adina Mosque Pandua Malda B227", 2),

Q("Baro Sona & Choto Sona mosques region (Gour):", ["Malda", "Birbhum", "Bankura", "Cooch"], 0, "Gour-Lakhnauti heritage in Malda.", "West Bengal (পশ্চিমবঙ্গ)", "Baro Choto Sona Malda Gour B227", 2),

Q("Farakka Barrage is in (Murshidabad-Malda edge official district Murshidabad side, near Malda test care):", ["Murshidabad district side (feeder canal Jangipur)", "Malda HQ town claim", "Only Bihar", "Only Bangladesh"], 0, "Farakka sits in Murshidabad vicinity.", "West Bengal (পশ্চিমবঙ্গ)", "Farakka Murshidabad Side Edge B227", 3),

Q("Nur Jahan's real name:", ["Mehr-un-Nissa", "Mumtaz nephew generation", "Jodha Bai popular name debates", "Roshanara"], 0, "Mehr-un-Nissa became Nur Jahan.", "History (ভারতের ইতihাস)", "Nur Jahan Mehrunnissa Real B227", 2),

Q("Jahangir's court painter (Mansur animal/bird master):", ["Ustad Mansur", "Only Abul Hasan portrait title Nadir", "Only Bishandas envoy Persia", "Only Daswanth Akbar"], 0, "Mansur painted nature finely.", "History (ভারতের ইতihাস)", "Ustad Mansur Jahangir Painter B227", 3),

Q("Pietra dura (inlay work) Taj architecture work bloomed under:", ["Shah Jahan", "Only Babur garden", "Only Lodi", "Only British marble"], 0, "Stone inlay crowned Mughal art.", "History (ভারতের ইতihাস)", "Pietra Dura Shah Jahan B227", 2),

Q("Which states in India have Legislative Councils (bicameral set includes):", ["UP, Bihar, Maharashtra, Karnataka, AP, Telangana (6)", "Only WB", "Only all states same", "Only Kerala"], 0, "Six states are bicameral today.", "Polity (সংবিধান)", "Six States Councils India B227", 3),

Q("Vidhan Parishad member term:", ["6 years", "5 assembly", "2", "Permanent life"], 0, "Council members sit 6 years.", "Polity (সংবিধান)", "Vidhan Parishad Term 6y B227", 1),

Q("Governor can nominate to Vidhan Parishad (1/6 from literature/art etc Art 171):", ["One-sixth members nominated", "Only all elected MLAs", "Only 12 RS copy number", "Only judges"], 0, "Art 171 composition rule.", "Polity (সংবিধান)", "Governor Nominate Sixth Council B227", 3),

Q("Dispersion splits white light into:", ["7 colours (spectrum VIBGYOR)", "Only 3 RGB screen model light mixing confusion prism spectrum school 7", "Only blue", "Only red"], 0, "Prism shows VIBGYOR.", "Science (বিজ্ঞান)", "Dispersion Seven Colours B227", 1),

Q("Primary colours of light (additive RGB): Red, Green &:", ["Blue (screen RGB—design no-blue rule does not alter science fact)", "Only Yellow pigment RYB art school confusion", "Only Black", "Only White"], 0, "Light primaries are RGB.", "Science (বিজ্ঞান)", "Primary Light RGB Science B227", 2),

Q("Rainbow is seen opposite to (sun behind observer rain ahead):", ["Sun (antisolar point)", "Only moon night", "Only east fixed mornings west evening logic sun opposite", "Only north"], 0, "Rainbow arcs opposite sun.", "Science (বিজ্ঞান)", "Rainbow Opposite Sun B227", 2),

Q("1975 Cricket WC final winner West Indies beat:", ["Australia", "England host final Pak semi memory", "India 1983", "New Zealand"], 0, "WI beat Australia at Lord's 1975.", "General Knowledge", "CWC 1975 WI Beat Australia B227", 2),

Q("Most Cricket World Cups won team:", ["Australia", "India 2", "West Indies 2 early", "England 1"], 0, "Australia leads WC titles.", "General Knowledge", "Australia Most World Cups B227", 1),

Q("T20 World Cup first winner (2007):", ["India", "Pakistan final opponent", "Australia white ball kings ODI", "England 2010"], 0, "Dhoni's young India won 2007.", "General Knowledge", "T20 WC 2007 India First B227", 1),

Q("Piaget concrete operational child (7-11) masters conservation of:", ["Quantity/volume (same water new glass)", "Only abstract algebra formal", "Only object permanence baby", "Only ego speech"], 0, "Concrete kids conserve quantity.", "Pedagogy (शिक्षाशास्त्र)", "Piaget Conservation Concrete B227", 2),

Q("Egocentrism (can't see other's view) is Piaget's feature of:", ["Preoperational stage", "Formal teen", "Sensorimotor reflex only", "Concrete logic masters reversibility opposite"], 0, "Preop children centre on self-view.", "Pedagogy (शिक्षাশাস্ত्र)", "Egocentrism Preoperational Piaget B227", 2),

Q("Line graph best shows:", ["Change over time (trend)", "Only parts pie", "Only categories bar comparison may also time categories key trend line", "Only steps"], 0, "Lines show trends.", "Computer & ICT", "Line Graph Trend Time B227", 1),

Q("Fiscal policy is made by:", ["Government (budget/tax-spending)", "Only RBI repo monetary pair", "Only SEBI", "Only banks public"], 0, "Fiscal = government's purse.", "Economy (অর্থনীতি)", "Fiscal Policy Government B227", 1),

Q("Monetary policy in India is by:", ["RBI", "Only Finance Ministry budget", "Only NITI", "Only SBI"], 0, "RBI controls money & rates.", "Economy (অর্থনীতি)", "Monetary Policy RBI B227", 1),

Q("বঙ্কিমচন্দ্রের 'আনন্দমঠ' উপন্যাসে গান:", ["বন্দে মাতরম্", "জনগণমন রবী", "আমার সোনার", "ধন ধান্যে"], 0, "আনন্দমঠ থেকেই জাতীয় গান।", "Bengali (বাংলা)", "Bankim Anandamath Vande B227", 1),

Q("বঙ্কিম সম্পাদিত পত্রিকা:", ["বঙ্গদর্শন", "শুধু সবুজপত্র প্রমথ", "শুধু কল্লোল আধুনিক", "শুধু প্রবাসী"], 0, "বঙ্গদর্শন বাংলার যুগ খুলে দেয়।", "Bengali (বাংলা)", "Bankim Bangadarshan Patrika B227", 2),

Q("বঙ্কিমের প্রথম উপন্যাস (ইংরেজি Rajmohan's Wife / বাংলা দুর্গেশনন্দিনী first Bangla novel exam key):", ["দুর্গেশনন্দিনী (প্রথম বাংলা উপন্যাস তাঁর)", "রাজমোহনের স্ত্রী ইংরেজি first work clue both read question বাংলা says Durgesh", "কপালকুণ্ডলা পরে", "দেবী পরের"], 0, "দুর্গেশনন্দিনী ১৮৬৫-তে প্রকাশিত।", "Bengali (বাংলা)", "Bankim Durgeshnandini First B227", 2),

Q("Tulsidas किस भाषा में लिखे (रामचरितमानस अवधी)?", ["अवधी", "केवल ब्रज सूर", "केवल संस्कृत वाल्मीकि", "केवल मैथिली विद्यापति"], 0, "मानस अवधी में जन-जन तक पहुँचा।", "Hindi / हिन्दी", "Tulsidas Awadhi Manas B227", 1),

Q("Tulsidas का 'विनय पत्रिका' भाव:", ["भक्ति व आत्मनिवेदन", "केवल युद्ध नीति", "केवल ज्योतिष", "केवल हास्य"], 0, "विनय पत्रिका हृदय की पुकार है।", "Hindi / हिन्दी", "Tulsidas Vinay Patrika B227", 2),

Q("Tulsidas किसके भक्त हैं (राम)?", ["मर्यादा पुरुषोत्तम राम के", "केवल कृष्ण सूर", "केवल शिव", "केवल शक्ति"], 0, "तुलसी राम के अनन्य भक्त हैं।", "Hindi / हिन्दी", "Tulsidas Ram Bhakt B227", 1),

Q("Interest difference SI-CI concept year 1 equal closes: P=2000 r10 t1 CI amount:", ["2200", "2210 year2 interest-on-interest starts", "2000", "2400"], 0, "Year 1 both 200 interest.", "Maths", "CI Year1 2200 Final227", 1),

Q("Day puzzle: day before yesterday was Sunday: today:", ["Tuesday", "Monday yesterday", "Wednesday tomorrow", "Sunday"], 0, "Count two days forward.", "Reasoning (বুদ্ধিমত্তা)", "Before Yesterday Sunday Tuesday Final227", 1),

Q("'To turn a deaf ear' means:", ["Ignore/refuse to listen", "Ear medicine", "Hear loud best", "Only music off"], 0, "Refusal idiom.", "English", "Turn Deaf Ear Ignore Final227", 1),

Q("Silk industry & malaria history town Malda silk worm product is (Mango + silk dual identity):", ["Mulberry silk", "Only tasar Purulia", "Only muga Assam golden", "Only matka all WB share district fame Malda silk known"], 0, "Malda: mangoes & silk.", "West Bengal (পশ্চিমবঙ্গ)", "Malda Mulberry Silk Dual Final227", 2),

Q("Aurangzeb's religious policy vs Akbar in exams is often contrasted as:", ["Orthodox turn vs Akbar's sulh-i-kul tolerance", "Both same identical", "Only trade ports", "Only music bans solely define policy simplified compare anchor"], 0, "Exam comparison staple.", "History (ভারতের ইতihাস)", "Aurangzeb Akbar Contrast Tolerance Final227", 3),

Q("Council of Ministers in state is headed by:", ["Chief Minister", "Governor nominal head aid-advice", "Speaker", "Chief Secretary bureaucrat"], 0, "CM leads state executive.", "Polity (সংবিধান)", "State CoM Chief Minister Final227", 1),

Q("Violet colour scattering in sky is (more than blue but sky looks blue because eyes/sun spectrum—classic school answer remains scattering of):", ["Blue light most notably for sky colour", "Only violet full eye catches science nuance violet scatters more but ozone/eye—simple key blue", "Only red long", "Only green"], 0, "School GK: blue scattering.", "Science (বিজ্ঞান)", "Sky Scattering Blue School Final227", 2),

Q("Dhoni is called (Captain Cool & finisher):", ["Captain Cool", "Only Wall", "Only Master Blaster Sachin", "Only Dada Ganguly"], 0, "Dhoni's calm made him Captain Cool.", "General Knowledge", "Dhoni Captain Cool Final227", 1),

Q("Formal operational Piaget stage begins approx:", ["11+ years (abstract thinking)", "0-2 senses", "2-7 preop", "Only 25 adults"], 0, "Teens reason abstractly.", "Pedagogy (शिक्षাশাস্ত्र)", "Piaget Formal 11plus Abstract Final227", 2),

Q("Pie chart is best for:", ["Parts of a whole (percent share)", "Only time trend line", "Only ranks", "Only map routes"], 0, "Pie slices show shares.", "Computer & ICT", "Pie Chart Parts Whole Final227", 1),

Q("Budget speech & finance bill route: money matters first presented in:", ["Lok Sabha", "Rajya Sabha equal money origin", "Only state assemblies", "Only RBI press"], 0, "Money starts in Lok Sabha.", "Economy (অর্থনীতি)", "Money Matters Lok Sabha Final227", 1),

Q("বঙ্কিম উপাধি (সাহিত্য সম্রাট):", ["সাহিত্য সম্রাট বঙ্কিমচন্দ্র", "শুধু বিদ্রোহী কবি নজরুল", "শুধু পল্লী", "শুধু কিশোর"], 0, "বঙ্কিম বাংলা উপন্যাসের সম্রাট।", "Bengali (বাংলা)", "Bankim Sahitya Samrat Final227", 1),

Q("Tulsidas की अन्य कृति 'गीतावली व कवितावली'—कवितावली किस कांड-वर्णन/रामकथा से जुड़ी?", ["रामकथा पद्य संग्रह", "केवल कृष्ण लीला", "केवल नीति दोहे रहीम", "केवल वीर रासो"], 0, "कवितावली राम की कथा गाती है।", "Hindi / हिन्दी", "Tulsidas Raghuvansh Kumar Kavitavali Final227", 3),

Q("SI on ₹10,000 at 7% for 2y:", ["₹1400", "₹700", "₹1449 CI", "₹7000"], 0, "Thousand×7×2.", "Maths", "SI 10000 7pct 1400 Top227b", 1),

Q("Rate if SI ₹900 on ₹6000 in 3y:", ["5%", "15% one yr illusion", "3%", "6%"], 0, "900/(6000×3).", "Maths", "SI Rate 5 From 900 Top227b", 2),

Q("Series: 81, 27, 9, 3, __:", ["1", "0", "6 minus", "27/9 mis"], 0, "Divide by 3.", "Reasoning (বুদ্ধিমত্তা)", "Series 81 Divide3 One Top227b", 1),

Q("Odd days in ordinary year (365 mod 7):", ["1 odd day", "2 leap", "0", "7"], 0, "Year shifts weekday by 1.", "Reasoning (বুদ্ধিমত্তা)", "Ordinary Year 1 Odd Day Top227b", 2),

Q("'Flesh and blood' phrase:", ["Human nature/own family", "Only meat shop", "Only horror", "Only anatomy lab"], 0, "Phrase for kin/human feelings.", "English", "Flesh And Blood Human Top227b", 1),

Q("'Hue and cry' means:", ["Loud public protest/outcry", "Colours paint", "Silent", "Only police siren vehicle"], 0, "Uproar phrase.", "English", "Hue And Cry Outcry Top227b", 1),

Q("Mango research & Malda silk care: Malda's mango GI star (Fazli):", ["Fazli mango", "Only Himsagar WB collective state fruit fame Malda Fazli GI", "Only Alphonso Maharashtra king common topper confusion regional GI Malda", "Only Dasheri UP"], 0, "Fazli is Malda's GI pride.", "West Bengal (পশ্চিমবঙ্গ)", "Fazli Mango GI Malda Top227b", 2),

Q("Ratua & Harishchandrapur blocks are in:", ["Malda", "Murshidabad", "Uttar Dinajpur", "Dakshin Dinajpur"], 0, "Northern Malda blocks.", "West Bengal (পশ্চিমবঙ্গ)", "Ratua Harishchandrapur Malda Top227b", 1),

Q("Dara Shikoh (Shah Jahan son, Upanishads translator) lost succession to:", ["Aurangzeb", "Only Murad brother ally phase", "Only Shah Shuja Bengal governor", "Only British"], 0, "Succession war crowned Aurangzeb.", "History (ভারতের ইতihাস)", "Dara Lost To Aurangzeb Top227b", 2),

Q("Shivaji & Aurangzeb era: Purandar treaty (1665) between Shivaji and (Jai Singh Mughal):", ["Mirza Raja Jai Singh", "Only Afzal Khan Bijapur earlier", "Only Shaista Khan", "Only Dilir Khan"], 0, "Jai Singh negotiated Purandar.", "History (ভারতের ইতihাস)", "Purandar Treaty Jai Singh Top227b", 3),

Q("State Assembly can be dissolved before 5y by:", ["Governor (on constitutional situations/CM advice losing majority)", "Only speaker own will", "Only ECI campaign", "Only HC"], 0, "Dissolution power with Governor.", "Polity (সংবিধান)", "Assembly Dissolved Governor Top227b", 2),

Q("Speaker of Vidhan Sabha is elected by:", ["Members of the Assembly", "Only Governor nominates CM party", "Only voters direct separate ballot misconception MLA elect within house", "Only CJ"], 0, "House chooses Speaker.", "Polity (সংবিধান)", "Vidhan Speaker Elected MLAs Top227b", 1),

Q("Primary rainbow colours order outer to inner starts:", ["Red outer to violet inner", "Violet outer reverse secondary bow", "Only blue top sky", "Only green centre only statement full arc"], 0, "Red rides rainbow top.", "Science (বিজ্ঞান)", "Rainbow Red Outer Violet Top227b", 2),

Q("Twinkling & refraction star position: apparent star position is (slightly higher than actual due refraction):", ["Apparent higher than real", "Only lower", "Only same vacuum", "Only sideways"], 0, "Air bends light upward illusion.", "Science (বিজ্ঞান)", "Star Apparent Higher Refraction Top227b", 3),

Q("2023 Cricket World Cup host & winner:", ["Host India, winner Australia", "Host Australia winner England", "Host England winner NZ", "Host India winner India jinx 2011 home repeat claim"], 0, "Australia beat India in Ahmedabad final.", "General Knowledge", "CWC 2023 Australia Beat India Top227b", 2),

Q("Most runs in international cricket (Sachin records) nickname God's game person is:", ["Sachin Tendulkar", "Only Virat modern chaser", "Only Bradman average king historical", "Only Dhoni"], 0, "Sachin tops run mountains.", "General Knowledge", "Sachin Most Runs Intl Top227b", 1),

Q("Assimilation vs accommodation (Piaget learning balance): accommodation means:", ["Change schema to fit new experience", "Only fit old schema assimilation pair both needed", "Only ignore disequilibrium", "Only copy peers"], 0, "Mind adjusts its boxes.", "Pedagogy (शिक्षাশাস্ত्र)", "Accommodation Change Schema Piaget Top227b", 3),

Q("Equilibration in Piaget drives (cognitive balance restoration):", ["Development through imbalance & rebalancing", "Only sitting balance cerebellum word clash subject psych", "Only equal marks", "Only exam equilibrium physics"], 0, "Curiosity rebalances mind.", "Pedagogy (शिक्षাশাস্ত्र)", "Equilibration Piaget Development Top227b", 3),

Q("Column chart = bar chart orientation in Excel general (vertical bars):", ["Vertical bars for column chart", "Only horizontal line", "Only pie", "Only scatter dots relation"], 0, "Columns stand vertical.", "Computer & ICT", "Column Chart Vertical Excel Top227b", 1),

Q("Deficit financing broadly means govt (borrowing/printing to fill gap—RBI era modern FRBM care):", ["Financing gap via borrowing (and historically printing)", "Only surplus saving", "Only tax cuts free revenue rise promise", "Only exports"], 0, "Gap filled by borrowing.", "Economy (অর্থনীতি)", "Deficit Financing Borrowing Gap Top227b", 2),

Q("FRBM Act aims at (fiscal discipline targets deficit):", ["Controlling fiscal deficit/debt", "Only free spending", "Only RBI rates", "Only GST"], 0, "FRBM keeps government debt leash.", "Economy (অর্থনীতি)", "FRBM Fiscal Discipline Deficit Top227b", 3),

Q("বঙ্কিমের 'কৃষ্ণকান্তের উইল' চরিত্র-জগৎ:", ["গোবিন্দলাল-ভ্রমর-রোহিণী ত্রিভুজ", "শুধু দেবদাস পার্বতী শরৎ", "শুধু সীতারাম শেষ", "শুধু রাজসিংহ ইতিহাস"], 0, "কৃষ্ণকান্তের উইল মনস্তাত্ত্বিক উপন্যাস।", "Bengali (বাংলা)", "Bankim Krishnakanter Will Top227b", 2),

Q("বঙ্কিমের 'বিষবৃক্ষ' নাগেন্দ্র-কুন্দনন্দিনী-সূর্যমুখী জগতের ধরন:", ["সামাজিক উপন্যাস", "শুধু ইতিহাস যুদ্ধ", "শুধু ছড়া", "শুধু ভ্রমণ"], 0, "বিষবৃক্ষ ঘরের বিষের কথা।", "Bengali (বাংলা)", "Bankim Bishabriksha Samajik Top227b", 2),

Q("Tulsidas के गुरु परंपरा (नरहरिदास/नरहर्यानंद कथा): मानस की कथा किससे सुनी परंपरा (शिव-पार्वती कथा भी ग्रंथ में):", ["शिव ने पार्वती को कही कथा (ग्रंथ आरंभ)", "केवल अकबर दरबार आदेश", "केवल अंग्रेज अनुवाद", "केवल वाल्मीकि संस्कृत प्रत्यक्ष प्रति मानस स्वतंत्र अवधी सृजन"], 0, "मानस शिव-कथा से आरंभ होती है।", "Hindi / हिन्दी", "Tulsidas Manas Shiv Katha Top227b", 3),

Q("Tulsidas का जन्म स्थान परंपरा (राजापुर चित्रकूट/सोरों मतभेद—पाठ्य सामान्य सोरों/राजापुर): exam anchor जन्म:", ["सोरों (परंपरागत) / राजापुर मत भी", "केवल काशी मृत्यु असी घाट", "केवल अयोध्या राम जन्म स्वयं", "केवल दिल्ली"], 0, "तुलसी जन्म पर परंपराएँ मिलती हैं।", "Hindi / हिन्दी", "Tulsidas Janm Parampara Top227b", 3),

Q("Principal where SI 1200 rate 8 time 3 (P = I×100/RT):", ["₹5000", "₹1200", "₹9600", "₹4000"], 0, "120000/24 = 5000.", "Maths", "Find Principal SI1200 Top227c", 2),

Q("Century leap year rule: 2000 was leap because divisible by:", ["400", "Only 100 enough 1900 trap", "Only odd", "Only 4 stop"], 0, "Century years need ÷400.", "Reasoning (বুদ্ধিমত্তা)", "Leap 2000 Divisible 400 Top227c", 2),

Q("'Rank and file' means:", ["Ordinary members/people", "Only army parade height", "Only files office", "Only ranks toppers merit"], 0, "Common members phrase.", "English", "Rank And File Ordinary Top227c", 1),

Q("Chanchal & Samsi side district:", ["Malda", "Cooch", "Bankura", "Howrah"], 0, "Malda north towns.", "West Bengal (পশ্চিমবঙ্গ)", "Chanchal Samsi Malda Top227c", 1),

];
