import { ArrowRight, BadgeCheck, BellRing, Check, Layers, MapPin, Package, Phone, SlidersHorizontal, Truck } from "lucide-react";
import type { CSSProperties } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { signupUrl } from "@/lib/config";
import { Mascot } from "../Mascot";
import { RouteMap } from "../RouteMap";
import { heroLoads, LoadCard } from "../mock/LoadCard";
import { ButtonLink, cx, delay } from "../ui/primitives";

export function Hero({ t }: { t: Dictionary }) {
  const h = t.hero;
  return (
    <section id="product" className="relative isolate overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-20">
      <HeroBackdrop />

      <div className="container-x grid grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-[1.02fr_1fr] lg:gap-10">
        <div className="max-w-2xl">
          <p className="anim-fade-up inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 py-1 pr-3 pl-1 text-xs font-semibold shadow-soft backdrop-blur">
            <span className="grid size-5 place-items-center rounded-full bg-brand text-white">
              <Truck className="size-3" aria-hidden />
            </span>
            {h.category}
          </p>

          <h1 className="hero-title anim-rise mt-5 text-[2.4rem] leading-[1.04] sm:mt-6 font-bold tracking-[-0.035em] text-balance sm:text-6xl lg:text-[4.25rem]" style={{ animationDelay: "80ms" }}>
            {h.titleTop} <span className="text-gradient">{h.titleAccent}</span>
          </h1>

          <p className="anim-fade-up mt-5 max-w-xl text-base leading-relaxed text-pretty text-muted sm:mt-6 sm:text-lg" style={{ animationDelay: "160ms" }}>
            {h.subtitle}
          </p>

          <div className="anim-fade-up mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-6" style={{ animationDelay: "240ms" }}>
            <ButtonLink href={signupUrl} size="lg" className="group" data-track="start_free" data-track-location="hero">
              {t.common.startFree}
              <ArrowRight className="size-[18px] transition-transform group-hover:translate-x-0.5" aria-hidden />
            </ButtonLink>
            <a
              href="#apps"
              data-track="get_app"
              data-track-location="hero"
              className="group hidden min-h-10 items-center gap-1.5 text-sm font-semibold text-muted transition-colors hover:text-foreground sm:inline-flex"
            >
              {t.common.getApp}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </a>
          </div>

          <ul className="anim-fade-up mt-5 flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] text-muted sm:text-sm" style={{ animationDelay: "300ms" }}>
            {h.trust.map((item, i) => (
              <li key={item} className="inline-flex items-center gap-1.5">
                {i === 0 ? <BadgeCheck className="size-4 text-success" aria-hidden /> : <Check className="size-4 text-success" aria-hidden />}
                {item}
              </li>
            ))}
          </ul>

          <MatchToast t={t} className="anim-pop mt-6 sm:hidden" style={{ animationDelay: "700ms" }} />

          <nav aria-label={h.roles.label} className="anim-fade-up mt-7 flex sm:mt-8 flex-wrap items-center gap-2 text-sm" style={{ animationDelay: "320ms" }}>
            <span className="mr-1 font-medium text-muted">{h.roles.label}</span>
            {(
              [
                ["shipper", h.roles.shipper, Package],
                ["carrier", h.roles.carrier, Truck],
                ["combo", h.roles.combo, Layers],
              ] as const
            ).map(([key, label, Icon]) => (
              <a
                key={key}
                href={`#for-${key}`}
                data-track="role_pick"
                data-track-location={key}
                className="group inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border bg-surface/80 px-3.5 py-2 font-semibold shadow-soft backdrop-blur transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-accent"
              >
                <Icon className="size-4 text-accent-strong" aria-hidden />
                {label}
                <ArrowRight className="size-3.5 -translate-x-1 opacity-0 transition-[opacity,transform] duration-200 group-hover:translate-x-0 group-hover:opacity-100" aria-hidden />
              </a>
            ))}
          </nav>
        </div>

        <HeroVisual t={t} />
      </div>

      <FactsBand t={t} />
    </section>
  );
}

/** Product facts only (no invented metrics) — a calm, Uber Freight-style fact band. */
function FactsBand({ t }: { t: Dictionary }) {
  const h = t.hero;
  return (
    <div className="container-x mt-16 sm:mt-14">
      <h2 className="sr-only">{h.factsLabel}</h2>
      <dl data-reveal className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border shadow-soft sm:grid-cols-3 lg:grid-cols-5">
        {h.facts.map((f, i) => (
          <div
            key={f.label}
            className={cx("fact flex flex-col-reverse justify-end gap-1 bg-surface p-5 sm:p-6", i === h.facts.length - 1 && "col-span-2 lg:col-span-1")}
            style={delay(150 + i * 90)}
          >
            <dt className="text-[13px] leading-snug text-pretty text-muted">{f.label}</dt>
            <dd className="text-2xl font-bold tracking-tight tabular-nums sm:text-[1.7rem]">{f.value}</dd>
          </div>
        ))}
      </dl>
    </div>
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
  const cardT = { cities: t.cities, trucks: t.trucks, common: t.common, newBadge: v.newBadge };

  return (
    <div className="relative mx-auto w-full max-w-xl lg:max-w-none" role="img" aria-label={`${v.boardTitle}: ${t.cities.yerevan} → ${t.cities.moscow}`}>
      {/* Route map card (back) */}
      <div className="anim-fade-up card absolute top-0 right-0 hidden w-[58%] overflow-hidden sm:block" style={{ animationDelay: "300ms" }}>
        <div className="flex items-center justify-between border-b border-border px-4 py-3 text-xs font-semibold">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-3.5 text-accent" aria-hidden /> {v.routeLabel}
          </span>
          <span className="text-muted tabular-nums">≈ 2 240 {t.common.km}</span>
        </div>
        <RouteMap
          view="corridor"
          route="yerevanMoscow"
          idPrefix="hero"
          viewBox={[205, 30, 260, 505]}
          u={0.85}
          from={{ key: "yerevan", label: t.cities.yerevan, dx: -12, dy: 20, anchor: "end" }}
          to={{ key: "moscow", label: t.cities.moscow, dx: 12, dy: -10 }}
          delay={700}
          motion
          className="block aspect-[260/505] h-auto w-full"
        />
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
              className={`anim-slide-card ${i > 2 ? "hidden" : ""}`}
              style={{ animationDelay: `${600 + i * 180}ms` }}
            />
          ))}
        </div>
      </div>

      {/* Match notification: appears early and mid-board, so it lands inside the first screen */}
      <MatchToast t={t} float className="anim-pop absolute top-[58%] -right-3 z-20 hidden w-[21rem] sm:block lg:-right-6" style={{ animationDelay: "1.1s" }} />
    </div>
  );
}

function MatchToast({ t, className, style, float }: { t: Dictionary; className?: string; style?: CSSProperties; float?: boolean }) {
  const v = t.hero.visual;
  return (
    <div className={className} style={style}>
      <div className={cx("flex items-start gap-3 rounded-2xl border border-border bg-surface/95 p-3.5 shadow-lift backdrop-blur", float && "anim-float")}>
        <span className="mascot-slot -my-2 -ml-1 shrink-0">
          <Mascot state="found" size={46} />
        </span>
        <span className="mascot-alt grid size-10 shrink-0 place-items-center rounded-xl bg-brand text-white shadow-glow">
          <BellRing className="size-5" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <p className="flex items-baseline justify-between gap-2 text-sm font-semibold">
            <span>{v.matchTitle}</span>
            <span className="shrink-0 text-[11px] font-medium text-muted">{t.hero.now}</span>
          </p>
          <p className="mt-0.5 text-xs leading-snug text-muted">{v.matchBody}</p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 self-center rounded-full bg-brand px-2.5 py-1.5 text-xs font-semibold text-white">
          <Phone className="size-3" aria-hidden />
          <span className="hidden sm:inline">{v.call}</span>
        </span>
      </div>
    </div>
  );
}
