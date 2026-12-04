"use client";

import { useState } from "react";
import { Panel, Readouts } from "../interactives/ui";

const WHO = ["Owner", "Group", "Others"] as const;
const BITS = [
  { k: "r", v: 4, l: "read" },
  { k: "w", v: 2, l: "write" },
  { k: "x", v: 1, l: "execute" },
] as const;
const PRESETS: { l: string; m: number[]; s?: boolean; note: string }[] = [
  { l: "644 file", m: [6, 4, 4], note: "Normal file: owner edits, everyone reads." },
  { l: "600 SSH key", m: [6, 0, 0], note: "Private keys must be owner-only or SSH refuses them." },
  { l: "755 script", m: [7, 5, 5], note: "Program anyone may run, only the owner may change." },
  { l: "777 danger", m: [7, 7, 7], note: "Anyone can change it: never do this on a server." },
  { l: "4755 setuid", m: [7, 5, 5], s: true, note: "Runs with the owner's rights. Fine for a few system binaries; dangerous anywhere else." },
];

export default function PermissionCalc() {
  const [m, setM] = useState([6, 4, 4]);
  const [suid, setSuid] = useState(false);
  const [isDir, setIsDir] = useState(false);
  const toggle = (who: number, v: number) => setM((cur) => cur.map((x, i) => (i === who ? x ^ v : x)));
  const sym = (isDir ? "d" : "-") + m.map((x, i) => BITS.map((b) => (x & b.v ? (b.k === "x" && i === 0 && suid ? "s" : b.k) : b.k === "x" && i === 0 && suid ? "S" : "-")).join("")).join("");
  const octal = `${suid ? "4" : ""}${m.join("")}`;
  const warnings: string[] = [];
  if (m[2] & 2) warnings.push(isDir ? "World-writable directory: anyone can add or delete files here (unless the sticky bit is set, as on /tmp)." : "World-writable file: any user on the system can change it. If root runs it, that is a privilege-escalation path.");
  if (suid) warnings.push("setuid: the program runs as its owner. Unexpected setuid files are a classic thing defenders audit for.");
  if (!isDir && m[0] & 1 && m[2] & 1 && m[2] & 2) warnings.push("Executable and writable by everyone: the worst combination.");
  if (m[0] === 0) warnings.push("The owner cannot even read it; probably a mistake.");
  const note = PRESETS.find((p) => p.m.join("") === m.join("") && !!p.s === suid)?.note;

  return (
    <Panel
      controls={
        <div className="space-y-3">
          <p className="text-xs text-ink-2">Presets</p>
          <div className="flex flex-wrap gap-1">
            {PRESETS.map((p) => (
              <button key={p.l} type="button" onClick={() => { setM(p.m); setSuid(!!p.s); }} className="cursor-pointer rounded-lg border border-line px-2 py-1 font-mono text-[11px] text-muted hover:border-line-2 hover:text-ink">
                {p.l}
              </button>
            ))}
          </div>
          <label className="flex cursor-pointer items-center justify-between text-xs text-ink-2">
            It is a directory
            <input type="checkbox" checked={isDir} onChange={(e) => setIsDir(e.target.checked)} className="size-4 accent-[var(--accent-fg)]" />
          </label>
          <label className="flex cursor-pointer items-center justify-between text-xs text-ink-2">
            setuid bit (4000)
            <input type="checkbox" checked={suid} onChange={(e) => setSuid(e.target.checked)} className="size-4 accent-[var(--accent-fg)]" />
          </label>
          <Readouts items={[{ k: "octal", v: octal, tone: "accent" }, { k: "ls -l", v: sym }]} />
        </div>
      }
      footer={
        <span>
          Find risky files on your own machine: <code className="font-mono">find / -perm -4000 -type f 2&gt;/dev/null</code> (setuid) and <code className="font-mono">find / -xdev -perm -0002 -type f 2&gt;/dev/null</code> (world-writable).
        </span>
      }
    >
      <div className="p-1 sm:p-2">
        <table className="w-full table-fixed border-separate border-spacing-1 text-center text-xs">
          <thead>
            <tr>
              <th className="w-20" />
              {BITS.map((b) => (
                <th key={b.k} className="font-normal text-faint">
                  {b.l} ({b.v})
                </th>
              ))}
              <th className="w-12 font-normal text-faint">sum</th>
            </tr>
          </thead>
          <tbody>
            {WHO.map((w, i) => (
              <tr key={w}>
                <th className="text-left font-semibold text-ink-2">{w}</th>
                {BITS.map((b) => {
                  const on = !!(m[i] & b.v);
                  return (
                    <td key={b.k}>
                      <button type="button" aria-pressed={on} aria-label={`${w} ${b.l}`} onClick={() => toggle(i, b.v)} className={`h-10 w-full cursor-pointer rounded-lg border font-mono text-base transition ${on ? "border-accent/60 bg-accent/20 text-ink" : "border-line text-faint hover:border-line-2"}`}>
                        {on ? b.k : "-"}
                      </button>
                    </td>
                  );
                })}
                <td className="font-mono text-lg text-accent-fg">{m[i]}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-3 rounded-lg bg-surface-2 px-3 py-2 font-mono text-xs text-ink-2">
          chmod {octal} {isDir ? "mydir/" : "myfile"}
        </p>
        {note && <p className="mt-2 text-sm text-ink-2">{note}</p>}
        <ul className="mt-2 space-y-1.5" aria-live="polite">
          {warnings.map((w) => (
            <li key={w} className="rounded-lg bg-rose-500/10 px-3 py-2 text-xs text-rose-400 ring-1 ring-inset ring-rose-500/25">
              ⚠ {w}
            </li>
          ))}
          {warnings.length === 0 && <li className="rounded-lg bg-emerald-500/10 px-3 py-2 text-xs text-emerald-400 ring-1 ring-inset ring-emerald-500/25">✓ No obvious red flags.</li>}
        </ul>
      </div>
    </Panel>
  );
}
