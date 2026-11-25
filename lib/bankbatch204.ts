// Batch 205 (Step 232) GRAND REVISION 12 + PWA-equal v7: all-subject grand packs, WB total, phone-first PWA promise.
import type { BankQ } from "./questionbank";
function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original", sourceType: "ORIGINAL", difficulty };
}
export const batch204Questions: BankQ[] = [
Q("G12: Partners invest ₹3000 & ₹5000 for same time; ₹2400 profit — first partner gets:", ["₹900", "₹1500 second share", "₹1200 equal trap", "₹800 capital only"], 0, "Ratio 3:5; 3/8 × 2400 = 900.", "Maths", "G12 Partnership 900 A205", 1),
Q("G12: Average of first 10 natural numbers:", ["5.5", "5 first five centre", "10 last", "55 sum"], 0, "Sum 55 ÷ 10 = 5.5.", "Maths", "G12 Average First 10 55 A205", 1),
Q("G12: Mixture 3:2 (milk:water) in 20 L has milk:", ["12 L", "8 L water amount", "3 L part", "15 L guess"], 0, "Milk = 3/5 × 20 = 12 L.", "Maths", "G12 Mixture Milk 12L A205", 1),
Q("G12: If CAT is coded as FDW (+3 each letter), DOG is coded as:", ["GRJ", "CNF", "EPH", "IQK"], 0, "Uniform +3: D→G, O→R, G→J = GRJ.", "Reasoning (বুদ্ধিমত্তা)", "G12 Coding CAT FDW DOG GRJ A205", 1),
Q("G12: Odd one: Square, Rectangle, Triangle, Circle (no straight sides)", ["Circle", "Square 4 equal", "Triangle 3 sides", "Rectangle"], 0, "Circle has no straight sides/angles.", "Reasoning (বুদ্ধিমত্তা)", "G12 Odd Circle No Sides A205", 1),
Q("G12: Dictionary: Mango, Man, Manage, Manual — first:", ["Man (shortest base first)", "Mango fruit fame", "Manage verb", "Manual book"], 0, "Shorter word precedes its extensions.", "Reasoning (বুদ্ধিমত্তা)", "G12 Dictionary Man First A205", 1),
Q("G12: One word 'Government by the people':", ["Democracy", "Monarchy king", "Dictatorship one", "Bureaucracy officials"], 0, "Demo (people) + cracy (rule).", "English", "G12 Democracy One Word A205", 1),
Q("G12: Idiom 'Once in a blue moon' means:", ["Very rarely", "Every night", "Monthly fixed date", "During eclipse daily"], 0, "Blue moon idiom = rare event.", "English", "G12 Blue Moon Rarely A205", 1),
Q("G12: Spelling check trap: 'Necessary' has:", ["One c, double s (1 collar, 2 sleeves shirt trick)", "Double c", "No double s", "Necesary one s"], 0, "Necessary: c + ss pattern.", "English", "G12 Necessary Spelling Shirt A205", 1),
Q("G12: Malda (mango) + Murshidabad (Hazarduari) + Nadia (Plassey) together teach central WB:", ["History & fruit/silk belt of Bengal (Murshidabad silk)", "Only hills tea", "Only coal west", "Only sea coast"], 0, "Central WB: Nawabi history, mango, silk.", "West Bengal (পশ্চিমবঙ্গ)", "G12 Malda Murshidabad Nadia Belt A205", 1),
Q("G12: Gour + Hazarduari + Ghurni clay — fames belong to districts:", ["Malda, Murshidabad, Nadia", "All Kolkata wards", "All Darjeeling", "Bankura Purulia Paschim"], 0, "Three district-fame cards of central WB.", "West Bengal (পশ্চিমবঙ্গ)", "G12 Gour Hazarduari Ghurni Districts A205", 1),
Q("G12: Krishnanagar clay + Plassey field in Nadia teach Nadia is both:", ["Art town & history battlefield district", "Only river port", "Only sugar mills", "Only border haat"], 0, "Nadia = Ghurni art + Palashi history.", "West Bengal (পশ্চিমবঙ্গ)", "G12 Nadia Art Battle District A205", 1),
Q("G12: Krishna (Hampi) + Jahangir (painting) + Shivaji (Raigad) cover India of:", ["1500s–1600s Deccan, Mughal court & Maratha rise", "British Raj courts", "Only Gupta age", "Only Sultanate Delhi"], 0, "Three powers, two centuries, one map.", "History (ভারতের ইতihাস)", "G12 Vijay Mughal Maratha Map A205", 2),
Q("G12: Vijayanagara fell after battle of (1565):", ["Talikota", "Haldighati 1576", "Panipat 1556", "Plassey 1757"], 0, "Talikota destroyed Vijayanagara power.", "History (ভারতের ইতিহাস)", "G12 Talikota 1565 Vijayanagara A205", 2),
Q("G12: Shivaji's navy & sea forts remind: Marathas also guarded:", ["Konkan coast", "Bengal delta", "Assam rivers", "Kashmir lakes"], 0, "Maratha sea forts protected Konkan coast.", "History (ভারতের ইতihাস)", "G12 Subhas Chandra Bose Konkan Navy A205", 2),
Q("G12: Equality (14–18) + Religion (25–28) + Duties (51A) teach citizen is:", ["Equal, free in faith, bound by duties", "Only rights no duties", "Only duties no rights", "Equal only by birth state list"], 0, "Rights and duties walk together.", "Polity (সংবিধান)", "G12 Equality Religion Duties Citizen A205", 2),
Q("G12: Article 17 + 23/24 + 51A(k) education duty — which is a Right vs Duty mix-up trap?", ["51A(k) parent duty; education right is 21A", "All articles are court-enforceable rights", "17 is duty list", "21A is DPSP now only"], 0, "Separate rights from duties in options.", "Polity (সংবিধান)", "G12 21A Right 51Ak Duty Trap A205", 3),
Q("G12: Fundamental Duties can be enforced by courts directly like FR?", ["No (non-justiciable, moral-legal duties)", "Yes jail by SC direct article text", "Only in President rule", "Only for soldiers"], 0, "Duties guide citizens; not directly enforceable.", "Polity (সংবিধান)", "G12 Duties Not Court Enforced A205", 2),
Q("G12: Mouth→stomach→intestine digestion + heart 4 chambers + femur bone = body system GK:", ["One human-body table rules school science", "Only plant science asked", "Only doctors' exam", "No WB exam asks body myth"], 0, "Human body table is evergreen in WB exams.", "Science (বিজ্ঞান)", "G12 Human Body Table Evergreen A205", 1),
Q("G12: Artery away, vein towards heart — exception note (pulmonary) appears in:", ["Higher papers; school rule first, exception next", "Never read exceptions for SSC grad", "School rule is opposite always", "Veins only in legs"], 0, "Learn rule, then pulmonary exception.", "Science (বিজ্ঞান)", "G12 Artery Vein Rule Exception A205", 2),
Q("G12: Bones 206 + muscles move bones with:", ["Tendons joining muscle to bone", "Ligaments muscle muscle myth (ligament bone-bone)", "Nerves as ropes", "Skin pull"], 0, "Tendons attach muscle to bone.", "Science (বিজ্ঞান)", "G12 Tendon Muscle Bone A205", 1),
Q("G12: Nile longest + Sahara hot desert + Athens/Delhi games = world GK base:", ["Rivers, deserts & games one world page", "Only India GK enough myth", "Only Europe capitals", "Only WB rivers"], 0, "One world-GK page covers many papers.", "General Knowledge", "G12 Nile Sahara Games World Page A205", 1),
Q("G12: Constituent Assembly (1946, Rajendra Prasad, Ambedkar drafting) is India's:", ["Constitution-making holy trinity of facts", "Only freedom day facts", "Parliament after 1952 same body forever", "British council"], 0, "Three facts answer dozens of GK items.", "General Knowledge", "G12 Constituent Assembly Trinity A205", 1),
Q("G12: UNESCO + Olympics + UN agencies GK strategy:", ["Match body→work→HQ three columns", "Memorise flags only", "Skip international GK", "Only current year book"], 0, "Three-column tables crack global GK.", "General Knowledge", "G12 Body Work HQ Three Columns A205", 1),
Q("G12: NEP 5+3+3+4 + Montessori + Froebel all agree early years need:", ["Play-based foundation, not formal pressure", "Class 1 board exam", "Only rote from age 3", "No mother tongue"], 0, "Early learning through play & activity.", "Pedagogy (शिक्षাশাস্ত्र)", "G12 Early Years Play Foundation A205", 2),
Q("G12: Thorndike laws (Effect, Exercise, Readiness) exam mnemonic:", ["Reward, Practice, Ready mood — RPR", "Only punishment laws", "Only I.Q. formula", "Only stages ages"], 0, "RPR keeps Thorndike laws straight.", "Pedagogy (शिक्षাশাস্ত्र)", "G12 Thorndike RPR Mnemonic A205", 2),
Q("G12: Inclusive + NEP mother tongue at foundational stage means WB child learns best starting in:", ["Home/mother language (Bengali/medium of region)", "Only English from day one by NEP force myth", "Only Sanskrit", "Only Hindi in Bengal law"], 0, "NEP prefers home language in early years.", "Pedagogy (शिक्षাশাস্ত्र)", "G12 NEP Mother Tongue Early A205", 2),
Q("G12 PWA v7: Apexia app + website get Steps 229–232 together, so:", ["Phone-only students miss nothing (PWA-equal rule)", "App gets update after months", "Only laptop users get new batches", "App is paid now myth premium off"], 0, "PWA parity: every step lands everywhere together.", "Computer & ICT", "G12 PWA v7 Equal Everywhere A205", 2),
Q("G12: Excel SUM + PPT F5 + browser/search difference = ICT fast marks trio:", ["Formulas, presentation & web basics covered", "Only gaming asked in TET ICT myth", "Only typing speed", "Only hardware names"], 0, "Three ICT skills answer most school-ICT items.", "Computer & ICT", "G12 Excel PPT Browser Trio A205", 1),
Q("G12: Files .docx/.xlsx/.pptx belong to:", ["Word, Excel, PowerPoint", "All Word", "All games", "Only PDF family"], 0, "Office extensions are free-mark questions.", "Computer & ICT", "G12 Docx Xlsx Pptx Family A205", 1),
Q("G12: Fiscal (govt tax-spend) vs Monetary (RBI rates) — who does what:", ["Delhi budget vs Mumbai RBI rates", "Both by SEBI", "Both by courts", "Both by NABARD"], 0, "Fiscal = government, Monetary = RBI.", "Economy (অর্থনীতি)", "G12 Fiscal Govt Monetary RBI A205", 1),
Q("G12: NITI Aayog (PM chair, 2015) replaced Planning Commission to promote:", ["Cooperative federalism with states", "Central planning only commands", "British-era council", "Only Delhi development"], 0, "NITI = states as partners in planning.", "Economy (অর্থনীতি)", "G12 NITI Cooperative Federalism A205", 2),
Q("G12: Direct tax (income) vs Indirect (GST) test:", ["Who finally bears it — payer vs consumer shifted", "Both on goods only", "Both by RBI", "No difference myth in options"], 0, "Burden shifting separates direct/indirect.", "Economy (অর্থনীতি)", "G12 Direct Indirect Burden Test A205", 2),
Q("G12: মধুসূদন (মেঘনাদবধ), শরৎ (শ্রীকান্ত), জীবনানন্দ (রূপসী বাংলা)—তিন শতকের গল্প:", ["মহাকাব্য থেকে আধুনিক মন—বাংলার যাত্রা", "তিনজনই একই যুগের বন্ধু মিথ", "শুধু কবিতা সব", "শুধু নাটক"], 0, "তিন স্রষ্টা মানেই তিন যুগের বাংলা।", "Bengali (বাংলা)", "G12 Madhu Sarat Jiban Tin Jug A205", 2),
Q("G12: ছদ্মনামপদবী মেলাও: অপরাজেয় কথাশিল্পী—কে?", ["শরৎচন্দ্র চট্টোপাধ্যায়", "বিভূতিভূষণ পথের trap", "তারাশঙ্কর হাঁসুলি trap", "মানিক বন্দ্যোপাধ্যায়"], 0, "কথাশিল্পী শরৎচন্দ্রের চির উপাধি।", "Bengali (বাংলা)", "G12 Aporajeyo Kathashilpi Sarat A205", 2),
Q("G12: অমিত্রাক্ষর ছন্দের কবি ও 'ছন্দের যাদুকর' এক নন—দুজন:", ["মধুসূদন ও সত্যেন্দ্রনাথ দত্ত", "একই ব্যক্তি দুই নামে মিথ", "নজরুল ও সুকান্ত", "রবী ও জীবনানন্দ"], 0, "দুটি ছন্দ-উপাধি দুই কবির—ফাঁদ চেনো।", "Bengali (বাংলা)", "G12 Amitrakshar Jadukar Dui Kobi A205", 1),
Q("G12: Kabir (nirgun dohe), Tulsidas (awadhi Ramkatha), Surdas (braj Krishna) — Hindi bhakti map:", ["निर्गुण-सगुण की दो धाराएँ, तीन कवि", "तीनों एक ही गाँव समकालीन मित्र मिथक", "केवल रीतिकाल", "केवल आधुनिक"], 0, "भक्ति काल का नक्शा इन तीन से बनता है।", "Hindi / हिन्दी", "G12 Kabir Tulsi Sur Bhakti Map A205", 2),
Q("G12: 'रामचरितमानस अवधी, सूरसागर ब्रज' भाषा जोड़ी याद रखो क्योंकि:", ["परीक्षा भाषा-कृति जोड़ी पूछती है", "भाषा कभी नहीं पूछी जाती", "दोनों खड़ी बोली हैं", "दोनों फारसी हैं"], 0, "कृति-भाषा जोड़ी भक्ति काल की कुंजी है।", "Hindi / हिन्दी", "G12 Kriti Bhasha Jodi Bhakti Kunji A205", 1),
Q("G12: Kabir गुरु को गोविंद से आगे रखते हैं—यह सिखाता है:", ["शिक्षक का सम्मान हर युग में (TET भाव भी)", "केवल धार्मिक नियम", "पढ़ाई बिना गुरु संभव ही नहीं सभी कामों में अक्षरशः", "केवल दोहा रटना"], 0, "गुरु-सम्मान भारतीय शिक्षा की आत्मा है।", "Hindi / हिन्दी", "G12 Kabir Guru Samman Shiksha A205", 1),
Q("G12F1: Capital ratio is profits ratio when time is:", ["Same for all partners", "Different ages count", "Zero months", "Only one partner works shop daily rule no"], 0, "Equal time → capital ratio rules.", "Maths", "G12F Same Time Capital Ratio A205f", 1),

Q("G12F2: Average of 15, 25, 35:", ["25", "75 sum", "15 least", "35"], 0, "75÷3=25.", "Maths", "G12F Average 15 25 35 A205f", 1),

Q("G12F3: Removing water from mixture increases milk % because:", ["Total quantity falls, milk same", "Milk grows", "Water becomes milk", "Percent never changes"], 0, "Same milk in less total = higher %.", "Maths", "G12F Remove Water Percent Rises A205f", 2),

Q("G12F4: Odd: Pen, Pencil, Eraser, Apple (stationery club)", ["Apple", "Pen write", "Pencil write", "Eraser rub"], 0, "Apple is food; rest stationery.", "Reasoning (বুদ্ধিমত্তা)", "G12F Odd Apple Stationery A205f", 1),

Q("G12F5: Series squares 1,4,9,16 next:", ["25", "20 +4 pattern diff also teach squares anchor", "24", "32 double"], 0, "5² = 25.", "Reasoning (বুদ্ধিমত্তা)", "G12F Squares Series 25 A205f", 1),

Q("G12F6: Code Z→A, Y→B (reverse pair) M pairs:", ["N (13+14=27)", "M itself", "Z", "A"], 0, "Reverse alphabet pairs sum 27.", "Reasoning (বুদ্ধিমত্তা)", "G12F Reverse Pair M N A205f", 1),

Q("G12F7: One word 'A government by a king/queen':", ["Monarchy", "Democracy people", "Republic elected head", "Anarchy none"], 0, "Mono = one ruler royal.", "English", "G12F Monarchy One Word A205f", 1),

Q("G12F8: 'Break the ice' at a new class means:", ["Start conversation & remove shyness", "Break cold water", "End friendship", "Start quarrel"], 0, "Breaking ice eases first talk.", "English", "G12F Break Ice Shyness A205f", 1),

Q("G12F9: 'Government' spelling anchor:", ["Government (govern + ment)", "Goverment missing n", "Govarnment a", "Governmentt double t"], 0, "Govern + ment = government.", "English", "G12F Government Spelling Govern A205f", 1),

Q("G12F10: Malda mango + Nadia Plassey + Murshidabad Nawab — WBPSC asks these as:", ["District-fame matching questions", "Only essay themes", "Only map colouring", "Only current affairs"], 0, "Matching district→fame is WB's favourite format.", "West Bengal (পশ্চিমবঙ্গ)", "G12F District Fame Matching WBPSC A205f", 1),

Q("G12F11: Bhagirathi flows by Murshidabad & Nadia towns — river-district pairs (Katwa side Nadia/Bardhaman border care):", ["Read bank side carefully in maps", "All towns on east only myth", "River never forms district sense", "Only Ganga Patna asked"], 0, "Rivers often bound districts—side matters.", "West Bengal (পশ্চিমবঙ্গ)", "G12F River Bank Side District A205f", 2),

Q("G12F12: Krishnanagar clay dolls (Ghurni) got GI fame craft of:", ["Nadia (Krishnanagar)", "Darjeeling wool", "Bankura horse terracotta diff material style", "Purulia mask"], 0, "Ghurni clay models are Nadia GI craft.", "West Bengal (পশ্চিমবঙ্গ)", "G12F Ghurni GI Nadia Craft A205f", 1),

Q("G12F13: Hampi (Vijaya) + Raigad (Maratha) + Agra (Mughal) fort-capitals triangle on India map is:", ["South-west-north power story 1500-1700", "Only British cantonments", "Only Buddhist sites", "Only ports"], 0, "Three capitals tell three powers' geography.", "History (ভারতের ইতihাস)", "G12F Hampi Raigad Agra Triangle A205f", 2),

Q("G12F14: Nur Jahan + Mansur + Jahangir nature art show Mughal court prized:", ["Observation of nature (birds/flowers)", "Only theology texts", "Only war elephants", "Only maps taxation"], 0, "Jahangir era loved natural realism.", "History (ভারতের ইতihাস)", "G12F Jahangir Nature Observation Art A205f", 2),

Q("G12F15: Shivaji's coronation 1674 answer pair with fort:", ["Raigad", "Purandar treaty fort", "Torna first captured fort young age", "Sindhudurg sea fort"], 0, "Crowned at Raigad, his capital.", "History (ভারতের ইতihাস)", "G12F Raigad Coronation Pair A205f", 1),

Q("G12F16: Articles memory chain: 14 equality, 17 untouchability, 18 titles, 19 freedoms, 21 life, 21A education:", ["Number-ladder 14→21A climbs rights story", "Random numbers rote only", "All same article one", "Only 32 asked ever"], 0, "A ladder story locks article numbers.", "Polity (সংবিধান)", "G12F Article Ladder 14 To 21A A205f", 2),

Q("G12F17: Secular (Preamble) + Arts 25–28 + 51A duties on religion: citizen may:", ["Follow any faith; state stays equal to all", "State forces one faith school", "Faith bars govt job by itself Art15/16 guards", "Duties cancel rights fully"], 0, "Faith is free; state is neutral-equal.", "Polity (সংবিধান)", "G12F Faith Free State Equal A205f", 2),

Q("G12F18: Duties list includes safeguarding (natural environment Article link 51A-g with 48A DPSP):", ["Protect forests, lakes, wildlife & have compassion (51A(g))", "Only plant on Environment Day photo", "Hunting sport duty", "Cut trees for progress duty"], 0, "51A(g) is the environment duty twin of 48A.", "Polity (সংবিধান)", "G12F Duty Environment 51Ag A205f", 2),

Q("G12F19: SA node (pacemaker) + pulmonary exception + ECG = heart cluster:", ["One heart page answers many science GK", "Only surgery PG asked", "Only Hindi papers", "Only in biology honours"], 0, "Heart cluster repeats from PSC to TET.", "Science (বিজ্ঞান)", "G12F Heart Cluster SA ECG A205f", 1),

Q("G12F20: Joints trio: hinge knee, ball-socket shoulder, fixed skull:", ["Movement type = joint name memory", "All joints move same", "Only two bones exist", "Only elbow asked"], 0, "Joint examples are set GK.", "Science (বিজ্ঞান)", "G12F Joints Trio Hinge Ball Fixed A205f", 1),

Q("G12F21: Bones 206 + stapes smallest + femur longest = skeleton speed table:", ["Three facts, full skeleton marks", "Only 206 asked single", "Only doctors", "Only Hindi medium trick"], 0, "Number-small-big: skeleton in 3 lines.", "Science (বিজ্ঞান)", "G12F Skeleton 206 Stapes Femur A205f", 1),

Q("G12F22: Preamble (Justice-Liberty-Equality-Fraternity) four ideals order in exams:", ["J-L-E-F sequence as printed", "Only Liberty asked", "Only Fraternity means brother tax", "Order never matters in match type actually it does"], 0, "Match questions use exact Preamble order.", "General Knowledge", "G12F Preamble JLEF Order A205f", 1),

Q("G12F23: Drafting 7 + Assembly 1946 + Force 1950 dates ladder:", ["1946 meet → 1949 adopt → 1950 force", "All 1947 one day", "1950 first meet trap", "1942 drafting quit"], 0, "Three-date ladder settles constitution GK.", "General Knowledge", "G12F Constitution Dates Ladder 46 49 50 A205f", 1),

Q("G12F24: Everest Nepal-China + Nile Africa + Pacific ocean = world map anchors:", ["Peak-river-ocean world trio", "Only Asia asked", "Only WB map", "Only games venues"], 0, "World anchors frame all geography GK.", "General Knowledge", "G12F Everest Nile Pacific Anchors A205f", 1),

Q("G12F25: RPR Thorndike + play-way + prepared environment: primary teacher is:", ["Guide who prepares, lets child act & rewards effort", "Lecturer for 3-year-olds", "Punisher in chief", "Only exam paper setter"], 0, "Early teaching = environment + activity + praise.", "Pedagogy (शिक्षাশাস্ত्र)", "G12F Primary Teacher Guide Praise A205f", 2),

Q("G12F26: Readiness failure sign: bright child suddenly silent—teacher first:", ["Ask gently & check home/health reasons", "Shame in assembly", "Double test same day", "Ignore whole year"], 0, "Readiness includes emotional readiness.", "Pedagogy (शिक्षাশাস্ত्र)", "G12F Silent Child Ask Gently A205f", 2),

Q("G12F27: TET theory matching (Thorndike trial, Pavlov bell, Kohler insight, Skinner lever):", ["Theorist→experiment animal pairs are diamond marks", "All did dogs myth", "Only names birth years", "Only Indian thinkers asked in WB TET false"], 0, "Pair theorist with experiment & animal.", "Pedagogy (शिक्षাশাস্ত्र)", "G12F Theorist Experiment Animal Pairs A205f", 2),

Q("G12F28: PWA v7 home-screen Apexia icon means student can:", ["Open Apexia like an app, no browser typing daily", "Must pay app store", "Needs new phone yearly", "Works only in school Wi-Fi"], 0, "Installed PWA opens in one tap.", "Computer & ICT", "G12F PWA Icon One Tap A205f", 1),

Q("G12F29: PPT+Excel+Word on phone Office apps: aspirant teacher can:", ["Make slides, marksheets & notes from phone itself", "Needs costly desktop surely for basics", "Only play games on phone", "Only forward PDFs"], 0, "Phone Office skills are real exam skills.", "Computer & ICT", "G12F Phone Office Slides Marks Notes A205f", 1),

Q("G12F30: =SUM vs =AVERAGE vs =MAX confusion solved by:", ["Reading function name meaning first", "Guessing longest formula", "Only English weak skip all", "Only MAX always marks"], 0, "Name tells job: sum/average/max.", "Computer & ICT", "G12F Function Name Meaning Excel A205f", 1),

Q("G12F31: NITI (2015, PM) + Finance Commission (280) + GST Council (FM): three bodies, three jobs:", ["Plan-partner, tax-share, GST decisions", "All set repo", "All conduct exams", "All print notes"], 0, "Body-job matching is economy diamond.", "Economy (অর্থনীতি)", "G12F NITI FC GSTC Three Jobs A205f", 2),

Q("G12F32: Direct tax (income/TDS) paid by earner, indirect (GST) borne by buyer:", ["Earner vs buyer = tax map final", "Both by RBI notes", "Both by panchayat", "Both abolished myth"], 0, "Who bears it decides the tax type.", "Economy (অর্থনীতি)", "G12F Tax Earner Buyer Map A205f", 1),

Q("G12F33: Fiscal deficit school formula: total expenditure minus total receipts (excluding borrowings):", ["Borrowing need = fiscal deficit", "Profit of govt", "Bank NPA", "Only railway loss"], 0, "Deficit shows how much govt must borrow.", "Economy (অর্থনীতি)", "G12F Fiscal Deficit Borrowing Need A205f", 2),

Q("G12F34: মধুসূদন-শরৎ-জীবনানন্দ যুগ সিঁড়ি (মহাকাব্য→কথাসাহিত্য→আধুনিক কবিতা):", ["তিন ধাপে বাংলা সাহিত্যের ইতিহাস পকেটে", "তিনজন সমসাময়িক বন্ধু", "শুধু রবীন্দ্র যুগ সব", "শুধু গদ্য যুগ"], 0, "যুগ-সিঁড়ি ধরলেই সাহিত্য সহজ।", "Bengali (বাংলা)", "G12F Madhu Sarat Jiban Jug Siri A205f", 2),

Q("G12F35: বনলতা সেন (নাটোর) + রূপসী বাংলা (সনেট) + ধূসর পাণ্ডুলিপি (প্রথম): জীবনানন্দ ত্রয়ী:", ["নায়িকা-কাব্য-প্রথম বই ত্রিকোণ", "সব রবীন্দ্র রচনা trap", "সব নজরুল", "সব সুনীল সম্পাদনা"], 0, "তিন তথ্যে জীবনানন্দ প্রশ্ন শেষ।", "Bengali (বাংলা)", "G12F Banalata Rupasi Dhushar Trio A205f", 1),

Q("G12F36: উপাধি ফাঁদ সেট: ছন্দের যাদুকর ≠ অমিত্রাক্ষর জনক ≠ বিদ্রোহী ≠ রূপসী:", ["চার উপাধি চার কবি (সত্যেন, মধু, নজরুল, জীবনানন্দ)", "সবাই রবীন্দ্রনাথের ছদ্মনামপদবী মিথ", "দুজন একই", "উপাধি পরীক্ষায় আসে না"], 0, "উপাধি চারজোড়া মুখস্থ মানেই সাহিত্য বোনাস।", "Bengali (বাংলা)", "G12F Char Upadhi Char Kabi Set A205f", 2),

Q("G12F37: कबीर-तुलसी-सूर त्रिकोण (निर्गुण-अवधी-ब्रज) भक्ति मानचित्र:", ["दोहे-मानस-सागर एक नज़र में भक्ति काल", "तीनों रीतिकाल दरबारी", "तीनों आधुनिक प्रयोगवाद", "तीनों केवल गद्य"], 0, "तीन कृति, तीन भाषा, एक भक्ति युग।", "Hindi / हिन्दी", "G12F Kabir Tulsi Sur Trikon Map A205f", 1),

Q("G12F38: 'ढाई आखर प्रेम का' (कबीर) + 'मर्यादा पुरुषोत्तम' (तुलसी राम) + 'बाल लीला' (सूर):", ["भाव-चाबी से कवि पहचानो, नाम रटो मत", "सब एक ही कवि के नाम", "केवल जन्मस्थान पूछा जाता है", "केवल मृत्यु वर्ष"], 0, "भाव-पहचान साहित्य का शॉर्टकट है।", "Hindi / हिन्दी", "G12F Bhav Chabi Kavi Pehchan A205f", 2),

Q("G12F39: अष्टछाप में सूरदास सबसे ऊँचे—पुष्टिमार्ग के इस समूह में कवियों की संख्या (अष्ट=आठ):", ["आठ कवि", "चार छायावाद trap", "एक सूर ही समूह", "बारह"], 0, "अष्टछाप = आठ Krishna भक्त कवि।", "Hindi / हिन्दी", "G12F Ashtachhap Eight Kavi A205f", 1),

Q("Grand12 maths seal: ratio-average-mixture are one family (parts of a total):", ["All three split totals by parts", "Three unrelated chapters fear", "Only mixture in PSC never average myth", "Only ratio in TET"], 0, "Parts thinking unites ratio, average, mixture.", "Maths", "G12S Ratio Average Mixture Family Seal205", 1),

Q("Grand12 reasoning seal: coding-series-dictionary all run on:", ["Alphabet positions 1–26 (EJOTY anchors)", "Only English meanings", "Only luck", "Only calculator"], 0, "Positions are reasoning's mother key.", "Reasoning (বুদ্ধিমত্তা)", "G12S Alphabet Positions Mother Key Seal205", 1),

Q("Grand12 English seal: one-word + idiom + spelling = vocabulary bank that:", ["Repeats in every WB paper (Devil's favourite trio)", "Never asked in PSC myth opposite", "Only for essay mains", "Only spoken course"], 0, "Vocab trio is English's permanent crop.", "English", "G12S Vocab Trio Permanent Crop Seal205", 1),

Q("Grand12 WB seal: district HQ + river + fame + product four-point card:", ["Any WB district answered in 4 points", "Only capital Kolkata card", "Only 23 names list", "Only map outline"], 0, "Four-point cards defeat district GK.", "West Bengal (পশ্চিমবঙ্গ)", "G12S District Four Point Card Seal205", 1),

Q("Grand12 history seal: powers rise-fall by capital + king + battle year:", ["Capital-king-battle triangle per empire", "Only king lists", "Only battle grounds tourism", "Only coins"], 0, "Triangle facts build empires in memory.", "History (ভারতের ইতিহাস)", "G12S Capital King Battle Triangle Seal205", 2),

Q("Grand12 polity seal: rights (III) + duties (51A) + DPSP (IV) + local (73/74):", ["Constitution's four family rooms in one house", "Only Supreme Court chapters", "Only election articles", "Only President powers"], 0, "Four rooms tour covers most polity GK.", "Polity (সংবিধান)", "G12S Constitution Four Rooms Seal205", 2),

Q("Grand12 science seal: body + plant + light/electricity are WB science's:", ["Three farms where all papers graze", "Only botany in WB exams myth", "Only physics formulas", "Only chemistry symbols"], 0, "Rotate three farms; science is harvested.", "Science (বিজ্ঞান)", "G12S Science Three Farms Seal205", 1),

Q("Grand12 GK seal: year-city-host + body-HQ-work matchings:", ["Pairs & trios beat paragraphs in GK", "Only one-liner capitals", "Only sports", "Only awards March yearly"], 0, "Matching format is GK's exam language.", "General Knowledge", "G12S GK Pairs Trios Language Seal205", 1),

Q("Grand12 pedagogy seal: child first, activity second, test third order:", ["Development before measurement (TET soul)", "Test first child last ranker raj", "Only theory names", "Only NEP dates"], 0, "Pedagogy options reward this order.", "Pedagogy (शिक्षাশাস্ত्र)", "G12S Child Activity Test Order Seal205", 2),

Q("Grand12 ICT seal: Office + internet + safety + PWA = aspirant's phone is:", ["Office, library, bank-guard & classroom in pocket", "Only entertainment device parents right myth", "Only for toppers city", "Only English users"], 0, "Phone mastery is modern merit.", "Computer & ICT", "G12S Phone Office Library Guard Seal205", 1),

Q("Grand12 economy seal: RBI-SEBI-NABARD-NITI-GST five signposts:", ["India economy map in five boards", "Only budget speech yearly", "Only Sensex TV", "Only bank clerk syllabus"], 0, "Five boards locate any economy question.", "Economy (অর্থনীতি)", "G12S Economy Five Signposts Seal205", 2),

Q("Grand12 Bengali seal: কবি-উপাধি-কাব্য-চরিত্র চার ঘর পূরণ করলেই:", ["বাংলা সাহিত্য বোর্ডে পুরো নম্বর", "শুধু ব্যাকরণ নম্বর", "শুধু রচনা মুখস্থ", "শুধু রবীন্দ্র অধ্যায়"], 0, "চার ঘরের ছক সাহিত্যের জয় ছক।", "Bengali (বাংলা)", "G12S Kobi Upadhi Kabya Charitra Seal205", 1),

Q("Grand12 Hindi seal: कवि-कृति-भाषा-भाव चार खाने हिंदी साहित्य की कुंजी:", ["चार खाने भरते ही भक्ति से आधुनिक तक साफ", "केवल व्याकरण नंबर", "केवल मुहावरे", "केवल पत्र लेखन"], 0, "चार खानों वाला चार्ट साहित्य जीतता है।", "Hindi / हिन्दी", "G12S Kavi Kriti Bhasha Bhav Seal205", 1),

Q("SealX1: 100 average of 2 numbers is 50 means total:", ["100", "50 one number", "25", "200"], 0, "Average × count = total.", "Maths", "G12X Average Total 100 Seal205x", 1),

Q("SealX2: Letter pair sums 27: D partner:", ["W (23)", "D self", "A", "Z"], 0, "4+23=27.", "Reasoning (বুদ্ধিমত্তা)", "G12X D W Pair 27 Seal205x", 1),

Q("SealX3: 'At sixes and sevens' idiom means:", ["In confusion/disorder", "At 6-7 pm", "Six seven sum maths", "Very orderly parade"], 0, "At sixes and sevens = confused state.", "English", "G12X Sixes Sevens Confusion Seal205x", 2),

Q("SealX4: Farakka & Malda-Murshidabad Ganga-Bhagirathi split point is in WB's:", ["Murshidabad-Malda river belt (Farakka Barrage famed)", "Darjeeling ridge", "Sundarban only sea", "Dooars Teesta only"], 0, "Farakka Barrage divides Ganga flow near Malda-Murshidabad.", "West Bengal (পশ্চিমবঙ্গ)", "G12X Farakka Barrage River Belt Seal205x", 2),

Q("SealX5: Humayun's tomb Delhi was early grand garden-tomb (Mughal architecture seed):", ["Humayun Tomb before Taj tradition", "Only Lodi garden small", "British cemetery", "Gupta stupa"], 0, "Humayun's tomb inspired later Mughal tombs incl. Taj style line.", "History (ভারতের ইতিহাস)", "G12X Humayun Tomb Garden Seed Seal205x", 2),

Q("SealX6: 26 Nov Constitution Day + 26 Jan Republic Day pair difference:", ["Adopted vs Enforced", "Both independence", "Both Gandhi Jayanti", "Both election days"], 0, "Adopt Nov, enforce Jan—pair never swap.", "Polity (সংবিধান)", "G12X Adopt Enforce Date Pair Seal205x", 1),

Q("SealX7: Tendon vs ligament pair in one line:", ["Muscle-bone (tendon), bone-bone (ligament)", "Both nerve cords", "Both skin layers", "Both blood vessels"], 0, "T-L pair settles joint questions.", "Science (বিজ্ঞান)", "G12X Tendon Ligament One Line Seal205x", 1),

Q("SealX8: First Indian in space (1984, Indo-Soviet):", ["Rakesh Sharma", "Kalpana Chawla NASA later tragedy", "Yuri Gagarin world first Russian", "Sunita Williams ISS"], 0, "Rakesh Sharma flew in 1984.", "General Knowledge", "G12X Rakesh Sharma Space 1984 Seal205x", 1),

Q("SealX9: Punishment-free classroom under RTE spirit means teacher uses:", ["Guidance, praise & restorative talk", "Fear of stick invisible", "Marks terror", "Public lists shame"], 0, "Discipline without fear is law & pedagogy.", "Pedagogy (शिक्षাশাস্ত्र)", "G12X Punishment Free Guidance Praise Seal205x", 1),

Q("SealX10: Apexia v7 update reaching app & site together shows our rule:", ["Website-PWA parity in every step (never website-only)", "App later paid convert", "Only notice board", "Only email students"], 0, "Parity is the G12 promise kept.", "Computer & ICT", "G12X Parity Every Step Promise Seal205x", 1),

Q("SealX11: Atal Pension/APY & Jan Dhan & Mudra belong to family of:", ["Financial inclusion schemes of Govt of India", "SEBI share tips", "RBI coin designs", "State PSC rules"], 0, "Inclusion: account, credit, pension for all.", "Economy (অর্থনীতি)", "G12X JanDhan Mudra Pension Inclusion Seal205x", 1),

Q("SealX12: 'সোনার তরী' রবীন্দ্রনাথের, 'রূপসী বাংলা' অন্যজনের—শেষ ফাঁদ সজাগ:", ["জীবনানন্দের রূপসী, রবির তরী—গুলিয়ো না", "দুটোই রবীন্দ্র", "দুটোই জীবনানন্দ", "দুটোই নজরুল"], 0, "কাব্য নামে কবি মেলা সবচেয়ে বড় ফাঁদ।", "Bengali (বাংলা)", "G12X Sonar Rupasi Gulio Seal205x", 1),

Q("SealX13: रामचरितमानस चौपाई-दोहा में, सूरसागर पदों में—रूप पहचान:", ["मानस कथा-प्रबंध, सूर गेय पद", "दोनों नाटक", "दोनों पत्र", "दोनों गद्य"], 0, "रूप से कृति पहचानना परीक्षा कला है।", "Hindi / हिन्दी", "G12X Manas Chaupai Sagar Pad Seal205x", 2),

];
