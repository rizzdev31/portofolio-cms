// Ekstrak semua gambar base64 yang tertanam di file SVG desain.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { join, basename } from "node:path";

const dir = process.cwd();
const outDir = join(dir, "extracted");
mkdirSync(outDir, { recursive: true });

const svgs = readdirSync(dir).filter((f) => f.toLowerCase().endsWith(".svg"));
const re = /data:image\/(png|jpeg|jpg);base64,([A-Za-z0-9+/=]+)/g;

const seen = new Map(); // hash -> filename (dedupe identik antar halaman)
const manifest = [];

for (const svg of svgs) {
  const page = basename(svg, ".svg").replace(/\s+/g, "-");
  const data = readFileSync(join(dir, svg), "utf8");
  let m;
  let i = 0;
  while ((m = re.exec(data)) !== null) {
    const ext = m[1] === "jpeg" ? "jpg" : m[1];
    const buf = Buffer.from(m[2], "base64");
    const hash = createHash("md5").update(buf).digest("hex").slice(0, 8);
    i++;
    if (seen.has(hash)) {
      manifest.push({ page, idx: i, bytes: buf.length, dup: seen.get(hash) });
      continue;
    }
    const name = `${page}_${String(i).padStart(2, "0")}_${hash}.${ext}`;
    writeFileSync(join(outDir, name), buf);
    seen.set(hash, name);
    manifest.push({ page, idx: i, bytes: buf.length, file: name });
  }
}

manifest.sort((a, b) => (b.bytes || 0) - (a.bytes || 0));
console.log("Total refs:", manifest.length, "| unique files:", seen.size);
console.log("\nLargest unique images (kemungkinan foto asli):");
for (const e of manifest.filter((x) => x.file).slice(0, 40)) {
  console.log(`${(e.bytes / 1024).toFixed(0).padStart(6)} KB  ${e.file}`);
}
