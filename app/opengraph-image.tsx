import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Soh Hong Yu with the red UltraRaptor mascot. Building things no one asked for.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const [avatar, brush] = await Promise.all([
    readFile(join(process.cwd(), "public", "Profile Photo without Background.png")),
    readFile(join(process.cwd(), "app", "fonts", "caveat-brush-og.woff")),
  ]);
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", padding: "54px 74px", background: "#f8eedc", color: "#191510" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
        <span style={{ fontSize: 26, letterSpacing: 1 }}>sohhongyu.dev</span>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 28, fontFamily: "Caveat Brush", fontSize: 146, lineHeight: .81, transform: "rotate(-5deg)" }}>
          <span>Soh</span>
          <span style={{ marginLeft: 32 }}>Hong Yu</span>
        </div>
        <svg width="505" height="32" viewBox="0 0 505 32" style={{ marginLeft: 21, marginTop: 5 }}>
          <path d="M3 22C150 7 336 2 502 2l-8 5 10 5-19 5C322 14 168 21 9 30l10-5z" fill="#e62326" />
        </svg>
        <span style={{ marginTop: 16, fontSize: 29 }}>Building things no one asked for.</span>
        <span style={{ marginTop: 15, color: "#5b493a", fontSize: 20 }}>AI + Software Engineer / NUS Computer Science</span>
      </div>
      <div style={{ position: "absolute", display: "flex", right: 99, top: 159, width: 330, height: 311, background: "#d3b68b", transform: "rotate(10deg)" }} />
      <div style={{ position: "absolute", display: "flex", right: 186, top: 139, width: 260, height: 322, background: "#d84c3c", transform: "rotate(-15deg)" }} />
      <div style={{ position: "absolute", display: "flex", right: 70, top: 108, width: 385, height: 393, alignItems: "center", justifyContent: "center", border: "12px solid #fff7e9", borderRadius: 124, background: "#ead7b4", transform: "rotate(7deg)" }}>
        {/* ImageResponse consumes embedded bytes. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/png;base64,${avatar.toString("base64")}`} width={340} height={340} alt="" />
      </div>
      <svg width="74" height="64" viewBox="0 0 74 64" style={{ position: "absolute", right: 43, top: 82 }}>
        <path d="M8 37 22 9m0 37 32-25M28 57l42-8" fill="none" stroke="#e62326" strokeWidth="6" strokeLinecap="round" />
      </svg>
    </div>,
    {
      ...size,
      fonts: [{ name: "Caveat Brush", data: brush, weight: 400, style: "normal" }],
    },
  );
}
