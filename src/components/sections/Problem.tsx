import { Check, X } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { photos } from "@/lib/photos";
import { Photo } from "../ui/Photo";
import { SectionHeading } from "../ui/primitives";

/**
 * The problem, on CargoRain's own poster.
 *
 * It used to be two rounded cards side by side - the before/after block every SaaS page ships, drawn with
 * 24px corners on a site whose own corner is 2px - and it stood 1455px tall, so nobody could hold the
 * before and the after in one look.
 *
 * The poster carries the scene now: the dispatcher buried in his chat groups, the tablet beside him. The
 * board rows are not laid over the picture - they sit inside the tablet's own screen, in the frame the
 * poster leaves for them, so they read as what that tablet is showing. The numbers below hold that
 * placement: percentages of the poster, measured off the file, so the rows keep their seat at every width.
 */
const SCREEN = {
  /** The card list inside the tablet: x 1005-1585, y 505-830 of the 1672x941 poster. */
  left: "60.1%",
  right: "5.2%",
  top: "53.7%",
  bottom: "11.8%",
  /** The tablet is held at a slight angle, and the cards on it run with it. */
  tilt: "1.5deg",
};

export function Problem({ t }: { t: Dictionary }) {
  const p = t.problem;
  const rows: [string, string, string, string][] = [
    [t.cities.yerevan, t.cities.moscow, `20 ${t.common.t} · ${t.trucks.tent}`, "$2 400"],
    [t.cities.gyumri, t.cities.tbilisi, `12 ${t.common.t} · ${t.trucks.reefer}`, "$450"],
    [t.cities.yerevan, t.cities.krasnodar, `22 ${t.common.t} · ${t.trucks.flatbed}`, "$1 300"],
  ];

  return (
    <section aria-labelledby="problem-title" className="relative py-12">
      <div className="container-x">
        <SectionHeading eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} />
        <span id="problem-title" className="sr-only">
          {p.title}
        </span>

        <div data-reveal className="relative mt-6 aspect-[1672/941] w-full [container-type:inline-size]">
          <Photo
            src={photos.problemPoster}
            sizes="(min-width: 1024px) 1100px, 100vw"
            position="absolute"
            className="inset-0 rounded-card border border-border"
            dim="dark:brightness-[0.92]"
          />

          {/* What that tablet is showing: our own board, in the poster's own frame */}
          <div
            aria-hidden
            className="absolute flex flex-col justify-between"
            style={{
              left: SCREEN.left,
              right: SCREEN.right,
              top: SCREEN.top,
              bottom: SCREEN.bottom,
              transform: `rotate(${SCREEN.tilt})`,
            }}
          >
            {rows.map(([from, to, meta, price], i) => (
              <div
                key={i}
                className="wait-reveal anim-pop flex h-[30%] items-center gap-[3%] rounded-[1cqw] bg-white px-[3.5%] shadow-[0_1px_4px_rgba(16,24,40,0.14)]"
                style={{ animationDelay: `${300 + i * 180}ms` }}
              >
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[clamp(9px,1.15cqw,17px)] leading-tight font-bold text-[#12151a]">
                    {from} → {to}
                  </span>
                  <span className="mt-[0.3cqw] block truncate text-[clamp(7px,0.85cqw,13px)] leading-tight text-[#5b6069]">
                    {meta}
                  </span>
                </span>
                <span className="data shrink-0 rounded-full bg-[#1457ff] px-[0.9cqw] py-[0.35cqw] text-[clamp(8px,0.95cqw,14px)] font-bold text-white tabular-nums">
                  {price}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* The two readings of that day, facing each other across one rule */}
        <div className="mt-5 grid gap-x-10 border-t border-border pt-4 sm:grid-cols-2">
          <ul>
            {p.before.map((item) => (
              <li key={item} className="flex gap-2.5 py-1 text-[13px] text-muted">
                <X className="mt-0.5 size-3.5 shrink-0 text-danger" strokeWidth={3} aria-hidden />
                <span className="line-through decoration-border-strong/40">{item}</span>
              </li>
            ))}
          </ul>
          <ul className="sm:border-l sm:border-border sm:pl-10">
            {p.after.map((item) => (
              <li key={item} className="flex gap-2.5 py-1 text-[13px]">
                <Check className="mt-0.5 size-3.5 shrink-0 text-accent" strokeWidth={3} aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
