import type { SiteContent, LampiranDoc, LampiranFile } from "@/types";

/**
 * ============================================================================
 *  KONTEN STATIS — Web Portfolio PPG Calon Guru 2026 · Ayu Wulansari, S.Pd
 * ============================================================================
 *  Konten & asset diturunkan dari desain Figma (folder /design, file SVG).
 *  Foto/logo asli sudah diekstrak ke public/assets/.
 *
 *  Yang masih placeholder:
 *  - video[].youtubeId  → isi ID YouTube (kosong = facade placeholder)
 *  - siklus[].dokumen[].driveFileId → isi ID Google Drive (kosong = placeholder)
 * ============================================================================
 */

const ALAMAT_LPTK =
  "Jl. Kalijudan No.37, Pacar Kembang, Kec. Tambaksari, Surabaya, Jawa Timur 60114";
const ALAMAT_SMPN18 =
  "Jl. Padmosusastro No.51, Sawunggaling, Kec. Wonokromo, Surabaya, Jawa Timur 60243";

const mapsEmbed = (q: string) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=16&output=embed`;
const mapsLink = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

const deskripsiVideo = (bagian: 1 | 2) =>
  bagian === 1
    ? "Dokumentasi kegiatan pendahuluan dan apersepsi materi pembelajaran interaktif. Video ini memperlihatkan bagaimana guru menginisiasi kelas, menyampaikan tujuan pembelajaran, dan membangun motivasi siswa sebelum memasuki kegiatan inti."
    : "Fokus pada kegiatan inti pembelajaran. Menampilkan diskusi kelompok secara kolaboratif, di mana siswa aktif bertukar pendapat, memecahkan masalah, dan mempresentasikan hasil diskusi mereka di depan kelas dengan bimbingan guru.";

// ── Link Google Drive PER SIKLUS ────────────────────────────────────────────
// Tempel ID FILE Google Drive (bagian di antara /d/ dan /view pada link "Share")
// ke field yang sesuai. Kosong ("") → kartu tampil placeholder.
// PENTING: set file Drive ke "Siapa saja yang memiliki link → Pelihat (Viewer)".
//   contoh link:  https://drive.google.com/file/d/1AbC...XyZ/view
//   yang ditempel:                               └──── ini ────┘
const driveBySiklus: Record<
  1 | 2 | 3,
  {
    modulAjar: string;
    lkpd: string;
    ppt: string;
    penilaian: string;
    produk: LampiranFile[];
  }
> = {
  // ── SIKLUS 1 ──────────────────────────────────────────────────────────────
  1: {
    modulAjar: "1uMkv8eSArkgwmJkMRLsyDIrzzxgllXCE",
    lkpd: "1XMsWUZlxNmHdQL-GAlqFby8SzNGzZJxe",
    ppt: "13ReYxlMvYQDRU4ai_5sHHKgltPrs72eW",
    penilaian: "14EGws3fWQ--HX4eHXXx_Np76SLG8YQDq",
    produk: [
      { judul: "Identifikasi Struktur", driveFileId: "1DPSDE9r4pRD7IRP0auS1c28vbKhh9p8D" },
      { judul: "Infografis Analisis Isi", driveFileId: "1UBRyhORPh8YE2lyvqkPMHNhZguKb0uFo" },
    ],
  },
  // ── SIKLUS 2 ──  ← TEMPEL ID DRIVE SIKLUS 2 DI SINI
  2: {
    modulAjar: "1TqsU2LWPh4u8vV3NaplIF-pcdTVQfc2w",
    lkpd: "1uhIer0ct1MiAVGe6x4Jz2yfUQwzeDiDX",
    ppt: "1OIc69EhJmyt5uz55nj3oUSdEsqe03i8q",
    penilaian: "1SjaINTH_rjl_LVpW_07BBhvVTizyaZMP",
    produk: [
      { judul: "Membandingkan", driveFileId: "1pgZLwD-Qih_HrNFnUkDsoov25A4CJHjf" },
      { judul: "Persuasif dan Simpati", driveFileId: "1n4ng4xMEJocRX2XfQj6TrBID8ae3bI2R" },
    ],
  },
  // ── SIKLUS 3 ──  ← TEMPEL ID DRIVE SIKLUS 3 DI SINI
  3: {
    modulAjar: "1JH9hKd5koykgwQ1Lv52jnr4V2Yl6MpSM ",
    lkpd: "14A-WkvzNDen5LgoHUUhwMYX6pXrsTUFa",
    ppt: "16tAxKD3DddQUTkc2f5LJZHxRfZcmfCf7",
    penilaian: "1IrX7tnM1M4qOWWH2ckaoT8dDiXBID2Vy",
    produk: [
      { judul: "Menulis", driveFileId: "1JUmaFWGmvZv9obzbU7I9ujaxSSONspnf" },
    ],
  },
};

const dokumenSiklus = (siklus: 1 | 2 | 3): LampiranDoc[] => {
  const d = driveBySiklus[siklus];
  return [
    {
      jenis: "Modul Ajar",
      judul: "Modul Ajar",
      subjudul: "Dokumen rencana pelaksanaan pembelajaran",
      driveFileId: d.modulAjar,
      aksi: "View PDF",
    },
    {
      jenis: "LKPD",
      judul: "LKPD",
      subjudul: "Lembar Kerja Peserta Didik",
      driveFileId: d.lkpd,
      aksi: "View PDF",
    },
    {
      jenis: "PPT",
      judul: "PPT",
      subjudul: "Media Ajar",
      driveFileId: d.ppt,
      aksi: "View PDF",
    },
    // Penilaian Guru Pamong dipindah ke halaman khusus "Lampiran Penilaian"
    // (content.lampiranPenilaian), jadi tidak ditampilkan lagi di sini.
    {
      jenis: "Produk Siswa",
      judul: "Produk Siswa",
      subjudul: "Hasil karya pembelajaran siswa — pilih dokumen",
      driveFileId: "",
      aksi: "View PDF",
      // >1 PDF → klik kartu memunculkan pilihan dulu.
      files: d.produk,
    },
  ];
};

export const content: SiteContent = {
  meta: {
    nama: "Ayu Wulansari",
    gelar: "S.Pd",
    program: "PPG Calon Guru 2026",
    tahun: "2026",
    kampus: "Universitas Katolik Widya Mandala Surabaya",
    sekolah: "SMP Negeri 18 Surabaya",
  },

  // Tombol "Collab" (navbar) & "Hubungi Saya" (mobile) → WhatsApp.
  // Isi nomor format internasional TANPA "+" atau "0" di depan,
  // mis. 6281234567890 (untuk 0812-3456-7890). Kosong → fallback ke Instagram.
  kontak: {
    whatsapp: "6289676418004",
    pesan: "Halo Ayu, saya tertarik untuk berkolaborasi 😊",
  },

  logos: {
    ppg: "/assets/logos/ppg.png",
    kemendikbud: "/assets/logos/tutwuri.png",
    ukwms: "/assets/logos/ukwms.png",
  },

  // Hero Dashboard berupa video looping. Taruh file di:
  //   public/assets/video/hero.mp4
  // Selama file belum ada → otomatis fallback ke kolase foto.
  hero: {
    video: "/assets/video/hero.mp4",
    poster: "", // opsional: /assets/video/hero-poster.jpg
    // Video animasi pada kartu "Hai.. Namaku". Taruh file di:
    //   public/assets/video/intro.mp4  (kosong → placeholder kartu)
    introVideo: "/assets/video/intro.mp4",
    introPoster: "", // opsional: /assets/video/intro-poster.jpg
    // Video portrait 1080×1350 (4:5) di Profil "Mari berkenalan". Taruh file di:
    //   public/assets/video/profil.mp4  (kosong → placeholder kartu)
    profilVideo: "/assets/video/profil.mp4",
    profilPoster: "", // opsional: /assets/video/profil-poster.jpg
    // Video landscape 1920×1080 (16:9) di Profil "Aku Ayu". Taruh file di:
    //   public/assets/video/aku-ayu.mp4  (kosong → placeholder kartu)
    akuVideo: "/assets/video/aku-ayu.mp4",
    akuPoster: "", // opsional: /assets/video/aku-ayu-poster.jpg
    // Video MP4 looping di atas section "Keunikan Daerahku". Taruh file di:
    //   public/assets/video/daerah.mp4  (kosong → placeholder kartu)
    daerahVideo: "/assets/video/daerah.mp4",
    daerahPoster: "", // opsional: /assets/video/daerah-poster.jpg
    // Video card di Profil "Sedikit Pesan Lewat Kutipan Mahasiswa" (portrait 3:4).
    //   public/assets/video/pesan.mp4  (kosong → placeholder kartu)
    pesanVideo: "/assets/video/pesan.mp4",
    pesanPoster: "", // opsional: /assets/video/pesan-poster.jpg
    // Video card di Footer (landscape 1920×1080). Taruh file di:
    //   public/assets/video/footer.mp4  (kosong → placeholder kartu)
    footerVideo: "/assets/video/footer.mp4",
    footerPoster: "", // opsional: /assets/video/footer-poster.jpg
  },

  nav: [
    { label: "Dashboard", href: "/" },
    { label: "Profil", href: "/profil" },
    { label: "Artefak", href: "/lampiran" },
    { label: "Analisis Artefak", href: "/artefak" },
    { label: "Analisis Mendalam", href: "/analisis-mendalam" },
    { label: "Refleksi", href: "/refleksi" },
    { label: "Lampiran Penilaian", href: "/lampiran-penilaian" },
    { label: "Video", href: "/video" },
    { label: "Dokumentasi", href: "/dokumentasi" },
    { label: "Filosofi Mengajar", href: "/filosofi" },
    { label: "Model Guru", href: "/model-guru" },
  ],

  profil: {
    nama: "Ayu Wulansari",
    gelar: "S.Pd",
    nim: "PPG-2026",
    program: "Pendidikan Profesi Guru (PPG) Calon Guru 2026",
    bidangStudi: "Bahasa Indonesia",
    sapaan: "Hai.. Namaku Ayu Wulansari",
    deskripsi: [
      "Saya asli Sidoarjo, Jawa Timur. Sebagai mahasiswa PPG Calon Guru 2026 di Universitas Katolik Widya Mandala Surabaya, saya aktif sebagai mahasiswa dan terus belajar menjadi pendidik yang menginspirasi.",
    ],
    foto: {
      kebaya: "/assets/profil/ayu-kebaya.png",
      graduation: "/assets/profil/ayu-graduation.jpg",
      wisuda: "/assets/profil/ayu-wisuda.png",
      handsup: "/assets/profil/ayu-handsup.png",
      cheek: "/assets/profil/ayu-cheek.png",
    },
    intro: {
      judul: "Aku Ayu",
      body: [
        "Aku Ayu, seseorang yang percaya bahwa setiap proses memiliki maknanya sendiri untuk bertumbuh. Aku belajar menjadi pribadi yang siap menghadapi setiap tujuan yang mekar perlahan, tetapi tetap memberi makna.",
        "Melalui pendidikan, aku ingin hadir untuk belajar, berbagi, dan menginspirasi.",
      ],
    },
    perkenalan: {
      judul: "Mari berkenalan lebih dekat dengan diriku!",
      body: [
        "Perkenalkan, saya Ayu Wulansari, akrab dipanggil Ayu. Saya adalah mahasiswa PPG Calon Guru yang berasal dari Sidoarjo, Jawa Timur. Bagi saya, belajar bukanlah sekadar kewajiban, melainkan perjalanan seru untuk menemukan banyak pengalaman, cerita, dan makna baru.",
        "Saya percaya bahwa setiap langkah kecil dalam pendidikan akan membawa kita menuju mimpi yang lebih besar. Saya bercita-cita menjadi guru yang kehadirannya selalu dirindukan oleh murid — guru yang tidak hanya mengajar, tetapi mampu menjadi teladan, membangun semangat, dan mendampingi murid untuk terus berkembang.",
      ],
    },
    quoteKiHajar: {
      teks: "Ing Ngarsa Sung Tuladha, Ing Madya Mangun Karsa, Tut Wuri Handayani.",
      oleh: "Ki Hajar Dewantara",
    },
    pribadiBanner:
      "Dengan pribadi yang ceria, disiplin, bertanggung jawab, dan senang belajar hal baru, saya terus berusaha mengembangkan diri untuk menjadi pendidik yang profesional, inspiratif, dan penuh ketulusan.",
    riwayat: {
      judul: "Riwayat Pendidikan",
      intro:
        "Perjalanan pendidikan saya dimulai dari SDN Sumorame, kemudian berlanjut ke SMPN 3 Candi. Setelah itu, saya menempuh pendidikan di MAN Sidoarjo jurusan MIPA yang memberi saya banyak pengalaman. Kemudian, saya berkuliah di Universitas Negeri Surabaya (UNESA) Program Studi Pendidikan Bahasa dan Sastra Indonesia, dan melanjutkan Pendidikan Profesi Guru (PPG) di Universitas Katolik Widya Mandala Surabaya.",
      pendidikan: [
        {
          jenjang: "Pendidikan SD",
          nama: "SD Negeri Sumorame",
          tahun: "2008 – 2014",
          logo: "/assets/logos/sdn-sumorame.png",
          mapsUrl: mapsLink("SD Negeri Sumorame Sidoarjo"),
        },
        {
          jenjang: "Pendidikan SMP",
          nama: "SMP Negeri 3 Candi",
          tahun: "2014 – 2017",
          logo: "/assets/logos/smp3candi.png",
          mapsUrl: mapsLink("SMP Negeri 3 Candi Sidoarjo"),
        },
        {
          jenjang: "Pendidikan SMA/MA",
          nama: "MA Negeri Sidoarjo",
          tahun: "2017 – 2020",
          logo: "/assets/logos/man-sidoarjo.png",
          mapsUrl: mapsLink("MAN Sidoarjo"),
        },
        {
          jenjang: "Perguruan Tinggi",
          nama: "Universitas Negeri Surabaya",
          tahun: "2020 – 2024",
          logo: "/assets/logos/unesa.png",
          mapsUrl: mapsLink("Universitas Negeri Surabaya"),
        },
      ],
    },
    daerah: {
      judul: "Keunikan Daerahku",
      subjudul: "Sedikit Cerita Tentang Hal Unik di Daerahku",
      body: "Lahir dan tumbuh di Sidoarjo menjadi cerita yang selalu saya banggakan. Sidoarjo dikenal sebagai Kota Udang dengan ikon ikan bandeng dan udang yang melimpah, sekaligus kota yang penuh cita rasa kuliner khas. Di balik ceritanya, Sidoarjo juga menyimpan kisah dan keunikan yang membentuk karakter masyarakatnya — ramah, pekerja keras, dan tak pernah lelah untuk terus tumbuh.",
      monumen: "/assets/daerah/monument.png",
      cards: [
        {
          judul: "Kota Udang dan Bandeng",
          deskripsi:
            "Sidoarjo dikenal sebagai Kota Udang dan Bandeng karena hasil tambaknya yang melimpah dan menjadi ikon daerah.",
          image: "/assets/daerah/udang-bandeng.png",
          youtubeId: "NBeSeYKJkTY", // isi ID video YouTube terkait
        },
        {
          judul: "Lontong Kupang",
          deskripsi:
            "Kuliner khas Sidoarjo berupa lontong dengan kuah kupang (kerang kecil) yang gurih dan menyegarkan.",
          image: "/assets/daerah/lontong-kupang.png",
          youtubeId: "NsCg5HDVYEQ",
        },
        {
          judul: "Lumpur Lapindo",
          deskripsi:
            "Salah satu peristiwa yang dikenal luas, kini menjadi bagian dari sejarah dan cerita daerah Sidoarjo.",
          image: "/assets/daerah/lumpur-lapindo.png",
          youtubeId: "0X2RWNhfWJg",
        },
        {
          judul: "Alun Alun Sidoarjo",
          deskripsi:
            "Ruang publik dan ikon kota tempat warga berkumpul, beraktivitas, dan menikmati suasana Sidoarjo.",
          image: "/assets/daerah/alun-alun.png",
          youtubeId: "r4fFUAFYmYE",
        },
      ],
    },
    pesan: {
      teks: "Keindahan bukan tentang siapa yang paling cepat mekar, tetapi siapa yang paling setia bertumbuh.",
      oleh: "Ayu Wulansari, S.Pd",
    },
  },

  lokasi: [
    {
      id: "lptk",
      nama: "LPTK Universitas Katolik Widya Mandala Surabaya",
      namaPendek: "Universitas Katolik Widya Mandala Surabaya",
      peran: "Lembaga Pendidik Tenaga Kependidikan di bawah naungan Kemendikbudristek",
      sectionEyebrow: "LPTK",
      judulAwal: "LPTK ",
      judulHighlight: "Universitas Katolik",
      judulAkhir: " Widya Mandala Surabaya",
      sectionSubjudul: "( Lembaga Pendidik Tenaga Kependidikan )",
      alamat: ALAMAT_LPTK,
      logo: "/assets/logos/ukwms.png",
      embedMapUrl: mapsEmbed("Universitas Katolik Widya Mandala Surabaya Kalijudan 37"),
      mapsLinkUrl: mapsLink("Universitas Katolik Widya Mandala Surabaya Kalijudan"),
      badge: "Kampus LPTK",
    },
    {
      id: "smpn18",
      nama: "SMP Negeri 18 Surabaya",
      namaPendek: "SMP Negeri 18 Surabaya",
      peran: "Tempat PPL I Saya di Program PPG Calon Guru 2026",
      sectionEyebrow: "Lokasi PPL",
      judulAwal: "Lokasi Praktik Pengalaman Lapangan ",
      judulHighlight: "SMP Negeri 18 Surabaya",
      judulAkhir: "",
      sectionSubjudul: "",
      alamat: ALAMAT_SMPN18,
      logo: "/assets/logos/smpn18.png",
      embedMapUrl: mapsEmbed("SMP Negeri 18 Surabaya"),
      mapsLinkUrl: mapsLink("SMP Negeri 18 Surabaya"),
      badge: "Tempat PPL",
    },
  ],

  // Foto Kegiatan PPL 2026 (Dashboard) — alternating rows
  fotoKegiatan: [
    { id: "fk1", judul: "Foto bersama mahasiswa PPL, DPL dan Jajaran SMPN 18 Surabaya", image: "/assets/dashboard/ppl-1.jpg" },
    { id: "fk2", judul: "Foto bersama mahasiswa PPL dan Kepala SMPN 18 Surabaya", image: "/assets/dashboard/ppl-2.jpg" },
    { id: "fk3", judul: "Foto bersama mahasiswa PPL dan Waka Kurikulum SMPN 18 Surabaya", image: "/assets/dashboard/ppl-4.jpg" },
    { id: "fk4", judul: "Foto bersama mahasiswa PPL dan Waka Kesiswaan SMPN 18 Surabaya", image: "/assets/dashboard/ppl-5.jpg" },
    { id: "fk5", judul: "Foto bersama mahasiswa PPL dan Waka Humas SMPN 18 Surabaya", image: "/assets/dashboard/ppl-3.jpg" },
    { id: "fk6", judul: "Foto bersama mahasiswa PPL dan Waka Sarana dan Prasarana SMPN 18 Surabaya", image: "/assets/dashboard/ppl-6.jpg" },
    { id: "fk7", judul: "Foto bersama mahasiswa PPL dan Kepala Tata Usaha SMPN 18 Surabaya", image: "/assets/dashboard/ppl-7.jpg" },
  ],

  artefak: {
    judul: "Analisis Artefak Pembelajaran",
    sekolah: "SMPN 18 Surabaya",
    badge: "Portofolio sebagai Pendidik",
    heroImage: "/assets/artefak/class-1.jpg",
    // Foto slideshow (4:5) di atas "Variasi Model Pembelajaran"
    fotoModel: [
      "/assets/artefak/artefak-slide-1.png",
      "/assets/artefak/artefak-slide-2.png",
      "/assets/artefak/artefak-slide-3.png",
    ],
    kendala: {
      judul: "Kendala Selama Penyusunan",
      intro:
        "Selama proses penyusunan produk pembelajaran di kelas VIII, saya menemukan beberapa kendala yaitu:",
      items: [
        { judul: "Keberagaman Murid", isi: "Kemampuan murid yang heterogen dalam memahami materi menuntut guru untuk merancang pembelajaran yang dapat mengakomodasi semua tingkat pemahaman." },
        { judul: "Keterbatasan Waktu", isi: "Kegiatan diskusi kelompok dan presentasi membutuhkan waktu yang lebih panjang, sehingga alokasi waktu pembelajaran perlu diatur dengan cermat agar tujuan tercapai." },
        { judul: "Media & Akses", isi: "Penggunaan media berbasis online membutuhkan koneksi yang stabil, sehingga perlu alternatif media agar pembelajaran tetap berjalan tanpa kendala." },
      ],
    },
    bannerNavy:
      "Kendala-kendala tersebut menjadi bahan pembelajaran bagi saya untuk terus meningkatkan kualitas perencanaan pembelajaran di masa mendatang.",
    teoriPedagogik: {
      judul: "Teori Pedagogik",
      intro:
        "Dalam menyusun produk pembelajaran, saya menerapkan beberapa teori dan konsep pedagogik yaitu:",
      items: [
        { judul: "Teori Konstruktivisme (Vygotsky & Piaget)", isi: "Pembelajaran berpusat pada murid. Murid membangun sendiri pemahamannya melalui pengalaman dan interaksi langsung, dengan guru sebagai fasilitator." },
        { judul: "Teori Belajar Sosial (Bandura)", isi: "Pembelajaran yang dirancang khususnya pada saat kegiatan diskusi dan presentasi kelompok, di mana murid belajar melalui observasi dan interaksi sosial." },
        { judul: "Student-Centered Learning (SCL)", isi: "Susunan produk pembelajaran dirancang dan dilaksanakan berdasarkan prinsip pembelajaran yang berpusat pada murid dan kebutuhan belajarnya." },
        { judul: "Pendekatan Kurikulum Merdeka", isi: "Keseluruhan produk pembelajaran disusun sesuai pendekatan Kurikulum Merdeka yang memberi keleluasaan dan fleksibilitas sesuai kebutuhan murid." },
      ],
    },
    modelPembelajaran: {
      judul: "Variasi Model Pembelajaran",
      intro:
        "Seluruh produk pembelajaran saya dirancang menggunakan variasi model pembelajaran yaitu:",
      items: [
        { judul: "Project Based Learning (PjBL)", isi: "Digunakan untuk menghasilkan produk pembelajaran melalui proyek, sehingga murid mampu berpikir kritis dan menghasilkan karya nyata." },
        { judul: "Problem Based Learning (PBL)", isi: "Murid diajak memecahkan masalah nyata yang relevan, sehingga melatih kemampuan analisis dan kolaborasi." },
        { judul: "Discovery Learning", isi: "Murid menemukan konsep secara mandiri melalui eksplorasi, sehingga belajar menjadi lebih bermakna dan menyenangkan." },
      ],
    },
    faktorKeberhasilan: {
      judul: "Faktor Keberhasilan",
      intro:
        "Meskipun terdapat kendala, pelaksanaan pembelajaran secara keseluruhan menunjukkan beberapa keberhasilan yang dapat diapresiasi yaitu:",
      items: [
        { judul: "Perencanaan Matang", isi: "Perencanaan yang sistematis memudahkan proses pembelajaran sehingga tujuan pembelajaran tercapai." },
        { judul: "Keterlibatan Aktif", isi: "Murid aktif terlibat dalam menyampaikan pendapat dan terlibat dalam kegiatan pembelajaran tanpa tekanan." },
        { judul: "Media Pembelajaran", isi: "Variasi media membuat pembelajaran lebih menarik dan mendukung pencapaian tujuan." },
        { judul: "Pengelolaan Kelas", isi: "Suasana kelas yang kondusif membuat pembelajaran berjalan lancar dan menyenangkan." },
        { judul: "Interaksi Guru-Siswa", isi: "Interaksi yang berlangsung dua arah membangun kedekatan dan kenyamanan murid dalam belajar." },
      ],
    },
    rencanaPerubahan: {
      judul: "Rencana Perubahan",
      body: [
        "Produk pembelajaran yang disusun perlu fleksibel dan dapat disesuaikan dengan kondisi kelas yang beragam. Perubahan dapat dilakukan melalui pengelolaan kelas yang lebih adaptif dan memodifikasi alokasi waktu.",
        "Media pembelajaran dapat dibuat lebih bervariasi, lengkap, dan fleksibel. Penggunaan media alternatif menjadi penting agar fleksibilitas tetap terjaga meski terdapat kendala teknologi.",
        "Selain itu, peningkatan kegiatan apersepsi dan penyampaian tujuan pembelajaran akan terus dilakukan agar pembelajaran semakin bermakna dan sesuai dengan kebutuhan murid.",
      ],
      image: "/assets/artefak/class-2.jpg",
    },
  },

  siklus: [
    { id: "s1", label: "Siklus 1", cover: "/assets/lampiran/siklus 1-1.jpg", galeri: ["/assets/lampiran/siklus 1-1.jpg", "/assets/lampiran/siklus 1-2.jpg"], dokumen: dokumenSiklus(1) },
    { id: "s2", label: "Siklus 2", cover: "/assets/lampiran/siklus 2-1.jpg", galeri: ["/assets/lampiran/siklus 2-1.jpg", "/assets/lampiran/siklus 2-2.jpg"], dokumen: dokumenSiklus(2) },
    { id: "s3", label: "Siklus 3", cover: "/assets/lampiran/siklus 3-1.jpg", galeri: ["/assets/lampiran/siklus 3-1.jpg", "/assets/lampiran/siklus 3-2.jpg"], dokumen: dokumenSiklus(3) },
  ],

  // Halaman Analisis Mendalam Artefak — materi verbatim dari Tambahan.docx
  analisisMendalam: {
    judul: "Hasil Analisis Mendalam",
    subjudul:
      "Telaah mendalam perangkat pembelajaran tiap siklus: modul ajar, media, hasil kerja murid (LKPD), dan penilaian guru pamong.",
    // Foto mind mapping (1920×1080). Taruh di: public/assets/analisis-mendalam/mindmap.jpg
    mindmap: "/assets/analisis-mendalam/mindmap.jpg",
    siklus: [
      {
        id: "am1",
        label: "Siklus 1",
        cover: "/assets/lampiran/mendalam (1).png",
        analisis: [
          {
            judul: "Analisis Modul Ajar",
            ikon: "book",
            bagian: [
              {
                label: "Konteks",
                teks: "Siklus 1 menjadi fondasi pembelajaran teks pidato yang dirancang dalam dua pertemuan dengan model berbeda namun saling melengkapi. Pertemuan pertama mengusung Problem-Based Learning untuk mengenalkan struktur pidato (pembuka, isi, penutup), sementara pertemuan kedua menerapkan Project-Based Learning untuk melatih analisis isi pidato berupa fakta, data, opini, dan kata ilmiah pada elemen Membaca dan Memirsa.",
              },
              {
                label: "Tujuan",
                teks: "Mendorong pemahaman murid dari sekadar mengenal pidato menuju kemampuan mengidentifikasi dan menganalisis unsur-unsur pembangunnya, sebagai pijakan awal sebelum masuk ke kompetensi yang lebih tinggi.",
              },
              {
                label: "Kelebihan",
                teks: "Pemanfaatan teknologi yang kaya dan kontekstual menjadi kekuatan utama, melalui game ular tangga Genially, kuis Zep Quiz, dan pembuatan poster Canva yang menjawab minat murid terhadap pembelajaran interaktif. Penerapan scaffolding lewat pertanyaan pengarah dan pendampingan kelompok juga berjalan baik, serta asesmen disusun berlapis (awal, proses, akhir) dengan rubrik yang jelas.",
              },
              {
                label: "Kekurangan",
                teks: "Alokasi waktu beberapa tahap kurang realistis, terlihat pada fase evaluasi yang hanya diberi satu menit untuk lima aktivitas. Masalah dalam fase PBL juga lebih menyerupai permainan menyusun potongan acak daripada masalah autentik dunia nyata. Beban kognitif pertemuan kedua tergolong tinggi karena menggabungkan analisis empat unsur, pembuatan poster, dan Gallery Walk dalam waktu terbatas.",
              },
              {
                label: "Kajian Teori",
                teks: "Penerapan scaffolding dan kerja kelompok mencerminkan teori konstruktivisme sosial Vygotsky, khususnya konsep Zone of Proximal Development. Pemanfaatan beragam media digital menunjukkan integrasi Technological Pedagogical Content Knowledge (TPACK).",
              },
            ],
          },
          {
            judul: "Analisis Media Pembelajaran",
            ikon: "slides",
            isi: "Media dirancang untuk tahap memahami dan mengaplikasi, menampilkan materi struktur pidato melalui PPT dan permainan ular tangga edukatif berbasis Genially sebagai stimulus. Tujuannya agar siswa menemukan bagian pembuka, isi, dan penutup secara mandiri, lalu menyusunnya kembali setelah menjawab soal dalam game. Kelebihannya adalah visualisasi struktur pidato yang jelas sehingga pembelajaran konseptual menjadi menyenangkan, sekaligus mengintegrasikan lintas disiplin TIK dan PJOK. Kekurangannya adalah keaktifan siswa yang belum optimal pada praktik pertama serta kondisi guru yang masih sedikit bingung—hal lazim pada praktik perdana. Secara teoretis, media ini mencerminkan Konstruktivisme melalui penemuan terbimbing, Game-Based Learning untuk motivasi intrinsik, serta pemanfaatan teknologi spesifik-konten (TPACK).",
          },
          {
            judul: "Analisis Hasil Kerja Murid (LKPD)",
            ikon: "pencil",
            isi: "Hasil kerja berupa LKPD kelompok: murid mengidentifikasi topik dan tujuan pidato, lalu mengisi tabel struktur beserta bukti dan tabel identifikasi fakta, data, opini, serta kata ilmiah pada teks “Masalah Sampah”. Tujuan untuk menguji kemampuan siswa membedah anatomi teks pidato dan mengklasifikasikan unsur kebahasaan. Kelebihannya adalah struktur tabel yang memandu siswa secara bertahap dan keterkaitan langsung dengan teks konkret. Kekurangannya adalah belum adanya diferensiasi tingkat kesulitan teks, sehingga semua kelompok memikul beban kognitif yang sama tanpa mempertimbangkan asesmen diagnostik awal. Secara teoretis, hasil kerja ini menerapkan Prinsip Scaffolding melalui kerangka tabel dan taksonomi Bloom pada level menganalisis (C4).",
          },
          {
            judul: "Analisis Penilaian Guru Pamong (GP)",
            ikon: "star",
            isi: "Penilaian siklus 1 dilakukan pada praktik perdana untuk mengukur kesiapan perangkat dan pelaksanaan pembelajaran. Kelebihan yang dicatat adalah kelengkapan identitas, kesesuaian materi dengan kajian teori dan teknik scaffolding, serta media yang sesuai lingkungan belajar. Kekurangannya adalah perumusan tujuan yang belum terpisah, capaian pembelajaran yang belum utuh, dan pemilihan asesmen yang perlu lebih cermat. Secara teoretis, mencerminkan tahap survival/self-concerns dalam Teori Keprihatinan Guru (Fuller & Bown) serta keselarasan konstruktif (constructive alignment) yang masih perlu diperkuat pada perumusan tujuan dan asesmen.",
          },
        ],
      },
      {
        id: "am2",
        label: "Siklus 2",
        cover: "/assets/lampiran/mendalam (2).png",
        analisis: [
          {
            judul: "Analisis Modul Ajar",
            ikon: "book",
            bagian: [
              {
                label: "Konteks",
                teks: "Siklus 2 beralih ke elemen Berbicara dan Mempresentasikan menggunakan model Discovery Learning secara konsisten. Pertemuan pertama berfokus pada identifikasi kalimat persuasif dan ungkapan simpati melalui Game-Based Learning dengan produk mind map, sedangkan pertemuan kedua mengajak murid membandingkan teks pidato benar dan salah melalui Gallery Walk yang diperkaya peer assessment.",
              },
              {
                label: "Tujuan",
                teks: "Mengembangkan kemampuan berpikir kritis murid hingga ke ranah mengevaluasi yaitu level kognitif yang lebih tinggi dibanding siklus sebelumnya.",
              },
              {
                label: "Kelebihan",
                teks: "Materi disusun bertahap dan saling menyambung. Materi yang sudah dikuasai murid di Siklus 1 menjadi bekal untuk belajar di Siklus 2, sehingga murid belajar dari yang mudah ke yang lebih sulit secara runtut. Penyajian dua contoh teks pidato (yang benar dan yang salah) membantu murid lebih mudah membedakan mana pidato yang baik dan mana yang kurang tepat. Penambahan penilaian antarteman (peer assessment) juga melatih murid untuk menilai karya temannya sendiri.",
              },
              {
                label: "Kekurangan",
                teks: "Model Discovery Learning yang membiarkan murid menemukan konsep sendiri berisiko membuat murid salah paham jika bimbingan guru kurang kuat, apalagi karena perbedaan kalimat persuasif dan kalimat simpati cukup tipis. Selain itu, sebelum murid menilai temannya (peer assessment), sebaiknya mereka dilatih dulu cara menilai yang benar agar hasilnya lebih adil dan objektif.",
              },
              {
                label: "Kajian Teori",
                teks: "Langkah-langkah pembelajaran sudah mengikuti tahapan Discovery Learning dari Bruner secara berurutan dan rapi, yaitu memberi rangsangan awal, mengenali masalah, mengumpulkan data, membuktikan, lalu menarik kesimpulan. Penggunaan penilaian antarteman (peer assessment) dan Gallery Walk juga sesuai dengan teori Assessment as Learning (Black & Wiliam), yaitu menjadikan murid ikut aktif dalam menilai proses belajarnya. Selain itu, kegiatan kelompok ini menerapkan prinsip Cooperative Learning, di mana keberhasilan kelompok bergantung pada kerja sama semua anggota (saling membutuhkan satu sama lain).",
              },
            ],
          },
          {
            judul: "Analisis Media Pembelajaran",
            ikon: "slides",
            isi: "Media siklus 2 menyajikan dua gambar teks pidato (benar dan salah) serta memanfaatkan Canva untuk poster dan Zep Quiz/Wayground untuk kuis interaktif. Tujuan agar siswa membedakan teks pidato yang baik dari yang kurang tepat, lalu menyajikan analisis secara visual dan menarik. Kelebihannya adalah pendekatan komparatif “pidato benar vs salah” yang efektif membangun keterampilan berpikir tingkat tinggi (HOTS) serta variasi platform digital. Kekurangannya adalah penentuan jenis game yang perlu pertimbangan lebih matang agar selaras dengan tujuan. Secara teoretis, media siklus 2 mencerminkan pembelajaran berbasis perbandingan (compare-and-contrast), Konstruktivisme melalui penemuan konsep secara induktif, serta TPACK yang berkembang lebih variatif dibanding siklus pertama.",
          },
          {
            judul: "Analisis Hasil Kerja Murid (LKPD)",
            ikon: "pencil",
            isi: "Hasil kerja berupa mind map individu memuat pengertian, ciri, contoh, dan perbedaan kalimat persuasif serta ungkapan simpati, dilengkapi LKPD kelompok berupa tabel analisis dua teks pidato beserta bukti kutipan. Tujuan untuk menguji kemampuan siswa menyajikan konsep secara kreatif dan menganalisis teks secara kritis berbasis bukti. Kelebihannya adalah peer assessment yang melatih objektivitas serta tuntutan bukti kutipan yang mendorong analisis berbasis data. Kekurangannya adalah hasil asesmen diagnostik belum dimanfaatkan untuk mengelompokkan siswa, sehingga pengelompokan masih seragam. Secara teoretis, hasil kerja ini mencerminkan Discovery Learning, Asesmen Autentik melalui produk mind map, serta peer assessment sebagai bentuk assessment as learning.",
          },
          {
            judul: "Analisis Penilaian Guru Pamong (GP)",
            ikon: "star",
            isi: "Penilaian siklus 2 dilakukan untuk mengukur perbaikan setelah refleksi siklus pertama. Kelebihan yang dicatat adalah materi yang sesuai CP, media bervariasi mengikuti alur pembelajaran, serta penguasaan kelas yang lebih baik dibanding siklus pertama. Kekurangannya adalah diferensiasi sumber belajar yang belum mendalam, penentuan game yang perlu pertimbangan, serta sebagian siswa yang belum berkesempatan presentasi. Secara teoretis, hal ini menunjukkan pergeseran mahasiswa dari tahap survival menuju task concerns dalam Teori Keprihatinan Guru (Fuller & Bown), sekaligus membuktikan efektivitas siklus refleksi Kemmis & McTaggart.",
          },
        ],
      },
      {
        id: "am3",
        label: "Siklus 3",
        cover: "/assets/lampiran/mendalam (3).png",
        analisis: [
          {
            judul: "Analisis Modul Ajar",
            ikon: "book",
            bagian: [
              {
                label: "Konteks",
                teks: "Siklus 3 menjadi puncak dari seluruh rangkaian pembelajaran teks pidato dan menggunakan model Project-Based Learning (pembelajaran berbasis proyek) secara penuh di kedua pertemuan. Pada pertemuan pertama, murid belajar Menulis dengan menyusun teks pidato karya sendiri menggunakan teknik Think-Pair-Share (berpikir sendiri, berdiskusi berpasangan, lalu berbagi). Pada pertemuan kedua, murid masuk ke tahap Berbicara dan Mempresentasikan, yaitu membacakan pidato buatannya di depan kelas dengan memperhatikan kejelasan pengucapan, nada suara, gerak tubuh, dan kontak mata dengan pendengar.",
              },
              {
                label: "Tujuan",
                teks: "Mengajak murid ke ranah produktif tertinggi, yaitu mencipta karya orisinal sekaligus mengkomunikasikannya secara nyata kepada publik sebagai puncak proyek.",
              },
              {
                label: "Kelebihan",
                teks: "Siklus 3 adalah siklus yang paling menyatu dan saling terhubung. Hal ini terlihat dari refleksi di akhir pembelajaran yang merangkum seluruh perjalanan belajar murid, mulai dari memahami, menganalisis, menulis, sampai menyampaikan pidato. Penerapan pembelajaran berbasis proyek (PjBL) di siklus ini juga paling nyata dan utuh karena memuat pertanyaan pemandu, kegiatan mencari tahu yang berkelanjutan, karya buatan murid sendiri, kebebasan memilih topik dan metode pidato, proses perbaikan karya, serta penampilan di depan orang banyak. Selain itu, perhatian terhadap sisi sosial dan emosional murid juga terlihat jelas melalui ice breaking penyemangat (seperti meneriakkan “Aku siap, aku bisa, aku tampil!”) dan suasana kelas yang saling menghargai.",
              },
              {
                label: "Kekurangan",
                teks: "Pertama, alokasi waktu untuk menulis pidato secara utuh terhitung sempit, sehingga lebih realistis jika kegiatan menulis dilanjutkan sebagai penugasan terbimbing di luar jam pelajaran. Kedua, pemberian umpan balik secara individu membutuhkan waktu yang cukup besar, sehingga perlu pengelolaan waktu yang cermat agar setiap murid tetap mendapat masukan yang memadai. Ketiga, terdapat kekeliruan pada pembobotan rubrik metode pidato yang menempatkan keempat metode sebagai tingkatan skor, padahal metode pidato sejatinya merupakan pilihan strategi yang setara, bukan jenjang kualitas.",
              },
              {
                label: "Kajian Teori",
                teks: "Siklus ini sudah memenuhi standar pembelajaran berbasis proyek yang baik. Tahapan menulisnya juga mencerminkan teori Process Writing Approach, yaitu menulis secara bertahap mulai dari menyiapkan ide (prapenulisan), membuat draf, memperbaiki tulisan (revisi), hingga mempublikasikannya. Selain itu, alur kegiatan murid mulai dari tampil, merefleksikan penampilan, menyimpulkan, hingga merekam ulang pidato sudah mencerminkan teori Experiential Learning (Kolb), yaitu belajar melalui pengalaman langsung.",
              },
            ],
          },
          {
            judul: "Analisis Media",
            ikon: "slides",
            isi: "Media siklus 3 dirancang untuk dua tahap: menstimulus penulisan pidato melalui pertanyaan pemantik tentang topik, serta menayangkan rubrik penilaian dan cuplikan video pembicara publik sebagai model unjuk kerja. Tujuannya agar murid memahami struktur dan teknik penulisan pidato, lalu mengetahui standar penampilan yang baik sebelum tampil. Kelebihannya adalah pemodelan (modeling) melalui video pembicara nyata, transparansi rubrik yang membantu siswa memahami kriteria sejak awal, serta pemanfaatan video rekaman sebagai media refleksi diri. Kekurangannya adalah keterbatasan waktu guru untuk menyunting dan memberikan umpan balik mendalam. Secara teoretis, media ini mencerminkan pemodelan dalam Teori Belajar Sosial, Asesmen Autentik melalui rubrik performa, serta Konstruktivisme melalui penyusunan gagasan secara mandiri.",
          },
          {
            judul: "Analisis Hasil Kerja Murid (LKPD)",
            ikon: "pencil",
            isi: "Hasil kerja berupa LKPD individu memuat rencana pidato (judul, topik, tujuan, metode, alasan), kerangka pidato terstruktur, serta lembar peer assessment dan catatan persiapan tampil. Tujuannya menguji kemampuan murid menerapkan teori struktur dan kebahasaan pidato ke dalam produk tulisan utuh yang dibacakan. Kelebihannya adalah asesmen autentik berbasis produk dan performa, kebebasan memilih topik dan metode sebagai bentuk diferensiasi produk, serta peer assessment yang melatih apresiasi santun antarteman. Kekurangannya adalah tuntutan ketelitian tinggi bagi guru dalam mengoreksi aspek mikro kebahasaan (ejaan, tanda baca, keefektifan kalimat). Secara teoretis, hasil kerja ini mencerminkan Project-Based Learning sebagai puncak proyek, Prinsip Scaffolding melalui kerangka pidato, serta Diferensiasi Produk melalui kebebasan memilih topik dan metode.",
          },
          {
            judul: "Analisis Penilaian Guru Pamong (GP)",
            ikon: "star",
            isi: "Penilaian siklus 3 dilakukan saat murid memproduksi dan membacakan pidato, untuk mengevaluasi keterhubungan teori dengan produk akhir. Kelebihan yang dicatat adalah tercapainya partisipasi total siswa, materi yang sangat sinkron dengan tujuan, serta umpan balik dan refleksi akhir yang optimal. Kekurangannya adalah perlunya kedisiplinan manajemen waktu yang lebih ketat (terutama durasi aktivitas dan pengumpulan tugas) serta peningkatan variasi game. Secara teoretis, kemampuan guru memandu siswa merumuskan kesimpulan mandiri menunjukkan keberhasilan Konstruktivisme, sedangkan keaktifan kolektif siswa merupakan dampak positif Project-Based Learning.",
          },
        ],
      },
    ],
  },

  // Halaman Refleksi Akhir PPLT — materi verbatim dari Tambahan.docx
  refleksi: {
    judul: "Refleksi Akhir PPLT",
    intro:
      "Setiap tahapan PPL Terbimbing meninggalkan jejak pembelajaran yang berbeda dan saling melengkapi.",
    sampul: "/assets/lampiran/sampul-1.jpg",
    fotoTengah: "/assets/dashboard/refleksi.png",
    blok: [
      {
        judul: "Hal yang telah dipelajari",
        ikon: "book",
        paragraf: [
          "Pada tahap orientasi dan observasi, saya belajar bahwa seorang guru tidak pernah memasuki kelas dengan tangan kosong. Saya belajar mengelola kelas, membangun kedekatan dengan murid, dan membaca dinamika ruang belajar dari guru pamong, sekaligus mengenali keberagaman karakter murid kelas VIII.",
          "Pada tahap asistensi, saya berlatih menerjemahkan teori yang diperoleh di bangku perkuliahan ke dalam perangkat pembelajaran yang nyata. Saya berlatih menyusun modul, merumuskan tujuan berbasis taksonomi Bloom, serta menyiapkan media dan asesmen. Tahap ini mengajarkan saya bahwa perencanaan yang matang adalah separuh dari keberhasilan pembelajaran.",
          "Pada tahap praktik, seluruh persiapan diuji dalam situasi nyata. Melalui tiga siklus, saya menerapkan Problem-Based Learning, Project-Based Learning, dan Discovery Learning yang dipadu Game-Based Learning. Selain itu, saya belajar bahwa keterampilan berbahasa dapat dibangun secara utuh dan bertahap mulai dari memahami struktur teks pidato, menganalisis isinya, hingga akhirnya murid mampu menulis dan membacakan pidato karya mereka sendiri dengan penuh percaya diri.",
          "Pelajaran paling membekas yaitu saya belajar bahwa refleksi adalah jantung dari pertumbuhan seorang guru. Setiap selesai mengajar, saya menimbang kembali apa yang berhasil dan apa yang belum, lalu memperbaikinya pada siklus berikutnya. Perjalanan inilah yang membuat saya tumbuh.",
        ],
      },
      {
        judul: "Pengalaman menantang dan solusi",
        ikon: "spark",
        paragraf: [
          "Setiap siklus menghadirkan tantangannya sendiri, dan setiap tantangan saya menemukan pelajaran untuk memperbaiki diri.",
          "Pada Siklus 1, manajemen waktu yang meleset dan koneksi internet tidak stabil membuat refleksi serta post-test terpotong. Solusinya, saya menetapkan batas waktu lebih tegas dan menyiapkan media non-digital sebagai cadangan.",
          "Pada Siklus 2, sebagian murid sulit membedakan ungkapan simpati dan kalimat persuasif, dan sebagian murid belum menuntaskan produk mind map mereka, serta peer assessment belum berstandar jelas. Solusinya, saya menyusun petunjuk permainan tertulis, melengkapi peer assessment dengan rubrik objektif, dan menyeimbangkan media digital dengan non-digital.",
          "Pada Siklus 3, sebagian murid kesulitan memilih metode pidato dan belum semua berkesempatan tampil. Solusinya, saya memberi scaffolding bertahap, menyusun jadwal tampil yang merata, serta menyiapkan rubrik penilaian diri dan teman. Hasilnya membanggakan yaitu murid yang semula malu kini berani tampil dengan percaya diri.",
        ],
      },
      {
        judul: "Umpan balik atau saran konstruktif",
        ikon: "hands",
        paragraf: [
          "Diskusi refleksi akhir bersama guru pamong dan dosen pembimbing menghasilkan empat masukan. Pertama, terus mematangkan manajemen waktu, khususnya pada fase pembuatan dan pengumpulan tugas. Kedua, memperkuat diferensiasi pembelajaran dengan menjadikan hasil asesmen diagnostik sebagai dasar nyata merancang pembelajaran aspek yang belum sepenuhnya terlihat sepanjang tiga siklus. Ketiga, menggunakan media yang bervariasi agar selalu selaras dengan tujuan, bukan sekadar menarik. Keempat, menjaga kejelasan rubrik asesmen dan pemerataan kesempatan bagi seluruh murid.",
        ],
      },
    ],
    penutup: {
      judul: "Penutup",
      paragraf: [
        "Tiga siklus PPL Terbimbing mengajarkan saya bahwa menjadi guru adalah proses belajar yang tak pernah usai. Saya menyaksikan murid-murid bertumbuh, dan saya pun tumbuh bersama mereka. Setiap kekurangan bukanlah kegagalan, melainkan kesempatan untuk menjadi lebih baik. Dengan bekal ini, saya melangkah menuju PPL Mandiri dengan keyakinan yang lebih besar dan tekad menjadi guru yang mengajar sekaligus menginspirasi.",
      ],
      quote: {
        teks: "Berani berbicara adalah langkah pertama untuk mengubah dunia. Teruslah berlatih dan percaya diri, karena suara kalian berharga.",
        oleh: "pesan yang saya sampaikan kepada murid, dan kini menjadi pengingat bagi diri saya sendiri",
      },
    },
  },

  // Peta Penilaian (Dashboard) — pemetaan halaman per tugas untuk memudahkan dosen menilai
  petaPenilaian: {
    judul: "Peta Penilaian",
    subjudul:
      "Panduan cepat untuk dosen — kelompok halaman penilaian per tugas. Klik nama halaman untuk membukanya.",
    groups: [
      {
        id: "lk4",
        kode: "LK.4 PPLT",
        judul: "Lembar Kerja 4 — PPL Terbimbing",
        ikon: "document",
        items: [
          { label: "Profil Mahasiswa", href: "/profil" },
          { label: "Artefak", href: "/lampiran" },
          { label: "Video", href: "/video" },
          { label: "Analisis Mendalam Artefak", href: "/analisis-mendalam" },
          { label: "Penilaian Guru Pamong", href: "/lampiran-penilaian" },
          { label: "Refleksi", href: "/refleksi" },
          { label: "Model Guru", href: "/model-guru" },
          { label: "Dokumentasi", href: "/dokumentasi" },
        ],
      },
      {
        id: "uts",
        kode: "UTS",
        judul: "Ujian Tengah Semester",
        ikon: "pencil",
        items: [
          { label: "Profil Mahasiswa", href: "/profil" },
          { label: "Artefak", href: "/lampiran" },
          { label: "Video", href: "/video" },
          { label: "Analisis Artefak", href: "/artefak" },
          { label: "Analisis Mendalam Artefak", href: "/analisis-mendalam" },
          { label: "Penilaian Guru Pamong", href: "/lampiran-penilaian" },
          { label: "Refleksi", href: "/refleksi" },
          { label: "Model Guru", href: "/model-guru" },
          { label: "Dokumentasi", href: "/dokumentasi" },
        ],
      },
      {
        id: "uas",
        kode: "UAS",
        judul: "Ujian Akhir Semester",
        ikon: "star",
        items: [
          { label: "Profil Mahasiswa", href: "/profil" },
          { label: "Refleksi Akhir PPLT", href: "/refleksi" },
          { label: "Filosofi Mengajar", href: "/filosofi" },
          { label: "Dokumentasi", href: "/dokumentasi" },
        ],
      },
    ],
  },

  // Halaman Filosofi Mengajar — materi verbatim dari Tambahan.docx (3 paragraf)
  filosofi: {
    judul: "Filosofi Mengajar",
    // Foto mind mapping (1920×1080). Taruh di: public/assets/filosofi/mindmap.jpg
    mindmap: "/assets/filosofi/mindmap.jpg",
    intro:
      "Cara saya memaknai peran sebagai guru — menuntun, menghadirkan pembelajaran bermakna, dan terus bertumbuh bersama murid.",
    blok: [
      {
        judul: "Menuntun, Bukan Menuntut",
        foto: "/assets/model-guru/filosofi 1.jpg",
        teks: "Bagi saya mengajar bukan hanya menyampaikan materi saja, tetapi proses membimbing, memahami dan memanusiakan murid. Saya percaya bahwa setiap proses memiliki waktunya sendiri untuk bertumbuh. Keyakinan inilah yang menjadi dasar cara saya mengajar bahwa setiap murid punya musim mekarnya masing-masing, dan tugas saya sebagai guru bukan memaksa mereka tumbuh seragam, melainkan menyediakan ruang yang aman dan bermakna agar mereka berkembang sesuai potensinya. Pandangan ini sejalan dengan pemikiran Ki Hajar Dewantara bahwa pendidikan adalah menuntun, bukan menuntut. Selama proses observasi, asistensi, hingga praktik mengajar, keyakinan ini semakin kuat ketika saya menyaksikan murid yang awalnya malu dan ragu perlahan berani membacakan pidato karyanya sendiri. Dari situ saya sadar, keberanian itu bukan saya yang memberi tetapi sudah ada dalam diri mereka, dan saya hanya hadir untuk menyalakannya.",
      },
      {
        judul: "Belajar yang Bermakna",
        foto: "/assets/model-guru/filosofi 2.jpg",
        teks: "Saya juga meyakini bahwa pembelajaran yang paling membekas adalah yang dekat dengan kehidupan murid dan melibatkan mereka secara langsung. Karena itu saya berusaha merancang kegiatan yang menyenangkan dan bermakna lewat permainan, diskusi, dan karya nyata, agar murid tidak sekadar tahu materi, tetapi mampu menggunakannya untuk menyuarakan gagasan mereka. Filosofi ini berkaitan dengan teori konstruktivisme yang menyatakan bahwa pengetahuan dibangun melalui pengalaman dan interaksi belajar. Selaras dengan prinsip learning by doing dari John Dewey dan konsep scaffolding Vygotsky, di mana guru menemani murid mencapai kemampuan yang sebelumnya tak mereka kira sanggup mereka raih.",
      },
      {
        judul: "Tumbuh Tanpa Henti",
        foto: "/assets/model-guru/filosofi 3.jpg",
        teks: "Bagi saya, menjadi guru juga berarti tidak pernah berhenti belajar. Setiap kekurangan dalam pembelajaran bukan kegagalan, melainkan refleksi untuk memperbaiki diri. Dengan pribadi yang ceria, disiplin, bertanggung jawab, dan senang belajar hal baru, saya bercita-cita menjadi guru yang kehadirannya dirindukan murid. Guru yang mengajar dengan hati, menuntun dengan ilmu, dan terus bertumbuh bersama murid-muridnya.",
      },
    ],
  },

  // Halaman Lampiran Penilaian: 1 kartu PDF Penilaian Guru Pamong per siklus.
  // ID Drive diambil dari driveBySiklus (lihat atas) agar tidak duplikat.
  lampiranPenilaian: {
    judul: "Penilaian Guru Pamong",
    subjudul:
      "Lembar penilaian dari guru pamong untuk setiap siklus pembelajaran. Klik kartu untuk membuka dokumen PDF.",
    items: [
      { id: "pgp1", siklus: "Siklus 1", driveFileId: driveBySiklus[1].penilaian },
      { id: "pgp2", siklus: "Siklus 2", driveFileId: driveBySiklus[2].penilaian },
      { id: "pgp3", siklus: "Siklus 3", driveFileId: driveBySiklus[3].penilaian },
    ],
  },

  video: [
    { id: "s1b1", judul: "Video Praktik Pembelajaran Siklus 1 – Bagian 1", deskripsi: deskripsiVideo(1), kategori: "Siklus 1", youtubeId: "ZbHwZPxn2C8" },
    { id: "s1b2", judul: "Video Praktik Pembelajaran Siklus 1 – Bagian 2", deskripsi: deskripsiVideo(2), kategori: "Siklus 1", youtubeId: "ywqVIgzwsLk" },
    { id: "s2b1", judul: "Video Praktik Pembelajaran Siklus 2 – Bagian 1", deskripsi: deskripsiVideo(1), kategori: "Siklus 2", youtubeId: "jCx9DWiggDA" },
    { id: "s2b2", judul: "Video Praktik Pembelajaran Siklus 2 – Bagian 2", deskripsi: deskripsiVideo(2), kategori: "Siklus 2", youtubeId: "IU2QuDgJHqw" },
    { id: "s3b1", judul: "Video Praktik Pembelajaran Siklus 3 – Bagian 1", deskripsi: deskripsiVideo(1), kategori: "Siklus 3", youtubeId: "-N0t5WcVhu8" },
    { id: "s3b2", judul: "Video Praktik Pembelajaran Siklus 3 – Bagian 2", deskripsi: deskripsiVideo(2), kategori: "Siklus 3", youtubeId: "f2m0ZDWOy7M" },
  ],

  dokumentasiIntro: {
    judul: "Menyemai Ilmu, Memanen Masa Depan",
    body: [
      "Dokumentasi ini merupakan refleksi visual dari kegiatan akademik yang menjadi wadah pengembangan diri selama program PPG. Melalui berbagai program kerja sama, pengabdian masyarakat, dan kegiatan sekolah, saya berkesempatan menumbuhkan karakter dan menebar kebermanfaatan.",
      "Setiap foto menyimpan antusiasme, kolaborasi, dan dedikasi yang menjadi bagian dari perjalanan membangun integritas moral di lingkungan SMP Negeri 18 Surabaya.",
    ],
    stats: [
      { angka: "8+", label: "Kategori Kegiatan" },
      { angka: "100%", label: "Terdokumentasi" },
    ],
  },

  // Section "Penarikan Kegiatan PPL" — 3 foto landscape (collage dinamis)
  penarikan: {
    judul: "Penarikan Kegiatan PPL",
    subjudul:
      "Momen penutup Praktik Pengalaman Lapangan bersama keluarga besar SMP Negeri 18 Surabaya.",
    foto: [
      "/assets/dokumentasi/akhir-1.jpg",
      "/assets/dokumentasi/akhir-2.jpg",
      "/assets/dokumentasi/akhir-3.jpg",
    ],
  },

  dokumentasi: [
    { id: "d1", judul: "Kegiatan Visitasi DPL ke SMPN 18 Surabaya", keterangan: "Resik Akademik", image: "/assets/dokumentasi/doc-3.jpg", tilt: -3 },
    { id: "d2", judul: "Foto bersama DPL SMP Negeri 18 Surabaya", keterangan: "Akademik 2026/2027", image: "/assets/dokumentasi/doc-4.jpg", tilt: 2 },
    { id: "d3", judul: "Kegiatan Peringatan Hari Kartini", keterangan: "Resik Akademik", image: "/assets/dokumentasi/doc-5.jpg", tilt: -2 },
    { id: "d4", judul: "Kebersamaan Bersama Siswa", keterangan: "Campus Life", image: "/assets/dokumentasi/doc-6.jpg", tilt: 3 },
    { id: "d5", judul: "Aksi Hijau — Kegiatan Peringatan Hari Bumi", keterangan: "Lingkungan SMPN 18 Surabaya", image: "/assets/dokumentasi/doc-7.jpg", tilt: -3 },
    { id: "d6", judul: "Kegiatan Bersama Seluruh Siswa", keterangan: "Resik Akademik", image: "/assets/dokumentasi/doc-8.jpg", tilt: 2 },
    { id: "d7", judul: "Kegiatan pembiasaan positif Upacara", keterangan: "SMPN 18 Surabaya", image: "/assets/dokumentasi/doc-9.jpg", tilt: -2 },
    { id: "d8", judul: "Kegiatan pembiasaan positif mengaji bersama", keterangan: "SMPN 18 Surabaya", image: "/assets/dokumentasi/doc-10.jpg", tilt: 3 },
    { id: "d9", judul: "Suasana Lingkungan SMP Negeri 18 Surabaya", keterangan: "Campus Life", image: "/assets/dokumentasi/doc-1.jpg", tilt: -2 },
    { id: "d10", judul: "Dokumentasi Kegiatan Pembelajaran", keterangan: "Campus Life", image: "/assets/dokumentasi/doc-2.jpg", tilt: 2 },
    { id: "d11", judul: "Pembagian MBG", keterangan: "Campus Life", image: "/assets/dokumentasi/dok-mbg.jpg", tilt: -3 },
    { id: "d12", judul: "Senam Bersama", keterangan: "Campus Life", image: "/assets/dokumentasi/dok-senam.jpg", tilt: 3 },
  ],

  modelGuru: {
    judul: "Model Guru Yang Di Tuju",
    pertanyaan: "Harus Seperti Apa Seorang Guru Itu…?",
    badges: ["Profesional", "Inovasi", "Cerdas", "Social Learning"],
    fotoHero: "/assets/model-guru/guru-1.jpg",
    // Sampul: 4 foto berjejer di bagian paling atas halaman Model Guru
    galeri: [
      { foto: "/assets/model-guru/model-1.png", label: "Profesional" },
      { foto: "/assets/model-guru/model-2.png", label: "Inovatif" },
      { foto: "/assets/model-guru/model-3.png", label: "Cerdas & Adaptif" },
      { foto: "/assets/model-guru/model-4.png", label: "Hangat & Inspiratif" },
    ],
    misi: {
      judul: "Misi Guru Profesional",
      body: [
        "Misi saya adalah menjadi guru yang menginspirasi, interaktif, dan menghadirkan makna. Melalui pembelajaran yang aktif, hangat, dan berpusat pada murid, saya berkomitmen menciptakan ruang belajar yang aman, menyenangkan, dan mendorong setiap murid untuk bertumbuh sesuai potensinya.",
      ],
      image: "/assets/model-guru/guru-2.jpg",
    },
    kompetensi: {
      judul: "Kompetensi Yang Saya Kembangkan",
      body: [
        "Sebagai calon pendidik, saya terus mengembangkan empat kompetensi guru agar mampu menghadirkan pembelajaran yang bermakna dan berkualitas bagi murid.",
      ],
      image: "/assets/model-guru/guru-3.jpg",
      cards: [
        { judul: "Kompetensi Pedagogik", isi: "Merancang pembelajaran yang aktif, bermakna, dan berpusat pada murid dengan memanfaatkan teknologi serta pendekatan yang sesuai kebutuhan belajar.", ikon: "spark" },
        { judul: "Kompetensi Profesional", isi: "Terus mengembangkan penguasaan materi dan wawasan pendidikan melalui pelatihan, refleksi diri, serta pengembangan teknologi pembelajaran guna meningkatkan kualitas diri sebagai pendidik profesional.", ikon: "book" },
        { judul: "Kompetensi Sosial", isi: "Membangun komunikasi yang hangat, kolaboratif, dan saling menghargai dengan murid, rekan sejawat, orang tua, dan lingkungan sekitar.", ikon: "hands" },
        { judul: "Kompetensi Kepribadian", isi: "Menjadi guru yang disiplin, berintegritas, ramah, dan teladan, sehingga mampu menjadi panutan dan inspirasi bagi murid dalam sikap maupun tindakan.", ikon: "heart" },
      ],
    },
    karakter: {
      judul: "Karakter Guru Profesional yang ingin dibangun",
      body: [
        "Misi saya adalah menjadi guru yang menginspirasi, interaktif, dan menghadirkan makna. Saya ingin membangun karakter yang melekat dalam setiap proses pembelajaran, agar kehadiran sebagai guru selalu memberi dampak positif bagi murid.",
      ],
      image: "/assets/model-guru/guru-4.jpg",
      cards: [
        { judul: "Inspiration", isi: "Guru yang kreatif, inspiratif, dan mampu menghadirkan pembelajaran yang menyenangkan serta bermakna.", ikon: "spark" },
        { judul: "Safe Haven", isi: "Guru yang memberi rasa aman dan nyaman bagi murid, sehingga mereka berani menyampaikan pikiran dan menghargai suara murid.", ikon: "heart" },
        { judul: "Adaptive Tech", isi: "Guru yang adaptif terhadap perkembangan teknologi dan inovasi pembelajaran.", ikon: "slides" },
        { judul: "Growth Mindset", isi: "Guru yang memiliki growth mindset dan menjadikan setiap kegagalan sebagai ruang untuk belajar dan bertumbuh.", ikon: "star" },
        { judul: "Self-Reflection", isi: "Guru yang senantiasa melakukan refleksi diri untuk menjadi pribadi dan pendidik yang lebih baik.", ikon: "mirror" },
      ],
    },
    quote: {
      teks: "Pendidikan bukan sekadar memberikan pengetahuan, tetapi menyalakan api rasa ingin tahu dan membangun karakter yang tangguh.",
      oleh: "Komitmen Pendidik",
    },
  },

  footer: {
    brand: "Portofolio",
    pesan:
      "Terima kasih sudah berkunjung di portofolio saya. Semua kegiatan ini dilakukan selama Program PPG Calon Guru 2026 di Universitas Katolik Widya Mandala Surabaya.",
    sosial: [
      { platform: "Instagram", handle: "@Ayu Wulansari", url: "https://www.instagram.com/ayuuwlns/" },
      { platform: "TikTok", handle: "@awbhrs31", url: "https://www.tiktok.com/@awbhrs1?is_from_webapp=1&sender_device=pc" },
      { platform: "YouTube", handle: "@AyuWulansari1", url: "https://www.youtube.com/@AyuWulansari1" },
    ],
  },

  portal: {
    ppl1: {
      eyebrow: "Bagian 1",
      judul: "PPL 1",
      desc: "Praktik Pengalaman Lapangan 1 — seluruh halaman portofolio.",
    },
    ppl2: {
      eyebrow: "Bagian 2",
      judul: "PPL 2",
      desc: "Praktik Pengalaman Lapangan 2 di SMPN 18 Surabaya — beranda & tiap siklus.",
    },
    ppg: {
      eyebrow: "Bagian 3",
      judul: "Seminar PPG",
      desc: "Seminar Pendidikan Profesi Guru 2026 — beranda, berkas, inovasi, mata kuliah, tugas & dokumentasi.",
    },
  },
};

export default content;
