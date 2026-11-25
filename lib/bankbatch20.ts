/* Apexia · Content Batch 21 — STEP 46. 104 ORIGINAL explained questions
   (13 sections ×8): train-platform mastery, Parliament procedures depth,
   Indian monsoon mechanics, vitamins-minerals final suite, keyboard &
   shortcuts mastery, curriculum & NCF pedagogy, fiscal policy & deficits. */
import type { BankQ } from "./questionbank";

const Q = (q: string, options: string[], answer: number, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ =>
  ({ q, options, answer, why, subject, topic, source: "Content Batch · Step 46", sourceType: "ORIGINAL", difficulty });

export const batch20Questions: BankQ[] = [
  /* ---------- Mathematics (+8) ---------- */
  Q("A train running at 90 km/h crosses a pole in 8 seconds. Its length is:", ["200 m", "180 m", "720 m", "250 m"], 0, "90 km/h = 25 m/s; length = 25 × 8 = 200 m.", "Mathematics", "Speed & Distance", 2),
  Q("A 270 m train at 54 km/h crosses a 180 m platform in:", ["30 sec", "25 sec", "20 sec", "45 sec"], 0, "15 m/s; distance 450 m → 30 sec.", "Mathematics", "Speed & Distance", 3),
  Q("Two trains 120 m & 80 m run opposite at 42 & 30 km/h. Time to cross each other:", ["10 sec", "8 sec", "12 sec", "15 sec"], 0, "Relative 72 km/h = 20 m/s; total length 200 m → 10 sec.", "Mathematics", "Speed & Distance", 3),
  Q("A man walks 4 km/h and cycles back same road at 12 km/h. Average speed for round trip:", ["8 km/h", "6 km/h", "7.5", "10"], 1, "Harmonic shortcut 2xy/(x+y) = 2×4×12/16 = 6 km/h (equal distances).", "Mathematics", "Speed & Distance", 3),
  Q("A bus covers 360 km in 6 hours, next 240 km in 3 hours. Overall average:", ["66.7 km/h approx (600/9)", "60", "70", "75"], 0, "Total distance ÷ total time = 600/9 ≈ 66.7 km/h.", "Mathematics", "Speed & Distance", 3),
  Q("If speed increases by 25%, time for same distance falls by:", ["25%", "20%", "33%", "16%"], 1, "Time ∝ 1/speed → new time = 100/125 = 80% → 20% less.", "Mathematics", "Speed & Distance", 3),
  Q("A boat goes 20 km downstream in 2 h and returns in 5 h. Speed of stream:", ["3 km/h ((10−4)/2)", "5", "2", "4"], 0, "Down 10 km/h, up 4 km/h → stream = (10−4)/2 = 3 km/h.", "Mathematics", "Boats & Streams", 3),
  Q("A swimmer's speed in still water is 8 km/h, stream 2 km/h. Upstream speed:", ["6 km/h", "10", "5", "4"], 0, "Upstream = 8 − 2 = 6 km/h.", "Mathematics", "Boats & Streams", 2),

  /* ---------- Reasoning (+8) ---------- */
  Q("If FLOWER is coded as GMPXFS (each letter +1), then PLANT is coded:", ["QMBOU", "OKZMS", "QMBOV", "PLANT"], 0, "Shift every letter one step forward: P→Q, L→M, A→B, N→O, T→U.", "Reasoning", "Coding-Decoding", 1),
  Q("What is the next prime after 29?", ["31", "33", "37", "30"], 0, "31 is prime; 33 = 3×11.", "Reasoning", "Number System", 2),
  Q("If day before yesterday was Friday, then day after tomorrow is:", ["Tuesday (today Sunday)", "Monday", "Wednesday", "Thursday"], 0, "Yesterday Saturday → today Sunday → tomorrow Monday → day after Tuesday.", "Reasoning", "Calendar", 3),
  Q("In a queue, Mita is 7th from the front and 12th from the back. Total people in the queue:", ["18", "19", "17", "20"], 0, "7 + 12 − 1 = 18 (Mita counted twice).", "Reasoning", "Ranking", 2),
  Q("A cube painted on all faces is cut into 27 small cubes. Cubes with no paint:", ["1 (centre)", "8", "6", "0"], 0, "3×3×3: only the single inner cube stays unpainted.", "Reasoning", "Cubes", 3),
  Q("How many squares (all sizes) in a 2×2 board?", ["5 (4 small + 1 big)", "4", "6", "8"], 0, "Small 4 plus the outer 1 = 5.", "Reasoning", "Figure Counting", 2),
  Q("If '×' means '+', '+' means '÷', value of 8 × 4 + 2 is:", ["10 (8+4÷2)", "6", "24", "14"], 0, "Replace symbols then BODMAS: 8 + (4÷2) = 10.", "Reasoning", "Symbol Operations", 3),
  Q("A person is 15th from left and 15th from right in a row. Total persons:", ["29", "30", "31", "15"], 0, "15 + 15 − 1 = 29 (counted twice).", "Reasoning", "Ranking", 2),

  /* ---------- English (+8) ---------- */
  Q("Fill in: The teacher gave us ___ advice. (uncountable usage)", ["many", "much", "a few", "several"], 1, "Advice is uncountable → much (say 'a piece of advice').", "English", "Grammar", 2),
  Q("Correct: 'I have two ___ of luggage.'", ["luggages", "pieces/items of luggage", "luggage packets word", "baggages"], 1, "Luggage/baggage are uncountable; count with pieces/items.", "English", "Grammar", 3),
  Q("Synonym of 'Essential' is:", ["Optional", "Vital", "Extra", "Cheap"], 1, "Essential = absolutely necessary/vital.", "English", "Synonyms", 2),
  Q("One word: 'A government by a single ruler with absolute power' —", ["Autocracy/dictatorship", "Democracy", "Federation", "Republic"], 0, "Autocracy = rule by one absolute authority.", "English", "One Word", 2),
  Q("Fill in: Although he was tired, ___ he finished the work.", ["but", "(no word needed — yet optional)", "and but", "so but"], 1, "Although already links the clauses; adding 'but' is a classic error ('yet' may appear for emphasis).", "English", "Grammar", 3),
  Q("Idiom: 'In black and white' means:", ["Printed colours", "In writing (clear record)", "Old film", "Sad news"], 1, "Written proof: get it in black and white.", "English", "Idioms", 2),
  Q("Narration: The teacher said, 'Open your books.'", ["The teacher ordered us to open our books.", "The teacher said open books.", "The teacher asked open your books.", "Teacher told books open."], 0, "Imperative → ordered/told + to-infinitive.", "English", "Narration", 2),
  Q("Antonym of 'Scarce' is:", ["Rare", "Abundant", "Costly", "Few"], 1, "Scarce ↔ abundant/plentiful.", "English", "Antonyms", 2),

  /* ---------- GK & WB Special (+8) ---------- */
  Q("The International Kolkata Book Fair's traditional venue Maidan shifted due to:", ["Court order for Maidan protection & space — now Boimela Prangan, Salt Lake", "Only rains", "No visitors", "Metro work forever"], 0, "Environmental & space concerns moved it (now Karunamoyee ground).", "GK & WB Special", "WB Culture", 3),
  Q("Bengal's 'Baul' music tradition's legendary figure is:", ["Lalon Fakir", "Hason Raja (Sylhet side)", "Both in broader Bengal baul heritage, prime icon Lalon", "Only Tagore"], 2, "Lalon Fakir is the central baul saint-poet; Hason Raja also belongs to the greater Bengal folk tradition.", "GK & WB Special", "WB Culture", 3),
  Q("'Bhatiali' songs are sung by:", ["Boatmen", "Farmers only", "Tea workers", "Miners"], 0, "River songs of boatmen echo Bengal's waterways.", "GK & WB Special", "WB Culture", 2),
  Q("'Jhumur' dance-song is associated with:", ["Tea garden & tribal communities of western Bengal/Dooars", "Only Kolkata stage", "Coastal fishermen", "Hill monasteries"], 0, "Jhumur lives in Purulia/Jhargram tea & tribal belts.", "GK & WB Special", "WB Culture", 3),
  Q("'Gambhira' folk form belongs to:", ["Malda region", "Darjeeling", "Sundarbans", "Kolkata"], 0, "Gambhira (Malda) mixes song, dance & social satire (nana-nati).", "GK & WB Special", "WB Culture", 3),
  Q("'Tusu' festival is celebrated in winter harvest season by tribal/rural people of:", ["Purulia & western WB", "Siliguri", "Digha coast", "Kolkata"], 0, "Tusu songs & fairs mark Makar harvest in Rarh Bengal.", "GK & WB Special", "WB Culture", 3),
  Q("The famous 'Poush Mela' at Shantiniketan begins around:", ["7 Poush (late December)", "1 Boishakh", "Durga Puja", "15 August"], 0, "Founded traditions from Debendranath era (1894 fair form).", "GK & WB Special", "WB Culture", 3),
  Q("'Alkap' folk theatre is from:", ["Murshidabad-Malda region", "Medinipur coast", "Dooars", "Darjeeling hills"], 0, "Alkap blends song-dance-comedy in the Malda-Murshidabad belt.", "GK & WB Special", "WB Culture", 3),

  /* ---------- History (+8) ---------- */
  Q("The 'Meerut Conspiracy Case' (1929) targeted:", ["Communist & labour leaders", "INA soldiers", "Congress moderates", "Princely rulers"], 0, "British tried trade-union/communist leaders for 'conspiracy'.", "History", "Modern India", 3),
  Q("The 'Public Safety Bill' protests in Assembly saw a bomb thrown by:", ["Bhagat Singh & Batukeshwar Dutt (1929, harmless smoke bomb protest)", "Khudiram (1908)", "Surya Sen", "Udham Singh (1940 London)"], 0, "They courted arrest to 'make the deaf hear', harming none deliberately.", "History", "Modern India", 3),
  Q("Udham Singh shot Michael O'Dwyer in London in:", ["1940 (Jallianwala revenge)", "1919", "1931", "1947"], 0, "O'Dwyer was Punjab's Lt. Governor during 1919.", "History", "Modern India", 3),
  Q("The 'Chittagong Armoury Raid' armouries seized belonged to:", ["Police & Auxiliary Force armouries", "Railway stores", "Post office", "Bank"], 0, "Surya Sen's Indian Republican Army captured both armouries (18 Apr 1930).", "History", "Modern India", 3),
  Q("'Masterda' is the reverent name of:", ["Surya Sen", "Bagha Jatin", "Aurobindo", "Rash Behari Bose"], 0, "The schoolteacher-revolutionary of Chittagong.", "History", "Modern India", 2),
  Q("Rash Behari Bose is linked with:", ["Delhi Conspiracy (1912 Hardinge bomb) & later INA handover to Netaji", "Only Ghadar printing", "Kakori", "Dandi"], 0, "He escaped to Japan & later passed the INA torch to Subhas Bose (1943).", "History", "Modern India", 3),
  Q("The 'Delhi Durbar' of 1911 announced:", ["Capital shift Delhi + Bengal partition annulled", "Independence", "Only railway lines", "New tax"], 0, "George V's durbar moved capital Calcutta→Delhi & reunited Bengal.", "History", "Modern India", 2),
  Q("Bengal was partitioned again effectively when East Bengal became (1947):", ["East Pakistan province", "A new Indian state", "Independent Bengal (United Bengal plan failed)", "Part of Assam"], 0, "1947: West Bengal (India) & East Bengal (Pakistan; later Bangladesh 1971).", "History", "Modern India", 2),

  /* ---------- Indian Polity (+8) ---------- */
  Q("'Question Hour' in Parliament is usually:", ["First hour of the sitting", "Last hour", "Only Fridays", "Zero position"], 0, "Starred/unstarred questions open the day's business.", "Indian Polity", "Parliament", 2),
  Q("'Zero Hour' starts:", ["At 12 noon after Question Hour (Indian innovation)", "At midnight", "Before session", "Only budget day"], 0, "Members raise urgent matters without prior notice — an Indian practice (1962-).", "Indian Polity", "Parliament", 2),
  Q("A 'Money Bill' can be introduced only in:", ["Rajya Sabha", "Lok Sabha (with President's recommendation)", "Both equally", "State assembly"], 1, "Art 110: LS only; RS can suggest changes within 14 days.", "Indian Polity", "Parliament", 2),
  Q("Rajya Sabha's maximum strength is:", ["245 now actual sanctioned 250 (238+12)", "250 sanctioned (238 elected + 12 nominated)", "252", "300"], 1, "Constitutional cap: 250 (current House has 245 seats sanctioned strength usage).", "Indian Polity", "Parliament", 3),
  Q("'No-Confidence Motion' can be moved only in:", ["Lok Sabha", "Rajya Sabha", "Both", "State council"], 0, "The Council of Ministers is collectively responsible to the Lok Sabha (Art 75).", "Indian Polity", "Parliament", 2),
  Q("Cut motions & guillotine relate to:", ["Budget demand discussions", "Elections", "Treaties", "Judges"], 0, "They manage time & voting on demands for grants.", "Indian Polity", "Parliament", 3),
  Q("The first Lok Sabha Speaker was:", ["G. V. Mavalankar", "Hukam Singh", "Neelam Sanjiva Reddy", "Sardar Patel"], 0, "Mavalankar (1952-56) is called father of the Lok Sabha.", "Indian Polity", "Parliament", 3),
  Q("'Adjournment Motion' needs support of at least (Lok Sabha):", ["50 members", "30", "100", "10"], 0, "Fifty members rising admits the motion on urgent public matters.", "Indian Polity", "Parliament", 3),

  /* ---------- Geography (+8) ---------- */
  Q("The southwest monsoon reaches Kerala coast (onset) around:", ["1 June", "15 May", "1 July", "15 August"], 0, "Normal onset ~1 June (IMD), then advances north-westwards.", "Geography", "Climate", 2),
  Q("Monsoon arrives in West Bengal roughly:", ["Early-mid June", "May first", "July end", "September"], 0, "Bay branch brings rains to WB around early-mid June (dates vary yearly).", "Geography", "Climate", 3),
  Q("The 'retreating monsoon' season months are:", ["Oct-Nov", "Mar-May", "Jan-Feb", "Jun-Sep"], 0, "Withdrawal brings NE-monsoon rain to TN & clear skies north.", "Geography", "Climate", 2),
  Q("'October heat' is felt when:", ["Monsoon withdraws — clear skies + humidity raise discomfort", "Winter peaks", "Loo blows", "Cyclone lands"], 0, "Post-monsoon humidity & sun make 'October heat'.", "Geography", "Climate", 3),
  Q("Winter in north India is influenced by western disturbances causing:", ["Mahawat rain useful for rabi crops", "Only floods", "Hail only harmful always", "Dust storms only"], 0, "Light winter rain blesses wheat in Punjab/Haryana/UP.", "Geography", "Climate", 3),
  Q("The 'Kalbaisakhi' benefits Bengal by:", ["Only destruction", "Pre-monsoon showers help jute & rice nurseries (despite storm damage)", "Cooling winter", "Snowfall"], 1, "Nor'westers bring useful rain (plus hail risk).", "Geography", "Climate", 3),
  Q("'Mango showers' help which crop in South India?", ["Mango ripening & coffee blossom showers (Kerala/Karnataka)", "Only wheat", "Tea only Assam", "Jute"], 0, "Pre-monsoon showers trigger coffee blossom & mango maturing.", "Geography", "Climate", 3),
  Q("The 'Loo' can cause:", ["Frostbite", "Heat stroke (sunstroke)", "Floods", "Snow blindness"], 1, "Hot dry winds demand hydration & shade in May-June.", "Geography", "Climate", 1),

  /* ---------- General Science (+8) ---------- */
  Q("Zinc is essential in our body for:", ["Only blood colour", "Immunity, wound healing & taste/smell (trace element)", "Bone length only", "Vision only"], 1, "Zinc is a trace mineral for enzymes & immunity.", "General Science", "Nutrition", 3),
  Q("Fluoride excess in drinking water causes:", ["Fluorosis (teeth/bone mottling)", "Goitre", "Anaemia", "Night blindness"], 0, "Right dose prevents cavities; excess harms — both matter.", "General Science", "Nutrition", 3),
  Q("Sodium & potassium balance mainly controls:", ["Body fluids & nerve signals", "Hair colour", "Bone shape only", "Taste only"], 0, "Electrolytes run nerves, muscles & blood pressure.", "General Science", "Biology", 3),
  Q("Which fruit is rich in Vitamin C among these?", ["Amla (Indian gooseberry)", "Banana only", "Coconut", "Dates"], 0, "Amla & guava are Vitamin-C powerhouses.", "General Science", "Nutrition", 2),
  Q("Carbohydrates give per gram about:", ["4 kcal", "9 kcal", "7", "2"], 0, "Protein also ~4 kcal/g; fat ~9 kcal/g.", "General Science", "Nutrition", 2),
  Q("'Balanced diet' means:", ["Only protein", "Right proportions of carbs, proteins, fats, vitamins, minerals, water & roughage", "Only veg", "Only fruits"], 1, "Variety covers energy, growth & protection needs.", "General Science", "Nutrition", 1),
  Q("Roughage (fibre) mainly helps:", ["Digestion & bowel movement", "Blood making", "Vision", "Hearing"], 0, "Fibre (whole grains, vegetables) prevents constipation.", "General Science", "Nutrition", 1),
  Q("Dehydration is best corrected in mild cases with:", ["Only cola", "ORS (water + salt + sugar in right ratio)", "Only plain excess water no salts", "Tea"], 1, "Oral Rehydration Solution saves lives in diarrhoea.", "General Science", "Health", 2),

  /* ---------- Computer Basics (+8) ---------- */
  Q("'Caps Lock' affects:", ["Numbers only", "Letters typed in CAPITAL", "Volume", "Brightness"], 1, "It toggles uppercase typing (passwords are case-sensitive!).", "Computer Basics", "Fundamentals", 1),
  Q("The 'Enter' key is also called:", ["Return key", "Escape", "Shift", "Tab"], 0, "Enter/Return confirms commands or starts a new line.", "Computer Basics", "Fundamentals", 1),
  Q("'Shift + letter' gives:", ["Symbol always", "Capital letter (with Caps off)", "Delete", "Space"], 1, "Shift also types the upper symbol on number keys.", "Computer Basics", "Fundamentals", 1),
  Q("Function key to rename a selected file (Windows):", ["F2", "F5", "F1", "F12"], 0, "F2 rename; F5 refresh; F1 help (classic shortcuts).", "Computer Basics", "Fundamentals", 3),
  Q("'Alt + Tab' does:", ["Close all", "Switch between open windows", "Type tab", "Mute"], 1, "Fast window-switching shortcut.", "Computer Basics", "Fundamentals", 2),
  Q("The 'Taskbar' is usually at:", ["Top only", "Bottom of Windows screen", "Right always", "Inside apps"], 1, "It holds Start, pinned apps & system tray.", "Computer Basics", "Software", 1),
  Q("'Desktop' icons include by default (Windows):", ["Only games", "This PC/Recycle Bin shortcuts etc.", "Only browser", "Nothing ever"], 1, "Desktop is the main workspace screen after login.", "Computer Basics", "Software", 1),
  Q("To permanently delete bypassing Recycle Bin:", ["Shift + Delete", "Only Delete", "Ctrl + D browser bookmark confusion", "Alt + Delete"], 0, "Shift+Delete skips the bin (use with care).", "Computer Basics", "Fundamentals", 3),

  /* ---------- Child Pedagogy (TET) (+8) ---------- */
  Q("NCF 2005's guiding principle 'learning without burden' came from:", ["Kothari only", "Yash Pal Committee report (1993) spirit", "RTE only", "NEP 1986"], 1, "'Learning Without Burden' (1993) influenced NCF 2005's child-centred turn.", "Child Pedagogy (TET)", "Education Policy", 3),
  Q("NCF 2005 proposes exams should be:", ["Only memory tests fearful", "Flexible, integrated with classroom life & stress-reduced", "Only board pattern class 1", "Only objective"], 1, "It pushed CCE-style humane assessment.", "Child Pedagogy (TET)", "Curriculum", 2),
  Q("'Curriculum' differs from 'syllabus' as:", ["Same thing", "Curriculum is broader (aims, experiences, assessment); syllabus lists content", "Syllabus is bigger", "Only exam part"], 1, "Curriculum covers the total learning experience.", "Child Pedagogy (TET)", "Curriculum", 2),
  Q("Connecting knowledge to life outside school is an NCF 2005:", ["Guiding principle", "Only slogan unused", "Exam rule", "Admission rule"], 0, "Among its 5 guiding principles (knowledge-life connect, rote-free learning…).", "Child Pedagogy (TET)", "Curriculum", 3),
  Q("The 'three-language formula' relates to:", ["Only English schools", "Study of regional language/Hindi/English balance in schools", "Only translation", "Only exams"], 1, "It balances mother tongue/regional, Hindi & English across states.", "Child Pedagogy (TET)", "Education Policy", 3),
  Q("Mother tongue as medium in early years is supported because:", ["Only tradition", "Children learn concepts fastest in the language they think in", "English is banned", "Exams demand it"], 1, "NEP/NCF back home-language foundations in early grades.", "Child Pedagogy (TET)", "Curriculum", 2),
  Q("'Textbook culture' criticism (NCF) means:", ["Books are banned", "Over-dependence on textbook as the only knowledge source", "Only no books", "Only guides"], 1, "Learning should go beyond the book to experience & environment.", "Child Pedagogy (TET)", "Curriculum", 3),
  Q("Work & education (NCF) view for older children:", ["Work is distraction", "Productive work can be a learning medium (Gandhian Nai Talim spirit)", "Only factories", "Only holidays"], 1, "Dignity of labour & learning through craft/work.", "Child Pedagogy (TET)", "Curriculum", 3),

  /* ---------- Indian Economy (+8) ---------- */
  Q("'Fiscal deficit' equals:", ["Only interest", "Total expenditure − total receipts excluding borrowings", "Exports-imports", "Only tax gap"], 1, "It shows the government's total borrowing need.", "Indian Economy", "Budget", 3),
  Q("'Primary deficit' is fiscal deficit minus:", ["Interest payments", "Taxes", "Subsidies", "Defence"], 0, "Primary deficit shows current borrowing excluding past interest burden.", "Indian Economy", "Budget", 3),
  Q("Capital expenditure creates:", ["Only salaries", "Assets (roads, schools, machines)", "Only interest", "Only pensions"], 1, "Capex builds long-term assets; revenue expense runs the system.", "Indian Economy", "Budget", 2),
  Q("Which is a direct tax?", ["GST", "Income tax", "Customs only indirect", "Excise"], 1, "Direct tax burden can't be shifted (income/corporate); GST is indirect.", "Indian Economy", "Taxation", 2),
  Q("'Progressive tax' means:", ["Same rate all", "Rate rises with income", "Only rich exempt", "Only poor pay"], 1, "Higher slabs pay higher percentages (ability-to-pay).", "Indian Economy", "Taxation", 2),
  Q("GST subsumed taxes like:", ["Only income tax", "Excise, VAT, service tax etc. (many indirect taxes)", "Only customs fully still separate basic duty", "Only property tax"], 1, "'One Nation One Tax' unified the indirect-tax market (2017).", "Indian Economy", "Taxation", 2),
  Q("GST was launched on:", ["1 July 2017", "15 Aug 2016", "1 Apr 2018", "26 Jan 2017"], 0, "Midnight launch in Parliament's Central Hall.", "Indian Economy", "Taxation", 2),
  Q("Income tax slabs are announced in:", ["RBI policy", "Union Budget (Finance Act)", "SEBI rules", "State budget only"], 1, "Parliament passes the Finance Bill yearly.", "Indian Economy", "Budget", 2),

  /* ---------- Bengali / বাংলা (+8) ---------- */
  Q("'মণিকাঞ্চন' ও ব্যঙ্গের জন্য খ্যাত 'কমলাকান্তের দপ্তর' কার রচনা?", ["বঙ্কিমচন্দ্র চট্টোপাধ্যায়", "প্যারীচাঁদ মিত্র", "কালীপ্রসন্ন সিংহ", "দীনবন্ধু মিত্র"], 0, "কমলাকান্ত বঙ্কিমের ব্যঙ্গাত্মক সৃষ্টি।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'লোকরহস্য' ও 'বিজ্ঞানরহস্য' কার প্রবন্ধ-সংকলন?", ["বঙ্কিমচন্দ্র", "রামেন্দ্রসুন্দর ত্রিবেদী", "অক্ষয়কুমার দত্ত", "ভূদেব"], 0, "বঙ্কিমের প্রবন্ধাবলির মধ্যে এগুলি।", "Bengali / বাংলা", "সাহিত্য", 3),
  Q("'তত্ত্ববোধিনী' পত্রিকার সম্পাদক ছিলেন (প্রথম পর্বে):", ["অক্ষয়কুমার দত্ত", "রামমোহন", "দেবেন্দ্রনাথ শুধু প্রতিষ্ঠাতা ভূমিকা", "কেশবচন্দ্র সেন"], 0, "অক্ষয়কুমার দত্তের সম্পাদনায় পত্রিকাটি যুক্তিবাদের প্রসার ঘটায়।", "Bengali / বাংলা", "সাহিত্য ইতিহাস", 3),
  Q("'সংবাদ প্রভাকর' পত্রিকার সম্পাদক:", ["ঈশ্বরচন্দ্র গুপ্ত", "রামমোহন (সংবাদ কৌমুদী)", "গৌরীশঙ্কর তর্কবাগীশ", "মার্শম্যান"], 0, "ঈশ্বর গুপ্তের 'সংবাদ প্রভাকর' কবিতা-সাংবাদিকতার সেতু।", "Bengali / বাংলা", "সাহিত্য ইতিহাস", 3),
  Q("'হিন্দু প্যাট্রিয়ট' পত্রিকায় নীল বিদ্রোহ সমর্থন করেছিলেন:", ["হরিশচন্দ্র মুখোপাধ্যায়", "শিশিরকুমার ঘোষ (অমৃতবাজার)", "গিরিশচন্দ্র ঘোষ", "দ্বারকানাথ বিদ্যাভূষণ"], 0, "হরিশচন্দ্রের লেখনী নীলকরদের বিরুদ্ধে জনমত গড়ে।", "Bengali / বাংলা", "ইতিহাস", 3),
  Q("'অমৃত বাজার পত্রিকা' প্রতিষ্ঠা করেন:", ["শিশিরকুমার ঘোষ ও মতিলাল ঘোষ", "হরিশচন্দ্র", "সুরেন্দ্রনাথ বন্দ্যোপাধ্যায় (বেঙ্গলী)", "রামমোহন"], 0, "যশোর থেকে শুরু (1868), পরে কলকাতা — ইংরেজি দৈনিকে রূপান্তরিত হয়।", "Bengali / বাংলা", "ইতিহাস", 3),
  Q("'বেঙ্গলী' পত্রিকার সম্পাদক (জাতীয়তাবাদের কণ্ঠ):", ["সুরেন্দ্রনাথ বন্দ্যোপাধ্যায়", "শিশিরকুমার ঘোষ", "অরবিন্দ ঘোষ (বন্দে মাতরম্)", "বিপিনচন্দ্র পাল"], 0, "'রাষ্ট্রগুরু' সুরেন্দ্রনাথের পত্রিকা 'The Bengalee'।", "Bengali / বাংলা", "ইতিহাস", 3),
  Q("'যুগান্তর' পত্রিকা (1906) বিপ্লবী ধারার সঙ্গে যুক্ত সম্পাদক:", ["বারীন্দ্রকুমার ঘোষ ও ভূপেন্দ্রনাথ দত্ত প্রমুখ", "সুরেন্দ্রনাথ", "মতিলাল ঘোষ", "কেশব সেন"], 0, "যুগান্তর গোষ্ঠীর মুখপত্র ছিল এই পত্রিকা।", "Bengali / বাংলা", "ইতিহাস", 3),

  /* ---------- Hindi / हिन्दी (+8) ---------- */
  Q("'भारतेन्दु' को 'आधुनिक हिंदी का जनक' क्यों कहते हैं?", ["उन्होंने खड़ी बोली गद्य-साहित्य व पत्रकारिता की नींव रखी (हरिश्चंद्र मैगज़ीन आदि)", "उन्होंने प्रथम उपन्यास लिखा एकमात्र", "वे छायावादी थे", "वे केवल कवि थे"], 0, "भारतेन्दु हरिश्चंद्र ने गद्य-विधाओं व जागरण का सूत्रपात किया।", "Hindi / हिन्दी", "साहित्य इतिहास", 2),
  Q("'सरस्वती' पत्रिका के संपादक (1903 से) जिसने द्विवेदी युग गढ़ा:", ["महावीर प्रसाद द्विवेदी", "प्रेमचंद", "गणेश शंकर विद्यार्थी", "माखनलाल चतुर्वेदी"], 0, "महावीर प्रसाद द्विवेदी का संपादन हिंदी गद्य को मानक रूप देता है।", "Hindi / हिन्दी", "साहित्य इतिहास", 2),
  Q("'प्रताप' पत्रिका (कानपुर) के संपादक:", ["गणेश शंकर विद्यार्थी", "माखनलाल चतुर्वेदी (कर्मवीर)", "बालकृष्ण भट्ट (हिंदी प्रदीप)", "प्रतापनारायण मिश्र"], 0, "विद्यार्थी जी स्वतंत्रता-संग्राम के निर्भीक पत्रकार थे।", "Hindi / हिन्दी", "साहित्य इतिहास", 3),
  Q("'हंस' पत्रिका की स्थापना (1930) किसने की?", ["प्रेमचंद", "जयशंकर प्रसाद", "निराला (मतवाला ख्याति)", "पंत"], 0, "प्रेमचंद ने 'हंस' व 'जागरण' से साहित्यिक पत्रकारिता चलाई।", "Hindi / हिन्दी", "साहित्य इतिहास", 3),
  Q("'मतवाला' पत्रिका से जुड़े हास्य-व्यंग्यकार संपादक-मंडली में प्रमुख:", ["निराला (संपादन सहयोगी)", "दिनकर", "बच्चन", "मुक्तिबोध"], 0, "कोलकाता के 'मतवाला' मंडल में निराला की प्रसिद्ध भूमिका रही।", "Hindi / हिन्दी", "साहित्य इतिहास", 3),
  Q("'कल्याण' पत्रिका (गीता प्रेस) के सम्पादक-परंपरा से जुड़े:", ["हनुमान प्रसाद पोद्दार", "प्रेमचंद", "अज्ञेय", "धर्मवीर भारती (धर्मयुग)"], 0, "गीता प्रेस, गोरखपुर की 'कल्याण' धार्मिक पत्रिका प्रसिद्ध है।", "Hindi / हिन्दी", "साहित्य इतिहास", 3),
  Q("'धर्मयुग' साप्ताहिक के लंबे संपादक:", ["धर्मवीर भारती", "कमलेश्वर (सारिका ख्याति)", "राजेंद्र अवस्थी", "मनोहर श्याम जोशी"], 0, "भारती के संपादन में 'धर्मयुग' साहित्य-पत्रकारिता का शिखर रहा।", "Hindi / हिन्दी", "साहित्य इतिहास", 3),
  Q("'दिनमान' पत्रिका के संपादक रहे:", ["रघुवीर सहाय", "अज्ञेय (नया प्रतीक ख्याति भी)", "सर्वेश्वर दयाल सक्सेना", "श्रीकांत वर्मा"], 0, "रघुवीर सहाय ने 'दिनमान' को वैचारिक ऊँचाई दी।", "Hindi / हिन्दी", "साहित्य इतिहास", 3),
];
