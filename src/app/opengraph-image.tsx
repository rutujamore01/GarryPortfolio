import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { headlineResults, profile } from "@/content/portfolio";

export const alt = "Gaurav More, Mechanical Engineer focused on manufacturing operations";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const texture = await readFile(join(process.cwd(), "public/textures/green-grain.webp"));
  const textureSrc = `data:image/webp;base64,${texture.toString("base64")}`;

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
          backgroundColor: "#273F30",
          backgroundImage: `url(${textureSrc})`,
          backgroundSize: "512px 512px",
          color: "#F7F6F1",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 28, color: "#B9C7B0", letterSpacing: 1 }}>
            {profile.tagline}
          </div>
          <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: -4, marginTop: 16 }}>
            {profile.displayName}
          </div>
        </div>
        <div style={{ display: "flex", gap: 56, borderTop: "1px solid rgba(185,199,176,0.4)", paddingTop: 36 }}>
          {headlineResults.map((r) => (
            <div key={r.label} style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 64, fontWeight: 700, letterSpacing: -2 }}>{r.value}</div>
              <div style={{ fontSize: 26, color: "#B9C7B0" }}>{r.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
