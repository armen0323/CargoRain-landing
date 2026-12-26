"use client";

import { useState } from "react";
import { ArrowDownUp, SlidersHorizontal } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { heroLoads, heroTrucks, LoadCard } from "../mock/LoadCard";

/**
 * The live board under the first screen, with its two tabs working.
 *
 * They were painted on before: two words, one of them highlighted, neither of them a button. The product is a
 * board with loads on one side and trucks on the other, and a visitor who presses the other tab and gets
 * nothing has learned something true about the page and untrue about the product.
 *
 * The rows are the app's rows - posted and wanted dates down the left, the route stacked, the sizes on one
 * line, whose it is at the bottom - so that someone with the app open recognises what they are looking at.
 */
export function HeroBoard({ t }: { t: Dictionary }) {
  const v = t.hero.visual;
  const [tab, setTab] = useState<"loads" | "trucks">("loads");
  const rows = tab === "loads" ? heroLoads : heroTrucks;
  const words = {
    cities: t.cities,
    trucks: t.trucks,
    common: t.common,
    newBadge: v.newBadge,
    anyDirection: v.anyDirection,
  };

  return (
    <section id="board" className="container-x scroll-mt-24 py-12 sm:py-16">
      <div data-reveal className="border border-border-strong bg-surface">
        <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
          <p className="data flex items-center gap-2.5 text-[11px] font-medium tracking-[0.16em] uppercase">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping bg-signal opacity-70" />
              <span className="relative inline-flex size-2 bg-signal" />
            </span>
            {v.boardTitle}
          </p>
          <div className="data flex text-[11px] font-medium tracking-[0.1em] uppercase" role="tablist" aria-label={v.boardTitle}>
            <Tab on={tab === "loads"} onClick={() => setTab("loads")}>{v.tabLoads}</Tab>
            <Tab on={tab === "trucks"} onClick={() => setTab("trucks")} joined>{v.tabTrucks}</Tab>
          </div>
        </div>

        <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
          <span className="data inline-flex items-center gap-1.5 border border-border-strong px-2 py-1 text-[11px] font-medium tracking-[0.08em] uppercase">
            <SlidersHorizontal className="size-3" aria-hidden /> {v.filter}
          </span>
          <span className="data inline-flex items-center gap-1.5 border border-border px-2 py-1 text-[11px] font-medium tracking-[0.08em] text-muted uppercase">
            <ArrowDownUp className="size-3" aria-hidden /> {v.sort}
          </span>
        </div>

        {/* Two across, not four. The app lists these one under another on a phone, and a row carries a
            route, four measurements, a price and a company: squeezed into a quarter of the page the city
            names start ending in dots, which is the one thing a board may never do. */}
        <div className="grid gap-2 p-3 sm:grid-cols-2 sm:p-4">
          {rows.slice(0, 4).map((row, i) => (
            // Keyed by the tab as well, so switching re-runs the entrance rather than swapping text in place
            <LoadCard
              key={`${tab}-${i}`}
              load={row}
              t={words}
              highlight={i === 0}
              className="anim-slide-card"
              style={{ animationDelay: `${60 + i * 70}ms` }}
            />
          ))}
        </div>
      </div>

      <p className="data mt-3 text-[11px] tracking-[0.14em] text-muted uppercase">
        {t.cities.yerevan} → {t.cities.moscow}
      </p>
    </section>
  );
}

function Tab({ on, joined, onClick, children }: {
  on: boolean;
  joined?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={on}
      onClick={onClick}
      className={`border px-2.5 py-1 transition-colors ${joined ? "border-l-0" : ""} ${
        on ? "border-border-strong bg-foreground text-background" : "border-border text-muted hover:text-foreground"
      }`}
    >
      {children}
    </button>
  );
}
