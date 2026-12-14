"use client";

import { ArrowRight, Check, Layers, Package, Truck } from "lucide-react";
import { useId, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { signupUrl } from "@/lib/config";
import { ButtonLink, cx, SectionHeading } from "../ui/primitives";

type Side = "shipper" | "carrier";

export function Audience({ t }: { t: Dictionary }) {
  const a = t.audience;
  const [side, setSide] = useState<Side>("shipper");
  const id = useId();
  const pitch = a[side];
  const tabs: { key: Side; label: string; icon: React.ReactNode }[] = [
    { key: "shipper", label: a.shippers, icon: <Package className="size-4" aria-hidden /> },
    { key: "carrier", label: a.carriers, icon: <Truck className="size-4" aria-hidden /> },
  ];

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      const next = side === "shipper" ? "carrier" : "shipper";
      setSide(next);
      document.getElementById(`${id}-tab-${next}`)?.focus();
    }
  };

  return (
    <section aria-labelledby={`${id}-h`} className="relative py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading eyebrow={a.eyebrow} title={a.title} />

        <div data-reveal className="mt-10 flex justify-center">
          <div role="tablist" aria-label={a.eyebrow} className="relative grid grid-cols-2 rounded-full border border-border bg-surface p-1 shadow-soft" onKeyDown={onKey}>
            <span
              aria-hidden
              className="absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-brand shadow-glow transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
              style={{ transform: side === "carrier" ? "translateX(100%)" : "none" }}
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
                  "relative z-10 inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors sm:px-6",
                  side === tab.key ? "text-white" : "text-muted hover:text-foreground",
                )}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div
          id={`${id}-panel`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${side}`}
          data-reveal
          className="card relative mx-auto mt-8 grid max-w-5xl overflow-hidden lg:grid-cols-[1.1fr_1fr]"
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
            <ButtonLink href={signupUrl} className="group mt-8" data-track="start_free" data-track-location={`audience_${side}`}>
              {pitch.cta}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </ButtonLink>
          </div>

          <div className="relative hidden min-h-[22rem] overflow-hidden border-l border-border bg-surface-2 lg:block" aria-hidden>
            <div className="bg-grid absolute inset-0 opacity-70" />
            <div key={side} className="absolute inset-0 grid place-items-center p-8">
              {side === "shipper" ? <ShipperArt t={t} /> : <CarrierArt t={t} />}
            </div>
          </div>
        </div>

        <div data-reveal className="mx-auto mt-6 flex max-w-5xl flex-col items-start gap-4 rounded-3xl border border-dashed border-border-strong p-6 sm:flex-row sm:items-center">
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent-strong">
            <Layers className="size-5" aria-hidden />
          </span>
          <div>
            <p className="font-semibold">{a.combo.title}</p>
            <p className="mt-1 text-sm text-muted">{a.combo.body}</p>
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
    <svg viewBox="0 0 320 240" className="w-full max-w-sm">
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
          ≈ 2 000 {t.common.km}
        </text>
      </g>
    </svg>
  );
}
