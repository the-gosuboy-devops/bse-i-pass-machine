export type Explainer = {
  plain: string; // the idea in everyday words
  picture: string; // an analogy to hold on to
  example: { title: string; steps: string[] };
  slip: string; // the usual mistake
  check?: { q: string; a: string }; // quick self-check
  exam?: string; // what to do in the exam
};

const BASE: Record<number, Explainer> = {
  2: {
    plain:
      "Every exam question is a short story hiding one of a few shapes. Your only job in the first 20 seconds is to name the shape. Once it has a name, the method is fixed.",
    picture:
      "Like a doctor reading symptoms: 'counts per hour' points to Poisson, 'n tries, each yes/no' points to Binomial, 'bell curve with mean and SD' points to Normal.",
    example: {
      title: "Name the machine",
      steps: [
        "Story: 'A shop gets 6 calls an hour. Chance of no calls in 10 minutes?'",
        "Clue: a **count per time window** and no fixed number of tries. That is **Poisson**.",
        "Story: 'Each of 5 customers buys with chance 0.3. Chance exactly 2 buy?'",
        "Clue: **fixed n = 5**, each yes/no, same p. That is **Binomial**.",
        "Story: 'Scores are bell shaped, mean 60, SD 10. Chance above 75?'",
        "Clue: **mean and SD of a bell curve**. That is **Normal**, so standardise.",
      ],
    },
    slip: "Do not start calculating before naming the shape. A right method on the wrong shape scores zero.",
  },
  3: {
    plain:
      "Expected value is the average result if you could repeat the same game thousands of times. Multiply each outcome by how likely it is, then add.",
    picture:
      "Imagine playing the game 1,000 times and averaging your winnings per game. That average is E[X]. It is a long-run average, not what happens in one play.",
    example: {
      title: "Is this game worth playing?",
      steps: [
        "You pay ₹10. You win ₹50 with chance 0.1, ₹5 with chance 0.3, and ₹0 with chance 0.6.",
        "E[X] = 50(0.1) + 5(0.3) + 0(0.6) = 5 + 1.5 + 0 = **₹6.5**.",
        "Net per play = 6.5 − 10 = **−₹3.5**. On average you lose ₹3.5 each time.",
        "Variance: (50−6.5)²(0.1) + (5−6.5)²(0.3) + (0−6.5)²(0.6) = 189.225 + 0.675 + 25.35 = **215.25**.",
        "SD = √215.25 ≈ **14.67**. Big spread, because one big prize dominates.",
      ],
    },
    slip: "Forgetting to subtract the entry fee. E[X] is the average prize, not the average profit.",
  },
  4: {
    plain:
      "Binomial counts successes in a fixed number of tries, when every try is yes/no and has the same chance p. You are counting how many yeses.",
    picture: "Flip a bent coin n times and count heads. The only question is how many heads, from 0 to n.",
    example: {
      title: "5 customers, each buys with chance 0.3",
      steps: [
        "n = 5, p = 0.3, q = 0.7.",
        "Exactly 2 buy: C(5,2)(0.3)²(0.7)³ = 10 × 0.09 × 0.343 = **0.3087**.",
        "At least 1 buys: easier by complement. 1 − P(none) = 1 − 0.7⁵ = 1 − 0.16807 = **0.8319**.",
        "Mean = np = 5(0.3) = **1.5**. SD = √(npq) = √(5 × 0.3 × 0.7) = √1.05 ≈ **1.025**.",
      ],
    },
    slip: "'At least one' is a trap. Do not add up many terms. Use 1 − P(zero).",
  },
  5: {
    plain:
      "Poisson counts how many times something happens in a window of time or space, when events arrive at a steady average rate and independently.",
    picture: "Calls to a help desk. You know the average per hour, and you want the chance of 0, 1, 2 calls in some window.",
    example: {
      title: "6 calls per hour",
      steps: [
        "Rate is 6 per hour. First **rescale λ to the window asked**.",
        "Window 10 minutes: λ = 6 × (10/60) = **1**. P(0 calls) = e⁻¹ = **0.3679**.",
        "Window 30 minutes: λ = 6 × 0.5 = **3**. P(exactly 2) = e⁻³ × 3² / 2! = 0.0498 × 4.5 = **0.2240**.",
        "A Poisson has mean λ and variance λ. Here mean = variance = 3.",
      ],
    },
    slip: "Using λ = 6 for a 10-minute window. Always rescale λ to the window in the question.",
  },
  6: {
    plain:
      "Normal questions all reduce to one move: convert x into a z-score (how many SDs from the mean), then read the standard normal table.",
    picture: "A ruler change. z re-measures any bell curve in units of its own SD, so one table serves every problem.",
    example: {
      title: "Scores: mean 60, SD 10",
      steps: [
        "P(X > 75): z = (75 − 60)/10 = **1.5**. Table gives P(Z ≤ 1.5) = 0.9332.",
        "Right tail = 1 − 0.9332 = **0.0668**.",
        "P(50 < X < 70): z goes from −1 to +1. 0.8413 − 0.1587 = **0.6826** (the familiar 68%).",
        "Always sketch the bell and shade the region before reading the table.",
      ],
    },
    slip: "Reading the table for 'greater than' without flipping. The table gives the area to the LEFT.",
  },
  7: {
    plain:
      "Uniform means every value in a range is equally likely, so probability is just length. Exponential is the waiting time until the next event, with a mean wait.",
    picture: "Uniform: a bus that arrives at a random moment in a 20-minute gap. Exponential: waiting for the next call, with no memory of how long you already waited.",
    example: {
      title: "Two quick ones",
      steps: [
        "Uniform on 0 to 20 minutes. P(wait > 15) = (20 − 15)/20 = **0.25**.",
        "Exponential with mean 5 minutes, so λ = 1/5 = 0.2. P(wait > 10) = e^(−0.2×10) = e⁻² = **0.1353**.",
        "Memoryless: if you already waited 10 minutes, P(wait 10 more) is still e⁻² = 0.1353.",
      ],
    },
    slip: "Using the mean as λ. For exponential, λ = 1 / mean.",
  },
  8: {
    plain:
      "Changing units or adding a constant moves the average the same way, but only scaling changes the spread. Adding independent things adds their variances.",
    picture: "Convert ₹ to cents: everything multiplies. Add a fixed fee: everything shifts but spread does not change.",
    example: {
      title: "Y = 3X + 10, with E[X] = 50 and Var(X) = 16",
      steps: [
        "E[Y] = 3(50) + 10 = **160**. Both the scale and the shift apply.",
        "Var(Y) = 3² × 16 = **144**. The +10 does not touch variance. SD(Y) = **12**.",
        "Two independent copies, X₁ + X₂: mean = 50 + 50 = **100**, variance = 16 + 16 = **32**.",
        "Even for X₁ − X₂ the variance is **32**. Variances add, they never subtract.",
      ],
    },
    slip: "Multiplying SD by a² instead of a. Variance gets a², SD gets |a|.",
  },
  9: {
    plain:
      "Mixing two risky assets can lower risk, because their ups and downs partly cancel. The lower the correlation, the bigger the effect.",
    picture: "An umbrella seller and an ice-cream seller. Rain hurts one and helps the other, so together the income is steadier.",
    example: {
      title: "50/50 mix, σ_X = 10%, σ_Y = 20%",
      steps: [
        "Uncorrelated (ρ = 0): Var = 0.5²(100) + 0.5²(400) = 25 + 100 = **125**, SD ≈ **11.18%**.",
        "Compare the plain average of the two SDs: 15%. The mix is less risky.",
        "If ρ = 0.5: Cov = 0.5 × 10 × 20 = 100. Var = 25 + 100 + 2(0.25)(100) = **175**, SD ≈ **13.23%**.",
        "Higher correlation, less cancellation, more risk.",
      ],
    },
    slip: "Averaging the SDs. Combine variances (plus the covariance term), then take the square root.",
  },
  10: {
    plain:
      "Conditional probability asks: given that B happened, how likely is A? Bayes flips it around: given a positive test, how likely is the disease?",
    picture: "Picture 10,000 people. Count how many fit B, then ask what share of those also fit A.",
    example: {
      title: "Rare disease, imperfect test",
      steps: [
        "1% have the disease. Test is positive for 95% of the sick and for 5% of the healthy.",
        "P(disease and positive) = 0.01 × 0.95 = **0.0095**.",
        "P(healthy and positive) = 0.99 × 0.05 = **0.0495**.",
        "P(positive) = 0.0095 + 0.0495 = **0.059**.",
        "P(disease | positive) = 0.0095 / 0.059 ≈ **0.161**. Only about 16%, because healthy people are so many.",
      ],
    },
    slip: "Answering 95%. That is P(positive | disease), not P(disease | positive).",
  },
  11: {
    plain:
      "Four rules cover almost everything: complement (not A), union (A or B), exclusive (cannot both happen), independent (one does not affect the other).",
    picture: "Venn circles. Union adds the circles but subtracts the overlap you counted twice.",
    example: {
      title: "P(A) = 0.5, P(B) = 0.4, P(A and B) = 0.2",
      steps: [
        "Complement: P(not A) = 1 − 0.5 = **0.5**.",
        "Union: P(A or B) = 0.5 + 0.4 − 0.2 = **0.7**.",
        "Independent? Check 0.5 × 0.4 = 0.2, which equals P(A and B). **Yes, independent.**",
        "Exclusive? Overlap is 0.2, not 0, so **no**.",
      ],
    },
    slip: "Mixing up exclusive and independent. Exclusive events with positive chances are never independent.",
  },
  12: {
    plain:
      "Variance, SD and CV all say how spread out data is. SD is in the original units. CV divides by the mean, so you can compare spread across different scales.",
    picture: "Two archers. SD tells you how far arrows land from the average spot. CV tells you that spread relative to how far away the target is.",
    example: {
      title: "Data: 4, 8, 6, 5, 12",
      steps: [
        "Mean = 35/5 = **7**.",
        "Deviations: −3, 1, −1, −2, 5. Squared: 9, 1, 1, 4, 25. Sum = **40**.",
        "Sample variance = 40 / (n − 1) = 40/4 = **10**. SD = √10 ≈ **3.16**.",
        "CV = 3.16 / 7 × 100 ≈ **45.2%**.",
      ],
    },
    slip: "Dividing by n instead of n − 1 for a sample.",
  },
  13: {
    plain: "A z-score says how many SDs a value sits from the mean. Beyond ±3 is rare enough to call an outlier.",
    picture: "A thermometer for unusualness. 0 is typical, ±1 is normal, ±2 is notable, beyond ±3 is rare.",
    example: {
      title: "Mean 70, SD 6",
      steps: [
        "Score 82: z = (82 − 70)/6 = **2.0**. High, but not an outlier.",
        "Score 90: z = (90 − 70)/6 = **3.33**. |z| > 3, so **outlier**.",
        "Score 61: z = (61 − 70)/6 = **−1.5**. Below average by 1.5 SDs.",
      ],
    },
    slip: "Dropping the sign. A negative z is below the mean and still matters.",
  },
  14: {
    plain:
      "Mean is the balance point and is dragged by extremes. Median is the middle value and ignores extremes. Mode is the most common value.",
    picture: "Mean is a seesaw balance. One huge value far out pulls it a long way. Median just counts heads from each end.",
    example: {
      title: "Data: 3, 4, 5, 6, 102",
      steps: [
        "Mean = (3 + 4 + 5 + 6 + 102)/5 = 120/5 = **24**.",
        "Median: sorted already, middle of 5 values is the 3rd = **5**.",
        "The outlier 102 drags the mean to 24 but leaves the median at 5. With skewed data, report the **median**.",
        "Mode example: 2, 3, 3, 5 has mode **3**.",
      ],
    },
    slip: "Forgetting to sort before picking the median.",
  },
  15: {
    plain:
      "A percentile is the value below which a given percent of the data falls. Quartiles are the 25th, 50th and 75th percentiles. IQR is the middle half's width.",
    picture: "Line everyone up by height. The 25th percentile person has 25% of people shorter.",
    example: {
      title: "Data: 12, 15, 18, 21, 24, 30, 33, 40 (n = 8)",
      steps: [
        "Q1 location: L = 0.25 × (8 + 1) = **2.25**. Walk a quarter of the way from the 2nd value (15) to the 3rd (18): 15 + 0.25 × 3 = **15.75**.",
        "Q3 location: L = 0.75 × 9 = **6.75**. From the 6th (30) to the 7th (33): 30 + 0.75 × 3 = **32.25**.",
        "IQR = 32.25 − 15.75 = **16.5**.",
        "Fences: lower = 15.75 − 1.5 × 16.5 = **−9**. Upper = 32.25 + 24.75 = **57**. Nothing here is beyond 57, so no outliers.",
      ],
    },
    slip: "Using n instead of n + 1 in the location formula.",
  },
  16: {
    plain:
      "Scales decide what maths is allowed. Names only: nominal. Names with order: ordinal. Numbers with a fake zero: interval. Numbers with a true zero: ratio.",
    picture: "Ask: can I rank it? Can I subtract? Does zero mean 'none'? Each yes unlocks the next level.",
    example: {
      title: "Classify each",
      steps: [
        "Blood group (A, B, O): names only, **nominal**.",
        "Grade (A, B, C): ordered but gaps unequal, **ordinal**.",
        "Temperature in °C: subtraction makes sense, but 0°C is not 'no heat', **interval**.",
        "Weight in kg or sales in ₹: 0 means none, 20 is twice 10, **ratio**.",
      ],
    },
    slip: "Calling Celsius a ratio scale. The zero is arbitrary, so 20°C is not twice as hot as 10°C.",
  },
  17: {
    plain:
      "Frequency is a count. Relative frequency is the count divided by the total. Percent frequency is that times 100. Then pick a chart that fits the data type.",
    picture: "Tally marks first, then turn tallies into shares of the whole.",
    example: {
      title: "40 customers choose a drink",
      steps: [
        "Tea 10, coffee 18, juice 12. Total = 40.",
        "Relative: 10/40 = **0.25**, 18/40 = **0.45**, 12/40 = **0.30**. They add to 1.",
        "Percent: **25%**, **45%**, **30%**. They add to 100%.",
        "Categories like these suit a **bar chart** or pie chart. Numeric data in ranges suits a **histogram**.",
      ],
    },
    slip: "Using a histogram for categories. Histograms are for numbers grouped in classes.",
  },
  18: {
    plain:
      "PMF gives the probability of an exact value (discrete). PDF gives density, and probability is area (continuous). CDF is 'chance of at most x' for both.",
    picture: "PMF: bars, each bar is a probability. PDF: a smooth curve, only the area under it is probability. CDF: a running total that climbs from 0 to 1.",
    example: {
      title: "X takes 1, 2, 3 with chances 0.2, 0.5, 0.3",
      steps: [
        "PMF values sum to 1: 0.2 + 0.5 + 0.3 = **1**. Good.",
        "CDF: F(1) = 0.2, F(2) = 0.2 + 0.5 = **0.7**, F(3) = **1**.",
        "P(X > 2) = 1 − F(2) = 1 − 0.7 = **0.3**.",
        "For a continuous variable, P(X = a) = **0**, because a single point has no area.",
      ],
    },
    slip: "Treating a PDF height as a probability. Only area counts.",
  },
  19: {
    plain:
      "A binomial with large n looks like a bell curve, so you can use the normal table. Because binomial counts are whole numbers and the normal is smooth, you stretch each integer by 0.5 each way.",
    picture: "Each integer is a bar one unit wide. The bar for 55 covers 54.5 to 55.5. Include a bar, and you include its full width.",
    example: {
      title: "n = 100, p = 0.5",
      steps: [
        "Check np = 50 ≥ 5 and nq = 50 ≥ 5. Normal approximation is fine. μ = 50, σ = √(100 × 0.5 × 0.5) = **5**.",
        "P(X ≤ 55): use 55.5. z = (55.5 − 50)/5 = **1.1**, table gives **0.8643**.",
        "P(X ≥ 60): use 59.5. z = (59.5 − 50)/5 = **1.9**. Right tail = 1 − 0.9713 = **0.0287**.",
      ],
    },
    slip: "Bumping the wrong direction. 'At most 55' goes up to 55.5. 'At least 60' goes down to 59.5.",
  },
  20: {
    plain: "Regression finds the one straight line that sits closest to all the dots. The slope tells you how much y changes per 1 unit of x. R² tells you how much of y's wobble the line explains.",
    picture: "Rolling a ruler across a scatter plot until it hugs the dots. The tilt of the ruler is b1. Where it hits the vertical axis is b0.",
    example: { title: "Sums to a prediction", steps: ["Given Sxy = 2840, Sxx = 568, x̄ = 16, ȳ = 134.", "Slope: b1 = 2840 / 568 = **5**.", "Intercept: b0 = 134 − 5 × 16 = **54**.", "Line: ŷ = 54 + 5x. At x = 20, ŷ = **154**."] },
    slip: "Using n − 1 instead of n − 2 for the error degrees of freedom, and mixing up MSE (variance) with s (its square root).",
  },
  21: {
    plain: "Multiple regression is the same line idea with several x's. In the exam you get an Excel table with blanks. Each blank comes from a short relation: SST = SSR + SSE, MSR = SSR/k, MSE = SSE/(n−k−1), R² = SSR/SST.",
    picture: "A jigsaw with five pieces. Any two known numbers usually unlock the rest, one at a time.",
    example: { title: "Fill the table", steps: ["Given n = 31, k = 4, SST = 760, MSR = 125.", "SSR = 125 × 4 = **500**.", "SSE = 760 − 500 = **260**.", "MSE = 260 / 26 = **10**.", "R² = 500 / 760 = 0.658, Multiple R = **0.811**."] },
    slip: "Forgetting that df for error is n − k − 1, and reporting R² when the question asks for Multiple R (the square root).",
  },
  22: {
    plain: "A confidence interval says: my best guess is the sample value, and the truth is probably within a cushion either side. The cushion is a critical value times the standard error.",
    picture: "Throwing a net instead of a spear. A wider net (higher confidence) catches the truth more often but tells you less.",
    example: { title: "Interval for a mean", steps: ["n = 16, x̄ = 19, s = 5, 95%.", "SE = 5 / 4 = 1.25.", "t* with 15 df = 2.131.", "Margin = 2.131 × 1.25 = **2.66**.", "Interval = 19 ± 2.66 = **(16.34, 21.66)**."] },
    slip: "Using z for a mean when only s is known, and rounding a sample size down instead of up.",
  },
  23: {
    plain: "A hypothesis test is a trial. H0 is 'innocent until proven guilty'. You compute how far the sample is from H0 in standard-error units. If it is too far to be luck, you reject H0.",
    picture: "A court case. You never prove H0 true. You either find enough evidence against it, or you do not.",
    example: { title: "Mean test", steps: ["H0: μ ≤ 16, Ha: μ > 16. n = 40, x̄ = 18, s = 4.", "t = 2 / (4/√40) = **3.16**.", "Critical value 1.685 (5%, one-sided).", "3.16 > 1.685, so **reject H0**."] },
    slip: "Writing 'accept H0', or putting the claim in H0 instead of Ha.",
  },
};

import { EXTRA, FULL } from "./explainers-extra";

export const EXPLAINERS: Record<number, Explainer> = (() => {
  const out: Record<number, Explainer> = { ...BASE };
  for (const [id, f] of Object.entries(FULL)) out[Number(id)] = f;
  for (const [id, x] of Object.entries(EXTRA)) {
    const k = Number(id);
    if (out[k]) out[k] = { ...out[k], ...x };
  }
  return out;
})();
