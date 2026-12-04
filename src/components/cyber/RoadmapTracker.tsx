"use client";

import { Btn, Panel } from "../interactives/ui";
import { PATHS, SHORT, type PathId } from "./paths";
import { useStore } from "./store";

const weeksOf = (w: string) => {
  const m = w.match(/(\d+)(?:–(\d+))?/);
  return m ? (Number(m[1]) + Number(m[2] ?? m[1])) / 2 : 0;
};

const NO_TICKS: Record<string, boolean> = {};

export default function RoadmapTracker() {
  const [path, setPath] = useStore<PathId>("path", "soc");
  const [ticks, setTicks] = useStore<Record<string, boolean>>("roadmap", NO_TICKS);
  const p = PATHS.find((x) => x.id === path) ?? PATHS[0];
  const done = p.stages.filter((_, i) => ticks[`${p.id}:${i}`]).length;
  const total = Math.round(p.stages.reduce((n, s) => n + weeksOf(s.weeks), 0));
  const left = Math.round(p.stages.reduce((n, s, i) => n + (ticks[`${p.id}:${i}`] ? 0 : weeksOf(s.weeks)), 0));
  const nextIdx = p.stages.findIndex((_, i) => !ticks[`${p.id}:${i}`]);
  const toggle = (i: number) => setTicks({ ...ticks, [`${p.id}:${i}`]: !ticks[`${p.id}:${i}`] });

  return (
    <Panel footer={<span>Your ticks and chosen path are saved in this browser only (localStorage), with no account. Time estimates assume roughly 8–10 hours a week.</span>}>
      <div className="space-y-3 p-1 sm:p-2">
        <div className="no-scrollbar flex gap-1 overflow-x-auto pb-1" role="tablist" aria-label="Career path">
          {PATHS.map((x) => {
            const d = x.stages.filter((_, i) => ticks[`${x.id}:${i}`]).length;
            return (
              <button key={x.id} type="button" role="tab" aria-selected={x.id === p.id} onClick={() => setPath(x.id)} className={`shrink-0 cursor-pointer whitespace-nowrap rounded-lg border px-2.5 py-1.5 text-xs transition ${x.id === p.id ? "border-accent/60 bg-accent/15 text-ink" : "border-line text-muted hover:text-ink"}`}>
                {x.icon} {SHORT[x.id]}
                {d > 0 && <span className="ml-1.5 font-mono text-accent-fg">{d}/6</span>}
              </button>
            );
          })}
        </div>
        <div className="rounded-xl border border-line bg-surface p-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="font-display text-xl font-extrabold tracking-tight">
              {p.icon} {p.name}
            </h4>
            <span className="font-mono text-xs text-muted">
              {done}/{p.stages.length} stages · ≈{left} of ≈{total} weeks left
            </span>
          </div>
          <p className="mt-1 text-sm text-ink-2">{p.tagline}</p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface-2" aria-hidden>
            <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${(done / p.stages.length) * 100}%` }} />
          </div>
        </div>
        <ol className="space-y-2">
          {p.stages.map((s, i) => {
            const on = !!ticks[`${p.id}:${i}`];
            const isNext = i === nextIdx;
            return (
              <li key={s.title} className={`rounded-xl border p-3 transition sm:p-4 ${on ? "border-emerald-500/40 bg-emerald-500/5" : isNext ? "border-accent/60 bg-accent/5" : "border-line bg-surface"}`}>
                <details open={isNext} className="group">
                  <summary className="flex cursor-pointer list-none items-start gap-3">
                    <span className={`mt-0.5 grid size-7 shrink-0 place-items-center rounded-full font-mono text-xs ${on ? "bg-emerald-500 text-white" : "bg-surface-2 text-accent-fg"}`}>{on ? "✓" : i + 1}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-ink">
                        {s.title}
                        {isNext && <span className="ml-2 rounded-full bg-accent px-1.5 py-0.5 align-middle text-[10px] font-semibold uppercase text-brand-ink">next</span>}
                      </span>
                      <span className="block text-xs text-faint">{s.weeks}</span>
                    </span>
                    <span className="text-faint transition group-open:rotate-180">⌄</span>
                  </summary>
                  <div className="mt-3 grid grid-cols-[minmax(0,1fr)] gap-3 pl-10 text-sm md:grid-cols-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-faint">You learn</p>
                      <ul className="mt-1 list-disc space-y-0.5 pl-4 text-ink-2">
                        {s.learn.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-faint">Free resources</p>
                      <ul className="mt-1 space-y-0.5">
                        {s.resources.map((r) => (
                          <li key={r.url}>
                            <a href={r.url} target="_blank" rel="noopener" className="text-ink-2 underline decoration-line-2 underline-offset-2 hover:text-ink hover:decoration-accent">
                              {r.name} ↗
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-faint">Legal labs</p>
                      <ul className="mt-1 space-y-0.5">
                        {s.labs.map((r) => (
                          <li key={r.url}>
                            <a href={r.url} target="_blank" rel="noopener" className="text-ink-2 underline decoration-line-2 underline-offset-2 hover:text-ink hover:decoration-accent">
                              {r.name} ↗
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-lg border border-dashed border-line-2 p-3 md:col-span-3">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-accent-fg">Milestone project</p>
                      <p className="mt-1 text-ink-2">{s.milestone}</p>
                    </div>
                  </div>
                </details>
                <div className="mt-2 pl-10">
                  <Btn primary={!on && isNext} onClick={() => toggle(i)}>
                    {on ? "✓ Done (undo)" : "Mark stage done"}
                  </Btn>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </Panel>
  );
}
