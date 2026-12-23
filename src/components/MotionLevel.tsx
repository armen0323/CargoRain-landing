"use client";

import { useEffect } from "react";

/**
 * Puts the chosen motion level on the document, where the stylesheet can see it.
 *
 * An admin sets this in the panel. A visitor who asked their own device for less motion is served none
 * regardless: that preference is theirs, not ours, and the stylesheet keeps the last word on it.
 */
export function MotionLevel({ level }: { level: string }) {
  useEffect(() => {
    document.documentElement.dataset.motion = level;
  }, [level]);

  return null;
}
