/**
 * The few things about the site's look that an admin may change, turned into CSS the page can wear.
 *
 * Each setting is a choice out of a short list rather than a free value: a colour box and a pixel field
 * would let someone put lilac buttons with a 40px radius on a freight board, and nothing would stop them.
 * Every option below is a decision somebody already made on purpose.
 *
 * The first entry of each map is what the site looks like with nothing saved, so an unconfigured site is
 * not a differently designed one.
 */

export interface Appearance {
  radius: string;
  primary: string;
  signal: string;
  heroShade: string;
}

/** The whole radius scale, so buttons, cards, inputs and photographs stay in step with one another. */
const RADIUS: Record<string, { sm: number; md: number; lg: number; xl: number; x2: number; x3: number; x4: number; card: number }> = {
  soft: { sm: 2, md: 2, lg: 3, xl: 3, x2: 4, x3: 4, x4: 6, card: 4 },
  square: { sm: 0, md: 0, lg: 0, xl: 0, x2: 0, x3: 0, x4: 0, card: 0 },
  round: { sm: 4, md: 6, lg: 8, xl: 10, x2: 12, x3: 14, x4: 18, card: 12 },
  pill: { sm: 6, md: 10, lg: 14, xl: 18, x2: 22, x3: 26, x4: 30, card: 20 },
};

const PRIMARY: Record<string, string> = {
  ink: "var(--foreground)",
  brand: "var(--brand)",
  signal: "var(--signal)",
};

const SIGNAL: Record<string, string> = {
  orange: "#ff5a1f",
  amber: "#f2b01e",
  blue: "#1457ff",
  green: "#1d9a57",
};

/** How much ink goes over the first screen's photograph, as the three stops of its wash. */
const HERO_SHADE: Record<string, [number, number, number]> = {
  medium: [0.9, 0.74, 0.18],
  light: [0.78, 0.55, 0.08],
  heavy: [0.96, 0.88, 0.42],
};

const pick = <T,>(map: Record<string, T>, key: string | undefined): T =>
  map[key ?? ""] ?? (Object.values(map)[0] as T);

/**
 * The settings as a block of custom properties for `:root`.
 *
 * Written into the server's HTML rather than set from a script, so the page is never painted in one shape
 * and then re-cut in another while someone is looking at it.
 */
export function appearanceCss(appearance: Appearance | undefined): string {
  const r = pick(RADIUS, appearance?.radius);
  const [a, b, c] = pick(HERO_SHADE, appearance?.heroShade);

  return [
    `--radius-sm:${r.sm}px`,
    `--radius-md:${r.md}px`,
    `--radius-lg:${r.lg}px`,
    `--radius-xl:${r.xl}px`,
    `--radius-2xl:${r.x2}px`,
    `--radius-3xl:${r.x3}px`,
    `--radius-4xl:${r.x4}px`,
    `--radius-card:${r.card}px`,
    `--button-primary:${pick(PRIMARY, appearance?.primary)}`,
    `--signal:${pick(SIGNAL, appearance?.signal)}`,
    `--hero-shade-1:${a}`,
    `--hero-shade-2:${b}`,
    `--hero-shade-3:${c}`,
  ].join(";");
}
