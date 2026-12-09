import { ImageResponse } from "next/og";

export const alt = "Mokaliki — Integrated maintenance & engineering services in Nigeria";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0b0f14", padding: 72, color: "white", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 64, height: 64, background: "#f26b1d", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, fontWeight: 900 }}>M</div>
          <div style={{ fontSize: 36, fontWeight: 800, letterSpacing: -1 }}>MOKALIKI</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 72, fontWeight: 900, lineHeight: 1.02, letterSpacing: -2, maxWidth: 950 }}>Integrated maintenance &amp; engineering services.</div>
          <div style={{ marginTop: 28, fontSize: 28, color: "#aeb8c6" }}>Power · Electrical · Solar · Mechanical · Fleet · Facilities — Nigeria</div>
        </div>
        <div style={{ height: 12, width: "100%", background: "repeating-linear-gradient(-45deg,#f26b1d 0 14px,#0b0f14 14px 28px)" }} />
      </div>
    ),
    size,
  );
}
