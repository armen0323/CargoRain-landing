import { ArrowDownUp, ArrowRight, Check, MessagesSquare, SlidersHorizontal, X } from "lucide-react";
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

            <div className="relative mt-6 flex h-44 flex-col overflow-hidden rounded-2xl border border-border bg-surface" aria-hidden>
              <div className="relative z-10 flex shrink-0 items-center justify-between gap-2 border-b border-border bg-surface px-3 py-2 text-xs font-semibold">
                <span className="inline-flex min-w-0 items-center gap-1.5 truncate">
                  <MessagesSquare className="size-3.5 text-muted" /> Cargo · Group
                </span>
                <span className="shrink-0 rounded-full bg-danger px-2 py-0.5 text-[10px] text-white tabular-nums">
                  999+ {p.unread}
                </span>
              </div>
              <div className="min-h-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_70%,transparent)]">
              <div className="anim-chat-scroll flex flex-col gap-1.5 p-3">
                {[...p.chats, ...p.chats].map((msg, i) => (
                  <span
                    key={i}
                    className={`max-w-[85%] truncate rounded-2xl px-3 py-1.5 text-xs ${i % 2 ? "self-end rounded-tr-sm bg-foreground/[0.06] text-muted" : "rounded-tl-sm bg-surface-2"} ${i % 5 === 4 ? "font-semibold text-danger" : ""}`}
                  >
                    {msg}
                  </span>
                ))}
              </div>
              </div>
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

            <div className="relative mt-6 h-44 overflow-hidden rounded-2xl border border-border bg-surface p-3 shadow-soft" aria-hidden>
              <div className="flex flex-wrap gap-1.5">
                <span className="inline-flex items-center gap-1 rounded-full border border-accent/40 bg-accent-soft px-2.5 py-1 text-[11px] font-semibold text-accent-strong">
                  <SlidersHorizontal className="size-3" /> {t.hero.visual.filter}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-[11px] font-semibold">
                  <ArrowDownUp className="size-3" /> {t.hero.visual.sort}
                </span>
              </div>
              <div className="mt-2.5 space-y-1.5">
                {[
                  [t.cities.yerevan, t.cities.moscow, t.trucks.tent, "20", "2 400"],
                  [t.cities.gyumri, t.cities.tbilisi, t.trucks.reefer, "12", "450"],
                  [t.cities.yerevan, t.cities.krasnodar, t.trucks.flatbed, "22", "1 300"],
                ].map(([from, to, truck, w, price], i) => (
                  <div
                    key={i}
                    className="wait-reveal anim-pop flex items-center gap-2 rounded-xl bg-surface-2 px-3 py-2 text-xs"
                    style={{ animationDelay: `${400 + i * 160}ms` }}
                  >
                    <span className="truncate font-semibold">
                      {from} → {to}
                    </span>
                    <span className="truncate text-muted">
                      {truck} · {w} {t.common.t}
                    </span>
                    <span className="ml-auto shrink-0 font-bold tabular-nums">${price}</span>
                  </div>
                ))}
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

      </div>
    </section>
  );
}
