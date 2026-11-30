// Render crop resolusi tinggi dari region tertentu SVG untuk kalibrasi proporsi.
import sharp from "sharp";
import { readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

sharp.cache(false);
sharp.concurrency(1);
const dir = process.cwd();
const out = join(dir, "crop");
mkdirSync(out, { recursive: true });

// [file, label, width-render, [top,height] dalam koordinat setelah render]
const JOBS = [
  ["Dashboard.svg", "dash-hero", 1100, [0, 1300]],
  ["Dashboard.svg", "dash-intro", 1100, [1280, 760]],
  ["Dashboard.svg", "dash-footer", 1100, [4480, 800]],
  ["Profil Mahasiswa.svg", "profil-hero", 1100, [0, 1200]],
  ["Model Guru.svg", "mg-hero", 1100, [0, 1100]],
];

for (const [file, label, w, [top, h]] of JOBS) {
  try {
    const buf = readFileSync(join(dir, file));
    const base = sharp(buf, { density: 96, limitInputPixels: false, unlimited: true }).resize({ width: w });
    const meta = await base.toBuffer({ resolveWithObject: true });
    const img = sharp(meta.data);
    const m = await img.metadata();
    const realTop = Math.min(top, m.height - 1);
    const realH = Math.min(h, m.height - realTop);
    await sharp(meta.data)
      .extract({ left: 0, top: realTop, width: w, height: realH })
      .jpeg({ quality: 80 })
      .toFile(join(out, `${label}.jpg`));
    console.log(`crop/${label}.jpg  full=${m.width}x${m.height}`);
  } catch (e) {
    console.log("FAIL", label, e.message);
  }
}
