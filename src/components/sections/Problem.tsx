import { Check, X } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { photos } from "@/lib/photos";
import { Photo } from "../ui/Photo";
import { SectionHeading } from "../ui/primitives";

/**
 * The problem, in one picture and two columns.
 *
 * It used to be two rounded cards side by side - the before/after block every SaaS page ships, drawn with
 * 24px corners on a site whose own corner is 2px - and it stood 1455px tall on a 900px screen, so nobody
 * could hold the before and the after in one look.
 *
 * CargoRain's own poster now carries the scene: the dispatcher buried in his chat groups, the board beside
 * him. It is shown whole, never cropped, because it carries its own words; the two readings of that day
 * stand in the column next to it. The frame's corner comes from the site's radius token, so this block
 * follows the admin's slider like the rest of the page.
 */
export function Problem({ t }: { t: Dictionary }) {
  const p = t.problem;

  return (
    <section aria-labelledby="problem-title" className="relative py-12">
      <div className="container-x">
        <SectionHeading eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} />
        <span id="problem-title" className="sr-only">
          {p.title}
        </span>

        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.4fr_1fr] lg:gap-10">
          <div data-reveal>
            <Photo
              src={photos.problemPoster}
              sizes="(min-width: 1024px) 660px, 100vw"
              className="aspect-[1672/941] w-full rounded-card border border-border shadow-soft"
              dim="dark:brightness-[0.92]"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            <div>
              <span className="inline-flex w-fit rounded-sm bg-danger-soft px-2.5 py-1 text-[11px] font-bold tracking-wider text-danger uppercase">
                {p.beforeLabel}
              </span>
              <ul className="mt-2">
                {p.before.map((item) => (
                  <li key={item} className="flex gap-2.5 py-1 text-[13px] text-muted">
                    <X className="mt-0.5 size-3.5 shrink-0 text-danger" strokeWidth={3} aria-hidden />
                    <span className="line-through decoration-border-strong/40">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:border-t lg:border-border lg:pt-5">
              <span className="inline-flex w-fit rounded-sm bg-foreground px-2.5 py-1 text-[11px] font-bold tracking-wider text-background uppercase">
                {p.afterLabel}
              </span>
              <ul className="mt-2">
                {p.after.map((item) => (
                  <li key={item} className="flex gap-2.5 py-1 text-[13px]">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-accent" strokeWidth={3} aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
