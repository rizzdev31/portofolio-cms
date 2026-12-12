/**
 * Tipe data konten statis untuk Web Portfolio PPG.
 * Semua konten dipusatkan di `src/data/content.ts`.
 */

export interface NavItem {
  label: string;
  href: string;
}

export interface Pendidikan {
  jenjang: string; // "Pendidikan SD", dst.
  nama: string;
  tahun?: string;
  logo: string;
  mapsUrl?: string;
}

export interface DaerahCard {
  judul: string;
  deskripsi: string;
  image: string; // banner siap pakai dari desain
  /** ID video YouTube terkait keunikan ini (kosong → placeholder frame) */
  youtubeId: string;
}

export interface Quote {
  teks: string;
  oleh: string;
}

export interface Profil {
  nama: string;
  gelar: string;
  nim: string;
  program: string;
  bidangStudi: string;
  sapaan: string;
  deskripsi: string[];
  foto: {
    kebaya: string;
    graduation: string;
    wisuda: string;
    handsup: string;
    cheek: string;
  };
  intro: { judul: string; body: string[] };
  perkenalan: { judul: string; body: string[] };
  quoteKiHajar: Quote;
  pribadiBanner: string;
  riwayat: { judul: string; intro: string; pendidikan: Pendidikan[] };
  daerah: {
    judul: string;
    subjudul: string;
    body: string;
    monumen: string;
    cards: DaerahCard[];
  };
  pesan: Quote;
}

export interface Lokasi {
  id: string;
  nama: string;
  namaPendek: string;
  peran: string;
  alamat: string;
  logo: string;
  embedMapUrl: string;
  mapsLinkUrl: string;
  badge?: string;
  sectionEyebrow?: string;
  judulAwal?: string;
  judulHighlight?: string;
  judulAkhir?: string;
  sectionSubjudul?: string;
}

export interface FotoKegiatan {
  id: string;
  judul: string;
  image: string;
}

/** Halaman Artefak — analisis pembelajaran */
export interface KartuRingkas {
  judul: string;
  isi: string;
  ikon?: string;
}
export interface ArtefakAnalisis {
  judul: string;
  sekolah: string;
  badge: string;
  heroImage: string;
  /** Foto-foto untuk slideshow di atas "Variasi Model Pembelajaran" */
  fotoModel: string[];
  kendala: { judul: string; intro: string; items: KartuRingkas[] };
  bannerNavy: string;
  teoriPedagogik: { judul: string; intro: string; items: KartuRingkas[] };
  modelPembelajaran: { judul: string; intro: string; items: KartuRingkas[] };
  faktorKeberhasilan: { judul: string; intro: string; items: KartuRingkas[] };
  rencanaPerubahan: { judul: string; body: string[]; image: string };
}

/** Halaman Analisis Mendalam Artefak — per siklus */
export interface AnalisisItem {
  judul: string;
  ikon: string;
  /** paragraf tunggal (mode default) */
  isi?: string;
  /** sub-bagian terstruktur (mis. Konteks/Tujuan/Kelebihan/Kekurangan/Kajian Teori) */
  bagian?: { label: string; teks: string }[];
}
export interface AnalisisMendalamSiklus {
  id: string;
  label: string; // "Siklus 1"
  cover: string; // gambar card sampul materi
  analisis: AnalisisItem[]; // 4 sub-analisis (judul + ikon + isi/bagian)
}
export interface AnalisisMendalam {
  judul: string;
  subjudul: string;
  /** Foto mind mapping (16:9 / 1920×1080) di paling atas — bisa diklik (lightbox) */
  mindmap: string;
  siklus: AnalisisMendalamSiklus[];
}

/** Peta Penilaian (Dashboard) — pengelompokan halaman per tugas untuk dosen */
export interface PetaItem {
  label: string;
  href: string;
}
export interface PetaGroup {
  id: string; // anchor untuk sidebar (mis. "lk4")
  kode: string; // "LK.4 PPLT" / "UTS" / "UAS"
  judul: string;
  ikon: string;
  items: PetaItem[];
}
export interface PetaPenilaian {
  judul: string;
  subjudul: string;
  groups: PetaGroup[];
}

/** Halaman Refleksi Akhir PPLT */
export interface RefleksiBlok {
  judul: string;
  ikon: string;
  paragraf: string[];
}
export interface Refleksi {
  judul: string;
  intro: string;
  sampul: string; // foto sampul/cover
  fotoTengah: string; // foto di tengah layout
  blok: RefleksiBlok[];
  penutup: { judul: string; paragraf: string[]; quote: Quote };
}

/** Halaman Filosofi Mengajar — tiap blok: 1 card gambar + teks materi */
export interface FilosofiBlok {
  judul: string;
  foto: string;
  teks: string;
}
export interface Filosofi {
  judul: string;
  intro: string;
  /** Foto mind mapping (16:9 / 1920×1080) di paling atas — bisa diklik (lightbox) */
  mindmap: string;
  blok: FilosofiBlok[];
}

export type JenisLampiran =
  | "Modul Ajar"
  | "LKPD"
  | "PPT"
  | "Penilaian Guru Pamong"
  | "Produk Siswa";

/** Satu pilihan file (untuk dokumen yang punya >1 PDF, mis. Produk Siswa) */
export interface LampiranFile {
  judul: string;
  driveFileId: string;
}

export interface LampiranDoc {
  jenis: JenisLampiran;
  judul: string;
  subjudul: string;
  /** ID file Google Drive — URL preview/view dibangun di komponen (kosong = placeholder) */
  driveFileId: string;
  aksi: "View PDF" | "View Gallery";
  /** Bila berisi >1 file → klik kartu memunculkan pilihan PDF dulu (mis. Produk Siswa) */
  files?: LampiranFile[];
}

export interface Siklus {
  id: string;
  label: string; // "Siklus 1"
  cover: string; // gambar cover (mis. teks-pidato)
  galeri: string[]; // foto kelas
  dokumen: LampiranDoc[];
}

export interface Video {
  id: string;
  judul: string;
  deskripsi: string;
  kategori: string;
  youtubeId: string;
}

/** Satu kartu PDF Penilaian Guru Pamong per siklus (halaman Lampiran Penilaian) */
export interface PenilaianItem {
  id: string;
  siklus: string;
  /** ID file Google Drive PDF (kosong → kartu placeholder) */
  driveFileId: string;
}
export interface LampiranPenilaian {
  judul: string;
  subjudul: string;
  items: PenilaianItem[];
}

export interface Dokumentasi {
  id: string;
  judul: string;
  keterangan?: string;
  image: string;
  tilt?: number; // derajat kemiringan (scrapbook)
}

/** Section "Penarikan Kegiatan PPL" di halaman Dokumentasi */
export interface Penarikan {
  judul: string;
  subjudul: string;
  foto: string[]; // 3 foto landscape
}

export interface ModelGuruCard {
  judul: string;
  isi: string;
  ikon: string;
}

export interface ModelGuru {
  judul: string; // dua kata: ditandai pink di komponen
  pertanyaan: string;
  badges: string[];
  fotoHero: string;
  /** Sampul: 4 foto berjejer di paling atas halaman Model Guru */
  galeri: { foto: string; label: string }[];
  misi: { judul: string; body: string[]; image: string };
  kompetensi: { judul: string; body: string[]; image: string; cards: ModelGuruCard[] };
  karakter: { judul: string; body: string[]; image: string; cards: ModelGuruCard[] };
  quote: Quote;
}

export interface SosialMedia {
  platform: string;
  handle: string;
  url: string;
}

export interface Footer {
  brand: string;
  pesan: string;
  sosial: SosialMedia[];
}

export interface PortalKartu {
  eyebrow: string;
  judul: string;
  desc: string;
  /** Tombol link kecil di dalam kartu (opsional — fallback ke default bila kosong) */
  pills?: { label: string; href: string }[];
}

export interface SiteContent {
  meta: {
    nama: string;
    gelar: string;
    program: string;
    tahun: string;
    kampus: string;
    sekolah: string;
  };
  logos: {
    ppg: string;
    kemendikbud: string;
    ukwms: string;
  };
  /** Hero Dashboard: video looping (kosongkan/biarkan → fallback kolase foto) */
  hero: {
    video: string;
    poster: string;
    /** Video pada kartu "Hai.. Namaku" (kosong → placeholder) */
    introVideo: string;
    introPoster: string;
    /** Video pada Profil section "Mari berkenalan" (portrait 4:5, kosong → placeholder) */
    profilVideo: string;
    profilPoster: string;
    /** Video pada Profil section "Aku Ayu" (landscape 16:9, kosong → placeholder) */
    akuVideo: string;
    akuPoster: string;
    /** Video MP4 looping di atas section "Keunikan Daerahku" (kosong → placeholder) */
    daerahVideo: string;
    daerahPoster: string;
    /** Video card pada Profil section "Sedikit Pesan…" (portrait, kosong → placeholder) */
    pesanVideo: string;
    pesanPoster: string;
    /** Video card di Footer (landscape 1920×1080, kosong → placeholder) */
    footerVideo: string;
    footerPoster: string;
  };
  nav: NavItem[];
  profil: Profil;
  lokasi: Lokasi[];
  /** Foto sampul halaman Artefak (opsional, dari CMS) */
  artefakCover?: string;
  fotoKegiatan: FotoKegiatan[];
  artefak: ArtefakAnalisis;
  /** Kontak cepat (tombol Collab → WhatsApp) */
  kontak: { whatsapp: string; pesan: string };
  siklus: Siklus[];
  analisisMendalam: AnalisisMendalam;
  refleksi: Refleksi;
  filosofi: Filosofi;
  petaPenilaian: PetaPenilaian;
  lampiranPenilaian: LampiranPenilaian;
  video: Video[];
  dokumentasi: Dokumentasi[];
  dokumentasiIntro: { judul: string; body: string[]; stats: { angka: string; label: string }[] };
  penarikan: Penarikan;
  modelGuru: ModelGuru;
  footer: Footer;
  portal: {
    ppl1: PortalKartu;
    ppl2: PortalKartu;
    ppg: PortalKartu;
  };
  /** Tema warna (dari CMS) — dipakai layout untuk inject CSS variable. */
  tema?: {
    preset?: string;
    primary?: string;
    textHeading?: string;
    textBody?: string;
    bgPage?: string;
    accent?: string;
    card1?: string;
    card2?: string;
    card3?: string;
  };
}
