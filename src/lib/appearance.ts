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
const RADIUS: Record<string, { sm: string; md: string; lg: string; xl: string; x2: string; x3: string; x4: string; card: string }> = {
  soft: { sm: "2px", md: "2px", lg: "3px", xl: "3px", x2: "4px", x3: "4px", x4: "6px", card: "4px" },
  square: { sm: "0", md: "0", lg: "0", xl: "0", x2: "0", x3: "0", x4: "0", card: "0" },
  round: { sm: "6px", md: "8px", lg: "10px", xl: "14px", x2: "16px", x3: "20px", x4: "24px", card: "16px" },
  /*
   * A pill is a pill: the ends are half the height, whatever the height is. Anything short of that is a
   * rounded rectangle wearing the name, which is what this was before - the label promised fully round
   * buttons and delivered 18px. Panels keep a large but finite corner, since a card curved to its own
   * half-height would swallow its own content.
   */
  pill: { sm: "9999px", md: "9999px", lg: "9999px", xl: "9999px", x2: "28px", x3: "32px", x4: "36px", card: "28px" },
};

/**
 * The main button: a colour and the ink that stays readable on it.
 *
 * The pair is chosen here rather than left to the component, because a pale button with pale text is the one
 * mistake this control could otherwise make, and it would be made by someone who cannot see the markup.
 */
const PRIMARY: Record<string, { bg: string; fg: string }> = {
  ink: { bg: "var(--foreground)", fg: "var(--background)" },
  blue: { bg: "#1457ff", fg: "#ffffff" },
  navy: { bg: "#17306b", fg: "#ffffff" },
  sky: { bg: "#0d93d2", fg: "#ffffff" },
  teal: { bg: "#0e8f84", fg: "#ffffff" },
  green: { bg: "#1d8a4e", fg: "#ffffff" },
  lime: { bg: "#9ed13a", fg: "#16210a" },
  amber: { bg: "#f0b300", fg: "#20180a" },
  orange: { bg: "#ef5f1a", fg: "#ffffff" },
  red: { bg: "#d8352a", fg: "#ffffff" },
  plum: { bg: "#8c2f6b", fg: "#ffffff" },
  violet: { bg: "#6341d8", fg: "#ffffff" },
  paper: { bg: "#f6f4ef", fg: "#15120e" },
};

/** The one colour that may mean "live". Kept strong, because it is read at a glance and never in a paragraph. */
const SIGNAL: Record<string, string> = {
  orange: "#ff5a1f",
  red: "#e03127",
  amber: "#f2b01e",
  yellow: "#f5cf1b",
  lime: "#8fc820",
  green: "#1d9a57",
  teal: "#0f9d90",
  sky: "#12a0e0",
  blue: "#1457ff",
  violet: "#6f4ae6",
  plum: "#9c2f77",
  pink: "#e0459b",
};

/** How much ink goes over the first screen's photograph, as the three stops of its wash. */
const HERO_SHADE: Record<string, [number, number, number]> = {
  medium: [0.9, 0.74, 0.18],
  light: [0.78, 0.55, 0.08],
  heavy: [0.96, 0.88, 0.42],
};

const pick = <T,>(map: Record<string, T>, key: string | undefined): T =>
  map[key ?? ""] ?? (Object.values(map)[0] as T);

/** The settings as the custom properties the stylesheet already reads. */
export function appearanceVars(appearance: Appearance | undefined): Record<string, string> {
  const r = pick(RADIUS, appearance?.radius);
  const [a, b, c] = pick(HERO_SHADE, appearance?.heroShade);

  return {
    // The `--ui-` ones, not `--radius-`: the theme's own names are written into the utilities at build time,
    // and these are what those names point at. See the note beside the scale in globals.css.
    "--ui-radius-sm": r.sm,
    "--ui-radius-md": r.md,
    "--ui-radius-lg": r.lg,
    "--ui-radius-xl": r.xl,
    "--ui-radius-2xl": r.x2,
    "--ui-radius-3xl": r.x3,
    "--ui-radius-4xl": r.x4,
    "--ui-radius-card": r.card,
    "--button-primary": pick(PRIMARY, appearance?.primary).bg,
    "--button-primary-ink": pick(PRIMARY, appearance?.primary).fg,
    "--signal": pick(SIGNAL, appearance?.signal),
    "--hero-shade-1": String(a),
    "--hero-shade-2": String(b),
    "--hero-shade-3": String(c),
  };
}

/**
 * The same settings as a block for `:root`, written into the server's HTML so the page is never painted in
 * one shape and then re-cut in another while someone is looking at it.
 */
export function appearanceCss(appearance: Appearance | undefined): string {
  return Object.entries(appearanceVars(appearance)).map(([name, value]) => `${name}:${value}`).join(";");
}
