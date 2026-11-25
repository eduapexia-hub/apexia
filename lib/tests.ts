/* Apexia Test Engine — STEP 4 seed. Moves to Supabase + Admin Test Builder later.
   All questions ORIGINAL Apexia writing with explained solutions. */
export type TestQ = { q: string; options: string[]; answer: number; why: string; subject: string; topic: string };
export type MockTest = {
  slug: string; title: string; exam: string; free: boolean; minutes: number;
  marksPerQ: number; negative: number; questions: TestQ[];
};
const Q = (q: string, options: string[], answer: number, why: string, subject: string, topic: string): TestQ => ({ q, options, answer, why, subject, topic });

export const mockTests: MockTest[] = [
  {
    slug: "wb-police-free-mock-1", title: "WB Police Constable — Free Mock 1", exam: "WB Police Constable",
    free: true, minutes: 20, marksPerQ: 1, negative: 0.25,
    questions: [
      Q("How many districts are there in West Bengal?", ["19", "20", "23", "25"], 2, "West Bengal has 23 districts in 5 divisions.", "GK & WB Special", "WB Basics"),
      Q("The state animal of West Bengal is the:", ["Royal Bengal Tiger", "Fishing Cat", "Asiatic Lion", "Red Panda"], 1, "Fishing Cat (Mecho Biral) is the state animal of West Bengal.", "GK & WB Special", "State Symbols"),
      Q("Kolkata stands on the bank of which river?", ["Padma", "Teesta", "Hooghly", "Damodar"], 2, "Kolkata is on the eastern bank of the Hooghly river.", "GK & WB Special", "Rivers"),
      Q("Who was the first Chief Minister of West Bengal?", ["Bidhan Chandra Roy", "Prafulla Kumar Ghosh", "Jyoti Basu", "Siddhartha Shankar Ray"], 1, "Dr. Prafulla Kumar Ghosh was the first CM (1947); Dr. Bidhan Chandra Roy followed in 1948.", "GK & WB Special", "WB History"),
      Q("The Sundarbans is world-famous for which animal?", ["One-horned Rhino", "Royal Bengal Tiger", "Asiatic Elephant", "Snow Leopard"], 1, "The Sundarbans mangroves are the largest habitat of the Royal Bengal Tiger.", "GK & WB Special", "Wildlife"),
      Q("What is 15% of 300?", ["30", "40", "45", "60"], 2, "10% of 300 = 30, 5% = 15. Total = 45.", "Mathematics", "Percentage"),
      Q("A shirt priced ₹800 is sold at 25% discount. Selling price?", ["₹600", "₹625", "₹650", "₹700"], 0, "Discount = 25% of 800 = 200. SP = 800 − 200 = ₹600.", "Mathematics", "Percentage"),
      Q("The average of 10, 20, 30, 40, 50 is:", ["25", "30", "35", "40"], 1, "Sum = 150. Average = 150 ÷ 5 = 30. Middle value trick works for equal gaps.", "Mathematics", "Average"),
      Q("If a train runs 60 km in 45 minutes, its speed in km/h is:", ["70", "75", "80", "90"], 2, "45 min = 3/4 hour. Speed = 60 ÷ (3/4) = 80 km/h.", "Mathematics", "Time & Speed"),
      Q("Simple interest on ₹1,000 at 10% per year for 2 years is:", ["₹100", "₹150", "₹200", "₹250"], 2, "SI = 1000 × 10 × 2 ÷ 100 = ₹200.", "Mathematics", "Interest"),
      Q("Next number: 3, 9, 27, 81, ?", ["108", "162", "243", "324"], 2, "×3 pattern. 81 × 3 = 243.", "Reasoning", "Number Series"),
      Q("Next number: 2, 5, 10, 17, 26, ?", ["35", "37", "39", "41"], 1, "Differences 3, 5, 7, 9 → next 11. 26 + 11 = 37. (Also n²+1 pattern.)", "Reasoning", "Number Series"),
      Q("If CAT is coded as 3120, DOG is coded as:", ["4157", "4158", "5147", "4156"], 0, "Letter positions: C=3, A=1, T=20. D=4, O=15, G=7 → 4157.", "Reasoning", "Coding"),
      Q("Ravi is Ravi's father. Ravi is Ravi's:", ["Uncle", "Brother", "Son", "Grandfather"], 2, "A's son B means B is A's child. Ravi is the son of Ravi.", "Reasoning", "Blood Relation"),
      Q("Find the odd one out: Apple, Mango, Banana, Potato", ["Apple", "Mango", "Banana", "Potato"], 3, "Potato is a vegetable; the rest are fruits.", "Reasoning", "Odd One Out"),
      Q("Choose the correct sentence:", ["He go to school daily.", "He goes to school daily.", "He going to school daily.", "He gone to school daily."], 1, "He (third person singular) takes 'goes' in present simple tense.", "English", "Grammar"),
      Q("The synonym of 'Rapid' is:", ["Slow", "Swift", "Weak", "Late"], 1, "Rapid = fast = swift.", "English", "Vocabulary"),
      Q("The antonym of 'Ancient' is:", ["Old", "Modern", "Antique", "Early"], 1, "Ancient (very old) ↔ Modern (new, present-day).", "English", "Vocabulary"),
      Q("One word: 'A person who speaks many languages'", ["Orator", "Linguist", "Polyglot", "Bilingual"], 2, "Polyglot = person who knows/uses several languages. Bilingual = only two.", "English", "One Word"),
      Q("Fill in: She has been suffering from fever ___ Monday.", ["for", "since", "from", "by"], 1, "'Since' is used with a point of time (Monday) in present perfect continuous tense.", "English", "Preposition"),
    ],
  },
  {
    slug: "clerkship-free-mock-1", title: "WBPSC Clerkship — Free Mock 1", exam: "WBPSC Clerkship",
    free: true, minutes: 10, marksPerQ: 1, negative: 0.25,
    questions: [
      Q("60% of 450 is:", ["240", "260", "270", "280"], 2, "60% of 450 = 450 × 60/100 = 270.", "Mathematics", "Percentage"),
      Q("Next: 5, 11, 23, 47, ?", ["71", "95", "94", "85"], 1, "×2+1: 47 × 2 + 1 = 95.", "Reasoning", "Number Series"),
      Q("Plural of 'Criterion' is:", ["Criterions", "Criteria", "Criterias", "Criterion"], 1, "Criterion (singular) → Criteria (plural), Greek origin word.", "English", "Vocabulary"),
      Q("The Damodar Valley Corporation was established in:", ["1947", "1948", "1950", "1956"], 1, "DVC was established in 1948, among India's first multipurpose river valley projects.", "GK & WB Special", "WB Basics"),
      Q("If 5 workers finish a job in 12 days, 10 workers will finish it in:", ["4 days", "5 days", "6 days", "8 days"], 2, "Double workers = half time: 12 ÷ 2 = 6 days.", "Mathematics", "Time & Work"),
      Q("The Battle of Plassey took place in:", ["1757", "1764", "1857", "1776"], 0, "Plassey was fought in 1757.", "GK & WB Special", "Indian History"),
      Q("Choose the correct sentence:", ["She do not like tea.", "She does not like tea.", "She not like tea.", "She does like not tea."], 1, "She takes 'does not' + base verb.", "English", "Grammar"),
      Q("A 240-metre train crosses a pole in 12 seconds. Speed in km/h?", ["54", "60", "72", "80"], 2, "Speed = 240/12 = 20 m/s = 20×18/5 = 72 km/h.", "Mathematics", "Time & Speed"),
      Q("Using A=1, B=2, C=3… the code value of DOG (sum of letter places) is:", ["26", "24", "28", "30"], 0, "D=4, O=15, G=7. Sum = 4+15+7 = 26.", "Reasoning", "Coding"),
      Q("Fundamental Rights are contained in:", ["Part II", "Part III", "Part IV", "Part IX"], 1, "Part III, Articles 12–35.", "GK & WB Special", "Polity"),
    ],
  },
];

export const policeMock2: MockTest = {
  slug: "wb-police-free-mock-2", title: "WB Police Constable — Free Mock 2", exam: "WB Police Constable",
  free: true, minutes: 20, marksPerQ: 1, negative: 0.25,
  questions: [
    Q("The capital of West Bengal before Kolkata was:", ["Murshidabad", "Hooghly", "Nadia", "Bardhaman"], 0, "Murshidabad was the earlier capital of Bengal under the Nawabs.", "GK & WB Special", "WB History"),
    Q("Which district is famous for Darjeeling tea region?", ["Jalpaiguri", "Darjeeling", "Alipurduar", "Cooch Behar"], 1, "Darjeeling district gives the world-famous tea its name.", "GK & WB Special", "WB Geography"),
    Q("State tree of West Bengal is:", ["Peepal", "Chatim", "Sal", "Neem"], 1, "Chatim (Devil's tree) is the state tree.", "GK & WB Special", "State Symbols"),
    Q("The Ganga in West Bengal flows past Kolkata as:", ["Padma", "Hooghly", "Jamuna", "Ichamati"], 1, "The Bhagirathi-Hooghly branch flows past Kolkata.", "GK & WB Special", "Rivers"),
    Q("First War of Independence (Revolt) year:", ["1757", "1764", "1857", "1947"], 2, "The Revolt of 1857 is called the First War of Independence.", "GK & WB Special", "Indian History"),
    Q("What is 35% of 200?", ["60", "65", "70", "75"], 2, "35% of 200 = 70.", "Mathematics", "Percentage"),
    Q("Average of first 5 even numbers (2,4,6,8,10) is:", ["5", "6", "7", "8"], 1, "Sum 30 ÷ 5 = 6 (the middle number).", "Mathematics", "Average"),
    Q("A cycle bought for ₹3,000 sold at ₹3,450. Profit %:", ["10%", "12%", "15%", "18%"], 2, "Profit 450. 450/3000 ×100 = 15%.", "Mathematics", "Profit & Loss"),
    Q("LCM of 12 and 18 is:", ["24", "36", "54", "72"], 1, "Multiples: 12→36 (×3), 18→36 (×2). LCM = 36.", "Mathematics", "Number System"),
    Q("A man walks 5 km/h for 2 hours, distance:", ["8 km", "9 km", "10 km", "12 km"], 2, "Distance = speed × time = 10 km.", "Mathematics", "Time & Speed"),
    Q("Next: 4, 7, 11, 16, 22, ?", ["27", "28", "29", "30"], 2, "Differences 3,4,5,6 → next 7. 22+7 = 29.", "Reasoning", "Number Series"),
    Q("If A=1 and CAT=24 (sum), then BAT =", ["24", "23", "25", "22"], 1, "B2+A1+T20 = 23.", "Reasoning", "Coding"),
    Q("Odd one out: 121, 144, 169, 190", ["121", "144", "169", "190"], 3, "121=11², 144=12², 169=13². 190 is not a perfect square.", "Reasoning", "Odd One Out"),
    Q("Rita is the daughter of Sunita. Sunita is Meena's sister. Rita is Meena's:", ["Daughter", "Niece", "Sister", "Cousin"], 1, "Aunt's (mother's sister's) daughter relation: Rita is Meena's niece.", "Reasoning", "Blood Relation"),
    Q("Statement: All pens are books. All books are chairs. Conclusion: All pens are chairs.", ["True", "False", "Cannot say", "Partially"], 0, "Pens ⊂ Books ⊂ Chairs, so all pens are chairs — True.", "Reasoning", "Syllogism"),
    Q("Choose correct: 'One of the boys ___ absent today.'", ["are", "were", "is", "have"], 2, "'One of the boys' is singular → is.", "English", "Grammar"),
    Q("Synonym of 'Brave':", ["Coward", "Fearful", "Courageous", "Weak"], 2, "Brave = courageous.", "English", "Vocabulary"),
    Q("Fill in: He is good ___ mathematics.", ["in", "at", "on", "for"], 1, "Fixed phrase: good at a subject/skill.", "English", "Preposition"),
    Q("Past tense of 'write' is:", ["writed", "wrote", "written", "writing"], 1, "Write → wrote (past) → written (past participle).", "English", "Grammar"),
    Q("One word: 'A place where birds are kept'", ["Apiary", "Aviary", "Stable", "Aquarium"], 1, "Aviary = birds. Apiary = bees, Aquarium = fish.", "English", "One Word"),
  ],
};
mockTests.push(policeMock2);

export const testBySlug = (s: string) => mockTests.find((t) => t.slug === s);
