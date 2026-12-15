"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { analyticsConfig, analyticsEnabled, siteConfig } from "@/lib/config";

type Consent = "granted" | "denied" | null;
const KEY = "cr_consent";
const SHOW_AFTER_MS = 4500;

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
  // ?consent-preview shows the banner without IDs (nothing is ever loaded or saved) to check the first screen.
  const [preview, setPreview] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isPreview = new URLSearchParams(window.location.search).has("consent-preview");
    if (!analyticsEnabled && !isPreview) return;
    const saved = isPreview ? null : (localStorage.getItem(KEY) as Consent);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading a browser-only value after mount
    setPreview(isPreview);
    setConsent(saved === "granted" || saved === "denied" ? saved : null);
  }, []);

  // Let the hero speak first: show the banner after a few seconds or on the first real scroll.
  useEffect(() => {
    if (consent !== null) return;
    const show = () => setVisible(true);
    const timer = window.setTimeout(show, SHOW_AFTER_MS);
    const onScroll = () => window.scrollY > 120 && show();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [consent]);

  // One layer at the bottom of the phone: hide the sticky CTA bar while the banner is open.
  const bannerOpen = consent === null && visible;
  useEffect(() => {
    const root = document.documentElement;
    if (bannerOpen) root.dataset.consent = "open";
    else delete root.dataset.consent;
  }, [bannerOpen]);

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
    if (!preview) localStorage.setItem(KEY, value);
    setConsent(preview ? "denied" : value);
  };

  if (!analyticsEnabled && !preview) return null;

  return (
    <>
      {consent === "granted" && !preview && analyticsConfig.gaId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${analyticsConfig.gaId}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${analyticsConfig.gaId}',{anonymize_ip:true});var mv=document.documentElement.dataset.mascot;if(mv)gtag('set','user_properties',{mascot_variant:mv});`}
          </Script>
        </>
      )}
      {consent === "granted" && !preview && analyticsConfig.ymId && (
        <Script id="ym-init" strategy="afterInteractive">
          {`(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,"script","https://mc.yandex.ru/metrika/tag.js","ym");ym(${Number(analyticsConfig.ymId)},"init",{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:false});var mv=document.documentElement.dataset.mascot;if(mv)ym(${Number(analyticsConfig.ymId)},"params",{mascot_variant:mv});`}
        </Script>
      )}

      {bannerOpen && (
        <div
          role="region"
          aria-label="Cookies"
          title={t.text}
          className="anim-fade-up fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-[80] mx-auto max-w-xl rounded-2xl border border-border bg-surface/95 p-3 shadow-lift backdrop-blur-xl sm:inset-x-auto sm:bottom-6 sm:left-6 sm:flex sm:max-w-none sm:items-center sm:gap-5 sm:py-3 sm:pr-3 sm:pl-5"
        >
          {/* Compact everywhere (~90px on phones, one row on desktop) so it never buries the hero */}
          <p className="text-[13px] leading-snug text-muted sm:max-w-xs">
            {t.short} <span className="hidden sm:inline">(Google Analytics, Yandex Metrica)</span>{" "}
            <a href={`${siteConfig.appUrl}/privacy`} className="font-semibold whitespace-nowrap text-foreground underline underline-offset-2">
              {t.policyShort}
            </a>
          </p>
          <div className="mt-2.5 flex shrink-0 gap-2 sm:mt-0">
            <button type="button" onClick={() => decide("granted")} className="h-9 flex-1 rounded-full bg-brand px-5 text-sm font-semibold text-white sm:flex-none">
              {t.accept}
            </button>
            <button type="button" onClick={() => decide("denied")} className="h-9 flex-1 rounded-full border border-border-strong px-5 text-sm font-semibold sm:flex-none">
              {t.decline}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
