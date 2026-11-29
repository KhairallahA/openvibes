"use client";

import { useState } from "react";
import { Panel, Readouts, Slider, Toggle } from "../interactives/ui";
import { DEVICES, QUANTS, estimate, type QuantName } from "./hw";

type Pick = { id: string; name: string; params: number; active?: number };

/** "Will it run on my machine?": params × bits → GB, plus KV cache, against real hardware presets. */
export function VramCalc({ models }: { models: Pick[] }) {
  const [mid, setMid] = useState(models[0]?.id ?? "custom");
  const [custom, setCustom] = useState(8);
  const [quant, setQuant] = useState<QuantName>("Q4_K_M");
  const [ctx, setCtx] = useState(8192);
  const [kvQ8, setKvQ8] = useState(false);
  const [devId, setDevId] = useState("air16");

  const m = models.find((x) => x.id === mid);
  const params = m ? m.params : custom;
  const active = m?.active;
  const q = QUANTS.find((x) => x.q === quant)!;
  const dev = DEVICES.find((d) => d.id === devId)!;
  const e = estimate({ params, active, bpw: q.bpw, ctx, kvQ8, dev });
  const pct = (v: number) => `${Math.min(100, (v / Math.max(dev.mem, e.total)) * 100)}%`;
  const fitsAll = models
    .map((x) => ({ x, r: estimate({ params: x.params, active: x.active, bpw: 4.9, ctx: 8192, kvQ8: false, dev }) }))
    .filter((y) => y.r.verdict === "fits")
    .sort((a, b) => b.x.params - a.x.params);
  const fits = fitsAll.slice(0, 6);
  const verdictText = e.verdict === "fits" ? "Runs fully in fast memory" : e.verdict === "offload" ? "Runs, but spills into system RAM (slow)" : "Won't fit on this machine";

  return (
    <Panel
      controls={
        <>
          <label className="block text-xs text-ink-2">
            Model
            <select value={mid} onChange={(ev) => setMid(ev.target.value)} className="mt-1 block w-full cursor-pointer rounded-lg border border-line bg-bg px-2 py-1.5 text-sm text-ink">
              {models.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.name} ({x.active ? `${x.params}B, ${x.active}B active` : `${x.params}B`})
                </option>
              ))}
              <option value="custom">Custom size…</option>
            </select>
          </label>
          {!m && <Slider label="Parameters" value={custom} min={0.5} max={400} step={0.5} onChange={setCustom} fmt={(v) => `${v}B`} />}
          <label className="block text-xs text-ink-2">
            Your machine
            <select value={devId} onChange={(ev) => setDevId(ev.target.value)} className="mt-1 block w-full cursor-pointer rounded-lg border border-line bg-bg px-2 py-1.5 text-sm text-ink">
              {DEVICES.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.label}
                </option>
              ))}
            </select>
          </label>
          <div role="radiogroup" aria-label="Quantization">
            <p className="mb-1.5 text-xs text-ink-2">Quantization (bits per weight)</p>
            <div className="flex flex-wrap gap-1">
              {QUANTS.map((o) => (
                <button
                  key={o.q}
                  type="button"
                  role="radio"
                  aria-checked={quant === o.q}
                  onClick={() => setQuant(o.q)}
                  className={`cursor-pointer rounded-lg border px-2 py-1 font-mono text-[11px] transition ${quant === o.q ? "border-accent/60 bg-accent/15 text-ink" : "border-line text-muted hover:border-line-2 hover:text-ink"}`}
                >
                  {o.q}
                </button>
              ))}
            </div>
            <p className="mt-1 text-[11px] text-faint">
              {q.bpw} bits/weight · {q.note}
            </p>
          </div>
          <Slider label="Context length" value={Math.log2(ctx)} min={11} max={17} step={1} onChange={(v) => setCtx(2 ** v)} fmt={() => `${ctx >= 1024 ? `${ctx / 1024}k` : ctx} tokens`} />
          <Toggle label="8-bit KV cache (halves context memory)" checked={kvQ8} onChange={setKvQ8} />
        </>
      }
      footer={
        <>
          Memory ≈ params × bits ÷ 8 + KV cache + ~0.6 GB buffers. KV cache is estimated from Llama-3-style models; speed is a rough upper bound from memory bandwidth ({dev.bw} GB/s here) ÷ bytes read per token. MoE models only read their active experts per token, so they run much faster than their size suggests.
        </>
      }
    >
      <div className="p-1 sm:p-2">
        <p className={`font-display text-2xl font-extrabold tracking-tight sm:text-3xl ${e.verdict === "fits" ? "text-emerald-400" : e.verdict === "offload" ? "text-amber-400" : "text-rose-400"}`}>{verdictText}</p>
        <p className="mt-1 text-sm text-muted">
          Needs ≈ <span className="font-mono text-ink">{e.total.toFixed(1)} GB</span> · this machine gives a model about <span className="font-mono text-ink">{dev.mem} GB</span>
        </p>
        <div className="mt-4 h-6 w-full overflow-hidden rounded-full bg-surface-2" role="img" aria-label={`Weights ${e.weights.toFixed(1)} GB, KV cache ${e.kv.toFixed(1)} GB, buffers ${e.overhead} GB, out of ${dev.mem} GB`}>
          <div className="flex h-full">
            <div style={{ width: pct(e.weights), background: "var(--accent-fg)" }} />
            <div style={{ width: pct(e.kv), background: "#a78bfa" }} />
            <div style={{ width: pct(e.overhead), background: "#94a3b8" }} />
          </div>
        </div>
        <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted">
          <span>
            <i className="mr-1 inline-block size-2 rounded-full align-middle" style={{ background: "var(--accent-fg)" }} />
            weights {e.weights.toFixed(1)} GB
          </span>
          <span>
            <i className="mr-1 inline-block size-2 rounded-full bg-violet-400 align-middle" />
            KV cache {e.kv.toFixed(1)} GB
          </span>
          <span>
            <i className="mr-1 inline-block size-2 rounded-full bg-slate-400 align-middle" />
            buffers {e.overhead} GB
          </span>
        </div>
        <div className="mt-4">
          <Readouts
            items={[
              { k: "weights", v: `${params}B × ${q.bpw} bits ÷ 8 = ${e.weights.toFixed(1)} GB` },
              { k: "est. speed", v: e.tps > 0 ? `≈ ${e.tps >= 10 ? Math.round(e.tps) : e.tps.toFixed(1)} tokens/s` : "—", tone: e.tps >= 15 ? "good" : e.tps > 0 ? undefined : "bad" },
              { k: "reading speed", v: e.tps >= 8 ? "faster than you read" : e.tps > 0 ? "slow but usable" : "won't load" },
              { k: "page models that fit", v: `${fitsAll.length} of ${models.length}` },
            ]}
          />
        </div>
        <div className="mt-4">
          <p className="text-xs uppercase tracking-wider text-faint">Biggest models on this page that fit your machine (Q4_K_M, 8k context)</p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {fits.length === 0 && <li className="text-sm text-muted">None at 4-bit. Try a smaller quant or a bigger machine.</li>}
            {fits.map(({ x }) => (
              <li key={x.id}>
                <a href={`#${x.id}`} className="inline-block rounded-full border border-line px-2.5 py-1 text-xs text-ink-2 transition hover:border-line-2 hover:text-ink">
                  {x.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Panel>
  );
}
