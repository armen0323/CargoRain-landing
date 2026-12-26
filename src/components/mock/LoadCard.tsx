import { Calendar, Clock, Compass, MapPin, Truck } from "lucide-react";
import type { CSSProperties } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { cx } from "../ui/primitives";

/**
 * One row of the board, drawn the way the app draws it.
 *
 * The site used to show an invented card - a route, some chips, a price - which looked tidy and looked like
 * nothing a dispatcher had ever used. This follows the real one: when it was posted and for which date down
 * the left, the route stacked with its two markers, the price at the top right, the sizes on one line under
 * it, and whose load it is at the bottom. A visitor who has the app open should recognise this immediately.
 *
 * A truck is the same card with two differences: it starts from a truck rather than a dot, and where a load
 * names its destination a truck may simply be going anywhere.
 */
export type MockLoad = {
  /** A truck on offer rather than a load looking for one */
  isTruck?: boolean;
  from: keyof Dictionary["cities"];
  /** The country code the app prints after a city. Left out, the city stands alone. */
  fromCountry?: string;
  /** A truck with no destination yet shows "any direction" instead */
  to?: keyof Dictionary["cities"];
  toCountry?: string;
  truck: keyof Dictionary["trucks"];
  /** Kilograms, as the app shows them */
  weight: number;
  volume?: number;
  distance?: number;
  price?: number;
  /** Full or part load, in the shipping terms everyone in the trade already reads */
  loadType?: "FTL" | "LTL";
  /** How many days ago it was posted, and the date it is wanted for. Both or neither: the rail needs the pair. */
  posted?: number;
  date?: string;
  /** Whose it is. A demo that is making a different point can leave it out. */
  company?: string;
  isNew?: boolean;
};

/*
 * Invented hauliers, deliberately. The rows on a marketing page are a drawing of the product, and a drawing
 * that names real companies puts words in their mouth. These four are placeholders until the panel carries
 * the demo's companies the way it already carries its cities and truck types.
 */
export const heroLoads: MockLoad[] = [
  { from: "yerevan", fromCountry: "AM", to: "moscow", toCountry: "RU", truck: "tent", weight: 20000, volume: 86, distance: 2240, price: 2400, loadType: "FTL", posted: 2, date: "28.12", company: "Vector Trans", isNew: true },
  { from: "gyumri", fromCountry: "AM", to: "tbilisi", toCountry: "GE", truck: "reefer", weight: 12000, volume: 45, distance: 170, loadType: "LTL", posted: 6, date: "26.12", company: "Meridian Cargo" },
  { from: "almaty", fromCountry: "KZ", to: "bishkek", toCountry: "KG", truck: "container", weight: 18000, volume: 67, distance: 240, price: 650, loadType: "FTL", posted: 7, date: "26.12", company: "Northline Logistics" },
  { from: "minsk", fromCountry: "BY", to: "moscow", toCountry: "RU", truck: "flatbed", weight: 22000, volume: 90, distance: 720, price: 1100, loadType: "FTL", posted: 13, date: "28.12", company: "Delta Freight" },
];

export const heroTrucks: MockLoad[] = [
  { isTruck: true, from: "vanadzor", fromCountry: "AM", truck: "tent", weight: 23000, volume: 90, price: 2300, loadType: "FTL", posted: 3, date: "26.12", company: "Vector Trans" },
  { isTruck: true, from: "yerevan", fromCountry: "AM", to: "krasnodar", toCountry: "RU", truck: "tent", weight: 12000, volume: 45, distance: 2338, loadType: "LTL", posted: 6, date: "26.12", company: "Meridian Cargo" },
  { isTruck: true, from: "yerevan", fromCountry: "AM", truck: "container", weight: 20000, volume: 90, loadType: "FTL", posted: 6, date: "26.12", company: "Northline Logistics" },
  { isTruck: true, from: "batumi", fromCountry: "GE", to: "astana", toCountry: "KZ", truck: "box", weight: 9000, volume: 40, distance: 3090, price: 6000, loadType: "FTL", posted: 1, date: "27.12", company: "Delta Freight", isNew: true },
];

const fmt = (n: number) => n.toLocaleString("en-US").replace(/,/g, " ");

export type CardWords = Pick<Dictionary, "cities" | "trucks" | "common"> & {
  newBadge?: string;
  anyDirection?: string;
};

export function LoadCard({
  load,
  t,
  className,
  style,
  compact,
  highlight,
}: {
  load: MockLoad;
  t: CardWords;
  className?: string;
  style?: CSSProperties;
  compact?: boolean;
  highlight?: boolean;
}) {
  const Origin = load.isTruck ? Truck : Dot;

  return (
    <article
      className={cx(
        "relative flex gap-3 rounded-card border bg-surface p-3 transition-colors sm:gap-4 sm:p-3.5",
        highlight ? "border-accent" : "border-border",
        className,
      )}
      style={style}
    >
      {/* When it went up, and the day it is wanted for. Two facts a dispatcher reads before anything else. */}
      {!compact && load.posted !== undefined && load.date !== undefined && (
        <div className="flex w-10 shrink-0 flex-col items-center gap-3 pt-0.5 text-[10px] text-muted">
          <span className="flex flex-col items-center gap-0.5">
            <Clock className="size-4" aria-hidden />
            <span className="tabular-nums">
              {load.posted}
              {t.common.days}
            </span>
          </span>
          <span className="flex flex-col items-center gap-0.5">
            <Calendar className="size-4" aria-hidden />
            <span className="tabular-nums">{load.date}</span>
          </span>
        </div>
      )}

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          {/* The route reads down, not across: two places, one under the other, joined by the line between */}
          <div className="min-w-0">
            <p className="flex items-center gap-2 text-sm font-semibold sm:text-[15px]">
              <Origin className="size-4 shrink-0 text-muted" aria-hidden />
              <span className="truncate">
                {t.cities[load.from]}
                {load.fromCountry ? `, ${load.fromCountry}` : ""}
              </span>
            </p>
            <span aria-hidden className="ml-[7px] block h-3 w-px bg-border" />
            <p className="flex items-center gap-2 text-sm font-semibold sm:text-[15px]">
              {load.to ? (
                <>
                  <MapPin className="size-4 shrink-0 text-muted" aria-hidden />
                  <span className="truncate">
                    {t.cities[load.to]}
                    {load.toCountry ? `, ${load.toCountry}` : ""}
                  </span>
                </>
              ) : (
                <>
                  <Compass className="size-4 shrink-0 text-muted" aria-hidden />
                  <span className="truncate font-medium text-muted">{t.anyDirection}</span>
                </>
              )}
            </p>
          </div>

          <div className="shrink-0 text-right">
            {load.price ? (
              <p className="data text-base font-bold tabular-nums sm:text-lg">${fmt(load.price)}</p>
            ) : (
              <p className="text-sm font-semibold text-muted">{t.common.negotiable}</p>
            )}
            {load.isNew && t.newBadge && (
              <span className="mt-1 inline-block bg-signal px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-white uppercase">
                {t.newBadge}
              </span>
            )}
          </div>
        </div>

        {/* Everything measurable on one line, in the order the app lists it */}
        <p className="data mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted">
          {load.volume && (
            <span className="tabular-nums">
              {load.volume}
              {t.common.m3}
            </span>
          )}
          <span className="tabular-nums">
            {fmt(load.weight)}
            {t.common.kg}
          </span>
          <span>{t.trucks[load.truck]}</span>
          {load.loadType && <span>{load.loadType}</span>}
          {load.distance && (
            <span className="tabular-nums">
              {fmt(load.distance)}
              {t.common.km}
            </span>
          )}
        </p>

        {!compact && load.company && (
          <p className="mt-1.5 truncate text-[13px] font-medium text-accent">{load.company}</p>
        )}
      </div>
    </article>
  );
}

/** The circle a load starts from, drawn rather than imported: no icon set has quite this one. */
function Dot({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden>
      <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
