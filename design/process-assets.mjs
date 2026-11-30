// Proses & salin asset terpilih dari extracted/ → ../public/assets/ dengan
// nama bersih + optimasi ukuran (resize + kompres) untuk web.
import sharp from "sharp";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

sharp.cache(false);
const ex = join(process.cwd(), "extracted");
const out = join(process.cwd(), "..", "public", "assets");

// [sumber, tujuan-relatif, lebarMaks, jenis]
// jenis: "png" (pertahankan transparansi/logo/cutout) | "jpg" (foto)
const MAP = [
  // Logos
  ["Dashboard_12_29f1416f.png", "logos/ppg.png", 360, "png"],
  ["Dashboard_13_2f06aa69.png", "logos/kemendikbud.png", 360, "png"],
  ["Dashboard_14_f3f3d78f.png", "logos/tutwuri.png", 360, "png"],
  ["Dashboard_06_486e70b0.png", "logos/ukwms.png", 420, "png"],
  ["Dashboard_09_9f6db627.png", "logos/smpn18.png", 300, "png"],
  ["Dashboard_04_48102887.png", "logos/gmaps.png", 160, "png"],
  ["Profil-Mahasiswa_08_bd467592.png", "logos/unesa.png", 360, "png"],
  ["Profil-Mahasiswa_09_16902ce9.png", "logos/sdn-sumorame.png", 300, "png"],
  ["Profil-Mahasiswa_10_5c87f93c.png", "logos/smp3candi.png", 300, "png"],
  ["Profil-Mahasiswa_11_9155c3e5.png", "logos/man-sidoarjo.png", 300, "png"],
  ["Artefak_06_10e58523.png", "logos/tiktok.png", 120, "png"],

  // Ayu portrait cutouts (transparan)
  ["Dashboard_02_d300c252.png", "profil/ayu-cheek.png", 700, "png"],
  ["Dashboard_10_61bf419c.png", "profil/ayu-wisuda.png", 700, "png"],
  ["Profil-Mahasiswa_02_c101b307.png", "profil/ayu-handsup.png", 700, "png"],
  ["Profil-Mahasiswa_05_d3ef97a2.png", "profil/ayu-kebaya.png", 700, "png"],
  ["Profil-Mahasiswa_06_e3d20317.jpg", "profil/ayu-graduation.jpg", 800, "jpg"],
  ["Artefak_05_a5bd5fbb.png", "profil/ayu-footer.png", 700, "png"],
  ["Model-Guru_03_0ab3adab.png", "profil/ayu-cheek2.png", 700, "png"],
  ["Model-Guru_04_6ab988f3.png", "profil/ayu-flowers.png", 700, "png"],
  ["Model-Guru_05_a898c3cd.png", "profil/ayu-headshot.png", 600, "png"],
  ["Model-Guru_06_ded69fd8.png", "profil/ayu-walking.png", 700, "png"],
  ["Model-Guru_07_932c0ffe.png", "profil/ayu-sunglasses.png", 700, "png"],

  // Dekorasi
  ["Dashboard_19_377c77e0.png", "decor/hibiscus.png", 700, "png"],
  ["Artefak_01_15d9e7d1.png", "decor/banana-leaf.png", 700, "png"],
  ["Profil-Mahasiswa_01_29de302c.png", "decor/typewriter.png", 500, "png"],

  // Dashboard: lokasi + PPL group photos
  ["Dashboard_05_20f1ee0b.png", "dashboard/lptk-gate.jpg", 900, "jpg"],
  ["Dashboard_08_125c7a31.png", "dashboard/smpn18-building.jpg", 900, "jpg"],
  ["Dashboard_17_2c72e254.png", "dashboard/ppl-1.jpg", 1000, "jpg"],
  ["Dashboard_18_af248a27.png", "dashboard/ppl-2.jpg", 1000, "jpg"],
  ["Dashboard_20_08f7cf20.png", "dashboard/ppl-3.jpg", 1000, "jpg"],
  ["Dashboard_21_c892740e.png", "dashboard/ppl-4.jpg", 1000, "jpg"],
  ["Dashboard_22_8ca6defd.jpg", "dashboard/ppl-5.jpg", 1000, "jpg"],
  ["Dashboard_23_39a83ba9.png", "dashboard/ppl-6.jpg", 1000, "jpg"],

  // Dokumentasi
  ["Dokumentasi_01_7e4ded8b.jpg", "dokumentasi/doc-1.jpg", 900, "jpg"],
  ["Dokumentasi_02_b30f4047.png", "dokumentasi/doc-2.jpg", 900, "jpg"],
  ["Dokumentasi_03_ee903cb0.jpg", "dokumentasi/doc-3.jpg", 900, "jpg"],
  ["Dokumentasi_04_adf5c33a.jpg", "dokumentasi/doc-4.jpg", 900, "jpg"],
  ["Dokumentasi_05_63cc8ddb.jpg", "dokumentasi/doc-5.jpg", 900, "jpg"],
  ["Dokumentasi_06_c91a3056.jpg", "dokumentasi/doc-6.jpg", 900, "jpg"],
  ["Dokumentasi_07_c3cc1bcf.jpg", "dokumentasi/doc-7.jpg", 900, "jpg"],
  ["Dokumentasi_08_84f338b0.jpg", "dokumentasi/doc-8.jpg", 900, "jpg"],
  ["Dokumentasi_09_b15fdeb7.jpg", "dokumentasi/doc-9.jpg", 900, "jpg"],
  ["Dokumentasi_10_5fcde753.jpg", "dokumentasi/doc-10.jpg", 900, "jpg"],

  // Lampiran (galeri kelas + cover teks pidato)
  ["Lampiran_02_c0357459.jpg", "lampiran/class-1.jpg", 900, "jpg"],
  ["Lampiran_07_3b9dd010.jpg", "lampiran/class-2.jpg", 900, "jpg"],
  ["Lampiran_08_cfc628a5.jpg", "lampiran/class-3.jpg", 900, "jpg"],
  ["Lampiran_09_e6cd7d30.jpg", "lampiran/class-4.jpg", 900, "jpg"],
  ["Lampiran_10_061dcc96.jpg", "lampiran/class-5.jpg", 900, "jpg"],
  ["Lampiran_11_021c8dce.png", "lampiran/teks-pidato.jpg", 900, "jpg"],

  // Daerah (Sidoarjo) — banner siap pakai
  ["Profil-Mahasiswa_12_8ee2ffef.png", "daerah/monument.png", 600, "png"],
  ["Profil-Mahasiswa_14_b8746d01.png", "daerah/udang-bandeng.jpg", 1000, "jpg"],
  ["Profil-Mahasiswa_15_863488e4.png", "daerah/lontong-kupang.jpg", 1000, "jpg"],
  ["Profil-Mahasiswa_16_236a5f97.png", "daerah/lumpur-lapindo.jpg", 1000, "jpg"],
  ["Profil-Mahasiswa_17_7e2889b2.png", "daerah/alun-alun.jpg", 1000, "jpg"],

  // Artefak / Model Guru classroom
  ["Artefak_02_3ab91026.jpg", "artefak/class-1.jpg", 900, "jpg"],
  ["Artefak_03_d02573f0.jpg", "artefak/meeting.jpg", 900, "jpg"],
  ["Artefak_04_a1a7ddea.jpg", "artefak/class-2.jpg", 900, "jpg"],
  ["Model-Guru_01_c2c9cea1.jpg", "model-guru/orientasi.jpg", 900, "jpg"],
  ["Model-Guru_02_0302cec1.jpg", "model-guru/class.jpg", 900, "jpg"],
];

const dirs = new Set(MAP.map((m) => m[1].split("/")[0]));
for (const d of dirs) mkdirSync(join(out, d), { recursive: true });

let ok = 0;
for (const [src, dst, w, kind] of MAP) {
  try {
    let p = sharp(join(ex, src)).resize({ width: w, withoutEnlargement: true });
    if (kind === "jpg") p = p.flatten({ background: "#ffffff" }).jpeg({ quality: 82 });
    else p = p.png({ compressionLevel: 9, quality: 90 });
    await p.toFile(join(out, dst));
    ok++;
  } catch (e) {
    console.log("FAIL", src, "->", dst, ":", e.message);
  }
}
console.log(`Processed ${ok}/${MAP.length} assets → public/assets/`);
