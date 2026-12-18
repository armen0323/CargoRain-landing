import { ImageResponse } from "next/og";

export const alt = "CargoRain — All-in-one platform for 3PL companies";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
