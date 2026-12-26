import { Check, Hash, LayoutGrid, Users } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { delay, SectionHeading } from "../ui/primitives";

/**
 * The three pillars of the platform, stated plainly: what it is, what it does, what you get.
 *
 * Each pillar can be given a photo in the panel, and shows it at the head of its column.
 */
export function Solution({ t }: { t: Dictionary }) {
  const s = t.solution;
  const icons = [LayoutGrid, Hash, Users];

  return (
    <section id="solution" aria-labelledby="solution-title" className="relative py-16 sm:py-20">
      <div className="container-x">
        <SectionHeading eyebrow={s.eyebrow} title={s.title} subtitle={s.subtitle} />
        <span id="solution-title" className="sr-only">
          {s.title}
        </span>
        {/* Columns of one ledger rather than three floating cards: they are read across, and compared. */}
        <div className="mt-12 grid border-t border-border-strong lg:grid-cols-3">
          {s.pillars.map((p, i) => {
            const Icon = icons[i];
            return (
              <article
                key={p.title}
                data-reveal
                style={delay(i * 110)}
                className="group flex flex-col border-b border-border py-7 lg:border-r lg:border-b-0 lg:px-7 lg:first:pl-0 lg:last:border-r-0"
              >
                <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="grid size-9 place-items-center border border-border-strong text-foreground transition-colors group-hover:bg-foreground group-hover:text-background">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <span className="data text-[13px] font-medium tracking-[0.18em] text-signal" aria-hidden>
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-semibold tracking-[-0.015em]">{p.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{p.body}</p>
                <ul className="mt-5 space-y-1.5">
                  {p.points.map((pt, j) => (
                    <li key={pt} className="flex items-start gap-2 text-[13px] text-muted">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-signal" strokeWidth={2.5} aria-hidden />
                      <span>
                        {pt}
                        {i === 2 && j === p.points.length - 1 && <span className="data ml-1.5 text-[11px] tracking-[0.1em] uppercase">· {s.soon}</span>}
                      </span>
                    </li>
                  ))}
                </ul>
                </div>
                {p.image && (
                  <div className="mt-7 border-t border-border pt-7">
                    {/* eslint-disable-next-line @next/next/no-img-element -- the photo is uploaded in the panel and served
                        from whichever host the API runs on, which next/image would need listed at build time */}
                    <img
                      src={p.image}
                      alt=""
                      loading="lazy"
                      className="h-[200px] w-full object-cover dark:brightness-[0.8] dark:saturate-[0.9]"
                    />
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
