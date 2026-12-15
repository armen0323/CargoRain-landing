import type { CSSProperties, ReactNode } from "react";
import { type CityKey, cityPoint } from "@/lib/geo";
import { mapViews, type MapView, type RouteKey, routes } from "@/lib/routes";

/** Real-geography base map (land, water, rivers, roads), swapped for the theme. Coordinates match src/lib/geo.ts. */
export function MapBase({ view }: { view: MapView }) {
  const v = mapViews[view];
  return (
    <>
      <image href={`/maps/${view}-light.svg`} x={v.x} y={v.y} width={v.w} height={v.h} preserveAspectRatio="none" className="dark:hidden" />
      <image href={`/maps/${view}-dark.svg`} x={v.x} y={v.y} width={v.w} height={v.h} preserveAspectRatio="none" className="hidden dark:block" />
    </>
  );
}

type End = { key: CityKey; label: string; dx?: number; dy?: number; anchor?: "start" | "middle" | "end" };

/**
 * A real road route drawn on the base map. `u` = map units per CSS pixel at the typical rendered size,
 * so strokes, dots and labels keep the same visual weight in every placement.
 */
export function RouteMap({
  view,
  route,
  viewBox,
  u,
  from,
  to,
  badge,
  delay = 0,
  motion = false,
  idPrefix,
  className,
  style,
  children,
}: {
  view: MapView;
  route: RouteKey;
  viewBox: [number, number, number, number];
  u: number;
  from: End;
  to: End;
  badge?: { text: string; x: number; y: number };
  delay?: number;
  motion?: boolean;
  idPrefix: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  const d = routes[route].d;
  const a = cityPoint(from.key);
  const b = cityPoint(to.key);
  const label = (e: End, p: { x: number; y: number }, i: number) => (
    <text
      x={p.x + (e.dx ?? 12) * u}
      y={p.y + (e.dy ?? 4) * u}
      textAnchor={e.anchor ?? "start"}
      className="fill-foreground font-semibold"
      style={{ fontSize: 13 * u, paintOrder: "stroke", stroke: "var(--surface)", strokeWidth: 4 * u, strokeLinejoin: "round" }}
      key={i}
    >
      {e.label}
    </text>
  );
  return (
    <svg viewBox={viewBox.join(" ")} preserveAspectRatio="xMidYMid meet" className={className} style={style} aria-hidden>
      <defs>
        <linearGradient id={`${idPrefix}-route`} gradientUnits="userSpaceOnUse" x1={a.x} y1={a.y} x2={b.x} y2={b.y}>
          <stop offset="0" stopColor="var(--brand)" />
          <stop offset="1" stopColor="var(--accent)" />
        </linearGradient>
      </defs>
      <MapBase view={view} />
      {/* route casing + animated line */}
      <path d={d} fill="none" stroke="var(--surface)" strokeWidth={7 * u} strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
      <path d={d} fill="none" stroke="var(--brand)" strokeOpacity="0.18" strokeWidth={4.5 * u} strokeLinecap="round" strokeLinejoin="round" />
      <path
        d={d}
        pathLength={1}
        fill="none"
        stroke={`url(#${idPrefix}-route)`}
        strokeWidth={4 * u}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="wait-reveal anim-draw"
        style={{ ["--len" as string]: 1, animationDelay: `${delay}ms`, animationDuration: "2.2s" }}
      />
      {motion && (
        <circle r={5 * u} fill="var(--surface)" stroke="var(--brand)" strokeWidth={3 * u} className="motion-dot">
          <animateMotion dur="6s" begin={`${(delay + 2200) / 1000}s`} repeatCount="indefinite" path={d} />
        </circle>
      )}
      {[a, b].map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r={10 * u} fill={i ? "var(--accent)" : "var(--brand)"} opacity="0.3" className="anim-ring" />
          <circle cx={p.x} cy={p.y} r={6.5 * u} fill={i ? "var(--accent)" : "var(--brand)"} stroke="var(--surface)" strokeWidth={2.5 * u} />
        </g>
      ))}
      {label(from, a, 0)}
      {label(to, b, 1)}
      {badge && (
        <g className="wait-reveal anim-pop" style={{ animationDelay: `${delay + 1400}ms` }}>
          <rect x={badge.x - 46 * u} y={badge.y - 14 * u} width={92 * u} height={28 * u} rx={14 * u} fill="var(--surface)" stroke="var(--border)" strokeWidth={u} />
          <text x={badge.x} y={badge.y + 4.5 * u} textAnchor="middle" className="fill-foreground font-semibold" style={{ fontSize: 12 * u }}>
            {badge.text}
          </text>
        </g>
      )}
      {children}
    </svg>
  );
}
