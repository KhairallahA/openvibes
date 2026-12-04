"use client";

import { useMemo, useState } from "react";
import { Panel, Seg } from "../interactives/ui";
import { OSI, PORTS } from "./ports";

export default function PortExplainer() {
  const [view, setView] = useState<"ports" | "osi">("ports");
  const [q, setQ] = useState("");
  const [sel, setSel] = useState("HTTPS");
  const [layer, setLayer] = useState(4);
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? PORTS.filter((p) => `${p.port} ${p.name} ${p.what}`.toLowerCase().includes(s)) : PORTS;
  }, [q]);
  const p = PORTS.find((x) => x.name === sel) ?? PORTS[0];
  const o = OSI.find((x) => x.n === layer) ?? OSI[0];

  return (
    <Panel
      footer={
        view === "ports" ? (
          <span>
            “Clear text” means anyone on the network path can read it. The Wireshark filter shows that protocol in a capture of <strong>your own</strong> traffic.
          </span>
        ) : (
          <span>Attackers and defenders work at every layer. TCP/IP squeezes the seven OSI layers into four.</span>
        )
      }
    >
      <div className="space-y-3 p-1 sm:p-2">
        <Seg label="View" value={view} options={[{ v: "ports", l: "Ports & protocols" }, { v: "osi", l: "OSI vs TCP/IP" }]} onChange={setView} />
        {view === "ports" ? (
          <div className="grid grid-cols-[minmax(0,1fr)] gap-3 md:grid-cols-[13rem_minmax(0,1fr)]">
            <div className="min-w-0">
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search: 445, dns, rdp…" aria-label="Search ports" className="w-full rounded-lg border border-line bg-surface px-3 py-1.5 text-sm outline-none focus:border-accent/60" />
              <ul className="no-scrollbar mt-2 flex gap-1 overflow-x-auto md:max-h-80 md:flex-col md:overflow-y-auto">
                {list.map((x) => (
                  <li key={x.name} className="shrink-0">
                    <button type="button" onClick={() => setSel(x.name)} className={`flex w-full cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-1.5 text-left text-xs transition ${x.name === p.name ? "border-accent/60 bg-accent/15 text-ink" : "border-line text-muted hover:text-ink"}`}>
                      <span className="font-mono text-accent-fg">{x.port}</span>
                      <span className="whitespace-nowrap">{x.name}</span>
                    </button>
                  </li>
                ))}
                {list.length === 0 && <li className="text-xs text-faint">No match.</li>}
              </ul>
            </div>
            <article className="min-w-0 rounded-xl border border-line bg-surface p-4" aria-live="polite">
              <div className="flex flex-wrap items-baseline gap-2">
                <h4 className="font-display text-2xl font-extrabold tracking-tight">{p.name}</h4>
                <span className="font-mono text-sm text-accent-fg">{p.port}</span>
                <span className="text-xs text-faint">
                  {p.proto} · layer {p.layer}
                </span>
                <span className={`ml-auto rounded-full px-2 py-0.5 text-[11px] font-semibold ${p.plain ? "bg-rose-500/15 text-rose-400" : "bg-emerald-500/15 text-emerald-400"}`}>{p.plain ? "clear text" : "encrypted / authenticated"}</span>
              </div>
              <p className="mt-2 text-sm text-ink-2">{p.what}</p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                <div className="rounded-lg bg-rose-500/8 p-3 ring-1 ring-inset ring-rose-500/20">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-rose-400">Why attackers care</p>
                  <p className="mt-1 text-sm text-ink-2">{p.risk}</p>
                </div>
                <div className="rounded-lg bg-emerald-500/8 p-3 ring-1 ring-inset ring-emerald-500/20">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">How defenders protect it</p>
                  <p className="mt-1 text-sm text-ink-2">{p.defend}</p>
                </div>
              </div>
              <p className="mt-3 text-xs text-muted">
                Wireshark display filter: <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-ink">{p.filter}</code>
              </p>
            </article>
          </div>
        ) : (
          <div className="grid grid-cols-[minmax(0,1fr)] gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
            <ol className="space-y-1">
              {OSI.map((x) => (
                <li key={x.n}>
                  <button type="button" onClick={() => setLayer(x.n)} className={`grid w-full cursor-pointer grid-cols-[2rem_minmax(0,1fr)_6.5rem] items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-xs transition ${x.n === layer ? "border-accent/60 bg-accent/15" : "border-line hover:border-line-2"}`}>
                    <span className="font-mono text-accent-fg">L{x.n}</span>
                    <span className="truncate font-semibold text-ink">{x.name}</span>
                    <span className="truncate text-right text-faint">{x.tcpip}</span>
                  </button>
                </li>
              ))}
            </ol>
            <article className="min-w-0 rounded-xl border border-line bg-surface p-4" aria-live="polite">
              <p className="font-mono text-xs text-accent-fg">OSI layer {o.n} · TCP/IP: {o.tcpip}</p>
              <h4 className="mt-1 font-display text-2xl font-extrabold tracking-tight">{o.name}</h4>
              <dl className="mt-3 space-y-2 text-sm">
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-faint">Examples</dt>
                  <dd className="text-ink-2">{o.ex}</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-rose-400">Typical attacks</dt>
                  <dd className="text-ink-2">{o.attack}</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-emerald-400">Defences</dt>
                  <dd className="text-ink-2">{o.defend}</dd>
                </div>
              </dl>
            </article>
          </div>
        )}
      </div>
    </Panel>
  );
}
