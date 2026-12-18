import { Clock, Hash, LayoutGrid, ShieldCheck, Users } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { delay, SectionHeading } from "../ui/primitives";

const icons = [Hash, ShieldCheck, LayoutGrid, Users];

export function HowItWorks({ t }: { t: Dictionary }) {
  return (
    <section id="how" className="relative py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading eyebrow={t.how.eyebrow} title={t.how.title} />
        <ol data-reveal className="relative mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {/* connector line */}
          <svg aria-hidden className="absolute top-12 left-[12%] hidden h-2 w-[76%] xl:block" preserveAspectRatio="none" viewBox="0 0 100 2">
            <line x1="0" y1="1" x2="100" y2="1" stroke="var(--border-strong)" strokeWidth="2" strokeDasharray="1.5 2" vectorEffect="non-scaling-stroke" />
            <line x1="0" y1="1" x2="100" y2="1" stroke="var(--brand)" strokeWidth="2" vectorEffect="non-scaling-stroke" className="wait-reveal anim-connector" />
          </svg>
          {t.how.steps.map((step, i) => {
            const Icon = icons[i];
            return (
              <li key={step.title} style={delay(i * 120)} className="step card group relative flex flex-col p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="relative grid size-14 place-items-center rounded-2xl bg-brand text-white shadow-glow transition-transform duration-300 group-hover:rotate-[-6deg]">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <span className="text-5xl font-bold tabular-nums text-transparent [-webkit-text-stroke:1.5px_color-mix(in_oklab,var(--foreground)_30%,transparent)]" aria-hidden>
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-bold tracking-tight">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{step.body}</p>
                {i === 1 && (
                  <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-warning/40 bg-warning/10 p-3" aria-hidden>
                    <Clock className="mt-0.5 size-4 shrink-0 text-[color-mix(in_oklab,var(--warning)_70%,black)] dark:text-warning" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold">{t.how.review.title}</p>
                      <p className="mt-0.5 text-[11px] leading-snug text-muted">{t.how.review.body}</p>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
