"use client";

import { useState } from "react";
import { Panel, Seg } from "../interactives/ui";
import { ATTACKS } from "./attacks";

const GROUPS = ["All", ...new Set(ATTACKS.map((a) => a.group))];

export default function AttackDefense() {
  const [group, setGroup] = useState("All");
  const [id, setId] = useState(ATTACKS[0].id);
  const [side, setSide] = useState<"both" | "attack" | "defend">("both");
  const list = ATTACKS.filter((a) => group === "All" || a.group === group);
  const a = ATTACKS.find((x) => x.id === id) ?? ATTACKS[0];
  const showA = side !== "defend";
  const showD = side !== "attack";

  return (
    <Panel footer={<span>Concepts and defences only. Practise the attacker side exclusively in the legal labs linked on each card, never on systems you do not own or have written permission to test.</span>}>
      <div className="space-y-3 p-1 sm:p-2">
        <div className="flex flex-wrap gap-4">
          <Seg label="Area" value={group} options={GROUPS.map((g) => ({ v: g, l: g }))} onChange={(g) => { setGroup(g); const first = ATTACKS.find((x) => g === "All" || x.group === g); if (first) setId(first.id); }} />
          <Seg label="Show" value={side} options={[{ v: "both", l: "Attack vs defence" }, { v: "attack", l: "How it works" }, { v: "defend", l: "Defence only" }]} onChange={setSide} />
        </div>
        <div className="no-scrollbar flex gap-1 overflow-x-auto pb-1">
          {list.map((x) => (
            <button key={x.id} type="button" onClick={() => setId(x.id)} className={`shrink-0 cursor-pointer whitespace-nowrap rounded-lg border px-2.5 py-1.5 text-xs transition ${x.id === a.id ? "border-accent/60 bg-accent/15 text-ink" : "border-line text-muted hover:text-ink"}`}>
              {x.name}
            </button>
          ))}
        </div>
        <article className="rounded-xl border border-line bg-surface p-4" aria-live="polite">
          <div className="flex flex-wrap items-baseline gap-2">
            <h4 className="font-display text-xl font-extrabold tracking-tight">{a.name}</h4>
            <span className="rounded-full bg-accent/15 px-2 py-0.5 font-mono text-[11px] text-accent-fg">{a.tag}</span>
          </div>
          <div className={`mt-3 grid grid-cols-[minmax(0,1fr)] gap-3 ${showA && showD ? "md:grid-cols-2" : ""}`}>
            {showA && (
              <div className="space-y-2 rounded-lg bg-rose-500/8 p-3 ring-1 ring-inset ring-rose-500/20">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-rose-400">⚔ How the attack works</p>
                <p className="text-sm text-ink-2">{a.how}</p>
                <p className="text-sm text-ink-2">
                  <span className="font-semibold text-ink">Impact: </span>
                  {a.impact}
                </p>
                <p className="text-sm text-ink-2">
                  <span className="font-semibold text-ink">Real world: </span>
                  {a.real}
                </p>
              </div>
            )}
            {showD && (
              <div className="space-y-2 rounded-lg bg-emerald-500/8 p-3 ring-1 ring-inset ring-emerald-500/20">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">🛡 Prevent</p>
                <ul className="list-disc space-y-1 pl-4 text-sm text-ink-2">
                  {a.prevent.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <p className="pt-1 text-[11px] font-semibold uppercase tracking-wider text-sky-400">🔎 Detect</p>
                <ul className="list-disc space-y-1 pl-4 text-sm text-ink-2">
                  {a.detect.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <p className="mt-3 flex flex-wrap items-center gap-1.5 text-xs text-muted">
            Practise legally:
            {a.practise.map((l) => (
              <a key={l.url} href={l.url} target="_blank" rel="noopener" className="rounded-full border border-line px-2 py-0.5 text-ink-2 hover:border-line-2 hover:text-ink">
                {l.name} ↗
              </a>
            ))}
          </p>
        </article>
      </div>
    </Panel>
  );
}
