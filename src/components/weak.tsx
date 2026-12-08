"use client";

import { useMemo } from "react";
import { ALL_LESSONS } from "@/lib/content/lessons";
import { useProgress } from "@/lib/progress";

export function WeakPanel({ onClose }: { onClose: () => void }) {
  const answers = useProgress((s) => s.answers);
  const mocks = useProgress((s) => s.mocks);
  const redo = useProgress((s) => s.redo);

  const rows = useMemo(() => {
    return ALL_LESSONS.filter((l) => l.tier !== 4 && l.questions.length > 0).map((l) => {
      let c = 0;
      let t = 0;
      for (const q of l.questions) {
        const a = answers[q.id];
        if (a) {
          t += 1;
          if (a.correct) c += 1;
        }
      }
      for (const m of mocks) {
        const r = m.byLesson[l.id];
        if (r) {
          c += r.c;
          t += r.t;
        }
      }
      return { l, c, t, acc: t ? c / t : null };
    });
  }, [answers, mocks]);

  const started = rows.filter((r) => r.acc !== null).sort((a, b) => (a.acc as number) - (b.acc as number));
  const weak = started.filter((r) => (r.acc as number) < 0.7);
  const fresh = rows.filter((r) => r.acc === null);

  return (
    <div>
      <p className="mb-3 text-ink-soft">
        Built from your practice answers and mock papers. Work the red ones first: that is where marks leak.
      </p>
      {started.length === 0 ? (
        <p className="rounded-[12px] bg-cream-deep px-3 py-3">Answer a few practice questions or take a mock and this fills in.</p>
      ) : (
        <>
          <h4 className="mb-2">{weak.length ? "Needs work (below 70%)" : "Nothing weak. Keep drilling."}</h4>
          <ul className="grid gap-2 mb-4">
            {(weak.length ? weak : started.slice(0, 3)).map(({ l, c, t, acc }) => (
              <li key={l.id} className="rounded-[12px] border border-line bg-cream px-3 py-2.5">
                <div className="flex justify-between gap-2">
                  <a href={`#lesson-${l.id}`} onClick={onClose} className="font-semibold underline-offset-2 hover:underline">
                    {l.pos}. {l.title.replace(/^Read this first — /, "")}
                  </a>
                  <b className={(acc as number) < 0.5 ? "text-bad" : "text-ink"}>{Math.round((acc as number) * 100)}%</b>
                </div>
                <div className="h-1.5 rounded-full bg-cream-deep mt-1.5 overflow-hidden">
                  <div className="h-full bg-coral-deep" style={{ width: `${Math.round((acc as number) * 100)}%` }} />
                </div>
                <div className="flex justify-between text-[0.78rem] text-ink-soft mt-1.5">
                  <span>{c} right of {t} tried</span>
                  <button
                    type="button"
                    className="font-semibold underline"
                    onClick={() => {
                      redo(l.questions.map((q) => q.id));
                      onClose();
                      location.hash = `lesson-${l.id}`;
                    }}
                  >
                    Redo this lesson's questions
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
      {fresh.length ? (
        <>
          <h4 className="mb-2">Not started ({fresh.length})</h4>
          <p className="text-[0.88rem] text-ink-soft">
            {fresh.map((r) => (
              <a key={r.l.id} href={`#lesson-${r.l.id}`} onClick={onClose} className="mr-2 underline">
                {r.l.pos}
              </a>
            ))}
          </p>
        </>
      ) : null}
    </div>
  );
}
