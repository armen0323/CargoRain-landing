"use client";

import { useEffect } from "react";
import { appearanceVars, type Appearance } from "@/lib/appearance";

/**
 * Keeps the look the admin chose on the document after an edit.
 *
 * The server writes the same properties into the markup, which is what the page is first painted with. In
 * the panel's preview, though, the body is rebuilt in the browser each time a word changes, and a block of
 * CSS rendered as an element is not something React reliably re-reads: an editor changed the corners and
 * watched the preview stay square. Setting them on the element itself is a thing React cannot miss.
 *
 * Inline properties beat the stylesheet, so the two never disagree: whichever ran last said the same.
 */
export function SiteAppearance({ appearance }: { appearance: Appearance | undefined }) {
  useEffect(() => {
    const root = document.documentElement;
    const vars = appearanceVars(appearance);
    for (const [name, value] of Object.entries(vars)) root.style.setProperty(name, value);
  }, [appearance]);

  return null;
}
