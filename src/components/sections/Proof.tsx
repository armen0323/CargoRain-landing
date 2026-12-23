import { Quote } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { delay, Eyebrow } from "../ui/primitives";

/**
 * The three blocks that carry evidence rather than argument: who already uses this, what it moves, and what a
 * customer says about it.
 *
 * Each one returns nothing at all while its list is empty. That is the whole design: the site ships with no
 * logos, no figures and no quotes, because inventing them is worse than leaving the page shorter, and an
 * admin filling the first one in the panel is what brings the block onto the page.
 */

export function Logos({ t }: { t: Dictionary }) {
  const l = t.logos;
  if (l.companies.length === 0) return null;

  return (
    <section id="logos" aria-labelledby="logos-title" className="py-14 sm:py-16">
      <div className="container-x">
        <div data-reveal className="text-center">
          <Eyebrow>{l.eyebrow}</Eyebrow>
          <h2 id="logos-title" className="mt-3 text-lg font-semibold text-balance text-muted sm:text-xl">
            {l.title}
          </h2>
        </div>

        <ul className="mt-9 flex flex-wrap items-center justify-center gap-x-10 gap-y-8 sm:gap-x-14">
          {l.companies.map((company, i) => (
            <li key={company.slug ?? company.name} data-reveal style={delay(i * 60)}>
              {company.image ? (
                /* eslint-disable-next-line @next/next/no-img-element -- the logo is uploaded in the panel and
                   served from whichever host the API runs on, which next/image would need listed at build time */
                <img
                  src={company.image}
                  alt={company.name}
                  loading="lazy"
                  className="h-8 w-auto max-w-[9rem] object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0 sm:h-10 dark:invert dark:opacity-60"
                />
              ) : (
                <span className="text-base font-semibold text-muted sm:text-lg">{company.name}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Numbers({ t }: { t: Dictionary }) {
  const n = t.numbers;
  if (n.metrics.length === 0) return null;

  return (
    <section id="numbers" aria-labelledby="numbers-title" className="py-20 sm:py-28">
      <div className="container-x">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>{n.eyebrow}</Eyebrow>
          <h2 id="numbers-title" className="mt-4 text-3xl leading-[1.1] font-bold tracking-tight text-balance sm:text-4xl">
            {n.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{n.subtitle}</p>
        </div>

        <dl className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {n.metrics.map((metric, i) => (
            <div
              key={metric.slug ?? metric.label}
              data-reveal
              style={delay(i * 90)}
              className="rounded-2xl border border-border bg-surface p-6 text-center shadow-soft"
            >
              <dt className="sr-only">{metric.label}</dt>
              <dd>
                <span className="block text-4xl font-bold tracking-tight tabular-nums text-brand sm:text-5xl">{metric.value}</span>
                <span className="mt-2 block text-sm leading-relaxed text-muted">{metric.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Voices({ t }: { t: Dictionary }) {
  const v = t.voices;
  if (v.quotes.length === 0) return null;

  return (
    <section id="voices" aria-labelledby="voices-title" className="py-20 sm:py-28">
      <div className="container-x">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>{v.eyebrow}</Eyebrow>
          <h2 id="voices-title" className="mt-4 text-3xl leading-[1.1] font-bold tracking-tight text-balance sm:text-4xl">
            {v.title}
          </h2>
        </div>

        <ul className="mt-12 grid gap-4 lg:grid-cols-2">
          {v.quotes.map((quote, i) => (
            <li
              key={quote.slug ?? quote.name}
              data-reveal
              style={delay(i * 110)}
              className="flex flex-col rounded-2xl border border-border bg-surface p-6 shadow-soft sm:p-8"
            >
              <Quote className="size-7 shrink-0 text-brand/40" aria-hidden />
              <blockquote className="mt-4 flex-1 text-base leading-relaxed text-pretty sm:text-lg">{quote.body}</blockquote>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                {quote.image && (
                  /* eslint-disable-next-line @next/next/no-img-element -- uploaded in the panel, as above */
                  <img src={quote.image} alt="" loading="lazy" className="size-11 shrink-0 rounded-full object-cover" />
                )}
                <span className="min-w-0">
                  <span className="block truncate font-semibold">{quote.name}</span>
                  <span className="block truncate text-sm text-muted">
                    {[quote.role, quote.company].filter(Boolean).join(" · ")}
                  </span>
                </span>
              </figcaption>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
