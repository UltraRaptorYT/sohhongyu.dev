import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

export const alt = "Soh Hong Yu's scrapbook portfolio: useful software and playful experiments.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/jpeg";

export default async function OpenGraphImage() {
  const [mascot, heroName, paper, brush, mono, sans] = await Promise.all([
    readFile(join(process.cwd(), "app", "og-portrait.png")),
    readFile(join(process.cwd(), "app", "og-hero-name.png")),
    readFile(join(process.cwd(), "app", "og-paper-background.jpg")),
    readFile(join(process.cwd(), "app", "fonts", "caveat-brush-og.woff")),
    readFile(join(process.cwd(), "app", "fonts", "ibm-plex-mono-regular-og.ttf")),
    readFile(join(process.cwd(), "app", "fonts", "geist-regular-og.ttf")),
  ]);

  const image = new ImageResponse(
    <div
      style={{
        display: "flex",
        position: "relative",
        width: "100%",
        height: "100%",
        background: "#f2e7d2",
        color: "#211a16",
        overflow: "hidden",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`data:image/jpeg;base64,${paper.toString("base64")}`} width={1200} height={630} alt="" style={{ position: "absolute", inset: 0 }} />
      <div
        style={{
          position: "absolute",
          display: "flex",
          left: 62,
          top: 48,
          padding: "8px 17px",
          background: "#e5d0a6",
          color: "#251c17",
          fontFamily: "Caveat Brush",
          fontSize: 27,
          transform: "rotate(-3deg)",
        }}
      >
        sohhongyu.dev
      </div>
      <div
        style={{
          position: "absolute",
          display: "flex",
          left: 20,
          top: 82,
          width: 490,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/png;base64,${heroName.toString("base64")}`}
          width={490}
          alt=""
        />
      </div>
      <div
        style={{
          position: "absolute",
          display: "flex",
          left: 50,
          top: 390,
          width: 460,
          flexDirection: "column",
          alignItems: "flex-start",
        }}
      >
        <span
          style={{
            color: "#211a16",
            fontFamily: "IBM Plex Mono",
            fontWeight: 400,
            fontSize: 22,
            letterSpacing: -1,
          }}
        >
          builds things at the intersection
        </span>
        <span
          style={{
            marginTop: 4,
            color: "#211a16",
            fontFamily: "IBM Plex Mono",
            fontWeight: 400,
            fontSize: 22,
            letterSpacing: -1,
          }}
        >
          of technology, people and impact.
        </span>
        <span
          style={{
            marginTop: 18,
            color: "#6b5746",
            fontFamily: "Geist",
            fontSize: 18,
            lineHeight: 1.4,
            width: 455,
          }}
        >
          I build useful software, explore business ideas and create interactive
          experiences that bring people together.
        </span>
      </div>
      <div
        style={{
          position: "absolute",
          display: "flex",
          right: 0,
          top: 105,
          width: 700,
          height: 477,
        }}
      >
        {/* ImageResponse consumes embedded bytes. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/png;base64,${mascot.toString("base64")}`}
          width={700}
          height={477}
          alt=""
        />
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Caveat Brush", data: brush, weight: 400, style: "normal" },
        { name: "IBM Plex Mono", data: mono, weight: 400, style: "normal" },
        { name: "Geist", data: sans, weight: 400, style: "normal" },
      ],
    },
  );
  const jpeg = await sharp(Buffer.from(await image.arrayBuffer()))
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { "Content-Type": contentType } });
}
