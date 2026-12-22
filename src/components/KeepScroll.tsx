"use client";

import { useEffect } from "react";

const KEY = "cargorain:preview-scroll";

/**
 * Puts the reader back where they were after a reload.
 *
 * The admin panel reloads this page every time an editor stops typing. Without this, editing the pricing text
 * would throw them back to the top of the page on every keystroke pause, which makes the preview useless for
 * anything below the first screen.
 */
export function KeepScroll() {
  useEffect(() => {
    const saved = Number(sessionStorage.getItem(KEY) ?? "");
    if (saved > 0) window.scrollTo({ top: saved, behavior: "instant" });

    const remember = () => sessionStorage.setItem(KEY, String(window.scrollY));
    window.addEventListener("scroll", remember, { passive: true });
    window.addEventListener("pagehide", remember);
    return () => {
      window.removeEventListener("scroll", remember);
      window.removeEventListener("pagehide", remember);
    };
  }, []);

  return null;
}
