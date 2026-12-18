/**
 * Site-wide links and settings.
 * Fill in the placeholders marked TODO before going live.
 */
export const siteConfig = {
  name: "CargoRain",
  /** Public URL of this landing site (used for canonical URLs, sitemap and Open Graph). TODO */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://cargorain.com",
  /** Web app base URL. "Get Your Docket" links to `${appUrl}/signup`. TODO */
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

/** True once a store link is a real URL. Until then the badges show "Coming soon" and the QR code is hidden. */
export const appStoreLive = siteConfig.appStoreUrl.startsWith("http");
export const googlePlayLive = siteConfig.googlePlayUrl.startsWith("http");
export const appsLive = appStoreLive || googlePlayLive;

export const signupUrl = `${siteConfig.appUrl}/signup`;
/** Sign-up link that keeps the visitor's language. UTM and other attribution params are added on click (see AttributionLinks). */
export const signupHref = (lang: string) => `${signupUrl}?lang=${lang}`;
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
 * Indicative plan prices shown in the Pricing section. Placeholders until the business sets real prices;
 * planned to come from the admin panel later. `null` = "Custom" (contact us).
 */
export const pricingConfig = {
  currency: "USD",
  symbol: "$",
  plans: { free: 0, pro: 29, individual: null } as Record<string, number | null>,
};

/** Query parameters carried from the landing to sign-up, so each registration can be attributed to its channel. */
export const attributionParams = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid", "yclid", "ref", "promo"];
