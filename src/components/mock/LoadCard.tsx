import { ArrowRight, Box, Layers, Route, Truck, Weight } from "lucide-react";
import type { CSSProperties } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { cx } from "../ui/primitives";

export type MockLoad = {
  from: keyof Dictionary["cities"];
  to: keyof Dictionary["cities"];
  truck: keyof Dictionary["trucks"];
  weight: number;
  volume?: number;
  distance: number;
  price?: number;
  isNew?: boolean;
};

export const heroLoads: MockLoad[] = [
  { from: "yerevan", to: "moscow", truck: "tent", weight: 20, volume: 86, distance: 2000, price: 2400, isNew: true },
  { from: "gyumri", to: "tbilisi", truck: "reefer", weight: 12, volume: 45, distance: 170 },
  { from: "almaty", to: "bishkek", truck: "container", weight: 18, volume: 67, distance: 240, price: 650 },
  { from: "minsk", to: "moscow", truck: "flatbed", weight: 22, distance: 720, price: 1100 },
];

const fmt = (n: number) => n.toLocaleString("en-US").replace(/,/g, " ");

export function LoadCard({
  load,
  t,
  className,
  style,
  compact,
  highlight,
}: {
  load: MockLoad;
  t: Pick<Dictionary, "cities" | "trucks" | "common"> & { newBadge?: string };
  className?: string;
  style?: CSSProperties;
  compact?: boolean;
  highlight?: boolean;
}) {
  return (
    <article
      className={cx(
        "relative rounded-2xl border bg-surface p-3.5 transition-shadow sm:p-4",
        highlight ? "border-accent shadow-[0_0_0_3px_color-mix(in_oklab,var(--accent)_22%,transparent)]" : "border-border shadow-soft",
        className,
      )}
      style={style}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-sm font-semibold sm:text-[15px]">
            <span className="truncate">{t.cities[load.from]}</span>
            <ArrowRight className="size-3.5 shrink-0 text-accent" aria-hidden />
            <span className="truncate">{t.cities[load.to]}</span>
          </p>
          {!compact && (
            <p className="mt-1 flex items-center gap-1 text-xs text-muted">
              <Route className="size-3.5" aria-hidden />
              <span className="tabular-nums">
                ≈ {fmt(load.distance)} {t.common.km}
              </span>
            </p>
          )}
        </div>
        <div className="shrink-0 text-right">
          {load.price ? (
            <p className="text-base font-bold tabular-nums sm:text-lg">${fmt(load.price)}</p>
          ) : (
            <p className="rounded-full bg-surface-2 px-2 py-0.5 text-xs font-semibold text-muted">{t.common.negotiable}</p>
          )}
          {load.isNew && t.newBadge && (
            <span className="mt-1 inline-block rounded-full bg-success-soft px-2 py-0.5 text-[10px] font-bold tracking-wide text-success uppercase">
              {t.newBadge}
            </span>
          )}
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5 text-xs font-medium">
        <Spec icon={<Truck className="size-3.5" aria-hidden />}>{t.trucks[load.truck]}</Spec>
        <Spec icon={<Weight className="size-3.5" aria-hidden />}>
          {load.weight} {t.common.t}
        </Spec>
        {load.volume && !compact && (
          <Spec icon={<Box className="size-3.5" aria-hidden />}>
            {load.volume} {t.common.m3}
          </Spec>
        )}
        {!compact && (
          <Spec icon={<Layers className="size-3.5" aria-hidden />}>
            <span className="tabular-nums">FTL</span>
          </Spec>
        )}
      </div>
    </article>
  );
}

function Spec({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-lg bg-surface-2 px-2 py-1 text-muted">
      {icon}
      <span className="text-foreground/80">{children}</span>
    </span>
  );
}
