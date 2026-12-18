import QRCode from "qrcode";
import { BellRing, Globe, Languages, Monitor, MoonStar, Smartphone } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { heroLoads, LoadCard } from "../mock/LoadCard";
import { appsLive, siteConfig } from "@/lib/config";
import { StoreBadges } from "../ui/StoreBadges";
import { delay, SectionHeading } from "../ui/primitives";

export async function Platforms({ t }: { t: Dictionary }) {
  const qrSvg = await QRCode.toString(`${siteConfig.siteUrl}/app`, { type: "svg", margin: 0, errorCorrectionLevel: "M", color: { dark: "#0b1220", light: "#ffffff" } });
  const p = t.platforms;
  const cardT = { cities: t.cities, trucks: t.trucks, common: t.common, newBadge: t.hero.visual.newBadge };
  const items = [
    { icon: Monitor, title: p.web, body: p.webBody },
    { icon: Smartphone, title: p.mobile, body: p.mobileBody },
    { icon: Languages, title: p.languages, body: p.languagesBody },
    { icon: MoonStar, title: p.theme, body: p.themeBody },
  ];

  return (
    <section id="apps" className="relative overflow-hidden py-20 sm:py-28">
      <div className="container-x grid grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} align="left" />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {items.map(({ icon: Icon, title, body }, i) => (
              <li key={title} data-reveal style={delay(i * 80)} className="flex gap-3.5">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-strong">
                  <Icon className="size-5" aria-hidden />
                </span>
                <div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-1 text-sm text-muted">{body}</p>
                </div>
              </li>
            ))}
          </ul>
          <div data-reveal className="mt-10 flex flex-wrap items-center gap-6">
            <StoreBadges t={t.common} />
            {appsLive && <div className="hidden items-center gap-4 rounded-3xl border border-border bg-surface p-3 pr-5 shadow-soft lg:flex">
              <div className="size-24 shrink-0 rounded-2xl bg-white p-2 [&_svg]:size-full" role="img" aria-label={p.scanTitle} dangerouslySetInnerHTML={{ __html: qrSvg }} />
              <div className="max-w-[12rem]">
                <p className="text-sm font-semibold">{p.scanTitle}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">{p.scanBody}</p>
              </div>
            </div>}
          </div>
        </div>

        {/* Devices */}
        <div data-reveal className="relative mx-auto mt-6 w-full max-w-lg pb-10" aria-hidden>
          <div className="card overflow-hidden">
            <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5">
              <span className="size-2.5 rounded-full bg-border-strong" />
              <span className="size-2.5 rounded-full bg-border-strong" />
              <span className="size-2.5 rounded-full bg-border-strong" />
              <span className="ml-3 inline-flex items-center gap-1 text-[11px] text-muted">
                <Globe className="size-3" /> app.cargorain.com
              </span>
            </div>
            <div className="grid gap-2.5 bg-surface-2 p-4 sm:pr-48">
              {heroLoads.slice(0, 3).map((l, i) => (
                <LoadCard key={i} load={l} t={cardT} compact />
              ))}
            </div>
          </div>

          <div className="anim-float relative mx-auto mt-6 w-[52%] max-w-[12rem] sm:absolute sm:right-[-1.5rem] sm:-bottom-2 sm:mt-0 sm:w-[42%]">
            <div className="rounded-[2.2rem] border-[7px] border-foreground bg-foreground shadow-lift">
              <div className="relative aspect-[9/19] overflow-hidden rounded-[1.7rem] bg-gradient-to-b from-brand to-[oklch(0.42_0.2_264)]">
                <div className="mx-auto mt-2 h-4 w-14 rounded-full bg-foreground" />
                <p className="mt-6 text-center text-3xl font-semibold text-white tabular-nums">09:41</p>
                <div className="wait-reveal anim-pop absolute inset-x-2 top-[42%] rounded-2xl bg-white/95 p-2.5 text-[oklch(0.2_0.03_262)] shadow-lift" style={{ animationDelay: "900ms" }}>
                  <p className="flex items-center gap-1.5 text-[10px] font-semibold opacity-70">
                    <span className="grid size-4 place-items-center rounded-md bg-brand text-white">
                      <BellRing className="size-2.5" />
                    </span>
                    CargoRain · {p.now}
                  </p>
                  <p className="mt-1 text-[11px] leading-tight font-bold">{p.pushTitle}</p>
                  <p className="text-[10px] leading-tight opacity-75">{p.pushBody}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -top-12 left-0 flex gap-1 rounded-full border border-border bg-surface p-1 shadow-lift sm:-left-6">
            {["HY", "RU", "EN"].map((l, i) => (
              <span key={l} className={i === 0 ? "rounded-full bg-brand px-2.5 py-1 text-xs font-bold text-white" : "px-2.5 py-1 text-xs font-bold text-muted"}>
                {l}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
