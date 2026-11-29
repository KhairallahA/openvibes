"use client";

import { useState } from "react";
import type { Plan } from "@/lib/guides";
import { Panel, Readouts, Slider } from "../interactives/ui";

/** Paid chat plans (public list prices) vs running an open model on hardware you already own. */
export function CostCompare({ plans }: { plans: Plan[] }) {
  const [on, setOn] = useState<string[]>(plans.slice(0, 1).map((p) => p.name));
  const [months, setMonths] = useState(12);
  const [watts, setWatts] = useState(250);
  const [hours, setHours] = useState(2);
  const [kwh, setKwh] = useState(0.18);
  const monthly = plans.filter((p) => on.includes(p.name)).reduce((a, p) => a + p.price, 0);
  const paid = monthly * months;
  const power = (watts / 1000) * hours * 30.4 * months * kwh;
  const max = Math.max(paid, power, 1);
  const bar = (v: number) => `${Math.max(0.6, (v / max) * 100)}%`;

  return (
    <Panel
      controls={
        <>
          <fieldset>
            <legend className="mb-1.5 text-xs text-ink-2">Paid plans you&apos;d otherwise pay for</legend>
            <div className="space-y-1">
              {plans.map((p) => (
                <label key={p.name} className="flex cursor-pointer items-center gap-2 text-xs text-ink-2">
                  <input type="checkbox" checked={on.includes(p.name)} onChange={(e) => setOn(e.target.checked ? [...on, p.name] : on.filter((x) => x !== p.name))} className="size-4 accent-[var(--accent-fg)]" />
                  <span className="min-w-0 flex-1">{p.name}</span>
                  <span className="font-mono text-ink">${p.price}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <Slider label="Months" value={months} min={1} max={36} step={1} onChange={setMonths} fmt={(v) => `${v}`} />
          <Slider label="Machine power while generating" value={watts} min={20} max={600} step={10} onChange={setWatts} fmt={(v) => `${v} W`} />
          <Slider label="Hours of use per day" value={hours} min={0.5} max={12} step={0.5} onChange={setHours} fmt={(v) => `${v} h`} />
          <Slider label="Electricity price" value={kwh} min={0.05} max={0.5} step={0.01} onChange={setKwh} fmt={(v) => `$${v.toFixed(2)}/kWh`} />
        </>
      }
      footer={
        <>
          Plan prices are the public monthly list prices, before tax; links in the table below. The local side assumes hardware you already own and counts only electricity. A MacBook draws far less than 250 W; a gaming GPU under load can draw more.
        </>
      }
    >
      <div className="p-1 sm:p-2">
        <div className="space-y-4">
          <div>
            <div className="flex items-baseline justify-between gap-2 text-sm">
              <span className="text-ink-2">Paid subscriptions</span>
              <span className="font-mono text-lg font-bold text-rose-400">${paid.toLocaleString("en-US", { maximumFractionDigits: 0 })}</span>
            </div>
            <div className="mt-1 h-4 overflow-hidden rounded-full bg-surface-2">
              <div className="h-full rounded-full bg-rose-400/80 transition-all" style={{ width: bar(paid) }} />
            </div>
          </div>
          <div>
            <div className="flex items-baseline justify-between gap-2 text-sm">
              <span className="text-ink-2">Open model on your machine (electricity)</span>
              <span className="font-mono text-lg font-bold text-emerald-400">${power.toFixed(2)}</span>
            </div>
            <div className="mt-1 h-4 overflow-hidden rounded-full bg-surface-2">
              <div className="h-full rounded-full bg-emerald-400/80 transition-all" style={{ width: bar(power) }} />
            </div>
          </div>
        </div>
        <div className="mt-5">
          <Readouts
            items={[
              { k: "paid per month", v: `$${monthly.toFixed(2)}` },
              { k: "local per month", v: `$${(power / months).toFixed(2)}` },
              { k: `saved over ${months} mo`, v: `$${Math.max(0, paid - power).toLocaleString("en-US", { maximumFractionDigits: 0 })}`, tone: "good" },
              { k: "models & software", v: "$0" },
            ]}
          />
        </div>
      </div>
    </Panel>
  );
}
