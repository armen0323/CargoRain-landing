import { ArrowRight, BellRing, Building2, Check, MessageCircle, PhoneMissed, X } from "lucide-react";
import type { CSSProperties } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { delay, SectionHeading } from "../ui/primitives";

export function Problem({ t }: { t: Dictionary }) {
  const p = t.problem;
  return (
    <section aria-labelledby="problem-title" className="relative py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} />
        <span id="problem-title" className="sr-only">
          {p.title}
        </span>

        <div className="relative mt-14 grid gap-5 lg:grid-cols-2 lg:gap-8">
          {/* Before */}
          <article data-reveal className="relative overflow-hidden rounded-[24px] border border-border bg-surface-2 p-6 sm:p-8">
            <p className="inline-flex rounded-full bg-danger-soft px-3 py-1 text-xs font-bold tracking-wide text-danger uppercase">{p.beforeLabel}</p>

            <div className="relative mt-6 h-40" aria-hidden>
              {[
                { top: "0%", left: "0%", r: "-4deg", d: 0 },
                { top: "34%", left: "28%", r: "3deg", d: 0.15 },
                { top: "62%", left: "6%", r: "-2deg", d: 0.3 },
              ].map((pos, i) => (
                <span
                  key={i}
                  className="wait-reveal anim-jitter absolute inline-flex items-center gap-2 whitespace-nowrap rounded-2xl border border-border bg-surface px-3 py-2 text-xs font-semibold shadow-soft"
                  style={{ top: pos.top, left: pos.left, ["--r" as string]: pos.r, animationDelay: `${pos.d}s` } as CSSProperties}
                >
                  <span className="grid size-6 place-items-center rounded-full bg-danger-soft text-danger">
                    <PhoneMissed className="size-3.5" />
                  </span>
                  {p.missed}
                  <span className="rounded-full bg-danger px-1.5 text-[10px] text-white tabular-nums">{3 + i * 2}</span>
                </span>
              ))}
              {[
                { top: "8%", right: "0%", r: "3deg" },
                { top: "52%", right: "4%", r: "-3deg" },
              ].map((pos, i) => (
                <span
                  key={i}
                  className="absolute inline-flex max-w-[60%] items-center gap-2 rounded-2xl max-sm:hidden rounded-tr-sm bg-foreground/[0.06] px-3 py-2 text-xs text-muted"
                  style={{ top: pos.top, right: pos.right, transform: `rotate(${pos.r})` }}
                >
                  <MessageCircle className="size-3.5 shrink-0" />
                  <span className="truncate">{p.chat}</span>
                </span>
              ))}
            </div>

            <ul className="mt-6 space-y-3">
              {p.before.map((item) => (
                <li key={item} className="flex gap-3 text-[15px] text-muted">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-danger-soft text-danger">
                    <X className="size-3" strokeWidth={3} aria-hidden />
                  </span>
                  <span className="line-through decoration-border-strong decoration-1">{item}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Arrow between */}
          <span
            aria-hidden
            className="absolute top-1/2 left-1/2 z-10 hidden size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand text-white shadow-glow lg:grid"
          >
            <ArrowRight className="size-5" />
          </span>

          {/* After */}
          <article data-reveal style={delay(150)} className="card relative overflow-hidden border-accent/50 p-6 sm:p-8">
            <div aria-hidden className="absolute -top-24 -right-24 size-64 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--brand)_18%,transparent),transparent_70%)]" />
            <p className="relative inline-flex rounded-full bg-accent-soft px-3 py-1 text-xs font-bold tracking-wide text-accent-strong uppercase">{p.afterLabel}</p>

            <div className="relative mt-6 grid h-40 grid-cols-[minmax(0,1fr)] place-items-center" aria-hidden>
              <div className="wait-reveal anim-pop flex w-full max-w-sm items-center gap-3 rounded-2xl border border-border bg-surface p-3.5 shadow-lift" style={{ animationDelay: "500ms" }}>
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand text-white shadow-glow">
                  <BellRing className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{t.hero.visual.matchTitle}</p>
                  <p className="truncate text-xs text-muted">{t.hero.visual.matchBody}</p>
                </div>
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-success-soft text-success">
                  <Check className="size-4" strokeWidth={3} />
                </span>
              </div>
            </div>

            <ul className="relative mt-6 space-y-3">
              {p.after.map((item) => (
                <li key={item} className="flex gap-3 text-[15px]">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand text-white">
                    <Check className="size-3" strokeWidth={3} aria-hidden />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>

        {/* Insider story */}
        <div data-reveal className="mx-auto mt-8 flex max-w-4xl flex-col gap-4 rounded-3xl border border-border bg-surface p-6 shadow-soft sm:flex-row sm:items-center sm:p-7">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand to-accent text-white shadow-glow">
            <Building2 className="size-6" aria-hidden />
          </span>
          <div>
            <h3 className="font-bold">{p.insiderTitle}</h3>
            <p className="mt-1 text-[15px] leading-relaxed text-muted">{p.insiderBody}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
