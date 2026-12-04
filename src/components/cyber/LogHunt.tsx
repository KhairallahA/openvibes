"use client";

import { useMemo, useState } from "react";
import { Panel, Readouts, Slider, Toggle } from "../interactives/ui";

/** Synthetic sshd auth log. IPs come from the documentation ranges (RFC 5737), so none of them is a real host. */
type Ev = { t: number; ok: boolean; user: string; ip: string; invalid?: boolean };
const BAD = "203.0.113.45";
const SPRAY = "198.51.100.23";
const TYPO = "192.0.2.10";
const OFFICE = "192.0.2.20";
const EVENTS: Ev[] = (() => {
  const ev: Ev[] = [];
  ev.push({ t: 8 * 3600 + 58 * 60 + 2, ok: true, user: "maria", ip: OFFICE });
  ev.push({ t: 9 * 3600 + 1 * 60 + 40, ok: false, user: "sam", ip: TYPO }, { t: 9 * 3600 + 1 * 60 + 52, ok: false, user: "sam", ip: TYPO }, { t: 9 * 3600 + 2 * 60 + 5, ok: true, user: "sam", ip: TYPO });
  const users = ["admin", "root", "test", "oracle", "ubuntu", "deploy"];
  let t = 9 * 3600 + 12 * 60;
  for (let i = 0; i < 26; i++) {
    t += 3 + ((i * 7) % 5);
    const u = users[i % users.length];
    ev.push({ t, ok: false, user: u, ip: BAD, invalid: !["root", "deploy", "ubuntu"].includes(u) });
  }
  ev.push({ t: t + 4, ok: true, user: "deploy", ip: BAD });
  ["alice", "bob", "carol", "dave", "erin"].forEach((u, i) => ev.push({ t: 9 * 3600 + 20 * 60 + i * 9 * 60, ok: false, user: u, ip: SPRAY }));
  ev.push({ t: 10 * 3600 + 15 * 60, ok: true, user: "maria", ip: OFFICE });
  return ev.sort((a, b) => a.t - b.t);
})();
const hhmmss = (t: number) => [Math.floor(t / 3600), Math.floor((t % 3600) / 60), t % 60].map((x) => String(x).padStart(2, "0")).join(":");
const line = (e: Ev, i: number) =>
  `Dec 04 ${hhmmss(e.t)} web01 sshd[${2100 + i}]: ${e.ok ? "Accepted password" : "Failed password"} for ${e.invalid ? "invalid user " : ""}${e.user} from ${e.ip} port ${40000 + ((i * 37) % 20000)} ssh2`;
const TRUTH: Record<string, string> = { [BAD]: "malicious", [SPRAY]: "malicious", [TYPO]: "benign", [OFFICE]: "benign" };

export default function LogHunt() {
  const [n, setN] = useState(5);
  const [win, setWin] = useState(5);
  const [needSuccess, setNeedSuccess] = useState(false);
  const [byUser, setByUser] = useState(false);
  const [grep, setGrep] = useState("");

  const res = useMemo(() => {
    const ips = [...new Set(EVENTS.map((e) => e.ip))];
    return ips.map((ip) => {
      const evs = EVENTS.filter((e) => e.ip === ip);
      const fails = evs.filter((e) => !e.ok);
      let maxIn = 0;
      for (let i = 0; i < fails.length; i++) {
        const inWin = fails.filter((f) => f.t >= fails[i].t && f.t < fails[i].t + win * 60);
        const c = byUser ? new Set(inWin.map((f) => f.user)).size : inWin.length;
        maxIn = Math.max(maxIn, c);
      }
      const success = evs.some((e) => e.ok && fails.length > 0 && e.t > fails[0].t);
      const alert = maxIn >= n && (!needSuccess || success);
      const truth = TRUTH[ip];
      const verdict = alert ? (truth === "malicious" ? "true positive" : "false positive") : truth === "malicious" ? "missed" : "correctly quiet";
      return { ip, fails: fails.length, maxIn, success, alert, verdict };
    });
  }, [n, win, needSuccess, byUser]);
  const shown = EVENTS.map((e, i) => ({ e, s: line(e, i) })).filter((x) => !grep || x.s.toLowerCase().includes(grep.toLowerCase()));
  const tp = res.filter((r) => r.verdict === "true positive").length;
  const fp = res.filter((r) => r.verdict === "false positive").length;
  const missed = res.filter((r) => r.verdict === "missed").length;

  return (
    <Panel
      controls={
        <div className="space-y-3">
          <p className="text-xs font-semibold text-ink">Your detection rule</p>
          <Slider label={byUser ? "Distinct users ≥" : "Failures ≥"} value={n} min={2} max={20} step={1} onChange={setN} fmt={(v) => String(v)} />
          <Slider label="Within (minutes)" value={win} min={1} max={60} step={1} onChange={setWin} fmt={(v) => `${v} min`} />
          <Toggle label="Count distinct usernames (spraying)" checked={byUser} onChange={setByUser} />
          <Toggle label="Only alert if a success follows" checked={needSuccess} onChange={setNeedSuccess} />
          <Readouts
            items={[
              { k: "true pos.", v: tp, tone: tp ? "good" : undefined },
              { k: "false pos.", v: fp, tone: fp ? "bad" : undefined },
              { k: "missed", v: missed, tone: missed ? "bad" : undefined },
              { k: "log lines", v: EVENTS.length },
            ]}
          />
        </div>
      }
      footer={<span>Synthetic log; the IPs are reserved documentation addresses. Two attackers are hiding here: one fast and noisy, one slow and spread across many usernames. Real SIEMs (Wazuh, Elastic, Splunk) express the same idea in their own query languages or as Sigma rules.</span>}
    >
      <div className="space-y-2 p-1 sm:p-2">
        <input value={grep} onChange={(e) => setGrep(e.target.value)} placeholder="grep the log: Failed, Accepted, invalid, an IP…" aria-label="Filter log lines" className="w-full rounded-lg border border-line bg-surface px-3 py-1.5 font-mono text-xs outline-none focus:border-accent/60" />
        <pre className="max-h-56 overflow-auto rounded-lg border border-line bg-bg/80 p-2 font-mono text-[10.5px] leading-relaxed text-ink-2 sm:text-[11px]">
          {shown.map((x, i) => (
            <span key={i} className={`block whitespace-pre ${x.e.ok ? "text-emerald-400" : ""}`}>
              {x.s}
            </span>
          ))}
          {shown.length === 0 && <span className="text-faint">no lines match</span>}
        </pre>
        <table className="w-full table-fixed text-left text-[11px] sm:text-xs">
          <thead className="text-faint">
            <tr>
              <th className="w-[36%] py-1 font-normal">Source IP</th>
              <th className="w-[14%] py-1 font-normal">Fails</th>
              <th className="w-[14%] py-1 font-normal">Peak</th>
              <th className="py-1 font-normal">Your rule</th>
            </tr>
          </thead>
          <tbody>
            {res.map((r) => (
              <tr key={r.ip} className="border-t border-line align-top">
                <td className="py-1.5 font-mono text-ink">
                  {r.ip}
                  {r.success && <span className="block font-sans text-[10px] text-emerald-400">later logged in</span>}
                </td>
                <td className="py-1.5 font-mono">{r.fails}</td>
                <td className="py-1.5 font-mono">{r.maxIn}</td>
                <td className={`py-1.5 font-semibold ${r.verdict === "true positive" ? "text-emerald-400" : r.verdict === "correctly quiet" ? "text-muted" : "text-rose-400"}`}>
                  {r.alert ? "ALERT" : "quiet"}
                  <span className="block font-normal">{r.verdict}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {tp === 2 && fp === 0 && <p className="rounded-lg bg-emerald-500/10 px-3 py-2 text-xs text-emerald-400 ring-1 ring-inset ring-emerald-500/25">Both attackers caught with no false positives. In practice you would keep two rules: a burst rule for brute force and a distinct-users rule for spraying. And the deploy account that logged in after 26 failures? Treat it as compromised: disable it, rotate its keys, investigate.</p>}
      </div>
    </Panel>
  );
}
