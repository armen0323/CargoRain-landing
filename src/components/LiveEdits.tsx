"use client";

import { useEffect, useState, type ComponentType, type ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import { loadDictionary } from "@/i18n/client-dictionary";
import { composeContent, type LandingPayload, type SiteContent } from "@/lib/landingMerge";
import type { SiteBody as SiteBodyType } from "./SiteBody";

export const PREVIEW_MESSAGE = "cargorain:preview";
export const PREVIEW_READY = "cargorain:preview-ready";
/** The panel pointing at the section being edited, so the page can walk to it */
export const PREVIEW_FOCUS = "cargorain:preview-focus";

interface PreviewMessage {
  type: typeof PREVIEW_MESSAGE;
  lang: Locale;
  payload: LandingPayload;
}

const isPreviewMessage = (data: unknown): data is PreviewMessage =>
  typeof data === "object" && data !== null && (data as { type?: unknown }).type === PREVIEW_MESSAGE;

/**
 * Rebuilds the page from words an editor has not saved.
 *
 * The admin panel holds this page in a frame and posts whatever is in its inputs; we merge it over the site's
 * own text exactly as the server would and render the page again, here in the browser. Nothing is written
 * anywhere, so an editor can type, look, and walk away - the drafts are untouched until they press Save.
 *
 * Outside that frame this renders the server's page and does nothing else. The page's own code is fetched
 * separately and only once a frame asks for it, so an ordinary visitor never downloads a second copy of it.
 */
export function LiveEdits({ lang, children }: { lang: Locale; children: ReactNode }) {
  const [content, setContent] = useState<SiteContent | null>(null);
  const [Body, setBody] = useState<ComponentType<Parameters<typeof SiteBodyType>[0]> | null>(null);

  useEffect(() => {
    // Only ever speaks to the window that framed it, which is the panel
    if (window.parent === window) return;

    /*
     * Sections normally fade in as they are scrolled past, and the observer that does it runs once. A section
     * rebuilt after an edit would never be observed and would stay invisible for good, so a preview shows
     * everything from the start - an editor is reading the words, not watching the entrance. Set here, before
     * the first message, so no rebuilt section can ever appear before the rule that keeps it visible.
     */
    document.documentElement.classList.add("preview-live");

    // Fetched before the first message, so the page is never swapped for an empty one while this arrives
    void import("./SiteBody").then((module) => setBody(() => module.SiteBody));

    const onMessage = (event: MessageEvent) => {
      if (event.source !== window.parent || !isPreviewMessage(event.data) || event.data.lang !== lang) return;
      const { payload } = event.data;
      void loadDictionary(lang).then((base) => setContent(composeContent(base, payload)));
    };

    /*
     * The panel says which section is being edited; the page walks to it. Without this an editor types into a
     * box and has to hunt for the paragraph that changed, which on a page this long is most of the work.
     */
    const onFocus = (event: MessageEvent) => {
      if (event.source !== window.parent) return;
      const data = event.data as { type?: string; key?: string } | null;
      if (data?.type !== PREVIEW_FOCUS || typeof data.key !== "string") return;
      const marker = document.querySelector(`[data-section="${CSS.escape(data.key)}"]`);
      const shown = marker?.nextElementSibling;
      if (!marker || !shown) return;
      marker.scrollIntoView({ behavior: "smooth", block: "start" });
      // A short outline, then gone: long enough to say "this one", short enough not to be read as a state
      shown.classList.add("preview-found");
      window.setTimeout(() => shown.classList.remove("preview-found"), 1400);
    };

    window.addEventListener("message", onFocus);
    window.addEventListener("message", onMessage);
    // Tells the panel the frame is loaded and wants the current text
    window.parent.postMessage({ type: PREVIEW_READY, lang }, "*");
    return () => {
      window.removeEventListener("message", onMessage);
      window.removeEventListener("message", onFocus);
    };
  }, [lang]);

  // The server's page stays on screen until both the words and the page's own code are here: swapping it for
  // a blank one, even for an instant, is the flicker this whole approach exists to avoid.
  if (!content || !Body) return children;
  return <Body t={content.t} lang={lang} sections={content.sections} extraFeatures={content.extraFeatures} />;
}
