import { ArrowRight, Check, Gift } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { pricingConfig, signupHref } from "@/lib/config";
import { cx, delay, SectionHeading } from "../ui/primitives";

/**
 * Free / Pro / Individual + the launch offer. Prices come from `pricingConfig` (indicative placeholders,
 * to be managed from the admin panel later).
 */
export function Pricing({ t, lang }: { t: Dictionary; lang: string }) {
  const p = t.pricing;
  return (
    <section id="pricing" className="relative py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} />

        <div data-reveal className="mx-auto mt-10 flex max-w-3xl flex-col items-center gap-3 rounded-3xl border border-accent/40 bg-accent-soft px-6 py-5 text-center sm:flex-row sm:text-left">
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand text-white shadow-glow">
            <Gift className="size-5" aria-hidden />
          </span>
          <p className="text-[15px] leading-snug">
            <span className="font-bold text-accent-strong">{p.promoLabel}: </span>
            <span className="font-semibold">{p.promo}</span>
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {p.plans.map((plan, i) => {
            const price = pricingConfig.plans[plan.id];
            const featured = plan.id === "pro";
            const contact = plan.id === "individual";
            return (
              <article
                key={plan.id}
                data-reveal
                style={delay(i * 100)}
                className={cx("card relative flex flex-col p-6 sm:p-7", featured && "border-brand ring-2 ring-brand/30 shadow-lift")}
              >
                {featured && <span className="absolute -top-3 left-6 rounded-full bg-brand px-3 py-1 text-xs font-bold text-white shadow-glow">{p.popular}</span>}
                <h3 className="text-xl font-bold tracking-tight">{plan.name}</h3>
                <p className="mt-1 text-sm text-muted">{plan.desc}</p>
                <p className="mt-5 flex items-baseline gap-1.5">
                  {price === null ? (
                    <span className="text-3xl font-bold tracking-tight">{p.custom}</span>
                  ) : (
                    <>
                      <span className="text-4xl font-bold tracking-tight tabular-nums">
                        {pricingConfig.symbol}
                        {price}
                      </span>
                      <span className="text-sm text-muted">{p.perMonth}</span>
                    </>
                  )}
                </p>
                <ul className="mt-6 flex-1 space-y-2.5">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex gap-2.5 text-[15px]">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-strong">
                        <Check className="size-3" strokeWidth={3} aria-hidden />
                      </span>
                      {feat}
                    </li>
                  ))}
                </ul>
                {contact ? (
                  <button
                    type="button"
                    data-open-contact
                    data-track="pricing_click"
                    data-track-location={plan.id}
                    className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border-strong bg-surface px-6 font-semibold shadow-soft transition-all hover:-translate-y-0.5 hover:border-accent"
                  >
                    {plan.cta}
                  </button>
                ) : (
                  <a
                    href={signupHref(lang)}
                    data-track="pricing_click"
                    data-track-location={plan.id}
                    className={cx(
                      "group mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 font-semibold transition-all hover:-translate-y-0.5",
                      featured ? "bg-brand text-white shadow-glow" : "border border-border-strong bg-surface shadow-soft hover:border-accent",
                    )}
                  >
                    {plan.cta}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </a>
                )}
              </article>
            );
          })}
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-muted">{p.note}</p>
      </div>
    </section>
  );
}
