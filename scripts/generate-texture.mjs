// Generates a tileable stand-in grain texture in the portfolio's forest green.
// Replace public/textures/green-grain.webp with the supplied texture when available.
import sharp from "sharp";

const SIZE = 512;
const BASE = [0x27, 0x3f, 0x30];

// Seeded PRNG so the texture is reproducible.
let seed = 20221;
const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);

// Low-frequency mottling: sum of wrapped value-noise octaves (tileable).
function valueNoise(cells) {
  const grid = Array.from({ length: cells * cells }, rand);
  const at = (x, y) => grid[((y % cells) + cells) % cells * cells + (((x % cells) + cells) % cells)];
  const smooth = (t) => t * t * (3 - 2 * t);
  return (px, py) => {
    const fx = (px / SIZE) * cells, fy = (py / SIZE) * cells;
    const x0 = Math.floor(fx), y0 = Math.floor(fy);
    const tx = smooth(fx - x0), ty = smooth(fy - y0);
    const a = at(x0, y0), b = at(x0 + 1, y0), c = at(x0, y0 + 1), d = at(x0 + 1, y0 + 1);
    return (a + (b - a) * tx) + ((c + (d - c) * tx) - (a + (b - a) * tx)) * ty;
  };
}
const octaves = [valueNoise(4), valueNoise(8), valueNoise(16), valueNoise(32)];
const weights = [0.4, 0.3, 0.2, 0.1];

const buf = Buffer.alloc(SIZE * SIZE * 3);
for (let y = 0; y < SIZE; y++) {
  for (let x = 0; x < SIZE; x++) {
    let mottle = 0;
    octaves.forEach((n, i) => (mottle += n(x, y) * weights[i]));
    const grain = rand() - 0.5;
    const shift = (mottle - 0.5) * 16 + grain * 18;
    const i = (y * SIZE + x) * 3;
    for (let c = 0; c < 3; c++) buf[i + c] = Math.max(0, Math.min(255, Math.round(BASE[c] + shift)));
  }
}

await sharp(buf, { raw: { width: SIZE, height: SIZE, channels: 3 } })
  .webp({ quality: 72, effort: 6 })
  .toFile("public/textures/green-grain.webp");
console.log("Wrote public/textures/green-grain.webp");
