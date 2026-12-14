"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { analyticsConfig, analyticsEnabled, siteConfig } from "@/lib/config";

type Consent = "granted" | "denied" | null;
const KEY = "cr_consent";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    ym?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/** Sends a conversion event to whichever analytics tools are loaded. Safe to call anytime. */
export function track(name: string, params: Record<string, string> = {}) {
  const variant = document.documentElement.dataset.mascot;
  if (variant) params = { ...params, mascot_variant: variant };
  window.gtag?.("event", name, params);
  if (analyticsConfig.ymId) window.ym?.(Number(analyticsConfig.ymId), "reachGoal", name, params);
}

/**
 * Cookie consent + GA4 + Yandex Metrica.
 * Nothing loads until the visitor accepts. Any element with data-track="event_name"
 * (and optional data-track-location) is tracked on click.
 */
export function Analytics({ t }: { t: Dictionary["consent"] }) {
  const [consent, setConsent] = useState<Consent>("denied");

  useEffect(() => {
    if (!analyticsEnabled) return;
    const saved = localStorage.getItem(KEY) as Consent;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading a browser-only value after mount
    setConsent(saved === "granted" || saved === "denied" ? saved : null);
  }, []);

  useEffect(() => {
    if (consent !== "granted") return;
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-track]");
      if (el) track(el.dataset.track!, { location: el.dataset.trackLocation ?? "", lang: document.documentElement.lang });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [consent]);

  const decide = (value: "granted" | "denied") => {
    localStorage.setItem(KEY, value);
    setConsent(value);
  };

  if (!analyticsEnabled) return null;

  return (
    <>
      {consent === "granted" && analyticsConfig.gaId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${analyticsConfig.gaId}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${analyticsConfig.gaId}',{anonymize_ip:true});var mv=document.documentElement.dataset.mascot;if(mv)gtag('set','user_properties',{mascot_variant:mv});`}
          </Script>
        </>
      )}
      {consent === "granted" && analyticsConfig.ymId && (
        <Script id="ym-init" strategy="afterInteractive">
          {`(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,"script","https://mc.yandex.ru/metrika/tag.js","ym");ym(${Number(analyticsConfig.ymId)},"init",{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:false});var mv=document.documentElement.dataset.mascot;if(mv)ym(${Number(analyticsConfig.ymId)},"params",{mascot_variant:mv});`}
        </Script>
      )}

      {consent === null && (
        <div
          role="region"
          aria-label="Cookies"
          className="anim-fade-up fixed inset-x-3 bottom-3 z-[80] mx-auto max-w-xl rounded-3xl border border-border bg-surface p-5 shadow-lift sm:bottom-6 sm:left-6 sm:right-auto"
        >
          <p className="text-sm leading-relaxed text-muted">
            {t.text}{" "}
            <a href={`${siteConfig.appUrl}/privacy`} className="font-semibold text-foreground underline underline-offset-2">
              {t.policy}
            </a>
          </p>
          <div className="mt-4 flex gap-2">
            <button type="button" onClick={() => decide("granted")} className="h-10 flex-1 rounded-full bg-brand px-5 text-sm font-semibold text-white sm:flex-none">
              {t.accept}
            </button>
            <button type="button" onClick={() => decide("denied")} className="h-10 flex-1 rounded-full border border-border-strong px-5 text-sm font-semibold sm:flex-none">
              {t.decline}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
