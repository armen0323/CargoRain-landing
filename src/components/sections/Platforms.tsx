import QRCode from "qrcode";
import { Check } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { appsLive, siteConfig } from "@/lib/config";
import { photos } from "@/lib/photos";
import { Photo } from "../ui/Photo";
import { StoreBadges } from "../ui/StoreBadges";
import { SectionHeading } from "../ui/primitives";

export async function Platforms({ t }: { t: Dictionary }) {
  const qrSvg = await QRCode.toString(`${siteConfig.siteUrl}/app`, { type: "svg", margin: 0, errorCorrectionLevel: "M", color: { dark: "#0b1220", light: "#ffffff" } });
  const p = t.platforms;
  return (
    <section id="apps" className="relative overflow-hidden py-20 sm:py-28">
      <div className="container-x grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} align="left" />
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

        {/* The board's whole point in one face: the truck is not going home empty, and the driver knows it */}
        <div data-reveal className="relative isolate mt-6 overflow-hidden rounded-[28px] border border-border shadow-lift lg:mt-0 lg:h-full">
          <Photo
            src={photos.driverCab}
            sizes="(min-width: 1024px) 46vw, 92vw"
            position="absolute"
            className="inset-0 -z-10"
            imgClassName="object-[58%_38%]"
            dim="dark:brightness-[0.85]"
          >
            <span className="absolute inset-0 bg-[linear-gradient(to_top,oklch(0.13_0.03_262/0.94),oklch(0.13_0.03_262/0.58)_48%,oklch(0.13_0.03_262/0.1))]" />
          </Photo>
          <div className="relative flex h-[26rem] flex-col justify-end p-6 sm:h-[34rem] sm:p-8 lg:h-full lg:min-h-[34rem]">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-success px-3 py-1.5 text-xs font-bold text-white">
              <Check className="size-3.5" strokeWidth={3} aria-hidden /> {p.returnBadge}
            </span>
            <p className="mt-3.5 text-lg font-bold text-white sm:text-xl">
              {t.cities.gyumri} → {t.cities.tbilisi} · {t.trucks.reefer} · 12 {t.common.t}
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-white/80 sm:text-[15px]">{p.returnBody}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
