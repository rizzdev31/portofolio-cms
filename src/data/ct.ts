/**
 * ============================================================================
 *  Konten halaman Portofolio Computational Thinking (hidden route).
 * ============================================================================
 *  CARA ISI PDF:
 *  Tempel ID FILE Google Drive ke `driveFileId` (yang di antara /d/ dan /view).
 *    contoh link: https://drive.google.com/file/d/1AbC...XyZ/view
 *    yang ditempel:                               └──── ini ────┘
 *  PENTING: set file Drive ke "Siapa saja yang punya link → Pelihat (Viewer)".
 *  Kosong ("") → kartu tampil "Belum tersedia". Judul "Dokumen N" boleh diganti.
 * ============================================================================
 */

export interface CtPdf {
  judul: string;
  driveFileId: string;
}
export interface CtTopik {
  id: string;
  label: string; // "Topik 1" / "UTS" / "UAS"
  judul: string;
  pdfs: CtPdf[];
}

/** 6 foto slide (disalin dari ct (1..6).jpg ke nama bersih). */
export const ctFoto: string[] = [1, 2, 3, 4, 5, 6].map((n) => `/assets/ct/ct-${n}.jpg`);

/** Video sampul (16:9 / 1920×1080). Taruh file di: public/assets/video/ct.mp4 */
export const ctVideo = "/assets/video/ct.mp4";

export const ctTopik: CtTopik[] = [
  // ── TOPIK 1 — 4 PDF ──────────────────────────────────────────────────────
  {
    id: "t1",
    label: "Topik 1",
    judul: "Pendalaman Pemahaman CT",
    pdfs: [
      { judul: "Lembar kerja 1 (individu)_ Pengenalan CT dalam kehidupan sehari-hari-Ayu Wulansari", driveFileId: "14a5I1yht-BX3Pz-nj0zj65p_MLMJ4qI0" },
      { judul: "Lembar kerja 2 CT - Kelompok 3 - Penyelesaian masalah penyusunan dokumen- Ayu Wulansari", driveFileId: "1BKJxtjdz_4IlIycir5rqZ0Pie9dSlojt" },
      { judul: "Lembar kerja 3 (kelompok)_ Umpan balik presentasi penyelesaian masalah penyusunan dokumen- Ayu Wulansari", driveFileId: "1aCtTpFKJ_iOsFs2OkiZjO1vWeXRzE_2A" },
      { judul: "Lembar kerja 4 (individu) refleksi pemahaman CT dan penerapannya-Ayu Wulansari", driveFileId: "1g0GNuVtWnmaIA_NB-ya9aOMPJPp1sDiE" },
    ],
  },
  // ── TOPIK 2 — 2 PDF ──────────────────────────────────────────────────────
  {
    id: "t2",
    label: "Topik 2",
    judul: "CT dalam Problem Solving Persoalan Sehari-hari",
    pdfs: [
      { judul: "2E.Refleksi dan TindakLanjut-Ayu Wulansari", driveFileId: "1K1QtpsljAsVtZ4RmJ8hb5Qa6uCwV2Ldv" },
      { judul: "Lembar kerja 5 (kelompok 3)_ Penerapan CT dalam menyelesaian persoalan kehidupan sehari-hari menggunakan soal Bebras (1)", driveFileId: "1SL7oOCOdFQOKFnaw9ScU29fi-MmZ4Wo3" },
    ],
  },
  // ── TOPIK 3 — 3 PDF ──────────────────────────────────────────────────────
  {
    id: "t3",
    label: "Topik 3",
    judul: "CT dalam Problem Solving pada Literasi dan Numerasi",
    pdfs: [
      { judul: "3.D.1.Lembar Kerja 6 (Kelompok 3)-Ayu Wulansari", driveFileId: "1Joki5vRIPTUCtUD60Q9jsfq_yPV5iBAJ" },
      { judul: "3.D.2.Lembar Kerja 7-Kelompok 3-Ayu Wulansari", driveFileId: "1dFf54aHBZUXFT3n9y3apv4U2rGdWRW2K" },
      { judul: "3E.Refleksi dan TindakLanjut-Ayu Wulansari", driveFileId: "1LsLwyN2RN11fyD8DU5erTF6cfdYGc1F_" },
    ],
  },
  // ── UTS — 1 PDF ──────────────────────────────────────────────────────────
  {
    id: "uts",
    label: "UTS",
    judul: "Ujian Tengah Semester",
    pdfs: [{ judul: "UTS Computational Thinking-Ayu Wulansari", driveFileId: "1U4V6UGrG-UL7YH-gHUmTBisQ_1YbFVnw" }],
  },
  // ── TOPIK 4 — 3 PDF ──────────────────────────────────────────────────────
  {
    id: "t4",
    label: "Topik 4",
    judul: "CT dalam Kurikulum",
    pdfs: [
      { judul: "Lembar Kerja 8-Ayu Wulansari", driveFileId: "1TpqozG8MbZLVBA4aMahhTw0kpeHPikXZ" },
      { judul: "Lembar Kerja 9-Ayu Wulansari", driveFileId: "1E6sB0r_S9hcYM_J0c5yA5_sHwJQ1TsqP" },
      { judul: "Lembar Kerja 10-Ayu Wulansari", driveFileId: "12MUfSPgESE_nbIR5agTFRn6TqnY-uwt8" },
    ],
  },
  // ── TOPIK 5 — 5 PDF ──────────────────────────────────────────────────────
  {
    id: "t5",
    label: "Topik 5",
    judul: "CT dan Projek",
    pdfs: [
      { judul: "5E.Refleksi dan TindakLanjut-Ayu Wulansari", driveFileId: "1fmx2NLgxJ6dePSLpZVN1UQtAbPYoURzt" },
      { judul: "Lembar Kerja 11 (Kelompok 3)-Ayu Wulansari", driveFileId: "1XI6bMJyXVMRwUtoR7tpRGsamEWA-Bcx-" },
      { judul: "Lembar Kerja 12 (Kelompok 3)-Ayu Wulansari", driveFileId: "1aQD1VxgCQ8Tlk8yr7Y56Tc6tXpcbrpmD" },
      { judul: "Lembar Kerja 13 (Kelompok 3)-Ayu Wulansari", driveFileId: "1VTqFpSK2pD-k4pKaH4xX9OY76nTAA-nS" },
      { judul: "Lembar Kerja 14 (Kelompok 3)-Ayu Wulansari", driveFileId: "10uKlPylWzQ4zHrzjPvnTWIEwzBp0DhXY" },
    ],
  },
  // ── TOPIK 6 — 5 PDF ──────────────────────────────────────────────────────
  {
    id: "t6",
    label: "Topik 6",
    judul: "Integrasi CT dalam Mata Pelajaran",
    pdfs: [
      { judul: "6E.Refleksi dan TindakLanjut-Ayu Wulansari", driveFileId: "1BghzprNsrfnQzWzqJRMfArXUbi6oEVsr" },
      { judul: "Lembar Kerja 15-Ayu Wulansari", driveFileId: "17KWAnDvdtWq8oHDMf_jTSir1h3Hpzrr4" },
      { judul: "Lembar Kerja 16 (Kelompok 3)-Ayu Wulansari", driveFileId: "1x-Irg52oIBH3e5Am2y-8iwMrBYsmHmzb" },
      { judul: "Lembar Kerja 17 (Kelompok 3)-Ayu Wulansari", driveFileId: "1T7NTE6yvHwW34n1nPFrrO4phv8iohK9J" },
      { judul: "Lembar Kerja 18 (Kelompok 3)-Ayu Wulansari", driveFileId: "1QTb4l3ux8y7oTtLEdRp5y15ZyYPYO8t2" },
    ],
  },
  // ── UAS — 1 PDF ──────────────────────────────────────────────────────────
  {
    id: "uas",
    label: "UAS",
    judul: "Ujian Akhir Semester",
    pdfs: [{ judul: "UAS-CT-AYU WULANSARI", driveFileId: "1EXRYqNhZDJttufdcxBkzteg0gx1BEX2X" }],
  },
];
