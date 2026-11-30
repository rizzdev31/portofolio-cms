// Dokumen mata kuliah Seminar PPG — nama berkas diambil langsung dari Google Drive.
// Preview & buka pakai Google Drive viewer (universal: PDF, DOCX, JPG).

export type DriveDoc = { nama: string; id: string };

export type DokumenHalaman = {
  slug: string;
  kode: string;
  judul: string;
  navLabel: string;
  deskripsi: string;
  files: DriveDoc[];
  dokumentasi: DriveDoc[];
};

export const DOKUMEN_HALAMAN: DokumenHalaman[] = [
  {
    slug: "cm",
    kode: "CM",
    judul: "Classroom Management",
    navLabel: "Classroom Management (CM)",
    deskripsi:
      "Kumpulan Lembar Kerja mata kuliah Classroom Management — strategi pengelolaan kelas yang hangat, tertib, dan berpihak pada murid.",
    files: [
      { nama: "LK.4.6-CM-Ayu Wulansari.pdf", id: "1MEipqHV-21UjXRwAwwAKriT6ZYuubgeN" },
      { nama: "LK.4.4.1-CM-Ayu Wulansari.pdf", id: "1S1KRE4TSoP5nsdviZS3cFop5iaaZ2IBK" },
      { nama: "LK.4.3.1-CM-Ayu Wulansari.pdf", id: "18qA6PD_2NAoR0Fa731NxcSA8aiOhMHmT" },
      { nama: "LK.4.2.1-CM-Ayu Wulansari.pdf", id: "1q6gwpPBx1pGU3eHxzqLLymPZwQnn-XmN" },
      { nama: "LK.4.1.3-CM-Ayu Wulansari.pdf", id: "1gyX5vD5GTzN1dUDaFItlwuLp3sVtNZQP" },
      { nama: "LK.4.1.2-CM-Ayu Wulansari.pdf", id: "1X5w5GDyrey13l-NzTe5_DZw3yj6ZRTuz" },
      { nama: "LK.4.1.1-CM-Ayu Wulansari.pdf", id: "1lfJ--aQORGYe804O-08VM8-WkcV0_CWO" },
      { nama: "LK.3.1.1-CM-Ayu Wulansari.pdf", id: "1M11nxaHrBjcBVuD0ll93hgPEz8QFUitj" },
      { nama: "LK.3.2.1-CM-Ayu Wulansari.pdf", id: "1sJ6LGpURdNSy4ZDOdpNueaSdBS36x7-t" },
      { nama: "LK.3.3-CM-Ayu Wulansari.pdf", id: "1EYlMBIFs6fnLF-loJVXduDR4cHc_vEOY" },
      { nama: "LK2.4.1-CM-Ayu Wulansari.pdf", id: "1Lb8IM8_aFRr7VVoCa9O648fRbMur4uJf" },
      { nama: "LK2.1.1-CM-Ayu Wulansari.pdf", id: "1LjYF8YLtoINDuXMJ_2rstHEhhryEe5e9" },
      { nama: "LK1.5-CM-Ayu Wulansari.pdf", id: "1n99y2dLY8WuFZSK4XWiFOBb8irTNH27E" },
      { nama: "LK1.3-CM-Ayu Wulansari.docx", id: "11jMhc2wu1bN18RnRb29UJGu9ltHEwyvL" },
      { nama: "LK 1.4-CM-Ayu Wulansari.pdf", id: "1RHLDxXyQoKIpR6RZodhngYUHaXh9NkWN" },
    ],
    dokumentasi: [
      { nama: "Dokumentasi 1", id: "1eOTg6r1WtaD0KWgXz1TIK5O0Vw73UiD4" },
      { nama: "Dokumentasi 2", id: "1sjCFBbEX16C4wW4ijImuyOh9fHInU67x" },
      { nama: "Dokumentasi 3", id: "1dd7Mx8VcktiNNpLXnNd0RmYDG7EdrWzK" },
    ],
  },
  {
    slug: "pk",
    kode: "PK",
    judul: "Proyek Kepemimpinan",
    navLabel: "Proyek Kepemimpinan (PK)",
    deskripsi:
      "Berkas mata kuliah Proyek Kepemimpinan — perencanaan, kolaborasi, dan refleksi kepemimpinan dalam proyek nyata.",
    files: [
      { nama: "LK 1.11 Jurnal Refleksi PK-Ayu Wulansari.docx", id: "1_m7soWm-8HlJOssysPDBm4DKuDKmW2EN" },
      { nama: "SMART Goals-Ayu Wulansari.docx", id: "1fIHHWCUHrGO3-_Vy1jigk_ELYlKn8nEo" },
      { nama: "Tabel Pemetaan Tugas dan Tanggung Jawab-Ayu Wulansari.pdf", id: "1rqHmBCQUvzlXU-pDDSB_sYaF5NJz0K06" },
      { nama: "LK 1-PK-Ayu Wulansari.docx", id: "1xPEY6qyX0LsSYxZ-KZMD5nMR2Tv2n45g" },
      { nama: "LK 1.1 VTR_See Think Wonder-Ayu Wulansari.docx", id: "1PAcRORojD_tW5jLCuEFv_Tlo9IU5sXNa" },
      { nama: "Tugas 2.1 Individu-Ayu Wulansari.docx", id: "1KFA7UTiDxgld-UBw-221mwAs9c6J21sO" },
    ],
    dokumentasi: [],
  },
  {
    slug: "pse",
    kode: "PSE",
    judul: "Pembelajaran Sosial Emosional",
    navLabel: "Pembelajaran Sosial Emosional (PSE)",
    deskripsi:
      "Berkas mata kuliah Pembelajaran Sosial Emosional — penerapan kerangka CASEL dan experiential learning di sekolah.",
    files: [
      { nama: "3.A. Experiential Learning di Sekolah-Ayu Wulansari.pdf", id: "16ptad06C4kqBYH2NTIdLio4s-aFFcOka" },
      { nama: "3.B. Penerapan Experiential Learning di Sekolah.docx", id: "1odrQmqhIwIjVvj2JJY7zQQUoBh-YAC0-" },
      { nama: "1.E. Penerapan dan Evaluasi-Ayu Wulansari.pdf", id: "1qiPhAzeE9sc-jX4QOff-o59GXUb4o5ch" },
      { nama: "1D. Analisis Sintesis RPM PSE-Ayu Wulansari.docx", id: "1jBaP39BoYn9yOrhj2ZMcNT9t1aBy_dqB" },
      { nama: "2E. Evaluasi (Rev)-Ayu Wulansari.pdf", id: "1qnKYaqOuz3croLITTJgWg8HAuiAq-bQ0" },
      { nama: "Pertanyaan Pemahaman (Rev)-Ayu Wulansari.pdf", id: "1wDE9C6dXymz2HRmjdcUJRIJfEBJ6rseV" },
      { nama: "LK 2.2 Analisis Kasus-Aulia & Ayu.docx", id: "1Cv6pydfg_mM4goDalqffPSZVgWs5-jHj" },
      { nama: "Lembar Kerja 2.1 (Rev)-Ayu Wulansari.docx", id: "1ZvimTLcmy_th38ADagLwxFCpDhJ2fEEJ" },
      { nama: "LK 1.C. Studi Kasus Terpadu-Ayu Wulansari.docx", id: "1XAIs9qbaWCFVZ7h7gkestS4Cyrgfhc-u" },
      { nama: "LK 1.B. Komponen PSE Kerangka CASEL-Ayu Wulansari.pdf", id: "1LHR7kwbcYWWCrdRr9pJAIyu53qnOwL7R" },
      { nama: "1C. Studi Kasus Terpadu (Rev).pdf", id: "1TwGOeKmreo5aCsNTCddqYOXYL6DM7j51" },
      { nama: "1B. Komponen PSE Kerangka CASEL (Rev).pdf", id: "1j2hzVn3AdEkxQHo38GjSGNt3DS15bede" },
      { nama: "1A. Eksplorasi Masalah PSE (Rev).pdf", id: "1R8UHh673mNMtovAVlAelI-1dJETf8Mgz" },
    ],
    dokumentasi: [
      { nama: "Dokumentasi 1", id: "1p7SlqbcqRr-VoSe9cv_XSiOJg7vcZS--" },
      { nama: "Dokumentasi 2", id: "18rojwMgZAmPV8cvjGV6Pjg8RtkFC1Vxx" },
    ],
  },
  {
    slug: "pmal",
    kode: "PMAL",
    judul: "Pembelajaran Mendalam dan Analisis Lanjutan",
    navLabel: "Pembelajaran Mendalam dan Analisis Lanjutan (PMAL)",
    deskripsi:
      "Berkas mata kuliah Pembelajaran Mendalam dan Analisis Lanjutan — rancangan pembelajaran TaRL, CRT, dan kerangka DUP yang inklusif.",
    files: [
      { nama: "RTL-MT TaRL-Ayu Wulansari.docx", id: "1lhJzOscKunUaLLL6Vkmt-xvj7HJ5jICa" },
      { nama: "RPM CRT-Kelompok Aulia, Ayu, Amanda.docx", id: "1wMeWHWXwuUo1ABWLsq6C2OglNgv5Fflh" },
      { nama: "RPM CRT-Kelompok Aulia, Ayu, Amanda.pdf", id: "1Ua0HfRD81K6e1_QMLVZ5JYowgTzI4k-9" },
      { nama: "RPP TaRL-Kelompok Aulia, Ayu, Amanda.pdf", id: "1tdlrtEejef2vlHHdCMwumitDHUGN5fb0" },
      { nama: "Praktik Reflektif Pembelajaran Inklusif-Ayu Wulansari.docx", id: "19xjQ-yk7NmEFc4WHXBt9e-avbHdudVcQ" },
      { nama: "LK 2.1 Microteaching DUP-Ayu Wulansari.pdf", id: "1yPhrRhgxfij8XslBmkLOgDfm1BQyINxO" },
      { nama: "LK 2.1 Microteaching DUP-Ayu Wulansari.docx", id: "12Xysto8-D6Tt7wh5Q2XlxCs0fj6Qvf2K" },
      { nama: "Pembelajaran Inklusif & Bermakna lewat Kerangka DUP.pdf", id: "1w9plKnrf2JeYwPWdiUVDKfZa7MVMndtJ" },
    ],
    dokumentasi: [
      { nama: "Dokumentasi 1", id: "1ekge4SW-494Dya37XgsA86pOLXec2h3F" },
      { nama: "Dokumentasi 2", id: "1tQonnzI8WRlNUgqUE-4MzhEUSQC6ni2M" },
      { nama: "Dokumentasi 3", id: "1sU-y7ShBIQC-bmnCumTbJXoyD48TUBiI" },
    ],
  },
];

export const getHalaman = (slug: string) => DOKUMEN_HALAMAN.find((h) => h.slug === slug);
