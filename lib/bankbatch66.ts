// Apexia Step 93 — Content Batch 67: trains advanced / coded relations exam / determiners / Kolkata cultural institutions / Indian painting / budget process / lifestyle diseases / classical dances / gifted learners / file compression / insurance basics / Abanindranath / Renu aanchalik. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch66Questions: BankQ[] = [
// ── Trains: Combined Problems ──
Q("Train A (180 m) at 72 km/h overtakes train B (120 m) same direction at 54 km/h. Crossing time?", ["40 s", "50 s", "60 s", "30 s"], 2, "Relative speed 18 km/h = 5 m/s; total length 300 m → 60 s.", "Maths", "Trains Advanced", 3),
Q("A train crosses a man running opposite at 5 km/h in 12 s; train speed 85 km/h. Train length?", ["250 m", "300 m", "200 m", "350 m"], 1, "Relative 90 km/h = 25 m/s; ×12 = 300 m.", "Maths", "Trains Advanced", 3),
Q("Two stations 240 km apart; trains start toward each other at 50 & 70 km/h. Meet after:", ["1.5 h", "2 h", "2.4 h", "3 h"], 1, "Relative 120 → 2 hours.", "Maths", "Trains Advanced", 1),
Q("Train stops 3 min after every 45 km at 60 km/h running. Effective time for 180 km journey vs non-stop extra:", ["9 min extra (stops after 45,90,135 = 3 stops × 3)", "12 min (4 stops at destination counted wrongly)", "6 min", "No extra"], 0, "No stop needed at final destination.", "Maths", "Trains Advanced", 3),
Q("A 240 m train crosses a platform double its length in 24 s. Speed?", ["72 km/h", "108 km/h", "90 km/h", "60 km/h"], 1, "Distance 720 m / 24 = 30 m/s = 108 km/h.", "Maths", "Trains Advanced", 2),
Q("Speed ratio of two trains 4:5; faster covers 200 km in 2 h. Slower speed?", ["80 km/h", "100 km/h", "90 km/h", "75 km/h"], 0, "Faster = 100; slower = 4/5×100 = 80.", "Maths", "Trains Advanced", 2),
Q("If a train increases speed from 60 to 75 km/h, time for 300 km falls by:", ["1 h", "45 min", "30 min", "1.25 h"], 0, "5 h → 4 h.", "Maths", "Trains Advanced", 2),
Q("Man in train at 20 m/s sees pole pass every ___? Poles 50 m apart: time?", ["2 s", "2.5 s", "5 s", "1 s"], 1, "50/20 = 2.5 s.", "Maths", "Trains Advanced", 2),

// ── Coded Relations Exam Level ──
Q("If P×Q means P is the father of Q, and P÷Q means P is the sister of Q: in A×B÷C, C is A's:", ["Child", "Nephew", "Wife", "Father"], 0, "B is A's child and C's sister, so C is also A's child.", "Reasoning (বুদ্ধিমত্তা)", "Coded Relations", 3),
Q("A woman says of a man: 'His father is my father's son.' (She has a brother.) The man is her:", ["Son", "Nephew", "Cousin", "Brother"], 1, "My father's son = my brother; the man's father is her brother, so the man is her nephew.", "Reasoning (বুদ্ধিমত্তা)", "Coded Relations", 3),
Q("Pointing to a lady, a woman says: 'She is the daughter of my grandmother's only son.' The lady is her:", ["Aunt", "Sister", "Mother", "Cousin"], 1, "Grandmother's only son = her father; father's daughter = sister.", "Reasoning (বুদ্ধিমত্তা)", "Coded Relations", 2),
Q("A+B means A is wife of B; A−B means A is son of B. X−Y+Z means Z is X's:", ["Father (Y wife of Z; X son of Y)", "Mother", "Uncle", "Grandfather only"], 0, "X son of Y; Y wife of Z → Z father.", "Reasoning (বুদ্ধিমত্তা)", "Coded Relations", 3),
Q("Pointing to a boy, a man says: 'He is the son of my wife's only brother.' The boy is the man's:", ["Son", "Nephew", "Brother", "Father"], 1, "Wife's brother's son is his nephew (by marriage).", "Reasoning (বুদ্ধিমত্তা)", "Coded Relations", 2),
Q("Deepak said: 'This girl is the wife of the grandson of my mother.' Deepak is the girl's:", ["Father-in-law", "Husband", "Brother", "Grandfather"], 0, "Mother's grandson (through Deepak) is Deepak's son; the girl is his daughter-in-law.", "Reasoning (বুদ্ধিমত্তা)", "Coded Relations", 3),
Q("If A is B's brother, B is C's sister, C is D's father: A is D's:", ["Paternal uncle", "Maternal uncle", "Grandfather", "Cousin"], 0, "Father's brother = paternal uncle (kaka).", "Reasoning (বুদ্ধিমত্তা)", "Coded Relations", 2),
Q("Coded: M@N = M is mother of N; M#N = M is brother of N. R@S#T means T is R's:", ["Child (son, as brother of S)", "Grandson", "Brother", "Husband"], 0, "S is T's brother (symmetric); both R's children implied by exam chain.", "Reasoning (বুদ্ধিমত্তা)", "Coded Relations", 3),

// ── Determiners: Few Family ──
Q("'___ students passed' means almost nobody passed (negative sense):", ["A few", "Few", "The few all who were there sense", "Several"], 1, "'Few' = hardly any (negative).", "English", "Determiners", 2),
Q("'___ students who attended the class passed' meaning all of that small group:", ["Few", "The few", "A few indefinite some", "Little"], 1, "The few = not many, but all of them.", "English", "Determiners", 3),
Q("'He has ___ friends in the city' (positive some):", ["few negative", "a few", "little uncountable", "the little"], 1, "A few = some (positive).", "English", "Determiners", 2),
Q("Countable vs uncountable: '___ money is left' uses:", ["few", "little", "a few", "many"], 1, "Money uncountable → little/a little.", "English", "Determiners", 1),
Q("'There is ___ hope now' meaning some hope exists (positive):", ["little negative", "a little", "the few", "few"], 1, "A little = some amount.", "English", "Determiners", 2),
Q("'Can you give me ___ sugar?' (some in request):", ["any in positive request some preferred", "some", "many only count", "few"], 1, "Requests/offers use 'some'.", "English", "Determiners", 2),
Q("'Do you have ___ doubt?' normal interrogative:", ["some always", "any", "a few money", "little people"], 1, "Questions generally use any.", "English", "Determiners", 1),
Q("'___ of the two answers is correct.' (Only two items — choose:)", ["Every", "Each", "All", "Much"], 1, "'Each' is used for two items; 'every' needs three or more.", "English", "Determiners", 3),

// ── Kolkata Cultural Institutions ──
Q("Academy of Fine Arts, Kolkata (1933) is famous for:", ["Only cinema hall", "Art exhibitions & annual shows near St. Paul's", "Zoo", "Library rare books only"], 1, "Lady Ranu Mukherjee's legacy institution.", "West Bengal GK", "Kolkata Culture", 2),
Q("Indian Coffee House, College Street is legendary as adda of:", ["Only tourists", "Poets, writers, filmmakers (Amartya to Ray anecdotes)", "Traders only", "Politicians banned"], 1, "Albert Hall coffee house intellectual hub.", "West Bengal GK", "Kolkata Culture", 1),
Q("'Nandan' (1985) is Kolkata's:", ["Metro station only art name", "State film & cultural centre of KIFF fame", "Stadium", "Book shop"], 1, "Nandan — Kolkata International Film Festival heart.", "West Bengal GK", "Kolkata Culture", 1),
Q("Rabindra Sadan-Sisir Mancha-Nandan complex area is called Kolkata's:", ["IT hub", "Cultural mile (Nandan-Rabindra Sadan zone)", "Port area", "Wholesale market"], 1, "Theatre-music-film triangle near Chowringhee.", "West Bengal GK", "Kolkata Culture", 2),
Q("'Kala Mandir' & 'Science City' auditorium in Kolkata — Science City (1997) is:", ["Small park", "Largest science centre of Indian subcontinent type (Space theatre etc.)", "Only planetarium", "Zoo annex"], 1, "Eastern Bypass science museum wonder.", "West Bengal GK", "Kolkata Culture", 2),
Q("Birla Planetarium (1963) near Maidan modelled dome shows:", ["Only films", "Sky shows — among Asia's largest planetariums", "Live telescopes day only", "Rocket launches"], 1, "M.P. Birla Planetarium.", "West Bengal GK", "Kolkata Culture", 2),
Q("'Mahajati Sadan' auditorium foundation laid (1939) by:", ["Subhas Bose at Rabindranath naming ceremony (Tagore named it)", "British governor", "First CM only later", "Ray"], 0, "Tagore named Mahajati Sadan; Bose laid foundation.", "West Bengal GK", "Kolkata Culture", 3),
Q("College Street 'Boi Para' is famous as world's one of largest:", ["Coffee market", "Second-hand book market rows", "Flower market", "Fish market"], 1, "Presidency-Coffee House book universe.", "West Bengal GK", "Kolkata Culture", 1),

// ── Indian Painting Schools ──
Q("Bengal School of Art was led by:", ["Abanindranath Tagore", "Raja Ravi Varma oleographs west", "Jamini Roy folk line later", "Rabindranath founder as painter late life"], 0, "Nationalist swadeshi art against academic oil style (with Havell).", "History (ভারতের ইতিহাস)", "Indian Painting", 2),
Q("Abanindranath's iconic painting (1905):", ["Bharat Mata", "Glow of Hope Ravi Varma", "Shakuntala Varma", "Mahishasura Husain modern"], 0, "Bharat Mata in saffron ascetic form.", "History (ভারতের ইতিহাস)", "Indian Painting", 2),
Q("Jamini Roy's style drew from:", ["Mughal miniatures copy", "Bengal folk Kalighat pat & bold lines", "European cubism only", "Company painting"], 1, "Santhal figures & folk simplification.", "History (ভারতের ইতিহাস)", "Indian Painting", 2),
Q("Kalighat paintings were made by patuas near:", ["Dakshineswar", "Kalighat temple, Kolkata (19th c. bazaar art)", "Murshidabad court", "Bishnupur"], 1, "Pilgrim souvenirs turned social satire.", "History (ভারতের ইতিহাস)", "Indian Painting", 2),
Q("Madhubani painting belongs to Mithila region of:", ["Bihar & Nepal Terai", "Bengal only now claim lines", "Odisha Pattachitra separate", "Assam"], 0, "GI-tagged women's wall art.", "History (ভারতের ইতিহাস)", "Indian Painting", 1),
Q("Warli painting of Maharashtra uses mainly:", ["Oil portraits", "White rice-paste figures on red mud walls (tribal)", "Gold leaf", "Miniatures court"], 1, "Jivya Soma Mashe fame.", "History (ভারতের ইতিহাস)", "Indian Painting", 2),
Q("Pattachitra's Krishna stories on cloth/canvas is of:", ["Odisha & Bengal (different regional styles both)", "Odisha's Raghurajpur famed", "Rajasthan Phad separate scroll", "Odisha key state"], 1, "Raghurajpur heritage village.", "History (ভারতের ইতিহাস)", "Indian Painting", 3),
Q("Amrita Sher-Gil is called India's:", ["Folk patua", "Pioneering modern woman painter ('Indian Frida Kahlo' comparison)", "Court miniature last", "Only photographer"], 1, "Three Girls (1935) masterpiece.", "History (ভারতের ইতিহাস)", "Indian Painting", 3),

// ── Budget Process in Parliament ──
Q("Railway Budget was merged with General Budget from year:", ["2017-18", "2014", "2020", "Never merged yet claim"], 0, "Bibek Debroy committee recommendation (separate since 1924 Acworth).", "Polity (সংবিধান)", "Budget Process", 2),
Q("Budget presentation date moved to 1 February from 2017 to:", ["Avoid heat", "Complete process before new financial year starts", "Railway convenience", "Election code"], 1, "Earlier end-March rush ended.", "Polity (সংবিধান)", "Budget Process", 2),
Q("Stages of budget in Parliament order: presentation → general discussion → ___ → Appropriation Bill → Finance Bill.", ["Voting on Demands for Grants", "President assent first", "RS vote demands", "CAG audit"], 0, "Department standing committees examine demands meanwhile.", "Polity (সংবিধান)", "Budget Process", 2),
Q("'Guillotine' in budget process means:", ["Cutting heads debate pun", "Speaker puts remaining demands to vote together on last day", "President veto", "Tax cut machine"], 1, "Time-limit closure of demands.", "Polity (সংবিধান)", "Budget Process", 3),
Q("Cut motions types: policy cut, economy cut &:", ["Token cut (grievance, ₹100)", "Total cut zero budget", "State cut", "Court cut"], 0, "Token cut raises specific grievance.", "Polity (সংবিধান)", "Budget Process", 3),
Q("Vote on Account allows government to:", ["Spend whole year sans budget", "Draw funds for part-year until full budget passes", "Skip Parliament forever", "Borrow abroad only"], 1, "Election years interim budget pattern.", "Polity (সংবিধান)", "Budget Process", 2),
Q("Charged expenditure on Consolidated Fund (judges' salaries etc.) is:", ["Voted yearly", "Not voted (discussed only) to protect independence", "State list", "Private funds"], 1, "Art 112(3) list.", "Polity (সংবিধান)", "Budget Process", 2),
Q("Finance Bill gives legal effect to:", ["Only income", "Budget's taxation proposals", "Appropriation spending only (that is Appropriation Bill)", "Treaties"], 1, "Money Bill procedure route.", "Polity (সংবিধান)", "Budget Process", 2),

// ── Lifestyle Diseases ──
Q("Type 2 diabetes main drivers:", ["Only germs", "Genetics + overweight, inactivity & diet (insulin resistance)", "Cold weather", "Vaccines no link claim"], 1, "India 'diabetes capital' warning due lifestyle shift.", "Science (বিজ্ঞান)", "Lifestyle Diseases", 1),
Q("Hypertension is called 'silent killer' because:", ["It shouts pain always", "Often no symptoms yet damages heart/kidney/brain", "Only old age harmless", "Caused by silence"], 1, "Normal BP around 120/80 mmHg.", "Science (বিজ্ঞান)", "Lifestyle Diseases", 1),
Q("BMI formula:", ["Weight kg / height m²", "Height/weight", "Weight×height", "Age/weight"], 0, "25+ overweight, 30+ obese (Asian cut-offs lower alert).", "Science (বিজ্ঞান)", "Lifestyle Diseases", 2),
Q("Trans fats in vanaspati/reused frying oil mainly harm:", ["Bones first", "Heart (raise bad LDL, lower good HDL)", "Eyes", "Hair only"], 1, "FSSAI trans-fat limits tightened.", "Science (বিজ্ঞান)", "Lifestyle Diseases", 2),
Q("Daily brisk walking recommendation for adults (WHO spirit):", ["No need if gym member", "~30 min moderate activity most days (150 min/week)", "Only Sunday 5 min", "Running marathon daily all"], 1, "Step count & active minutes matter.", "Science (বিজ্ঞান)", "Lifestyle Diseases", 1),
Q("Excess salt intake links to:", ["Low BP always", "High BP & stroke risk (WHO <5 g/day salt)", "Diabetes direct sugar same", "Anaemia"], 1, "Hidden salt in pickles/papad/packaged food.", "Science (বিজ্ঞান)", "Lifestyle Diseases", 2),
Q("'Fatty liver' (NAFLD) rising in non-drinkers due to:", ["Only alcohol sole cause myth", "Obesity, sugar & metabolic syndrome", "Water", "Exercise excess"], 1, "Reversible early by lifestyle.", "Science (বিজ্ঞান)", "Lifestyle Diseases", 3),
Q("Thyroid gland hormone controls:", ["Only height bones direct no metabolism", "Metabolic rate (thyroxine; iodine needed)", "Blood clotting", "Vision"], 1, "Goitre from iodine deficiency prevented by iodised salt.", "Science (বিজ্ঞান)", "Lifestyle Diseases", 2),

// ── Indian Classical Dances ──
Q("Bharatanatyam originates from temples of:", ["Tamil Nadu", "Kerala Kathakali pair swap", "Odisha", "Manipur"], 0, "Sadir dance of devadasis codified.", "General Knowledge", "Classical Dances", 1),
Q("Kathak's storytelling gharanas (Lucknow, Jaipur) flourished in region:", ["North India courts (Nawabi & Mughal blend)", "Kerala", "Assam sattra", "Kashmir"], 0, "Birju Maharaj Lucknow gharana legend.", "General Knowledge", "Classical Dances", 1),
Q("Kathakali's elaborate makeup 'chenda' drums belong to:", ["Kerala", "TN", "Manipur", "Odisha"], 0, "Green-faced hero makeup iconic.", "General Knowledge", "Classical Dances", 1),
Q("Odissi temple dance of Odisha sculptural poses echo:", ["Konark & Puri temple sculptures (tribhangi)", "Khajuraho only", "Ajanta paintings date", "Mughal court"], 0, "Kelucharan Mohapatra revival guru.", "General Knowledge", "Classical Dances", 2),
Q("Manipuri Raas Leela centres on:", ["Radha-Krishna (Lai Haraoba roots)", "Shiva war dance", "Ramayana only war", "Buddha"], 0, "Cylindrical skirt dance grace.", "General Knowledge", "Classical Dances", 2),
Q("Kuchipudi (village-origin) belongs to:", ["Andhra Pradesh", "Kerala", "Punjab", "Assam"], 0, "Dance-drama with tarangam plate dance.", "General Knowledge", "Classical Dances", 1),
Q("Sattriya was created in monasteries (sattras) by saint:", ["Srimanta Sankardev (Assam)", "Chaitanya Bengal kirtan pair", "Vallabha", "Basava"], 0, "Youngest recognised classical (2000 Sangeet Natak list).", "General Knowledge", "Classical Dances", 2),
Q("Mohiniyattam 'dance of enchantress' is from:", ["Kerala", "Manipur", "Odisha", "Karnataka Yakshagana neighbour confusion"], 0, "Graceful feminine lasya of Kerala.", "General Knowledge", "Classical Dances", 1),

// ── Gifted Learners ──
Q("Gifted learners in regular class most need:", ["More same-level drill quantity", "Enrichment & acceleration challenges (depth, not just volume)", "Isolation always separate permanently option debate — classroom key: differentiated challenge", "Less homework free pass all learning"], 1, "Bored gifted students may underachieve.", "Pedagogy (शिक्षाशास्त्र)", "Gifted Learners", 2),
Q("'Curriculum compacting' for gifted means:", ["Compress book size", "Skip mastered content to reach advanced work faster", "No tests ever", "Finish school in 1 year auto"], 1, "Pre-test proves mastery first.", "Pedagogy (शिक्षाशास्त्र)", "Gifted Learners", 3),
Q("Higher-order questioning (Bloom's analyse/create) in class raises ceiling for:", ["Only gifted segregation no — all, gifted specially stretched", "Only weak harmed always", "No one", "Teachers only"], 0, "Open tasks let each rise.", "Pedagogy (शिक्षাশাস্ত্র)", "Gifted Learners", 2),
Q("Twice-exceptional (2e) learners are:", ["Double weak label insult", "Gifted with a disability (e.g., dyslexia) needing both support & challenge", "Twice failed", "Only sports"], 1, "Hidden giftedness behind disability.", "Pedagogy (शिक्षাশास्त्र)", "Gifted Learners", 3),
Q("Independent study project for a science-gifted child best includes:", ["Only textbook copy bigger", "Question, research plan, mentor check-ins & product display", "Free period daily no goal", "Exam exemption total"], 1, "Guided autonomy.", "Pedagogy (शिक्षাশাস্ত্র)", "Gifted Learners", 2),
Q("Cluster grouping of gifted in mixed class helps teacher:", ["Track them separate school", "Differentiate efficiently while keeping social inclusion", "Rank publicly", "Give them teacher duty grading"], 1, "Flexible grouping models.", "Pedagogy (शिक्षাশास्त্র)", "Gifted Learners", 3),
Q("Perfectionism anxiety in gifted children needs:", ["Mocking errors", "Growth mindset & safe failure examples (effort over flawless)", "Harder pressure only", "Compare with genius kids daily"], 1, "Emotional support matters.", "Pedagogy (शिक्षাশাস্ত्र)", "Gifted Learners", 2),
Q("Identification of giftedness should use:", ["Only one IQ test day mood", "Multiple criteria: tests, observation, portfolio, teacher/parent inputs", "Marks of one exam only", "Height/look"], 1, "Fair multi-lens screening (also catches poor gifted).", "Pedagogy (शिक्षाशास्त्र)", "Gifted Learners", 2),

// ── File Compression ──
Q("ZIP/RAR files are used to:", ["Only store virus", "Compress & bundle files smaller for sharing", "Print files", "Convert images always lossless law"], 1, "Extract before use.", "Computer & ICT", "File Compression", 1),
Q("Lossless vs lossy: PNG/JPG for photos typical:", ["JPG lossy (smaller, tiny quality loss), PNG lossless larger", "Reverse", "Both same size law", "JPG never compresses"], 0, "WhatsApp compresses photos (lossy).", "Computer & ICT", "File Compression", 2),
Q("Compressing already compressed JPG again into ZIP saves:", ["50% sure", "Very little (already compressed)", "Doubles size always", "Deletes quality to zero"], 1, "Know your formats.", "Computer & ICT", "File Compression", 2),
Q("A 700 MB video to send on limited data — best:", ["Rename .zip magic shrink 90%", "Use video compressor/lower resolution or cloud link", "Email 700 MB attach surely fails limits", "Split only audio"], 1, "Right tool, not rename trick.", "Computer & ICT", "File Compression", 2),
Q("Password-protected ZIP for documents adds:", ["Guaranteed military security any password 123", "Basic privacy layer (strong password + share password separately)", "Virus", "Legal validity"], 1, "Share password via different channel.", "Computer & ICT", "File Compression", 2),
Q("'Extract here' means:", ["Delete zip", "Unzip files into current folder", "Upload zip", "Rename"], 1, "Use trusted extractor apps.", "Computer & ICT", "File Compression", 1),
Q("Unknown ZIP from email 'Your marksheet.zip' likely:", ["Official board mail style generic risk", "Malware trap (boards don't mail zip marksheets randomly)", "Result fast", "Teacher sent"], 1, "Exam-result phishing.", "Computer & ICT", "File Compression", 1),
Q("PDF compressors work mainly by:", ["Removing text", "Reducing image resolution inside PDF", "Changing language", "Deleting pages auto"], 1, "Balance quality & size.", "Computer & ICT", "File Compression", 3),

// ── Insurance Basics ──
Q("Term insurance gives:", ["Money back every year surely all plans", "Large life cover at low premium, no maturity benefit in pure term", "Only health cover", "Car repair"], 1, "Pure protection cheapest.", "Economy (অর্থনীতি)", "Insurance Basics", 1),
Q("IRDAI regulates:", ["Banks (RBI)", "Insurance sector", "Stock (SEBI)", "Pensions only NPS PFRDA separate main"], 1, "Insurance Regulatory & Development Authority.", "Economy (অর্থনীতি)", "Insurance Basics", 1),
Q("'Sum assured' means:", ["Premium amount yearly", "Guaranteed cover amount payable on insured event", "Agent commission", "Bonus always sure"], 1, "Policy's protection size.", "Economy (অর্থনীতি)", "Insurance Basics", 2),
Q("Health insurance 'waiting period' applies to:", ["Accidents day-1 generally no wait (policy terms)", "Pre-existing diseases (2-4 years typical)", "Renewal discount", "Hospital food"], 1, "Read PED clause carefully.", "Economy (অর্থনীতি)", "Insurance Basics", 3),
Q("Motor third-party insurance is:", ["Optional luxury", "Legally mandatory in India", "Only for new cars year 1", "Life insurance type"], 1, "Own-damage is optional add-on.", "Economy (অর্থনীতি)", "Insurance Basics", 1),
Q("LIC was created (1956) by:", ["Private merger gift", "Nationalising 245 insurers (LIC Act)", "World Bank", "SEBI order"], 1, "Life Insurance Corporation.", "Economy (অর্থনীতি)", "Insurance Basics", 2),
Q("'No-claim bonus' in health policy:", ["Punishment", "Increased cover for claim-free years", "Free policy forever", "Tax"], 1, "Reward for healthy years (terms).", "Economy (অর্থনীতি)", "Insurance Basics", 2),
Q("Biggest insurance buying mistake:", ["Comparing cover", "Hiding medical history (claim rejection risk) & buying cover too small", "Reading terms", "Nominee update"], 1, "Utmost good faith principle.", "Economy (অর্থনীতি)", "Insurance Basics", 2),

// ── Abanindranath Tagore ──
Q("'রাজকাহিনী' (Rajkahini) stories retell valour tales of:", ["Rajputana (Chittor-Kumbha-Rana Pratap line for children)", "Bengal nawabs only", "Mughal court dates list", "Greek myths"], 0, "Abanindranath's history-storytelling classic.", "Bengali (বাংলা)", "Abanindranath", 2),
Q("Abanindranath founded which art institution legacy in Kolkata (with Gaganendranath):", ["Indian Society of Oriental Art (1907)", "Academy only British", "Kala Bhavana direct founder is Nandalal under Tagore", "Government College principal E.B. Havell partner"], 0, "Oriental art revival platform.", "Bengali (বাংলা)", "Abanindranath", 3),
Q("'বুড়ো আংলা' (Buro Angla) is Abanindranath's:", ["Children's fantasy novel (thumb-sized old man adventures)", "Painting only name", "Essay", "History text school"], 0, "Bengali children's literature pioneer work.", "Bengali (বাংলা)", "Abanindranath", 3),
Q("His wash technique & muted colour revolution against oil painting is called:", ["Bengal School style (swadeshi art)", "Company style", "Calendar art", "Cubism import exact"], 0, "Watercolour wash spirituality.", "Bengali (বাংলা)", "Abanindranath", 2),
Q("Nandalal Bose was disciple of Abanindranath at:", ["Santiniketan Kala Bhavana (later first principal)", "Delhi College", "JJ School Bombay only", "London"], 0, "Guru-shishya Bengal art lineage.", "Bengali (বাংলা)", "Abanindranath", 2),
Q("Abanindranath's memoir 'ঘরোয়া' & 'আপনকথা' are treasures of:", ["Thakur Bari family-cultural history", "Cooking (he wrote on aesthetics broadly)", "Travel Persia", "Science"], 0, "Jorasanko memories in lyrical prose.", "Bengali (বাংলা)", "Abanindranath", 3),
Q("'শকুন্তলা' prose retelling by Abanindranath (for young readers):", ["Kalidasa story simplified in magical Bengali prose", "Original Sanskrit commentary", "Drama direction notes only", "History essay Germany"], 0, "Children's classics retold.", "Bengali (বাংলা)", "Abanindranath", 2),
Q("'ক্ষীরের পুতুল' (Khirer Putul) is his:", ["Fairy tale for children (sugar doll story)", "Painting manual", "Political essay", "Song book"], 0, "Beloved Bengali শিশুসাহিত্য.", "Bengali (বাংলা)", "Abanindranath", 1),

// ── Renu & Aanchalik Upanyas ──
Q("'मैला आँचल' (1954) के लेखक:", ["फणीश्वरनाथ रेणू", "नागार्जुन बलचनमा उनकी", "राही", "यशपाल"], 0, "आंचलिक उपन्यास का शिखर — पूर्णिया (मेरीगंज)।", "Hindi / हिन्दी", "रेणू", 1),
Q("'मैला आँचल' का अंचल (क्षेत्र):", ["बिहार का पूर्णिया-कोशी क्षेत्र", "मिथिला दरभंगा केवल", "बनारस", "छत्तीसगढ़"], 0, "मिट्टी की सोंधी गंध ही आंचलिकता।", "Hindi / हिन्दी", "रेणू", 2),
Q("'परती परिकथा' किसकी रचना?", ["रेणू", "नागार्जुन", "शिवप्रसाद", "अमृतलाल"], 0, "रेणू का दूसरा बड़ा आंचलिक उपन्यास।", "Hindi / हिन्दी", "रेणू", 2),
Q("'तीसरी कसम' कहानी पर बनी फिल्म में मुख्य गायक-गीत 'सजन रे झूठ मत बोलो' — कहानी लेखक:", ["रेणू (मारे गए गुलफाम)", "प्रेमचंद", "मंटो", "कमलेश्वर"], 0, "हीरामन नौटंकी-गाड़ीवान की अमर कथा।", "Hindi / हिन्दी", "रेणू", 3),
Q("आंचलिक उपन्यास की पहचान:", ["केवल नगर जीवन", "किसी अंचल की बोली, प्रकृति, लोकजीवन व समस्याएँ केंद्र में", "ऐतिहासिक राजा", "विदेश यात्रा"], 1, "क्षेत्र ही नायक बन जाता है।", "Hindi / हिन्दी", "आंचलिक उपन्यास", 1),
Q("'मधुकांत' नहीं — रेणू की रिपोर्टाज शैली झलकती किस आत्मकथ्य कृति में: 'ऋणजल धनजल' — विधा:", ["रिपोर्टाज/संस्मरणात्मक गद्य (बाढ़-सूखा रिपोर्टिंग)", "महाकाव्य", "नाटक", "कविता संग्रह"], 0, "कोशी की बाढ़ पर मार्मिक रिपोर्टाज।", "Hindi / हिन्दी", "रेणू", 3),
Q("रेणू किस आंदोलन/जेल यात्रा से जुड़े (1942 व नेपाल क्रांति)?", ["केवल साहित्यिक एकांत", "स्वतंत्रता संग्राम व नेपाल राणा-विरोधी संघर्ष में सक्रिय", "कोई नहीं", "केवल सरकारी नौकरी आजीवन"], 1, "राजनीतिक सक्रियता उनके लेखन की जड़।", "Hindi / हिन्दी", "रेणू", 3),
Q("'पंचलाइट' कहानी (पेट्रोमैक्स) रेणू की किस शैली का प्रमाण?", ["शहरी एलियनेशन", "ग्राम-मनोविज्ञान व लोक-हास्य की सूक्ष्म पकड़", "युद्ध-कथा", "जासूसी"], 1, "गाँव में नई रोशनी का मनोविज्ञान।", "Hindi / हिन्दी", "रेणू", 2),
];
