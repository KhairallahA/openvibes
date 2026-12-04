"use client";

import { useMemo, useState } from "react";
import { Panel } from "../interactives/ui";
import { GLOSSARY, type TermCat } from "./terms";

const CATS = ["All", ...new Set(GLOSSARY.map((g) => g.c))] as ("All" | TermCat)[];

export default function Glossary() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<"All" | TermCat>("All");
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return GLOSSARY.filter((g) => (cat === "All" || g.c === cat) && (!s || `${g.t} ${g.d}`.toLowerCase().includes(s))).sort((a, b) => a.t.localeCompare(b.t));
  }, [q, cat]);

  return (
    <Panel footer={<span>{GLOSSARY.length} terms. Search matches both the term and its definition.</span>}>
      <div className="space-y-3 p-1 sm:p-2">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search: hash, SIEM, Kerberos, prompt…" aria-label="Search the glossary" className="w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm outline-none focus:border-accent/60" />
        <div className="flex flex-wrap gap-1">
          {CATS.map((c) => (
            <button key={c} type="button" onClick={() => setCat(c)} aria-pressed={cat === c} className={`cursor-pointer rounded-lg border px-2.5 py-1 text-xs transition ${cat === c ? "border-accent/60 bg-accent/15 text-ink" : "border-line text-muted hover:text-ink"}`}>
              {c}
            </button>
          ))}
        </div>
        <p className="text-xs text-faint" aria-live="polite">
          {list.length} term{list.length === 1 ? "" : "s"}
        </p>
        <dl className="grid max-h-[28rem] grid-cols-[minmax(0,1fr)] gap-1.5 overflow-y-auto pr-1 sm:grid-cols-2">
          {list.map((g) => (
            <div key={g.t} className="rounded-xl border border-line bg-surface px-3 py-2">
              <dt className="flex items-baseline justify-between gap-2">
                <span className="text-sm font-semibold text-ink">{g.t}</span>
                <span className="shrink-0 text-[10px] uppercase tracking-wider text-faint">{g.c}</span>
              </dt>
              <dd className="mt-0.5 text-xs leading-relaxed text-ink-2">{g.d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Panel>
  );
}
