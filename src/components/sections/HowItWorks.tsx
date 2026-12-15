import { BadgeCheck, BellRing, PenLine } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { delay, SectionHeading } from "../ui/primitives";

const icons = [BadgeCheck, PenLine, BellRing];

export function HowItWorks({ t }: { t: Dictionary }) {
  return (
    <section id="how" className="relative py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading eyebrow={t.how.eyebrow} title={t.how.title} />
        <ol data-reveal className="relative mt-14 grid gap-5 md:grid-cols-3">
          {/* connector line */}
          <svg aria-hidden className="absolute top-12 left-[16%] hidden h-2 w-[68%] md:block" preserveAspectRatio="none" viewBox="0 0 100 2">
            <line x1="0" y1="1" x2="100" y2="1" stroke="var(--border-strong)" strokeWidth="2" strokeDasharray="1.5 2" vectorEffect="non-scaling-stroke" />
            <line x1="0" y1="1" x2="100" y2="1" stroke="var(--brand)" strokeWidth="2" vectorEffect="non-scaling-stroke" className="wait-reveal anim-connector" />
          </svg>
          {t.how.steps.map((step, i) => {
            const Icon = icons[i];
            return (
              <li key={step.title} style={delay(i * 120)} className="step card group relative p-7 transition-transform duration-300 hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <span className="relative grid size-14 place-items-center rounded-2xl bg-brand text-white shadow-glow transition-transform duration-300 group-hover:rotate-[-6deg]">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <span className="text-5xl font-bold text-border tabular-nums" aria-hidden>
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-bold tracking-tight">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{step.body}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
