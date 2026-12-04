"use client";

import { useState } from "react";
import { Btn, Panel } from "../interactives/ui";

const PHASES = ["Prepare", "Detect & analyse", "Contain", "Eradicate", "Recover", "Lessons learned"] as const;
type Ph = (typeof PHASES)[number];
const ACTIONS: { a: string; p: Ph; why: string }[] = [
  { a: "Keep offline, tested backups and an incident contact list", p: "Prepare", why: "Everything that happens later depends on what existed before the incident." },
  { a: "Run a tabletop exercise for a ransomware scenario", p: "Prepare", why: "Rehearsal finds the gaps while nothing is on fire." },
  { a: "EDR alerts: mass file renames on the finance file server", p: "Detect & analyse", why: "Detection: an alert that needs triage." },
  { a: "Confirm scope: which hosts, which accounts, when did it start?", p: "Detect & analyse", why: "Analysis decides how big the response must be." },
  { a: "Isolate infected hosts from the network (keep them powered on)", p: "Contain", why: "Stops the spread while preserving memory evidence." },
  { a: "Disable the compromised admin account and revoke its sessions", p: "Contain", why: "Cuts off the attacker's access path." },
  { a: "Remove persistence: malicious services, tasks and accounts", p: "Eradicate", why: "If you skip this, the attacker comes straight back." },
  { a: "Patch the exposed VPN appliance that was the entry point", p: "Eradicate", why: "Close the door they came in through." },
  { a: "Restore systems from clean backups and monitor closely", p: "Recover", why: "Return to normal operations, watching for re-infection." },
  { a: "Reset passwords for all accounts that touched infected hosts", p: "Eradicate", why: "Assume credentials on those hosts were stolen; old passwords are part of the attacker's foothold." },
  { a: "Bring services back in business-priority order and verify restored data", p: "Recover", why: "Critical services first, checking nothing restored is still tampered with." },
  { a: "Write the post-incident report with owners and deadlines", p: "Lessons learned", why: "Turns a bad day into lasting improvements." },
  { a: "Add a detection for the technique you missed", p: "Lessons learned", why: "Feeds what you learned back into preparation." },
];
// a fixed shuffled order so the server and client render the same thing
const ORDER = [6, 2, 10, 4, 0, 12, 8, 3, 11, 5, 1, 9, 7];

export default function IrOrder() {
  const [pick, setPick] = useState<Record<number, Ph>>({});
  const [checked, setChecked] = useState(false);
  const right = ACTIONS.filter((x, i) => pick[i] === x.p).length;
  const allSet = Object.keys(pick).length === ACTIONS.length;

  return (
    <Panel
      footer={
        <span>
          These are the classic incident-handling phases. NIST SP 800-61 Rev. 3 (2025) now frames the same work around the CSF 2.0 functions (Govern, Identify, Protect, Detect, Respond, Recover), but every responder still thinks in this order.
        </span>
      }
    >
      <div className="space-y-3 p-1 sm:p-2">
        <p className="text-sm text-ink-2">A ransomware incident, out of order. Put each action in its phase.</p>
        <ol className="space-y-2">
          {ORDER.map((i) => {
            const x = ACTIONS[i];
            const ok = checked && pick[i] === x.p;
            const bad = checked && pick[i] !== x.p;
            return (
              <li key={i} className={`rounded-xl border p-3 transition ${ok ? "border-emerald-500/50 bg-emerald-500/5" : bad ? "border-rose-500/50 bg-rose-500/5" : "border-line bg-surface"}`}>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-ink">{x.a}</p>
                  <select
                    value={pick[i] ?? ""}
                    onChange={(e) => {
                      setChecked(false);
                      setPick((p) => ({ ...p, [i]: e.target.value as Ph }));
                    }}
                    aria-label={`Phase for: ${x.a}`}
                    className="w-full shrink-0 cursor-pointer rounded-lg border border-line bg-bg px-2 py-1.5 text-xs text-ink sm:w-44"
                  >
                    <option value="" disabled>
                      Choose a phase…
                    </option>
                    {PHASES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
                {checked && (
                  <p className={`mt-1.5 text-xs ${ok ? "text-emerald-400" : "text-rose-400"}`}>
                    {ok ? "✓ " : `✗ ${x.p}: `}
                    <span className="text-ink-2">{x.why}</span>
                  </p>
                )}
              </li>
            );
          })}
        </ol>
        <div className="flex flex-wrap items-center gap-3">
          <Btn primary disabled={!allSet} onClick={() => setChecked(true)}>
            Check my plan
          </Btn>
          <Btn onClick={() => { setPick({}); setChecked(false); }}>Reset</Btn>
          {checked && (
            <span className="font-mono text-sm text-accent-fg" aria-live="polite">
              {right}/{ACTIONS.length} correct
            </span>
          )}
          {!allSet && <span className="text-xs text-faint">{ACTIONS.length - Object.keys(pick).length} left to place</span>}
        </div>
      </div>
    </Panel>
  );
}
