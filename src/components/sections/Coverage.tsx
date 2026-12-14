import type { Dictionary } from "@/i18n/dictionaries/en";
import { cityPoint, lanePath, MAP_H, MAP_W, seas, type CityKey } from "@/lib/geo";
import { delay, SectionHeading } from "../ui/primitives";

const lanes: { from: CityKey; to: CityKey; bend: number }[] = [
  { from: "yerevan", to: "tbilisi", bend: 0.3 },
  { from: "yerevan", to: "moscow", bend: -0.14 },
  { from: "yerevan", to: "minsk", bend: -0.2 },
  { from: "yerevan", to: "almaty", bend: -0.24 },
  { from: "yerevan", to: "bishkek", bend: 0.14 },
  { from: "moscow", to: "minsk", bend: 0.15 },
  { from: "almaty", to: "astana", bend: 0.2 },
];

const labelPos: Partial<Record<CityKey, { dx: number; dy: number; anchor?: "start" | "end" | "middle" }>> = {
  yerevan: { dx: -14, dy: 22, anchor: "end" },
  tbilisi: { dx: -14, dy: -6, anchor: "end" },
  bishkek: { dx: -12, dy: 26, anchor: "end" },
  almaty: { dx: 0, dy: -18, anchor: "middle" },
  minsk: { dx: 0, dy: -18, anchor: "middle" },
  moscow: { dx: 14, dy: -8 },
  astana: { dx: 14, dy: 5 },
  kyiv: { dx: 14, dy: 5 },
};

const shown: CityKey[] = ["yerevan", "tbilisi", "moscow", "minsk", "kyiv", "almaty", "astana", "bishkek"];

export function Coverage({ t }: { t: Dictionary }) {
  const c = t.coverage;
  return (
    <section id="coverage" className="relative overflow-hidden py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading eyebrow={c.eyebrow} title={c.title} subtitle={c.subtitle} />

        <div data-reveal className="relative mt-12 overflow-hidden rounded-[28px] border border-border bg-surface shadow-soft">
          <div className="overflow-x-auto">
            <svg
              viewBox={`20 20 ${MAP_W - 20} ${MAP_H - 30}`}
              className="wait-reveal block h-auto w-full min-w-[640px]"
              role="img"
              aria-label={`${c.title}: ${c.countries.join(", ")}`}
            >
              <defs>
                <pattern id="cov-dots" width="13" height="13" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="1.7" fill="var(--border-strong)" />
                </pattern>
                <mask id="cov-land">
                  <rect width={MAP_W} height={MAP_H} fill="url(#cov-fade)" />
                  {seas.map((s, i) => (
                    <ellipse key={i} cx={s.x} cy={s.y} rx={s.rx} ry={s.ry} fill="black" />
                  ))}
                </mask>
                <radialGradient id="cov-fade" cx="0.5" cy="0.55" r="0.65">
                  <stop offset="0.55" stopColor="white" />
                  <stop offset="1" stopColor="black" />
                </radialGradient>
                <linearGradient id="cov-lane" x1="0" x2="1">
                  <stop offset="0" stopColor="var(--brand)" />
                  <stop offset="1" stopColor="var(--accent)" />
                </linearGradient>
                <radialGradient id="cov-glow">
                  <stop offset="0" stopColor="var(--brand)" stopOpacity="0.28" />
                  <stop offset="1" stopColor="var(--brand)" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width={MAP_W} height={MAP_H} fill="url(#cov-dots)" mask="url(#cov-land)" />
              {seas.slice(0, 1).concat(seas.slice(2, 3)).map((s, i) => (
                <ellipse key={i} cx={s.x} cy={s.y} rx={s.rx * 0.98} ry={s.ry * 0.98} fill="none" stroke="var(--border)" strokeDasharray="3 5" />
              ))}
              <circle cx={cityPoint("yerevan").x} cy={cityPoint("yerevan").y} r="140" fill="url(#cov-glow)" />

              {lanes.map((l, i) => {
                const p = lanePath(l.from, l.to, l.bend);
                return (
                  <g key={i}>
                    <path d={p.d} fill="none" stroke="var(--border-strong)" strokeWidth="2" strokeDasharray="2 6" strokeLinecap="round" />
                    <path
                      d={p.d}
                      fill="none"
                      stroke="url(#cov-lane)"
                      strokeWidth="3"
                      strokeLinecap="round"
                      className="wait-reveal anim-draw"
                      style={{ ["--len" as string]: p.length, animationDelay: `${300 + i * 260}ms`, animationDuration: "1.6s" }}
                    />
                    <circle r="4.5" fill="var(--surface)" stroke="var(--brand)" strokeWidth="2.5" className="motion-dot">
                      <animateMotion dur={`${4 + (i % 3)}s`} begin={`${2 + i * 0.4}s`} repeatCount="indefinite" path={p.d} />
                    </circle>
                  </g>
                );
              })}

              {shown.map((key, i) => {
                const p = cityPoint(key);
                const lp = labelPos[key] ?? { dx: 14, dy: 5 };
                const hub = key === "yerevan";
                return (
                  <g key={key}>
                    {hub && <circle cx={p.x} cy={p.y} r="12" fill="var(--brand)" opacity="0.35" className="anim-ring" />}
                    <circle cx={p.x} cy={p.y} r={hub ? 8 : 6} fill={hub ? "var(--brand)" : "var(--surface)"} stroke={hub ? "var(--surface)" : "var(--brand)"} strokeWidth="3" />
                    <text
                      x={p.x + lp.dx}
                      y={p.y + lp.dy}
                      textAnchor={lp.anchor ?? "start"}
                      className="wait-reveal anim-fade-up fill-foreground text-[15px] font-semibold"
                      style={{ animationDelay: `${200 + i * 90}ms`, paintOrder: "stroke", stroke: "var(--surface)", strokeWidth: 5, strokeLinejoin: "round" }}
                    >
                      {t.cities[key]}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
          <p className="px-4 pb-3 text-right text-[11px] text-muted sm:absolute sm:right-4 sm:bottom-3 sm:p-0">{c.note}</p>
        </div>

        <ul className="mt-8 flex flex-wrap justify-center gap-2.5">
          {c.countries.map((country, i) => (
            <li key={country} data-reveal style={delay(i * 60)} className="rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold shadow-soft">
              {country}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
