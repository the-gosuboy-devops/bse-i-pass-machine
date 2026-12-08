"use client";

import { useState } from "react";
import { ALL_LESSONS } from "@/lib/content/lessons";

const PRIORITY = [1, 2, 3, 4, 5, 6];
const CARD = [3, 4, 5, 6, 7, 8, 10, 13];

function orderedIds(): number[] {
  const rest = ALL_LESSONS.filter((l) => l.tier !== 4).map((l) => l.id).filter((id) => !PRIORITY.includes(id));
  return [...PRIORITY, ...rest];
}

const MAP: [string, string][] = [
  ["M1 · Intro, data collection types", "Lesson 17"],
  ["M1 · Data types and measurement scales", "Lesson 16"],
  ["M1 · Data visualisation", "Lesson 17"],
  ["M1 · Mean, median, mode, percentiles, quartiles", "Lessons 14, 15"],
  ["M1 · Range, IQR, variance, SD, CV", "Lessons 12, 15"],
  ["M1 · Z-scores, box plot, outliers", "Lessons 13, 15"],
  ["M2 · Basic probability, addition law", "Lesson 11"],
  ["M2 · Conditional, multiplication, independence, Bayes", "Lesson 10"],
  ["M2 · Random variables, expected value, variance", "Lessons 3, 18"],
  ["M2 · Linear combinations of random variables", "Lesson 8"],
  ["M3 · General discrete, portfolio analysis", "Lessons 3, 9"],
  ["M3 · Bernoulli and binomial", "Lesson 4"],
  ["M3 · Poisson, Poisson process, relation to binomial", "Lesson 5"],
  ["M4 · Continuous RVs, uniform, exponential", "Lessons 7, 18"],
  ["M4 · Normal, empirical rule, normal approximation to binomial", "Lessons 6, 19"],
];

export function StudyPlan() {
  const [days, setDays] = useState(5);
  const [card, setCard] = useState(false);
  const ids = orderedIds();
  const byId = (id: number) => ALL_LESSONS.find((l) => l.id === id)!;
  const learnDays = Math.max(days - 1, 0);
  const plan: { label: string; items: string[] }[] = [];
  if (days <= 1) {
    plan.push({ label: "Today (last day)", items: ["Open the revision card below and read it twice", "Do one timed mock", "Redo your weakest lessons from Where am I weak?", "Sleep"] });
  } else {
    // pass-critical lessons are the first 10 ids: never squeezed out
    const per = Math.ceil(ids.length / learnDays);
    for (let d = 0; d < learnDays; d++) {
      const chunk = ids.slice(d * per, (d + 1) * per);
      if (!chunk.length) break;
      plan.push({
        label: `Day ${d + 1}`,
        items: [...chunk.map((id) => `Lesson ${byId(id).pos}: ${byId(id).title.replace(/^Read this first — /, "")}`), d === learnDays - 1 || (d + 1) * per >= ids.length ? "Timed mock paper, then Where am I weak?" : "Redo any question you got wrong"],
      });
    }
    plan.push({ label: `Day ${days} (night before)`, items: ["Open the revision card below, read it twice", "One timed mock, fix only the weak topics", "Pack, sleep early. Do not start new lessons"] });
  }
  return (
    <section className="rounded-[20px] border border-line bg-paper p-5 shadow-[var(--shadow-sm)] mb-6">
      <h3 className="m-0 mb-1 font-display text-[1.3rem]">Your study plan</h3>
      <p className="text-[0.9rem] text-ink-soft mt-0 mb-3">
        Enter how many days are left, including today. The order is fixed: the four machines first (expected value, binomial, Poisson, normal), then the rest of the Term 1 syllabus. Exam date not set, so this uses your number.
      </p>
      <label className="flex items-center gap-3 mb-4 text-[0.92rem] font-medium">
        Days until the exam
        <input
          type="number"
          min={1}
          max={30}
          value={days}
          onChange={(e) => setDays(Math.min(30, Math.max(1, Number(e.target.value) || 1)))}
          className="w-20 rounded-lg border border-line bg-cream px-2 py-1"
        />
      </label>
      <div className="grid gap-2 sm:grid-cols-2 mb-4">
        {plan.map((p) => (
          <div key={p.label} className="rounded-[14px] bg-cream-deep p-3">
            <div className="font-display font-semibold text-coral-deep mb-1">{p.label}</div>
            <ul className="m-0 pl-4 text-[0.86rem] text-ink-soft">
              {p.items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <details className="mb-4 rounded-[14px] bg-cream-deep p-3 text-[0.88rem]">
        <summary className="cursor-pointer font-semibold">Syllabus checklist: Term 1 Statistics 1 topics and where each is taught</summary>
        <p className="text-ink-soft mt-2 mb-2">Topic list taken from the acedbe.in notes for Business Statistics for Entrepreneurs I (Modules 1-4).</p>
        <ul className="m-0 pl-4">
          {MAP.map(([t, l]) => (
            <li key={t}>
              {t}: <b>{l}</b>
            </li>
          ))}
        </ul>
      </details>
      <button type="button" onClick={() => setCard((c) => !c)} className="rounded-full bg-ink text-cream px-4 py-2 text-[0.9rem] font-semibold">
        {card ? "Hide" : "Open"} the last-night revision card
      </button>
      {card && (
        <div className="mt-4 rounded-[14px] bg-formula border-l-4 border-lilac-deep px-4 py-3">
          <h4 className="mt-0 mb-2">Last night: one page</h4>
          <ul className="m-0 pl-4 text-[0.9rem]">
            {CARD.map((id) => (
              <li key={id} className="mb-1.5">
                <b>{byId(id).title.split(":")[0]}.</b> {byId(id).recipe}
              </li>
            ))}
            <li className="mb-1.5">
              <b>Exam tactics.</b> About 25 questions in 60 minutes, so under 2.5 minutes each. Answers are ranges, so round freely. Skip and return. Never leave
              a blank. Poisson: rescale λ to the window first. Binomial to normal: check np and nq are at least 5, then use the 0.5 correction.
            </li>
          </ul>
        </div>
      )}
    </section>
  );
}
