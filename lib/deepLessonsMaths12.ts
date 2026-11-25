/* Learn Phase 3: Average & Data, lessons 1–3. Original examples; builder-led Step 619 review. */
import type { DeepLesson } from "./deepLessons";

export const DEEP_MATHS_AVG: Record<string, DeepLesson> = {
  "mathematics/average-data/average-the-balance-point-1": {
    key: "mathematics/average-data/average-the-balance-point-1",
    objectives: ["Explain the mean as an equal share.", "Find a missing value using total = mean × count.", "Combine groups using their sizes and solve a replacement problem."],
    whyItMatters: "A class average or an average price summarises several numbers in one. Understanding the total behind it helps you check whether that summary makes sense.",
    foundation: "You need addition, division and the idea of a ratio. For a nonempty set of numerical values, the arithmetic mean is what each value would be if the total were shared equally. The count must be positive: an empty set has no arithmetic mean. Here 'average' means arithmetic mean unless another kind is named.",
    steps: [
      {h:"1 · Share the total equally",body:"For 12, 15 and 18, the total is 45. Sharing it equally among three positions gives 45 ÷ 3 = 15. Mean = sum of values ÷ number of values. A mean need not be one of the original values."},
      {h:"2 · Recover the hidden total",body:"If five people average 30, their total is 5 × 30 = 150. A sixth joins and the new mean is 32, so the new total is 6 × 32 = 192. The newcomer contributes 192 − 150 = 42. Write old total and new total before subtracting."},
      {h:"3 · Combine groups by their actual sizes",body:"Twenty students average 60, so their total is 1,200. Thirty students average 50, giving 1,500. Together the mean is (1,200 + 1,500) ÷ (20 + 30) = 54. The simple mean of 60 and 50 is 55, but it ignores the larger second group. Equal-sized groups do allow the simple mean of group means. Unequal-sized groups can also happen to give the same result, for example if their means are equal; use the weights to be sure."},
      {h:"4 · Replacement changes the total",body:"If one value is removed and another added, the count stays the same. For 8 values, an increase in mean by 2 means the total increases by 8 × 2 = 16. Thus the incoming value is 16 greater than the outgoing one. This assumes no other values change. The difference alone does not identify either value: outgoing 20 and incoming 36 work, but so do 25 and 41."},
      {h:"5 · Removing a value",body:"Six scores have mean 12, so their total is 6 × 12 = 72. If a score of 22 is removed, the remaining total is 72 − 22 = 50, and the remaining count is 5. Their mean is 50 ÷ 5 = 10. Check the count changes when a score is removed: unlike replacement, it decreases by one. Removing the only value leaves an empty set, which has no arithmetic mean."}
    ],
    visual: {title:"Equal sharing makes the mean visible",head:["Values","Total","Count","Mean"],rows:[["12, 15, 18","45","3","15"],["20 students, mean 60","1,200","20","60"],["30 students, mean 50","1,500","30","50"],["Both groups","2,700","50","54"]],note:"Rebuild each group's total before combining; unequal group sizes matter."},
    examples:[
      {title:"Easy · Find a mean",steps:["Scores: 12, 15, 18, 21, 24.","Sum = 90; there are 5 scores.","Mean = 90 ÷ 5 = 18."],answer:"18"},
      {title:"Medium · Find a new member's value",steps:["Five values have mean 30; adding a sixth changes the mean to 32.","Old total = 5 × 30 = 150; new total = 6 × 32 = 192.","New value = 192 − 150 = 42."],answer:"42"},
      {title:"Apply · Combine unequal groups",steps:["20 students average 60 marks and 30 average 50.","Totals are 1,200 and 1,500; combined count is 50.","Combined mean = 2,700 ÷ 50 = 54."],answer:"54 marks"},
      {title:"Apply · Remove a score",steps:["Six scores have mean 12; remove a score of 22.","Old total = 6 × 12 = 72; remaining total = 72 − 22 = 50.","Five scores remain, so their mean = 50 ÷ 5 = 10."],answer:"10"}
    ],
    checks:[
      {q:"What is the mean of 10, 20 and 30?",options:["10","20","30","60"],answer:1,why:"Their sum is 60 and the count is 3, so 60 ÷ 3 = 20."},
      {q:"Five values average 30. A sixth makes the mean 32. What is the sixth value?",options:["32","40","42","12"],answer:2,why:"New total 6 × 32 = 192; old total 5 × 30 = 150. Difference = 42."},
      {q:"20 students average 60 and 30 students average 50. What is their combined mean?",options:["55","54","56","110"],answer:1,why:"(20 × 60 + 30 × 50) ÷ 50 = 54. The larger group has more weight."},
      {q:"Two groups of 10 and 20 students each have mean 50. What is the combined mean?",options:["25","50","75","Cannot be found"],answer:1,why:"Their total is 10×50 + 20×50 = 1,500; divide by 30 to get 50. Unequal group sizes can still give the same mean when both group means are equal."},
      {q:"Six scores have mean 12. A score of 22 is removed. What is the mean of the remaining scores?",options:["10","12","14","50"],answer:0,why:"Old total 72; after removing 22, total 50 and count 5. Mean = 50 ÷ 5 = 10."},
      {q:"Replacing one of 8 values raises the mean by 2. How much greater is the incoming value than the outgoing value, if nothing else changes?",options:["2","4","8","16"],answer:3,why:"The count remains 8; the total rises by 8 × 2 = 16, exactly the incoming minus outgoing value."},
      {q:"In that replacement, can the outgoing value be determined from the mean increase and count alone?",options:["Yes, it must be 16","Yes, it must be 2","No, only the difference is known","No replacement is possible"],answer:2,why:"Only the difference is fixed: 20→36 and 25→41 both raise the total by 16. More information is needed to identify the values."}
    ],
    misconceptions:["Assuming the simple mean of group means always gives the combined mean. Equal group sizes guarantee it; unequal sizes can coincidentally work, such as when the group means are equal.","A new mean is not the new person's value; subtract the old total from the new total.","Average speed for equal-distance journeys is not generally the simple mean of the two speeds."],
    memory:"Mean × count restores the total. Combine totals, then divide by the combined count.",
    examLens:"WBPSC Clerkship 2023 Part I lists average: https://psc.wb.gov.in/Download?param1=An_20231204154303_Clerkship.pdf&param2=advertisement (scheme appendix). This historical source does not establish later-cycle applicability or question frequency. Examples and checks are original, not past questions.",
    recap:["Mean = total ÷ count; total = mean × count.","For a new member, subtract the old total from the new total.","Weight group means by their group sizes.","Next: compare the mean with median and mode."]
  },
  "mathematics/average-data/median-mode-basic-statistics-2": {
    key:"mathematics/average-data/median-mode-basic-statistics-2",
    objectives:["Find the median after sorting odd or even numbers of values.","Identify the mode and recognise ties.","Compare mean, median and mode, and calculate the range."],
    whyItMatters:"A single unusually large value can pull a mean upward. Median and mode offer different views of the same information, useful when reading a set of marks or prices.",
    foundation:"Start with the preceding lesson's mean. A data set is a collection of values; frequency is how many times a value appears. For the numerical summaries here, the set must contain at least one value. Sort means arrange values from smallest to largest.",
    steps:[
      {h:"1 · Put values in order",body:"For 9, 3, 7, 5, 5, sort to 3, 5, 5, 7, 9. The median is the middle value, 5. Sorting is essential: the middle of the original list may be different."},
      {h:"2 · Even number of values",body:"For 2, 4, 6, 10, the two middle values are 4 and 6. Their mean is (4 + 6) ÷ 2 = 5, the median. An even-sized set has two central positions, not one."},
      {h:"3 · Most frequent and spread",body:"The mode is the value occurring most often: 3, 5, 5, 7, 9 has mode 5. If two values tie for the highest frequency, both can be called modes. If distinct values all occur equally often, conventions vary: some say no mode, others list all tied values. There is no unique mode; state the convention if needed. Range = largest − smallest = 9 − 3 = 6."},
      {h:"4 · Compare summaries",body:"For 2, 3, 4, 5, 36, the median is 4 but the mean is 50 ÷ 5 = 10. The large value pulls the mean upward. Neither measure is automatically wrong: they describe different features. Inspect the data before choosing a summary."}
    ],
    visual:{title:"One set, four descriptions: 3, 5, 5, 7, 9",head:["Measure","Question","Result"],rows:[["Mean","Equal share of 29 among 5","5.8"],["Median","Middle of sorted values","5"],["Mode","Most frequent value","5"],["Range","Largest minus smallest","6"]],note:"Mean uses every value; median uses position; mode uses frequency."},
    examples:[
      {title:"Easy · Odd count",steps:["Values 9, 3, 7, 5, 5.","Sort: 3, 5, 5, 7, 9.","The third value is the median: 5."],answer:"5"},
      {title:"Medium · Even count",steps:["Values 10, 2, 6, 4.","Sort: 2, 4, 6, 10; middle values are 4 and 6.","Median = (4 + 6) ÷ 2 = 5."],answer:"5"},
      {title:"Apply · An extreme value",steps:["Values 2, 3, 4, 5, 36 are already sorted.","Median is 4. Total is 50, so mean is 10.","The 36 raises the mean; range = 36 − 2 = 34."],answer:"Median 4; mean 10; range 34"}
    ],
    checks:[
      {q:"What is the median of 8, 2, 6?",options:["2","6","8","16"],answer:1,why:"Sort to 2, 6, 8; the middle value is 6."},
      {q:"What is the median of 2, 4, 6, 10?",options:["4","5","6","5.5"],answer:1,why:"The middle pair is 4 and 6; their mean is 5."},
      {q:"What is the mode of 1, 2, 2, 3, 3, 3?",options:["1","2","3","No mode"],answer:2,why:"3 occurs three times, more often than any other value."},
      {q:"In 1, 1, 2, 2, 3, which values tie for the highest frequency?",options:["1 only","2 only","1 and 2","3 only"],answer:2,why:"Both 1 and 2 occur twice, while 3 occurs once; 1 and 2 are tied modes."},
      {q:"What is the median of −3, 8, −1 and 2?",options:["−2","0.5","2","3.5"],answer:1,why:"Sort: −3, −1, 2, 8. The middle pair is −1 and 2, so the median is (−1 + 2)/2 = 0.5."}
    ],
    misconceptions:["Do not take the middle before sorting.","For an even count, average the two middle values, not the two endpoints.","Mode is the most frequent value, not its frequency; a set can have multiple modes."],
    memory:"Mean shares; median is middle; mode is most frequent; range is the gap from smallest to largest.",
    examLens:"Original practice only. Historical WBPSC Clerkship 2023 names average, not median, mode or range separately. Verify the official syllabus for your exam and cycle.",
    recap:["Sort first to locate the median.","Even count: average the middle pair.","Mode depends on frequency; range is maximum minus minimum.","Return to average for the mean; use all three summaries when interpreting data."]
  },
  "mathematics/average-data/data-interpretation-tables-bars-pies-3": {
    key:"mathematics/average-data/data-interpretation-tables-bars-pies-3",
    objectives:["Read units, labels and totals before calculating from a table or chart.","Find differences, shares and percentage changes using the correct base.","Translate pie-chart angles into fractions and quantities.","Read plotted points on a line graph without inventing unstated values."],
    whyItMatters:"A chart compresses many numbers into a small space. Reading its labels correctly is as important as arithmetic when comparing sales, attendance or survey results.",
    foundation:"You need fractions, percentage and average. A pie chart represents a whole as 360 degrees; its sectors show portions of the same whole. A bar's height or length is read using the labelled scale.",
    steps:[
      {h:"1 · Read the question and units",body:"Before calculating, identify the row or bar, the unit and the period. If a bar scale says each division is 10 students, a height of 4 divisions means 40 students, not 4. A truncated axis can exaggerate visual differences; use the labelled values."},
      {h:"2 · Difference is not percentage change",body:"A count rising from 40 to 50 increases by 10. Percentage increase uses the original 40 as base: 10 ÷ 40 × 100 = 25%. A zero original value makes this ordinary percentage-change calculation undefined; do not divide by zero. The percentage share of 50 in a total of 200 is instead 50 ÷ 200 × 100 = 25%. Same numerical answer here, different bases and questions."},
      {h:"3 · From pie angle to share",body:"A 90° sector is 90/360 = 1/4 of the whole. If the entire chart represents 200 people, the sector represents 200 × 1/4 = 50 people. Conversely, a 30% share has angle 30/100 × 360° = 108°. This assumes the full pie represents the stated total."},
      {h:"4 · Check what can be concluded",body:"A table of numbers can give totals and differences; a pie gives proportions of its own total. Sector shares can be compared as proportions even if the totals differ; compare actual sector quantities across two pies only when their totals are known. Check that your calculated parts add to the stated whole where appropriate."},
      {h:"5 · Read a line graph without guessing",body:"Suppose the horizontal axis shows years 2021, 2022 and 2023, while the vertical axis shows books sold, with each division representing 10 books. Plotted points are at 2, 3 and 5 divisions respectively, so the values are 20, 30 and 50 books. The increase from 2021 to 2023 is 50 − 20 = 30 books; relative to the 2021 base, it is 30 ÷ 20 × 100 = 150%. Read both axis labels and scale, including where the vertical axis starts. A line joining points does not by itself establish exact intermediate observations, values outside the displayed range, or the cause of a change."}
    ],
    visual:{title:"A small attendance table",head:["Day","Attendance count","Share of 200 attendance entries"],rows:[["Monday","40","20%"],["Tuesday","50","25%"],["Wednesday","60","30%"],["Thursday","50","25%"],["Total","200","100%"]],note:"The 200 is a sum of daily attendance entries, not necessarily 200 different people: the same student can attend on multiple days. Tuesday exceeds Monday by 10, or 25% of Monday’s 40; its share of all entries is also 25%, by coincidence."},
    examples:[
      {title:"Easy · Difference",steps:["Monday has 40 students and Tuesday 50.","Subtract 40 from 50.","Difference = 10 students."],answer:"10 students"},
      {title:"Medium · Percentage increase",steps:["Attendance rises from 40 to 50.","Increase = 50 − 40 = 10. Base = original 40.","Increase percentage = 10 ÷ 40 × 100 = 25%."],answer:"25% increase"},
      {title:"Apply · Pie sector",steps:["A pie chart represents 200 people. A sector is 90°.","Sector fraction = 90/360 = 1/4.","People in sector = 200 × 1/4 = 50."],answer:"50 people"},
      {title:"Apply · Line graph points",steps:["A line graph shows annual book sales of 20, 30 and 50 in 2021, 2022 and 2023 respectively.","Read 2021 = 20 and 2023 = 50 from the labelled axes.","Absolute increase = 50 − 20 = 30; relative to 2021 it is 30/20 × 100 = 150%.","The shown points do not by themselves tell us why sales changed."],answer:"30 books; 150% increase from 2021"}
    ],
    checks:[
      {q:"A bar spans 4 divisions, each representing 10 students. What value does it show?",options:["4","10","40","400"],answer:2,why:"4 divisions × 10 students per division = 40 students."},
      {q:"A count rises from 40 to 50. What is its percentage increase?",options:["10%","20%","25%","50%"],answer:2,why:"Increase 10 ÷ original 40 × 100 = 25%."},
      {q:"What fraction of a full pie is a 90° sector?",options:["1/2","1/3","1/4","1/5"],answer:2,why:"90 ÷ 360 = 1/4 of the whole."},
      {q:"A count rises from 0 to 10. What is the ordinary percentage increase from the original count?",options:["10%","100%","1,000%","Undefined"],answer:3,why:"The original base is zero, so (10 − 0) ÷ 0 is undefined. The absolute increase is 10."},
      {q:"A graph has plotted sales of 20 books in 2021 and 50 books in 2023. What is the absolute increase?",options:["20 books","30 books","50 books","150 books"],answer:1,why:"Read both plotted values, then subtract: 50 − 20 = 30 books."},
      {q:"For the same graph, sales rose from 20 to 50. What is the percentage increase relative to 2021?",options:["30%","60%","150%","250%"],answer:2,why:"The increase is 30 and the 2021 base is 20. 30 ÷ 20 × 100 = 150%."},
      {q:"A line graph joins annual plotted values, but no other information is supplied. What can you safely conclude about the reason for the change?",options:["The graph alone proves the cause","The cause cannot be determined from these plotted values alone","Every value between the points was observed","Sales always rise in the next year"],answer:1,why:"Plotted values show what was recorded, not why; a cause requires additional evidence."},
      {q:"A 50% sector represents 40 people in one pie. A 25% sector represents 50 people in another. Which sector represents more people?",options:["The 50% sector","The 25% sector","They are equal","Cannot tell"],answer:1,why:"Compare the stated counts, not just the percentages: 50 is greater than 40. The pie totals here are 80 and 200 respectively."}
    ],
    misconceptions:["Using the new value as the base for a percentage increase instead of the original value.","Treating bar-chart divisions as units without checking the scale.","Assuming a larger pie-sector share implies a larger count when chart totals are unknown or different. Shares themselves can be compared."],
    memory:"Labels → units → base → calculation → sanity check. For a pie, angle ÷ 360° = share.",
    examLens:"The official WBCS 2025 scheme lists Class X-level data interpretation including charts, graphs and tables in Preliminary General Studies Paper II: https://psc.wb.gov.in/Download?param1=20250425162408_S_S_WBCS2025.pdf&param2=advertisement (page 1). This historical source does not verify every application, question frequency or later-cycle applicability. Illustrative data and questions here are original, not official statistics or past questions.",
    recap:["Read the title, units, scale and time period.","Difference is an absolute change; ordinary percentage change uses a nonzero starting value as its base.","A sector's share is its angle divided by 360°.","For a line graph, read labelled plotted values and scales; do not infer a cause from the graph alone.","Next: probability uses fractions to describe chance."]
  }
};
