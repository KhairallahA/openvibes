import "katex/dist/katex.min.css";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { Guide } from "@/lib/guides";
import { formatDate } from "@/lib/content";
import { site } from "@/lib/site";
import { ShareBar } from "../ShareBar";
import { ListExplorer } from "../ListExplorer";
import { IconLink, IconShield } from "../icons";
import { ModelFinder } from "./ModelFinder";
import { VramCalc } from "./VramCalc";
import { AbliterationDemo } from "./AbliterationDemo";
import { CostCompare } from "./CostCompare";
import { SetupTabs } from "./SetupTabs";

function Head({ id, kicker, title, children }: { id: string; kicker: string; title: string; children?: ReactNode }) {
  return (
    <header className="max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-fg">{kicker}</p>
      <h2 id={`${id}-title`} className="mt-1 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {children && <div className="mt-3 text-[15px] leading-relaxed text-ink-2">{children}</div>}
    </header>
  );
}

function TryBadge() {
  return <span className="mr-2 rounded-full bg-accent px-2 py-0.5 align-middle text-[11px] font-semibold uppercase tracking-wider text-brand-ink">Try it</span>;
}

/** Layout for `layout: models` guides: model finder, hardware calculator, abliteration explainer, setup, cost, math, links, FAQ. */
export function ModelsView({ guide }: { guide: Guide }) {
  const verifiedLabel = formatDate(guide.verified);
  const shareText = guide.hook ?? `${guide.title} (${guide.countLabel})`;
  const picks = guide.models.map((m) => ({ id: m.id, name: m.name, params: m.params, active: m.active }));
  const makers = new Set(guide.models.map((m) => m.maker)).size;
  const ollamaReady = guide.models.filter((m) => m.ollama || m.run).length;
  const nav = [
    { id: "finder", t: "Model finder" },
    { id: "will-it-run", t: "Will it run?" },
    { id: "uncensored-explained", t: "Censored vs abliterated" },
    { id: "setup", t: "Set up in 5 min" },
    { id: "paid-vs-free", t: "Paid vs free" },
    { id: "math", t: "The math" },
    { id: "all-links", t: `All ${guide.resources.length} links` },
    ...(guide.bodyHtml ? [{ id: "notes", t: "FAQ" }] : []),
  ];

  return (
    <div className="accent-scope" style={{ "--accent": guide.accent } as CSSProperties}>
      <section className="relative overflow-hidden">
        <div className="bg-grid pointer-events-none absolute inset-0" />
        <div className="glow pointer-events-none absolute -top-64 right-[-10%] size-[700px]" />
        <div className="relative mx-auto max-w-6xl px-4 pb-8 pt-10 sm:px-6 sm:pt-16">
          <nav aria-label="Breadcrumb" className="text-sm text-faint">
            <Link href="/" className="hover:text-ink">
              {site.name}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-muted">{guide.slug}</span>
          </nav>
          <div className="mt-6 grid grid-cols-[minmax(0,1fr)] items-end gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
            <div className="animate-rise min-w-0">
              <p className="inline-flex flex-wrap items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1 text-xs text-muted backdrop-blur">
                <span className="font-mono text-accent-fg">{guide.icon}</span>
                Free · open weights · runs offline · {guide.category}
              </p>
              <h1 className="mt-5 max-w-3xl font-display text-4xl font-extrabold leading-[0.98] tracking-[-0.035em] sm:text-6xl">{guide.title}</h1>
              {guide.lede && <p className="mt-5 max-w-2xl text-lg text-ink-2">{guide.lede}</p>}
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <IconShield width={15} height={15} className="text-accent-fg" /> Every link checked {verifiedLabel}
                </span>
                <span>{guide.models.length} models</span>
                <span>{guide.tools.length} free tools</span>
                <span>{guide.interactiveCount} interactive tools</span>
                <span>$0, no account</span>
              </div>
              <div className="mt-6">
                <ShareBar path={`/${guide.slug}`} text={shareText} />
              </div>
            </div>
            <div className="hidden animate-rise rounded-3xl border border-line bg-surface/70 p-6 text-center backdrop-blur lg:block lg:min-w-56">
              <p className="font-display text-7xl font-extrabold leading-none tracking-tight text-accent-fg tabular-nums sm:text-8xl">$0</p>
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-faint">per month, forever</p>
            </div>
          </div>
          {guide.stats.length > 0 && (
            <dl className="mt-8 grid grid-cols-2 gap-2 sm:mt-10 sm:grid-cols-4 sm:gap-3">
              {guide.stats.map((s) => (
                <div key={s.label} className="min-w-0 rounded-2xl border border-line bg-surface/60 p-3 backdrop-blur sm:p-4">
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="block font-display text-2xl font-extrabold tracking-tight sm:text-3xl">{s.value}</span>
                    <span className="block text-xs leading-snug text-ink-2 sm:text-sm">{s.label}</span>
                    {s.note && <span className="mt-1 hidden text-xs text-faint sm:block">{s.note}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>

      <nav aria-label="On this page" className="sticky top-[57px] z-30 border-y border-line bg-bg/85 backdrop-blur-xl sm:top-[65px]">
        <ul className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 py-2 sm:px-6">
          {nav.map((n) => (
            <li key={n.id} className="shrink-0">
              <a href={`#${n.id}`} className="block rounded-full px-3 py-1.5 text-xs font-medium text-muted transition hover:bg-surface-2 hover:text-ink">
                {n.t}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-6xl space-y-24 px-4 pt-12 sm:px-6">
        <section id="finder" aria-labelledby="finder-title" className="scroll-mt-32">
          <Head id="finder" kicker="Step 1 · pick a model" title={`${guide.models.length} free models with fewer refusals`}>
            Every one is open-weight, free to download and runs on your own machine. Filter by what you want to do and what you own. {ollamaReady} have a one-line run command; all are on Hugging Face from {makers} different publishers. Sizes and memory are from the real GGUF files.
          </Head>
          <div className="mt-6">
            <ModelFinder models={guide.models} slug={guide.slug} />
          </div>
        </section>

        <section id="will-it-run" aria-labelledby="will-it-run-title" className="scroll-mt-32">
          <Head id="will-it-run" kicker="Step 2 · check your machine" title="Will it run on my machine?">
            A model&apos;s memory is mostly its weights: parameters × bits per weight ÷ 8. A 4-bit 9B model is about 5.6 GB; the same model at 16-bit is 18 GB. Pick a model and your hardware.
          </Head>
          <figure className="mt-6">
            <figcaption className="mb-3 font-display text-xl font-bold tracking-tight">
              <TryBadge />
              VRAM &amp; speed calculator
            </figcaption>
            <VramCalc models={picks} />
          </figure>
        </section>

        <section id="uncensored-explained" aria-labelledby="uncensored-explained-title" className="scroll-mt-32">
          <Head id="uncensored-explained" kicker="Understand it" title="Censored vs abliterated vs uncensored fine-tune" />
          <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
            <div className="prose-v course-prose min-w-0" dangerouslySetInnerHTML={{ __html: guide.explainerHtml }} />
            <figure className="min-w-0">
              <figcaption className="mb-3 font-display text-xl font-bold tracking-tight">
                <TryBadge />
                Abliteration, in 2-D
              </figcaption>
              <AbliterationDemo />
            </figure>
          </div>
        </section>

        <section id="setup" aria-labelledby="setup-title" className="scroll-mt-32">
          <Head id="setup" kicker="Step 3 · run it" title={`Set it up in 5 minutes: ${guide.tools.length} free tools`}>
            No account, no API key, nothing leaves your machine. Easiest path: install LM Studio or Ollama, pick a model above, chat. Want a ChatGPT-style web UI? Add Open WebUI on top.
          </Head>
          <div className="mt-6">
            <SetupTabs tools={guide.tools} slug={guide.slug} />
          </div>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-surface text-xs uppercase tracking-wider text-faint">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">Tool</th>
                  <th className="px-4 py-2.5 font-semibold">Type</th>
                  <th className="px-4 py-2.5 font-semibold">Runs on</th>
                  <th className="px-4 py-2.5 font-semibold">Best for</th>
                </tr>
              </thead>
              <tbody>
                {guide.tools.map((t) => (
                  <tr key={t.id} className="border-t border-line">
                    <td className="px-4 py-2.5 font-semibold">
                      <a href={t.url} target="_blank" rel="noopener" className="text-ink hover:text-accent-fg hover:underline">
                        {t.name} ↗
                      </a>
                    </td>
                    <td className="px-4 py-2.5 text-muted">{t.kind}</td>
                    <td className="px-4 py-2.5 text-muted">{t.os}</td>
                    <td className="px-4 py-2.5 text-ink-2">{t.best}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="paid-vs-free" aria-labelledby="paid-vs-free-title" className="scroll-mt-32">
          <Head id="paid-vs-free" kicker="The money" title="Paid AI vs free open models">
            Top-tier chat subscriptions now cost $20 to $200 a month. Open models cost nothing to download or run; you pay only for the electricity of a machine you already have. They are not as smart as the best paid frontier models, but they&apos;re private, offline, and they don&apos;t lecture you.
          </Head>
          <figure className="mt-6">
            <figcaption className="mb-3 font-display text-xl font-bold tracking-tight">
              <TryBadge />
              What you&apos;d save
            </figcaption>
            <CostCompare plans={guide.plans} />
          </figure>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="bg-surface text-xs uppercase tracking-wider text-faint">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">Plan</th>
                  <th className="px-4 py-2.5 font-semibold">Per month</th>
                  <th className="px-4 py-2.5 font-semibold">Per year</th>
                  <th className="px-4 py-2.5 font-semibold">Source</th>
                </tr>
              </thead>
              <tbody>
                {guide.plans.map((p) => (
                  <tr key={p.name} className="border-t border-line">
                    <td className="px-4 py-2.5 font-semibold text-ink">
                      {p.name}
                      {p.note && <span className="block text-xs font-normal text-faint">{p.note}</span>}
                    </td>
                    <td className="px-4 py-2.5 font-mono">${p.price}</td>
                    <td className="px-4 py-2.5 font-mono">${(p.price * 12).toLocaleString("en-US", { maximumFractionDigits: 2 })}</td>
                    <td className="px-4 py-2.5">
                      <a href={p.url} target="_blank" rel="noopener" className="text-accent-fg hover:underline">
                        pricing page ↗
                      </a>
                    </td>
                  </tr>
                ))}
                <tr className="border-t border-line bg-accent/5">
                  <td className="px-4 py-2.5 font-semibold text-ink">Every model on this page</td>
                  <td className="px-4 py-2.5 font-mono font-bold text-emerald-400">$0</td>
                  <td className="px-4 py-2.5 font-mono font-bold text-emerald-400">$0</td>
                  <td className="px-4 py-2.5 text-muted">open weights</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="math" aria-labelledby="math-title" className="scroll-mt-32">
          <Head id="math" kicker="For the curious" title="The math behind running models locally" />
          {guide.sections.map((s) => (
            <div key={s.id} id={s.id} className="mt-8 scroll-mt-32">
              <h3 className="font-display text-xl font-bold tracking-tight">{s.title}</h3>
              {s.introHtml && <p className="guide-inline mt-1 text-sm text-muted" dangerouslySetInnerHTML={{ __html: s.introHtml }} />}
              <div className="mt-3 grid grid-cols-[minmax(0,1fr)] gap-3 md:grid-cols-2">
                {s.formulas.map((f) => (
                  <article key={f.id} id={f.id} className="min-w-0 scroll-mt-32 rounded-2xl border border-line bg-surface p-4 sm:p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="font-display text-base font-bold tracking-tight">{f.name}</h4>
                      <a href={`#${f.id}`} aria-label={`Link to ${f.name}`} className="grid size-7 shrink-0 place-items-center rounded-full border border-line text-faint transition hover:border-line-2 hover:text-ink">
                        <IconLink width={12} height={12} />
                      </a>
                    </div>
                    <div className="math-block mt-3 overflow-x-auto rounded-xl border border-line bg-bg/70 px-3 py-3 sm:px-5" dangerouslySetInnerHTML={{ __html: f.html }} />
                    <p className="guide-inline mt-3 text-[15px] leading-relaxed text-ink-2" dangerouslySetInnerHTML={{ __html: f.meansHtml }} />
                    {f.exampleHtml && <p className="guide-inline mt-2 rounded-lg bg-surface-2 px-3 py-2 text-sm text-ink-2" dangerouslySetInnerHTML={{ __html: f.exampleHtml }} />}
                  </article>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section id="all-links" aria-labelledby="all-links-title" className="scroll-mt-32">
          <Head id="all-links" kicker="Save it" title={`All ${guide.resources.length} links in one place`}>
            Models, GGUF files, runners, front-ends and the research behind abliteration. Prefer a short list? See{" "}
            <Link href="/uncensored-ai" className="font-semibold text-accent-fg hover:underline">
              the 21 essentials at /uncensored-ai
            </Link>
            .
          </Head>
          <div className="mt-6">
            <ListExplorer slug={guide.slug} items={guide.resources} categories={guide.resourceCategories} tags={guide.resourceTags} verifiedLabel={verifiedLabel} />
          </div>
        </section>

        {guide.bodyHtml && (
          <section id="notes" className="scroll-mt-32 rounded-3xl border border-line p-6 sm:p-10">
            <div className="prose-v course-prose max-w-3xl" dangerouslySetInnerHTML={{ __html: guide.bodyHtml }} />
          </section>
        )}
        {guide.disclaimer && <p className="max-w-3xl text-xs leading-relaxed text-faint">{guide.disclaimer}</p>}
      </div>
    </div>
  );
}
