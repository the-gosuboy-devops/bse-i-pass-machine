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
};
