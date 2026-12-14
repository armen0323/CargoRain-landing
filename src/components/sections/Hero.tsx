import { ArrowRight, BellRing, Check, MapPin, Phone, SlidersHorizontal, Sparkles } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { signupUrl } from "@/lib/config";
import { cityPoint, lanePath } from "@/lib/geo";
import { Mascot } from "../Mascot";
import { heroLoads, LoadCard } from "../mock/LoadCard";
import { ButtonLink } from "../ui/primitives";

export function Hero({ t }: { t: Dictionary }) {
  const h = t.hero;
  return (
    <section id="product" className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      <HeroBackdrop />

      <div className="container-x grid grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-[1.02fr_1fr] lg:gap-10">
        <div className="max-w-2xl">
          <p className="anim-fade-up inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 py-1 pr-3 pl-1 text-xs font-semibold shadow-soft backdrop-blur">
            <span className="rounded-full bg-brand px-2 py-0.5 text-white">
              <Sparkles className="inline size-3" aria-hidden />
            </span>
            {h.badge}
          </p>

          <h1 className="hero-title anim-rise mt-6 text-[2.6rem] leading-[1.02] font-bold tracking-[-0.035em] text-balance sm:text-6xl lg:text-[4.25rem]" style={{ animationDelay: "80ms" }}>
            {h.titleTop} <span className="text-gradient">{h.titleAccent}</span>
          </h1>

          <p className="anim-fade-up mt-6 max-w-xl text-base leading-relaxed text-pretty text-muted sm:text-lg" style={{ animationDelay: "160ms" }}>
            {h.subtitle}
          </p>

          <div className="anim-fade-up mt-8 flex flex-col gap-3 sm:flex-row sm:items-center" style={{ animationDelay: "240ms" }}>
            <ButtonLink href={signupUrl} size="lg" className="group" data-track="start_free" data-track-location="hero">
              {t.common.startFree}
              <ArrowRight className="size-[18px] transition-transform group-hover:translate-x-0.5" aria-hidden />
            </ButtonLink>
            <ButtonLink href="#apps" size="lg" variant="secondary" data-track="get_app" data-track-location="hero">
              {t.common.getApp}
            </ButtonLink>
          </div>

          <div className="anim-fade-up mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted" style={{ animationDelay: "320ms" }}>
            {[h.badge, h.platforms].map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <Check className="size-4 text-success" aria-hidden />
                {item}
              </span>
            ))}
          </div>
        </div>

        <HeroVisual t={t} />
      </div>
    </section>
  );
}

function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_60%_30%,black,transparent)]" />
      <div className="anim-aurora absolute -top-40 right-[-10%] size-[42rem] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--brand)_30%,transparent),transparent_65%)]" />
      <div
        className="anim-aurora absolute top-40 -left-40 size-[34rem] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--accent)_22%,transparent),transparent_65%)]"
        style={{ animationDelay: "-9s" }}
      />
      {/* "Rain" streaks — a nod to the name */}
      {Array.from({ length: 14 }).map((_, i) => (
        <span
          key={i}
          className="rain-streak absolute top-0 h-40 w-px bg-gradient-to-b from-transparent via-[color-mix(in_oklab,var(--brand)_55%,transparent)] to-transparent"
          style={{ left: `${(i * 7.3 + 3) % 100}%`, animationDelay: `${(i * 0.83) % 7}s`, animationDuration: `${5 + ((i * 1.7) % 4)}s` }}
        />
      ))}
    </div>
  );
}

function HeroVisual({ t }: { t: Dictionary }) {
  const v = t.hero.visual;
  const route = lanePath("yerevan", "moscow", -0.12);
  const a = cityPoint("yerevan");
  const b = cityPoint("moscow");
  const cardT = { cities: t.cities, trucks: t.trucks, common: t.common, newBadge: v.newBadge };

  return (
    <div className="relative mx-auto w-full max-w-xl lg:max-w-none" role="img" aria-label={`${v.boardTitle}: ${t.cities.yerevan} → ${t.cities.moscow}`}>
      {/* Route map card (back) */}
      <div className="anim-fade-up card absolute top-0 right-0 hidden w-[58%] overflow-hidden sm:block" style={{ animationDelay: "300ms" }}>
        <div className="flex items-center justify-between border-b border-border px-4 py-3 text-xs font-semibold">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-3.5 text-accent" aria-hidden /> {v.routeLabel}
          </span>
          <span className="text-muted tabular-nums">≈ 2 000 {t.common.km}</span>
        </div>
        <svg viewBox="200 20 270 520" className="block h-auto w-full bg-surface-2" aria-hidden>
          <defs>
            <pattern id="hero-dots" width="12" height="12" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.4" fill="var(--border-strong)" />
            </pattern>
            <linearGradient id="hero-route" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0" stopColor="var(--brand)" />
              <stop offset="1" stopColor="var(--accent)" />
            </linearGradient>
          </defs>
          <rect x="200" y="20" width="270" height="520" fill="url(#hero-dots)" />
          <path d={route.d} fill="none" stroke="var(--border-strong)" strokeWidth="6" strokeLinecap="round" />
          <path
            d={route.d}
            fill="none"
            stroke="url(#hero-route)"
            strokeWidth="5"
            strokeLinecap="round"
            className="anim-draw"
            style={{ ["--len" as string]: route.length, animationDelay: "700ms", animationDuration: "2.2s" }}
          />
          <circle r="7" fill="var(--surface)" stroke="var(--brand)" strokeWidth="4" className="motion-dot">
            <animateMotion dur="5s" begin="2.9s" repeatCount="indefinite" path={route.d} />
          </circle>
          {[a, b].map((p, i) => (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r="10" fill="var(--brand)" opacity="0.35" className="anim-ring" />
              <circle cx={p.x} cy={p.y} r="8" fill={i ? "var(--accent)" : "var(--brand)"} stroke="var(--surface)" strokeWidth="3" />
            </g>
          ))}
          <text x={a.x + 14} y={a.y + 5} className="fill-foreground text-[15px] font-semibold">
            {t.cities.yerevan}
          </text>
          <text x={b.x + 14} y={b.y + 5} className="fill-foreground text-[15px] font-semibold">
            {t.cities.moscow}
          </text>
        </svg>
        <div className="flex items-center justify-between px-4 py-3 text-xs text-muted">
          <span>{v.driveTime}</span>
          <span className="inline-flex gap-1">
            <span className="size-1.5 rounded-full bg-brand" />
            <span className="size-1.5 rounded-full bg-accent" />
          </span>
        </div>
      </div>

      {/* Board card (front) */}
      <div className="anim-fade-up card relative z-10 overflow-hidden p-3 shadow-lift sm:mt-28 sm:w-[74%] sm:p-4" style={{ animationDelay: "150ms" }}>
        <div className="flex items-center justify-between gap-2 px-1 pb-3">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60" />
              <span className="relative inline-flex size-2.5 rounded-full bg-success" />
            </span>
            {v.boardTitle}
          </p>
          <div className="flex rounded-full bg-surface-2 p-0.5 text-xs font-semibold">
            <span className="rounded-full bg-surface px-2.5 py-1 shadow-soft">{v.tabLoads}</span>
            <span className="px-2.5 py-1 text-muted">{v.tabTrucks}</span>
          </div>
        </div>
        <div className="mb-3 flex items-center gap-2 px-1">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent-strong">
            <SlidersHorizontal className="size-3" aria-hidden /> {v.filter}
          </span>
          <span className="h-6 flex-1 rounded-full bg-surface-2" />
        </div>
        <div className="flex flex-col gap-2.5">
          {heroLoads.map((load, i) => (
            <LoadCard
              key={i}
              load={load}
              t={cardT}
              compact={i > 1}
              highlight={i === 0}
              className={`anim-slide-card ${i > 2 ? "hidden sm:block" : ""}`}
              style={{ animationDelay: `${600 + i * 180}ms` }}
            />
          ))}
        </div>
      </div>

      {/* Match notification */}
      <div
        className="anim-pop absolute -bottom-8 left-3 z-20 w-[min(21rem,calc(100%-1.5rem))] sm:-bottom-6 sm:left-auto sm:right-0"
        style={{ animationDelay: "2.4s" }}
      >
        <div className="anim-float flex items-start gap-3 rounded-2xl border border-border bg-surface/95 p-3.5 shadow-lift backdrop-blur">
          <span className="mascot-slot -my-2 -ml-1 shrink-0">
            <Mascot state="found" size={46} />
          </span>
          <span className="mascot-alt grid size-10 shrink-0 place-items-center rounded-xl bg-brand text-white shadow-glow">
            <BellRing className="size-5" aria-hidden />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold">{v.matchTitle}</p>
            <p className="mt-0.5 text-xs leading-snug text-muted">{v.matchBody}</p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 self-center rounded-full bg-brand px-2.5 py-1.5 text-xs font-semibold text-white">
            <Phone className="size-3" aria-hidden />
            <span className="hidden sm:inline">{v.call}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
