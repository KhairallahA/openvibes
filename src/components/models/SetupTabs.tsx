"use client";

import { useEffect, useState } from "react";
import type { Tool } from "@/lib/guides";
import { track } from "@/lib/track";
import { CopyButton } from "../CopyButton";

/** Step-by-step setup for each free runner, with copyable commands. */
export function SetupTabs({ tools, slug }: { tools: Tool[]; slug: string }) {
  const [id, setId] = useState(tools[0].id);
  const t = tools.find((x) => x.id === id) ?? tools[0];
  // Deep links (⌘K, #ollama) open the matching tab.
  useEffect(() => {
    const pick = () => {
      const h = decodeURIComponent(location.hash.slice(1));
      if (tools.some((x) => x.id === h)) setId(h);
    };
    const raf = requestAnimationFrame(pick);
    window.addEventListener("hashchange", pick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("hashchange", pick);
    };
  }, [tools]);
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div role="tablist" aria-label="Choose a tool" className="flex gap-1 overflow-x-auto border-b border-line p-2">
        {tools.map((x) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            id={x.id}
            aria-selected={x.id === t.id}
            aria-controls={`panel-${x.id}`}
            onClick={() => setId(x.id)}
            className={`shrink-0 scroll-mt-32 cursor-pointer rounded-lg px-3 py-1.5 text-sm font-medium transition ${x.id === t.id ? "bg-accent text-brand-ink" : "text-muted hover:bg-surface-2 hover:text-ink"}`}
          >
            {x.name}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`panel-${t.id}`} aria-labelledby={t.id} className="p-4 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-display text-2xl font-bold tracking-tight">
            {t.name}
          </h3>
          <p className="text-xs text-faint">
            {t.kind} · {t.os} · {t.license}
          </p>
        </div>
        <p className="guide-inline mt-2 text-[15px] leading-relaxed text-ink-2" dangerouslySetInnerHTML={{ __html: t.whatHtml }} />
        <p className="mt-2 text-sm text-muted">
          <span className="font-semibold text-ink">Best for:</span> {t.best}
        </p>
        <ol className="mt-4 space-y-3">
          {t.steps.map((s, i) => (
            <li key={i} className="flex gap-3">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-accent/15 font-mono text-xs font-bold text-accent-fg">{i + 1}</span>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-ink-2">{s.text}</p>
                {s.cmd && (
                  <div className="mt-1.5 flex min-w-0 items-center gap-2 rounded-lg border border-line bg-bg px-2.5 py-1.5">
                    <code className="min-w-0 flex-1 overflow-x-auto whitespace-pre font-mono text-xs text-ink">{s.cmd}</code>
                    <CopyButton text={s.cmd} label="Copy" className="bg-surface-2" onCopy={() => track("copy_command", { list_slug: slug, item_id: `${t.id}-step-${i + 1}` })} />
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-sm">
          <a href={t.url} target="_blank" rel="noopener" onClick={() => track("open_resource", { list_slug: slug, item_id: t.id, link_url: t.url })} className="font-semibold text-accent-fg hover:underline">
            Official site ↗
          </a>
          {t.repo && (
            <a href={t.repo} target="_blank" rel="noopener" onClick={() => track("open_resource", { list_slug: slug, item_id: t.id, link_url: t.repo })} className="font-semibold text-accent-fg hover:underline">
              Source code ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
