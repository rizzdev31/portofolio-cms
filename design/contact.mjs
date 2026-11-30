// Buat contact-sheet (grid thumbnail) dari gambar hasil ekstraksi,
// dikelompokkan per halaman, dengan label index supaya mudah dikenali.
import sharp from "sharp";
import { readdirSync, mkdirSync } from "node:fs";
import { join } from "node:path";

sharp.cache(false);
const dir = process.cwd();
const exDir = join(dir, "extracted");
const outDir = join(dir, "contact");
mkdirSync(outDir, { recursive: true });

const files = readdirSync(exDir).filter((f) => /\.(png|jpg)$/i.test(f));
const pages = {};
for (const f of files) {
  const page = f.split("_")[0];
  (pages[page] ??= []).push(f);
}

const CELL = 240;
const COLS = 4;
const PAD = 6;
const LABEL = 22;

for (const [page, list] of Object.entries(pages)) {
  list.sort();
  const rows = Math.ceil(list.length / COLS);
  const W = COLS * (CELL + PAD) + PAD;
  const H = rows * (CELL + LABEL + PAD) + PAD;
  const composites = [];
  for (let i = 0; i < list.length; i++) {
    const col = i % COLS;
    const row = Math.floor(i / COLS);
    const x = PAD + col * (CELL + PAD);
    const y = PAD + row * (CELL + LABEL + PAD);
    try {
      const thumb = await sharp(join(exDir, list[i]))
        .resize(CELL, CELL, { fit: "contain", background: "#f0f0f0" })
        .png()
        .toBuffer();
      composites.push({ input: thumb, top: y, left: x });
      const label = Buffer.from(
        `<svg width="${CELL}" height="${LABEL}"><rect width="100%" height="100%" fill="#021A54"/><text x="4" y="16" font-family="sans-serif" font-size="13" fill="white">${i + 1}: ${list[i].slice(0, 30)}</text></svg>`,
      );
      composites.push({ input: label, top: y + CELL, left: x });
    } catch (e) {
      console.log("skip", list[i], e.message);
    }
  }
  await sharp({
    create: { width: W, height: H, channels: 3, background: "#ffffff" },
  })
    .composite(composites)
    .jpeg({ quality: 70 })
    .toFile(join(outDir, `${page}.jpg`));
  console.log(`contact/${page}.jpg  (${list.length} imgs)`);
}
