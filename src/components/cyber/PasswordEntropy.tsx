"use client";

import { useState } from "react";
import { Btn, Panel, Readouts } from "../interactives/ui";

/** A tiny sample of the most common leaked passwords; real checkers use lists of hundreds of millions. */
const COMMON = new Set("123456 123456789 12345678 password qwerty 111111 12345 1234567 dragon 123123 000000 iloveyou 1234 abc123 qwerty123 monkey 654321 letmein football admin welcome login princess sunshine master shadow passw0rd password1 password123 superman trustno1 baseball 1q2w3e4r qwertyuiop starwars 666666 121212 hello charlie donald freedom whatever batman zaq12wsx michael jordan summer2024 winter2024 Password1 P@ssw0rd".split(" ").map((s) => s.toLowerCase()));
const WORDS = "acid acorn amber anvil apple arrow atlas badge bagel bamboo banjo basin beach beacon berry bison blade blaze bloom board bonus brick bridge bronze brook cabin cactus camel canal candle canoe canyon carbon cargo cedar chalk charm cherry chess cider cliff clock cloud cobalt comet coral cotton crane crater crown cube daisy delta denim desert dial diesel dingo disco dock dolphin domino dragon drum dune eagle echo ember engine falcon fern fiddle flint focus forest fossil frost galaxy garden garlic gecko geyser ginger glacier globe gold granite gravel harbor hazel helmet heron hollow honey horizon iceberg igloo indigo island ivory jacket jade jaguar jasmine jelly jungle kayak kernel kettle kiwi koala ladder lagoon lantern laser lemon lilac lime linen lizard lobster lotus lunar magnet mango maple marble meadow melon meteor mint mirror mocha moose mosaic motor nectar needle nickel noodle nova oak oasis ocean olive onyx opal orbit orchid otter oyster paddle panda paper parrot pebble pepper piano pilot pine pixel planet plaza plum polar pony prism pulse puzzle quartz quill radar radish raven reef ribbon river robin rocket ruby saddle saffron salmon sand satin scarf shadow shell sierra silk silver sketch sled slope solar sonic spark sphinx spice spiral sponge spruce squid stone storm sugar summit swan tango tiger timber toast topaz torch tulip tundra turtle velvet violet walnut walrus willow window wizard yarn yeti zebra zephyr zinc".split(" ");

function analyse(pw: string) {
  let pool = 0;
  if (/[a-z]/.test(pw)) pool += 26;
  if (/[A-Z]/.test(pw)) pool += 26;
  if (/[0-9]/.test(pw)) pool += 10;
  if (/[^a-zA-Z0-9]/.test(pw)) pool += 33;
  const naive = pw.length * Math.log2(Math.max(pool, 1));
  const flags: string[] = [];
  let bits = naive;
  const low = pw.toLowerCase();
  const leet = low.replace(/[@4]/g, "a").replace(/[3]/g, "e").replace(/[1!]/g, "i").replace(/[0]/g, "o").replace(/[$5]/g, "s");
  if (COMMON.has(low) || COMMON.has(leet)) {
    flags.push("On common-password lists: guessed in the first second of any attack.");
    bits = Math.min(bits, 10);
  }
  if (/(.)\1{2,}/.test(pw)) {
    flags.push("Repeated characters add almost nothing.");
    bits *= 0.8;
  }
  if (/(0123|1234|2345|3456|4567|5678|6789|abcd|qwer|asdf|zxcv)/i.test(pw)) {
    flags.push("Keyboard or number sequences are tried early.");
    bits *= 0.75;
  }
  if (/(19|20)\d{2}$/.test(pw) || /^[A-Z][a-z]+\d+[!@#$%]?$/.test(pw)) {
    flags.push("Word + year/number + symbol is the first pattern attackers try.");
    bits *= 0.6;
  }
  if (leet !== low && COMMON.has(leet)) flags.push("Swapping letters for symbols (p@ssw0rd) fools no cracking tool.");
  if (pw.length < 12) flags.push("Shorter than 12 characters.");
  return { pool, naive, bits: Math.max(0, bits), flags };
}

function fmtTime(sec: number) {
  if (!isFinite(sec) || sec > 1e15 * 3.15e7) return "longer than the age of the universe";
  const units: [number, string][] = [
    [3.15e7 * 1e9, "billion years"],
    [3.15e7 * 1e6, "million years"],
    [3.15e7 * 1000, "thousand years"],
    [3.15e7, "years"],
    [86400, "days"],
    [3600, "hours"],
    [60, "minutes"],
    [1, "seconds"],
  ];
  for (const [s, l] of units) if (sec >= s) return `${(sec / s).toFixed(sec / s < 10 ? 1 : 0)} ${l}`;
  return "instantly";
}

const RATES = [
  { k: "Online login, rate-limited", r: 10, note: "≈10 guesses/s against a site with lockout" },
  { k: "Offline, slow hash (bcrypt)", r: 1e4, note: "≈10 thousand guesses/s on one GPU" },
  { k: "Offline, fast hash (unsalted SHA-1/MD5)", r: 1e10, note: "≈10 billion guesses/s on one GPU" },
];

export default function PasswordEntropy() {
  const [pw, setPw] = useState("Summer2024!");
  const [show, setShow] = useState(true);
  const a = analyse(pw);
  const guesses = Math.pow(2, a.bits) / 2;
  const gen = () => {
    const r = new Uint32Array(5);
    crypto.getRandomValues(r);
    setPw([...r].map((x) => WORDS[x % WORDS.length]).join("-"));
  };
  const tone = a.bits >= 70 ? "good" : a.bits < 40 ? "bad" : "accent";

  return (
    <Panel
      controls={
        <div className="space-y-3">
          <Readouts
            items={[
              { k: "length", v: pw.length },
              { k: "charset", v: a.pool },
              { k: "naive bits", v: a.naive.toFixed(0) },
              { k: "realistic bits", v: a.bits.toFixed(0), tone },
            ]}
          />
          <Btn primary onClick={gen}>
            Generate a 5-word passphrase
          </Btn>
          <p className="text-[11px] leading-snug text-muted">
            Random words from a {WORDS.length}-word list: about {(5 * Math.log2(WORDS.length)).toFixed(0)} bits. Real generators use 7,776-word lists for ≈12.9 bits a word.
          </p>
        </div>
      }
      footer={<span>Estimates only, computed in your browser; nothing leaves this page. Do not type a password you actually use. The real fixes: a password manager, a unique password per site, and phishing-resistant MFA or passkeys.</span>}
    >
      <div className="space-y-3 p-1 sm:p-2">
        <label className="block">
          <span className="mb-1.5 flex items-center justify-between text-xs text-ink-2">
            Try a made-up password
            <button type="button" onClick={() => setShow((s) => !s)} className="cursor-pointer text-faint underline underline-offset-2 hover:text-ink">
              {show ? "hide" : "show"}
            </button>
          </span>
          <input type={show ? "text" : "password"} value={pw} onChange={(e) => setPw(e.target.value.slice(0, 128))} autoComplete="off" spellCheck={false} className="w-full rounded-lg border border-line bg-surface px-3 py-2 font-mono text-base outline-none focus:border-accent/60" />
        </label>
        <div className="h-2 overflow-hidden rounded-full bg-surface-2" aria-hidden>
          <div className={`h-full rounded-full transition-all ${tone === "good" ? "bg-emerald-500" : tone === "bad" ? "bg-rose-500" : "bg-amber-400"}`} style={{ width: `${Math.min(100, (a.bits / 100) * 100)}%` }} />
        </div>
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="text-faint">
              <th className="py-1 font-normal">Attack scenario</th>
              <th className="py-1 text-right font-normal">Average time to guess</th>
            </tr>
          </thead>
          <tbody>
            {RATES.map((r) => (
              <tr key={r.k} className="border-t border-line">
                <td className="py-1.5 pr-2 text-ink-2">
                  {r.k}
                  <span className="block text-[10px] text-faint">{r.note}</span>
                </td>
                <td className="py-1.5 text-right font-mono text-ink">{fmtTime(guesses / r.r)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <ul className="space-y-1" aria-live="polite">
          {a.flags.map((f) => (
            <li key={f} className="rounded-lg bg-rose-500/10 px-3 py-1.5 text-xs text-rose-400 ring-1 ring-inset ring-rose-500/25">
              ⚠ {f}
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  );
}
