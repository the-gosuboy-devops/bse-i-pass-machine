"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ALL_LESSONS } from "@/lib/content/lessons";
import type { Question } from "@/lib/content/types";
import { useProgress } from "@/lib/progress";
import { RichText } from "./rich-text";
import { cn } from "@/lib/utils";

const LETTERS = ["A", "B", "C", "D", "E"];
const COUNT = 20;
const MINUTES = 40;

type Item = { q: Question; lesson: number };

const POOL: Item[] = ALL_LESSONS.filter((l) => l.tier !== 4).flatMap((l) => l.questions.map((q) => ({ q, lesson: l.id })));

function draw(): Item[] {
  const arr = [...POOL];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  // exam-style first, so the mock feels like the paper
  arr.sort((a, b) => Number(b.q.src === "exam") - Number(a.q.src === "exam"));
  const pick = arr.slice(0, COUNT);
  for (let i = pick.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pick[i], pick[j]] = [pick[j], pick[i]];
  }
  return pick;
}

function fmt(s: number) {
  const m = Math.floor(s / 60);
  return `${m}:${String(s % 60).padStart(2, "0")}`;
}

export function MockPanel() {
  const mocks = useProgress((s) => s.mocks);
  const addMock = useProgress((s) => s.addMock);
  const [items, setItems] = useState<Item[] | null>(null);
  const [picks, setPicks] = useState<Record<number, number>>({});
  const [left, setLeft] = useState(MINUTES * 60);
  const [done, setDone] = useState(false);
  const submitted = useRef(false);

  const score = useMemo(
    () => (items ? items.filter((it, i) => picks[i] === it.q.answer).length : 0),
    [items, picks],
  );

  function submit() {
    if (!items || submitted.current) return;
    submitted.current = true;
    const byLesson: Record<number, { c: number; t: number }> = {};
    items.forEach((it, i) => {
      const r = (byLesson[it.lesson] ??= { c: 0, t: 0 });
      r.t += 1;
      if (picks[i] === it.q.answer) r.c += 1;
    });
    addMock({ ts: Date.now(), score, total: items.length, secs: MINUTES * 60 - left, byLesson });
    setDone(true);
  }

  useEffect(() => {
    if (!items || done) return;
    const t = setInterval(() => setLeft((x) => x - 1), 1000);
    return () => clearInterval(t);
  }, [items, done]);

  useEffect(() => {
    if (items && !done && left <= 0) submit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left]);

  function start() {
    submitted.current = false;
    setPicks({});
    setLeft(MINUTES * 60);
    setDone(false);
    setItems(draw());
  }

  if (!items) {
    const best = mocks.length ? Math.max(...mocks.map((m) => m.score)) : null;
    return (
      <div>
        <p className="mb-3">
          A timed practice paper that behaves like the real one: <b>{COUNT} questions, {MINUTES} minutes</b>, no hints,
          no answers until you submit. <b>10 right out of 20 is a pass.</b>
        </p>
        <button
          type="button"
          onClick={start}
          className="min-h-12 px-6 rounded-full bg-ink text-paper font-bold shadow-[var(--shadow-md)]"
        >
          Start a mock paper
        </button>
        {mocks.length ? (
          <div className="mt-5">
            <h4 className="mb-2">Your mock history (best {best}/{COUNT})</h4>
            <ul className="grid gap-1.5 text-[0.9rem]">
              {[...mocks].reverse().slice(0, 8).map((m) => (
                <li key={m.ts} className="flex justify-between rounded-[10px] bg-cream-deep px-3 py-2">
                  <span>{new Date(m.ts).toLocaleString()}</span>
                  <b className={m.score >= 10 ? "text-good" : "text-bad"}>
                    {m.score}/{m.total} {m.score >= 10 ? "pass" : "not yet"}
                  </b>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    );
  }

  const answered = Object.keys(picks).length;

  return (
    <div>
      <div className="sticky top-0 z-10 -mx-1 px-1 py-2 bg-paper/95 backdrop-blur flex items-center justify-between border-b border-line mb-3">
        {done ? (
          <b className={score >= 10 ? "text-good" : "text-bad"}>
            Score {score}/{items.length} · {score >= 10 ? "PASS" : "below the pass line"}
          </b>
        ) : (
          <>
            <b className={cn("tabular-nums", left < 300 && "text-bad")}>Time left {fmt(Math.max(left, 0))}</b>
            <span className="text-[0.85rem] text-ink-soft">{answered}/{items.length} answered</span>
          </>
        )}
      </div>
      {items.map((it, i) => (
        <div key={it.q.id} className="mb-4 rounded-2xl border border-line bg-cream p-3.5">
          <p className="text-[0.75rem] font-bold uppercase tracking-wide text-ink-soft mb-1">Question {i + 1}</p>
          {it.q.story ? <p className="text-[0.9rem] text-ink-soft italic mb-1.5">{it.q.story}</p> : null}
          <p className="font-medium mb-2 leading-snug">{it.q.prompt}</p>
          <div className="grid gap-1.5">
            {it.q.options.map((opt, o) => {
              const isPick = picks[i] === o;
              const isAns = done && o === it.q.answer;
              const isWrong = done && isPick && o !== it.q.answer;
              return (
                <button
                  key={o}
                  type="button"
                  disabled={done}
                  onClick={() => setPicks((p) => ({ ...p, [i]: o }))}
                  className={cn(
                    "flex gap-2.5 text-left rounded-[10px] px-3 py-2 min-h-11 border bg-paper border-line",
                    isPick && !done && "border-ink bg-cream-deep",
                    isAns && "bg-good-bg border-good",
                    isWrong && "bg-bad-bg border-bad",
                  )}
                >
                  <span className="font-bold w-5 shrink-0">{LETTERS[o]}</span>
                  <span className="text-[0.93rem] leading-snug">{opt}</span>
                </button>
              );
            })}
          </div>
          {done ? (
            <div className="mt-2 rounded-[10px] bg-paper border border-line px-3 py-2 text-[0.9rem]">
              <RichText text={it.q.explain} />
              <a href={`#lesson-${it.lesson}`} className="text-[0.8rem] font-semibold underline">
                Revise lesson {ALL_LESSONS.find((l) => l.id === it.lesson)?.pos}
              </a>
            </div>
          ) : null}
        </div>
      ))}
      <div className="flex gap-2">
        {!done ? (
          <button type="button" onClick={submit} className="min-h-12 px-6 rounded-full bg-ink text-paper font-bold">
            Submit paper
          </button>
        ) : (
          <button type="button" onClick={start} className="min-h-12 px-6 rounded-full bg-ink text-paper font-bold">
            Another mock paper
          </button>
        )}
      </div>
    </div>
  );
}
