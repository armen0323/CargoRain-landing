import { ArrowDownUp, Check, SlidersHorizontal, X } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { photos } from "@/lib/photos";
import { Photo } from "../ui/Photo";
import { SectionHeading } from "../ui/primitives";

/**
 * The problem, on one stage.
 *
 * It used to be two rounded cards side by side - the before/after block every SaaS page ships, drawn with
 * 24px corners on a site whose own corners are 2px, so it read as borrowed. And it stood 1455px tall on a
 * 900px screen: nobody could hold the before and the after in one look, which is the only thing this
 * section has to do.
 *
 * Now there is one picture. The photo is the stage: the chat group runs down the dark left of it, the
 * board sits on the lit right, and under the photo the two lists face each other across a single rule.
 * Every corner comes from the site's own radius token, so this block follows the admin's slider like the
 * rest of the page.
 */
export function Problem({ t }: { t: Dictionary }) {
  const p = t.problem;
  const rows: [string, string, string, string][] = [
    [t.cities.yerevan, t.cities.moscow, t.trucks.tent, "2 400"],
    [t.cities.gyumri, t.cities.tbilisi, t.trucks.reefer, "450"],
    [t.cities.yerevan, t.cities.krasnodar, t.trucks.flatbed, "1 300"],
    [t.cities.vanadzor, t.cities.batumi, t.trucks.box, "600"],
    [t.cities.yerevan, t.cities.tbilisi, t.trucks.reefer, "900"],
    [t.cities.gyumri, t.cities.krasnodar, t.trucks.tent, "1 100"],
  ];

  return (
    <section aria-labelledby="problem-title" className="relative py-12">
      <div className="container-x">
        <SectionHeading eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} />
        <span id="problem-title" className="sr-only">
          {p.title}
        </span>

        {/* The stage: one photo, the chaos on its dark side and the board on its lit one */}
        <div data-reveal className="relative mt-6 overflow-hidden rounded-card border border-border">
          <Photo
            src={photos.dispatcherChats}
            sizes="(min-width: 1024px) 1100px, 100vw"
            position="absolute"
            className="inset-0"
            imgClassName="object-[56%_32%]"
            dim="dark:brightness-[0.7]"
          />
          <span
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(100deg,color-mix(in_oklab,#0b0f14_82%,transparent)_0%,color-mix(in_oklab,#0b0f14_52%,transparent)_30%,color-mix(in_oklab,#0b0f14_16%,transparent)_56%,color-mix(in_oklab,#0b0f14_6%,transparent)_100%)]"
          />

          <div className="relative grid h-[470px] grid-cols-1 gap-4 p-4 sm:h-[280px] sm:grid-cols-2 sm:gap-7 sm:p-5">
            {/* The chat group, scrolling past */}
            <div className="flex min-h-0 flex-col" aria-hidden>
              <span className="inline-flex w-fit rounded-sm bg-danger px-2.5 py-1 text-[11px] font-bold tracking-wider text-white uppercase">
                {p.beforeLabel}
              </span>
              <div className="mt-3 min-h-0 w-full max-w-[320px] flex-1 overflow-hidden [mask-image:linear-gradient(to_bottom,black_64%,transparent)]">
                <div className="anim-chat-scroll flex flex-col gap-1.5">
                  {[...p.chats, ...p.chats].map((msg, i) => (
                    <span
                      key={i}
                      className={`w-fit max-w-[90%] rounded-sm bg-white/90 px-2.5 py-1.5 text-xs text-[#12151a] shadow-soft ${i % 2 ? "self-end" : ""} ${i % 5 === 4 ? "font-semibold text-danger" : ""}`}
                    >
                      {msg}
                    </span>
                  ))}
                </div>
              </div>
              <p className="mt-2 flex items-baseline gap-2">
                <span className="data text-3xl leading-none font-bold text-white tabular-nums">999+</span>
                <span className="text-xs tracking-wide text-white/80">{p.unread}</span>
              </p>
            </div>

            {/* The arrow out of the noise and into the board */}
            <svg
              aria-hidden
              viewBox="0 0 120 60"
              className="pointer-events-none absolute bottom-7 left-[40%] hidden h-9 w-20 text-white drop-shadow-[0_2px_3px_rgba(0,0,0,0.5)] sm:block"
            >
              <path d="M4 44C30 44 44 14 86 14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              <path d="M74 5l14 9-14 10" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>

            {/*
             * The same day, on the board. It is laid over the photo and runs off the right and the bottom of
             * the frame, the way a screen held up in front of a photograph would: the picture stays a picture,
             * and the board is plainly the thing on top of it.
             */}
            <div
              className="relative flex min-h-0 flex-col rounded-card border border-white/25 bg-surface/95 p-3 shadow-lift backdrop-blur-sm sm:-mr-9 sm:-mb-9 sm:mt-1 sm:ml-6 sm:origin-right sm:[transform:perspective(1400px)_rotateY(-5deg)]"
              aria-hidden
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex w-fit rounded-sm bg-foreground px-2.5 py-1 text-[11px] font-bold tracking-wider whitespace-nowrap text-background uppercase">
                  {p.afterLabel}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-sm bg-accent-soft px-2 py-1 text-[11px] font-semibold text-accent-strong">
                    <SlidersHorizontal className="size-3" /> {t.hero.visual.filter}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-sm border border-border px-2 py-1 text-[11px] font-semibold text-muted">
                    <ArrowDownUp className="size-3" /> {t.hero.visual.sort}
                  </span>
                </span>
              </div>
              <div className="mt-2 min-h-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_bottom,black_90%,transparent)]">
                <div className="space-y-1.5">
                  {rows.map(([from, to, truck, price], i) => (
                    <div
                      key={i}
                      className="wait-reveal anim-pop flex items-center gap-2 rounded-sm bg-surface-2 px-2.5 py-2 text-[13px]"
                      style={{ animationDelay: `${300 + i * 150}ms` }}
                    >
                      <span className="truncate font-semibold">
                        {from} → {to}
                      </span>
                      <span className="truncate text-xs text-muted">{truck}</span>
                      <span className="data ml-auto shrink-0 font-bold tabular-nums">${price}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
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
