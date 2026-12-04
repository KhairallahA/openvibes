"use client";

import { useMemo, useState } from "react";
import { Panel, Seg } from "../interactives/ui";
import { EVENTS, type WinEvent } from "./events";

const TAGS: { v: "all" | WinEvent["tag"]; l: string }[] = [
  { v: "all", l: "All" },
  { v: "logon", l: "Logons" },
  { v: "account", l: "Accounts" },
  { v: "process", l: "Processes" },
  { v: "persistence", l: "Persistence" },
  { v: "kerberos", l: "Kerberos / NTLM" },
  { v: "tamper", l: "Tampering" },
];

export default function EventIdLookup() {
  const [q, setQ] = useState("");
  const [tag, setTag] = useState<(typeof TAGS)[number]["v"]>("all");
  const [open, setOpen] = useState<string | null>("4625");
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return EVENTS.filter((e) => (tag === "all" || e.tag === tag) && (!s || `${e.id} ${e.name} ${e.why} ${e.look}`.toLowerCase().includes(s)));
  }, [q, tag]);

  return (
    <Panel footer={<span>Defaults matter: process command lines (4688) and PowerShell script blocks (4104) are off until you enable them with audit policy, and Sysmon must be installed.</span>}>
      <div className="space-y-3 p-1 sm:p-2">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search an ID or word: 4625, lockout, service…" aria-label="Search Windows event IDs" className="w-full rounded-lg border border-line bg-surface px-3 py-1.5 text-sm outline-none focus:border-accent/60" />
        <Seg label="Category" value={tag} options={TAGS} onChange={setTag} />
        <ul className="grid grid-cols-[minmax(0,1fr)] gap-1.5">
          {list.map((e) => {
            const isOpen = open === e.id;
            return (
              <li key={e.id} className="rounded-xl border border-line bg-surface">
                <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : e.id)} className="flex w-full cursor-pointer items-center gap-3 px-3 py-2 text-left">
                  <span className="w-28 shrink-0 font-mono text-sm font-semibold text-accent-fg">{e.id}</span>
                  <span className="min-w-0 flex-1 truncate text-sm text-ink">{e.name}</span>
                  <span className="hidden shrink-0 text-[11px] text-faint sm:inline">{e.log}</span>
                  <span className={`text-faint transition ${isOpen ? "rotate-180" : ""}`}>⌄</span>
                </button>
                {isOpen && (
                  <div className="grid gap-2 border-t border-line px-3 py-2.5 text-sm sm:grid-cols-2">
                    <p className="text-ink-2">
                      <span className="block text-[11px] uppercase tracking-wider text-faint">What it records</span>
                      {e.why}
                    </p>
                    <p className="text-ink-2">
                      <span className="block text-[11px] uppercase tracking-wider text-amber-400">What to hunt for</span>
                      {e.look}
                    </p>
                  </div>
                )}
              </li>
            );
          })}
          {list.length === 0 && <li className="text-sm text-faint">No event matches.</li>}
        </ul>
      </div>
    </Panel>
  );
}
