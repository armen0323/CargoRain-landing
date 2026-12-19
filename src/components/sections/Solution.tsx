import { Check, Hash, LayoutGrid, Users } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { delay, SectionHeading } from "../ui/primitives";

/** The three pillars of the platform, stated plainly: what it is, what it does, what you get. */
export function Solution({ t }: { t: Dictionary }) {
  const s = t.solution;
  const icons = [LayoutGrid, Hash, Users];

  return (
    <section id="solution" aria-labelledby="solution-title" className="relative py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading eyebrow={s.eyebrow} title={s.title} subtitle={s.subtitle} />
        <span id="solution-title" className="sr-only">
          {s.title}
        </span>
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {s.pillars.map((p, i) => {
            const Icon = icons[i];
            return (
              <article key={p.title} data-reveal style={delay(i * 110)} className="card group overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-2xl bg-brand text-white shadow-glow">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="text-3xl font-bold tabular-nums text-transparent [-webkit-text-stroke:1.5px_color-mix(in_oklab,var(--foreground)_30%,transparent)]" aria-hidden>
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold tracking-tight">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.body}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {p.points.map((pt, j) => (
                    <li key={pt} className="inline-flex items-center gap-1 rounded-full bg-surface-2 px-2.5 py-1 text-xs font-semibold">
                      <Check className="size-3 text-success" strokeWidth={3} aria-hidden />
                      {pt}
                      {i === 2 && j === p.points.length - 1 && <span className="text-muted">· {s.soon}</span>}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
