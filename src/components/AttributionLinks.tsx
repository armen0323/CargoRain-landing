"use client";

import { useEffect } from "react";
import { attributionParams, signupUrl } from "@/lib/config";

const KEY = "cr_attribution";

/**
 * Keeps the channel a visitor came from (utm_*, gclid, fbclid, ref, promo…) for the whole visit and
 * adds it to every sign-up link at the moment of the click, next to the language already in the link.
 * The first-touch values win: a later internal navigation without params does not erase them.
 */
export function AttributionLinks() {
  useEffect(() => {
    let saved: Record<string, string> = {};
    try {
      saved = JSON.parse(sessionStorage.getItem(KEY) ?? "{}");
    } catch {}
    const url = new URLSearchParams(window.location.search);
    const fresh = Object.fromEntries(attributionParams.flatMap((k) => (url.get(k) ? [[k, url.get(k)!.slice(0, 200)]] : [])));
    if (Object.keys(fresh).length && !Object.keys(saved).length) {
      saved = fresh;
      try {
        sessionStorage.setItem(KEY, JSON.stringify(saved));
      } catch {}
    }
    if (!document.referrer.startsWith(window.location.origin) && document.referrer && !saved.referrer) {
      saved.referrer = new URL(document.referrer).hostname;
    }

    const decorate = (e: Event) => {
      const a = (e.target as HTMLElement | null)?.closest?.<HTMLAnchorElement>("a[href]");
      if (!a || !a.href.startsWith(signupUrl)) return;
      const target = new URL(a.href);
      for (const [k, v] of Object.entries(saved)) if (!target.searchParams.has(k)) target.searchParams.set(k, v);
      a.href = target.toString();
    };
    document.addEventListener("click", decorate, { capture: true });
    document.addEventListener("auxclick", decorate, { capture: true });
    return () => {
      document.removeEventListener("click", decorate, { capture: true });
      document.removeEventListener("auxclick", decorate, { capture: true });
    };
  }, []);

  return null;
}
