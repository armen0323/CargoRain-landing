"use client";

import { ArrowRight, Check, Layers, Package, Truck } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { signupUrl } from "@/lib/config";
import { ButtonLink, cx, SectionHeading } from "../ui/primitives";

type Side = "shipper" | "carrier" | "combo";
const SIDES: Side[] = ["shipper", "carrier", "combo"];

export function Audience({ t }: { t: Dictionary }) {
  const a = t.audience;
  const [side, setSide] = useState<Side>("shipper");
  const id = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const pitch = side === "combo" ? { title: a.combo.title, lead: a.combo.body, points: a.combo.points, cta: a.combo.cta } : a[side];
  const tabs: { key: Side; label: string; icon: React.ReactNode }[] = [
    { key: "shipper", label: a.tabs.shipper, icon: <Package className="size-4" aria-hidden /> },
    { key: "carrier", label: a.tabs.carrier, icon: <Truck className="size-4" aria-hidden /> },
    { key: "combo", label: a.tabs.combo, icon: <Layers className="size-4" aria-hidden /> },
  ];
  const index = SIDES.indexOf(side);

  // Deep links from the hero role chips: #for-shipper / #for-carrier / #for-combo
  useEffect(() => {
    const fromHash = (scroll: boolean) => {
      const m = /^#for-(shipper|carrier|combo)$/.exec(window.location.hash);
      if (!m) return;
      setSide(m[1] as Side);
      if (scroll) {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        sectionRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      }
    };
    fromHash(true);
    const onHash = () => fromHash(true);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    const target = e.key === "Home" ? 0 : e.key === "End" ? SIDES.length - 1 : step ? (index + step + SIDES.length) % SIDES.length : -1;
    if (target < 0) return;
    e.preventDefault();
    const next = SIDES[target];
    setSide(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  };

  return (
    <section ref={sectionRef} id="audience" aria-labelledby={`${id}-h`} className="relative scroll-mt-16 py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading eyebrow={a.eyebrow} title={a.title} />

        <div data-reveal className="mt-10 flex justify-center">
          <div role="tablist" aria-label={a.eyebrow} className="relative grid w-full max-w-xl grid-cols-3 rounded-full border border-border bg-surface p-1 shadow-soft" onKeyDown={onKey}>
            <span
              aria-hidden
              className="absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-full bg-brand shadow-glow transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
              style={{ transform: `translateX(${index * 100}%)` }}
            />
            {tabs.map((tab) => (
              <button
                key={tab.key}
                id={`${id}-tab-${tab.key}`}
                role="tab"
                type="button"
                aria-selected={side === tab.key}
                aria-controls={`${id}-panel`}
                tabIndex={side === tab.key ? 0 : -1}
                onClick={() => setSide(tab.key)}
                className={cx(
                  "relative z-10 inline-flex min-h-11 min-w-0 items-center justify-center gap-1.5 rounded-full px-2 py-2 text-xs font-semibold transition-colors sm:gap-2 sm:px-4 sm:text-sm",
                  side === tab.key ? "text-white" : "text-muted hover:text-foreground",
                )}
              >
                <span className="hidden min-[400px]:inline">{tab.icon}</span>
                <span className="truncate">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div
          id={`${id}-panel`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${side}`}
          data-reveal
          className="card relative mx-auto mt-8 grid max-w-5xl grid-cols-[minmax(0,1fr)] overflow-hidden lg:grid-cols-[1.1fr_1fr]"
        >
          <div key={side} className="anim-fade-up p-7 sm:p-10">
            <h3 id={`${id}-h`} className="text-2xl font-bold tracking-tight text-balance sm:text-3xl">
              {pitch.title}
            </h3>
            <p className="mt-4 leading-relaxed text-muted">{pitch.lead}</p>
            <ul className="mt-7 space-y-3.5">
              {pitch.points.map((p, i) => (
                <li key={p} className="anim-fade-up flex gap-3" style={{ animationDelay: `${120 + i * 70}ms` }}>
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-strong">
                    <Check className="size-3" strokeWidth={3} aria-hidden />
                  </span>
                  <span className="text-[15px] leading-snug">{p}</span>
                </li>
              ))}
            </ul>
            <ButtonLink href={signupUrl} className="group mt-8 h-auto min-h-10 py-2 text-center whitespace-normal" data-track="start_free" data-track-location={`audience_${side}`}>
              {pitch.cta}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </ButtonLink>
          </div>

          <div className="relative hidden min-h-[22rem] overflow-hidden border-l border-border bg-surface-2 lg:block" aria-hidden>
            <div className="bg-grid absolute inset-0 opacity-70" />
            <div key={side} className="absolute inset-0 grid place-items-center p-8">
              {side === "shipper" ? <ShipperArt t={t} /> : side === "carrier" ? <CarrierArt t={t} /> : <ComboArt t={t} />}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

function ShipperArt({ t }: { t: Dictionary }) {
  const trucks = [
    { city: t.cities.yerevan, truck: t.trucks.tent, cap: 20 },
    { city: t.cities.gyumri, truck: t.trucks.reefer, cap: 12 },
    { city: t.cities.tbilisi, truck: t.trucks.container, cap: 24 },
  ];
  return (
    <div className="w-full max-w-xs space-y-3">
      {trucks.map((x, i) => (
        <div key={i} className="anim-slide-card flex items-center gap-3 rounded-2xl border border-border bg-surface p-3 shadow-soft" style={{ animationDelay: `${i * 140}ms` }}>
          <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent-strong">
            <Truck className="size-5" />
          </span>
          <div className="flex-1">
            <p className="text-sm font-semibold">{x.city}</p>
            <p className="text-xs text-muted">
              {x.truck} · {x.cap} {t.common.t}
            </p>
          </div>
          <span className="size-2 rounded-full bg-success" />
        </div>
      ))}
    </div>
  );
}

function CarrierArt({ t }: { t: Dictionary }) {
  return (
    <div className="w-full max-w-sm">
    <svg viewBox="0 0 320 240" className="w-full">
      <path d="M40 190 C 110 190, 120 60, 280 50" fill="none" stroke="var(--border-strong)" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 10" />
      <path
        d="M40 190 C 110 190, 120 60, 280 50"
        fill="none"
        stroke="var(--brand)"
        strokeWidth="5"
        strokeLinecap="round"
        className="anim-draw"
        style={{ ["--len" as string]: 330 }}
      />
      <circle cx="40" cy="190" r="9" fill="var(--brand)" stroke="var(--surface)" strokeWidth="3" />
      <circle cx="280" cy="50" r="9" fill="var(--accent)" stroke="var(--surface)" strokeWidth="3" />
      <circle cx="280" cy="50" r="12" fill="var(--accent)" opacity=".35" className="anim-ring" />
      <text x="56" y="214" className="fill-foreground text-[13px] font-semibold">
        {t.cities.yerevan}
      </text>
      <text x="200" y="30" className="fill-foreground text-[13px] font-semibold">
        {t.cities.moscow}
      </text>
      <g className="anim-pop" style={{ animationDelay: "900ms" }}>
        <rect x="150" y="120" width="150" height="54" rx="14" fill="var(--surface)" stroke="var(--border)" />
        <text x="164" y="142" className="fill-foreground text-[12px] font-semibold">
          {t.trucks.tent} · 20 {t.common.t}
        </text>
        <text x="164" y="160" className="fill-muted text-[11px]">
          ≈ 2 240 {t.common.km}
        </text>
      </g>
    </svg>
      <div className="mt-2 flex flex-wrap justify-center gap-2">
        {[t.cities.moscow, t.cities.minsk, t.audience.carrier.anyDirection].map((c, i) => (
          <span
            key={c}
            className={cx("anim-pop rounded-full px-3 py-1 text-xs font-semibold", i === 2 ? "border border-dashed border-accent text-accent-strong" : "border border-border bg-surface")}
            style={{ animationDelay: `${1100 + i * 120}ms` }}
          >
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}

function ComboArt({ t }: { t: Dictionary }) {
  const v = t.hero.visual;
  const boards = [
    { label: v.tabLoads, icon: Package, rows: [`${t.cities.yerevan} → ${t.cities.tbilisi}`, `${t.cities.gyumri} → ${t.cities.moscow}`] },
    { label: v.tabTrucks, icon: Truck, rows: [`${t.trucks.tent} · 20 ${t.common.t}`, `${t.trucks.reefer} · 12 ${t.common.t}`] },
  ];
  return (
    <div className="grid w-full max-w-sm grid-cols-2 gap-3">
      {boards.map((b, i) => (
        <div key={b.label} className="anim-slide-card rounded-2xl border border-border bg-surface p-3 shadow-soft" style={{ animationDelay: `${i * 160}ms` }}>
          <p className="flex items-center gap-1.5 text-xs font-bold">
            <b.icon className="size-3.5 text-accent-strong" /> {b.label}
          </p>
          <div className="mt-3 space-y-2">
            {b.rows.map((r, j) => (
              <div key={r} className="anim-fade-up rounded-xl bg-surface-2 px-2.5 py-2 text-[11px] font-semibold" style={{ animationDelay: `${300 + i * 160 + j * 120}ms` }}>
                {r}
              </div>
            ))}
          </div>
        </div>
      ))}
      <p className="anim-fade-up col-span-2 flex items-center justify-center gap-1.5 rounded-full bg-accent-soft px-3 py-1.5 text-xs font-semibold text-accent-strong" style={{ animationDelay: "700ms" }}>
        <Layers className="size-3.5" /> {t.audience.tabs.combo}
      </p>
    </div>
  );
}
