// Builds the farewell-street sprite sheets from pedestrian-sprites.zip.
// Each source PNG holds two 887×887 walking frames side by side; the output keeps that layout
// (two square frames, left and right) as a transparent WebP sized for 2× screens.
// Run: node scripts/build-street-sprites.mjs
import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";

const FRAME = 560; // output frame size in px (each sheet is 2 × FRAME wide)
const tmp = mkdtempSync(join(tmpdir(), "street-"));
try {
  execFileSync("unzip", ["-o", "-q", "pedestrian-sprites.zip", "-d", tmp]);
  for (const file of readdirSync(tmp).filter((f) => f.endsWith(".png"))) {
    const out = `public/street/${file.replace(/\.png$/, ".webp")}`;
    await sharp(join(tmp, file))
      .resize({ width: FRAME * 2, height: FRAME, fit: "fill" })
      .webp({ quality: 82, alphaQuality: 90, effort: 6 })
      .toFile(out);
    console.log("Wrote", out);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
