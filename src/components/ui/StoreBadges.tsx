import type { ReactNode } from "react";
import type { Dictionary } from "@/i18n/get-dictionary";
import { appStoreLive, googlePlayLive, siteConfig } from "@/lib/config";
import { AppleIcon, PlayStoreIcon } from "./icons";
import { cx } from "./primitives";

type Tone = "default" | "light";

function Badge({ live, href, track, tone, icon, small, name, soon }: { live: boolean; href: string; track: string; tone: Tone; icon: ReactNode; small: string; name: string; soon: string }) {
  const base = "group inline-flex h-12 items-center gap-2.5 rounded-2xl px-4";
  const label = (
    <>
      {icon}
      <span className="flex flex-col leading-none">
        <span className="text-[10px] opacity-80">{live ? small : soon}</span>
        <span className="mt-0.5 text-sm font-semibold">{name}</span>
      </span>
    </>
  );
  if (!live) {
    // Store listing not published yet: a quiet, non-interactive badge.
    const look = tone === "light" ? "bg-white/5 text-white/75 ring-1 ring-white/20" : "border border-dashed border-border-strong text-muted";
    return (
      <span className={cx(base, look)} aria-label={`${name} — ${soon}`}>
        {label}
      </span>
    );
  }
  const look = tone === "light" ? "bg-white/10 text-white ring-1 ring-white/25 hover:bg-white/20" : "bg-foreground text-background hover:shadow-lift";
  return (
    <a href={href} data-track={track} data-track-location={tone} className={cx(base, look, "transition-all duration-200 hover:-translate-y-0.5 focus-visible:-translate-y-0.5")}>
      {label}
    </a>
  );
}

export function StoreBadges({ t, className, tone = "default" }: { t: Dictionary["common"]; className?: string; tone?: Tone }) {
  return (
    <div className={cx("flex flex-wrap items-center gap-3", className)}>
      <Badge live={appStoreLive} href={siteConfig.appStoreUrl} track="app_store" tone={tone} icon={<AppleIcon className="size-6" />} small={t.appStoreSmall} name={t.appStore} soon={t.soon} />
      <Badge live={googlePlayLive} href={siteConfig.googlePlayUrl} track="google_play" tone={tone} icon={<PlayStoreIcon className="size-5" />} small={t.googlePlaySmall} name={t.googlePlay} soon={t.soon} />
    </div>
  );
}
