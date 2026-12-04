"use client";

import { useState } from "react";
import { Btn, Panel } from "../interactives/ui";
import { PATHS, PICKER, type PathId } from "./paths";
import { writeStore } from "./store";

export default function PathPicker() {
  const [ans, setAns] = useState<number[]>([]);
  const step = ans.length;
  const done = step >= PICKER.length;
  const scores = PATHS.map((p) => ({ p, s: ans.reduce((n, a, qi) => n + (PICKER[qi].options[a]?.w[p.id] ?? 0), 0) })).sort((a, b) => b.s - a.s);
  const max = Math.max(1, scores[0]?.s ?? 1);
  const open = (id: PathId) => {
    writeStore("path", id);
    document.getElementById("roadmaps")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <Panel footer={<span>There is no wrong answer and no permanent choice: the first stage of every path overlaps heavily, and people switch paths all the time.</span>}>
      <div className="p-1 sm:p-2">
        <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-surface-2" aria-hidden>
          <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${(step / PICKER.length) * 100}%` }} />
        </div>
        {!done ? (
          <div>
            <p className="text-xs text-faint">
              Question {step + 1} of {PICKER.length}
            </p>
            <p className="mt-1 font-display text-xl font-bold tracking-tight">{PICKER[step].q}</p>
            <div className="mt-3 grid gap-2">
              {PICKER[step].options.map((o, oi) => (
                <button key={o.l} type="button" onClick={() => setAns((a) => [...a, oi])} className="cursor-pointer rounded-xl border border-line bg-surface px-3.5 py-2.5 text-left text-sm text-ink-2 transition hover:border-accent/60 hover:text-ink">
                  {o.l}
                </button>
              ))}
            </div>
            {step > 0 && (
              <div className="mt-3">
                <Btn onClick={() => setAns((a) => a.slice(0, -1))}>← Back</Btn>
              </div>
            )}
          </div>
        ) : (
          <div aria-live="polite">
            <p className="text-xs uppercase tracking-[0.18em] text-faint">Your best fit</p>
            <div className="mt-2 rounded-2xl border border-accent/50 bg-accent/10 p-4">
              <p className="font-display text-2xl font-extrabold tracking-tight">
                <span className="mr-2">{scores[0].p.icon}</span>
                {scores[0].p.name}
              </p>
              <p className="mt-1 text-sm text-ink-2">{scores[0].p.tagline}</p>
              <p className="mt-2 text-sm text-ink-2">
                <span className="font-semibold text-ink">A typical day: </span>
                {scores[0].p.day}
              </p>
              <p className="mt-1 text-xs text-muted">Job titles: {scores[0].p.roles}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Btn primary onClick={() => open(scores[0].p.id)}>
                  Open this roadmap ↓
                </Btn>
                <Btn onClick={() => setAns([])}>Retake</Btn>
              </div>
            </div>
            <ul className="mt-3 space-y-1.5">
              {scores.map(({ p, s }) => (
                <li key={p.id} className="grid grid-cols-[minmax(0,11rem)_minmax(0,1fr)_2rem] items-center gap-2 text-xs sm:grid-cols-[14rem_minmax(0,1fr)_2rem]">
                  <button type="button" onClick={() => open(p.id)} className="cursor-pointer truncate text-left text-ink-2 hover:text-ink hover:underline">
                    {p.icon} {p.name}
                  </button>
                  <span className="h-2 overflow-hidden rounded-full bg-surface-2">
                    <span className="block h-full rounded-full bg-accent/70" style={{ width: `${(s / max) * 100}%` }} />
                  </span>
                  <span className="text-right font-mono text-faint">{s}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </Panel>
  );
}
