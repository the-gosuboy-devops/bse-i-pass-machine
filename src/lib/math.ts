/** Sample and probability helpers used by solvers and the z-table. */

export function clamp(n: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, n));
}

export function round(n: number, d = 4): number {
  if (!Number.isFinite(n)) return n;
  const p = 10 ** d;
  return Math.round(n * p) / p;
}

export function fmt(n: number, d = 4): string {
  if (!Number.isFinite(n)) return "—";
  const r = round(n, d);
  if (Object.is(r, -0)) return "0";
  const s = r.toFixed(d);
  return s.replace(/\.?0+$/, "") || "0";
}

export function mean(xs: number[]): number {
  if (!xs.length) return NaN;
  return xs.reduce((a, b) => a + b, 0) / xs.length;
}

export function median(xs: number[]): number {
  if (!xs.length) return NaN;
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

export function modes(xs: number[]): number[] {
  const freq = new Map<number, number>();
  let best = 0;
  for (const x of xs) {
    const n = (freq.get(x) ?? 0) + 1;
    freq.set(x, n);
    if (n > best) best = n;
  }
  if (best <= 1) return [];
  return [...freq.entries()].filter(([, n]) => n === best).map(([x]) => x);
}

export function sampleVariance(xs: number[]): number {
  if (xs.length < 2) return NaN;
  const m = mean(xs);
  return xs.reduce((a, x) => a + (x - m) ** 2, 0) / (xs.length - 1);
}

export function sampleSd(xs: number[]): number {
  return Math.sqrt(sampleVariance(xs));
}

export function populationVariance(xs: number[]): number {
  if (!xs.length) return NaN;
  const m = mean(xs);
  return xs.reduce((a, x) => a + (x - m) ** 2, 0) / xs.length;
}

export function percentileLocation(n: number, p: number): number {
  return (p / 100) * (n + 1);
}

export function factorial(n: number): number {
  if (n < 0 || !Number.isInteger(n)) return NaN;
  if (n > 170) return Infinity;
  let f = 1;
  for (let i = 2; i <= n; i++) f *= i;
  return f;
}

export function combinations(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;
  k = Math.min(k, n - k);
  let c = 1;
  for (let i = 1; i <= k; i++) c = (c * (n - k + i)) / i;
  return c;
}

export function binomPmf(n: number, p: number, y: number): number {
  if (y < 0 || y > n) return 0;
  return combinations(n, y) * p ** y * (1 - p) ** (n - y);
}

export function binomCdf(n: number, p: number, y: number): number {
  let s = 0;
  const k = Math.floor(y);
  for (let i = 0; i <= k; i++) s += binomPmf(n, p, i);
  return s;
}

export function poissonPmf(lambda: number, y: number): number {
  if (y < 0 || !Number.isInteger(y)) return 0;
  if (lambda === 0) return y === 0 ? 1 : 0;
  // Iterative to avoid huge factorials
  let term = Math.exp(-lambda);
  for (let i = 1; i <= y; i++) term *= lambda / i;
  return term;
}

export function poissonCdf(lambda: number, y: number): number {
  let s = 0;
  const k = Math.floor(y);
  for (let i = 0; i <= k; i++) s += poissonPmf(lambda, i);
  return s;
}

/** Abramowitz & Stegun erf approximation. */
export function erf(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const p = 0.3275911;
  const t = 1 / (1 + p * ax);
  const y =
    1 -
    ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t * Math.exp(-ax * ax);
  return sign * y;
}

export function stdNormalCdf(z: number): number {
  return 0.5 * (1 + erf(z / Math.SQRT2));
}

export function stdNormalPdf(z: number): number {
  return Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
}

export function parseList(raw: string): number[] {
  return raw
    .split(/[,;\s]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map(Number)
    .filter((n) => Number.isFinite(n));
}

/** Excel PERCENTILE.EXC: L_p = (p/100)(n+1), 1-indexed, interpolate if not integer. */
export function percentileAt(xs: number[], p: number) {
  const sorted = [...xs].sort((a, b) => a - b);
  const n = sorted.length;
  const Lp = (p / 100) * (n + 1);
  if (n === 0 || !Number.isFinite(Lp)) {
    return { sorted, n, Lp, value: NaN, method: "exact" as const, lo: 1, hi: 1, frac: 0 };
  }
  if (Lp <= 1) {
    return { sorted, n, Lp, value: sorted[0], method: "exact" as const, lo: 1, hi: 1, frac: 0 };
  }
  if (Lp >= n) {
    return { sorted, n, Lp, value: sorted[n - 1], method: "exact" as const, lo: n, hi: n, frac: 0 };
  }
  const lo = Math.floor(Lp);
  const frac = Lp - lo;
  if (frac < 1e-12) {
    return { sorted, n, Lp, value: sorted[lo - 1], method: "exact" as const, lo, hi: lo, frac: 0 };
  }
  const a = sorted[lo - 1];
  const b = sorted[lo];
  return {
    sorted,
    n,
    Lp,
    value: a + frac * (b - a),
    method: "lerp" as const,
    lo,
    hi: lo + 1,
    frac,
  };
}


/* ---------- inference helpers: t, chi-square, normal quantiles ---------- */

function lgamma(x: number): number {
  const c = [
    76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.001208650973866179,
    -0.000005395239384953,
  ];
  let y = x;
  let tmp = x + 5.5;
  tmp -= (x + 0.5) * Math.log(tmp);
  let ser = 1.000000000190015;
  for (let j = 0; j < 6; j++) ser += c[j] / ++y;
  return -tmp + Math.log((2.5066282746310005 * ser) / x);
}

function betacf(a: number, b: number, x: number): number {
  const MAXIT = 300;
  const EPS = 3e-14;
  const FPMIN = 1e-300;
  const qab = a + b;
  const qap = a + 1;
  const qam = a - 1;
  let c = 1;
  let d = 1 - (qab * x) / qap;
  if (Math.abs(d) < FPMIN) d = FPMIN;
  d = 1 / d;
  let h = d;
  for (let m = 1; m <= MAXIT; m++) {
    const m2 = 2 * m;
    let aa = (m * (b - m) * x) / ((qam + m2) * (a + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    c = 1 + aa / c;
    if (Math.abs(c) < FPMIN) c = FPMIN;
    d = 1 / d;
    h *= d * c;
    aa = (-(a + m) * (qab + m) * x) / ((a + m2) * (qap + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    c = 1 + aa / c;
    if (Math.abs(c) < FPMIN) c = FPMIN;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < EPS) break;
  }
  return h;
}

function ibeta(a: number, b: number, x: number): number {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const bt = Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) + a * Math.log(x) + b * Math.log(1 - x));
  if (x < (a + 1) / (a + b + 2)) return (bt * betacf(a, b, x)) / a;
  return 1 - (bt * betacf(b, a, 1 - x)) / b;
}

function gammaP(a: number, x: number): number {
  if (x <= 0) return 0;
  if (x < a + 1) {
    let ap = a;
    let sum = 1 / a;
    let del = sum;
    for (let n = 0; n < 500; n++) {
      ap += 1;
      del *= x / ap;
      sum += del;
      if (Math.abs(del) < Math.abs(sum) * 1e-14) break;
    }
    return sum * Math.exp(-x + a * Math.log(x) - lgamma(a));
  }
  let b = x + 1 - a;
  let c = 1 / 1e-300;
  let d = 1 / b;
  let h = d;
  for (let i = 1; i < 500; i++) {
    const an = -i * (i - a);
    b += 2;
    d = an * d + b;
    if (Math.abs(d) < 1e-300) d = 1e-300;
    c = b + an / c;
    if (Math.abs(c) < 1e-300) c = 1e-300;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < 1e-14) break;
  }
  return 1 - Math.exp(-x + a * Math.log(x) - lgamma(a)) * h;
}

export function tCdf(t: number, df: number): number {
  const x = df / (df + t * t);
  const p = 0.5 * ibeta(df / 2, 0.5, x);
  return t > 0 ? 1 - p : p;
}

export function chi2Cdf(x: number, df: number): number {
  return gammaP(df / 2, x / 2);
}

function bisect(f: (x: number) => number, target: number, lo: number, hi: number): number {
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    if (f(mid) < target) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/** Quantile: value q with P(T <= q) = p. */
export function tInv(p: number, df: number): number {
  return bisect((x) => tCdf(x, df), p, -1000, 1000);
}

export function chi2Inv(p: number, df: number): number {
  return bisect((x) => chi2Cdf(x, df), p, 0, 5000);
}

export function normInv(p: number): number {
  return bisect(stdNormalCdf, p, -10, 10);
}
