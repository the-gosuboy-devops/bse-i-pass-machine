import type { Explainer } from "./explainers";

/** Full explainers for lessons that had none. */
export const FULL: Record<number, Explainer> = {
  1: {
    plain:
      "This site teaches the whole Term 1 Statistics 1 syllabus in plain words. Each lesson has the idea, a picture to hold on to, a worked example, the usual mistake, a quick self-check, and what to do in the exam. Then you practise.",
    picture: "Like a driving lesson: first you see how the car works, then you drive with someone beside you, then you drive alone. Here: read, try the example, then answer the questions.",
    example: {
      title: "How to use one lesson",
      steps: [
        "Read **In plain words** and **Picture it**. Do not skip them, they are the idea.",
        "Cover the steps of the **worked example** and try it yourself, then compare.",
        "Open the **Quick self-check**. If you get it wrong, read the lesson again.",
        "Do the practice questions. Wrong ones show up in **Where am I weak?**",
        "Before the exam, take a **timed mock** and read the **last-night card**.",
      ],
    },
    slip: "Reading without trying. Statistics is learned by doing the example yourself, not by watching it.",
    check: { q: "What do you do after reading a lesson?", a: "Try the worked example yourself, open the self-check, then do the practice questions." },
    exam: "Answers are ranges, so a rough answer is enough. Name the type of question first, then use the fixed recipe.",
  },
  24: {
    plain: "You almost never measure everyone. You measure a sample and use its average to guess the true average. A different sample gives a slightly different average. The standard error says how much those averages wobble.",
    picture: "Ask 5 friends their height and average it, then ask 5 others. The two averages differ a little. Ask 500 people each time and they will be much closer. Bigger sample, calmer average.",
    example: { title: "Chance the sample average beats 53", steps: ["Population mean 50, SD 12. You sample n = 36.", "SE = 12 / √36 = **2**.", "z = (53 − 50) / 2 = **1.5**.", "P(Z > 1.5) = 1 − 0.9332 = **0.0668**."] },
    slip: "Using the SD (12) where the SE (2) belongs. The average wobbles less than one value.",
    check: { q: "σ = 10, n = 25. What is the standard error?", a: "10 / √25 = **2**." },
    exam: "For an average of n values use SE = σ/√n. For a proportion use √(p(1−p)/n). To halve the SE, take four times the sample.",
  },
  25: {
    plain: "Inference means using a sample to say something about the whole population. Two tools: an interval (a range likely to hold the truth) and a test (is the claim believable?).",
    picture: "An interval is a net. A test is a court case where H0 is innocent until the data say otherwise.",
    example: { title: "Test a proportion", steps: ["H0: p ≤ 0.5, Ha: p > 0.5. Sample n = 100, p̂ = 0.58.", "SE uses p0: √(0.5 × 0.5 / 100) = **0.05**.", "z = (0.58 − 0.5) / 0.05 = **1.6**.", "One-sided p = **0.0548**, which is above 0.05, so **do not reject H0**."] },
    slip: "Using p̂ instead of p0 in the standard error of a test, and writing 'accept H0'.",
    check: { q: "What is a Type I error?", a: "Rejecting H0 when H0 is actually true. Its probability is α." },
    exam: "Write H0 and Ha first, with the claim in Ha. Compute the statistic, compare to the cut-off or p-value, say 'reject' or 'do not reject'.",
  },
  26: {
    plain: "Correlation r says how tightly two numbers move together, from −1 to +1. In regression we also ask: is the slope real or just luck? The t test on the slope answers that.",
    picture: "Dots almost on a line: r near 1. Dots in a cloud: r near 0. The t test asks whether the line's tilt is bigger than random wobble.",
    example: { title: "Is the slope real?", steps: ["Data: n = 10, Sxy = 2840, Sxx = 568, Syy = 15730, b1 = 5, s = 13.83.", "r = 2840 / √(568 × 15730) = **0.950**.", "SE(b1) = 13.83 / √568 = **0.580**.", "t = 5 / 0.580 = **8.62** with 8 df. Critical value 2.306, so the slope is **significant**."] },
    slip: "Confusing r with R². R² = r², and r carries the sign of the slope.",
    check: { q: "In simple regression t = 3. What is F?", a: "F = t² = **9**." },
    exam: "Big |t| (above about 2) means a real slope. In simple regression F = t². Strong correlation does not prove cause.",
  },
  27: {
    plain: "With several x variables you ask two things. Does the model help at all (F test)? Does each variable add something (t test per variable)? Adjusted R² punishes junk variables.",
    picture: "A football team. F asks whether the team beats chance. Each t asks whether a particular player earns their place.",
    example: { title: "Read the table", steps: ["n = 31, k = 4, SST = 760, MSR = 125.", "SSR = 125 × 4 = 500, SSE = 260, MSE = 260 / 26 = **10**.", "F = 125 / 10 = **12.5**, a useful model.", "A coefficient 12 with SE 8 gives t = **1.5**, below 2.056, so that variable is **not significant**."] },
    slip: "Thinking a significant F means every variable is significant. Check each t.",
    check: { q: "Coefficient 6, standard error 2. What is t?", a: "t = 6 / 2 = **3**. Above about 2, so significant." },
    exam: "df for error = n − k − 1. R² never falls when you add a variable, adjusted R² can. High R² with tiny t values points to multicollinearity.",
  },
  28: {
    plain: "A dummy variable turns a category into 0 or 1 so a regression can use it. Its coefficient is the gap between that category and the baseline, with the other variables held fixed.",
    picture: "A switch. Switch off (0) is the baseline brand. Switch on (1) adds the coefficient to the price.",
    example: { title: "Laptop price", steps: ["price = 20 + 0.5 × size + 8 × Lenovo (Dell is the baseline).", "Dell: 20 + 0.5 × size.", "Lenovo: 28 + 0.5 × size.", "At the same size a Lenovo costs **8 more**."] },
    slip: "Using one dummy per category. With m categories you need m − 1.",
    check: { q: "A variable has 5 categories. How many dummies?", a: "**4.** One category is the baseline." },
    exam: "Read a dummy coefficient as 'compared with the baseline, holding the others fixed'. An interaction term changes the slope for that group.",
  },
};

/** Self-check and exam line added to existing explainers. */
export const EXTRA: Record<number, Pick<Explainer, "check" | "exam">> = {
  16: {
    check: { q: "Customer rating Low / Medium / High. Which scale?", a: "**Ordinal.** The labels have an order, but the gap between Low and Medium is not a fixed amount." },
    exam: "Ask two questions. Is there an order? Is zero a real 'none'? Labels only: nominal. Order: ordinal. Fixed units, arbitrary zero (°C, year): interval. Real zero (sales, age, weight): ratio.",
  },
  17: {
    check: { q: "Which chart shows the share of customers by city?", a: "A **bar chart** (categories, bars do not touch). A histogram is for numbers, bars touch. Relative frequency = count / n." },
    exam: "Category: bar chart. Numbers spread over a range: histogram. Two numbers against each other: scatter plot. Many snapshots of one thing over time: time series.",
  },
  14: {
    check: { q: "Data 3, 5, 5, 9, 100. Which centre is best?", a: "**Median = 5.** The mean is 122/5 = 24.4, dragged up by 100. With an outlier or a skewed shape, use the median." },
    exam: "Outlier or skew: median. Groups of different sizes: weighted mean = Σ(w·x) / Σw. Even count: average the two middle values. Two values tied for most common: bimodal.",
  },
  15: {
    check: { q: "n = 11. Where is Q1?", a: "L = 0.25 × (11 + 1) = 3, so Q1 is the **3rd value** in sorted order." },
    exam: "Sort first. Location L = (p/100)(n+1). If L is not whole, interpolate between the two neighbours. Fences: Q1 − 1.5·IQR and Q3 + 1.5·IQR. A point is an outlier only if it is beyond a fence.",
  },
  12: {
    check: { q: "Data 4, 6, 8. Sample variance and SD?", a: "Mean 6. Squared gaps 4, 0, 4 add to 8. Divide by n−1 = 2: **s² = 4**, so **s = 2**." },
    exam: "Sample: divide by n−1 (Excel VAR.S, STDEV.S). Variance is in squared units, SD in original units. To compare spread across different units or levels, use CV = s / mean × 100.",
  },
  13: {
    check: { q: "x = 70, mean 60, s = 5. What is z?", a: "z = (70 − 60) / 5 = **2**. Two SDs above the mean." },
    exam: "z = (x − mean) / s. After standardising, mean is 0 and SD is 1. |z| above 3 is an outlier. Given z and asked for x: x = mean + z·s.",
  },

  2: {
    check: { q: "Emails arrive at 5 per hour. Which machine for 'chance of none in 30 minutes'?", a: "**Poisson** (count in a window). Rescale: λ = 5 × 0.5 = 2.5." },
    exam: "Spend the first 20 seconds naming the machine: count per window is Poisson, n yes/no tries is binomial, bell curve is normal, wait time is exponential, equal chance over a range is uniform.",
  },
  3: {
    check: { q: "X is 0 or 10 with chances 0.8 and 0.2. What is E[X]?", a: "0(0.8) + 10(0.2) = **2**." },
    exam: "First check the chances add to 1. E[X] = Σ x·f(x). Variance = Σ (x − E[X])²·f(x). If a fee is paid, subtract it for profit.",
  },
  4: {
    check: { q: "n = 5, p = 0.5. What is P(exactly 1)?", a: "C(5,1) × 0.5 × 0.5⁴ = 5/32 = **0.156**." },
    exam: "Fixed n, yes/no, same p, independent: binomial. 'At least one' is 1 − P(0). Mean = np, variance = np(1−p).",
  },
  5: {
    check: { q: "3 calls per hour. P(no calls in 20 minutes)?", a: "λ = 3 × 1/3 = 1. P(0) = e⁻¹ = **0.368**." },
    exam: "Always rescale λ to the window in the question first. P(0) = e^(−λ). Mean and variance are both λ.",
  },
  6: {
    check: { q: "X ~ N(100, 10²). P(X > 120)?", a: "z = (120 − 100)/10 = 2. P(Z > 2) = 1 − 0.9772 = **0.0228**." },
    exam: "Standardise, then use the table. Right tail = 1 − table value. Empirical rule: 68% within 1 SD, 95% within 2, 99.7% within 3.",
  },
  7: {
    check: { q: "Waiting time is exponential with mean 4 minutes. P(wait > 8)?", a: "λ = 1/4. P(X > 8) = e^(−0.25 × 8) = e⁻² = **0.135**." },
    exam: "Uniform: probability = length of your interval / total length. Exponential: P(X > x) = e^(−λx) with λ = 1/mean. Exponential has no memory.",
  },
  8: {
    check: { q: "E[X] = 10, Var(X) = 4, Y = 2X + 1. Find E[Y] and Var(Y).", a: "E[Y] = 2(10) + 1 = **21**. Var(Y) = 2² × 4 = **16**. The +1 does not change spread." },
    exam: "Mean follows the formula directly. Variance: multiply by the square of the coefficient, drop the constant. For independent X and Y, Var(X − Y) = Var(X) + Var(Y).",
  },
  9: {
    check: { q: "60% in asset X (mean 10%) and 40% in Y (mean 5%). Portfolio mean?", a: "0.6(10) + 0.4(5) = **8%**." },
    exam: "Portfolio mean is the weighted average. Variance includes 2·w1·w2·Cov. Negative correlation lowers risk.",
  },
  10: {
    check: { q: "P(B) = 0.5 and P(A and B) = 0.2. P(A | B)?", a: "0.2 / 0.5 = **0.4**." },
    exam: "P(A|B) = P(A∩B)/P(B). For Bayes, build the two joint chances, add them for the total, then divide. Independent means P(A|B) = P(A).",
  },
  11: {
    check: { q: "A and B exclusive, P(A) = 0.3, P(B) = 0.5. P(A or B)?", a: "Exclusive, so no overlap to subtract: **0.8**." },
    exam: "Union = P(A) + P(B) − P(A∩B). Exclusive: overlap is 0. Independent: overlap is P(A)×P(B). A probability above 1 means you forgot the subtraction.",
  },
  18: {
    check: { q: "X is continuous. What is P(X = 5)?", a: "**0.** Only intervals carry probability." },
    exam: "Continuous: P(X < a) and P(X ≤ a) are equal. Discrete: they can differ. For a discrete CDF, P(X > a) = 1 − F(a).",
  },
  19: {
    check: { q: "n = 50, p = 0.4. Can you use the normal approximation? Mean and SD?", a: "np = 20 and nq = 30 are both at least 5, so yes. Mean **20**, SD √12 = **3.46**." },
    exam: "Check np and nq are at least 5. Use mean np and SD √(npq). Apply the 0.5 correction: 'at most k' becomes k + 0.5, 'at least k' becomes k − 0.5.",
  },
  20: {
    check: { q: "Sxy = 30, Sxx = 10, x̄ = 2, ȳ = 9. Find b1 and b0.", a: "b1 = 30/10 = **3**. b0 = 9 − 3(2) = **3**." },
    exam: "b1 = Sxy/Sxx, b0 = ȳ − b1·x̄, R² = Sxy²/(Sxx·Syy). Error df is n − 2.",
  },
  21: {
    check: { q: "n = 20, k = 3, SSE = 160. What is MSE?", a: "df error = 20 − 3 − 1 = 16. MSE = 160/16 = **10**." },
    exam: "Fill blanks with: SST = SSR + SSE, MSR = SSR/k, MSE = SSE/(n−k−1), R² = SSR/SST, Multiple R = √R².",
  },
  22: {
    check: { q: "Why is a 99% interval wider than a 95% one?", a: "To be more sure of catching the truth you need a bigger cushion, so a bigger critical value." },
    exam: "Margin = critical value × standard error. Mean with s: use t. Proportion: use z. Sample size: round up.",
  },
  23: {
    check: { q: "Claim: the average is below 50. What are H0 and Ha?", a: "Ha: μ < 50 (the claim). H0: μ ≥ 50." },
    exam: "Claim goes in Ha. Mean: t = (x̄−μ0)/(s/√n). Variance: χ² = (n−1)s²/σ0². Say 'reject' or 'do not reject', never 'accept'.",
  },
};
