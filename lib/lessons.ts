/* Apexia Learn System — STEP 3 seed. Same shape moves to Supabase + Admin later.
   All lessons are ORIGINAL Apexia writing. Facts are general syllabus knowledge;
   official exam facts remain source-verified separately. */

export type PracticeQ = { q: string; options: string[]; answer: number; why: string; trick?: string };
export type LessonSection = { h: string; body: string; trick?: string; example?: string };
export type Lesson = {
  slug: string; title: string; free: boolean; mins: number;
  inShort: string; learn: LessonSection[];
  practice: PracticeQ[];
  /* Step 535: topic keywords — the lesson page fills practice from the
     50,000-question bank by topic when no authored set is present. */
  bankKw?: string[];
  /* Step 20 trilingual editions (optional; reader falls back to English honestly) */
  titleBn?: string; inShortBn?: string; learnBn?: LessonSection[];
  titleHi?: string; inShortHi?: string; learnHi?: LessonSection[];
};
export type Chapter = { slug: string; title: string; lessons: Lesson[] };
export type SubjectFull = { slug: string; name: string; icon: string; tagline: string; chapters: Chapter[] };

const soon = (title: string): Lesson => ({
  slug: "coming-soon", title, free: true, mins: 8,
  inShort: "This lesson is being written by the Apexia team in our step-by-step build. The complete lesson with examples and practice will appear here.",
  learn: [{ h: "What is coming", body: "A full simple-words lesson: In-Short summary, step-by-step learning, memory tricks, solved examples and 10 practice questions with explained answers — the Apexia standard for every lesson." }],
  practice: [],
});

export const subjectsFull: SubjectFull[] = [
  {
    slug: "mathematics", name: "Mathematics", icon: "🔢", tagline: "Numbers made friendly — one trick at a time",
    chapters: [
      { slug: "percentage", title: "Percentage", lessons: [{
        slug: "percentage-basics", title: "Percentage — From Zero to Hero", free: true, mins: 12,
        inShort: "Percentage simply means 'out of 100'. If you can divide anything into 100 equal parts, you already understand percentage. This one lesson will make all percentage questions easy.",
        learn: [
          { h: "1. What is Percentage?", body: "Percentage = a fraction with denominator 100. 25% means 25 out of 100, i.e. 25/100 = 1/4. To change any fraction into percentage, multiply by 100. To change percentage into a number, divide by 100. Example: 40% of 200 = (40/100) × 200 = 80.", example: "📌 Example: In a class of 50 students, 30 are girls. Girls = 30/50 × 100 = 60%." },
          { h: "2. The Golden Fraction Table (memorise this!)", body: "1/2 = 50%, 1/3 = 33⅓% (approximately 33.33%), 1/4 = 25%, 1/5 = 20%, 1/6 = 16⅔% (approximately 16.67%), 1/8 = 12.5%, 1/10 = 10%, 1/20 = 5%. These examples show exact values and, where useful, rounded approximations.", trick: "💡 Trick: x% of y = y% of x. So 36% of 50 = 50% of 36 = 18. Choose whichever side is easier!" },
          { h: "3. Percentage Increase & Decrease", body: "Increase % = (Increase ÷ Original) × 100. Decrease % = (Decrease ÷ Original) × 100. Always divide by the ORIGINAL (starting) value — this is the number-1 mistake students make.", example: "📌 Example: Price rises from ₹80 to ₹100. Increase = 20. Increase% = 20/80 × 100 = 25% (not 20%!)." },
          { h: "4. Successive Percentage Change", body: "If a value changes by a% then b%, total change = a + b + (ab/100). For decrease, use negative sign. Two discounts of 20% and 10% = -20 -10 + (200/100) = -28%. So the real discount is 28%, not 30%.", trick: "💡 Trick: For a positive starting value and 0 < x ≤ 100, +x% then −x% gives a loss of (x²/100)%. At x = 0 there is no change. Price +10% then −10% = 1% loss. Exam favourite!" },
        ],
        practice: [
          { q: "What is 25% of 640?", options: ["120", "140", "160", "180"], answer: 2, why: "25% = 1/4. 640 ÷ 4 = 160.", trick: "Use the fraction table: 25% = 1/4." },
          { q: "A number increases from 50 to 65. What is the percentage increase?", options: ["15%", "20%", "25%", "30%"], answer: 3, why: "Increase = 15. Divide by ORIGINAL 50: 15/50 × 100 = 30%.", trick: "Always divide by the starting number." },
          { q: "Two successive discounts of 10% and 10% equal a single discount of:", options: ["20%", "19%", "18%", "21%"], answer: 1, why: "−10 −10 + (100/100) = −19%. So single discount = 19%." },
          { q: "If 40% of a number is 120, the number is:", options: ["240", "280", "300", "320"], answer: 2, why: "Number = 120 ÷ 40 × 100 = 300." },
          { q: "A price is increased by 20% then decreased by 20%. Final result?", options: ["No change", "4% loss", "4% gain", "2% loss"], answer: 1, why: "Successive: +20 −20 − (400/100) = −4%. A 4% loss. For the +x/−x case with x = 0 there is no loss." },
          { q: "75% written as a fraction in simplest form is:", options: ["3/4", "7/5", "5/7", "4/3"], answer: 0, why: "75/100 = 3/4 after dividing by 25." },
          { q: "In an exam, 60% of 750 candidates passed. How many failed?", options: ["300", "350", "450", "250"], answer: 0, why: "Passed = 60% of 750 = 450. Failed = 750 − 450 = 300.", trick: "Failed = 40% of 750 = 300 directly." },
          { q: "What percent of 2 hours is 30 minutes?", options: ["15%", "20%", "25%", "30%"], answer: 2, why: "2 hours = 120 minutes. 30/120 × 100 = 25%. Same units first!" },
          { q: "If A's salary is 25% more than B's, B's salary is what % less than A's?", options: ["25%", "20%", "30%", "15%"], answer: 1, why: "Let B = 100, A = 125. B is less by 25, on A's 125: 25/125 × 100 = 20%." },
          { q: "A student scores 360 out of 500. His percentage is:", options: ["68%", "70%", "72%", "75%"], answer: 2, why: "360/500 × 100 = 72%." },
        ],
      }]},
      { slug: "ratio-proportion", title: "Ratio & Proportion", lessons: [soon("Ratio — Sharing Made Easy")] },
      { slug: "profit-loss", title: "Profit & Loss", lessons: [soon("Profit & Loss — Shopkeeper's Maths")] },
      { slug: "time-work", title: "Time & Work", lessons: [soon("Time & Work — Together We Finish Faster")] },
    ],
  },
  {
    slug: "reasoning", name: "Reasoning", icon: "🧩", tagline: "Puzzles that become marks, step by step",
    chapters: [
      { slug: "number-series", title: "Number Series", lessons: [{
        slug: "number-series-basics", title: "Number Series — Crack the Pattern", free: true, mins: 10,
        inShort: "A number series may follow different rules. Try differences, multiplication or squares, then check your candidate against every given term.",
        learn: [
          { h: "1. Step One — See the Difference", body: "Subtract each pair: 2, 5, 8, 11, ? Differences are 3, 3, 3 — so next is 11+3 = 14. If differences themselves grow in a pattern (2, 4, 6, 8…), follow that second pattern.", example: "📌 3, 7, 13, 21, ? Differences: 4, 6, 8 → next difference 10 → 31." },
          { h: "2. Step Two — Multiplication Pattern", body: "If numbers grow fast, think ×. 3, 6, 12, 24 → ×2 each time. One possible mixed pattern is ×2+1: 2, 5, 11, 23 (×2+1) → next 47.", trick: "💡 Try differences, multiplication or powers as candidates. Growth alone does not prove a rule; check every term and take the time you need." },
          { h: "3. Step Three — Squares & Cubes", body: "Memorise squares to 20 (1,4,9…400) and cubes to 10 (1,8,27…1000). Series often hide ±1: 2, 10, 30, 68 = 1³+1, 2³+2… watch carefully: 1+1=2, 8+2=10, 27+3=30, 64+4=68.", example: "📌 0, 3, 8, 15, 24 → these are 1²−1, 2²−1, 3²−1, 4²−1, 5²−1 → next 6²−1 = 35." },
        ],
        practice: [
          { q: "2, 6, 12, 20, 30, ?", options: ["36", "40", "42", "44"], answer: 2, why: "Differences: 4, 6, 8, 10 → next 12. 30+12 = 42." },
          { q: "5, 10, 20, 40, ?", options: ["60", "70", "80", "100"], answer: 2, why: "×2 pattern. 40 × 2 = 80." },
          { q: "1, 4, 9, 16, 25, ?", options: ["30", "36", "49", "32"], answer: 1, why: "Squares 1²,2²,3²,4²,5² → 6² = 36." },
          { q: "3, 7, 13, 21, 31, ?", options: ["38", "41", "43", "45"], answer: 2, why: "Differences 4,6,8,10 → next 12. 31+12 = 43." },
          { q: "2, 3, 5, 8, 13, ?", options: ["18", "20", "21", "24"], answer: 2, why: "Each number = sum of previous two (Fibonacci style): 8+13 = 21." },
          { q: "100, 90, 81, 73, 66, ?", options: ["60", "58", "62", "55"], answer: 0, why: "Differences −10, −9, −8, −7 → next −6. 66−6 = 60." },
          { q: "4, 9, 19, 39, ?", options: ["59", "69", "79", "89"], answer: 2, why: "×2+1 pattern: 4×2+1=9, 9×2+1=19, 19×2+1=39, 39×2+1=79." },
          { q: "7, 14, 28, 56, ?", options: ["84", "96", "112", "120"], answer: 2, why: "×2 pattern. 56 × 2 = 112." },
          { q: "1, 8, 27, 64, ?", options: ["100", "125", "216", "81"], answer: 1, why: "Cubes 1³,2³,3³,4³ → 5³ = 125." },
          { q: "90, 80, 71, 63, 56, ?", options: ["50", "48", "52", "46"], answer: 0, why: "Differences −10, −9, −8, −7 → next −6. 56−6 = 50." },
        ],
      }]},
      { slug: "coding-decoding", title: "Coding-Decoding", lessons: [soon("Coding-Decoding — Secret Language, Simple Rules")] },
      { slug: "blood-relation", title: "Blood Relation", lessons: [soon("Blood Relation — Family Tree Method")] },
    ],
  },
  {
    slug: "gk-wb-special", name: "GK & WB Special", icon: "🌍", tagline: "West Bengal first — then India, then the world",
    chapters: [
      { slug: "wb-introduction", title: "Know Your West Bengal", lessons: [{
        slug: "wb-at-a-glance", title: "West Bengal at a Glance", free: true, mins: 10,
        inShort: "West Bengal — our home state. Its capital, districts, rivers, symbols and first facts appear in almost every WB exam. Learn this one page and you own easy marks.",
        learn: [
          { h: "1. The Basic Frame", body: "West Bengal lies in eastern India, capital Kolkata (also its largest city). It became a state on 26 January 1950 in its present republican form; the state was formed earlier at Independence in 1947 as the Indian part of Bengal. Official language: Bengali (Bangla). Neighbours: Assam, Bihar, Jharkhand, Odisha, Sikkim and countries Nepal, Bhutan, Bangladesh.", example: "📌 Memory hook: WB touches 5 Indian states + 3 countries. 'ABJOS + NBB'." },
          { h: "2. Districts & Divisions", body: "West Bengal has 23 districts, grouped into 5 divisions: Presidency, Burdwan, Jalpaiguri, Malda and Medinipur. Newest districts include Paschim Bardhaman, Jhargram, Kalimpong, Alipurduar and Purba Bardhaman (created in the 2014–2017 expansion from 19 to 23).", trick: "💡 Trick: Remember '23 districts, 5 divisions' as a pair — examiners love this pair together." },
          { h: "3. Rivers & Geography", body: "The Ganga enters WB and splits: Bhagirathi-Hooghly flows south past Kolkata; the Padma flows into Bangladesh. The Damodar is called the 'Sorrow of Bengal' (now tamed by DVC dams). The Sundarbans in the south is the world's largest mangrove forest and home of the Royal Bengal Tiger.", example: "📌 Darjeeling in the north gives WB its Himalayan face — Kanchenjunga is visible from its hills." },
          { h: "4. State Symbols (exam favourites)", body: "State animal: Fishing Cat (Mecho Biral). State bird: White-throated Kingfisher. State tree: Chatim (Devil's tree). State flower: Shefali (Night-flowering jasmine). These four are asked again and again in WB Police, Clerkship and TET exams.", trick: "💡 Trick: 'Cat catches fish, Kingfisher watches, under Chatim, Shefali blooms at night' — one story, 4 answers." },
        ],
        practice: [
          { q: "How many districts are there in West Bengal?", options: ["19", "20", "23", "25"], answer: 2, why: "West Bengal has 23 districts, grouped into 5 divisions." },
          { q: "The state animal of West Bengal is:", options: ["Royal Bengal Tiger", "Fishing Cat", "One-horned Rhino", "Elephant"], answer: 1, why: "Fishing Cat (Mecho Biral) is the state animal. The tiger is the national animal." },
          { q: "Which river is called the 'Sorrow of Bengal'?", options: ["Hooghly", "Teesta", "Damodar", "Subarnarekha"], answer: 2, why: "Damodar earned this name for its floods; now controlled by DVC dams." },
          { q: "The Sundarbans is famous as the world's largest:", options: ["Desert", "Mangrove forest", "Grassland", "Rainforest"], answer: 1, why: "Sundarbans = largest mangrove forest, home of the Royal Bengal Tiger." },
          { q: "State flower of West Bengal is:", options: ["Lotus", "Shefali", "Palash", "Marigold"], answer: 1, why: "Shefali (night-flowering jasmine) is the state flower." },
          { q: "Kolkata is situated on the bank of which river?", options: ["Padma", "Hooghly", "Teesta", "Mahananda"], answer: 1, why: "Kolkata stands on the eastern bank of the Hooghly (Bhagirathi-Hooghly)." },
          { q: "Which of these countries does NOT share a border with West Bengal?", options: ["Nepal", "Bhutan", "Myanmar", "Bangladesh"], answer: 2, why: "WB borders Nepal, Bhutan & Bangladesh — not Myanmar." },
          { q: "The state bird of West Bengal is:", options: ["Peacock", "White-throated Kingfisher", "Parrot", "Owl"], answer: 1, why: "White-throated Kingfisher is WB's state bird. Peacock is the national bird." },
          { q: "Kanchenjunga is best viewed from which WB hill town region?", options: ["Darjeeling", "Bankura", "Midnapore", "Malda"], answer: 0, why: "Darjeeling in north WB offers famous Kanchenjunga views." },
          { q: "DVC (Damodar Valley Corporation) was set up primarily to control:", options: ["Earthquakes", "Floods of Damodar", "Cyclones", "Drought in Kolkata"], answer: 1, why: "DVC dams were built to tame Damodar floods and generate power." },
        ],
      }]},
      { slug: "wb-history", title: "West Bengal History", lessons: [soon("From Palas to Modern Bengal — A Simple Timeline")] },
      { slug: "wb-geography", title: "West Bengal Geography", lessons: [soon("Rivers, Soils & Districts of Bengal")] },
    ],
  },
];

// Lightweight catalogue for remaining subjects (full chapters grow in Content steps)
const extra: [string, string, string, string, string[]][] = [
  ["english", "English", "🔤", "Grammar without fear", ["Grammar Basics", "Vocabulary", "Comprehension", "Writing Skills"]],
  ["bengali", "Bengali / বাংলা", "✍️", "বাংলা ব্যাকরণ সহজ ভাষায়", ["ব্যাকরণ", "সন্ধি ও সমাস", "কারক ও বিভক্তি", "সাহিত্য"]],
  ["history", "History", "🏺", "Stories that become answers", ["Ancient India", "Medieval India", "Modern India & Freedom Struggle", "Bengal History"]],
  ["geography", "Geography", "🗺️", "Maps made simple", ["Physical Geography", "Indian Geography", "WB Geography", "Rivers & Climate"]],
  ["polity", "Indian Polity", "🏛️", "Constitution in simple words", ["Constitution Basics", "Parliament & Government", "Rights & Duties", "Panchayati Raj"]],
  ["economy", "Indian Economy", "💰", "Money matters, simplified", ["Basics of Economy", "Banking & Money", "Budget & Taxes", "WB Economy"]],
  ["science", "General Science", "🔬", "Daily-life science", ["Physics in Daily Life", "Chemistry Basics", "Biology & Human Body", "Environment"]],
  ["computer", "Computer Basics", "💻", "Computers for govt exams", ["Computer Fundamentals", "Internet & Email", "MS Office Basics", "Cyber Safety"]],
  ["pedagogy", "Child Pedagogy (TET)", "👶", "For Primary & Upper Primary TET", ["Child Development", "Learning & Teaching", "Inclusive Education", "Assessment"]],
];
for (const [slug, name, icon, tagline, chs] of extra) {
  subjectsFull.push({ slug, name, icon, tagline, chapters: chs.map((c) => ({ slug: c.toLowerCase().replace(/[^a-z0-9]+/g, "-"), title: c, lessons: [soon(c + " — Full Lesson")] })) });
}

// ---- STEP 10 content injection: full original lessons for English, History, Polity ----
function inject(subjectSlug: string, chapterSlugPart: string, lesson: Lesson) {
  const s = subjectsFull.find((x) => x.slug === subjectSlug); if (!s) return;
  const c = s.chapters.find((x) => x.slug.includes(chapterSlugPart)) ?? s.chapters[0]; if (!c) return;
  c.lessons = [lesson, ...c.lessons.filter((l) => l.slug !== "coming-soon")];
}
inject("english", "grammar", {
  slug: "tenses-made-easy", title: "Tenses Made Easy — Present, Past, Future", free: true, mins: 12,
  inShort: "Tense only tells WHEN work happened: now (present), before (past), later (future). Learn the 'helping verb' signal and every tense question becomes a 5-second answer.",
  learn: [
    { h: "1. The 3 Big Families", body: "Present = habit/now (He plays. He is playing. He has played.). Past = finished time (He played yesterday.). Future = later (He will play tomorrow.). First find the time word — yesterday, daily, tomorrow — half the answer hides there.", example: "📌 'She goes to school daily' — daily = habit = Present Simple. 'She went yesterday' — Past Simple." },
    { h: "2. The Helping-Verb Signals (memorise!)", body: "is/am/are + verb-ing = happening now (continuous). has/have + verb-3rd-form = just completed link to present (perfect). will/shall + verb = future. did + verb-1st-form = past question/negative (Did he go? — never 'Did he went').", trick: "💡 Trick: After did/do/does, verb returns to base form. Does he plays ❌ → Does he play ✔. This single rule answers a huge share of Clerkship/SSC errors." },
    { h: "3. Since vs For (the examiner's favourite trap)", body: "Since + point of time (since Monday, since 2020, since morning). For + period of time (for 2 hours, for 5 years). Both pair with has/have been + verb-ing: She has been reading since morning / for 3 hours.", example: "📌 He has been ill ___ Sunday. Answer: since (Sunday is a point). He has been ill ___ 3 days. Answer: for (3 days is a period)." },
  ],
  practice: [
    { q: "She ___ to school every day.", options: ["go", "goes", "going", "gone"], answer: 1, why: "She (third-person singular) + daily habit = goes." },
    { q: "Did he ___ the letter?", options: ["wrote", "write", "written", "writes"], answer: 1, why: "After Did, verb is base form: write." },
    { q: "They ___ cricket now. Don't disturb them.", options: ["play", "plays", "are playing", "played"], answer: 2, why: "'Now' + action in progress = are playing (present continuous)." },
    { q: "He has been suffering from fever ___ Monday.", options: ["for", "since", "from", "by"], answer: 1, why: "Monday is a point of time → since." },
    { q: "We ___ in this town for ten years.", options: ["live", "are live", "have been living", "lives"], answer: 2, why: "Period 'for ten years' + continuing action = have been living." },
    { q: "The train ___ before we reached the station.", options: ["left", "has left", "had left", "leaves"], answer: 2, why: "Two past actions: the earlier one (train leaving) takes Past Perfect — had left." },
    { q: "Tomorrow, we ___ the results.", options: ["will declare", "declare yesterday", "had declared", "declares last week"], answer: 0, why: "Tomorrow = future → will + base verb." },
    { q: "Choose the correct sentence:", options: ["Does he plays football?", "Does he play football?", "Do he play football?", "Does he playing football?"], answer: 1, why: "Does + he + base verb (play). Does already carries the 's'." },
    { q: "I ___ my homework just now.", options: ["finish", "have finished", "finishes", "finishing yesterday"], answer: 1, why: "Just now + result present = have finished (present perfect)." },
    { q: "In 1947, India ___ independent.", options: ["becomes", "became", "has become", "is becoming"], answer: 1, why: "Finished past time (1947) = Past Simple: became." },
  ],
});
inject("history", "modern", {
  slug: "modern-india-timeline", title: "Modern India Timeline — 1757 to 1947", free: true, mins: 14,
  inShort: "Modern India is one story in 8 dates: 1757 Plassey → 1857 Revolt → 1885 Congress → 1905 Bengal Partition → 1919 Jallianwala → 1930 Dandi → 1942 Quit India → 1947 Freedom. Nail these in order and hundreds of MCQs fall.",
  learn: [
    { h: "1. How British Rule Began (1757–1857)", body: "Battle of Plassey (1757): Robert Clive defeated Nawab Siraj-ud-Daulah — political power in Bengal began changing hands. Battle of Buxar (1764) confirmed it. In 1857 came the First War of Independence (Sepoy Revolt), starting at Meerut; heroes include Mangal Pandey, Rani Lakshmibai, Tantia Tope. India then passed from Company to British Crown (1858).", example: "📌 Order trick: Plassey 57, Buxar 64, Revolt 57 — '57-64-57' sandwich of the 1700s/1800s." },
    { h: "2. Congress & Bengal Partition (1885–1911)", body: "Indian National Congress founded 1885 (A.O. Hume; first session Bombay, president W.C. Banerjee). In 1905 Lord Curzon partitioned Bengal — the Swadeshi Movement answered with boycott of foreign goods. Partition was annulled in 1911 and the capital shifted from Calcutta to Delhi.", trick: "💡 Trick: 1905 = Bengal cut, 1911 = Bengal rejoined + capital to Delhi. Examiners pair these two forever." },
    { h: "3. The Freedom Struggle Peaks (1919–1947)", body: "Jallianwala Bagh massacre 1919 (General Dyer, Amritsar). Non-Cooperation Movement 1920 (Gandhi) — withdrawn after Chauri Chaura (1922). Dandi March / Salt Satyagraha 1930. Quit India Movement 1942 ('Do or Die'). Independence + Partition: 15 August 1947; first PM Jawaharlal Nehru, first President (1950) Dr. Rajendra Prasad, first Governor-General of India Lord Mountbatten; C. Rajagopalachari was the first Indian Governor-General.", example: "📌 Date ladder: 19 (massacre) → 20 (non-cooperation) → 30 (Dandi) → 42 (quit) → 47 (free). Gaps: 1, 10, 12, 5." },
  ],
  practice: [
    { q: "The Battle of Plassey was fought in:", options: ["1757", "1764", "1772", "1782"], answer: 0, why: "Plassey 1757 — Clive defeated Siraj-ud-Daulah." },
    { q: "The Revolt of 1857 began at:", options: ["Delhi", "Meerut", "Kanpur", "Lucknow"], answer: 1, why: "The revolt sparked at Meerut on 10 May 1857." },
    { q: "The Indian National Congress was founded in:", options: ["1885", "1905", "1919", "1920"], answer: 0, why: "INC founded 1885; first session in Bombay under W.C. Banerjee." },
    { q: "Bengal was partitioned in 1905 by:", options: ["Lord Dalhousie", "Lord Curzon", "Lord Ripon", "Lord Mountbatten"], answer: 1, why: "Lord Curzon partitioned Bengal in 1905; annulled in 1911." },
    { q: "The Jallianwala Bagh massacre took place in:", options: ["1917", "1919", "1921", "1930"], answer: 1, why: "13 April 1919, Amritsar, under General Dyer." },
    { q: "The Dandi March (1930) protested against:", options: ["Land tax", "Salt tax", "Income tax", "Textile tax"], answer: 1, why: "Gandhi broke the salt law at Dandi — Salt Satyagraha 1930." },
    { q: "Quit India Movement was launched in:", options: ["1939", "1940", "1942", "1945"], answer: 2, why: "August 1942 — 'Do or Die'." },
    { q: "The capital of India shifted from Calcutta to Delhi in:", options: ["1905", "1911", "1919", "1947"], answer: 1, why: "Announced 1911 (Delhi Durbar), with Bengal partition annulment." },
    { q: "First President of independent India (from 1950):", options: ["S. Radhakrishnan", "Rajendra Prasad", "Zakir Husain", "V.V. Giri"], answer: 1, why: "Dr. Rajendra Prasad became first President on 26 Jan 1950." },
    { q: "Non-Cooperation Movement was withdrawn after:", options: ["Chauri Chaura incident", "Chauri Chaura incident", "Jallianwala Bagh", "Partition of Bengal"], answer: 0, why: "After the Chauri Chaura incident (1922), Gandhi withdrew the movement." },
  ],
});
inject("polity", "constitution", {
  slug: "constitution-basics", title: "Indian Constitution — The Basics Everyone Must Know", free: true, mins: 12,
  inShort: "The Constitution is India's rulebook: adopted 26 Nov 1949, started 26 Jan 1950. Chairman of the Drafting Committee: Dr. B.R. Ambedkar. Learn its skeleton — Parts, Articles count story, and your 6 Fundamental Rights.",
  learn: [
    { h: "1. Birth of the Constitution", body: "Constituent Assembly framed it (President: Dr. Rajendra Prasad; Drafting Committee Chairman: Dr. B.R. Ambedkar, called the Father of the Constitution). Adopted: 26 November 1949 (celebrated as Constitution Day). Enforced: 26 January 1950 (Republic Day). Originally: 395 Articles, 22 Parts, 8 Schedules. It is the world's longest written constitution.", example: "📌 Two dates pair: Adopted 26 Nov, Started 26 Jan — 'Nov adopts, Jan starts'." },
    { h: "2. The Preamble — India's Identity Card", body: "WE, THE PEOPLE OF INDIA… India is a SOVEREIGN, SOCIALIST, SECULAR, DEMOCRATIC REPUBLIC promising JUSTICE, LIBERTY, EQUALITY, FRATERNITY. (Socialist & Secular were added by the 42nd Amendment, 1976 — a very favourite MCQ.)", trick: "💡 Trick: 'S-S-S-D-R' — Sovereign Socialist Secular Democratic Republic, in Preamble order." },
    { h: "3. Your 6 Fundamental Rights (Part III, Articles 12–35)", body: "1) Equality (14–18) 2) Freedom (19–22) 3) Against Exploitation (23–24) 4) Religion (25–28) 5) Cultural & Educational (29–30) 6) Constitutional Remedies (32) — Dr. Ambedkar called Article 32 the 'heart and soul'. Originally 7 rights; Right to Property (31) was removed by the 44th Amendment (1978) and made a legal right (Article 300A).", example: "📌 Count check: 7 − 1 (property) = today's 6. Article 32 = courts can be approached directly via writs." },
    { h: "4. Duties & Directive Principles", body: "Fundamental Duties (Part IV-A, Article 51A): 10 added in 1976 (42nd Amendment), 11th added in 2002 (education of child 6–14). Directive Principles (Part IV, 36–51) guide governments (e.g., free legal aid, village panchayats) but cannot be enforced by courts — unlike Fundamental Rights.", trick: "💡 Trick: Rights = enforceable (court), Duties = our promise, Directives = government's homework." },
  ],
  practice: [
    { q: "The Indian Constitution came into force on:", options: ["26 Nov 1949", "26 Jan 1950", "15 Aug 1947", "26 Jan 1949"], answer: 1, why: "Adopted 26 Nov 1949, enforced 26 Jan 1950." },
    { q: "Chairman of the Drafting Committee was:", options: ["Jawaharlal Nehru", "Rajendra Prasad", "B. R. Ambedkar", "Sardar Patel"], answer: 2, why: "Dr. B.R. Ambedkar chaired the Drafting Committee." },
    { q: "Originally, the Constitution had how many Articles?", options: ["365", "395", "448", "250"], answer: 1, why: "Originally 395 Articles, 22 Parts, 8 Schedules." },
    { q: "Which words were added to the Preamble by the 42nd Amendment (1976)?", options: ["Sovereign & Democratic", "Socialist & Secular", "Justice & Liberty", "Equality & Fraternity"], answer: 1, why: "Socialist and Secular were inserted in 1976." },
    { q: "Fundamental Rights are in which Part?", options: ["Part II", "Part III", "Part IV", "Part IV-A"], answer: 1, why: "Part III, Articles 12–35." },
    { q: "Article 32 is called the 'heart and soul' of the Constitution by:", options: ["Gandhi", "Nehru", "Ambedkar", "Rajendra Prasad"], answer: 2, why: "Dr. Ambedkar called Article 32 (Constitutional Remedies) its heart and soul." },
    { q: "Right to Property was removed from Fundamental Rights by:", options: ["42nd Amendment", "44th Amendment", "52nd Amendment", "73rd Amendment"], answer: 1, why: "44th Amendment (1978) made it a legal right under Article 300A." },
    { q: "How many Fundamental Duties are there today?", options: ["10", "11", "12", "7"], answer: 1, why: "10 added in 1976 + 1 in 2002 = 11 duties." },
    { q: "Directive Principles of State Policy are:", options: ["Enforceable by courts", "Not enforceable by courts", "Same as Fundamental Rights", "Part of Preamble only"], answer: 1, why: "DPSPs (Part IV) guide the state but are non-justiciable." },
    { q: "Constitution Day is celebrated on:", options: ["26 November", "26 January", "15 August", "2 October"], answer: 0, why: "26 November — the day the Constitution was adopted in 1949." },
  ],
});


// ---- STEP 11 content batch ----
inject("mathematics", "ratio", {
  slug: "ratio-basics", title: "Ratio & Proportion — Sharing Made Easy", free: true, mins: 11,
  inShort: "A ratio compares two quantities like slices of a cake. 2:3 means 5 total parts — first gets 2 parts, second gets 3. Nearly every ratio question is this one idea.",
  learn: [
    { h: "1. Parts & Total", body: "If A:B = 2:3 and total money is ₹500, total parts = 5. One part = 500÷5 = ₹100. A gets 2×100 = ₹200, B gets 3×100 = ₹300. Always: value of one part = total ÷ sum of ratio parts.", example: "📌 Divide ₹840 in 3:4. Parts=7, one part=120. Shares: ₹360 and ₹480." },
    { h: "2. Combining Ratios", body: "If A:B = 2:3 and B:C = 4:5, make B equal: LCM of 3 and 4 is 12. A:B = 8:12, B:C = 12:15 → A:B:C = 8:12:15.", trick: "💡 Trick: make the middle number (B) the same in both ratios — then simply join them." },
    { h: "3. Proportion & Mean Proportional", body: "a:b = c:d means a×d = b×c (cross-multiplication). Mean proportional between a and b is √(a×b). Between 4 and 9: √36 = 6.", example: "📌 2:5 = x:20 → 5x = 40 → x = 8." },
  ],
  practice: [
    { q: "Divide ₹600 in the ratio 1:2.", options: ["₹200, ₹400", "₹300, ₹300", "₹150, ₹450", "₹250, ₹350"], answer: 0, why: "Total parts 3, one part ₹200. Shares ₹200 and ₹400." },
    { q: "If A:B = 3:5 and A = 45, B is:", options: ["60", "65", "75", "90"], answer: 2, why: "One part = 45÷3 = 15. B = 5×15 = 75." },
    { q: "Ratio of 50 paise to ₹2 (in simplest form) is:", options: ["1:4", "1:2", "2:1", "4:1"], answer: 0, why: "₹2 = 200 paise. 50:200 = 1:4. Same units first!" },
    { q: "A:B = 2:3, B:C = 3:4, then A:C is:", options: ["2:4", "1:2", "3:2", "2:3"], answer: 1, why: "A:B:C = 2:3:4, so A:C = 2:4 = 1:2." },
    { q: "Mean proportional between 9 and 16 is:", options: ["12", "12.5", "14", "144"], answer: 0, why: "√(9×16) = √144 = 12." },
    { q: "Two numbers are in ratio 5:7. Their sum is 96. The larger number is:", options: ["40", "48", "56", "64"], answer: 2, why: "12 parts = 96, one part 8. Larger = 7×8 = 56." },
    { q: "If x:4 = 9:12, x is:", options: ["3", "6", "8", "27"], answer: 0, why: "12x = 36 → x = 3." },
    { q: "Ratio of ages 24 years and 30 years in simplest form:", options: ["4:5", "5:4", "6:5", "12:15"], answer: 0, why: "24:30 divide by 6 → 4:5." },
  ],
});
inject("mathematics", "profit", {
  slug: "profit-loss-basics", title: "Profit & Loss — Shopkeeper's Maths", free: true, mins: 11,
  inShort: "Profit % and Loss % are ALWAYS calculated on Cost Price (CP) — the price the seller paid. Remember 'CP is the boss' and this whole chapter obeys you.",
  learn: [
    { h: "1. The Core Formulas", body: "Profit = SP − CP. Loss = CP − SP. Profit% = Profit/CP × 100. Loss% = Loss/CP × 100. SP when profit p%: CP × (100+p)/100. SP when loss l%: CP × (100−l)/100.", example: "📌 CP ₹500, SP ₹575. Profit 75. Profit% = 75/500 × 100 = 15%." },
    { h: "2. Finding CP from SP", body: "CP = SP × 100/(100+p) for profit; CP = SP × 100/(100−l) for loss. Sold at ₹880 with 10% loss → CP = 880 × 100/90 = ₹977.78 — always more than SP in a loss, sanity check!", trick: "💡 Trick: In profit, CP < SP. In loss, CP > SP. If your CP breaks this rule, you divided the wrong way." },
    { h: "3. Discount (Marked Price)", body: "Discount is always on Marked Price (MP): SP = MP − Discount. Discount% = Discount/MP × 100. MP ₹1,000, 20% off → SP ₹800. Successive discounts multiply: 20% then 10% = pay 0.8 × 0.9 = 0.72 → 28% total off.", example: "📌 Two discounts 50% + 50% is NOT free! Pay 0.5×0.5 = 25% of price." },
  ],
  practice: [
    { q: "CP = ₹400, SP = ₹460. Profit % is:", options: ["10%", "12%", "15%", "20%"], answer: 2, why: "Profit 60. 60/400 × 100 = 15%." },
    { q: "An article bought for ₹250 is sold at 20% loss. SP is:", options: ["₹180", "₹190", "₹200", "₹210"], answer: 2, why: "SP = 250 × 80/100 = ₹200." },
    { q: "Sold at ₹720 with 10% profit. CP is (approx):", options: ["₹648", "₹655", "₹660", "₹792"], answer: 1, why: "CP = 720 × 100/110 = ₹654.5 ≈ ₹655." },
    { q: "MP = ₹1,500, discount 30%. SP is:", options: ["₹1,000", "₹1,050", "₹1,100", "₹1,170"], answer: 1, why: "SP = 1500 × 70/100 = ₹1,050." },
    { q: "CP ₹800 sold at ₹800 after marking ₹1,000. Discount % given is:", options: ["20%", "25%", "10%", "0%"], answer: 0, why: "Discount = 200 on MP 1000 = 20%. (Profit is 0.)" },
    { q: "Successive discounts of 20% and 20% equal single discount of:", options: ["40%", "36%", "32%", "44%"], answer: 1, why: "Pay 0.8×0.8 = 0.64 → 36% off." },
    { q: "A watch sold at ₹990 causes 10% loss. CP was:", options: ["₹891", "₹1,089", "₹1,100", "₹1,000"], answer: 2, why: "CP = 990 × 100/90 = ₹1,100." },
    { q: "If CP of 10 pens = SP of 8 pens, profit % is:", options: ["20%", "25%", "10%", "15%"], answer: 1, why: "Let CP of 1 pen = ₹1. CP of 8 = 8, SP of 8 = 10. Profit 2/8 = 25%." },
  ],
});
inject("mathematics", "time-work", {
  slug: "time-work-basics", title: "Time & Work — Together We Finish Faster", free: true, mins: 11,
  inShort: "Think in 'work per day'. If A finishes in 10 days, A does 1/10 of the job daily. Add the daily parts of everyone working together — that's the whole chapter.",
  learn: [
    { h: "1. Daily Work Method", body: "A in 12 days → 1/12 per day. B in 15 days → 1/15 per day. Together: 1/12 + 1/15 = 9/60 = 3/20 per day → finish in 20/3 ≈ 6.67 days.", example: "📌 Shortcut for two workers: days together = (a×b)/(a+b). 12 & 15 → 180/27 = 6.67 days." },
    { h: "2. LCM Method (student favourite)", body: "Take total work = LCM of days. A 10 days, B 15 days → total 30 units. A does 3/day, B does 2/day. Together 5/day → 30/5 = 6 days. No fractions, no fear.", trick: "💡 Trick: LCM method keeps every number whole. Use it whenever days are given." },
    { h: "3. Man-Days Rule (M1D1 = M2D2)", body: "Men × Days stays constant for the same job. 10 men finish in 20 days → 200 man-days. 25 men need 200/25 = 8 days. If hours/day change too: M1×D1×H1 = M2×D2×H2.", example: "📌 5 men, 12 days → 60 man-days. 6 men → 60/6 = 10 days." },
  ],
  practice: [
    { q: "A alone finishes work in 20 days. A's one-day work is:", options: ["1/10", "1/20", "20", "1/2"], answer: 1, why: "Daily work = 1 ÷ total days = 1/20." },
    { q: "A in 10 days, B in 15 days. Together they finish in:", options: ["5 days", "6 days", "7 days", "8 days"], answer: 1, why: "LCM 30: A 3/day + B 2/day = 5/day. 30/5 = 6 days." },
    { q: "12 men complete a job in 15 days. 20 men will take:", options: ["9 days", "10 days", "12 days", "25 days"], answer: 0, why: "Man-days = 180. 180/20 = 9 days." },
    { q: "A and B together finish in 12 days. A alone in 20 days. B alone takes:", options: ["25 days", "30 days", "40 days", "45 days", ], answer: 1, why: "B daily = 1/12 − 1/20 = 2/60 = 1/30 → 30 days." },
    { q: "If 6 workers build a wall in 10 days working 8 hrs/day, total work-hours needed:", options: ["480 hrs", "420 hrs", "560 hrs", "380 hrs"], answer: 0, why: "6 × 10 × 8 = 480 worker-hours." },
    { q: "A does a job in 25 days. In 5 days, fraction done is:", options: ["1/4", "1/5", "1/6", "2/5"], answer: 1, why: "5 × 1/25 = 1/5 of the job." },
    { q: "Two pipes fill a tank in 6 and 12 hours. Together:", options: ["3 hrs", "4 hrs", "5 hrs", "8 hrs"], answer: 1, why: "(6×12)/(6+12) = 72/18 = 4 hours." },
    { q: "8 men or 12 women finish a job in 20 days. Man-days equivalent total:", options: ["160", "240", "96", "200"], answer: 0, why: "8 × 20 = 160 man-days (or 240 woman-days)." },
  ],
});
inject("reasoning", "coding", {
  slug: "coding-basics", title: "Coding-Decoding — Secret Language, Simple Rules", free: true, mins: 10,
  inShort: "Coding questions hide letters that jumped forward, backward, or turned into numbers (A=1…Z=26). First ask: numbers or letters? Then find how far each letter moved.",
  learn: [
    { h: "1. Letter Positions (EJOTY trick)", body: "Memorise anchors: E=5, J=10, O=15, T=20, Y=25. From anchors, neighbours are easy. Opposite letters add to 27: A↔Z, B↔Y, M↔N (13↔14).", example: "📌 Opposite of D (4) is W (23). 4+23 = 27 always." },
    { h: "2. Forward/Backward Shifts", body: "CAT → FDW: each letter +3. Apply the same shift to the new word. Shifts can grow: +1, +2, +3 (A→B, B→D, C→F). Always compare the FIRST letters to guess the rule.", trick: "💡 Trick: Write the alphabet in a line on rough paper in the exam. 10 seconds spent, every coding question safe." },
    { h: "3. Word & Number Codes", body: "Some questions give sentence codes: 'tea is hot' = 'ka mi su'. The common word between two sentences reveals its code. Match commons first.", example: "📌 'I am happy' = '1 2 3', 'I am sad' = '1 2 4' → happy=3, sad=4, I/am = 1/2." },
  ],
  practice: [
    { q: "If DOG is coded as GRJ (+3 shift), CAT is coded as:", options: ["FDW", "ECV", "FDV", "GEW"], answer: 0, why: "C+3=F, A+3=D, T+3=W → FDW." },
    { q: "In A=1…Z=26, the value of 'J' is:", options: ["9", "10", "11", "12"], answer: 1, why: "J = 10 (EJOTY anchor)." },
    { q: "Opposite letter of 'M' is:", options: ["N", "O", "Z", "A"], answer: 0, why: "M=13, opposite = 27−13 = 14 = N." },
    { q: "If PEN is coded as ODM (each −1), BOOK is coded as:", options: ["ANNJ", "BNNJ", "ANNL", "CPPK"], answer: 0, why: "B−1=A, O−1=N, O−1=N, K−1=J → ANNJ." },
    { q: "'sun rises east' = 'ra ka ta'; 'sun sets west' = 'ra ma pa'. Code of 'sun' is:", options: ["ka", "ta", "ra", "ma"], answer: 2, why: "'sun' is common to both sentences; 'ra' is the common code." },
    { q: "If A=Z, B=Y, C=X (reverse alphabet), D is coded as:", options: ["W", "X", "V", "U"], answer: 0, why: "Reverse pairs add to 27: D=4 → 23 = W." },
    { q: "Series coding: B, E, H, K, ? (letters)", options: ["M", "N", "O", "L"], answer: 1, why: "+3 pattern: B(2), E(5), H(8), K(11) → 14 = N." },
    { q: "If CAT = 3120 by letter places joined, DOG is:", options: ["4157", "4158", "5147", "467"], answer: 0, why: "D=4, O=15, G=7 → 4-15-7 → 4157." },
  ],
});
inject("reasoning", "blood", {
  slug: "blood-relation-basics", title: "Blood Relation — Family Tree Method", free: true, mins: 10,
  inShort: "Never solve blood relations in your head. Draw a tiny family tree: □ for male, ○ for female, = for married, lines down for children. The answer draws itself.",
  learn: [
    { h: "1. Symbols & Generations", body: "Father/Mother = one level up. Son/Daughter = one level down. Brother/Sister = same level. Uncle/Aunt = parent's sibling level. Always break long sentences into small pairs.", example: "📌 'A is B's father's son' → B's father, then his son = B's brother (or B himself — check options!)." },
    { h: "2. Key Relations Table", body: "Father's father = Grandfather (Paternal). Mother's mother = Maternal Grandmother (Dida/Didima in Bengali). Father's brother = Uncle (Kaka/Jetha). Mother's brother = Mama (Maternal Uncle). Wife's father = Father-in-law.", trick: "💡 Trick: Mother-side relations often carry 'Maternal' (Mama, Mami, Didima). Father-side = 'Paternal'." },
    { h: "3. Pointing Questions", body: "'Pointing to a photo, Ravi said: She is my mother's only daughter.' Mother's only daughter = Ravi's sister (if Ravi is male, the photo is his sister — unless speaker is female, then it's herself). Always fix the speaker's gender from the name/context first.", example: "📌 A woman says 'He is my father's only son's son' → father's only son = her brother → his son = her nephew." },
  ],
  practice: [
    { q: "A is B's sister. B is C's mother. A is C's:", options: ["Aunt (Maternal)", "Grandmother", "Sister", "Mother"], answer: 0, why: "Mother's sister = Maternal Aunt (Masi)." },
    { q: "'He is my father's only son,' said Anil, pointing to a photo of himself. The photo is of Anil's:", options: ["Brother", "Father", "Self (himself)", "Uncle"], answer: 2, why: "Father's only son = Anil himself. So the photo is of himself." },
    { q: "Pointing to a man, a woman said: 'His mother is my mother's only daughter.' The woman is the man's:", options: ["Sister", "Mother", "Aunt", "Grandmother"], answer: 1, why: "My mother's only daughter = the woman herself. So she is his mother." },
    { q: "P is Q's father. Q is R's sister. P is R's:", options: ["Uncle", "Father", "Brother", "Grandfather"], answer: 1, why: "Q and R are siblings; their father P is father to both." },
    { q: "Mother's brother is called:", options: ["Paternal Uncle", "Maternal Uncle", "Cousin", "Nephew"], answer: 1, why: "Mother's brother = Maternal Uncle (Mama)." },
    { q: "A man introduces a woman: 'She is my wife's daughter's sister.' She is his:", options: ["Niece", "Daughter", "Sister-in-law", "Cousin"], answer: 1, why: "Wife's daughter's sister is also his (step)daughter in exam logic — Daughter." },
    { q: "B is the son of A. A is the daughter of C. B is C's:", options: ["Son", "Grandson", "Nephew", "Brother"], answer: 1, why: "Daughter's son = Grandson (maternal)." },
    { q: "If X is Y's husband and Z is Y's daughter, X is Z's:", options: ["Uncle", "Father", "Brother", "Grandfather"], answer: 1, why: "Husband of the mother = Father (exam logic)." },
  ],
});


// ---- STEP 12 content batch ----
inject("bengali", "", {
  slug: "sandhi-samas-basics", title: "সন্ধি ও সমাস — সহজ পরিচয় (Sandhi & Samas)", free: true, mins: 12,
  inShort: "সন্ধি মানে দুটি শব্দের শেষ ও শুরুর ধ্বনির মিলন (বিদ্যা + আলয় = বিদ্যালয়)। সমাস মানে একাধিক পদ মিলে একটি নতুন পদ (রাজপুত্র = রাজার পুত্র)। পরীক্ষায় চেনার কৌশলই আসল।",
  learn: [
    { h: "১. স্বরসন্ধি চেনার উপায়", body: "শেষে স্বরধ্বনি + শুরুতে স্বরধ্বনি মিললে স্বরসন্ধি। উদাহরণ: বিদ্যা + আলয় = বিদ্যালয় (R + আ = আ), দেব + ইন্দ্র = দেবেন্দ্র (অ + ই = এ), নব + উদয় = নবোদয় (অ + উ = ও)। নিয়ম: অ/আ + ই/ঈ = এ, অ/আ + উ/ঊ = ও, অ/আ + ঋ = অর্।", example: "📌 সূর্য + উদয় = সূর্যোদয় (অ + উ = ও)। মহা + ঋষি = মহর্ষি (আ + ঋ = অর্)।" },
    { h: "২. ব্যঞ্জনসন্ধি ও বিসর্গসন্ধি", body: "প্রথম শব্দের শেষে ব্যঞ্জন থাকলে ব্যঞ্জনসন্ধি: দিক্ + অন্ত = দিগন্ত, বাক্ + ঈশ = বাগীশ। বিসর্গের সঙ্গে মিলন বিসর্গসন্ধি: নিঃ + চয় = নিশ্চয়, দুঃ + খ = দুঃখ (বিসর্গ থেকে থাকে)।", trick: "💡 কৌশল: সন্ধি বিচ্ছেদে দুটি অর্থপূর্ণ শব্দ পেলেই উত্তর সঠিক পথে। শব্দ ভাঙলে অর্থ না মিললে সেটি সন্ধি নয়, অন্য কিছু।" },
    { h: "৩. সমাসের প্রধান প্রকার", body: "দ্বন্দ্ব: দুই পদেরই প্রাধান্য (মা-বাবা, দিন-রাত) — মাঝে 'ও/এবং' ভাব। তৎপুরুষ: পরপদের প্রাধান্য, বিভক্তি লোপ (রাজপুত্র = রাজার পুত্র)। কর্মধারয়: বিশেষণ + বিশেষ্য (নীলকণ্ঠ-ধাঁচের নয় — যেমন মহাপুরুষ = মহান যে পুরুষ)। বহুব্রীহি: অন্য পদের অর্থ প্রধান (পীতাম্বর = পীত অম্বর যার, অর্থাৎ কৃষ্ণ)। দ্বিগু: সংখ্যা পূর্বে (ত্রিভুবন = তিন ভুবনের সমাহার)।", example: "📌 চেনার ছক: 'যার/যিনি' দিয়ে অর্থ মিললে বহুব্রীহি। সংখ্যা দিয়ে শুরু হলে দ্বিগু। দুই দিকে সমান গুরুত্ব হলে দ্বন্দ্ব।" },
  ],
  practice: [
    { q: "'বিদ্যালয়' শব্দের সন্ধি বিচ্ছেদ কোনটি?", options: ["বিদ্যা + লয়", "বিদ্যা + আলয়", "বিদ্য + আলয়", "বিদ্যা + অলয়"], answer: 1, why: "বিদ্যা + আলয় = বিদ্যালয় (R + আ = আ, স্বরসন্ধি)।" },
    { q: "'দেবেন্দ্র' = দেব + ___ ?", options: ["এন্দ্র", "ইন্দ্র", "ঈন্দ্র", "অন্দ্র"], answer: 1, why: "দেব + ইন্দ্র = দেবেন্দ্র (অ + ই = এ)।" },
    { q: "'মহর্ষি' শব্দে কোন সন্ধি?", options: ["ব্যঞ্জনসন্ধি", "স্বরসন্ধি", "বিসর্গসন্ধি", "নিপাতন"], answer: 1, why: "মহা + ঋষি = মহর্ষি (আ + ঋ = অর্) — স্বরসন্ধি।" },
    { q: "'রাজপুত্র' কোন সমাস?", options: ["দ্বন্দ্ব", "তৎপুরুষ", "দ্বিগু", "বহুব্রীহি"], answer: 1, why: "রাজার পুত্র — বিভক্তি (র) লোপ, পরপদ প্রধান = তৎপুরুষ।" },
    { q: "'মা-বাবা' কোন সমাসের উদাহরণ?", options: ["কর্মধারয়", "দ্বন্দ্ব", "তৎপুরুষ", "দ্বিগু"], answer: 1, why: "মা ও বাবা — দুই পদের সমান প্রাধান্য = দ্বন্দ্ব সমাস।" },
    { q: "'পীতাম্বর' (অর্থ: কৃষ্ণ) কোন সমাস?", options: ["বহুব্রীহি", "দ্বিগু", "দ্বন্দ্ব", "তৎপুরুষ"], answer: 0, why: "পীত অম্বর যার — তৃতীয় পদের অর্থ প্রধান = বহুব্রীহি।" },
    { q: "'ত্রিভুবন' কোন সমাস?", options: ["দ্বন্দ্ব", "দ্বিগু", "কর্মধারয়", "বহুব্রীহি"], answer: 1, why: "সংখ্যাবাচক (ত্রি) পূর্বপদ = দ্বিগু সমাস।" },
    { q: "'নিশ্চয়' শব্দের বিচ্ছেদ:", options: ["নিশ + চয়", "নিঃ + চয়", "নি + শ্চয়", "নিস্ + চয়"], answer: 1, why: "নিঃ + চয় = নিশ্চয় — বিসর্গসন্ধি।" },
  ],
});
inject("geography", "rivers", {
  slug: "rivers-india-wb", title: "Rivers of India & West Bengal — Map in Your Mind", free: true, mins: 12,
  inShort: "ভারতের নদী দুই দল: হিমালয় থেকে আসা বারোমাসি নদী (গঙ্গা, ব্রহ্মপুত্র, সিন্ধু) আর উপদ্বীপের বর্ষানির্ভর নদী (গোদাবরী, কৃষ্ণা, কাবেরী)। পশ্চিমবঙ্গে গঙ্গাই রাজা — ভাগীরথী-হুগলি আর পদ্মা তার দুই রূপ।",
  learn: [
    { h: "1. Himalayan Rivers (perennial)", body: "Ganga: from Gangotri (Bhagirathi) + Alaknanda meet at Devprayag; longest river flowing through India (~2,525 km). Brahmaputra: from Tibet (Tsangpo), enters via Arunachal, joins Ganga system in Bangladesh. Indus: flows to Pakistan, Arabian Sea. These are snow+rain fed — water all year.", example: "📌 Kolkata stands on the Hooghly, the westernmost distributary channel of the Ganga delta system." },
    { h: "2. Peninsular Rivers", body: "Godavari = longest peninsular river ('Dakshin Ganga'), from Nashik (Maharashtra) to Bay of Bengal. Krishna from Mahabaleshwar, Kaveri from Karnataka (Talakaveri) — Karnataka-Tamil Nadu water dispute fame. Narmada & Tapi are special: they flow WEST into the Arabian Sea through rift valleys (most Indian rivers flow east). Mahanadi builds a big delta in Odisha (Hirakud Dam).", trick: "💡 Trick: 'Narmada-Tapi go west for a TAP of Arabian tea' — only major west-flowing pair. All others among the big ones flow east to the Bay of Bengal." },
    { h: "3. West Bengal's Own Rivers", body: "Ganga splits near Farakka: Bhagirathi-Hooghly southward, Padma into Bangladesh. Damodar ('Sorrow of Bengal', DVC dams), Teesta & Torsa & Jaldhaka in the north (from Himalaya/Sikkim), Subarnarekha in the west, and the Sundari-mangrove tidal channels of Sundarbans in the south.", example: "📌 Farakka Barrage (on Ganga, Murshidabad side) diverts water into Bhagirathi-Hooghly to flush Kolkata port silt." },
  ],
  practice: [
    { q: "Longest river flowing through India is:", options: ["Brahmaputra", "Ganga", "Godavari", "Yamuna"], answer: 1, why: "Ganga ~2,525 km within its course — longest through India." },
    { q: "Godavari is called:", options: ["Dakshin Ganga", "Sorrow of Bengal", "Lifeline of Odisha", "Tsangpo"], answer: 0, why: "Godavari, longest peninsular river, is called Dakshin Ganga." },
    { q: "Which river flows WEST into the Arabian Sea?", options: ["Krishna", "Kaveri", "Narmada", "Mahanadi"], answer: 2, why: "Narmada (and Tapi) flow west through rift valleys." },
    { q: "Hirakud Dam is built on:", options: ["Godavari", "Mahanadi", "Damodar", "Teesta"], answer: 1, why: "Hirakud is on the Mahanadi in Odisha." },
    { q: "Bhagirathi and Alaknanda meet at:", options: ["Haridwar", "Devprayag", "Prayagraj", "Farakka"], answer: 1, why: "They join at Devprayag to form the Ganga proper." },
    { q: "Farakka Barrage is on which river?", options: ["Teesta", "Hooghly", "Ganga", "Damodar"], answer: 2, why: "Farakka Barrage is built across the Ganga." },
    { q: "Kaveri river rises in:", options: ["Kerala", "Karnataka (Talakaveri)", "Tamil Nadu", "Andhra Pradesh"], answer: 1, why: "Kaveri originates at Talakaveri in the Western Ghats of Karnataka." },
    { q: "Which is a north Bengal river?", options: ["Subarnarekha", "Teesta", "Damodar", "Rupnarayan"], answer: 1, why: "Teesta flows through north Bengal (Sikkim–Jalpaiguri region)." },
  ],
});
inject("science", "biology", {
  slug: "human-body-basics", title: "The Human Body — Systems in Simple Words", free: true, mins: 12,
  inShort: "Your body is 9 machine-teams: bones give shape, muscles move, heart-blood carries, lungs breathe, brain controls. Exam questions love numbers: 206 bones, heart beats ~72/min, normal temperature 37°C.",
  learn: [
    { h: "1. Bones, Muscles & Blood", body: "Adult skeleton: 206 bones (babies ~300, many fuse). Longest bone: femur (thigh). Smallest: stapes (ear). Heart: 4 chambers, beats ~72/minute, pumps blood; normal BP 120/80 mmHg. Blood: RBC carries oxygen (haemoglobin, red), WBC fights germs (soldiers), Platelets clot wounds. Blood groups: O− is universal donor, AB+ universal receiver.", example: "📌 RBC lifespan ~120 days; made in bone marrow. Total blood in adult ≈ 5 litres." },
    { h: "2. Organs & Their Jobs (one-line map)", body: "Liver = largest internal organ, makes bile, stores glucose (glycogen), cleans blood. Kidneys = filter blood → urine (functional unit: nephron). Lungs = exchange O₂/CO₂ (units: alveoli). Brain = control centre (largest part: cerebrum). Small intestine = digestion completes + absorption (villi increase surface). Skin = largest organ overall.", trick: "💡 Trick: 'L-L' — Liver is Largest inside; skin is Largest overall. Examiners twist exactly this." },
    { h: "3. Vitamins & Deficiency (high-yield table)", body: "A → night blindness (carrot, papaya). B1 → beri-beri. C → scurvy (amla, lemon — C for Citrus). D → rickets (sunlight vitamin). K → blood clotting help. Iron lack → anaemia. Iodine lack → goitre (thyroid). Protein lack in children → kwashiorkor/marasmus.", example: "📌 'A-C-D-K' fat-soluble vitamins — they store in fat; B & C are water-soluble." },
  ],
  practice: [
    { q: "Number of bones in an adult human:", options: ["196", "206", "216", "306"], answer: 1, why: "206 bones in the adult skeleton." },
    { q: "Normal human body temperature is about:", options: ["35°C", "36°C", "37°C", "40°C"], answer: 2, why: "Normal body temperature ≈ 37°C (98.6°F)." },
    { q: "Universal blood donor group is:", options: ["AB+", "O−", "O+", "B−"], answer: 1, why: "O negative can donate to all groups." },
    { q: "Functional unit of the kidney is:", options: ["Neuron", "Nephron", "Alveoli", "Villi"], answer: 1, why: "Nephrons filter blood in kidneys. Neuron=nerves, alveoli=lungs." },
    { q: "Night blindness is caused by lack of Vitamin:", options: ["C", "D", "A", "K"], answer: 2, why: "Vitamin A deficiency causes night blindness." },
    { q: "Largest internal organ of the body:", options: ["Heart", "Liver", "Lung", "Kidney"], answer: 1, why: "Liver is the largest internal organ/gland." },
    { q: "Haemoglobin carries which gas mainly?", options: ["CO2 out only", "Oxygen", "Nitrogen", "Hydrogen"], answer: 1, why: "Haemoglobin in RBC carries oxygen to body cells." },
    { q: "Goitre is caused by deficiency of:", options: ["Iron", "Iodine", "Calcium", "Vitamin C"], answer: 1, why: "Iodine deficiency enlarges the thyroid gland — goitre." },
  ],
});
inject("computer", "computer", {
  slug: "computer-fundamentals", title: "Computer Fundamentals — Zero to Confident", free: true, mins: 11,
  inShort: "A computer = Input → Process (CPU) → Output + Storage. Hardware you can touch, software you cannot. Learn the units (bit→byte→KB→MB→GB) and full forms; Clerkship & office exams live here.",
  learn: [
    { h: "1. Parts & Units", body: "CPU = brain (ALU calculates, Control Unit directs). RAM = temporary fast memory (clears on power off — volatile). ROM = permanent start-up memory. Storage: HDD/SSD keep data. Units: 8 bits = 1 Byte, 1024 Bytes = 1 KB, 1024 KB = 1 MB, 1024 MB = 1 GB, 1024 GB = 1 TB.", example: "📌 Monitor/Printer = Output. Keyboard/Mouse/Scanner = Input. Printer prints = output you can hold ('hard copy')." },
    { h: "2. Software & Internet Words", body: "Operating System (Windows/Linux/Android) manages everything. MS Word = documents, Excel = spreadsheets (rows/columns, formulas start with =), PowerPoint = slides. Internet: WWW (World Wide Web), Email, URL = website address, Browser (Chrome/Edge) opens websites; Search Engine (Google) finds them — browser ≠ search engine!", trick: "💡 Trick: Chrome is the 'bus', Google is the 'guide'. Exams ask this difference directly." },
    { h: "3. Safety & Daily Skills", body: "Strong password = long + mixed (letters+numbers+symbols); never share OTP. Virus = harmful program; Antivirus removes it. Phishing = fake message stealing data. Important keys: Ctrl+C copy, Ctrl+V paste, Ctrl+X cut, Ctrl+Z undo, Ctrl+S save, Ctrl+P print.", example: "📌 Files deleted go to Recycle Bin (Windows) — Shift+Delete removes permanently." },
  ],
  practice: [
    { q: "The 'brain' of the computer is:", options: ["Monitor", "CPU", "Keyboard", "Printer"], answer: 1, why: "CPU (Central Processing Unit) processes everything." },
    { q: "1 KB equals:", options: ["1000 Bytes", "1024 Bytes", "8 Bits", "1024 Bits"], answer: 1, why: "1 KB = 1024 Bytes. 8 bits = 1 byte." },
    { q: "RAM is called volatile because data:", options: ["Stays forever", "Erases when power is off", "Prints slowly", "Is very costly"], answer: 1, why: "RAM loses its contents without power — volatile memory." },
    { q: "Which is an OUTPUT device?", options: ["Mouse", "Scanner", "Printer", "Keyboard"], answer: 2, why: "Printer gives output (hard copy). Rest are input devices here." },
    { q: "In MS Excel, a formula begins with:", options: ["#", "=", "@", "%"], answer: 1, why: "Excel formulas start with = sign, e.g. =SUM(A1:A5)." },
    { q: "Ctrl + Z is used for:", options: ["Copy", "Paste", "Undo", "Save"], answer: 2, why: "Ctrl+Z undoes the last action." },
    { q: "Google is a:", options: ["Browser", "Search Engine", "Operating System", "Antivirus"], answer: 1, why: "Google is a search engine; Chrome is the browser." },
    { q: "A fake message that steals your bank details is called:", options: ["Spam art", "Phishing", "Blogging", "Surfing"], answer: 1, why: "Phishing = fraudulent messages imitating trusted sources. Never share OTP." },
  ],
});
inject("pedagogy", "child", {
  slug: "child-development-basics", title: "Child Development — How Children Grow & Learn (TET)", free: true, mins: 12,
  inShort: "Pedagogy = the science of teaching children. Development = growth in body, mind, language, emotion & social skills together. TET loves Piaget (thinking stages) and the rule: teach from known to unknown, concrete to abstract.",
  learn: [
    { h: "1. Growth vs Development", body: "Growth = physical increase (height/weight), stops after a stage, measurable. Development = overall change (skills, thinking, behaviour), continues lifelong, qualitative. Principles: development follows a pattern (head-to-toe: baby controls head before walking), proceeds from general to specific, and every child has individual differences — no two children learn identically.", example: "📌 Heredity (born traits) × Environment (surroundings) together shape the child — both matter, always." },
    { h: "2. Piaget's 4 Stages of Thinking", body: "1) Sensorimotor (0–2 yrs): learns through senses & actions; object permanence appears. 2) Pre-operational (2–7): language grows, thinking is self-centred (egocentric), cannot conserve quantity yet. 3) Concrete Operational (7–11): logical thinking with real objects, understands conservation (same water, tall glass). 4) Formal Operational (11+): abstract & hypothetical reasoning.", trick: "💡 Trick: Ages '2-7-11' are the stage gates — S(0-2) P(2-7) C(7-11) F(11+). Most TET questions are solved by matching the child's age." },
    { h: "3. How Good Teaching Works", body: "Child-centred education: start from what the child knows (known→unknown), use real objects before symbols (concrete→abstract), learning by doing (activity-based), continuous assessment without fear (CCE idea), inclusive classroom: children with special needs learn WITH others (RPWD Act spirit, RTE 2009: free & compulsory education for 6–14 years).", example: "📌 RTE Act 2009: no detention policy context, pupil-teacher ratio norms, 25% EWS seats in private schools (Section 12)." },
  ],
  practice: [
    { q: "Development differs from growth because development:", options: ["Only increases height", "Continues throughout life", "Stops at 18", "Is only physical"], answer: 1, why: "Development is lifelong and multi-dimensional; growth is physical & limited." },
    { q: "Piaget's Concrete Operational stage age is:", options: ["0–2 years", "2–7 years", "7–11 years", "11+ years"], answer: 2, why: "Concrete Operational = 7–11 years; logic with real objects." },
    { q: "A 5-year-old who thinks the moon follows him shows:", options: ["Conservation", "Egocentrism", "Abstract thinking", "Formal logic"], answer: 1, why: "Pre-operational children are egocentric — world revolves around their view." },
    { q: "RTE Act (2009) guarantees free & compulsory education for ages:", options: ["3–6", "6–14", "6–18", "5–15"], answer: 1, why: "RTE covers children aged 6–14 years." },
    { q: "Teaching should proceed from:", options: ["Abstract to concrete", "Unknown to known", "Known to unknown & concrete to abstract", "Symbols to objects"], answer: 2, why: "Maxims of teaching: known→unknown, concrete→abstract, simple→complex." },
    { q: "Object permanence develops in which stage?", options: ["Sensorimotor", "Pre-operational", "Concrete", "Formal"], answer: 0, why: "Sensorimotor stage (0–2): babies learn hidden objects still exist." },
    { q: "Inclusive education means children with special needs:", options: ["Learn separately always", "Learn together with all children", "Skip school", "Only home study"], answer: 1, why: "Inclusion = learning together in the common classroom with support." },
    { q: "Which factor shapes a child's development?", options: ["Only heredity", "Only environment", "Both heredity and environment", "Neither"], answer: 2, why: "Development is the product of heredity × environment interaction." },
  ],
});


// Slug hygiene: any chapter slug that is not clean latin (e.g. Bengali titles) gets a stable readable slug.
for (const s of subjectsFull) s.chapters.forEach((c, i) => { if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(c.slug) || c.slug === "-") c.slug = `${s.slug}-chapter-${i + 1}`; });

// Step 20: attach flagship BN/HI editions (lib/lessonI18n.ts).
import { lessonI18n } from "@/lib/lessonI18n";
for (const s of subjectsFull) for (const c of s.chapters) for (const l of c.lessons) { const t = lessonI18n[l.slug]; if (t) Object.assign(l, t); }

export const subjectBySlug = (s: string) => subjectsFull.find((x) => x.slug === s);

/* STEP 535 — MATHEMATICS UNIVERSE (docs/08): the complete level-ladder
   (Group-D foundation → WBCS) merged into the Mathematics subject.
   ~198 micro-lessons; practice is bank-filled by topic on the lesson page. */
import { mathsUniverseChapters } from "./mathsUniverse";
{
  const maths = subjectsFull.find((s) => s.slug === "mathematics");
  if (maths && !maths.chapters.some((c) => c.slug === "number-system")) {
    maths.chapters.push(...mathsUniverseChapters());
  }
}

/* STEP 540 — SCIENCE UNIVERSE: Physics, Chemistry, Biology, Environment and
   TET-EVS merged into the Science subject (sci- slugs). */
import { scienceUniverseChapters } from "./scienceUniverse";
{
  const sci = subjectsFull.find((x) => x.slug === "science");
  if (sci && !sci.chapters.some((c) => c.slug === "sci-measurement-motion")) {
    sci.chapters.push(...scienceUniverseChapters());
  }
}

/* STEP 538 — REASONING UNIVERSE: complete verbal + non-verbal ladder merged
   into the Reasoning subject (rx- slugs never collide with legacy chapters). */
import { reasoningUniverseChapters } from "./reasoningUniverse";
{
  const reasoning = subjectsFull.find((s) => s.slug === "reasoning");
  if (reasoning && !reasoning.chapters.some((c) => c.slug === "rx-number-series")) {
    reasoning.chapters.push(...reasoningUniverseChapters());
  }
}

/* STEP 551 — ENGLISH UNIVERSE: grammar/vocabulary/writing ladder merged
   into the English subject (eng- slugs). */
import { englishUniverseChapters } from "./englishUniverse";
{
  const eng = subjectsFull.find((x) => x.slug === "english");
  if (eng && !eng.chapters.some((c) => c.slug === "eng-parts-of-speech")) {
    eng.chapters.push(...englishUniverseChapters());
  }
}

/* STEP 558 — GK & WB UNIVERSE: WB first, then India, then the world,
   merged into the GK subject (gk- slugs). */
import { gkUniverseChapters } from "./gkUniverse";
{
  const gk = subjectsFull.find((x) => x.slug === "gk-wb-special");
  if (gk && !gk.chapters.some((c) => c.slug === "gk-wb-glance")) {
    gk.chapters.push(...gkUniverseChapters());
  }
}
