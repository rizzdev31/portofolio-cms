/**
 * Bagian 2 — PPL 2 (Praktik Pengalaman Lapangan) di SMP Negeri 18 Surabaya.
 * File PDF di-embed dari Google Drive (driveId). Analisis verbatim dari docx.
 */
import { fotoNonMengajar } from "./ppl2-fotos";

export interface Ppl2File {
  judul: string;
  driveId: string;
  folder?: boolean;
}
export interface AnalisisSection {
  heading: string;
  teks: string;
  youtubeId?: string;
}
export interface Ppl2Halaman {
  slug: string;
  tipe: "artefak" | "analisis" | "penilaian" | "foto";
  judul: string;
  subjudul?: string;
  files?: Ppl2File[];
  penilaian?: Ppl2File;
  analisis?: AnalisisSection[];
  kegiatan?: { judul: string; teks: string }[];
  fotos?: { src: string; judul: string }[];
}
export interface Ppl2Siklus {
  slug: string;
  label: string;
  halaman: Ppl2Halaman[];
}

export const ppl2Beranda = {
  judul: "PPL 2",
  subjudul: "Praktik Pengalaman Lapangan di SMP Negeri 18 Surabaya",
  video: "/assets/video/ppl2.mp4", // sampul 1920×1080 (kosong → placeholder)
  tentang: [
    "PPL 2 merupakan tahap lanjutan Praktik Pengalaman Lapangan dalam Program Pendidikan Profesi Guru, tempat mahasiswa menerapkan secara utuh keterampilan merancang, melaksanakan, dan merefleksikan pembelajaran di sekolah mitra.",
    "Melalui beberapa siklus mengajar — mulai dari PPLT hingga PPLM — serta berbagai kegiatan non-mengajar, saya belajar menjadi pendidik yang reflektif, kolaboratif, dan terus bertumbuh bersama murid.",
  ],
  lokasi: {
    nama: "SMP Negeri 18 Surabaya",
    alamat: "Jl. Padmosusastro No.51, Sawunggaling, Kec. Wonokromo, Surabaya, Jawa Timur 60243",
  },
};

// Template judul halaman tiap siklus
const H = {
  artefak: "Artefak Pembelajaran",
  analisis: "Analisis Artefak",
  penilaian: "Penilaian Guru Pamong",
};

export const ppl2Siklus: Ppl2Siklus[] = [
  // ══════════════ SIKLUS PPLT ══════════════
  {
    slug: "pplt",
    label: "Siklus PPLT",
    halaman: [
      {
        slug: "artefak",
        tipe: "artefak",
        judul: H.artefak,
        subjudul: "Siklus PPLT",
        files: [
          { judul: "Hasil Karya 1", driveId: "13VnxMtugbZgi3L-O6MGASsaHMen9T5bY" },
          { judul: "Hasil Karya 2", driveId: "1BiHy2Yp8V8jTcq_zawr4qv21AC6SvWzt" },
          { judul: "Modul Siklus PPLT", driveId: "1ZF9_5KXpPsnrBnKu5ZQWMj8PzeyvzuYJ" },
          { judul: "PPT Siklus PPLT", driveId: "1n3JVuRchjMD70uIVtk_3smKJSI-RLHui" },
        ],
      },
      {
        slug: "analisis",
        tipe: "analisis",
        judul: H.analisis,
        subjudul: "LK 3 — Siklus PPLT",
        analisis: [
          { heading: "Analisis Perencanaan Pembelajaran", teks: "Pembelajaran teks deskripsi kelas IX dirancang dalam dua pertemuan, yaitu menganalisis kohesi dan koherensi serta menulis teks deskripsi berdasarkan gambar menggunakan model Cooperative Learning. Kegiatan dilengkapi integrasi pembelajaran sosial emosional melalui emoji kabar, observasi sikap, dan refleksi. Namun, jumlah kelompok, rumusan tujuan, dan alokasi waktu perlu diselaraskan agar pembelajaran lebih terarah dan efektif." },
          { heading: "Analisis Materi Pembelajaran", teks: "Materi meliputi kohesi, koherensi, struktur teks deskripsi, langkah menulis, dan contoh teks yang dekat dengan kehidupan murid. Namun, penjelasan repetisi, sinonim, hiponim, dan konjungsi antarkalimat belum sepenuhnya tepat, sedangkan kata sifat dan kalimat perincian belum dibahas. Materi perlu dilengkapi dan diselaraskan dengan LKPD serta rubrik penilaian." },
          { heading: "Analisis Media Pembelajaran", teks: "Media yang digunakan meliputi PPT, foto Pantai Kenjeran, LKPD bergambar, roda putar nomor acak, dan timer daring. Media ini mendukung pembelajaran yang menarik dan mendorong partisipasi murid. Perbaikan perlu dilakukan dengan memperjelas tampilan slide, memperbanyak ruang menulis pada LKPD, serta menyediakan kartu nomor sebagai alternatif jika jaringan internet terganggu." },
          { heading: "Analisis Instrumen Penilaian", teks: "Penilaian mencakup tanya jawab awal, observasi sikap, rubrik LKPD, kuis individu, dan rubrik produk tulisan, disertai remedial serta pengayaan. Rubrik sudah dilengkapi deskriptor skor 1–4, tetapi penilaian individu dan kelompok perlu diperjelas. Selain itu, soal kuis perlu ditingkatkan agar tidak hanya mengukur kemampuan mengidentifikasi, tetapi juga menganalisis sesuai tujuan pembelajaran." },
          { heading: "Analisis Video Pembelajaran", youtubeId: "aWaWYEBp85E", teks: "Video pembelajaran menunjukkan kegiatan kooperatif melalui apersepsi foto Pantai Kenjeran, diskusi kelompok, pendampingan guru, dan refleksi menggunakan emoji. Murid terlihat aktif dan antusias dalam mengikuti pembelajaran. Namun, pengelolaan waktu saat transisi dan pemerataan partisipasi kelompok masih perlu ditingkatkan. Perbaikan selanjutnya difokuskan pada pengaturan waktu dan variasi pertanyaan pemantik agar semua murid terlibat aktif." },
        ],
      },
      {
        slug: "penilaian",
        tipe: "penilaian",
        judul: H.penilaian,
        subjudul: "Siklus PPLT",
        penilaian: { judul: "Penilaian Guru Pamong — Siklus PPLT", driveId: "1_hm3N-Zs8CqxajJxYrCl50TWyFfKsLXy" },
      },
    ],
  },

  // ══════════════ SIKLUS 1 PPLM ══════════════
  {
    slug: "pplm-1",
    label: "Siklus 1 PPLM",
    halaman: [
      {
        slug: "artefak",
        tipe: "artefak",
        judul: H.artefak,
        subjudul: "Siklus 1 PPLM",
        files: [
          { judul: "Hasil Karya 1", driveId: "1SiVf4G4hitSa0jEbR4hwMD3vPRazl00E" },
          { judul: "Hasil Karya 2", driveId: "1mIibtid9aDDJ-5Ly9qEn8nKIVV8DBcrn" },
          { judul: "Modul Siklus 1 PPLM", driveId: "1RqwQmM5CkB47Z4wGUOjma8hArCc_K1U1" },
          { judul: "PPT Siklus 1 PPLM", driveId: "16kcJFSp4sJ4dYoAhBq1hkrEEPeHGHLNd" },
        ],
      },
      {
        slug: "analisis",
        tipe: "analisis",
        judul: H.analisis,
        subjudul: "Siklus 1 PPLM",
        analisis: [
          { heading: "Analisis Perencanaan Pembelajaran", teks: "Perencanaan pembelajaran siklus 1 dirancang untuk dua pertemuan materi pantun kelas IX menggunakan model Cooperative Learning tipe STAD. Kegiatan meliputi pembuatan mind mapping, gallery walk, dan penyusunan kartu larik pantun acak. Guru pamong memberikan nilai 91,25 dengan catatan pada kesesuaian kompetensi, kemampuan awal murid, tujuan, apersepsi, dan alat penilaian. Perbaikan perlu dilakukan dengan menyelaraskan tujuan pada seluruh dokumen, merinci waktu pertemuan kedua, menyesuaikan peran kelompok, serta melengkapi unsur penilaian STAD." },
          { heading: "Analisis Materi Pembelajaran", teks: "Materi mencakup pengertian, ciri-ciri, struktur, fungsi, dan jenis pantun yang dilengkapi contoh, mind map, serta glosarium. Guru pamong menilai ketepatan materi dan penggunaan scaffolding sudah baik, tetapi penyesuaian materi dengan hasil observasi murid masih perlu diperjelas. Selain itu, jenis pantun pada RPP, PPT, dan LKPD belum seragam, terdapat salah ketik, serta contoh pantun yang rimanya kurang tepat. Oleh karena itu, materi perlu diselaraskan dan diperiksa kembali sebelum digunakan." },
          { heading: "Analisis Media Pembelajaran", teks: "Media pembelajaran meliputi PPT, video berbalas pantun, contoh mind map, kertas manila, spidol, dan kartu larik pantun acak. Media tersebut mendukung pembelajaran visual, auditori, dan kinestetik serta mendorong keterlibatan murid. Guru pamong memberikan skor 4 pada kesesuaian media dengan tujuan dan kebutuhan murid, tetapi efektivitas dan variasi media masih perlu ditingkatkan. Perbaikannya meliputi memperbesar tulisan, melengkapi media yang belum tercantum dalam slide, serta menambahkan petunjuk pembuatan mind map dan aturan kerja kelompok." },
          { heading: "Analisis Instrumen Penilaian Guru Pamong", teks: "Penilaian guru pamong menggunakan dua instrumen, yaitu penyusunan perangkat dan praktik mengajar, dengan nilai masing-masing 91,25 atau kategori sangat baik. Kekuatan terlihat pada penguasaan kelas, pemberian umpan balik, pengaturan waktu, dan kepercayaan diri. Namun, beberapa aspek seperti pemetaan kemampuan murid, perumusan tujuan, variasi media, kolaborasi, dan penilaian performa masih perlu diperbaiki. Hasil penilaian ini menjadi dasar untuk menyempurnakan perangkat dan meningkatkan keterlibatan murid pada siklus berikutnya." },
          { heading: "Analisis Video Pembelajaran", youtubeId: "dvJpnIdqDOQ", teks: "Video pembelajaran siklus 1 memperlihatkan kegiatan belajar pantun di kelas IX melalui penjelasan materi, kerja kelompok, pembuatan mind map, dan penyusunan pantun. Murid terlihat menyimak, menulis, dan mendapatkan pendampingan selama kegiatan berlangsung. Penilaian guru pamong menunjukkan kekuatan pada transisi kegiatan, umpan balik, komunikasi, pengaturan waktu, dan kepercayaan diri, tetapi pembagian peran dan penilaian performa murid masih perlu diperjelas. Pada siklus berikutnya, praktikan perlu memastikan semua anggota berpartisipasi, mengatur waktu presentasi, dan menggunakan lembar observasi selama kerja kelompok." },
        ],
      },
      {
        slug: "penilaian",
        tipe: "penilaian",
        judul: H.penilaian,
        subjudul: "Siklus 1 PPLM",
        penilaian: { judul: "Penilaian Guru Pamong — Siklus 1 PPLM", driveId: "1dVv8DdlfkeU1pw_LYrFATsRDK3dao3Rt" },
      },
    ],
  },

  // ══════════════ SIKLUS 2 PPLM ══════════════
  {
    slug: "pplm-2",
    label: "Siklus 2 PPLM",
    halaman: [
      {
        slug: "artefak",
        tipe: "artefak",
        judul: H.artefak,
        subjudul: "Siklus 2 PPLM",
        files: [
          { judul: "Hasil Karya 1", driveId: "1M1KDKlG293lDtXY0tYPhC8aDnUOYQWpt" },
          { judul: "Hasil Karya 2", driveId: "1F-TqYuoBAI1fRsBQm59nOTAEPTPgx_rH" },
          { judul: "Hasil Karya 3", driveId: "1BQ0kAElQirOJkfBZHvGh7XBK9GUfCqI6" },
          { judul: "Modul Siklus 2 PPLM", driveId: "1ufSzxLZbt_Wb5iVKjclOAZoWlUuuNlH9" },
          { judul: "PPT Siklus 2 PPLM", driveId: "1jqzNi0WFHvOHVFEpxPGkgyfG8z-Leb-1" },
          { judul: "Tugas Mindmap 9B (Folder)", driveId: "1tYvIiC0oL0IUIuaVvtwg2PehYXey4d6M", folder: true },
        ],
      },
      {
        slug: "analisis",
        tipe: "analisis",
        judul: H.analisis,
        subjudul: "Siklus 2 PPLM",
        analisis: [
          { heading: "Analisis Perencanaan Pembelajaran", teks: "Perencanaan pembelajaran siklus 2 dirancang untuk tiga pertemuan menggunakan model Problem-Based Learning yang dipadukan dengan Desain Universal Pembelajaran (DUP). Materi meliputi perbandingan pantun, syair, dan gurindam, analisis informasi tersurat dan tersirat, serta makna denotatif dan konotatif melalui permasalahan yang dekat dengan kehidupan murid. Berdasarkan asesmen awal dengan rata-rata 79,1, sebanyak 48% murid sangat siap dan 31% siap, tetapi masih terdapat kesulitan membedakan puisi lama dan memahami pesan tersirat. Kebutuhan tersebut difasilitasi melalui QR code berisi video, infografis, dan teks, kebebasan memilih media belajar, serta variasi format produk. Guru pamong memberikan nilai 93,75, meningkat dari siklus 1. Namun, kelengkapan identitas, kompetensi, pemetaan kemampuan murid, dan rumusan tujuan masih perlu diperjelas. Selain itu, pembagian peran kelompok, kesesuaian tujuan pada modul dan PPT, alokasi waktu, serta kejelasan masalah pada pertemuan pertama perlu diperbaiki." },
          { heading: "Analisis Materi Pembelajaran", teks: "Materi disusun secara bertahap sesuai kebutuhan belajar murid, mulai dari perbandingan pantun, syair, dan gurindam, analisis informasi tersurat dan tersirat, hingga pemahaman makna denotatif dan konotatif. Pembelajaran dilengkapi contoh teks, tabel ciri, langkah analisis, kartu masalah, pedoman jawaban, dan glosarium dengan tema yang dekat dengan kehidupan murid, seperti semangat belajar, kebersihan kelas, dan pertemanan. Guru pamong memberikan skor 4 pada cakupan materi, kajian teori, dan teknik scaffolding, sedangkan kesesuaian materi dengan kemampuan dan latar belakang murid masih mendapat skor 3. Perbaikan perlu dilakukan pada judul modul agar mencakup seluruh materi, kesesuaian tujuan pada slide, ketepatan contoh pantun terutama penggunaan rima, serta kelengkapan pedoman jawaban pada LKPD pertemuan pertama dan kedua." },
          { heading: "Analisis Media Pembelajaran", teks: "Media pembelajaran yang digunakan meliputi PPT, QR code berisi video, infografis dan teks, kartu masalah, Kartu Bantuan, Wordwall, LKPD, LKM, Canva, kamera ponsel, serta Padlet. Penggunaan QR code menjadi keunggulan karena memberikan pilihan sumber belajar sesuai minat murid, sedangkan infografis dan tampilan slide yang kontras membantu murid memahami materi. Guru pamong memberikan skor 4 pada variasi, efektivitas, dan keterlibatan murid melalui media, tetapi kesesuaian media dengan tujuan dan kebutuhan murid dalam praktik masih mendapat skor 3. Beberapa perbaikan yang diperlukan ialah menyelaraskan isi PPT dengan modul dan LKPD, melengkapi slide dengan media pendukung yang direncanakan, menyesuaikan contoh latihan dengan materi, serta menyediakan bahan cetak sebagai alternatif apabila murid mengalami kendala ponsel atau jaringan internet." },
          { heading: "Analisis Instrumen Penilaian Guru Pamong", teks: "Penilaian guru pamong menggunakan dua instrumen, yaitu penyusunan perangkat dan praktik mengajar, yang masing-masing memperoleh nilai 93,75 atau kategori sangat baik, meningkat dari 91,25 pada siklus 1. Pada penyusunan perangkat, 15 indikator mendapat skor 4 dan lima indikator mendapat skor 3, terutama terkait kelengkapan identitas, kompetensi, pemetaan kemampuan murid, rumusan tujuan, dan sumber belajar. Sementara itu, pada praktik mengajar, peningkatan terlihat pada keaktifan murid, penguasaan materi, efektivitas media, dan penilaian performa murid. Namun, kolaborasi kelompok, kesesuaian materi dan media, kejelasan bahasa, serta kepercayaan diri masih perlu ditingkatkan. Bahasa dan kepercayaan diri bahkan mengalami penurunan dari skor 4 pada siklus 1 menjadi 3 pada siklus 2. Oleh karena itu, perbaikan selanjutnya difokuskan pada penyederhanaan instruksi, latihan menjelaskan materi dengan lebih tenang, pembagian peran yang jelas, dan penguatan bukti pemetaan kemampuan murid." },
          { heading: "Analisis Video Pembelajaran", youtubeId: "DQj2vBAUSds", teks: "Video pembelajaran siklus 2 menampilkan praktik mengajar materi persamaan dan perbedaan pantun, syair, dan gurindam di kelas IX-B. Murid memilih media belajar melalui QR code, mempelajari materi, membuat mind mapping, dan mengerjakan LKPD dengan pendampingan praktikan. Kegiatan ini menunjukkan keterlibatan murid serta memberikan ruang bagi mereka untuk mengekspresikan pemahaman melalui pilihan media dan produk. Meskipun demikian, antusiasme murid belum tentu menunjukkan pemahaman yang mendalam, dan beberapa murid masih merasa gugup ketika tampil di depan kelas. Hasil penilaian guru pamong juga menunjukkan bahwa kejelasan bahasa dan kepercayaan diri masih perlu diperbaiki. Pada siklus berikutnya, praktikan perlu menyampaikan instruksi secara singkat dan jelas, lebih tenang saat menjelaskan, memastikan setiap anggota kelompok berpartisipasi, serta mengatur waktu agar presentasi dan refleksi dapat berlangsung optimal." },
        ],
      },
      {
        slug: "penilaian",
        tipe: "penilaian",
        judul: H.penilaian,
        subjudul: "Siklus 2 PPLM",
        penilaian: { judul: "Penilaian Guru Pamong — Siklus 2 PPLM", driveId: "1h84z0xtMudxL4gEwOcLGtNgls27kwITn" },
      },
    ],
  },

  // ══════════════ SIKLUS 3 PPLM ══════════════
  {
    slug: "pplm-3",
    label: "Siklus 3 PPLM",
    halaman: [
      {
        slug: "artefak",
        tipe: "artefak",
        judul: H.artefak,
        subjudul: "Siklus 3 PPLM",
        files: [
          { judul: "Hasil Karya 1", driveId: "1y66JPvJUdcWpJbw8gObKeCSfY30mty5O" },
          { judul: "Hasil Karya 2", driveId: "1Dhd0ThzoPewcHz8w1Se_3p0C5w1ZNPCa" },
          { judul: "Hasil Karya 3", driveId: "1S81ivAe5idg3W6sQ2ZuGHrscITHMgcHI" },
          { judul: "Modul Siklus 3 PPLM", driveId: "1KjGep8JV_LrK71QSAmYDdyBJhLJAAByY" },
          { judul: "PPT Siklus 3 PPLM", driveId: "15MF0Uv51W5M06IHNPIQ2VPW0rvLR6wZR" },
        ],
      },
      {
        slug: "analisis",
        tipe: "analisis",
        judul: H.analisis,
        subjudul: "Siklus 3 PPLM",
        analisis: [
          { heading: "Analisis Perencanaan Pembelajaran", teks: "Perencanaan siklus 3 menggunakan model Project-Based Learning dengan media Kartu Domino Pantun melalui kegiatan prates, menyusun larik, mencipta pantun, dan Gallery Walk. Guru pamong memberikan nilai 95, tertinggi dari tiga siklus. Namun, pemetaan kemampuan murid, sumber belajar, dan alokasi waktu masih perlu diperjelas. Perbaikan dilakukan dengan menggunakan hasil prates dalam perencanaan, merinci waktu setiap tahap, dan membandingkan hasil tulisan individu untuk mengetahui perkembangan kemampuan murid." },
          { heading: "Analisis Materi Pembelajaran", teks: "Materi berfokus pada ciri pantun, enam langkah menulis pantun, serta perbedaan pantun dan bukan pantun, dilengkapi rubrik, glosarium, remedial, dan pengayaan. Guru pamong menilai cakupan materi dan scaffolding sudah baik, tetapi kesesuaian materi dengan tujuan dan kemampuan murid masih perlu diperhatikan. Perbaikan meliputi penyelarasan pola rima, urutan langkah menulis, ketepatan contoh pantun, serta penambahan panduan memilih kata dan membuat sampiran." },
          { heading: "Analisis Media Pembelajaran", teks: "Media utama berupa Kartu Domino Pantun yang dilengkapi PPT, lembar prates, LKPD, dan lembar apresiasi Gallery Walk. Media ini mendorong murid menyusun larik, bekerja sama, dan mencipta pantun dengan lebih menyenangkan. Guru pamong memberikan skor 4 pada kesesuaian, variasi, efektivitas, dan keterlibatan murid melalui media. Namun, aturan permainan, contoh hasil susunan pantun, dan petunjuk Gallery Walk perlu ditambahkan pada slide, disertai tulisan yang lebih jelas dan kartu cadangan." },
          { heading: "Analisis Instrumen Penilaian Guru Pamong", teks: "Kedua instrumen penilaian guru pamong memperoleh nilai 95, meningkat dari 91,25 pada siklus 1 dan 93,75 pada siklus 2. Peningkatan terlihat pada perumusan tujuan, kolaborasi, penggunaan media, kejelasan bahasa, dan kepercayaan diri. Namun, pemetaan kemampuan murid masih perlu diperjelas, sementara transisi kegiatan dan penilaian performa perlu ditingkatkan. Tindak lanjutnya adalah memperjelas aba-aba perpindahan kegiatan, menggunakan lembar observasi, serta memanfaatkan hasil prates dan karya individu untuk memantau perkembangan murid." },
          { heading: "Analisis Video Pembelajaran", youtubeId: "6TYFoQ0NnDw", teks: "Video pembelajaran siklus 3 menampilkan praktik menulis pantun melalui permainan Kartu Domino Pantun dan kegiatan Gallery Walk. Murid terlihat antusias menyusun larik, bekerja sama, dan menghasilkan karya pantun. Hal ini sejalan dengan penilaian guru pamong terhadap keaktifan, kolaborasi, dan penggunaan media yang memperoleh skor 4. Namun, transisi kegiatan dan penilaian performa masih perlu diperbaiki melalui pengaturan waktu, instruksi yang jelas, dan pencatatan perkembangan murid agar peningkatan kemampuan menulis pantun dapat terlihat." },
        ],
      },
      {
        slug: "penilaian",
        tipe: "penilaian",
        judul: H.penilaian,
        subjudul: "Siklus 3 PPLM",
        penilaian: { judul: "Penilaian Guru Pamong — Siklus 3 PPLM", driveId: "1NZpdwxat5LPKvwvgBpr5u-pmqVLYI1hk" },
      },
    ],
  },

  // ══════════════ SIKLUS 4 PPLM ══════════════
  {
    slug: "pplm-4",
    label: "Siklus 4 PPLM",
    halaman: [
      {
        slug: "artefak",
        tipe: "artefak",
        judul: H.artefak,
        subjudul: "Siklus 4 PPLM",
        files: [
          { judul: "Modul Siklus 4 PPLM", driveId: "1biew6Q1UB_WP-cLa5BriqYGjdlM3jYbS" },
          { judul: "PPT Siklus 4 PPLM", driveId: "1YbEkECRsYOu9W-5yHPeH5Tlrn_AXxuck" },
        ],
      },
      {
        slug: "analisis",
        tipe: "analisis",
        judul: H.analisis,
        subjudul: "Siklus 4 PPLM",
        analisis: [
          { heading: "Analisis Perencanaan Pembelajaran", teks: "Perencanaan pembelajaran siklus 4 dirancang untuk dua pertemuan Bahasa Indonesia kelas IX-B dengan model Project-Based Learning (PjBL) bertopik berbalas pantun. Pertemuan pertama berfokus pada latihan membacakan pantun dengan intonasi, jeda, lafal, gestur, gerak, dan kepercayaan diri melalui proyek Panggung Berbalas Pantun. Pertemuan kedua mengembangkan proyek menjadi video berbalas pantun yang dipublikasikan melalui media sosial resmi kelas/sekolah. Perangkat telah memuat identifikasi kebutuhan murid, tahapan proyek, alokasi waktu, asesmen awal–proses–akhir, rubrik keterampilan, rubrik produk, dan etika digital." },
          { heading: "Analisis Materi Pembelajaran", teks: "Materi siklus 4 mencakup pengertian dan struktur berbalas pantun, teknik penampilan, penandaan jeda dan tekanan, pengaturan intonasi, lafal dan volume suara, gestur, ekspresi, gerak, posisi tubuh, serta cara mengelola demam panggung. Pada pertemuan kedua, materi diperluas dengan pembuatan video, struktur konten, caption, tagar, dan etika digital seperti izin orang tua/wali, perlindungan data pribadi, bahasa santun, serta respons terhadap komentar. Materi disajikan bertahap dan dilengkapi contoh naskah bertanda jeda serta panduan praktik sehingga mendukung kebutuhan murid yang masih gugup ketika tampil." },
          { heading: "Analisis Media Pembelajaran", teks: "Media pembelajaran yang digunakan meliputi PowerPoint, video contoh berbalas pantun, kartu/naskah pantun bertanda jeda, lembar kerja proyek, kamera telepon genggam, aplikasi penyunting video, timer, dan Google Form. PPT memuat struktur berbalas pantun, teknik vokal dan gestur, cara mengatasi demam panggung, pilihan format video, serta etika digital. Variasi media mendukung pembelajaran visual, auditori, membaca-menulis, dan kinestetik, sekaligus menghubungkan kegiatan kelas dengan produk digital. Penggunaan media dinilai telah memenuhi aspek kesesuaian dan partisipasi murid, tetapi efektivitas penggunaan media tetap perlu dijaga. Perbaikan dapat dilakukan dengan memberi demonstrasi penggunaan tanda jeda secara langsung, serta memastikan semua murid memiliki peran." },
          { heading: "Analisis Instrumen Penilaian Guru Pamong", teks: "Penilaian guru pamong pada siklus 4 mencakup instrumen penyusunan perangkat pembelajaran dan praktik mengajar. Pada instrumen perangkat, sejumlah aspek diberi skor 3 (baik), dengan catatan antara lain kelengkapan identitas dan kompetensi belum terlihat sepenuhnya. Pada instrumen praktik mengajar, skor perolehan yang tercantum adalah 77. Kekuatan praktik tampak pada apersepsi, dorongan kolaborasi, pemberian umpan balik, respons terhadap pertanyaan murid, penggunaan media, refleksi, penyusunan kesimpulan, penilaian performa, pengaturan waktu, serta perlakuan profesional kepada murid. Beberapa aspek yang masih perlu ditingkatkan meliputi ketepatan materi/konsep, penyesuaian materi berdasarkan kemampuan dan latar belakang murid, serta kepercayaan diri praktikan. Hasil penilaian ini dapat digunakan untuk memperjelas perangkat, memperkuat penguasaan konsep, dan meningkatkan keyakinan saat memfasilitasi kegiatan." },
          { heading: "Analisis Video Pembelajaran", youtubeId: "5WAe2AJYqRk", teks: "Pada siklus 4, pembelajaran diarahkan pada latihan berbalas pantun secara bertahap, mulai dari menandai jeda dan tekanan, melatih intonasi serta gestur, hingga menampilkan pantun dan menyiapkan karya video untuk media sosial. Penekanan pembelajaran tidak hanya pada isi pantun, tetapi juga pada keberanian tampil, komunikasi, kerja sama, dan pelestarian budaya melalui media digital. Instrumen guru pamong menunjukkan bahwa praktikan telah memberi umpan balik, merespons pertanyaan, menggunakan media, serta menutup pembelajaran dengan refleksi dan kesimpulan. Hal yang perlu terus diperhatikan ialah ketepatan penyampaian konsep, dukungan bagi murid yang masih gugup, dan pemerataan partisipasi anggota kelompok." },
        ],
      },
      {
        slug: "penilaian",
        tipe: "penilaian",
        judul: H.penilaian,
        subjudul: "Siklus 4 PPLM",
        penilaian: { judul: "Penilaian Guru Pamong — Siklus 4 PPLM", driveId: "1ITtlfXuCBdyv0PRWdsyFjShWfsetY8bK" },
      },
    ],
  },

  // ══════════════ NON MENGAJAR ══════════════
  {
    slug: "non-mengajar",
    label: "Non Mengajar",
    halaman: [
      {
        slug: "analisis",
        tipe: "analisis",
        judul: "Analisis Kegiatan Non Mengajar",
        subjudul: "Kegiatan di luar pembelajaran",
        kegiatan: [
          { judul: "Piket Guru Menyambut Murid di Depan Gerbang", teks: "Kegiatan piket pagi dilaksanakan secara terjadwal setiap hari pukul 06.00–06.30 WIB. Saya mendapatkan jadwal piket pada hari Rabu dengan tugas menyambut murid di depan gerbang sekolah. Kegiatan ini bertujuan membiasakan murid datang tepat waktu, menumbuhkan sikap disiplin, serta menciptakan suasana yang ramah dan nyaman sebelum pembelajaran dimulai." },
          { judul: "Inval Kelas", teks: "Kegiatan inval kelas dilakukan ketika guru yang bersangkutan berhalangan hadir dalam pembelajaran. Dalam kegiatan ini, saya bertugas menjaga dan mendampingi murid selama mengerjakan tugas yang telah diberikan oleh guru melalui guru piket. Kegiatan ini melatih tanggung jawab, kemampuan mengelola kelas, serta keterampilan menjaga suasana belajar agar tetap kondusif." },
          { judul: "Kegiatan Literasi", teks: "Kegiatan literasi dilaksanakan selama 10 menit setelah jam pembelajaran kedua. Saya turut mendampingi murid dalam melaksanakan kegiatan literasi sebagai upaya menumbuhkan kebiasaan membaca dan meningkatkan minat literasi di lingkungan sekolah. Melalui kegiatan ini, murid diharapkan mampu memperluas wawasan, menambah pengetahuan, dan membangun kebiasaan membaca secara rutin." },
          { judul: "Pembiasaan Positif", teks: "Kegiatan pembiasaan positif dilaksanakan melalui aktivitas seperti membaca doa sebelum memulai kegiatan dan melaksanakan ibadah sesuai dengan keyakinan masing-masing. Saya turut mendampingi murid dalam menjalankan pembiasaan tersebut agar berlangsung dengan tertib. Kegiatan ini bertujuan menanamkan nilai-nilai spiritual, membangun kedisiplinan, serta membentuk karakter murid yang berakhlak baik." },
          { judul: "Makan Bergizi Gratis (MBG)", teks: "Kegiatan Makan Bergizi Gratis (MBG) dilaksanakan setiap pagi pukul 07.00 WIB setelah pembiasaan positif. Saya membantu mengawasi dan mendampingi murid selama kegiatan makan berlangsung serta membantu merapikan perlengkapan MBG setelah murid selesai makan. Melalui kegiatan ini, saya belajar pentingnya membangun kebiasaan hidup bersih, menjaga ketertiban, dan menumbuhkan tanggung jawab murid terhadap kebersihan lingkungan." },
          { judul: "Podcast", teks: "Saya berkesempatan membantu pelaksanaan kegiatan podcast di sekolah bersama guru pamong. Kegiatan ini memberikan pengalaman dalam mendukung aktivitas komunikasi dan publikasi sekolah melalui media digital. Selain itu, saya belajar mengenai pentingnya kerja sama, persiapan kegiatan, serta pemanfaatan media sebagai sarana berbagi informasi dan mengembangkan kreativitas di lingkungan sekolah." },
          { judul: "Hadrah", teks: "Saya turut mendampingi murid yang mengikuti kegiatan hadrah atau banjari sebagai persiapan untuk peringatan Maulid Nabi Muhammad saw. Kegiatan ini dilakukan untuk mendukung kesiapan murid dalam menampilkan kemampuan mereka serta memastikan latihan berjalan dengan tertib. Melalui kegiatan ini, saya belajar pentingnya mendukung pengembangan bakat, kerja sama, dan pelestarian kegiatan seni Islami di lingkungan sekolah." },
          { judul: "Juri Kegiatan Hari Kartini", teks: "Saya berkesempatan menjadi juri dalam kegiatan peringatan Hari Kartini di sekolah. Dalam kegiatan ini, saya turut membantu menilai penampilan atau partisipasi murid berdasarkan kriteria yang telah ditentukan. Pengalaman ini melatih saya untuk bersikap objektif, teliti, dan bertanggung jawab dalam memberikan penilaian sekaligus mendukung kegiatan sekolah yang bertujuan menumbuhkan kreativitas dan rasa percaya diri murid." },
          { judul: "Pembawa Acara (MC) Jalan Sehat", teks: "Saya berkesempatan membantu pelaksanaan kegiatan jalan sehat dalam rangka memperingati Hari Kemerdekaan Indonesia dengan menjalankan tugas sebagai pembawa acara (MC) sekaligus membantu kegiatan penjurian. Melalui kegiatan ini, saya memperoleh pengalaman dalam mengatur jalannya acara, menyampaikan informasi kepada peserta, serta berkomunikasi di depan umum. Kegiatan ini juga melatih kemampuan bekerja sama dan berkoordinasi dengan panitia agar acara berlangsung lancar." },
          { judul: "Membantu Mengemas Hadiah", teks: "Saya membantu guru menyiapkan hadiah untuk kegiatan jalan sehat dalam rangka memperingati Hari Kemerdekaan Indonesia. Kegiatan tersebut meliputi mengemas hadiah dan memberikan nomor pada setiap hadiah agar mudah diidentifikasi saat pembagian berlangsung. Melalui kegiatan ini, saya belajar pentingnya ketelitian, tanggung jawab, dan kerja sama dalam mempersiapkan kebutuhan kegiatan sekolah." },
          { judul: "Kegiatan Memanen Lele", teks: "Saya membantu guru dan murid yang tergabung sebagai Duta Lingkungan Hidup dalam kegiatan memanen lele di sekolah. Kegiatan ini menjadi salah satu bentuk pembelajaran langsung yang mengenalkan murid pada kegiatan pemeliharaan dan pemanfaatan sumber daya lingkungan. Melalui keterlibatan ini, saya belajar pentingnya kerja sama, kepedulian terhadap lingkungan, serta dukungan terhadap program sekolah yang mengembangkan kesadaran ekologis murid." },
          { judul: "Kegiatan Menanam Pohon", teks: "Saya berpartisipasi dalam kegiatan peringatan Hari Bumi dengan menanam pohon di lahan sekolah. Kegiatan ini merupakan bentuk kepedulian terhadap lingkungan sekaligus upaya menciptakan lingkungan sekolah yang lebih hijau dan asri. Melalui kegiatan tersebut, saya turut mendukung penanaman nilai cinta lingkungan, tanggung jawab, dan kesadaran untuk menjaga kelestarian alam dalam kehidupan sehari-hari." },
          { judul: "Kerja Bakti", teks: "Saya berpartisipasi dalam kegiatan kerja bakti bersama murid untuk membersihkan lingkungan sekolah. Kegiatan ini dilakukan dengan membersihkan area sekolah agar tetap rapi, bersih, dan nyaman digunakan untuk kegiatan pembelajaran. Selain menjaga kebersihan, kegiatan ini juga menjadi sarana menumbuhkan sikap gotong royong, kepedulian terhadap lingkungan, dan tanggung jawab bersama dalam menjaga fasilitas sekolah." },
          { judul: "Upacara Bendera Hari Senin", teks: "Setiap hari Senin, saya bertugas membantu menjaga ketertiban murid selama pelaksanaan upacara bendera. Tugas ini dilakukan dengan memastikan murid mengikuti upacara secara tertib dan sesuai dengan arahan yang diberikan. Melalui kegiatan ini, saya belajar menjalankan tanggung jawab sebagai bagian dari warga sekolah serta mendukung penanaman nilai kedisiplinan, nasionalisme, dan penghormatan terhadap simbol negara." },
          { judul: "Upacara Peringatan 17 Agustus", teks: "Saya berpartisipasi dalam upacara peringatan Hari Kemerdekaan Republik Indonesia pada tanggal 17 Agustus. Kegiatan ini menjadi bentuk penghormatan terhadap perjuangan para pahlawan sekaligus sarana menumbuhkan semangat nasionalisme di lingkungan sekolah. Melalui keikutsertaan dalam upacara, saya semakin memahami pentingnya menanamkan nilai cinta tanah air, persatuan, dan penghargaan terhadap perjuangan bangsa kepada murid." },
          { judul: "Kegiatan Pramuka", teks: "Saya bertugas membantu menjaga ketertiban murid selama kegiatan Pramuka berlangsung. Dalam kegiatan ini, saya turut memastikan murid mengikuti arahan pembina dan menjalankan aktivitas dengan tertib. Keterlibatan ini memberikan pengalaman dalam mendukung kegiatan pengembangan karakter di luar pembelajaran kelas, terutama dalam menumbuhkan kedisiplinan, kemandirian, kerja sama, dan tanggung jawab murid." },
          { judul: "Kegiatan Sosialisasi Bebas Narkoba", teks: "Saya membantu pelaksanaan kegiatan sosialisasi bebas narkoba yang diselenggarakan oleh mahasiswa Profesi Ners Universitas Airlangga di sekolah. Kegiatan ini bertujuan memberikan edukasi kepada murid mengenai pentingnya menjaga diri dan memahami dampak penyalahgunaan narkoba. Melalui keterlibatan tersebut, saya belajar pentingnya kolaborasi antara sekolah dan pihak eksternal dalam memberikan edukasi yang mendukung kesehatan serta pembentukan karakter murid." },
          { judul: "Refleksi Media Inovasi Pembelajaran", teks: "Saya melaksanakan kegiatan refleksi media inovasi pembelajaran berupa kartu domino pantun bersama kepala sekolah. Dalam kegiatan ini, saya menyampaikan penggunaan media tersebut sebagai salah satu alternatif pembelajaran Bahasa Indonesia yang menarik dan interaktif untuk meningkatkan keterlibatan murid dalam menulis pantun. Kegiatan refleksi ini menjadi kesempatan untuk mengevaluasi media yang telah dikembangkan, menerima masukan, dan mengetahui hal-hal yang dapat diperbaiki agar media semakin bermanfaat bagi pembelajaran." },
          { judul: "Penyerahan Kenang-Kenangan Media Inovasi Pembelajaran", teks: "Saya menyerahkan media inovasi pembelajaran berupa kartu domino pantun kepada guru pamong sebagai kenang-kenangan untuk sekolah. Penyerahan ini merupakan bentuk apresiasi dan kontribusi saya selama melaksanakan kegiatan PPL di sekolah. Saya berharap media tersebut dapat dimanfaatkan sebagai alternatif pembelajaran Bahasa Indonesia yang menyenangkan dan membantu murid berlatih menyusun pantun sesuai dengan struktur dan ciri kebahasaannya." },
          { judul: "Kegiatan Dharmawanita: Menyiapkan dan Mengemas Snack", teks: "Saya membantu menyiapkan dan mengemas makanan ringan (snack) untuk kegiatan Dharmawanita di sekolah. Kegiatan ini dilakukan sebagai bentuk dukungan terhadap kelancaran acara yang melibatkan para guru. Melalui keterlibatan tersebut, saya belajar pentingnya kerja sama, ketelitian, dan sikap saling membantu dalam mempersiapkan kebutuhan kegiatan sekolah agar dapat terlaksana dengan baik." },
          { judul: "Kegiatan Dharmawanita: Menyiapkan Makanan", teks: "Saya turut membantu merapikan dan menyiapkan hidangan tahu campur untuk acara Dharmawanita di sekolah. Kegiatan ini merupakan bentuk partisipasi dalam mendukung kebutuhan konsumsi selama acara berlangsung. Melalui kegiatan tersebut, saya belajar bahwa keterlibatan dalam kegiatan nonmengajar tidak hanya berkaitan dengan tugas pembelajaran, tetapi juga mencakup kepedulian, kebersamaan, dan kerja sama dalam mendukung berbagai kegiatan di lingkungan sekolah." },
        ],
      },
      {
        slug: "foto",
        tipe: "foto",
        judul: "Dokumentasi Non Mengajar",
        subjudul: "Galeri kegiatan di luar pembelajaran",
        fotos: fotoNonMengajar,
      },
    ],
  },
];
