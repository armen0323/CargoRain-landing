"use client";

import { ArrowRight, BadgeCheck, BellRing, Check, Mail, MapPin, MousePointer2, Pause, Phone, Play, SlidersHorizontal, Star, Truck } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { siteConfig } from "@/lib/config";
import { LoadCard, type MockLoad } from "../mock/LoadCard";
import { ViberIcon, WhatsAppIcon } from "../ui/icons";
import { cx, SectionHeading } from "../ui/primitives";

const SCENE_MS = 5600;

export function ProductFilm({ t }: { t: Dictionary }) {
  const f = t.film;
  return (
    <section aria-labelledby="film-title" className="relative overflow-hidden py-20 sm:py-28">
      <div aria-hidden className="absolute inset-x-0 top-1/3 -z-10 h-[60%] bg-[radial-gradient(ellipse_at_center,color-mix(in_oklab,var(--brand)_14%,transparent),transparent_70%)]" />
      <div className="container-x">
        <SectionHeading eyebrow={f.eyebrow} title={f.title} subtitle={f.subtitle} />
        <span id="film-title" className="sr-only">
          {f.title}
        </span>
        <div data-reveal className="mx-auto mt-12 max-w-5xl">
          {siteConfig.demoVideoSrc ? <RealVideo /> : <AnimatedFilm t={t} />}
        </div>
      </div>
    </section>
  );
}

function RealVideo() {
  return (
    <div className="overflow-hidden rounded-[28px] border border-border bg-surface shadow-lift">
      <video
        className="block aspect-video w-full"
        src={siteConfig.demoVideoSrc}
        poster={siteConfig.demoVideoPoster || undefined}
        autoPlay
        muted
        loop
        playsInline
        controls
        preload="metadata"
      />
    </div>
  );
}

function AnimatedFilm({ t }: { t: Dictionary }) {
  const f = t.film;
  const [scene, setScene] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const barRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const elapsed = useRef(0);

  const goTo = useCallback((i: number) => {
    elapsed.current = 0;
    setScene(i);
    setCycle((c) => c + 1);
  }, []);

  // Autoplay only while on screen, never with reduced motion
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const io = new IntersectionObserver(([entry]) => setPlaying(entry.isIntersecting && !userPaused), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, [userPaused]);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      elapsed.current += now - last;
      last = now;
      const p = Math.min(elapsed.current / SCENE_MS, 1);
      barRefs.current.forEach((bar, i) => {
        if (bar) bar.style.transform = `scaleX(${i < scene ? 1 : i === scene ? p : 0})`;
      });
      if (p >= 1) {
        goTo((scene + 1) % f.scenes.length);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, scene, goTo, f.scenes.length]);

  // keep bars correct when paused / jumping
  useEffect(() => {
    barRefs.current.forEach((bar, i) => {
      if (bar) bar.style.transform = `scaleX(${i < scene ? 1 : i === scene ? Math.min(elapsed.current / SCENE_MS, 1) : 0})`;
    });
  }, [scene, playing]);

  const togglePlay = () => {
    setUserPaused(playing);
    setPlaying(!playing);
  };

  const cardT = { cities: t.cities, trucks: t.trucks, common: t.common, newBadge: t.hero.visual.newBadge };

  return (
    <div ref={rootRef} className="film" data-paused={!playing}>
      {/* Browser-like frame */}
      <div className="overflow-hidden rounded-[28px] border border-border bg-surface shadow-lift">
        <div className="flex items-center gap-2 border-b border-border bg-surface-2/60 px-4 py-3">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
          <span className="mx-auto hidden rounded-full bg-surface px-4 py-1 text-xs text-muted sm:block">app.cargorain.com</span>
          <span className="text-xs font-semibold text-muted tabular-nums sm:ml-0 ml-auto">
            {f.scene} {scene + 1}/{f.scenes.length}
          </span>
        </div>

        <div className="relative aspect-[4/5] overflow-hidden bg-background sm:aspect-[16/9]" aria-live="polite">
          <div className="bg-grid absolute inset-0 opacity-60" aria-hidden />
          <div key={`${scene}-${cycle}`} className="absolute inset-0 p-4 pb-24 sm:p-8 sm:pb-24">
            {scene === 0 && <ScenePost t={t} />}
            {scene === 1 && <SceneFilter t={t} cardT={cardT} />}
            {scene === 2 && <SceneMatch t={t} cardT={cardT} />}
            {scene === 3 && <SceneContact t={t} />}
            {scene !== 2 && (
              <MousePointer2
                aria-hidden
                className="pointer-events-none absolute z-30 hidden size-6 fill-foreground stroke-background drop-shadow-lg sm:block"
                style={{ animation: `cursor-${scene === 0 ? 1 : scene === 1 ? 2 : 4} ${SCENE_MS * 0.8}ms cubic-bezier(.5,0,.2,1) both` }}
              />
            )}
          </div>

          {/* Caption, like subtitles */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 flex justify-center p-3 sm:p-5">
            <p key={`c-${scene}-${cycle}`} className="anim-fade-up max-w-xl rounded-2xl bg-foreground/90 px-4 py-2.5 text-center text-xs leading-snug text-background shadow-lift backdrop-blur sm:text-sm">
              {f.scenes[scene].caption}
            </p>
          </div>
        </div>
      </div>

      {/* Controls / chapters */}
      <div className="mt-5 flex items-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={togglePlay}
          className="grid size-12 shrink-0 place-items-center rounded-full bg-brand text-white shadow-glow transition-transform hover:scale-105"
          aria-label={playing ? f.pause : f.play}
        >
          {playing ? <Pause className="size-5" fill="currentColor" aria-hidden /> : <Play className="size-5 translate-x-px" fill="currentColor" aria-hidden />}
        </button>
        <ol className="grid flex-1 grid-cols-4 gap-2 sm:gap-3">
          {f.scenes.map((s, i) => (
            <li key={s.label}>
              <button type="button" onClick={() => goTo(i)} className="group w-full py-3.5 text-left sm:py-0" aria-current={i === scene ? "step" : undefined} aria-label={`${f.scene} ${i + 1}: ${s.label}`}>
                <span className="block h-1.5 overflow-hidden rounded-full bg-border">
                  <span
                    ref={(el) => {
                      barRefs.current[i] = el;
                    }}
                    className="block h-full origin-left rounded-full bg-brand"
                    style={{ transform: "scaleX(0)" }}
                  />
                </span>
                <span
                  className={cx(
                    "mt-2 hidden text-xs font-semibold transition-colors sm:block",
                    i === scene ? "text-foreground" : "text-muted group-hover:text-foreground",
                  )}
                >
                  {s.label}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/* ---------- Scenes ---------- */

function ScenePost({ t }: { t: Dictionary }) {
  const f = t.film.form;
  const fields = [
    { label: f.from, value: t.cities.yerevan, icon: <MapPin className="size-3.5 text-brand" /> },
    { label: f.to, value: t.cities.moscow, icon: <MapPin className="size-3.5 text-accent" /> },
    { label: f.date, value: f.dateValue },
    { label: f.truck, value: t.trucks.tent },
    { label: f.weight, value: `20 ${t.common.t} · ${f.ftl}` },
    { label: f.price, value: "$2 400" },
  ];
  return (
    <div className="grid h-full gap-4 sm:grid-cols-[1fr_1.1fr] sm:gap-6">
      <div className="anim-fade-up flex flex-col rounded-2xl border border-border bg-surface p-4 shadow-soft sm:p-5">
        <p className="text-sm font-bold">{f.title}</p>
        <div className="mt-3 grid flex-1 grid-cols-2 content-start gap-2.5 sm:gap-3">
          {fields.map((x, i) => (
            <div key={x.label} className={cx("rounded-xl border border-border bg-background px-3 py-2", i < 2 && "col-span-2 sm:col-span-1")}>
              <p className="text-[10px] font-semibold tracking-wide text-muted uppercase">{x.label}</p>
              <p className="anim-type mt-0.5 flex items-center gap-1 truncate text-sm font-semibold" style={{ animationDelay: `${300 + i * 380}ms` }}>
                {x.icon}
                {x.value}
              </p>
            </div>
          ))}
        </div>
        <div className="relative mt-3">
          <span className="flex h-10 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">{f.publish}</span>
          <span className="anim-pop absolute inset-0 flex items-center justify-center gap-1.5 rounded-full bg-success text-sm font-semibold text-white" style={{ animationDelay: "3.5s" }}>
            <Check className="size-4" aria-hidden /> {f.published}
          </span>
        </div>
      </div>
      <div className="anim-fade-up relative hidden overflow-hidden rounded-2xl border border-border bg-surface-2 sm:block" style={{ animationDelay: "200ms" }}>
        <MiniRouteMap from={t.cities.yerevan} to={t.cities.moscow} km={t.common.km} startDelay={900} />
      </div>
    </div>
  );
}

function MiniRouteMap({ from, to, km, startDelay }: { from: string; to: string; km: string; startDelay: number }) {
  const d = "M70 300 C 140 260, 120 150, 220 120 S 330 60, 360 50";
  return (
    <svg viewBox="0 0 420 340" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <pattern id="film-dots" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.3" fill="var(--border-strong)" />
        </pattern>
      </defs>
      <rect width="420" height="340" fill="url(#film-dots)" />
      <path d="M0 230 C 90 210, 150 250, 240 220 S 380 180, 420 200" fill="none" stroke="var(--border)" strokeWidth="14" />
      <path d={d} fill="none" stroke="var(--brand)" strokeWidth="5" strokeLinecap="round" className="anim-draw" style={{ ["--len" as string]: 420, animationDelay: `${startDelay}ms` }} />
      <circle cx="70" cy="300" r="8" fill="var(--brand)" stroke="var(--surface)" strokeWidth="3" />
      <circle cx="360" cy="50" r="8" fill="var(--accent)" stroke="var(--surface)" strokeWidth="3" />
      <text x="86" y="305" className="fill-foreground text-[13px] font-semibold">
        {from}
      </text>
      <text x="290" y="38" className="fill-foreground text-[13px] font-semibold">
        {to}
      </text>
      <g className="anim-pop" style={{ animationDelay: `${startDelay + 1400}ms` }}>
        <rect x="150" y="170" width="128" height="34" rx="17" fill="var(--surface)" stroke="var(--border)" />
        <text x="214" y="192" textAnchor="middle" className="fill-foreground text-[12px] font-semibold">
          ≈ 2 000 {km}
        </text>
      </g>
    </svg>
  );
}

const filmLoads: MockLoad[] = [
  { from: "yerevan", to: "moscow", truck: "tent", weight: 20, volume: 86, distance: 2000, price: 2400 },
  { from: "yerevan", to: "krasnodar", truck: "tent", weight: 18, volume: 82, distance: 1100 },
  { from: "gyumri", to: "minsk", truck: "tent", weight: 16, volume: 80, distance: 2600, price: 2900 },
  { from: "yerevan", to: "tbilisi", truck: "tent", weight: 10, volume: 40, distance: 280, price: 450 },
];

type CardT = Parameters<typeof LoadCard>[0]["t"];

function SceneFilter({ t, cardT }: { t: Dictionary; cardT: CardT }) {
  const chips = t.film.chips;
  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-wrap items-center gap-2">
        <span className="grid size-8 place-items-center rounded-full border border-border bg-surface">
          <SlidersHorizontal className="size-3.5" aria-hidden />
        </span>
        {chips.map((c, i) => (
          <span
            key={c}
            className={cx(
              "anim-pop inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold",
              i < 2 ? "border-brand bg-brand text-white" : "border-border bg-surface",
              i > 1 && "hidden sm:inline-flex",
            )}
            style={{ animationDelay: `${300 + i * 450}ms` }}
          >
            {i === 3 && <Star className="size-3" aria-hidden />}
            {c}
          </span>
        ))}
      </div>
      <p className="anim-fade-up mt-4 text-xs font-semibold text-muted" style={{ animationDelay: "2.1s" }}>
        <span className="text-foreground tabular-nums">4</span> {t.film.results}
      </p>
      <div className="mt-3 grid gap-2.5 sm:grid-cols-2 sm:gap-3">
        {filmLoads.map((l, i) => (
          <LoadCard key={i} load={l} t={cardT} compact={i > 0} className={cx("anim-slide-card", i > 2 && "hidden sm:block")} style={{ animationDelay: `${2300 + i * 220}ms` }} />
        ))}
      </div>
    </div>
  );
}

function SceneMatch({ t, cardT }: { t: Dictionary; cardT: CardT }) {
  const v = t.hero.visual;
  return (
    <div className="grid h-full gap-6 sm:grid-cols-[1.3fr_1fr]">
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <Truck className="size-4 text-accent" aria-hidden /> {v.tabTrucks}
        </div>
        <TruckRow t={t} city={t.cities.yerevan} dest={`${t.cities.moscow}, ${t.cities.krasnodar}`} cap={20} isNew delayMs={700} />
        <TruckRow t={t} city={t.cities.gyumri} dest={t.cities.tbilisi} cap={12} dim />
        <TruckRow t={t} city={t.cities.tbilisi} dest={t.cities.minsk} cap={24} dim />
        <div className="opacity-50">
          <LoadCard load={{ from: "yerevan", to: "moscow", truck: "tent", weight: 20, distance: 2000, price: 2400 }} t={cardT} compact />
        </div>
      </div>
      {/* Phone with push */}
      <div className="absolute inset-x-4 top-4 z-20 sm:static sm:inset-auto sm:flex sm:items-center sm:justify-center">
        <div className="relative hidden h-full max-h-[22rem] w-48 rounded-[2rem] border-[6px] border-foreground/85 bg-gradient-to-b from-brand to-[oklch(0.45_0.2_262)] p-3 shadow-lift sm:block">
          <p className="mt-6 text-center text-3xl font-semibold text-white/90 tabular-nums">09:41</p>
        </div>
        <div
          className="anim-pop flex items-start gap-2.5 rounded-2xl border border-border bg-surface/95 p-3 shadow-lift backdrop-blur sm:absolute sm:top-[38%] sm:right-[6%] sm:w-64"
          style={{ animationDelay: "1.6s" }}
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-brand text-white">
            <BellRing className="anim-wiggle size-4" aria-hidden />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-bold">{v.matchTitle}</p>
            <p className="mt-0.5 text-[11px] leading-snug text-muted">{v.matchBody}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TruckRow({ t, city, dest, cap, isNew, dim, delayMs = 0 }: { t: Dictionary; city: string; dest: string; cap: number; isNew?: boolean; dim?: boolean; delayMs?: number }) {
  return (
    <div
      className={cx(
        "flex items-center gap-3 rounded-2xl border bg-surface p-3",
        isNew ? "anim-slide-card border-accent shadow-[0_0_0_3px_color-mix(in_oklab,var(--accent)_22%,transparent)]" : "border-border",
        dim && "opacity-60",
      )}
      style={{ animationDelay: `${delayMs}ms` }}
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-strong">
        <Truck className="size-4" aria-hidden />
      </span>
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1 truncate text-sm font-semibold">
          {city} <ArrowRight className="size-3 text-accent" aria-hidden /> <span className="truncate">{dest}</span>
        </p>
        <p className="text-xs text-muted">
          {t.trucks.tent} · {cap} {t.common.t}
        </p>
      </div>
      {isNew && <span className="rounded-full bg-success-soft px-2 py-0.5 text-[10px] font-bold text-success uppercase">{t.hero.visual.newBadge}</span>}
    </div>
  );
}

function SceneContact({ t }: { t: Dictionary }) {
  const c = t.film.contact;
  const buttons = [
    { label: c.call, icon: <Phone className="anim-wiggle size-4" style={{ animationDelay: "2.7s" }} />, cls: "bg-brand text-white", press: true },
    { label: c.whatsapp, icon: <WhatsAppIcon className="size-4" />, cls: "bg-whatsapp/15 text-foreground" },
    { label: c.viber, icon: <ViberIcon className="size-4 text-viber" />, cls: "bg-viber/15 text-foreground" },
    { label: c.email, icon: <Mail className="size-4" />, cls: "bg-surface-2 text-foreground" },
  ];
  return (
    <div className="flex h-full items-start justify-center sm:items-center">
      <div className="anim-fade-up w-full max-w-md rounded-3xl border border-border bg-surface p-5 shadow-lift sm:p-6">
        <div className="flex items-center gap-3">
          <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-brand to-accent text-white">
            <Truck className="size-6" aria-hidden />
          </span>
          <div>
            <p className="flex items-center gap-1.5 font-bold">
              {c.company} <BadgeCheck className="size-4 text-accent" aria-hidden />
            </p>
            <p className="flex items-center gap-1 text-xs text-muted">
              <MapPin className="size-3" aria-hidden /> {t.cities.yerevan}
              <span className="mx-1">·</span>
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="size-3 fill-warning text-warning" aria-hidden />
              ))}
            </p>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2.5">
          {buttons.map((b, i) => (
            <span
              key={b.label}
              className={cx("anim-pop relative flex h-11 items-center justify-center gap-2 rounded-full text-sm font-semibold", b.cls)}
              style={{ animationDelay: `${300 + i * 160}ms` }}
            >
              {b.press && <span className="anim-ring absolute inset-0 rounded-full bg-brand/40" style={{ animationDelay: "2.6s" }} aria-hidden />}
              {b.icon}
              {b.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
