import type { Dictionary } from "@/i18n/get-dictionary";
import { siteConfig } from "@/lib/config";
import { AppleIcon, PlayStoreIcon } from "./icons";
import { cx } from "./primitives";

export function StoreBadges({ t, className, tone = "default" }: { t: Dictionary["common"]; className?: string; tone?: "default" | "light" }) {
  const base =
    "group inline-flex h-12 items-center gap-2.5 rounded-2xl px-4 transition-all duration-200 hover:-translate-y-0.5 focus-visible:-translate-y-0.5";
  const look = tone === "light" ? "bg-white/10 text-white ring-1 ring-white/25 hover:bg-white/20" : "bg-foreground text-background hover:shadow-lift";
  return (
    <div className={cx("flex flex-wrap items-center gap-3", className)}>
      <a href={siteConfig.appStoreUrl} data-track="app_store" data-track-location={tone} className={cx(base, look)}>
        <AppleIcon className="size-6" />
        <span className="flex flex-col leading-none">
          <span className="text-[10px] opacity-80">{t.appStoreSmall}</span>
          <span className="mt-0.5 text-sm font-semibold">{t.appStore}</span>
        </span>
      </a>
      <a href={siteConfig.googlePlayUrl} data-track="google_play" data-track-location={tone} className={cx(base, look)}>
        <PlayStoreIcon className="size-5" />
        <span className="flex flex-col leading-none">
          <span className="text-[10px] opacity-80">{t.googlePlaySmall}</span>
          <span className="mt-0.5 text-sm font-semibold">{t.googlePlay}</span>
        </span>
      </a>
    </div>
  );
}
