"use client";

import { useState, type ReactNode } from "react";
import { Btn, Panel } from "../interactives/ui";

const FLAGS: Record<string, string> = {
  from: "The display name says IT Service Desk, but the address is a look-alike domain (examp1e-support.co with a digit 1), not your company's.",
  to: "Sent to “undisclosed recipients”: a mass mailing, not a message to you.",
  subject: "Urgency and fear in the subject line: “FINAL WARNING”, “within 2 hours”.",
  greeting: "Generic greeting. Your real IT team knows your name.",
  threat: "A threat of losing access or data to rush you past thinking.",
  link: "The link text shows a real-looking address, but hovering reveals it goes somewhere else entirely.",
  attach: "An unexpected attachment with a double extension (.pdf.html) that opens a fake login page.",
  sign: "Vague signature, no phone number, and a request to not contact anyone else.",
};
const TOTAL = Object.keys(FLAGS).length;

export default function PhishSpotter() {
  const [found, setFound] = useState<string[]>([]);
  const [last, setLast] = useState<string | null>(null);
  const [miss, setMiss] = useState(0);
  const [reveal, setReveal] = useState(false);
  const hit = (k: string) => {
    setLast(k);
    if (!found.includes(k)) setFound((f) => [...f, k]);
  };
  const S = (k: string, children: ReactNode) => {
    const on = found.includes(k) || reveal;
    return (
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          hit(k);
        }}
        className={`cursor-pointer rounded px-0.5 text-left transition ${on ? "bg-rose-500/20 text-ink ring-1 ring-rose-500/50" : "hover:bg-surface-2"}`}
      >
        {children}
      </button>
    );
  };

  return (
    <Panel
      controls={
        <div className="space-y-3">
          <p className="font-display text-3xl font-extrabold text-accent-fg">
            {found.length}/{TOTAL}
          </p>
          <p className="text-xs text-muted">red flags found · {miss} clicks on innocent text</p>
          <div className="min-h-24 rounded-lg bg-surface-2 p-2.5 text-xs leading-relaxed text-ink-2" aria-live="polite">
            {last ? FLAGS[last] : "Click anything in the email that looks suspicious."}
          </div>
          <div className="flex flex-wrap gap-2">
            <Btn onClick={() => setReveal((r) => !r)}>{reveal ? "Hide answers" : "Reveal all"}</Btn>
            <Btn onClick={() => { setFound([]); setLast(null); setMiss(0); setReveal(false); }}>Reset</Btn>
          </div>
          {found.length === TOTAL && <p className="text-xs font-semibold text-emerald-400">All found. The right move: do not click, use the Report phishing button.</p>}
        </div>
      }
      footer={<span>A made-up example. Real phishing is often far more polished: when in doubt, contact the sender through a channel you already trust.</span>}
    >
      <div onClick={() => setMiss((m) => m + 1)} className="cursor-default rounded-lg bg-white p-4 text-[13px] leading-relaxed text-zinc-800 shadow-inner sm:p-5">
        <div className="space-y-1 border-b border-zinc-200 pb-3 text-xs text-zinc-600">
          <p>
            <span className="inline-block w-14 text-zinc-400">From</span>
            {S("from", <>IT Service Desk &lt;helpdesk@examp1e-support.co&gt;</>)}
          </p>
          <p>
            <span className="inline-block w-14 text-zinc-400">To</span>
            {S("to", <>undisclosed-recipients</>)}
          </p>
          <p className="font-semibold text-zinc-900">
            <span className="inline-block w-14 font-normal text-zinc-400">Subject</span>
            {S("subject", <>FINAL WARNING: mailbox deactivation within 2 hours</>)}
          </p>
        </div>
        <div className="space-y-3 pt-3">
          <p>
            {S("greeting", <>Dear user,</>)}
          </p>
          <p>
            Our records show your mailbox has exceeded its storage quota. {S("threat", <>If you do not re-validate your account within 2 hours, all emails will be permanently deleted.</>)}
          </p>
          <p>
            To keep your mailbox, sign in here:{" "}
            {S("link", <>
              <span className="text-blue-600 underline">https://mail.example.com/validate</span>
              <span className="ml-1 rounded bg-zinc-100 px-1 font-mono text-[10px] text-zinc-500">hover: http://203.0.113.7/login.php</span>
            </>)}
          </p>
          <p>
            Attached: {S("attach", <>📎 Quota_Report.pdf.html</>)}
          </p>
          <p>
            {S("sign", <>
              Regards,
              <br />
              Admin Team
              <br />
              <span className="text-zinc-500">This is a confidential security matter. Do not forward or discuss with colleagues.</span>
            </>)}
          </p>
        </div>
      </div>
    </Panel>
  );
}
