import { ImageResponse } from "next/og";

export const alt = "CargoRain — One board. Every load, every lane.";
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
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2 }}>One board.</div>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2, opacity: 0.85 }}>Every load, every lane.</div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 28, opacity: 0.9 }}>Load board for Armenia & the CIS · Web · iOS · Android</div>
      </div>
    ),
    size,
  );
}
