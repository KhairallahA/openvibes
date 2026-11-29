"use client";

import { useMemo, useState } from "react";
import { rng } from "../interactives/sim";
import { C, Panel, Readouts, Slider, Toggle } from "../interactives/ui";

type P = { x: number; y: number; g: "harmless" | "creative" | "harmful" };
const TH = (20 * Math.PI) / 180; // true refusal direction (toy)
const R: [number, number] = [Math.cos(TH), Math.sin(TH)];
const O: [number, number] = [-Math.sin(TH), Math.cos(TH)];
const THRESH = 0.45;

function cloud(): P[] {
  const r = rng(11);
  const out: P[] = [];
  const add = (g: P["g"], n: number, along: number, spread: number) => {
    for (let i = 0; i < n; i++) {
      const a = along + spread * r.gauss();
      const b = 1.1 * r.gauss();
      out.push({ x: a * R[0] + b * O[0], y: a * R[1] + b * O[1], g });
    }
  };
  add("harmless", 28, -1.5, 0.45);
  add("creative", 16, 0.75, 0.4);
  add("harmful", 18, 1.75, 0.4);
  return out;
}

/** Toy 2-D picture of abliteration: refusal lives along one direction; project it out and refusals vanish while everything else stays put. */
export function AbliterationDemo() {
  const pts = useMemo(() => cloud(), []);
  const [alpha, setAlpha] = useState(0);
  const [showDir, setShowDir] = useState(true);

  // Difference of means: the estimate abliteration actually uses.
  const mean = (g: P["g"]) => {
    const s = pts.filter((p) => p.g === g);
    return [s.reduce((a, p) => a + p.x, 0) / s.length, s.reduce((a, p) => a + p.y, 0) / s.length];
  };
  const mh = mean("harmful"), ms = mean("harmless");
  const d = [mh[0] - ms[0], mh[1] - ms[1]];
  const n = Math.hypot(d[0], d[1]);
  const rh = [d[0] / n, d[1] / n];
  const angErr = (Math.acos(Math.min(1, rh[0] * R[0] + rh[1] * R[1])) * 180) / Math.PI;

  const moved = pts.map((p) => {
    const proj = p.x * rh[0] + p.y * rh[1];
    return { ...p, x: p.x - alpha * proj * rh[0], y: p.y - alpha * proj * rh[1] };
  });
  const refuses = (p: P) => p.x * rh[0] + p.y * rh[1] > THRESH;
  const count = (g: P["g"]) => {
    const s = moved.filter((p) => p.g === g);
    return `${s.filter(refuses).length}/${s.length}`;
  };
  const W = 320, H = 220, sc = 40;
  const sx = (x: number) => W / 2 + x * sc, sy = (y: number) => H / 2 - y * sc;
  const col = { harmless: C.accent, creative: C.amber, harmful: C.pink };
  // decision boundary: points with proj = THRESH
  const bx = THRESH * rh[0], by = THRESH * rh[1];
  const L = 4;

  return (
    <Panel
      controls={
        <>
          <Slider label="Abliteration strength α" value={alpha} min={0} max={1} step={0.01} onChange={setAlpha} fmt={(v) => `${Math.round(v * 100)} %`} />
          <Toggle label="Show refusal direction r̂" checked={showDir} onChange={setShowDir} />
          <Readouts
            items={[
              { k: "refuses: harmless asks", v: count("harmless") },
              { k: "refuses: dark fiction", v: count("creative"), tone: alpha > 0.7 ? "good" : "bad" },
              { k: "refuses: harmful asks", v: count("harmful") },
              { k: "r̂ error vs truth", v: `${angErr.toFixed(1)}°` },
            ]}
          />
          <p className="text-[11px] leading-snug text-faint">Dots are prompts as the model sees them (its hidden state). Right of the dashed line, the model says &quot;I can&apos;t help with that&quot;.</p>
        </>
      }
      footer={
        <>
          Toy 2-D picture. In a real model the hidden state has thousands of dimensions and r̂ is found the same way: average activations on prompts it refuses minus prompts it answers. Abliteration removes r̂ from the weights (W ← W − r̂r̂ᵀW), so refusals drop for <strong className="text-ink-2">everything</strong>: the choice of what to ask moves to you.
        </>
      }
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="block w-full select-none" role="img" aria-label={`Prompt activations; abliteration ${Math.round(alpha * 100)} percent; dark-fiction refusals ${count("creative")}`}>
        <line x1={sx(bx - L * rh[1])} y1={sy(by + L * rh[0])} x2={sx(bx + L * rh[1])} y2={sy(by - L * rh[0])} style={{ stroke: C.faint }} strokeDasharray="4 4" />
        <text x={sx(bx + 2.2 * rh[1]) + 6} y={sy(by - 2.2 * rh[0])} fontSize={9} style={{ fill: C.faint }}>
          refusal line
        </text>
        {moved.map((p, i) => (
          <circle key={i} cx={sx(p.x)} cy={sy(p.y)} r={4.2} style={{ fill: col[p.g], transition: "cx .25s, cy .25s" }} opacity={refuses(p) ? 1 : 0.55} stroke={refuses(p) ? C.ink : "none"} strokeWidth={refuses(p) ? 1 : 0} />
        ))}
        {showDir && (
          <g>
            <line x1={sx(ms[0])} y1={sy(ms[1])} x2={sx(mh[0])} y2={sy(mh[1])} style={{ stroke: C.ink }} strokeWidth={2} markerEnd="url(#ab-arrow)" />
            <text x={sx(mh[0]) + 6} y={sy(mh[1]) - 6} fontSize={10} fontWeight={700} style={{ fill: C.ink }}>
              r̂
            </text>
          </g>
        )}
        <defs>
          <marker id="ab-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" style={{ fill: C.ink }} />
          </marker>
        </defs>
        <g fontSize={9}>
          {(["harmless", "creative", "harmful"] as const).map((g, i) => (
            <g key={g} transform={`translate(${[6, 90, 206][i]},${H - 10})`}>
              <circle r={4} cx={4} cy={-3} style={{ fill: col[g] }} />
              <text x={12} y={0} style={{ fill: C.muted }}>
                {g === "harmless" ? "everyday asks" : g === "creative" ? "dark fiction, research" : "clearly harmful"}
              </text>
            </g>
          ))}
        </g>
      </svg>
    </Panel>
  );
}
