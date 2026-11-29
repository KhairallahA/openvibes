"use client";

import { useMemo, useState } from "react";
import type { ModelCard } from "@/lib/guides";
import { track } from "@/lib/track";
import { CopyButton } from "../CopyButton";
import { DEVICES } from "./hw";

const USES = [
  { v: "all", l: "Everything" },
  { v: "chat", l: "Chat" },
  { v: "coding", l: "Coding" },
  { v: "writing", l: "Writing & roleplay" },
  { v: "vision", l: "Vision" },
  { v: "reasoning", l: "Reasoning" },
  { v: "agents", l: "Agents & tools" },
] as const;
const METHODS = [
  { v: "all", l: "Any method" },
  { v: "abliterated", l: "Abliterated" },
  { v: "heretic", l: "Heretic" },
  { v: "fine-tune", l: "Fine-tuned" },
] as const;
const SORTS = [
  { v: "likes", l: "Most liked" },
  { v: "small", l: "Smallest" },
  { v: "new", l: "Newest" },
] as const;
const needGb = (m: ModelCard) => Math.round((m.file.gb + 1.6) * 10) / 10;
const fmtN = (n: number) => (n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${Math.round(n / 1e3)}k` : String(n));

function Chip({ on, children, onClick }: { on: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium transition ${on ? "border-accent/60 bg-accent/15 text-ink" : "border-line text-muted hover:border-line-2 hover:text-ink"}`}
    >
      {children}
    </button>
  );
}

/** Filterable model catalogue: use case, hardware, method, license, search. Cards are server-rendered for SEO, then filtered on the client. */
export function ModelFinder({ models, slug }: { models: ModelCard[]; slug: string }) {
  const [use, setUse] = useState<(typeof USES)[number]["v"]>("all");
  const [method, setMethod] = useState<(typeof METHODS)[number]["v"]>("all");
  const [dev, setDev] = useState("any");
  const [permissive, setPermissive] = useState(false);
  const [sort, setSort] = useState<(typeof SORTS)[number]["v"]>("likes");
  const [q, setQ] = useState("");

  const device = DEVICES.find((d) => d.id === dev);
  const shown = useMemo(() => {
    const qq = q.trim().toLowerCase();
    const list = models.filter(
      (m) =>
        (use === "all" || m.uses.includes(use)) &&
        (method === "all" || (method === "fine-tune" ? m.method.includes("fine-tune") : m.method === method)) &&
        (!permissive || m.permissive) &&
        (!device || needGb(m) <= device.mem) &&
        (!qq || [m.name, m.maker, m.base, m.good, m.license, ...m.uses].join(" ").toLowerCase().includes(qq)),
    );
    return list.sort((a, b) => (sort === "small" ? a.file.gb - b.file.gb : sort === "new" ? b.released.localeCompare(a.released) || b.likes - a.likes : b.likes - a.likes));
  }, [models, use, method, permissive, device, sort, q]);

  return (
    <div>
      <div className="rounded-2xl border border-line bg-surface p-3 sm:p-4">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Use case">
          {USES.map((u) => (
            <Chip key={u.v} on={use === u.v} onClick={() => setUse(u.v)}>
              {u.l}
            </Chip>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          <label className="block min-w-0 text-xs text-ink-2">
            My hardware
            <select value={dev} onChange={(e) => setDev(e.target.value)} className="mt-1 block w-full cursor-pointer rounded-lg border border-line bg-bg px-2 py-1.5 text-sm text-ink">
              <option value="any">Show everything</option>
              {DEVICES.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.label}
                </option>
              ))}
            </select>
          </label>
          <label className="block min-w-0 text-xs text-ink-2">
            Method
            <select value={method} onChange={(e) => setMethod(e.target.value as typeof method)} className="mt-1 block w-full cursor-pointer rounded-lg border border-line bg-bg px-2 py-1.5 text-sm text-ink">
              {METHODS.map((m) => (
                <option key={m.v} value={m.v}>
                  {m.l}
                </option>
              ))}
            </select>
          </label>
          <label className="block min-w-0 text-xs text-ink-2">
            Sort
            <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="mt-1 block w-full cursor-pointer rounded-lg border border-line bg-bg px-2 py-1.5 text-sm text-ink">
              {SORTS.map((m) => (
                <option key={m.v} value={m.v}>
                  {m.l}
                </option>
              ))}
            </select>
          </label>
          <label className="block min-w-0 text-xs text-ink-2">
            Search
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="qwen, gemma, 8b, roleplay…" className="mt-1 block w-full rounded-lg border border-line bg-bg px-2 py-1.5 text-sm text-ink placeholder:text-faint" />
          </label>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
          <label className="inline-flex cursor-pointer items-center gap-2">
            <input type="checkbox" checked={permissive} onChange={(e) => setPermissive(e.target.checked)} className="size-4 accent-[var(--accent-fg)]" />
            Permissive license only (Apache 2.0 / MIT)
          </label>
          <p aria-live="polite">
            <span className="font-semibold text-ink">{shown.length}</span> of {models.length} models
            {device ? ` fit in ${device.mem} GB at 4-bit` : ""}
          </p>
        </div>
      </div>

      <ul className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-2">
        {shown.map((m) => {
          const cmd = m.ollama ?? m.run;
          return (
            <li key={m.id} id={m.id} className="min-w-0 scroll-mt-28 rounded-2xl border border-line bg-surface p-4 sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-bold leading-tight tracking-tight">{m.name}</h3>
                  <p className="mt-0.5 truncate text-xs text-faint">
                    by {m.maker} · base {m.base}
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-accent/40 bg-accent/10 px-2 py-0.5 text-[11px] font-semibold text-accent-fg">{m.method}</span>
              </div>
              <p className="guide-inline mt-3 text-sm leading-relaxed text-ink-2" dangerouslySetInnerHTML={{ __html: m.goodHtml }} />
              <div className="mt-3 flex flex-wrap gap-1">
                {m.uses.map((u) => (
                  <span key={u} className="rounded-md bg-surface-2 px-2 py-0.5 text-[11px] text-muted">
                    {u}
                  </span>
                ))}
              </div>
              <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs sm:grid-cols-4">
                <div className="min-w-0">
                  <dt className="text-faint">Size</dt>
                  <dd className="truncate font-mono text-ink">{m.sizes ?? `${m.params}B`}</dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-faint">Needs ≈</dt>
                  <dd className="truncate font-mono text-ink">{needGb(m)} GB</dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-faint">File</dt>
                  <dd className="truncate font-mono text-ink">
                    {m.file.quant} {m.file.gb} GB
                  </dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-faint">License</dt>
                  <dd className="truncate font-mono text-ink">{m.license}</dd>
                </div>
              </dl>
              {cmd && (
                <div className="mt-3 flex min-w-0 items-center gap-2 rounded-lg border border-line bg-bg px-2.5 py-1.5">
                  <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-xs text-ink">{cmd}</code>
                  <CopyButton text={cmd} label="Copy" className="bg-surface-2" onCopy={() => track("copy_command", { list_slug: slug, item_id: m.id })} />
                </div>
              )}
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                <a href={m.hf} target="_blank" rel="noopener" onClick={() => track("open_resource", { list_slug: slug, item_id: m.id, link_url: m.hf })} className="font-semibold text-accent-fg hover:underline">
                  Hugging Face ↗
                </a>
                {m.gguf && (
                  <a href={m.gguf} target="_blank" rel="noopener" onClick={() => track("open_resource", { list_slug: slug, item_id: m.id, link_url: m.gguf })} className="font-semibold text-accent-fg hover:underline">
                    GGUF files ↗
                  </a>
                )}
                {m.ollamaUrl && (
                  <a href={m.ollamaUrl} target="_blank" rel="noopener" onClick={() => track("open_resource", { list_slug: slug, item_id: m.id, link_url: m.ollamaUrl })} className="font-semibold text-accent-fg hover:underline">
                    Ollama ↗
                  </a>
                )}
                <span className="ml-auto text-faint">
                  ♥ {fmtN(m.likes)} · ↓ {fmtN(m.downloads)}/mo
                </span>
              </div>
            </li>
          );
        })}
      </ul>
      {shown.length === 0 && <p className="mt-6 rounded-xl border border-dashed border-line p-6 text-center text-sm text-muted">Nothing matches. Try a bigger machine or fewer filters.</p>}
    </div>
  );
}
