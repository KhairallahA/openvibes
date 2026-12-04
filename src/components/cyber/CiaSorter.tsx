"use client";

import { useState } from "react";
import { Btn, Panel } from "../interactives/ui";

type P = "C" | "I" | "A";
const NAMES: Record<P, string> = { C: "Confidentiality", I: "Integrity", A: "Availability" };
const CASES: { s: string; a: P; why: string; fix: string }[] = [
  { s: "A laptop with unencrypted patient records is stolen from a car.", a: "C", why: "Data was exposed to someone not allowed to see it.", fix: "Full-disk encryption (BitLocker / FileVault) and remote wipe." },
  { s: "Ransomware encrypts the file server; nobody can open invoices.", a: "A", why: "The data still exists, but authorised people cannot use it.", fix: "Tested offline backups, segmentation, EDR." },
  { s: "Someone changes the bank account number on a supplier invoice email.", a: "I", why: "Information was altered without authorisation.", fix: "Verify payment changes by phone, signed email, approval workflow." },
  { s: "A flood of junk traffic takes the online shop offline on sale day.", a: "A", why: "A denial-of-service attack stops legitimate users reaching the service.", fix: "DDoS protection / CDN, rate limiting, capacity planning." },
  { s: "An intern can read every employee's salary in the HR system.", a: "C", why: "Access control lets someone see data they do not need.", fix: "Least privilege and role-based access, regular access reviews." },
  { s: "A malicious package update quietly changes how a website calculates prices.", a: "I", why: "Code was modified so the system no longer behaves as intended.", fix: "Dependency pinning, code signing, SBOMs and review." },
  { s: "A misconfigured cloud bucket makes customer ID scans public.", a: "C", why: "Sensitive data became readable by anyone on the internet.", fix: "Block public access by default, posture scanning, alerts." },
  { s: "A power cut takes down the only server and there is no failover.", a: "A", why: "Not every availability problem is an attack: single points of failure count too.", fix: "Redundancy, UPS, backups and a tested recovery plan." },
  { s: "An attacker deletes log entries to hide what they did.", a: "I", why: "The record of events was tampered with, so it can no longer be trusted.", fix: "Forward logs to a separate SIEM, write-once storage, alert on event 1102." },
];

export default function CiaSorter() {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<P | null>(null);
  const [score, setScore] = useState({ right: 0, done: 0 });
  const c = CASES[i % CASES.length];
  const finished = score.done >= CASES.length;

  const choose = (p: P) => {
    if (pick) return;
    setPick(p);
    setScore((s) => ({ right: s.right + (p === c.a ? 1 : 0), done: s.done + 1 }));
  };
  const next = () => {
    setPick(null);
    setI((v) => v + 1);
  };
  const reset = () => {
    setPick(null);
    setI(0);
    setScore({ right: 0, done: 0 });
  };

  return (
    <Panel footer={<span>Most real incidents hit more than one property; pick the one that is hurt <em>first</em> or <em>most</em>.</span>}>
      <div className="p-2 sm:p-3">
        <div className="flex items-center justify-between gap-2 text-xs text-muted">
          <span>
            Scenario {Math.min(score.done + (pick ? 0 : 1), CASES.length)} / {CASES.length}
          </span>
          <span className="font-mono text-accent-fg">
            {score.right} / {score.done} correct
          </span>
        </div>
        {finished && pick === null ? (
          <div className="mt-4 rounded-xl border border-line bg-surface p-4 text-center">
            <p className="font-display text-2xl font-extrabold">
              {score.right} / {CASES.length}
            </p>
            <p className="mt-1 text-sm text-muted">{score.right >= 7 ? "You think like a defender already." : "Read the explanations again; the triad is the lens for everything that follows."}</p>
            <div className="mt-3">
              <Btn primary onClick={reset}>
                Start again
              </Btn>
            </div>
          </div>
        ) : (
          <>
            <p className="mt-3 rounded-xl border border-line bg-surface p-4 text-[15px] leading-relaxed text-ink">{c.s}</p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {(["C", "I", "A"] as P[]).map((p) => {
                const state = !pick ? "" : p === c.a ? "border-emerald-500/60 bg-emerald-500/10" : p === pick ? "border-rose-500/60 bg-rose-500/10" : "opacity-50";
                return (
                  <button key={p} type="button" onClick={() => choose(p)} disabled={!!pick} className={`cursor-pointer rounded-xl border border-line px-2 py-3 text-center transition hover:border-line-2 disabled:cursor-default ${state}`}>
                    <span className="block font-display text-xl font-extrabold text-accent-fg">{p}</span>
                    <span className="block text-[11px] text-ink-2 sm:text-xs">{NAMES[p]}</span>
                  </button>
                );
              })}
            </div>
            {pick && (
              <div className="mt-3 space-y-1.5 rounded-xl bg-surface-2 p-3 text-sm" aria-live="polite">
                <p className={pick === c.a ? "font-semibold text-emerald-400" : "font-semibold text-rose-400"}>{pick === c.a ? "Correct" : `Not quite: this is mainly ${NAMES[c.a].toLowerCase()}.`}</p>
                <p className="text-ink-2">{c.why}</p>
                <p className="text-ink-2">
                  <span className="font-semibold text-ink">Control: </span>
                  {c.fix}
                </p>
                <div className="pt-1">
                  <Btn primary onClick={next}>
                    {score.done >= CASES.length ? "See score" : "Next scenario →"}
                  </Btn>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </Panel>
  );
}
