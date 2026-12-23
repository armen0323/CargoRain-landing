"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

/**
 * Digits in groups of three, the same on the server and in the browser.
 *
 * `Intl.NumberFormat` is not: Node and the browser ship different locale data, so Armenian came out as
 * "7 200 000" on one side and "7,200,000" on the other, and React threw the server's HTML away over it.
 */
function groupDigits(value: number, lang: Locale): string {
  const separator = lang === "en" ? "," : "\u00a0";
  return String(Math.max(0, Math.round(value))).replace(/\B(?=(\d{3})+(?!\d))/g, separator);
}

const FIELD = "w-full rounded-xl border border-border-strong bg-surface-2 px-4 py-3 text-base tabular-nums outline-none transition focus:border-brand focus:bg-surface focus:ring-4 focus:ring-[color-mix(in_oklab,var(--brand)_14%,transparent)]";

/**
 * One numeric input. Declared here rather than inside the component on purpose: a component built during
 * render is a new type on every keystroke, so React would throw the input away and take the caret with it.
 */
function Row({ id, text, value, onChange, step }: {
  id: string;
  text: string;
  value: number;
  onChange: (value: number) => void;
  step?: number;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium" htmlFor={id}>{text}</label>
      <input
        id={id}
        type="number"
        min={0}
        step={step ?? 1}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className={FIELD}
      />
    </div>
  );
}

/**
 * What a fleet's empty kilometres cost it in a year.
 *
 * Every number is the admin's, including the two assumptions the whole sum turns on, and all of them are on
 * screen rather than buried in the code - a figure a visitor cannot check is worth nothing to them, and the
 * ones they can check are what make the call afterwards an easy one.
 *
 * The maths, in one line: the kilometres that run empty today, the share of those a return load removes, and
 * what a kilometre costs in fuel and in driver time. Nothing else is counted, which is said on the page.
 */
export function Calculator({ t, lang }: { t: Dictionary; lang: Locale }) {
  const c = t.calculator;
  const num = (value: string, fallback: number) => {
    const parsed = Number(String(value).replace(",", "."));
    return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
  };

  const [trucks, setTrucks] = useState(() => num(c.defaultTrucks, 10));
  const [km, setKm] = useState(() => num(c.defaultKm, 90000));
  const [emptyShare, setEmptyShare] = useState(() => num(c.defaultEmptyShare, 25));
  const [reduction, setReduction] = useState(() => num(c.defaultReduction, 20));
  const [fuel, setFuel] = useState(() => num(c.defaultFuel, 30));
  const [fuelPrice, setFuelPrice] = useState(() => num(c.defaultFuelPrice, 450));
  const [driverRate, setDriverRate] = useState(() => num(c.defaultDriverRate, 1500));
  const [speed, setSpeed] = useState(() => num(c.defaultSpeed, 60));
  const [advanced, setAdvanced] = useState(false);

  const saving = useMemo(() => {
    const totalKm = trucks * km;
    const emptyKm = totalKm * (emptyShare / 100);
    const savedKm = emptyKm * (reduction / 100);
    const perKm = (fuel / 100) * fuelPrice + driverRate / Math.max(speed, 1);
    return Math.round(savedKm * perKm);
  }, [trucks, km, emptyShare, reduction, fuel, fuelPrice, driverRate, speed]);

  const formatted = useMemo(() => groupDigits(saving, lang), [saving, lang]);

  return (
    <section id="calculator" aria-labelledby="calculator-title" className="py-20 sm:py-28">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.18em] text-brand uppercase">{c.eyebrow}</p>
          <h2 id="calculator-title" className="mt-4 text-3xl leading-[1.1] font-bold tracking-tight text-balance sm:text-4xl">
            {c.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{c.subtitle}</p>
        </div>

        <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-[28px] border border-border bg-surface shadow-lift">
          <div className="grid lg:grid-cols-[1fr_0.85fr]">
            <div className="p-7 sm:p-10">
              <div className="grid gap-4 sm:grid-cols-2">
                <Row id="calc-trucks" text={c.trucksLabel} value={trucks} onChange={setTrucks} />
                <Row id="calc-km" text={c.kmLabel} value={km} onChange={setKm} step={1000} />
              </div>

              <button
                type="button"
                onClick={() => setAdvanced((open) => !open)}
                aria-expanded={advanced}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand"
              >
                {c.advancedLabel}
                <ChevronDown className={`size-4 transition-transform ${advanced ? "rotate-180" : ""}`} aria-hidden />
              </button>

              {advanced && (
                <div className="mt-5 grid gap-4 border-t border-border pt-5 sm:grid-cols-2">
                  <Row id="calc-empty" text={c.emptyShareLabel} value={emptyShare} onChange={setEmptyShare} />
                  <Row id="calc-reduction" text={c.reductionLabel} value={reduction} onChange={setReduction} />
                  <Row id="calc-fuel" text={c.fuelLabel} value={fuel} onChange={setFuel} />
                  <Row id="calc-fuel-price" text={c.fuelPriceLabel} value={fuelPrice} onChange={setFuelPrice} />
                  <Row id="calc-driver" text={c.driverRateLabel} value={driverRate} onChange={setDriverRate} step={50} />
                  <Row id="calc-speed" text={c.speedLabel} value={speed} onChange={setSpeed} />
                </div>
              )}
            </div>

            <aside className="relative flex flex-col justify-center overflow-hidden bg-[oklch(0.2_0.06_264)] p-7 text-white sm:p-10 dark:bg-surface-2">
              <div aria-hidden className="bg-grid absolute inset-0 opacity-40 [--grid-line:rgb(255_255_255/0.07)]" />
              <div aria-hidden className="anim-aurora absolute -top-24 -right-24 size-[22rem] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--brand)_55%,transparent),transparent_65%)]" />

              <div className="relative">
                <p className="text-sm text-white/60">{c.resultLabel}</p>
                <p className="mt-2 text-4xl leading-none font-bold tracking-tight tabular-nums sm:text-5xl">
                  {formatted} {c.currency}
                </p>
                <p className="mt-1.5 text-sm text-white/60">{c.perYear}</p>

                <Link
                  href={`/${lang}/contact`}
                  className="mt-7 inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-base font-semibold text-brand transition-transform hover:-translate-y-0.5"
                >
                  {c.cta}
                </Link>

                {/* The assumptions sit with the number, not behind a link. A figure nobody can check is worth nothing. */}
                <div className="mt-8 border-t border-white/15 pt-5">
                  <p className="text-xs font-semibold tracking-wider text-white/50 uppercase">{c.assumptionsTitle}</p>
                  <p className="mt-2 text-sm leading-relaxed whitespace-pre-line text-white/70">{c.assumptions}</p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
