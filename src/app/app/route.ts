import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, hasLocale } from "@/i18n/config";
import { siteConfig } from "@/lib/config";

/**
 * Smart app link used by the QR code: /app
 * iPhone/iPad → App Store, Android → Google Play, anything else → the landing's "apps" section.
 */
export function GET(request: NextRequest) {
  const ua = request.headers.get("user-agent") ?? "";
  const isReal = (url: string) => url.startsWith("http");

  if (/iPhone|iPad|iPod/i.test(ua) && isReal(siteConfig.appStoreUrl)) return NextResponse.redirect(siteConfig.appStoreUrl);
  if (/Android/i.test(ua) && isReal(siteConfig.googlePlayUrl)) return NextResponse.redirect(siteConfig.googlePlayUrl);

  const saved = request.cookies.get("NEXT_LOCALE")?.value;
  const lang = saved && hasLocale(saved) ? saved : defaultLocale;
  return NextResponse.redirect(new URL(`/${lang}#apps`, request.url));
}
