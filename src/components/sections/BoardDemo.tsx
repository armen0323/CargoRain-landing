"use client";

import { ArrowDownUp, Check, RotateCcw, Search } from "lucide-react";
import { useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { LoadCard, type MockLoad } from "../mock/LoadCard";
import { cx } from "../ui/primitives";

/**
 * Illustrative listings for the demo only - not real market data.
 *
 * The first one answers every chip at once - Yerevan, tent, 20t, saved - so no combination a visitor can
 * press empties the board. That is deliberate: a marketing demo that can be made to say "nothing found"
 * teaches the wrong thing about the product. Keep it true of whatever replaces these rows.
 */
type DemoLoad = MockLoad & { saved?: boolean };
const LOADS: DemoLoad[] = [
  { from: "yerevan", to: "moscow", truck: "tent", weight: 20, volume: 86, distance: 2240, price: 2400, saved: true },
  { from: "yerevan", to: "minsk", truck: "reefer", weight: 15, volume: 70, distance: 2700 },
  { from: "gyumri", to: "tbilisi", truck: "tent", weight: 12, volume: 45, distance: 170, price: 450, saved: true },
  { from: "yerevan", to: "krasnodar", truck: "flatbed", weight: 22, distance: 1100, price: 1300 },
  { from: "almaty", to: "bishkek", truck: "container", weight: 18, volume: 67, distance: 240, price: 650 },
];

// The chips mirror t.film.chips: [location + radius, truck type, weight cap, saved companies]
const FILTERS: ((l: DemoLoad) => boolean)[] = [
  (l) => l.from === "yerevan" || l.from === "gyumri",
  (l) => l.truck === "tent",
  (l) => l.weight <= 20,
  (l) => !!l.saved,
];

export function BoardDemo({ t }: { t: Dictionary }) {
  const [active, setActive] = useState<boolean[]>([true, false, false, false]);
  const cardT = { cities: t.cities, trucks: t.trucks, common: t.common };
  const b = t.features.board;
  const shown = LOADS.filter((l) => FILTERS.every((f, i) => !active[i] || f(l)));
  const toggle = (i: number) => setActive((a) => a.map((v, j) => (j === i ? !v : v)));
  const dirty = active.some((v, i) => v !== (i === 0));

  return (
    <div className="rounded-2xl border border-border bg-surface-2 p-3 sm:p-4">
      <div className="flex flex-wrap items-center gap-2" aria-hidden>
        <span className="inline-flex h-9 min-w-0 flex-1 items-center gap-2 rounded-full border border-border bg-surface px-3 text-xs text-muted">
          <Search className="size-3.5 shrink-0" /> <span className="truncate">{t.cities.yerevan} → {t.cities.moscow}</span>
        </span>
        <span className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-surface px-3 text-xs font-semibold">
          <ArrowDownUp className="size-3.5" /> $
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <p className="text-xs font-semibold text-muted">{b.demoLabel}</p>
        <button
          type="button"
          onClick={() => setActive([true, false, false, false])}
          disabled={!dirty}
          className="inline-flex min-h-8 items-center gap-1 rounded-full px-2 text-xs font-semibold text-accent-strong transition-opacity disabled:pointer-events-none disabled:opacity-0"
        >
          <RotateCcw className="size-3" aria-hidden /> {b.reset}
        </button>
      </div>

      <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={b.demoLabel}>
        {t.film.chips.map((c, i) => (
          <button
            key={c}
            type="button"
            aria-pressed={active[i]}
            onClick={() => toggle(i)}
            data-track="demo_filter"
            data-track-location={String(i)}
            className={cx(
              "chip inline-flex min-h-9 items-center gap-1 rounded-full px-3 text-xs font-semibold transition-[background-color,color,border-color,transform] duration-200 active:scale-95",
              active[i] ? "bg-brand text-white shadow-glow" : "border border-border bg-surface hover:border-accent",
            )}
          >
            <span className={cx("grid overflow-hidden transition-[width,opacity] duration-200", active[i] ? "w-3 opacity-100" : "w-0 opacity-0")} aria-hidden>
              <Check className="size-3" strokeWidth={3} />
            </span>
            {c}
          </button>
        ))}
      </div>

      <p className="mt-3 text-xs font-semibold text-muted tabular-nums" aria-live="polite">
        <span key={shown.length} className="anim-count inline-block text-foreground">
          {shown.length}
        </span>{" "}
        {t.film.results}
      </p>

      <ul className="mt-2 grid gap-2.5 sm:grid-cols-2" aria-hidden>
        {shown.map((l) => (
          <li key={`${l.from}-${l.to}`} className="wait-reveal anim-board-in">
            <LoadCard load={l} t={cardT} />
          </li>
        ))}
      </ul>
    </div>
  );
}
