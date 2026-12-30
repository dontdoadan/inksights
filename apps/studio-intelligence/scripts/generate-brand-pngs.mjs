// Brand PNGs (OG image + favicons) for social platforms and browsers
// that do not render SVG. Generated at build time (prebuild) from the
// direction C SVG artwork in public/, using sharp (already a
// dependency of this app), because the GitHub connector used for this
// repo only writes UTF-8 text files, so PNG binaries cannot be
// committed directly through it. The website generates the same assets
// in scripts/generate-brand-pngs.mjs at the repo root.
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const appRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = join(appRoot, "public");
const navy = "#0D213C";

async function render(svgPath, outPath, size, flatten = false) {
  mkdirSync(dirname(outPath), { recursive: true });
  let image = sharp(svgPath, { density: 288 }).resize(size.width, size.height);
  if (flatten) image = image.flatten({ background: navy });
  await image.png().toFile(outPath);
}

const ogSvg = join(publicDir, "brand", "og-logo.svg");
const iconSvg = join(publicDir, "apple-touch-icon.svg");

await render(ogSvg, join(publicDir, "brand", "og-logo.png"), {
  width: 1200,
  height: 630,
});
for (const size of [512, 192]) {
  await render(iconSvg, join(publicDir, `icon-${size}.png`), {
    width: size,
    height: size,
  });
}
for (const size of [32, 16]) {
  await render(iconSvg, join(publicDir, `favicon-${size}.png`), {
    width: size,
    height: size,
  });
}
// Opaque: iOS applies its own mask to apple-touch icons.
await render(
  iconSvg,
  join(publicDir, "apple-touch-icon.png"),
  { width: 180, height: 180 },
  true,
);
console.log("Generated 6 brand PNGs.");
