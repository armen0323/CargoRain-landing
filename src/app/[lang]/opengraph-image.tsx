import { ImageResponse } from "next/og";
import { defaultLocale, hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * The share card's alt text, in the visitor's language.
 *
 * A plain `export const alt` can only be one string, and this route serves three languages - so the
 * description a screen reader or a slow connection gets came out English on every page, while the panel
 * carried a translated one nobody used. `generateImageMetadata` gets the params, so it can read the right
 * dictionary. One image, so one entry.
 */
export async function generateImageMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = await getDictionary(hasLocale(lang) ? lang : defaultLocale);
  return [{ id: "og", alt: dict.meta.ogAlt, size, contentType }];
}

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #0041FF 0%, #1d5bff 55%, #3b8bff 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 40, fontWeight: 700 }}>
          <div style={{ width: 64, height: 64, borderRadius: 18, background: "white", color: "#0041FF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34 }}>
            CR
          </div>
          CargoRain
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.04, letterSpacing: -2 }}>Stop searching for loads</div>
          <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.04, letterSpacing: -2, opacity: 0.85 }}>in hundreds of chats.</div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 28, opacity: 0.9 }}>All-in-one platform for 3PL companies · Board · Docket · Community</div>
      </div>
    ),
    size,
  );
}
