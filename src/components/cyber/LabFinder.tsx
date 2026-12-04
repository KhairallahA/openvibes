"use client";

import { useState } from "react";
import { Panel, Seg, Toggle } from "../interactives/ui";
import { COST_LABEL, FOCUS_LABEL, LABS, type Focus } from "./labs";
import { useStore } from "./store";

const NONE: string[] = [];
const LEVEL = ["", "Beginner", "Intermediate", "Advanced"];

export default function LabFinder() {
  const [focus, setFocus] = useState<Focus | "any">("any");
  const [level, setLevel] = useState<"auto" | "1" | "2" | "3">("auto");
  const [browserOnly, setBrowserOnly] = useState(false);
  const [fullyFree, setFullyFree] = useState(false);
  const [done, setDone] = useStore<string[]>("labs-done", NONE);

  const pool = LABS.filter((l) => (focus === "any" || l.focus.includes(focus)) && (!browserOnly || l.where === "browser") && (!fullyFree || l.cost !== "free tier"));
  // "auto" level: start at beginner; move up once you have finished two labs at your current top level in this focus
  const mine = LABS.filter((l) => done.includes(l.id) && (focus === "any" || l.focus.includes(focus)));
  const top = Math.max(0, ...mine.map((l) => l.level));
  const atTop = mine.filter((l) => l.level === top).length;
  const target = level === "auto" ? (top === 0 ? 1 : Math.min(3, top + (atTop >= 2 ? 1 : 0))) : Number(level);
  const ranked = pool
    .filter((l) => !done.includes(l.id))
    .map((l) => ({ l, score: -Math.abs(l.level - target) * 10 + (l.cost === "free" ? 2 : 0) + (focus !== "any" && l.focus[0] === focus ? 3 : 0) }))
    .sort((a, b) => b.score - a.score);
  const next = ranked[0]?.l;
  const toggleDone = (id: string) => setDone(done.includes(id) ? done.filter((x) => x !== id) : [...done, id]);

  return (
    <Panel
      controls={
        <div className="space-y-3">
          <label className="block text-xs text-ink-2">
            Focus
            <select value={focus} onChange={(e) => setFocus(e.target.value as Focus | "any")} className="mt-1.5 w-full cursor-pointer rounded-lg border border-line bg-bg px-2 py-1.5 text-xs text-ink">
              <option value="any">Anything</option>
              {(Object.keys(FOCUS_LABEL) as Focus[]).map((f) => (
                <option key={f} value={f}>
                  {FOCUS_LABEL[f]}
                </option>
              ))}
            </select>
          </label>
          <Seg label="Level" value={level} options={[{ v: "auto", l: "Auto" }, { v: "1", l: "Beginner" }, { v: "2", l: "Mid" }, { v: "3", l: "Advanced" }]} onChange={setLevel} />
          <Toggle label="Browser only (no VM)" checked={browserOnly} onChange={setBrowserOnly} />
          <Toggle label="Hide freemium platforms" checked={fullyFree} onChange={setFullyFree} />
          <p className="text-[11px] text-muted">
            {done.length} lab{done.length === 1 ? "" : "s"} marked done · aiming at <span className="text-accent-fg">{LEVEL[target]}</span>
          </p>
        </div>
      }
      footer={<span>Every lab here is a legal practice target: a platform built for training, or a deliberately vulnerable app you run on your own machine. “Free tier” means some content is paid. Ticks save in this browser.</span>}
    >
      <div className="space-y-3 p-1 sm:p-2" aria-live="polite">
        {next ? (
          <div className="rounded-2xl border border-accent/50 bg-accent/10 p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-fg">Do this next</p>
            <a href={next.url} target="_blank" rel="noopener" className="mt-1 block font-display text-2xl font-extrabold tracking-tight hover:underline">
              {next.name} ↗
            </a>
            <p className="mt-1 text-sm text-ink-2">{next.note}</p>
            <p className="mt-2 flex flex-wrap gap-1.5 text-[11px]">
              <span className="rounded-full bg-surface-2 px-2 py-0.5 text-ink-2">{LEVEL[next.level]}</span>
              <span className="rounded-full bg-surface-2 px-2 py-0.5 text-ink-2">{COST_LABEL[next.cost]}</span>
              <span className="rounded-full bg-surface-2 px-2 py-0.5 text-ink-2">{next.where === "browser" ? "In the browser" : "Runs in your lab VM"}</span>
              {next.focus.map((f) => (
                <span key={f} className="rounded-full bg-surface-2 px-2 py-0.5 text-faint">
                  {FOCUS_LABEL[f]}
                </span>
              ))}
            </p>
          </div>
        ) : (
          <p className="rounded-xl border border-line bg-surface p-4 text-sm text-muted">Nothing left for these filters. Widen the focus, or untick some labs.</p>
        )}
        <ul className="grid grid-cols-[minmax(0,1fr)] gap-1.5 sm:grid-cols-2">
          {pool.map((l) => {
            const isDone = done.includes(l.id);
            return (
              <li key={l.id} className={`flex items-start gap-2 rounded-xl border px-3 py-2 ${isDone ? "border-emerald-500/40 bg-emerald-500/5" : "border-line bg-surface"}`}>
                <input type="checkbox" checked={isDone} onChange={() => toggleDone(l.id)} aria-label={`Mark ${l.name} done`} className="mt-1 size-4 shrink-0 cursor-pointer accent-[var(--accent-fg)]" />
                <span className="min-w-0">
                  <a href={l.url} target="_blank" rel="noopener" className={`block truncate text-sm font-semibold hover:underline ${isDone ? "text-muted line-through" : "text-ink"}`}>
                    {l.name}
                  </a>
                  <span className="block text-[11px] text-faint">
                    {LEVEL[l.level]} · {COST_LABEL[l.cost]} · {l.where === "browser" ? "browser" : "VM"}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </Panel>
  );
}
