// Apexia Step 79 — Content Batch 53: trigonometry basics / statement-assumptions / tense consistency / Bengal Renaissance / revolutionary Bengal / CAG-AG bodies / ecology / world sport / lesson planning / Digital India / NITI Aayog / Mahasweta Devi / Veergatha-Aadikal. 104 ORIGINAL explained questions.
import type { BankQ } from "./questionbank";

function Q(q: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, why: string, subject: string, topic: string, difficulty: 1 | 2 | 3): BankQ {
  return { q, options, answer, why, subject, topic, source: "Apexia Original Question Bank", sourceType: "ORIGINAL", difficulty };
}

export const batch52Questions: BankQ[] = [
// ── Trigonometry Basics ──
Q("In a right triangle, sin θ = opposite/hypotenuse. If opposite = 3, hypotenuse = 5, cos θ =", ["3/5", "4/5", "5/3", "3/4"], 1, "Adjacent = 4 (3-4-5 triangle); cos = 4/5.", "Maths", "Trigonometry", 1),
Q("tan 45° equals:", ["1/√3", "1", "√3", "0"], 1, "tan45 = sin/cos = 1.", "Maths", "Trigonometry", 1),
Q("sin²θ + cos²θ =", ["0", "1", "2", "tan²θ"], 1, "The master identity — true for every angle.", "Maths", "Trigonometry", 1),
Q("A ladder leans at 60° to ground, foot 4 m from wall. Ladder length?", ["8 m", "6 m", "4√3 m", "10 m"], 0, "cos60 = 4/L = 1/2 → L = 8 m.", "Maths", "Trigonometry", 2),
Q("From top of 20 m tower, angle of depression to a boat is 45°. Boat distance from tower foot?", ["10 m", "20 m", "28 m", "40 m"], 1, "tan45 = 20/d = 1 → d = 20 m.", "Maths", "Trigonometry", 2),
Q("sin 30° + cos 60° =", ["1", "1.5", "0.5", "√3"], 0, "1/2 + 1/2 = 1.", "Maths", "Trigonometry", 2),
Q("If sin θ = 1/2, θ (acute) =", ["60°", "30°", "45°", "90°"], 1, "Standard table: sin30 = 1/2.", "Maths", "Trigonometry", 1),
Q("A tree's shadow is 10√3 m when the sun's angle of elevation is 30°. Height of the tree?", ["20 m", "10 m", "30 m", "5 m"], 1, "tan30 = h/(10√3) = 1/√3, so h = 10 m.", "Maths", "Trigonometry", 3),

// ── Statement & Assumptions ──
Q("Statement: 'Read Apexia daily to crack WB exams.' Implicit assumption?", ["All students have phones", "Daily study improves exam performance", "Exams are cancelled", "Books are banned"], 1, "Advice assumes regularity helps learning.", "Reasoning (বুদ্ধিমত্তা)", "Assumptions", 2),
Q("Statement: School notice 'Bring tiffin from home tomorrow — canteen closed.' Assumption:", ["Students dislike canteen", "Students normally eat from canteen/school arrangement", "Tiffin is banned daily", "Parents cook well"], 1, "Warning makes sense only if canteen is a usual option.", "Reasoning (বুদ্ধিমত্তা)", "Assumptions", 2),
Q("Statement: 'This medicine should be taken after food.' Assumption:", ["Medicine is costly", "Taking it on empty stomach may be unsuitable/less effective", "Food cures disease", "Doctors insist unnecessarily"], 1, "Direction rests on food interaction.", "Reasoning (বুদ্ধিমত্তা)", "Assumptions", 2),
Q("Statement: 'Join our gym — first month free.' Hidden assumption:", ["Everyone is ill", "Free trial attracts joining later", "Gyms are costly", "Exercise is harmful"], 1, "Offer assumes trial converts to membership.", "Reasoning (বুদ্ধিমত্তা)", "Assumptions", 3),
Q("Statement: A sign 'No smoking in train.' Assumption:", ["Smoking is fully legal everywhere", "People may smoke unless prohibited, and prohibition will be obeyed", "Trains catch fire daily", "Smokers cannot read"], 1, "Rules assume potential behaviour + compliance.", "Reasoning (বুদ্ধিমত্তা)", "Assumptions", 2),
Q("Statement: 'If you are a poet, we will publish you,' said the editor to Rahim. Assumption:", ["Rahim is a poet already", "Rahim may be a poet (condition applies)", "Editor hates poetry", "Publishing is free"], 1, "Conditional promise assumes condition may hold.", "Reasoning (বুদ্ধিমত্তা)", "Assumptions", 3),
Q("Statement: 'Warning: This bridge is weak.' Assumption for putting the sign?", ["Bridge will fall today", "Warning will alert users to be careful/avoid", "No one crosses", "Engineers are lazy"], 1, "Sign assumed useful.", "Reasoning (বুদ্ধিমত্তা)", "Assumptions", 1),
Q("Statement: 'Buy 1 Get 1 Free on shoes.' Implicit:", ["Shoes are bad quality", "Offer will attract more buyers/sales", "Shop is closing forever", "Shoes free always"], 1, "Discount logic works only via demand rise.", "Reasoning (বুদ্ধিমত্তা)", "Assumptions", 2),

// ── Tense Consistency & Fillers ──
Q("Fill: By the time we reached, the train ___ already.", ["leaves", "had left", "has leave", "will leave"], 1, "Earlier past action = past perfect.", "English", "Tense Consistency", 2),
Q("Fill: She ___ in Kolkata since 2015.", ["lives", "has been living", "lived yesterday", "live"], 1, "Since + point of time → present perfect continuous.", "English", "Tense Consistency", 1),
Q("Choose correct: 'If I were a bird, I ___ fly.'", ["will", "would", "shall fly daily", "can"], 1, "Imaginary condition → would.", "English", "Tense Consistency", 2),
Q("Fill: The sun ___ in the east.", ["rise", "rises", "rose today", "rising"], 1, "Universal truth = simple present, singular 'rises'.", "English", "Tense Consistency", 1),
Q("Correct sequence: 'He said that he ___ busy.'", ["is", "was", "will", "be"], 1, "Reported speech backshifts to was.", "English", "Tense Consistency", 1),
Q("Fill: I wish I ___ the answer.", ["know", "knew", "known", "knows"], 1, "Wish + past = unreal present wish.", "English", "Tense Consistency", 3),
Q("Fill: Scarcely had we sat ___ the bell rang.", ["than", "when", "then", "after"], 1, "Scarcely/Hardly … when (Never 'than').", "English", "Tense Consistency", 3),
Q("Fill: Either of the two boys ___ done this.", ["have", "has", "are", "were"], 1, "Either = singular → has.", "English", "Tense Consistency", 2),

// ── Bengal Renaissance ──
Q("Henry Derozio is remembered for leading:", ["Young Bengal movement", "Sati abolition law directly", "Widow Remarriage Act drafting", "Swadeshi movement"], 0, "Derozio's Hindu College students — free-thinking Young Bengal.", "West Bengal GK", "Bengal Renaissance", 2),
Q("Brahmo Samaj (1828) split later mainly producing:", ["Only Arya Samaj", "Adi Brahmo, Brahmo Samaj of India (Keshab), Sadharan Brahmo", "Theosophical Society", "Ramakrishna Mission"], 1, "Splits of 1866 & 1878 shaped Bengal reform.", "West Bengal GK", "Bengal Renaissance", 3),
Q("Akshay Kumar Datta & the Tattwabodhini Patrika promoted:", ["Blind ritual", "Rational religion & Bengali prose science writing", "Only poetry", "Vedanta rituals"], 1, "Tattwabodhini (1843) spread rational thought in Bengali.", "West Bengal GK", "Bengal Renaissance", 3),
Q("David Hare (watchmaker of Scotland) contributed to Bengal by:", ["Founding Hindu College & supporting English education", "Building Victoria Memorial", "Starting railways", "Tea gardens"], 0, "Hare School & Hare's patronage of colleges.", "West Bengal GK", "Bengal Renaissance", 2),
Q("'Hutom Pyanchar Naksha' (1862) satirised Kolkata society — author:", ["Kaliprasanna Sinha", "Pyarichand Mitra", "Tekchand Thakur", "Bhudev Mukhopadhyay"], 0, "Kaliprasanna Sinha as 'Hutom' — also patron of Mahabharata translation.", "West Bengal GK", "Bengal Renaissance", 3),
Q("Pyarichand Mitra's 'Alaler Gharer Dulal' (1857) is important as:", ["First Bengali novel candidate (early prose fiction)", "First Bengali poem", "First newspaper", "First drama"], 0, "Tekchand Thakur's satire — early Bengali novel milestone.", "West Bengal GK", "Bengal Renaissance", 3),
Q("Radhakanta Deb & conservatives opposed which reform strongly led by Rammohan?", ["Railways", "Abolition of Sati (1829)", "English schools", "Widow remarriage only in 1900"], 1, "Dharma Sabha defended Sati against Rammohan's campaign.", "West Bengal GK", "Bengal Renaissance", 2),
Q("Bethune School for girls (1849) was established with support of:", ["Derozio alone", "J.E.D. Bethune & Vidyasagar", "Keshab Sen", "Annie Besant"], 1, "Bethune founded; Vidyasagar as secretary expanded girls' schools.", "West Bengal GK", "Bengal Renaissance", 2),

// ── Revolutionary Movement in Bengal ──
Q("Anushilan Samiti (1902) was founded in Kolkata by:", ["Pramathanath Mitra pattern (with Satish Chandra Basu's akhra roots)", "Aurobindo alone in 1910", "Bagha Jatin", "Surya Sen"], 0, "Anushilan grew from physical-culture akhras into revolutionary network.", "History (ভারতের ইতিহাস)", "Revolutionary Bengal", 3),
Q("Khudiram Bose was hanged (1908) at age of about:", ["25", "18-19 (youngest martyrs)", "30", "15"], 1, "Muzaffarpur bombing case (with Prafulla Chaki).", "History (ভারতের ইতিহাস)", "Revolutionary Bengal", 1),
Q("The Alipore Bomb Case (1908) famously prosecuted:", ["Aurobindo Ghosh (acquitted)", "Surya Sen", "Jatin Das", "Bhagat Singh"], 0, "Aurobindo defended by Chittaranjan Das; acquitted 1909.", "History (ভারতের ইতিহাস)", "Revolutionary Bengal", 2),
Q("Bagha Jatin died (1915) in battle with police at:", ["Chandernagore", "Balasore (Burha Balang river bank)", "Midnapore", "Kolkata"], 1, "Jatindranath Mukherjee — Indo-German plot hero.", "History (ভারতের ইতিহাস)", "Revolutionary Bengal", 2),
Q("Chittagong Armoury Raid (1930) was led by:", ["Surya Sen (Masterda)", "Pritilata", "Kalpana Datta alone", "Ananta Singh only member"], 0, "18 April 1930 — armouries seized, 'Indian Republican Army' proclaimed.", "History (ভারতের ইতিহাস)", "Revolutionary Bengal", 1),
Q("Pritilata Waddedar led attack (1932) on:", ["Writers' Building", "European Club, Pahartali (Chittagong)", "Alipore Jail", "Howrah station"], 1, "First woman martyr of Bengal's armed struggle (in many accounts).", "History (ভারতের ইতিহাস)", "Revolutionary Bengal", 2),
Q("The Writers' Building attack (1930) trio was:", ["Benoy-Badal-Dinesh", "Khudiram-Prafulla", "Surya-Ananta", "Jatin-Bagha"], 0, "8 Dec 1930 — assassination of Inspector General Simpson in Writers'.", "History (ভারতের ইতিহাস)", "Revolutionary Bengal", 2),
Q("Jatin Das is remembered for:", ["Writing Bande Mataram song", "63-day hunger strike martyrdom in Lahore jail (1929)", "Chittagong raid", "INA trial defence"], 1, "Bhagat Singh's comrade; died for prisoners' rights.", "History (ভারতের ইতিহাস)", "Revolutionary Bengal", 2),

// ── CAG & Constitutional Bodies ──
Q("CAG of India is appointed under Article:", ["148", "76", "263", "280"], 0, "Comptroller & Auditor General — guardian of public purse.", "Polity (সংবিধান)", "Constitutional Bodies", 1),
Q("CAG's reports on Union accounts are submitted to:", ["PM", "President → laid before Parliament", "Supreme Court", "RBI"], 1, "Art 151; examined by PAC.", "Polity (সংবিধান)", "Constitutional Bodies", 2),
Q("Attorney General of India (Art 76) is:", ["Elected by LS", "Appointed by President — first law officer", "Chief Justice's deputy", "A minister"], 1, "AG can speak in Parliament but not vote.", "Polity (সংবিধান)", "Constitutional Bodies", 1),
Q("CAG can be removed in the same manner as:", ["Governor", "Supreme Court judge", "Election Commissioner only", "Speaker"], 1, "Removal protection ensures audit independence.", "Polity (সংবিধান)", "Constitutional Bodies", 2),
Q("Advocate General of a State is appointed by:", ["Governor (Art 165)", "Chief Minister alone permanently", "High Court", "President"], 0, "State's first law officer.", "Polity (সংবিধান)", "Constitutional Bodies", 2),
Q("CAG audits accounts of:", ["Only Centre", "Union, States & government companies/authorities", "Private firms", "NGOs only donor"], 1, "From municipalities to PSUs (under statutes).", "Polity (সংবিধান)", "Constitutional Bodies", 2),
Q("First CAG of independent India was:", ["V. Narahari Rao", "Ashok Chanda tenure later", "Rajiv Mehrishi", "Girish Chandra Murmu later"], 0, "V. Narahari Rao (1948-54).", "Polity (সংবিধান)", "Constitutional Bodies", 3),
Q("Solicitor General differs from Attorney General as:", ["Higher rank than AG", "Second law officer assisting AG", "State officer", "Judge"], 1, "SG assists the AG; AG is the chief law officer.", "Polity (সংবিধান)", "Constitutional Bodies", 3),

// ── Ecology & Environment ──
Q("In a food chain Grass → Grasshopper → Frog → Snake → Eagle, the frog is:", ["Producer", "Secondary consumer", "Primary consumer", "Decomposer"], 1, "Grasshopper primary; frog secondary; snake tertiary.", "Science (বিজ্ঞান)", "Ecology", 1),
Q("Only about ___ energy transfers between trophic levels (Lindeman).", ["50%", "10%", "90%", "1%"], 1, "10% law — rest lost as heat/life processes.", "Science (বিজ্ঞান)", "Ecology", 2),
Q("Decomposers in ecosystems are mainly:", ["Lions", "Bacteria & fungi", "Eagles", "Trees"], 1, "They recycle nutrients from dead matter.", "Science (বিজ্ঞান)", "Ecology", 1),
Q("'Eutrophication' of lakes is caused by excess:", ["Sand", "Nitrates/phosphates (fertiliser runoff) causing algal bloom", "Oxygen", "Fish"], 1, "Algae die → oxygen crashes → fish kills.", "Science (বিজ্ঞান)", "Ecology", 2),
Q("The ozone layer protects us from:", ["Infrared only", "Harmful UV radiation", "Sound", "X-rays from phones"], 1, "Stratospheric ozone; CFCs damaged it (Montreal Protocol 1987).", "Science (বিজ্ঞান)", "Ecology", 1),
Q("Which is a 'keystone' role example: sea otter protects kelp forests by eating:", ["Kelp directly", "Sea urchins (which graze kelp)", "Fish eggs only", "Plankton"], 1, "Removing keystone species collapses the web.", "Science (বিজ্ঞান)", "Ecology", 3),
Q("'Carbon footprint' measures:", ["Shoe carbon", "Greenhouse gas emissions caused by an activity/person", "Forest area", "Coal weight"], 1, "Reduce-reuse & clean energy shrink it.", "Science (বিজ্ঞান)", "Ecology", 1),
Q("Wetlands like East Kolkata Wetlands are called 'kidneys of landscape' because they:", ["Store fish only", "Naturally filter/purify wastewater & recharge water", "Make rain daily", "Block floods fully"], 1, "Ramsar site — sewage-fed fisheries marvel.", "Science (বিজ্ঞান)", "Ecology", 2),

// ── World Sport ──
Q("Olympic Games are held every:", ["2 years", "4 years", "5 years", "Yearly"], 1, "Summer & Winter alternate every 2 years within 4-year cycle.", "General Knowledge", "World Sport", 1),
Q("FIFA World Cup 2022 was won by:", ["France", "Argentina (Messi)", "Brazil", "Croatia"], 1, "Qatar 2022 — Argentina beat France on penalties.", "General Knowledge", "World Sport", 1),
Q("The country with most Olympic medals overall:", ["China", "USA", "Russia (USSR line)", "UK"], 1, "USA leads all-time medal tally.", "General Knowledge", "World Sport", 2),
Q("Tennis tournament played on grass:", ["Roland Garros", "Wimbledon", "US Open", "Australian Open"], 1, "Wimbledon (London) since 1877.", "General Knowledge", "World Sport", 1),
Q("'Ranji Trophy' named after:", ["Ranji coach", "K.S. Ranjitsinhji", "Ranjit Singh king", "A stadium"], 1, "Legendary Nawanagar prince-batsman of England & India fame.", "General Knowledge", "World Sport", 2),
Q("Chess world body FIDE headquarters historically & current association: FIDE founded (1924) in:", ["Paris", "London", "Moscow", "New York"], 0, "FIDE founded in Paris, 20 July 1924.", "General Knowledge", "World Sport", 3),
Q("Usain Bolt's 100 m world record (9.58s) was set in:", ["2008 Beijing", "2009 Berlin World Championships", "2012 London", "2016 Rio"], 1, "Berlin 2009 — still unbeaten.", "General Knowledge", "World Sport", 2),
Q("India's highest team-sport world title in kabaddi: India has won most World Cups in:", ["Hockey", "Kabaddi (dominant champions)", "Football", "Volleyball"], 1, "India's kabaddi World Cup dominance (men).", "General Knowledge", "World Sport", 2),

// ── Lesson Planning ──
Q("Herbart's lesson steps begin with:", ["Application first", "Preparation (linking previous knowledge)", "Testing first", "Homework first"], 1, "Preparation → Presentation → Association → Generalisation → Application.", "Pedagogy (शिक्षाशास्त्र)", "Lesson Planning", 2),
Q("A good lesson plan's 'learning objectives' should be:", ["Vague wishes", "Specific, observable & measurable ('students will solve 5 sums')", "Only teacher activities", "Secret"], 1, "ABCD/SMART-style objectives guide assessment.", "Pedagogy (शिक्षाशास्त्र)", "Lesson Planning", 1),
Q("'Set induction' at lesson start means:", ["Punishing latecomers", "Capturing attention & linking to today's topic (hook)", "Final summary", "Marking attendance only"], 1, "First 3-5 minutes decide the lesson (Apexia's hook rule!).", "Pedagogy (शिक्षाशास्त्र)", "Lesson Planning", 1),
Q("Blackboard work in a lesson plan should include:", ["Full textbook copy", "Key points diagrammed in student's language order", "Only date", "Teacher's signature art"], 1, "Planned board summary aids revision.", "Pedagogy (शिक्षाशास्त्र)", "Lesson Planning", 2),
Q("The 'closure' phase of a lesson:", ["Bell ringing", "Summarising, checking understanding & linking forward", "Giving homework blindly", "Extra lecture"], 1, "Closure consolidates memory.", "Pedagogy (शिक्षाशास्त्र)", "Lesson Planning", 1),
Q("Micro-teaching is used in teacher training to:", ["Teach full school", "Practise one skill (questioning, explanation) in short scaled lessons", "Avoid students", "Only theory"], 1, "5-10 minute teach-reteach cycles (Allen & Eve origin).", "Pedagogy (शिक्षाशास्त्र)", "Lesson Planning", 2),
Q("Teaching aids are chosen mainly by:", ["Price only", "Objective fit — aid must serve the concept, not decoration", "Colour", "Size biggest"], 1, "Dalton's/Kothari guidance: aids for clarity, not show.", "Pedagogy (शिक्षाशास्त्र)", "Lesson Planning", 2),
Q("A unit plan differs from daily lesson plan as it:", ["Is shorter", "Plans a whole chapter over several periods with tests", "Has no objectives", "Only homework"], 1, "Unit → lesson breakdown keeps syllabus coverage complete.", "Pedagogy (शिक्षाशास्त्र)", "Lesson Planning", 2),

// ── Digital India & E-Governance ──
Q("'Digital India' programme launched (2015) pillars include:", ["Only mobiles", "Digital infrastructure, governance on demand, digital empowerment", "Space only", "Imports"], 1, "Power to Empower vision.", "Computer & ICT", "E-Governance", 1),
Q("UMANG app provides:", ["Games", "Unified access to many government services", "Only railway tickets", "Bank loans"], 1, "UMANG = Unified Mobile Application for New-age Governance.", "Computer & ICT", "E-Governance", 2),
Q("DigiLocker stores:", ["Cash", "Digital copies of official documents (certificates, licences)", "Passwords plain", "Photos only"], 1, "Paperless governance (MeitY).", "Computer & ICT", "E-Governance", 1),
Q("'Aadhaar-enabled DBT' mainly helped:", ["Advertisers", "Direct benefit transfer reducing leakage/ghost beneficiaries", "Importers", "Cinema"], 1, "JAM trinity (Jan Dhan-Aadhaar-Mobile).", "Computer & ICT", "E-Governance", 2),
Q("CSCs (Common Service Centres) in villages deliver:", ["Only cinema", "Digital services (certificates, banking, forms) at grassroots", "Weapons", "Cars"], 1, "CSC VLEs are digital sewa kendras.", "Computer & ICT", "E-Governance", 1),
Q("The portal for central government job/exam notices & services aggregator 'MyGov' is for:", ["Shopping", "Citizen engagement with government", "Gaming", "Matrimony"], 1, "MyGov (2014) crowdsources governance ideas.", "Computer & ICT", "E-Governance", 3),
Q("e-Hospital / e-Sanjeevani relates to:", ["Roads", "Telemedicine & hospital services online", "Banking apps", "School buses"], 1, "eSanjeevani teleconsultation expanded post-2020.", "Computer & ICT", "E-Governance", 2),
Q("'Single-window' e-governance means citizens:", ["Visit 20 offices", "Get many services from one portal/centre", "Need agents only", "Pay cash only"], 1, "Bangla Sahayata Kendra (BSK) in WB works similarly.", "Computer & ICT", "E-Governance", 2),

// ── NITI Aayog & Planning ──
Q("NITI Aayog replaced Planning Commission in:", ["2014 (announced)", "2015 (1 January)", "2017", "2013"], 1, "National Institution for Transforming India.", "Economy (অর্থনীতি)", "NITI Aayog", 1),
Q("NITI Aayog's motto/structure stresses:", ["Centralised orders", "Cooperative federalism (Team India with states)", "Only Delhi plans", "Privatisation of planning"], 1, "CMs in Governing Council — bottom-up planning.", "Economy (অর্থনীতি)", "NITI Aayog", 2),
Q("Chairperson of NITI Aayog:", ["Finance Minister", "Prime Minister", "Vice President", "CAG"], 1, "PM chairs; Vice-Chairperson is executive head.", "Economy (অর্থনীতি)", "NITI Aayog", 1),
Q("NITI Aayog publishes which school-ranking-like index for states' water?", ["GST index", "Composite Water Management Index & SDG India Index", "Sensex", "HDI only UN"], 1, "Indices to foster competitive federalism.", "Economy (অর্থনীতি)", "NITI Aayog", 3),
Q("'Aspirational Districts Programme' targets:", ["Metro cities", "Backward districts for fast improvement in health/education infra", "Coastal only", "Border districts only"], 1, "112 districts (2018 launch) delta-ranked.", "Economy (অর্থনীতি)", "NITI Aayog", 2),
Q("Unlike Planning Commission, NITI Aayog cannot:", ["Advise states", "Allocate funds/plan grants to states (no financial allocation power)", "Publish reports", "Meet CMs"], 1, "Finance moved to Finance Commission-based devolution.", "Economy (অর্থনীতি)", "NITI Aayog", 2),
Q("The 'SDG India Index' measures states on:", ["Only GDP", "UN Sustainable Development Goals progress", "Cricket", "Exports rank only"], 1, "Goal-wise state/UT scores yearly.", "Economy (অর্থনীতি)", "NITI Aayog", 2),
Q("Planning Commission's first chairman was:", ["Nehru", "Gulzarilal Nanda dep.", "V.T. Krishnamachari", "Morarji Desai"], 0, "Nehru chaired Planning Commission (1950-).", "Economy (অর্থনীতি)", "NITI Aayog", 3),

// ── Mahasweta Devi ──
Q("'হাজার চুরাশির মা' (1974) এর লেখিকা:", ["আশাপূর্ণা", "মহাশ্বেতা দেবী", "সমরেশ মজুমদার", "অতীন বন্দ্যোপাধ্যায়"], 1, "ব্রতীর মা সুজাতা — নকশাল-যুগের মর্মস্পর্শী উপন্যাস।", "Bengali (বাংলা)", "Mahasweta Devi", 1),
Q("মহাশ্বেতা দেবীর 'অরণ্যের অধিকার' কোন বিদ্রোহীর জীবনভিত্তিক?", ["তিতুমীর", "বিরসা মুণ্ডা", "সিধু মুরমু", "তিলকা মাঝি"], 1, "বিরসা মুণ্ডার উলগুলান — সাহিত্য অকাদেমি 1979।", "Bengali (বাংলা)", "Mahasweta Devi", 2),
Q("'রুদালি' গল্পে শনিচরি কী পেশার নারী?", ["শিক্ষিকা", "ভাড়ায় কাঁদুনি (শোক-কান্নার পেশাদার)", "নার্স", "তাঁতি"], 1, "রুদালি — পরে বিখ্যাত চলচ্চিত্র (কল্পনা লাজমি)।", "Bengali (বাংলা)", "Mahasweta Devi", 2),
Q("মহাশ্বেতা দেবী জ্ঞানপীঠ পান কোন সালে?", ["1979", "1996", "1986", "2006"], 1, "জ্ঞানপীঠ 1996; সাহিত্য অকাদেমি (অরণ্যের অধিকার) 1979।", "Bengali (বাংলা)", "Mahasweta Devi", 2),
Q("তাঁর সম্পাদিত পত্রিকা ও কাজের ক্ষেত্র:", ["'বর্তিকা' — আদিবাসী-দুর্বল মানুষের অধিকার আন্দোলন", "শুধু কথা পত্রিকা", "শিশু পত্রিকা", "বিজ্ঞান পত্র"], 0, "বর্তিকা পত্রিকা ও খেড়িয়া-শবর কল্যাণে আজীবন কাজ।", "Bengali (বাংলা)", "Mahasweta Devi", 3),
Q("'দ্রৌপদী' ছোটগল্পের দ্রৌপদী (দোপ্দি মেঝেন) প্রতীক:", ["সমর্পণের", "আদিবাসী নারীর অদম্য প্রতিরোধের", "ভয়ের", "প্রেমের"], 1, "গায়ত্রী স্পিভাকের অনুবাদে বিশ্বখ্যাত গল্প।", "Bengali (বাংলা)", "Mahasweta Devi", 3),
Q("মহাশ্বেতা দেবীর পিতা ছিলেন:", ["মনীশ ঘটক (কবি 'যুবনাশ্ব')", "বিভূতিভূষণ", "সুকুমার রায়", "প্রমথ চৌধুরী"], 0, "পিতা মনীশ ঘটক, কাকা ঋত্বিক ঘটক — শিল্পী পরিবার।", "Bengali (বাংলা)", "Mahasweta Devi", 3),
Q("মহাশ্বেতা দেবীর সাহিত্যের সবচেয়ে বলিষ্ঠ দিক:", ["কেবল প্রেমকাহিনি", "গভেষণাভিত্তিক প্রান্তিক মানুষের ইতিহাস ও অধিকারের লড়াই", "হাস্যরস", "গোয়েন্দা কাহিনি"], 1, "তথ্য-গবেষণা আর মাটির মানুষের জীবনই তাঁর কথাসাহিত্যের ভিত্তি।", "Bengali (বাংলা)", "Mahasweta Devi", 2),

// ── Aadikal / Veergatha (Hindi) ──
Q("हिंदी साहित्य के आदिकाल को 'वीरगाथा काल' नाम दिया:", ["रामचंद्र शुक्ल", "हजारी प्रसाद द्विवेदी", "राहुल सांकृत्यायन", "मिश्रबंधु"], 0, "शुक्ल का विभाजन: वीरगाथा, भक्ति, रीति, आधुनिक।", "Hindi / हिन्दी", "आदिकाल", 2),
Q("'पृथ्वीराज रासो' के रचयिता माने जाते हैं:", ["चंद बरदाई", "जगनিক", "नरपति नाल्ह", "दलपति विजय"], 0, "चंद बरदाई — पृथ्वीराज चौहान के सभा-कवि (प्रामाणिकता पर विद्वान मतभेद)।", "Hindi / हिन्दी", "आदिकाल", 1),
Q("'बीसलदेव रासो' के कवि:", ["नरपति नाल्ह", "चंद बरदाई", "खुशरो", "विद्यापति"], 0, "नरपति नाल्ह — प्रेम-प्रधान रासो काव्य।", "Hindi / हिन्दी", "आदिकाल", 3),
Q("आदिकालीन 'रासो' काव्य मुख्यतः किस रस का?", ["शृंगार मात्र", "वीर रस प्रधान", "करुण", "हास्य"], 1, "राजपूत वीरों की गाथाएँ चारण कवियों द्वारा।", "Hindi / हिन्दी", "आदिकाल", 1),
Q("अमीर खुशरो की 'खालिकबारी' प्रसिद्ध है क्योंकि:", ["युद्ध-वर्णन", "हिंदी-फारसी शब्दकोश (पहेलियाँ/मुकरियाँ भी)", "भक्ति पद", "महाकाव्य"], 1, "खुशरो — खड़ी बोली की जड़ों से जुड़ा नाम।", "Hindi / हिन्दी", "आदिकाल", 2),
Q("जैन रास काव्य (जैसे 'भरतेश्वर बाहुबली रास') का उद्देश्य मुख्यतः:", ["वीरता गुणगान", "धर्म-प्रचार व तीर्थंकर कथाएँ", "राजनीति", "शृंगार"], 1, "अपभ्रंश-जैन साहित्य आदिकाल का बड़ा हिस्सा।", "Hindi / हिन्दी", "आदिकाल", 3),
Q("विद्यापति किस भाषा/क्षेत्र से जुड़े (पदावली)?", ["ब्रज", "मैथिली (मिथिला)", "अवधी", "राजस्थानी"], 1, "विद्यापति — राधा-कृष्ण पदों के मैथिल कोकिल।", "Hindi / हिन्दी", "आदिकाल", 2),
Q("आदिकाल की समय-सीमा आमतौर पर शुक्ल के अनुसार:", ["8वीं–14वीं शताब्दी (संवत् 1050–1375)", "केवल 12वीं", "15वीं–17वीं", "19वीं"], 0, "वीरगाथा काल संवत् 1050 से 1375 तक माना गया।", "Hindi / हिन्दी", "आदिकाल", 3),
];
