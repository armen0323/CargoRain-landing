/**
 * Site-wide links and settings.
 * Fill in the placeholders marked TODO before going live.
 */
export const siteConfig = {
  name: "CargoRain",
  /** Public URL of this landing site (used for canonical URLs, sitemap and Open Graph). TODO */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://cargorain.com",
  /** Web app base URL. "Start free" links to `${appUrl}/signup`. TODO */
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "https://app.cargorain.com",
  /** App Store link. TODO */
  appStoreUrl: "#app-store",
  /** Google Play link. TODO */
  googlePlayUrl: "#google-play",
  /** Contact e-mail shown in the footer. TODO */
  contactEmail: "hello@cargorain.com",
  /**
   * Optional real product video. Drop an .mp4 into /public/videos and set its path here
   * (e.g. "/videos/cargorain-demo.mp4"). When empty, the animated in-browser product film is shown.
   */
  demoVideoSrc: "",
  demoVideoPoster: "",
} as const;

export const signupUrl = `${siteConfig.appUrl}/signup`;
export const loginUrl = `${siteConfig.appUrl}/login`;

/**
 * Messenger contacts for the "Talk to us" widget. TODO: fill in.
 * whatsapp: international number, digits only (e.g. "374XXXXXXXX"); telegram: username without @.
 * Empty values are simply not shown; e-mail is always shown.
 */
export const contactChannels = {
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "",
  telegram: process.env.NEXT_PUBLIC_TELEGRAM ?? "",
};

/**
 * Analytics IDs (set in .env.local or your hosting env). Nothing loads until the visitor accepts cookies.
 * NEXT_PUBLIC_GA_ID = "G-XXXXXXX" (Google Analytics 4), NEXT_PUBLIC_YM_ID = "12345678" (Yandex Metrica).
 */
export const analyticsConfig = {
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? "",
  ymId: process.env.NEXT_PUBLIC_YM_ID ?? "",
};
export const analyticsEnabled = Boolean(analyticsConfig.gaId || analyticsConfig.ymId);

/**
 * Mascot A/B test. When on, half of new visitors see the page without the mascot (plain icons instead),
 * and the variant ("mascot" / "no_mascot") is sent to GA4 and Yandex Metrica with every event.
 * Turn on with NEXT_PUBLIC_MASCOT_AB=1 once analytics IDs are set.
 */
export const mascotAbTest = process.env.NEXT_PUBLIC_MASCOT_AB === "1";
