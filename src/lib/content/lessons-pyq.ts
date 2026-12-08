import type { Question } from "./types";

/* Past-paper-style practice questions. Every answer recomputed by script. */
export const PYQ: Record<number, Question[]> = {
 "4": [
  {
   "id": "p4-1",
   "story": "Each of 8 customers independently buys with probability 0.3.",
   "prompt": "The probability that exactly 3 of them buy is",
   "options": [
    "Between 0 and 0.25",
    "Between 0.25 and 0.5",
    "Between 0.5 and 0.75",
    "Between 0.75 and 0.99"
   ],
   "answer": 1,
   "explain": "Binomial n = 8, p = 0.3. C(8,3) × 0.3³ × 0.7⁵ = 56 × 0.027 × 0.16807 = **0.2541**.",
   "src": "exam"
  },
  {
   "id": "p4-2",
   "story": "A courier delivers on time 90% of the time. 12 deliveries are picked at random.",
   "prompt": "The probability that at least 11 are on time is",
   "options": [
    "Between 0 and 0.25",
    "Between 0.25 and 0.5",
    "Between 0.5 and 0.75",
    "Between 0.75 and 0.99"
   ],
   "answer": 2,
   "explain": "P(11) + P(12) = 12 × 0.9¹¹ × 0.1 + 0.9¹² = 0.3766 + 0.2824 = **0.6590**.",
   "src": "exam"
  },
  {
   "id": "p4-3",
   "story": "In a call campaign each call succeeds with probability 0.25. 6 calls are made.",
   "prompt": "The probability of at least 2 successes is",
   "options": [
    "Between 0 and 0.25",
    "Between 0.25 and 0.5",
    "Between 0.5 and 0.75",
    "Between 0.75 and 0.99"
   ],
   "answer": 1,
   "explain": "Use the complement: 1 − P(0) − P(1) = 1 − 0.1780 − 0.3560 = **0.4661**.",
   "src": "exam"
  },
  {
   "id": "p4-4",
   "story": "A binomial has n = 50 and p = 0.2.",
   "prompt": "Its standard deviation is closest to",
   "options": [
    "1.6",
    "2.83",
    "4",
    "8"
   ],
   "answer": 1,
   "explain": "Variance = np(1−p) = 50 × 0.2 × 0.8 = 8. SD = √8 = **2.83**. (Mean is np = 10.)",
   "src": "exam"
  },
  {
   "id": "p4-5",
   "story": "20% of parcels arrive damaged. 7 parcels are selected at random.",
   "prompt": "The probability that none is damaged is",
   "options": [
    "Between 0 and 0.25",
    "Between 0.25 and 0.5",
    "Between 0.5 and 0.75",
    "Between 0.75 and 0.99"
   ],
   "answer": 0,
   "explain": "0.8⁷ = **0.2097**.",
   "src": "exam"
  },
  {
   "id": "p4-6",
   "story": "20% of last month's orders were late. 10 orders are picked at random.",
   "prompt": "The probability that exactly 8 were on time is",
   "options": [
    "Between 0 and 0.25",
    "Between 0.25 and 0.5",
    "Between 0.5 and 0.75",
    "Between 0.75 and 0.99"
   ],
   "answer": 1,
   "explain": "On time has p = 0.8. C(10,8) × 0.8⁸ × 0.2² = 45 × 0.16777 × 0.04 = **0.3020**.",
   "src": "exam"
  },
  {
   "id": "p4-7",
   "story": "20% of last month's orders were late. 10 orders are picked at random.",
   "prompt": "The probability that at least 7 were on time is",
   "options": [
    "Between 0 and 0.25",
    "Between 0.25 and 0.5",
    "Between 0.5 and 0.75",
    "Between 0.75 and 0.99"
   ],
   "answer": 3,
   "explain": "On time has p = 0.8. P(7)+P(8)+P(9)+P(10) = **0.8791**. Easier here: it is 1 − P(at most 6).",
   "src": "exam"
  },
  {
   "id": "p4-8",
   "story": "15% of passengers exceed their luggage limit. 5 passengers are selected at random.",
   "prompt": "The probability that exactly 2 exceed it is",
   "options": [
    "Between 0 and 0.25",
    "Between 0.25 and 0.5",
    "Between 0.5 and 0.75",
    "Between 0.75 and 0.99"
   ],
   "answer": 0,
   "explain": "C(5,2) × 0.15² × 0.85³ = 10 × 0.0225 × 0.6141 = **0.1382**.",
   "src": "exam"
  }
 ],
 "5": [
  {
   "id": "p5-1",
   "story": "A help desk gets 6 calls per hour (Poisson).",
   "prompt": "The probability of exactly 4 calls in 30 minutes is",
   "options": [
    "Between 0 and 0.1",
    "Between 0.1 and 0.2",
    "Between 0.2 and 0.3",
    "Between 0.3 and 0.99"
   ],
   "answer": 1,
   "explain": "λ = 6 × 0.5 = 3. P(4) = e⁻³ × 3⁴ / 4! = 0.04979 × 81 / 24 = **0.1680**.",
   "src": "exam"
  },
  {
   "id": "p5-2",
   "story": "Cars arrive at a signal at 4 per minute, randomly and independently.",
   "prompt": "The probability of exactly 7 arrivals in a 2-minute interval is",
   "options": [
    "Between 0 and 0.1",
    "Between 0.1 and 0.2",
    "Between 0.2 and 0.3",
    "Between 0.3 and 0.99"
   ],
   "answer": 1,
   "explain": "λ = 4 × 2 = 8. P(7) = e⁻⁸ × 8⁷ / 7! = **0.1396**.",
   "src": "exam"
  },
  {
   "id": "p5-3",
   "story": "Ambulances cross an intersection at 5 per hour.",
   "prompt": "The probability that none passes in a 12-minute interval is",
   "options": [
    "Between 0 and 0.25",
    "Between 0.25 and 0.5",
    "Between 0.5 and 0.75",
    "Between 0.75 and 1"
   ],
   "answer": 1,
   "explain": "12 minutes = 0.2 hour, λ = 1. P(0) = e⁻¹ = **0.3679**.",
   "src": "exam"
  },
  {
   "id": "p5-4",
   "story": "A store sees 8 customers per hour (Poisson).",
   "prompt": "The probability of at most 2 customers in 15 minutes is",
   "options": [
    "Between 0 and 0.25",
    "Between 0.25 and 0.5",
    "Between 0.5 and 0.75",
    "Between 0.75 and 0.99"
   ],
   "answer": 2,
   "explain": "λ = 8 × 0.25 = 2. P(0)+P(1)+P(2) = 0.1353 + 0.2707 + 0.2707 = **0.6767**.",
   "src": "exam"
  },
  {
   "id": "p5-5",
   "story": "Defects occur at 1.5 per 10 metres of fabric.",
   "prompt": "The probability of at least one defect in 20 metres is",
   "options": [
    "Between 0 and 0.25",
    "Between 0.25 and 0.5",
    "Between 0.5 and 0.75",
    "Between 0.75 and 0.9",
    "Between 0.9 and 1"
   ],
   "answer": 4,
   "explain": "λ = 1.5 × 2 = 3. P(at least 1) = 1 − e⁻³ = 1 − 0.0498 = **0.9502**.",
   "src": "exam"
  },
  {
   "id": "p5-6",
   "story": "A café has 2 customer arrivals per minute (Poisson). Staff take a 5-minute break.",
   "prompt": "The probability that exactly 10 customers arrive during the break is closest to",
   "options": [
    "0.05",
    "0.1251",
    "0.25",
    "0.5"
   ],
   "answer": 1,
   "explain": "λ = 2 × 5 = 10. P(10) = e⁻¹⁰ × 10¹⁰ / 10! = **0.1251**.",
   "src": "exam"
  },
  {
   "id": "p5-7",
   "story": "A roadside eatery averages 10 customers per hour.",
   "prompt": "The probability of at most 10 customers in a 30-minute interval is closest to",
   "options": [
    "0.175",
    "0.843",
    "0.986",
    "0.50"
   ],
   "answer": 2,
   "explain": "λ = 10 × 0.5 = 5. P(Y ≤ 10) = sum of P(0) to P(10) = **0.986**. Big cumulative sums are near 1 when the cut-off is far above λ.",
   "src": "exam"
  },
  {
   "id": "p5-8",
   "story": "A call centre gets 6 calls per 15 minutes on average.",
   "prompt": "The chance that a 3-minute break is uninterrupted is closest to",
   "options": [
    "0.05",
    "0.20",
    "0.301",
    "0.41"
   ],
   "answer": 2,
   "explain": "3 minutes = one fifth of 15 minutes, so λ = 6/5 = 1.2. P(0) = e^(−1.2) = **0.301**.",
   "src": "exam"
  },
  {
   "id": "p5-9",
   "story": "A manager has n = 1,000 items, each with defect probability 0.002.",
   "prompt": "Which reason best supports a Poisson approximation with λ = np?",
   "options": [
    "n is large and p is tiny, so np (= 2) is modest",
    "n is large, whatever p is",
    "p is not zero",
    "np is greater than 1"
   ],
   "answer": 0,
   "explain": "Poisson is the limit of the binomial when **n is large and p is small** so that np stays modest. Here λ = 1000 × 0.002 = 2.",
   "src": "exam"
  }
 ],
 "6": [
  {
   "id": "p6-1",
   "story": "Weekly demand ~ N(500, 50²).",
   "prompt": "P(450 < X < 540) is",
   "options": [
    "Between 0 and 0.25",
    "Between 0.25 and 0.5",
    "Between 0.5 and 0.75",
    "Between 0.75 and 0.99"
   ],
   "answer": 2,
   "explain": "z for 450 = −1; z for 540 = 0.8. Φ(0.8) − Φ(−1) = 0.7881 − 0.1587 = **0.6295**.",
   "src": "exam"
  },
  {
   "id": "p6-2",
   "story": "Assembly time is normal with mean 40 minutes and coefficient of variation 0.25.",
   "prompt": "The probability the time exceeds 30 minutes is",
   "options": [
    "Between 0 and 0.25",
    "Between 0.25 and 0.5",
    "Between 0.5 and 0.75",
    "Between 0.75 and 0.99"
   ],
   "answer": 3,
   "explain": "SD = CV × mean = 0.25 × 40 = 10. z = (30 − 40)/10 = −1. P(Z > −1) = **0.8413**.",
   "src": "exam"
  },
  {
   "id": "p6-3",
   "story": "Delivery time ~ N(30, 4²) minutes.",
   "prompt": "The probability a delivery takes under 26 minutes is",
   "options": [
    "Between 0 and 0.25",
    "Between 0.25 and 0.5",
    "Between 0.5 and 0.75",
    "Between 0.75 and 0.99"
   ],
   "answer": 0,
   "explain": "z = (26 − 30)/4 = −1. Φ(−1) = **0.1587**.",
   "src": "exam"
  },
  {
   "id": "p6-4",
   "story": "Scores are normal with mean 100 and SD 8.",
   "prompt": "The symmetric interval around the mean that holds about 95% of scores is",
   "options": [
    "(92.0, 108.0)",
    "(84.3, 115.7)",
    "(84.0, 116.0)",
    "(76.0, 124.0)"
   ],
   "answer": 1,
   "explain": "95% sits within 1.96 SDs. 100 ± 1.96 × 8 = 100 ± 15.68 = **(84.3, 115.7)**. (84, 116) is ±2 SD, about 95.4%, close but 1.96 is exact.",
   "src": "exam"
  },
  {
   "id": "p6-5",
   "story": "Marks are normal with mean 80 and SD 12.",
   "prompt": "The 90th percentile is closest to",
   "options": [
    "89.6",
    "92",
    "95.4",
    "98.8"
   ],
   "answer": 2,
   "explain": "z for 90% is 1.2816. x = 80 + 1.2816 × 12 = **95.4**.",
   "src": "exam"
  },
  {
   "id": "p6-6",
   "story": "Medicine cost is normal with mean 15,000 and SD 3,000.",
   "prompt": "The probability a patient spends between 10,000 and 16,000 is",
   "options": [
    "Between 0 and 0.25",
    "Between 0.25 and 0.5",
    "Between 0.5 and 0.75",
    "Between 0.75 and 0.99"
   ],
   "answer": 2,
   "explain": "z values: (10000−15000)/3000 = −1.667 and (16000−15000)/3000 = 0.333. Φ(0.333) − Φ(−1.667) = 0.6306 − 0.0478 = **0.5828**.",
   "src": "exam"
  }
 ],
 "7": [
  {
   "id": "p7-1",
   "story": "Waiting time is exponential with mean 5 minutes.",
   "prompt": "P(wait > 7 minutes) is",
   "options": [
    "Between 0 and 0.25",
    "Between 0.25 and 0.5",
    "Between 0.5 and 0.75",
    "Between 0.75 and 0.99"
   ],
   "answer": 0,
   "explain": "λ = 1/5. P(X > 7) = e^(−7/5) = e^(−1.4) = **0.2466**.",
   "src": "exam"
  },
  {
   "id": "p7-2",
   "story": "X is uniform between 20 and 60.",
   "prompt": "P(25 < X < 40) is",
   "options": [
    "0.25",
    "0.375",
    "0.5",
    "0.75"
   ],
   "answer": 1,
   "explain": "Length of your interval / total length = (40 − 25)/(60 − 20) = 15/40 = **0.375**.",
   "src": "exam"
  },
  {
   "id": "p7-3",
   "story": "A bus wait is exponential with mean 6 minutes. You have already waited 5 minutes.",
   "prompt": "The chance you wait at least 3 more minutes is closest to",
   "options": [
    "0.39",
    "0.61",
    "0.43",
    "0.56"
   ],
   "answer": 1,
   "explain": "Exponential has no memory. The 5 minutes already waited do not matter. P(X ≥ 3) = e^(−3/6) = **0.607**.",
   "src": "exam"
  },
  {
   "id": "p7-4",
   "story": "Hairline fractures occur randomly along a steel bar at 42 per 10 m.",
   "prompt": "The probability the gap between two fractures is under 10 cm is",
   "options": [
    "Between 0 and 0.25",
    "Between 0.25 and 0.5",
    "Between 0.5 and 0.75",
    "Between 0.75 and 0.99"
   ],
   "answer": 1,
   "explain": "Rate = 4.2 per metre. 10 cm = 0.1 m. P(gap < 0.1) = 1 − e^(−0.42) = **0.3430**.",
   "src": "exam"
  },
  {
   "id": "p7-5",
   "story": "Time between charges of an e-bike is uniform between 6 and 10 hours.",
   "prompt": "The probability a recharge is needed at or before 7 hours is",
   "options": [
    "0.20",
    "0.25",
    "0.75",
    "0.33"
   ],
   "answer": 1,
   "explain": "(7 − 6)/(10 − 6) = 1/4 = **0.25**.",
   "src": "exam"
  },
  {
   "id": "p7-6",
   "story": "An LED bulb lasts 16 months on average (exponential).",
   "prompt": "The probability it lasts more than 24 months is",
   "options": [
    "Between 0 and 0.25",
    "Between 0.25 and 0.5",
    "Between 0.5 and 0.75",
    "Between 0.75 and 1"
   ],
   "answer": 0,
   "explain": "λ = 1/16. P(X > 24) = e^(−24/16) = e^(−1.5) = **0.2231**.",
   "src": "exam"
  },
  {
   "id": "p7-7",
   "story": "X is uniform on 0 to 50.",
   "prompt": "The 75th percentile is",
   "options": [
    "25",
    "37.5",
    "40",
    "45"
   ],
   "answer": 1,
   "explain": "Percentile = L + p × (U − L) = 0 + 0.75 × 50 = **37.5**.",
   "src": "exam"
  }
 ],
 "8": [
  {
   "id": "p8-1",
   "story": "A chef's frying temperature X has mean 160°C and SD 5°C. Y = (9/5)X + 32.",
   "prompt": "The mean and SD of Y are",
   "options": [
    "Mean 320, SD 1.8",
    "Mean 320, SD 9",
    "Mean 288, SD 9",
    "Mean 320, SD 25"
   ],
   "answer": 1,
   "explain": "Mean: 1.8 × 160 + 32 = **320**. SD: 1.8 × 5 = **9** (the +32 does not change spread). 288 forgets the +32.",
   "src": "exam"
  },
  {
   "id": "p8-2",
   "story": "Machine A diameters ~ N(50.00, 0.04²), Machine B ~ N(50.10, 0.05²), independent. Clearance = B − A.",
   "prompt": "The probability the clearance is negative is closest to",
   "options": [
    "0.41",
    "0.059",
    "0.16",
    "0.5"
   ],
   "answer": 1,
   "explain": "Mean = 0.10. Var = 0.04² + 0.05² = 0.0041, SD = 0.0640. z = (0 − 0.10)/0.0640 = −1.56. Φ(−1.56) = **0.059**.",
   "src": "exam"
  },
  {
   "id": "p8-3",
   "story": "X ~ N(30, 3²) and Y ~ N(32, 4²) are independent.",
   "prompt": "P(Y < X) is closest to",
   "options": [
    "0.16",
    "0.34",
    "0.50",
    "0.66"
   ],
   "answer": 1,
   "explain": "D = Y − X has mean 2 and SD √(9 + 16) = 5. P(D < 0) = Φ((0 − 2)/5) = Φ(−0.4) = **0.3446**.",
   "src": "exam"
  },
  {
   "id": "p8-4",
   "story": "X and Y are independent with E[X] = 5, E[Y] = 2, Var(X) = 4, Var(Y) = 9.",
   "prompt": "E[2X − 3Y] and Var(2X − 3Y) are",
   "options": [
    "4 and 97",
    "4 and 35",
    "16 and 97",
    "4 and −17"
   ],
   "answer": 0,
   "explain": "E = 2(5) − 3(2) = **4**. Var = 2²(4) + 3²(9) = 16 + 81 = **97**. Variances always add.",
   "src": "exam"
  },
  {
   "id": "p8-5",
   "story": "Daily sales are independent with SD 10. You average 25 days.",
   "prompt": "The SD of the average is",
   "options": [
    "0.4",
    "2",
    "10",
    "50"
   ],
   "answer": 1,
   "explain": "10 / √25 = **2**.",
   "src": "exam"
  }
 ],
 "10": [
  {
   "id": "p10-1",
   "story": "40% of parts both meet tolerance and are domestic. 55% of all parts are domestic.",
   "prompt": "If a part is domestic, the probability it meets tolerance is",
   "options": [
    "Between 0.25 and 0.50",
    "Between 0.50 and 0.75",
    "Between 0.75 and 0.99",
    "Less than 0.25"
   ],
   "answer": 1,
   "explain": "P(TS | domestic) = P(TS ∩ domestic) / P(domestic) = 0.40 / 0.55 = **0.727**.",
   "src": "exam"
  },
  {
   "id": "p10-2",
   "story": "A survey has 20 men and 24 women. 30 of the 44 prefer iOS. Among men, 60% prefer Android.",
   "prompt": "The probability a random respondent is a woman who prefers Android is",
   "options": [
    "Between 0.01 and 0.25",
    "Between 0.25 and 0.50",
    "Between 0.50 and 0.75",
    "Between 0.75 and 0.99"
   ],
   "answer": 0,
   "explain": "Men Android = 12, men iOS = 8. Women iOS = 30 − 8 = 22, so women Android = 24 − 22 = 2. P = 2/44 = **0.045**. (The share of women who prefer Android is 2/24 = 0.083.)",
   "src": "exam"
  },
  {
   "id": "p10-3",
   "story": "A survey of 50 young adults: 32 aged 20-29, of whom 25% do not use Zepto; the other 18 are aged 30-39, of whom 7 use Zepto.",
   "prompt": "The percentage of all respondents who do NOT use Zepto is",
   "options": [
    "Between 0.01 and 0.25",
    "Between 0.25 and 0.50",
    "Between 0.50 and 0.75",
    "Between 0.75 and 0.99"
   ],
   "answer": 1,
   "explain": "Aged 20-29: non-users 0.25 × 32 = 8. Aged 30-39: 18 − 7 = 11 non-users. Total non-users 19 of 50 = **0.38**. Users are 31/50 = 0.62.",
   "src": "exam"
  },
  {
   "id": "p10-4",
   "story": "A neobank thinks 8% of cardholders will default. Every defaulter misses a payment, and 25% of non-defaulters do.",
   "prompt": "A customer misses a payment. The probability they default is closest to",
   "options": [
    "0.08",
    "0.26",
    "0.50",
    "0.75"
   ],
   "answer": 1,
   "explain": "P(default ∩ miss) = 0.08 × 1 = 0.08. P(no default ∩ miss) = 0.92 × 0.25 = 0.23. Total 0.31. Posterior = 0.08/0.31 = **0.258**. Above a 0.25 threshold, just.",
   "src": "exam"
  }
 ],
 "11": [
  {
   "id": "p11-1",
   "story": "Of 25 funds, 16 are domestic, 12 are highly rated and 9 are both.",
   "prompt": "The probability that a random fund is domestic or highly rated is",
   "options": [
    "0.36",
    "0.64",
    "0.76",
    "0.84"
   ],
   "answer": 2,
   "explain": "Union = 16/25 + 12/25 − 9/25 = 19/25 = **0.76**.",
   "src": "exam"
  },
  {
   "id": "p11-2",
   "story": "P(A) = 0.5 and P(B) = 0.3, independent.",
   "prompt": "P(A or B) is",
   "options": [
    "0.15",
    "0.65",
    "0.8",
    "0.2"
   ],
   "answer": 1,
   "explain": "Overlap = 0.5 × 0.3 = 0.15. Union = 0.5 + 0.3 − 0.15 = **0.65**.",
   "src": "exam"
  },
  {
   "id": "p11-3",
   "story": "Of 150 production days: 60 had 0 defects, 45 had 1, 25 had 2, 10 had 3, 10 had 4.",
   "prompt": "The best estimate of P(2 or fewer defects) is",
   "options": [
    "0.77",
    "0.87",
    "0.93",
    "0.80"
   ],
   "answer": 1,
   "explain": "(60 + 45 + 25) / 150 = 130/150 = **0.867**. Relative frequencies are the estimated probabilities.",
   "src": "exam"
  }
 ],
 "12": [
  {
   "id": "p12-1",
   "story": "Satisfaction scores of 8 customers: 88, 87, 71, 69, 86, 85, 69, 88.",
   "prompt": "The sample standard deviation is closest to",
   "options": [
    "7.6",
    "8.9",
    "9.3",
    "10.5"
   ],
   "answer": 1,
   "explain": "Mean = 80.38. Sum of squared gaps = 559.88. Divide by n − 1 = 7 and square-root: **8.94**.",
   "src": "exam"
  },
  {
   "id": "p12-2",
   "story": "Daily bakery sales over 10 days: 32, 41, 29, 35, 32, 44, 26, 26, 35, 50.",
   "prompt": "The sample SD is closest to",
   "options": [
    "7.6",
    "7.9",
    "8.2",
    "8.5"
   ],
   "answer": 1,
   "explain": "Mean = 35. Sum of squared gaps = 558. s² = 62.00, s = **7.87**.",
   "src": "exam"
  },
  {
   "id": "p12-3",
   "story": "Assembly time is normal with mean 25 and coefficient of variation 0.2.",
   "prompt": "The standard deviation is",
   "options": [
    "0.2",
    "5",
    "8",
    "125"
   ],
   "answer": 1,
   "explain": "CV = SD / mean, so SD = 0.2 × 25 = **5**.",
   "src": "exam"
  }
 ],
 "13": [
  {
   "id": "p13-1",
   "story": "Mean 100, SD 10. A point has z = 2.5.",
   "prompt": "The original value is",
   "options": [
    "102.5",
    "110",
    "125",
    "75"
   ],
   "answer": 2,
   "explain": "x = mean + z × SD = 100 + 2.5 × 10 = **125**.",
   "src": "exam"
  },
  {
   "id": "p13-2",
   "story": "A dataset has mean 60 and SD 4. One value is 74.",
   "prompt": "By the z-score outlier rule (|z| > 3), is it an outlier?",
   "options": [
    "Yes, z = 3.5",
    "No, z = 1.75",
    "Yes, z = 14",
    "No, z = 0.5"
   ],
   "answer": 0,
   "explain": "z = (74 − 60)/4 = **3.5**, which is above 3. Outlier.",
   "src": "exam"
  }
 ],
 "14": [
  {
   "id": "p14-1",
   "story": "Daily bakery sales over 10 days: 32, 41, 29, 35, 32, 44, 26, 26, 35, 50.",
   "prompt": "The median is",
   "options": [
    "32.0",
    "33.5",
    "35.0",
    "38.0"
   ],
   "answer": 1,
   "explain": "Sorted: 26, 26, 29, 32, 32, 35, 35, 41, 44, 50. Even count, so average the 5th and 6th: (32 + 35)/2 = **33.5**. 35 is the mean, 38 is wrong.",
   "src": "exam"
  },
  {
   "id": "p14-2",
   "story": "An advisor averages 4 fund categories by the number of funds in each, but the amount invested varies a lot.",
   "prompt": "The better approach is to weight by",
   "options": [
    "Equal weights",
    "Amount invested",
    "Number of funds",
    "The geometric mean"
   ],
   "answer": 1,
   "explain": "A weighted mean should use the weights that reflect importance. For returns that is the **money invested**.",
   "src": "exam"
  },
  {
   "id": "p14-3",
   "story": "Section A: 25 students, mean 60. Section B: 15 students, mean 80.",
   "prompt": "The combined mean is",
   "options": [
    "70",
    "65",
    "67.5",
    "60"
   ],
   "answer": 2,
   "explain": "(25 × 60 + 15 × 80)/40 = 2700/40 = **67.5**, not 70 (the simple average of 60 and 80).",
   "src": "exam"
  }
 ],
 "15": [
  {
   "id": "p15-1",
   "story": "Bakery sales sorted: 26, 26, 29, 32, 32, 35, 35, 41, 44, 50.",
   "prompt": "The third quartile (75th percentile, location (n+1) method) is",
   "options": [
    "41.75",
    "42.50",
    "42.75",
    "43.25"
   ],
   "answer": 0,
   "explain": "L = 0.75 × 11 = 8.25. The 8th value is 41, the 9th is 44. 41 + 0.25 × (44 − 41) = **41.75**.",
   "src": "exam"
  },
  {
   "id": "p15-2",
   "story": "Temperatures over 10 days: −5, 3, −6, 4, 2, −1, 0, 3, 2, 6.",
   "prompt": "The third quartile is",
   "options": [
    "2.75",
    "3",
    "3.25",
    "3.5"
   ],
   "answer": 2,
   "explain": "Sorted: −6, −5, −1, 0, 2, 2, 3, 3, 4, 6. L = 0.75 × 11 = 8.25. 8th = 3, 9th = 4. 3 + 0.25 × 1 = **3.25**.",
   "src": "exam"
  },
  {
   "id": "p15-3",
   "story": "Q1 = 120 and Q3 = 260 weekly orders. One week had 500 orders.",
   "prompt": "By the 1.5 × IQR rule, is it an outlier?",
   "options": [
    "Yes. Upper fence is 470",
    "No. Upper fence is 600",
    "No. Upper fence is 410",
    "Yes. Anything above twice Q3"
   ],
   "answer": 0,
   "explain": "IQR = 140. Upper fence = 260 + 1.5 × 140 = **470**. 500 > 470, so it is an outlier. (The 'twice Q3' rule does not exist.)",
   "src": "exam"
  }
 ],
 "19": [
  {
   "id": "p19-1",
   "story": "200 modules, each defective with probability 0.03. Use a normal approximation with continuity correction.",
   "prompt": "P(at most 8 defective) is closest to",
   "options": [
    "0.65",
    "0.75",
    "0.85",
    "0.95"
   ],
   "answer": 2,
   "explain": "np = 6, nq = 194, both at least 5. σ = √(200 × 0.03 × 0.97) = 2.41. P(Y ≤ 8) ≈ P(X ≤ 8.5). z = (8.5 − 6)/2.41 = 1.04. Φ(1.04) = **0.850**.",
   "src": "exam"
  },
  {
   "id": "p19-2",
   "story": "Y ~ Binomial(100, 0.5), normal approximation.",
   "prompt": "P(Y ≥ 60) is closest to",
   "options": [
    "0.0287",
    "0.0359",
    "0.0228",
    "0.0668"
   ],
   "answer": 0,
   "explain": "μ = 50, σ = 5. P(Y ≥ 60) ≈ P(X ≥ 59.5). z = 1.9. 1 − Φ(1.9) = **0.0287**.",
   "src": "exam"
  }
 ],
 "3": [
  {
   "id": "p3-1",
   "story": "Beryl Bakery's defects per day over 150 days: 0 on 60 days, 1 on 45, 2 on 25, 3 on 10, 4 on 10.",
   "prompt": "The expected number of defects per day is closest to",
   "options": [
    "1.0",
    "1.1",
    "1.2",
    "2.0"
   ],
   "answer": 1,
   "explain": "E = (0×60 + 1×45 + 2×25 + 3×10 + 4×10)/150 = (45 + 50 + 30 + 40)/150 = 165/150 = **1.1**.",
   "src": "exam"
  },
  {
   "id": "p3-2",
   "story": "X takes 1, 2, 3 with probabilities 0.5, 0.3, 0.2.",
   "prompt": "The variance of X is closest to",
   "options": [
    "0.49",
    "0.61",
    "0.78",
    "1.7"
   ],
   "answer": 1,
   "explain": "E[X] = 0.5 + 0.6 + 0.6 = 1.7. Var = 0.5(0.49) + 0.3(0.09) + 0.2(1.69) = 0.245 + 0.027 + 0.338 = **0.61**.",
   "src": "exam"
  }
 ],
 "9": [
  {
   "id": "p9-1",
   "story": "Two assets with σX = 4, σY = 3 and Cov(X, Y) = −6. Equal weights 0.5 and 0.5.",
   "prompt": "The portfolio variance is",
   "options": [
    "3.25",
    "6.25",
    "12.5",
    "25"
   ],
   "answer": 0,
   "explain": "Var = 0.25×16 + 0.25×9 + 2×0.5×0.5×(−6) = 4 + 2.25 − 3 = **3.25**.",
   "src": "exam"
  }
 ],
 "16": [
  {
   "id": "p16-1",
   "story": "A delivery app records: delivery_time (minutes), payment_method coded 1 = card, 2 = wallet, 3 = COD, customer_rating (1-5 stars), and order_id (a number).",
   "prompt": "Which classification is correct?",
   "options": [
    "time: ratio; payment: nominal; rating: ordinal; order_id: nominal",
    "time: ratio; payment: ordinal; rating: ordinal; order_id: interval",
    "time: interval; payment: nominal; rating: nominal; order_id: ratio",
    "time: nominal; payment: nominal; rating: ordinal; order_id: interval"
   ],
   "answer": 0,
   "explain": "Time has a true zero, so ratio. Payment codes are labels with no order: nominal. Star ratings are ranked: ordinal. An ID is just a name, even if it is a number: nominal.",
   "src": "exam"
  }
 ],
 "17": [
  {
   "id": "p17-1",
   "story": "A placement survey (n = 103) has satisfaction on five ordered levels and gender. You want to compare the percentage distribution between men and women.",
   "prompt": "Which picture is most effective?",
   "options": [
    "Grouped bars of percentage for each level, one bar per gender",
    "Stacked bars of raw counts",
    "A histogram of pooled scores",
    "One pie chart for everyone"
   ],
   "answer": 0,
   "explain": "Compare **percentages** side by side, so grouped (side-by-side) bars. Raw counts mislead when the groups differ in size.",
   "src": "exam"
  }
 ],
 "2": [
  {
   "id": "p2-1",
   "story": "A café gets on average 2 customers per minute. You want the chance of exactly 10 in 5 minutes.",
   "prompt": "Which machine?",
   "options": [
    "Poisson with λ = 10",
    "Binomial n = 10, p = 0.5",
    "Exponential with λ = 2",
    "Normal with mean 2"
   ],
   "answer": 0,
   "explain": "A count in a window is **Poisson**. λ = 2 × 5 = 10.",
   "src": "exam"
  },
  {
   "id": "p2-2",
   "story": "Customers arrive at 10 per hour. You want the chance the next customer comes within 3 minutes.",
   "prompt": "Which machine?",
   "options": [
    "Poisson count",
    "Exponential waiting time",
    "Binomial",
    "Uniform"
   ],
   "answer": 1,
   "explain": "Time until the next event is **exponential**. Rate 10 per hour = 1/6 per minute.",
   "src": "exam"
  },
  {
   "id": "p2-3",
   "story": "Diameters are bell shaped with mean 50 and SD 3. You want the chance a part is above 55.",
   "prompt": "Which machine?",
   "options": [
    "Normal",
    "Poisson",
    "Binomial",
    "Exponential"
   ],
   "answer": 0,
   "explain": "Bell curve with a mean and SD: **normal**. Standardise: z = (55 − 50)/3.",
   "src": "exam"
  },
  {
   "id": "p2-4",
   "story": "10 emails are sent. Each independently converts with probability 1/6. You want P(3 or more purchases).",
   "prompt": "Which machine?",
   "options": [
    "Binomial",
    "Poisson",
    "Normal",
    "Uniform"
   ],
   "answer": 0,
   "explain": "Fixed number of tries (10), yes/no each, same p: **binomial**.",
   "src": "exam"
  }
 ]
};
