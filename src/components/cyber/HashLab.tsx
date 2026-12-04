"use client";

import { useEffect, useMemo, useState } from "react";
import { Panel, Seg } from "../interactives/ui";

const ALGS = ["SHA-1", "SHA-256", "SHA-384", "SHA-512"] as const;
const enc = new TextEncoder();
const hex = (b: ArrayBuffer | Uint8Array) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
function b64(s: string) {
  const bytes = enc.encode(s);
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin);
}
function unb64(s: string) {
  try {
    const bin = atob(s.trim());
    return new TextDecoder("utf-8", { fatal: true }).decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
  } catch {
    return null;
  }
}
const rot13 = (s: string) => s.replace(/[a-z]/gi, (c) => String.fromCharCode(((c.toLowerCase().charCodeAt(0) - 97 + 13) % 26) + (c <= "Z" ? 65 : 97)));
async function digest(alg: string, s: string) {
  if (!globalThis.crypto?.subtle) return "(needs HTTPS)";
  return hex(await crypto.subtle.digest(alg, enc.encode(s)));
}
function bitDiff(a: string, b: string) {
  if (a.length !== b.length || !/^[0-9a-f]+$/.test(a + b)) return null;
  let d = 0;
  for (let i = 0; i < a.length; i += 2) {
    let x = parseInt(a.slice(i, i + 2), 16) ^ parseInt(b.slice(i, i + 2), 16);
    while (x) {
      d += x & 1;
      x >>= 1;
    }
  }
  return { d, total: (a.length / 2) * 8 };
}

export default function HashLab() {
  const [mode, setMode] = useState<"hash" | "encode">("hash");
  const [text, setText] = useState("hello");
  const [alg, setAlg] = useState<(typeof ALGS)[number]>("SHA-256");
  const [h1, setH1] = useState("");
  const [h2, setH2] = useState("");
  const tweaked = text.length ? text.slice(0, -1) + String.fromCharCode(text.charCodeAt(text.length - 1) ^ 1) : "a";
  useEffect(() => {
    let live = true;
    Promise.all([digest(alg, text), digest(alg, tweaked)]).then(([a, b]) => {
      if (live) {
        setH1(a);
        setH2(b);
      }
    });
    return () => {
      live = false;
    };
  }, [alg, text, tweaked]);
  const diff = bitDiff(h1, h2);
  const encodings = useMemo(
    () => [
      { k: "Base64", v: b64(text), note: "Turns bytes into 64 safe characters. Used in email attachments, JWTs and data URLs. Anyone can decode it." },
      { k: "Hex", v: hex(enc.encode(text)), note: "Each byte as two hexadecimal digits. Common in hashes, packet dumps and memory." },
      { k: "URL encoding", v: encodeURIComponent(text), note: "Makes text safe inside a URL: spaces become %20 and so on." },
      { k: "ROT13", v: rot13(text), note: "Shifts letters by 13. A joke cipher with no key: never use it to hide anything." },
    ],
    [text],
  );
  const decoded = unb64(text);

  return (
    <Panel footer={<span>Runs entirely in your browser with the Web Crypto API; nothing is sent anywhere. Never paste real passwords into any website, including this one.</span>}>
      <div className="space-y-3 p-1 sm:p-2">
        <Seg label="Mode" value={mode} options={[{ v: "hash", l: "Hashing (one-way)" }, { v: "encode", l: "Encoding (reversible)" }]} onChange={setMode} />
        <label className="block">
          <span className="mb-1.5 block text-xs text-ink-2">Your input</span>
          <textarea value={text} onChange={(e) => setText(e.target.value.slice(0, 2000))} rows={2} className="w-full resize-y rounded-lg border border-line bg-surface px-3 py-2 font-mono text-sm outline-none focus:border-accent/60" />
        </label>
        {mode === "hash" ? (
          <>
            <Seg label="Algorithm" value={alg} options={ALGS.map((a) => ({ v: a, l: a }))} onChange={setAlg} />
            <div className="space-y-2">
              <div className="rounded-lg border border-line bg-surface p-3">
                <p className="text-[11px] uppercase tracking-wider text-faint">
                  {alg}(“{text.length > 24 ? `${text.slice(0, 24)}…` : text}”)
                </p>
                <p className="mt-1 break-all font-mono text-xs text-accent-fg">{h1}</p>
              </div>
              <div className="rounded-lg border border-line bg-surface p-3">
                <p className="text-[11px] uppercase tracking-wider text-faint">Same input with one bit of the last character flipped (“{tweaked.length > 24 ? `${tweaked.slice(0, 24)}…` : tweaked}”)</p>
                <p className="mt-1 break-all font-mono text-xs text-ink-2">{h2}</p>
              </div>
              {diff && (
                <p className="rounded-lg bg-surface-2 px-3 py-2 text-sm text-ink-2" aria-live="polite">
                  <span className="font-semibold text-ink">Avalanche effect:</span> a 1-bit change in the input flipped <span className="font-mono text-accent-fg">{diff.d}</span> of {diff.total} output bits ({Math.round((diff.d / diff.total) * 100)}%). Good hashes flip about half.
                </p>
              )}
              <p className="text-xs text-muted">
                {alg === "SHA-1" ? "SHA-1 is broken for collisions (two different inputs with the same hash have been produced). Fine to recognise, not to rely on." : "SHA-2 is fine for fingerprints and integrity checks. For passwords you still need a slow, salted hash: Argon2id, scrypt or bcrypt."} MD5 is not offered because it is broken; you will still see it in old logs and malware reports.
              </p>
            </div>
          </>
        ) : (
          <div className="space-y-2">
            {encodings.map((e) => (
              <div key={e.k} className="rounded-lg border border-line bg-surface p-3">
                <p className="text-[11px] uppercase tracking-wider text-faint">{e.k}</p>
                <p className="mt-1 break-all font-mono text-xs text-accent-fg">{e.v || "—"}</p>
                <p className="mt-1 text-xs text-muted">{e.note}</p>
              </div>
            ))}
            <p className="rounded-lg bg-surface-2 px-3 py-2 text-sm text-ink-2">
              <span className="font-semibold text-ink">Base64-decode your input: </span>
              {decoded ? <span className="break-all font-mono text-xs text-accent-fg">{decoded}</span> : <span className="text-muted">not valid Base64 text. Paste a Base64 string to decode it.</span>}
            </p>
          </div>
        )}
      </div>
    </Panel>
  );
}
