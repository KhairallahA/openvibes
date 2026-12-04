"use client";

import { useState } from "react";
import { Panel, Seg } from "../interactives/ui";

type Letter = "S" | "T" | "R" | "I" | "D" | "E";
const STRIDE: Record<Letter, { name: string; prop: string }> = {
  S: { name: "Spoofing", prop: "Authentication" },
  T: { name: "Tampering", prop: "Integrity" },
  R: { name: "Repudiation", prop: "Non-repudiation (logging)" },
  I: { name: "Information disclosure", prop: "Confidentiality" },
  D: { name: "Denial of service", prop: "Availability" },
  E: { name: "Elevation of privilege", prop: "Authorisation" },
};
type Row = { threat: string; fix: string };
const SYSTEMS: { id: string; name: string; flow: string[]; rows: Record<Letter, Row> }[] = [
  {
    id: "login",
    name: "Login page",
    flow: ["Browser", "Web app", "User database"],
    rows: {
      S: { threat: "Someone logs in with a password stolen in another breach.", fix: "MFA or passkeys; breached-password checks." },
      T: { threat: "A session cookie is changed to another user's ID.", fix: "Server-side sessions; signed, HttpOnly, Secure cookies." },
      R: { threat: "A user denies changing their email address.", fix: "Audit log of security events with time, IP and user." },
      I: { threat: "Error messages reveal whether an email has an account.", fix: "Generic errors; same response time for both cases." },
      D: { threat: "Password guessing locks every real user out.", fix: "Rate limits per IP and per account, CAPTCHA after failures." },
      E: { threat: "A normal user reaches the admin dashboard by guessing its URL.", fix: "Role checks on the server for every admin route." },
    },
  },
  {
    id: "upload",
    name: "File upload",
    flow: ["Browser", "Upload API", "Storage bucket", "Image processor"],
    rows: {
      S: { threat: "Anonymous users upload as if they were a trusted partner.", fix: "Authenticate the API; signed upload URLs that expire." },
      T: { threat: "A file is swapped after it was virus-scanned.", fix: "Scan, then store immutably and reference by hash." },
      R: { threat: "Nobody can tell who uploaded illegal content.", fix: "Log uploader identity and file hash." },
      I: { threat: "Uploaded documents sit in a publicly listable bucket.", fix: "Private bucket, short-lived download links." },
      D: { threat: "Huge or zip-bomb files exhaust disk and CPU.", fix: "Size limits, quotas, timeouts and sandboxed processing." },
      E: { threat: "A crafted file makes the processing library run code.", fix: "Patch parsers, run them sandboxed with no credentials." },
    },
  },
  {
    id: "api",
    name: "Mobile app API",
    flow: ["Phone app", "API gateway", "Microservices", "Database"],
    rows: {
      S: { threat: "A script pretends to be the app using a token pulled from it.", fix: "Per-user OAuth tokens, never shared API keys in the app." },
      T: { threat: "Prices are modified in the request before checkout.", fix: "Recalculate everything server-side; never trust client totals." },
      R: { threat: "A customer disputes a transfer they made.", fix: "Signed, timestamped transaction records." },
      I: { threat: "The API returns full user objects when the app needs two fields.", fix: "Response schemas that return only needed fields." },
      D: { threat: "An expensive search endpoint is called in a loop.", fix: "Rate limits, pagination, caching and cost-based throttling." },
      E: { threat: "Changing an order ID returns someone else's order (BOLA).", fix: "Object-level authorisation checks in every handler." },
    },
  },
  {
    id: "agent",
    name: "AI agent with email tool",
    flow: ["User", "LLM agent", "Email + calendar tools", "Company documents (RAG)"],
    rows: {
      S: { threat: "An email that claims to be from the CEO instructs the agent.", fix: "Agent acts only on the authenticated user's requests, never on content it reads." },
      T: { threat: "Someone edits a shared document to plant instructions (indirect prompt injection).", fix: "Restrict who can write to RAG sources; label retrieved text as untrusted." },
      R: { threat: "Nobody knows whether the user or the agent sent an email.", fix: "Log every tool call with the prompt that caused it." },
      I: { threat: "The agent summarises confidential files into an external email.", fix: "Respect document permissions; block sending to external domains without approval." },
      D: { threat: "A loop of tool calls runs up a huge model bill.", fix: "Step limits, budgets and timeouts." },
      E: { threat: "The agent has admin mailbox scopes it never needs.", fix: "Least-privilege scopes; human approval for sending and deleting." },
    },
  },
];

export default function StrideBuilder() {
  const [sys, setSys] = useState(SYSTEMS[0].id);
  const [done, setDone] = useState<Record<string, boolean>>({});
  const s = SYSTEMS.find((x) => x.id === sys) ?? SYSTEMS[0];
  const letters = Object.keys(STRIDE) as Letter[];
  const covered = letters.filter((l) => done[`${s.id}:${l}`]).length;

  return (
    <Panel footer={<span>Tick a threat once you would accept its mitigation in a design review. The four questions behind every threat model: what are we working on, what can go wrong, what are we going to do about it, did we do a good job?</span>}>
      <div className="space-y-3 p-1 sm:p-2">
        <Seg label="System to model" value={sys} options={SYSTEMS.map((x) => ({ v: x.id, l: x.name }))} onChange={setSys} />
        <div className="flex flex-wrap items-center gap-1 text-xs">
          {s.flow.map((f, i) => (
            <span key={f} className="flex items-center gap-1">
              <span className="rounded-md border border-line bg-surface px-2 py-1 text-ink-2">{f}</span>
              {i < s.flow.length - 1 && <span className="text-faint">→</span>}
            </span>
          ))}
          <span className="ml-auto font-mono text-accent-fg">
            {covered}/6 mitigated
          </span>
        </div>
        <ul className="grid grid-cols-[minmax(0,1fr)] gap-2 md:grid-cols-2">
          {letters.map((l) => {
            const key = `${s.id}:${l}`;
            const on = !!done[key];
            return (
              <li key={l} className={`rounded-xl border p-3 transition ${on ? "border-emerald-500/50 bg-emerald-500/5" : "border-line bg-surface"}`}>
                <label className="flex cursor-pointer items-start gap-2.5">
                  <input type="checkbox" checked={on} onChange={(e) => setDone((d) => ({ ...d, [key]: e.target.checked }))} className="mt-1 size-4 shrink-0 accent-[var(--accent-fg)]" />
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-baseline gap-x-2">
                      <span className="font-display text-lg font-extrabold text-accent-fg">{l}</span>
                      <span className="text-sm font-semibold text-ink">{STRIDE[l].name}</span>
                      <span className="text-[11px] text-faint">breaks {STRIDE[l].prop}</span>
                    </span>
                    <span className="mt-1 block text-sm text-ink-2">{s.rows[l].threat}</span>
                    <span className="mt-1 block text-xs text-emerald-400">Mitigation: {s.rows[l].fix}</span>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </div>
    </Panel>
  );
}
