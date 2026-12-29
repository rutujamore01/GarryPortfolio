// Builds the transparent farewell portrait from the supplied illustration.
// The white background is flood-filled inward from the top, left, and right edges; the black outline
// acts as a wall, so white highlights inside the silhouette stay. The bottom edge is not a seed,
// which keeps the chest crop solid. Run: node scripts/cutout-portrait.mjs
import sharp from "sharp";

const SRC = "Monochrome editorial cartoon portrait.png";
const OUT = "public/portrait/gaurav-portrait.webp";
const BG_MIN = 222; // lighter than this can be background
const LINE_MAX = 150; // darker than this is an outline
const SEAL = 2; // thicken outlines by this radius while filling, to bridge gaps in sketch strokes
const FEATHER = 3; // px of soft edge between silhouette and background

const { data, info } = await sharp(SRC).removeAlpha().greyscale().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const idx = (x, y) => y * W + x;

// Walls: dilated dark pixels.
const wall = new Uint8Array(W * H);
for (let y = 0; y < H; y++)
  for (let x = 0; x < W; x++) {
    if (data[idx(x, y)] > LINE_MAX) continue;
    for (let dy = -SEAL; dy <= SEAL; dy++)
      for (let dx = -SEAL; dx <= SEAL; dx++) {
        const nx = x + dx, ny = y + dy;
        if (nx >= 0 && ny >= 0 && nx < W && ny < H && dx * dx + dy * dy <= SEAL * SEAL) wall[idx(nx, ny)] = 1;
      }
  }

// Flood fill the background from the top, left, and right borders.
const bg = new Uint8Array(W * H);
const stack = [];
const seed = (x, y) => { const i = idx(x, y); if (!bg[i] && !wall[i] && data[i] >= BG_MIN) { bg[i] = 1; stack.push(i); } };
for (let x = 0; x < W; x++) seed(x, 0);
for (let y = 0; y < H; y++) { seed(0, y); seed(W - 1, y); }
while (stack.length) {
  const i = stack.pop(); const x = i % W, y = (i / W) | 0;
  if (x > 0) seed(x - 1, y); if (x < W - 1) seed(x + 1, y); if (y > 0) seed(x, y - 1); if (y < H - 1) seed(x, y + 1);
}

// Distance (in px, up to FEATHER + SEAL) from the filled background, to recover the light halo the seal left behind.
const LIMIT = FEATHER + SEAL;
const dist = new Uint8Array(W * H).fill(255);
let frontier = [];
for (let i = 0; i < W * H; i++) if (bg[i]) { dist[i] = 0; frontier.push(i); }
for (let d = 1; d <= LIMIT; d++) {
  const next = [];
  for (const i of frontier) {
    const x = i % W, y = (i / W) | 0;
    for (const [nx, ny] of [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]]) {
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const j = idx(nx, ny);
      if (dist[j] === 255) { dist[j] = d; next.push(j); }
    }
  }
  frontier = next;
}

// Alpha: background is clear; near the edge, light pixels fade out by lightness; the interior is opaque.
const rgba = Buffer.alloc(W * H * 4);
for (let i = 0; i < W * H; i++) {
  const lum = data[i];
  let a = 255;
  if (bg[i]) a = 0;
  else if (dist[i] <= LIMIT) {
    const ink = Math.min(1, Math.max(0, (BG_MIN + 18 - lum) / (BG_MIN + 18 - LINE_MAX))); // 0 = paper, 1 = line
    a = Math.round(255 * ink);
  }
  // Edge pixels take the line colour so antialiasing composites dark, not white, over green.
  const v = dist[i] <= LIMIT && !bg[i] ? Math.min(lum, 40) : lum;
  rgba[i * 4] = rgba[i * 4 + 1] = rgba[i * 4 + 2] = v;
  rgba[i * 4 + 3] = a;
}

await sharp(rgba, { raw: { width: W, height: H, channels: 4 } })
  .trim({ threshold: 0 })
  .resize({ width: 900, withoutEnlargement: true })
  .webp({ quality: 86, alphaQuality: 90, effort: 6 })
  .toFile(OUT);
const meta = await sharp(OUT).metadata();
console.log(`Wrote ${OUT} (${meta.width}×${meta.height})`);
