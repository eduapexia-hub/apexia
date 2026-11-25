// Apexia Step 89 — Content Batch 63: linear equations / cause-effect / question tags / Bhawaiya-Bhatiali music / drain of wealth / FR-DPSP conflict / respiration / demography / self-peer assessment / cloud safety / census / Rabindra Nritya Natya / Mohan Rakesh. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch62Questions: BankQ[] = [
// ── Linear Equations & Graphs ──
Q("Solve: 3x − 7 = 11", ["4", "6", "5", "3"], 1, "3x = 18 → x = 6.", "Maths", "Linear Equations", 1),
Q("Two numbers sum 36, difference 6. Larger?", ["15", "21", "18", "24"], 1, "(36+6)/2 = 21.", "Maths", "Linear Equations", 2),
Q("Equation 2x + 3y = 12; if x=3, y=", ["2", "3", "1", "4"], 0, "6+3y=12 → y=2.", "Maths", "Linear Equations", 1),
Q("Parallel lines in graph have:", ["Same slope", "Intersect once", "Same intercept only", "Perpendicular slope"], 0, "Equal slopes never meet.", "Maths", "Linear Equations", 2),
Q("Solve pair: x+y=10, x−y=4", ["x=7,y=3", "x=6,y=4", "x=8,y=2", "x=5,y=5"], 0, "Add equations: 2x=14.", "Maths", "Linear Equations", 2),
Q("Slope of line y = 5x + 2 is:", ["2", "5", "7", "1/5"], 1, "y=mx+c form.", "Maths", "Linear Equations", 2),
Q("Cost of 2 pens & 3 pencils is ₹34; 3 pens & 2 pencils cost ₹41. Price of one pen?", ["₹8", "₹10", "₹9", "₹11"], 3, "Add: 5 pens + 5 pencils = ₹75, so pen+pencil = ₹15. Subtract: pen − pencil = ₹7. Hence pen = ₹11.", "Maths", "Linear Equations", 3),
Q("Graph of x = 4 is:", ["Horizontal line", "Vertical line x=4", "Diagonal", "Circle"], 1, "All points have x-coordinate 4.", "Maths", "Linear Equations", 2),

// ── Cause & Effect ──
Q("I: Heavy rain in hills. II: River in plains flooded. Relation:", ["I cause, II effect", "II cause", "Unrelated", "Both effects of common no link"], 0, "Hill rain swells rivers.", "Reasoning (বুদ্ধিমত্তা)", "Cause & Effect", 1),
Q("I: Student practised mock tests weekly. II: Her exam speed improved. Likely:", ["Practice caused improvement", "Improvement caused practice time-travel", "No relation possible ever", "Coincidence proven"], 0, "Temporal, plausible mechanism.", "Reasoning (বুদ্ধিমত্তা)", "Cause & Effect", 2),
Q("I: Prices of onions rose. II: Government imported onions. Relation:", ["II caused I", "I prompted II (effect-response)", "Unrelated", "Both independent of market"], 1, "Policy response to price rise.", "Reasoning (বুদ্ধিমত্তা)", "Cause & Effect", 2),
Q("I: It is Sunday. II: School is closed. In exam causality:", ["Sunday is regular cause-pattern for closure", "Closure causes Sunday", "Both random", "Sunday effect of school"], 0, "Weekly holiday causation.", "Reasoning (বুদ্ধিমত্তা)", "Cause & Effect", 1),
Q("I: Factory opened in town. II: Many shops opened nearby. Best link:", ["Shops caused factory past", "Factory jobs/income caused shop growth (indirect effect)", "No link ever", "Both caused by river only proof"], 1, "Economic multiplier chain.", "Reasoning (বুদ্ধিমত্তা)", "Cause & Effect", 3),
Q("Common-cause trap: I: Ice cream sales up. II: Drowning cases up. True explanation:", ["Ice cream causes drowning", "Summer heat is common cause of both", "Drowning sells ice cream", "Direct cause proven"], 1, "Correlation ≠ causation classic.", "Reasoning (বুদ্ধিমত্তা)", "Cause & Effect", 3),
Q("I: Vaccination drive completed in village. II: Disease cases fell next season. Relation strength:", ["Plausible cause-effect (with mechanism & timing)", "Impossible", "Disease caused drive afterwards only", "Unrelated declared always"], 0, "Public health causal pattern.", "Reasoning (বুদ্ধিমত্তা)", "Cause & Effect", 2),
Q("I: Alarm rang at 6. II: Rina woke up. If alarm set by her last night, II's cause includes:", ["Only alarm sound proximate (set as planned cause)", "Waking caused alarm yesterday", "Sun", "School bus"], 0, "Immediate trigger identification.", "Reasoning (বুদ্ধিমত্তা)", "Cause & Effect", 2),

// ── Question Tags ──
Q("'You are coming, ___?'", ["are you", "aren't you", "isn't you", "do you"], 1, "Positive statement → negative tag.", "English", "Question Tags", 1),
Q("'She doesn't know, ___?'", ["does she", "doesn't she", "did she", "is she"], 0, "Negative statement → positive tag.", "English", "Question Tags", 1),
Q("'Let us start, ___?'", ["will we", "shall we", "do we", "aren't we"], 1, "Let's tag = shall we.", "English", "Question Tags", 2),
Q("'I am late, ___?' special tag:", ["amn’t I never used", "aren't I", "isn't I", "do I"], 1, "'Aren't I' is standard for I am.", "English", "Question Tags", 2),
Q("'Nobody came, ___?'", ["didn't they", "did they", "do they", "came they"], 1, "Nobody is negative → positive tag with 'they'.", "English", "Question Tags", 3),
Q("'Open the door, ___?' polite request tag:", ["will you / would you", "do you always", "shall you", "aren't you"], 0, "Imperative tag will/would you.", "English", "Question Tags", 2),
Q("'He hardly ever writes, ___?'", ["does he (hardly negative)", "doesn't he", "did he yesterday", "is he"], 0, "Hardly/seldom = negative sense.", "English", "Question Tags", 3),
Q("'This is impossible, ___?'", ["is it", "isn't it", "does it", "was it"], 1, "This → it in tag.", "English", "Question Tags", 1),

// ── Bengal Folk Music ──
Q("Bhawaiya songs belong to:", ["North Bengal (Rajbanshi/Kamtapuri, Goalpara line)", "Sundarbans", "Purulia only Chhau", "Kolkata rock"], 0, "Abbasuddin Ahmed — Bhawaiya king.", "West Bengal GK", "Folk Music Bengal", 2),
Q("Bhatiali is sung by:", ["Boatmen (majhi) on rivers", "Tea workers only", "Miners", "Shepherds hills only"], 0, "River-longing melodies of Bengal delta.", "West Bengal GK", "Folk Music Bengal", 1),
Q("Abbasuddin Ahmed is revered as:", ["Bhawaiya Samrat (also Islamic songs)", "Chhau guru", "Rabindra singer only", "Qawwali king"], 0, "Cooch Behar's immortal voice.", "West Bengal GK", "Folk Music Bengal", 2),
Q("'Jhumur' songs-dance belong to:", ["Jangalmahal & tea garden communities (Purulia-Bankura-Assam tea line)", "Only Kolkata stage", "Darjeeling opera", "Port workers"], 0, "Tea tribe & Jangalmahal rhythm.", "West Bengal GK", "Folk Music Bengal", 2),
Q("Kirtan's musical soul in Bengal uses instruments:", ["Khole (mridangam) & kartal", "Piano", "Guitar only", "Dholak only Banaras"], 0, "Nabadwip kirtan sound.", "West Bengal GK", "Folk Music Bengal", 1),
Q("'Toppa' semi-classical Bengali song pioneer:", ["Nidhu Babu (Ram Nidhi Gupta)", "Nazrul only inventor", "Atul Prasad first", "DL Roy only"], 0, "Babu culture Calcutta salons.", "West Bengal GK", "Folk Music Bengal", 3),
Q("Dwijendralal Roy's songs called:", ["Dwijendrageeti ('ধনধান্য পুষ্প ভরা')", "Shyama", "Bhatiali", "Tusu"], 0, "Patriotic & humorous songs (হাসির গান).", "West Bengal GK", "Folk Music Bengal", 2),
Q("Atul Prasad Sen's songs' dominant mood:", ["War", "Melancholic devotion & love (অতুলপ্রসাদী)", "Comic only", "Political slogan"], 1, "'উঠ গো ভারতলক্ষ্মী' patriotic gem.", "West Bengal GK", "Folk Music Bengal", 3),

// ── Drain of Wealth Theory ──
Q("'Drain of Wealth' from India was theorised by:", ["Dadabhai Naoroji ('Poverty and Un-British Rule in India')", "Tilak first book", "Ranade", "Gokhale"], 0, "Home charges, pensions, profits exported without return.", "History (ভারতের ইতিহাস)", "Colonial Economy", 1),
Q("Permanent Settlement (1793) by Cornwallis fixed revenue with:", ["Zamindars as owners", "Peasants directly", "Company clerks", "Village panchayat"], 0, "Bengal-Bihar-Orissa zamindari system.", "History (ভারতের ইতিহাস)", "Colonial Economy", 1),
Q("Ryotwari system (Madras-Bombay) collected revenue:", ["From zamindars", "Directly from ryots (Munro & Read)", "From kings", "No revenue"], 1, "Thomas Munro system.", "History (ভারতের ইতিহাস)", "Colonial Economy", 2),
Q("Mahalwari system of North-West provinces settled with:", ["Village bodies/mahals jointly", "Single zamindar always", "British officers owners", "Temples"], 0, "Holt Mackenzie's system.", "History (ভারতের ইতিহাস)", "Colonial Economy", 3),
Q("Deindustrialisation argument: British rule hurt Indian:", ["Textile handicrafts (Dhaka muslin decline)", "IT", "Steel first TISCO aided proof reverse", "Railways owned Indian"], 0, "Machine imports & raw export pattern crushed weavers.", "History (ভারতের ইতিহাস)", "Colonial Economy", 2),
Q("First railway & telegraph (1853) under Governor-General:", ["Dalhousie", "Bentinck", "Hastings", "Curzon"], 0, "Dalhousie — also Post Office Act, PWD era.", "History (ভারতের ইতিহাস)", "Colonial Economy", 1),
Q("Indigo revolt (1859-60) in Bengal led by brothers:", ["Digambar & Bishnu Biswas", "Sidhu-Kanhu Santhal", "Birsa", "Titu Mir earlier wahabi"], 0, "'Nil Bidroha' & Dinabandhu Mitra's Nil Darpan play.", "History (ভারতের ইতিহাস)", "Colonial Economy", 2),
Q("Economic historian who wrote 'Economic History of India':", ["Romesh Chunder Dutt", "Naoroji's nephew", "Ranade essays only justice", "Gokhale"], 0, "R.C. Dutt, ICS turned critic of land revenue.", "History (ভারতের ইতিহাস)", "Colonial Economy", 2),

// ── FR vs DPSP Conflict Cases ──
Q("In Champakam Dorairajan (1951), SC held:", ["DPSP over FR", "FRs prevail over DPSP in conflict (then)", "Both void", "DPSP enforceable"], 1, "Led to First Amendment adding 15(4).", "Polity (সংবিধান)", "FR vs DPSP", 3),
Q("Kesavananda positioned DPSP & FR as:", ["Enemies", "Complementary — DPSP goals within FR limits (harmony)", "DPSP dead", "FR dead"], 1, "Balance doctrine later Minerva.", "Polity (সংবিধান)", "FR vs DPSP", 2),
Q("Minerva Mills struck 42nd Amdt parts giving DPSP blanket primacy because:", ["DPSP useless", "Destroying FR-DPSP balance damages basic structure", "Parliament weak", "President order"], 1, "Harmony, not hierarchy supremacy.", "Polity (সংবিধান)", "FR vs DPSP", 2),
Q("Right to education journey: Mohini Jain/Unnikrishnan read education into Art 21 before:", ["86th Amendment made 21A explicit", "GST", "RTE 2019 first thought", "NEP"], 0, "Judicial expansion → constitutional text.", "Polity (সংবিধান)", "FR vs DPSP", 3),
Q("A law implementing DPSP Art 39 (resource distribution) gets shield from FR 14/19 challenge via:", ["Art 31C (as limited post-Kesavananda/Minerva reading)", "Art 356", "Art 370 old", "Art 51"], 0, "31C protects laws for 39(b)(c) within bounds.", "Polity (সংবিধান)", "FR vs DPSP", 3),
Q("SC in Olga Tellis (pavement dwellers) linked livelihood to:", ["Art 21 right to livelihood (DPSP 39(a) light)", "Art 19(1)(g) absolute occupation anywhere", "Art 32 only remedy no right", "Tax right"], 0, "Bombay pavement case 1985.", "Polity (সংবিধান)", "FR vs DPSP", 3),
Q("Bandhua Mukti Morcha case used DPSP (39,41,42) to expand:", ["Art 21 & 23 against bonded labour", "Defence", "Citizenship", "Language"], 0, "Bonded labour liberation via PIL.", "Polity (সংবিধান)", "FR vs DPSP", 3),
Q("Exam one-liner: DPSP are enforceable:", ["By courts directly", "Not by courts, but fundamental in governance (Art 37)", "By Governor", "By panchayat courts"], 1, "Art 37 phrasing is exam-gold.", "Polity (সংবিধান)", "FR vs DPSP", 1),

// ── Human Respiratory System ──
Q("Exchange of gases in lungs occurs in:", ["Bronchi", "Alveoli (thin walls + capillaries)", "Trachea", "Larynx"], 1, "300 million alveoli give matchbox-to-tennis-court debate area metaphor.", "Science (বিজ্ঞান)", "Respiration", 1),
Q("Breathing rate of normal adult at rest:", ["5/min", "16-18 per minute", "40", "60"], 1, "Rises in exercise/fever.", "Science (বিজ্ঞান)", "Respiration", 1),
Q("Diaphragm contracts & flattens during:", ["Exhalation", "Inhalation (chest expands)", "Swallowing", "Cough only"], 1, "Intercostal muscles lift ribs too.", "Science (বিজ্ঞান)", "Respiration", 2),
Q("Oxygen is carried in blood mainly by:", ["Platelets", "Haemoglobin in RBC", "Plasma protein albumin only", "WBC"], 1, "Oxyhaemoglobin bright red.", "Science (বিজ্ঞান)", "Respiration", 1),
Q("Anaerobic respiration in muscles during sprint produces:", ["Alcohol", "Lactic acid (causing cramps)", "Oxygen", "Glucose only"], 1, "Oxygen debt repaid after race.", "Science (বিজ্ঞান)", "Respiration", 2),
Q("Breathing centre controlling rhythm is in:", ["Cerebrum", "Medulla oblongata (brainstem)", "Cerebellum balance only", "Spinal cord full"], 1, "CO₂ level is main trigger sensed.", "Science (বিজ্ঞান)", "Respiration", 3),
Q("Common cold affects mainly:", ["Alveoli deep always", "Upper respiratory tract (nose-throat)", "Diaphragm", "Ribs"], 1, "Pneumonia reaches alveoli (serious).", "Science (বিজ্ঞান)", "Respiration", 2),
Q("Smoking harms lungs because tar & smoke:", ["Strengthen alveoli", "Damage cilia & cause chronic bronchitis/emphysema/cancer risk", "Adds oxygen", "Cleans germs"], 1, "COPD from long smoking.", "Science (বিজ্ঞান)", "Respiration", 1),

// ── Demography of India ──
Q("India surpassed China as most populous country (UN estimate) in:", ["2011", "2023", "2030 future", "2001"], 1, "UN World Population Prospects.", "General Knowledge", "Demography", 2),
Q("'Demographic dividend' means advantage of:", ["Old population majority", "Large working-age (15-59/64) share vs dependents", "High birth rate alone", "Migration out"], 1, "Needs jobs & skills to cash it.", "General Knowledge", "Demography", 1),
Q("Total Fertility Rate (TFR) replacement level is about:", ["1.0", "2.1 children per woman", "3.0", "4.0"], 1, "India NFHS-5 TFR ~2.0 (below replacement).", "General Knowledge", "Demography", 2),
Q("Kerala's demographic distinction:", ["Highest fertility", "Low birth/death, high literacy — developed-country pattern", "Youngest state only", "No migration"], 1, "Bihar contrastingly young & high fertility.", "General Knowledge", "Demography", 2),
Q("Census of India is conducted under:", ["RBI", "Registrar General & Census Commissioner (MHA)", "NITI CEO", "ECI"], 1, "Decadal since 1881 synchronous.", "General Knowledge", "Demography", 1),
Q("Population density India (2011):", ["~382 persons/km²", "100", "1000", "250"], 0, "Bihar highest state density (1106).", "General Knowledge", "Demography", 3),
Q("'Ageing India' policy concern because elderly share rising needs:", ["Only schools", "Pensions, health care & social support expansion", "Army recruitment rise auto", "Less hospitals"], 1, "Senior citizens welfare planning.", "General Knowledge", "Demography", 2),
Q("Sex ratio at birth concerns in some states linked to:", ["More girls naturally high always", "Son preference & sex-selective practices (PCPNDT Act fights)", "Climate", "Food"], 1, "Beti Bachao Beti Padhao response.", "General Knowledge", "Demography", 2),

// ── Self & Peer Assessment ──
Q("Self-assessment helps learners most by developing:", ["Copying", "Metacognition & ownership of goals", "Fear", "Ranking others"], 1, "Checklist-guided honesty.", "Pedagogy (शिक्षाशास्त्र)", "Self & Peer Assessment", 1),
Q("Peer feedback works best when students are:", ["Allowed insults", "Trained with sentence starters ('I liked… I wonder if…') & criteria", "Given marks power final", "Anonymous attacks encouraged"], 1, "Structure makes kindness + usefulness.", "Pedagogy (शिक्षাশাস্ত্র)", "Self & Peer Assessment", 2),
Q("'Two stars & a wish' peer review means:", ["Astrology", "Two strengths + one improvement suggestion", "Two marks wish grade", "Two friends comment"], 1, "Balanced feedback formula.", "Pedagogy (शिक्षাশাস্ত্র)", "Self & Peer Assessment", 1),
Q("A rubric given BEFORE task helps self-assessment because students:", ["Guess criteria", "Know quality levels & self-check while working", "Copy rubric marks", "Skip task"], 1, "Success criteria visible.", "Pedagogy (शिक्षাশাস্ত্র)", "Self & Peer Assessment", 2),
Q("Reflective journal after a test entry 'I lost marks in sign errors' creates:", ["Excuse", "Error pattern awareness & personal revision plan", "Blame paper", "Marks increase auto"], 1, "Mistake Notebook child version (Apexia method).", "Pedagogy (शिक्षাশাস্ত্র)", "Self & Peer Assessment", 3),
Q("Calibration issue in peer marking (friends over-mark) teacher counters by:", ["Banning peers forever", "Sample moderation & criteria practice on exemplar work", "Trust blindly", "Only topper marks"], 1, "Anchor examples align judgement.", "Pedagogy (शिक्षাশাস্ত্র)", "Self & Peer Assessment", 3),
Q("Learning portfolio selection by student (best work + reflection) builds:", ["Burden only", "Self-evaluation & pride of growth", "Copy speed", "Competition"], 1, "Student voice in assessment.", "Pedagogy (शिक्षাশাস্ত্র)", "Self & Peer Assessment", 2),
Q("Exit self-rating 'I can teach this topic to a friend: yes/not yet' tests:", ["Confidence only useless", "Deep readiness (teach-back reveals mastery)", "Handwriting", "Attendance"], 1, "Protégé effect at self-check level.", "Pedagogy (शिक्षাশাস্ত্র)", "Self & Peer Assessment", 2),

// ── Cloud Safety & Sharing ──
Q("Sharing a Google Drive file 'Anyone with link can edit' risks:", ["Nothing", "Strangers altering/deleting data — prefer view/comment & specific people", "Faster net", "Auto backup legal"], 1, "Least-permission sharing rule.", "Computer & ICT", "Cloud Safety", 1),
Q("Two copies rule for important files (3-2-1 backup idea simplified):", ["One phone only", "Keep backups in 2+ places (cloud + drive)", "Print all", "Email self daily only"], 1, "Phone loss ≠ data loss.", "Computer & ICT", "Cloud Safety", 1),
Q("Public link of Aadhaar/bank PDF in WhatsApp group:", ["Handy", "Dangerous identity theft risk — never share sensitive docs openly", "Legal duty", "Watermarked auto safe"], 1, "Use masked copies & official channels.", "Computer & ICT", "Cloud Safety", 1),
Q("Cloud photo auto-backup caution:", ["It prints photos", "Private photos sync to account — secure account & review albums", "Deletes phone pics auto always", "Free unlimited storage guaranteed forever"], 1, "Strong password + 2FA for cloud ID.", "Computer & ICT", "Cloud Safety", 2),
Q("Ransomware mainly:", ["Speeds PC", "Encrypts files & demands money (backups are best defence)", "Cleans virus", "Updates windows"], 1, "Offline backup defeats extortion.", "Computer & ICT", "Cloud Safety", 2),
Q("Version history in cloud docs helps:", ["Only decoration", "Recover earlier draft after mistake/overwrite", "Share password", "Print double"], 1, "Undo beyond Ctrl+Z.", "Computer & ICT", "Cloud Safety", 2),
Q("Free public file-sharing unknown site download of 'question paper PDF' risk:", ["Sure official paper", "Malware & fake leak scams in exam season", "High speed only", "Teacher approved always"], 1, "Only trust official board sites for papers.", "Computer & ICT", "Cloud Safety", 2),
Q("When a cloud account shows unknown device login:", ["Ignore", "Change password, sign out all devices, enable 2FA", "Delete app", "Share screenshot public"], 1, "Immediate account recovery steps.", "Computer & ICT", "Cloud Safety", 1),

// ── Rabindra Nritya Natya ──
Q("Rabindranath's dance-drama 'Chandalika' heroine Prakriti is:", ["Queen", "An untouchable girl transformed by Buddha disciple Ananda's acceptance", "Goddess", "British lady"], 1, "Caste & dignity in musical drama.", "Bengali (বাংলা)", "Rabindra Nritya Natya", 2),
Q("'Chitrangada' dance-drama's Manipur princess learns:", ["Only archery", "Beauty vs valour & true self beyond borrowed beauty", "Cooking", "Politics only debate"], 1, "Arjuna loves her true warrior self.", "Bengali (বাংলা)", "Rabindra Nritya Natya", 2),
Q("'Shyama' dance drama's tragic lovers:", ["Bajrasen & Shyama (court dancer) with Uttiya's sacrifice", "Amit-Labanya (novel)", "Ratan-Postmaster (story)", "Gora-Suchorita"], 0, "Love, guilt & sacrifice in Varanasi court.", "Bengali (বাংলা)", "Rabindra Nritya Natya", 3),
Q("Tagore's 'Balmiki Protiva' (1881) was his:", ["First opera/geetinatya experiment at age 20", "Last play", "Novel", "Translation only"], 0, "Robber Balmiki transformed by Saraswati.", "Bengali (বাংলা)", "Rabindra Nritya Natya", 3),
Q("Rabindra Nritya style mainly fused:", ["Only ballet", "Manipuri grace with kirtan/folk/classical Kathakali elements & Tagore songs", "Western jazz only", "Kathak only Lucknow"], 1, "New Bengali dance language at Santiniketan (Vasantotsav).", "Bengali (বাংলা)", "Rabindra Nritya Natya", 3),
Q("'Tasher Desh' (Land of Cards) satirises:", ["Card games", "Rigid rule-bound society (fascism-era allegory)", "British tea", "Exams"], 1, "Prince breaks card kingdom's dead rules with love/freedom (Ikir Mikir songs).", "Bengali (বাংলা)", "Rabindra Nritya Natya", 3),
Q("Dance-dramas performed chiefly at which Santiniketan festival cycle:", ["Durga puja", "Vasantotsav & seasonal festivals under open sky", "Book fair", "Film festival"], 1, "Nature festivals of Visva-Bharati.", "Bengali (বাংলা)", "Rabindra Nritya Natya", 2),
Q("'Raktakarabi' (Red Oleanders) is Tagore's:", ["Dance song only light", "Symbolic drama against machine-civilisation & greed (Nandini)", "Children rhyme", "Travelogue"], 1, "Yaksha town's king behind net — freedom allegory.", "Bengali (বাংলা)", "Rabindra Nritya Natya", 3),

// ── Mohan Rakesh & Hindi Drama ──
Q("'आषाढ़ का एक दिन' (1958) के नायक:", ["कालिदास (मल्लिका प्रेम)", "स्कंदगुप्त प्रसाद का अलग नाटक", "चंद्रगुप्त", "अशोक"], 0, "मोहन राकेश — आधुनिक हिंदी नाटक की नींव।", "Hindi / हिन्दी", "मोहन राकेश", 1),
Q("'लहरों के राजहंस' का प्रतीकात्मक विषय:", ["केवल इतिहास", "संबंधों में चुनाव व अनिर्णय (नंद-सुंदरी बुद्ध कथा आधार)", "युद्ध-वर्णन", "हास्य"], 1, "राकेश का दूसरा प्रसिद्ध नाटक।", "Hindi / हिन्दी", "मोहन राकेश", 3),
Q("'आधे-अधूरे' (1969) हिंदी नाटक का मील का पत्थर क्यों?", ["पौराणिक कथा नई", "मध्यवर्गीय पारिवारिक टूटन व सावित्री का संघर्ष (आधुनिक यथार्थ)", "केवल गीत", "देशभक्ति नारा"], 1, "स्त्री-केंद्रित आधुनिक नाटक।", "Hindi / हिन्दी", "मोहन राकेश", 2),
Q("जयशंकर प्रसाद के ऐतिहासिक नाटकों में सर्वाधिक प्रसिद्ध:", ["'ध्रुवस्वामिनी' व 'चंद्रगुप्त'", "अंधेर नगरी भरतेंदु की", "आधे अधूरे", "अंधा युग भारती"], 0, "प्रसाद — छायावादी नाटककार।", "Hindi / हिन्दी", "हिंदी नाटक", 1),
Q("'अंधेर नगरी' प्रहसन के रचयिता:", ["भारतेंदु हरिश्चंद्र", "प्रसाद", "राकेश", "धर्मवीर"], 0, "'अंधेर नगरी चौपट राजा' मुहावरा यहीं से।", "Hindi / हिन्दी", "हिंदी नाटक", 1),
Q("धर्मवीर भारती का 'अंधा युग' किस पृष्ठभूमि पर आधुनिक संकट कहता है?", ["रामायण", "महाभारत युद्ध के अंतिम दिन (कुरुक्षेत्र पश्चात)", "1857", "मुगल"], 1, "द्वितीय विश्वयुद्ध-पश्चात नैतिक अंधकार का रूपक।", "Hindi / हिन्दी", "हिंदी नाटक", 2),
Q("'एक और द्रोणाचार्य' शंकर शेष का नाटक किस व्यवस्था पर चोट करता है?", ["शिक्षा-व्यवस्था (गुरु-शिष्य नैतिक पतन)", "सेना", "बैंक", "खेल"], 0, "आधुनिक शिक्षा का महाभारत-रूपक।", "Hindi / हिन्दी", "हिंदी नाटक", 3),
Q("हिंदी एकांकी के जनक माने जाते हैं:", ["रामकुमार वर्मा", "प्रसाद केवल", "उदयशंकर भट्ट बाद", "सुदर्शन"], 0, "'रेशमी टाई' आदि एकांकी से प्रतिष्ठा।", "Hindi / हिन्दी", "हिंदी नाटक", 3),
// ── Preamble Deep ──
Q("The Preamble calls India a Sovereign Socialist Secular Democratic Republic. 'Socialist & Secular' were added by:", ["Original 1950 text", "42nd Amendment (1976)", "44th Amendment", "1st Amendment"], 1, "Also 'Integrity' added to Unity by same amendment.", "Polity (সংবিধান)", "Preamble", 1),
Q("'We, the People of India' in the Preamble signifies:", ["British gift of constitution", "People are the source of constitutional authority", "Only voters of 1950", "Parliament supreme over people"], 1, "Popular sovereignty foundation.", "Polity (সংবিধান)", "Preamble", 1),
Q("Preamble's 'Justice' includes types:", ["Only legal", "Social, economic & political", "Religious only", "Speedy only"], 1, "From Russian Revolution inspiration (justice ideals).", "Polity (সংবিধান)", "Preamble", 2),
Q("'Liberty of thought, expression, belief, faith & worship' — Liberty ideals trace to:", ["French Revolution", "Russian only", "American motto only coin", "Roman law"], 0, "Liberty-Equality-Fraternity from France.", "Polity (সংবিধান)", "Preamble", 2),
Q("Is the Preamble part of the Constitution (Kesavananda view)?", ["No (Berubari earlier view final)", "Yes — part of Constitution & basic-structure guide (amendable within basic limits)", "Only decoration no legal relevance ever held final", "Parliament act"], 1, "Kesavananda overruled Berubari on this point.", "Polity (সংবিধান)", "Preamble", 3),
Q("Preamble secures 'Dignity of the individual' linked later by courts to Article:", ["14 only tax", "21 (life with dignity)", "19 trade absolute", "32 remedy article itself right source all"], 1, "Francis Coralie Mullin line of dignity jurisprudence.", "Polity (সংবিধান)", "Preamble", 3),
Q("Date of adoption mentioned in Preamble:", ["15 Aug 1947", "26 November 1949", "26 Jan 1950 enforcement", "2 Oct 1949"], 1, "'Do hereby adopt, enact & give to ourselves this Constitution' — 26 Nov (Constitution Day).", "Polity (সংবিধান)", "Preamble", 1),
Q("Preamble word 'Republic' means:", ["Hereditary king", "Elected head of state", "Military rule fixed term", "Religious head"], 1, "President elected, not hereditary.", "Polity (সংবিধান)", "Preamble", 1),
];
