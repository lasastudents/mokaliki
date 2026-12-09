import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Mokaliki — Integrated maintenance & engineering services in Nigeria";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  const logo = await readFile(join(process.cwd(), "public/brand/mokaliki-logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0b0f14", padding: 72, color: "white", fontFamily: "sans-serif" }}>
        <img src={logoSrc} alt="" width={235} height={70} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 72, fontWeight: 900, lineHeight: 1.02, letterSpacing: -2, maxWidth: 950 }}>Integrated maintenance &amp; engineering services.</div>
          <div style={{ marginTop: 28, fontSize: 28, color: "#aeb8c6" }}>Power · Electrical · Solar · Mechanical · Fleet · Facilities — Nigeria</div>
        </div>
        <div style={{ height: 12, width: "100%", background: "repeating-linear-gradient(-45deg,#e96324 0 14px,#0b0f14 14px 28px)" }} />
      </div>
    ),
    size,
  );
}
