// Render full-page SVG → PNG (downscaled) supaya bisa dilihat layoutnya.
import sharp from "sharp";
import { readFileSync, readdirSync, mkdirSync } from "node:fs";
import { join, basename } from "node:path";

sharp.cache(false);
sharp.concurrency(1);

const dir = process.cwd();
const outDir = join(dir, "render");
mkdirSync(outDir, { recursive: true });

const only = process.argv[2]; // optional: render satu file saja
const svgs = readdirSync(dir)
  .filter((f) => f.toLowerCase().endsWith(".svg"))
  .filter((f) => !only || f.toLowerCase().includes(only.toLowerCase()));

const TARGET_W = 720; // lebar output

for (const svg of svgs) {
  const name = basename(svg, ".svg").replace(/\s+/g, "-");
  try {
    const buf = readFileSync(join(dir, svg));
    // density rendah agar muat di memori; kita resize ke lebar target
    const img = sharp(buf, { density: 72, limitInputPixels: false, unlimited: true });
    const meta = await img.metadata();
    await img
      .resize({ width: TARGET_W })
      .flatten({ background: "#ffffff" })
      .jpeg({ quality: 72 })
      .toFile(join(outDir, `${name}.jpg`));
    console.log(`OK  ${name}  (src ${meta.width}x${meta.height})`);
  } catch (e) {
    console.log(`FAIL ${name}: ${e.message}`);
  }
}
