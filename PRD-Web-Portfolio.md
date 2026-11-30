# PRD — Web Portfolio (Frontend Only)

**Versi Dokumen:** 1.0
**Tanggal:** 30 Mei 2026
**Disusun oleh:** Product Requirement Document Writer / UI-UX System Planner / Frontend Architecture Planner
**Sumber Desain:** Figma — *Web Portofolio* (`8n9XTrLR18fZVc0Vb6vnMA`)
**Status:** Draft untuk implementasi

---

## Daftar Isi

1. [Ringkasan Project](#1-ringkasan-project)
2. [Tujuan Project](#2-tujuan-project)
3. [Scope Project](#3-scope-project)
4. [Batasan Project](#4-batasan-project)
5. [Target Pengguna](#5-target-pengguna)
6. [Struktur Halaman](#6-struktur-halaman)
7. [Detail Fitur Setiap Halaman](#7-detail-fitur-setiap-halaman)
8. [User Flow](#8-user-flow)
9. [Workflow Website](#9-workflow-website)
10. [Alur Navigasi](#10-alur-navigasi)
11. [Struktur Konten](#11-struktur-konten)
12. [Kebutuhan Asset dari Figma](#12-kebutuhan-asset-dari-figma)
13. [Kebutuhan Embed Google Drive](#13-kebutuhan-embed-google-drive)
14. [Kebutuhan Embed YouTube](#14-kebutuhan-embed-youtube)
15. [Kebutuhan Embed Google Maps](#15-kebutuhan-embed-google-maps)
16. [Rekomendasi Struktur Folder Frontend](#16-rekomendasi-struktur-folder-frontend)
17. [Rekomendasi Komponen TSX](#17-rekomendasi-komponen-tsx)
18. [Rekomendasi Animasi per Halaman](#18-rekomendasi-animasi-per-halaman)
19. [Responsive Behavior](#19-responsive-behavior)
20. [Acceptance Criteria](#20-acceptance-criteria)
21. [Catatan Teknis untuk Developer Frontend](#21-catatan-teknis-untuk-developer-frontend)
22. [Prompt Lanjutan untuk Build Website](#22-prompt-lanjutan-untuk-build-website)

---

## 1. Ringkasan Project

Website **Web Portfolio** adalah aplikasi web **frontend-only** yang menampilkan portofolio kegiatan dan capaian mahasiswa Program **PPG (Pendidikan Profesi Guru) Calon Guru 2026**. Website dibangun mengikuti desain yang sudah tersedia di Figma dengan karakter visual **pink, feminim, lucu, halus, modern, dan interaktif**.

Seluruh konten bersifat **statis** (dikelola langsung di frontend tanpa backend, database, maupun autentikasi). Website terdiri dari satu halaman pembuka (Dashboard) dan enam halaman konten yang saling terhubung melalui navbar yang selalu tampil.

Website memanfaatkan layanan eksternal melalui **embed**: Google Maps untuk lokasi, Google Drive untuk dokumen/PDF, dan YouTube untuk video — sehingga project tetap **ringan** karena tidak menyimpan file berat di dalam repository.

| Atribut | Nilai |
|---|---|
| Nama Project | Web Portfolio PPG Calon Guru 2026 |
| Jenis | Single-page navigation, multi-route, frontend only |
| Stack utama | TSX, React/Next.js (App Router), Tailwind CSS, Framer Motion |
| Tema visual | Pink / feminim / modern / playful |
| Backend | Tidak ada |
| Sumber data | Static (file konfigurasi konten lokal) |

---

## 2. Tujuan Project

1. Menampilkan portofolio mahasiswa PPG secara **interaktif, profesional, dan menarik** melalui beberapa halaman yang saling terhubung.
2. Menyajikan informasi lokasi LPTK dan SMPN 18 melalui **map interaktif** yang tampil langsung di halaman.
3. Menampilkan dokumen pendukung (Modul Ajar, LKPD, PPT, Produk Siswa) melalui **preview embed** tanpa membebani project.
4. Menyajikan video pembelajaran yang dapat **diputar langsung** di dalam website.
5. Memberikan pengalaman pengguna yang **ringan, responsive, dan kaya animasi** di semua perangkat.
6. Menghasilkan basis kode frontend yang **rapi, terstruktur, dan mudah dikembangkan**.

---

## 3. Scope Project

### In Scope

- Pembuatan **7 halaman** (1 Dashboard + 6 halaman konten) dalam satu website multi-route.
- **Navbar global** responsive (desktop & mobile) yang muncul di seluruh halaman.
- Implementasi seluruh **animasi** (page transition, scroll reveal, hover, micro-interaction, floating) menggunakan Framer Motion.
- Integrasi **embed**: Google Maps, Google Drive (preview PDF/dokumen), YouTube.
- Penerapan **desain Figma** secara konsisten (warna, layout, ikon, ilustrasi, tipografi).
- Implementasi **responsive layout** untuk desktop, laptop, tablet, dan mobile.
- Manajemen konten statis melalui file data lokal (mis. `content.ts` / JSON).

### Out of Scope

- Backend, REST/GraphQL API, server-side logic.
- Database (SQL/NoSQL) dan penyimpanan dinamis.
- Autentikasi, login, register, manajemen user.
- Sistem admin / CMS / dashboard pengelolaan konten.
- Upload file ke server (file menggunakan link eksternal).
- Pembayaran, notifikasi, atau integrasi pihak ketiga di luar embed yang disebutkan.

---

## 4. Batasan Project

1. **Frontend only** — tidak boleh ada backend, database, atau autentikasi dalam bentuk apa pun.
2. **Desain mengikuti Figma** — tidak membuat desain baru yang menyimpang dari sumber. Penyesuaian hanya untuk kebutuhan responsive/teknis.
3. **File tidak disimpan di project** — seluruh PDF, dokumen, dan video menggunakan link eksternal (Google Drive / YouTube).
4. **Embed wajib tampil di halaman** — Maps, PDF, dan video tidak boleh hanya berupa link yang membuka tab baru sebagai mekanisme utama. Tab baru hanya sebagai aksi tambahan opsional.
5. **Konten statis** — perubahan konten dilakukan dengan mengubah file data lokal, bukan melalui antarmuka admin.
6. **Performa ringan** — animasi dan embed tidak boleh membuat website berat atau lambat.
7. **Placeholder untuk asset belum tersedia** — jika ada asset Figma yang belum siap, gunakan placeholder berstruktur jelas agar mudah diganti.

---

## 5. Target Pengguna

| Persona | Deskripsi | Kebutuhan Utama |
|---|---|---|
| **Dosen / Penguji PPG** | Mengevaluasi portofolio mahasiswa | Akses cepat ke artefak, lampiran, video, dan dokumentasi yang rapi |
| **Mahasiswa PPG (pemilik)** | Menampilkan hasil kerja & kegiatan | Tampilan profesional, mudah dibagikan |
| **Rekan sejawat / Sekolah** | Melihat kegiatan dan lokasi PPL | Navigasi mudah, informasi lokasi & dokumentasi jelas |
| **Pengunjung umum** | Melihat profil & portofolio | Pengalaman visual menarik, ringan di mobile |

**Karakteristik umum:** mayoritas mengakses dari **desktop dan mobile**, mengharapkan tampilan yang **rapi, cepat, dan mudah dinavigasi**, tidak ingin proses login.

---

## 6. Struktur Halaman

Website terdiri dari **Dashboard sebagai halaman utama/pembuka** dan **enam halaman konten** yang diakses melalui navbar.

```
Website Portfolio
│
├── / ............................ Dashboard / Landing Page  (halaman utama)
│
└── Halaman Konten (via Navbar)
    ├── /profil ................... Profil Mahasiswa
    ├── /artefak .................. Artefak
    ├── /lampiran ................. Lampiran
    ├── /video .................... Video
    ├── /dokumentasi .............. Dokumentasi
    └── /model-guru ............... Model Guru
```

> **Catatan struktur:** Dashboard adalah halaman pembuka. Navbar memuat 7 menu (Dashboard + 6 konten). Brand/logo "Portofolio" di navbar juga mengarah kembali ke Dashboard.

| No | Halaman | Route | Peran |
|---|---|---|---|
| 0 | Dashboard / Landing | `/` | Halaman pembuka utama |
| 1 | Profil Mahasiswa | `/profil` | Identitas & profil |
| 2 | Artefak | `/artefak` | Karya & bukti portofolio |
| 3 | Lampiran | `/lampiran` | Dokumen/PDF (embed Drive) |
| 4 | Video | `/video` | Video pembelajaran (embed YouTube) |
| 5 | Dokumentasi | `/dokumentasi` | Galeri foto kegiatan |
| 6 | Model Guru | `/model-guru` | Konsep & penjelasan model guru |

---

## 7. Detail Fitur Setiap Halaman

### 7.1 Dashboard / Landing Page (`/`)

**Tujuan:** Halaman pembuka yang memberi kesan pertama kuat dan ringkasan portofolio.

**Komponen & Konten:**
- **Hero Section** — judul besar "Portofolio", subjudul/sapaan ("Hai, Mahasiswa…"), ilustrasi/foto profil, logo PPG & Kemendikbudristek, dengan **full animasi** masuk.
- **Informasi ringkas portofolio** — teks pengantar singkat tentang program PPG Calon Guru 2026.
- **Section Informasi LPTK** — kartu *LPTK Universitas Katolik Widya Mandala Surabaya*, alamat (Jl. Kalijudan No.37, Pacar Kembang, Kec. Tambaksari, Surabaya, Jawa Timur 60114), **map interaktif** Google Maps tertanam, tombol **"Kunjungi Tempat"**.
- **Section Informasi SMPN 18 Surabaya** — kartu lokasi tempat PPL, **map interaktif** Google Maps tertanam, tombol kunjungi.
- **Footer** — judul "Portofolio", ikon sosial media (Instagram), navigasi cepat.

**Ketentuan Map:**
- Map ditampilkan **langsung di dalam halaman** (embed iframe), bukan hanya membuka tab baru.
- Tombol/link tambahan **"Kunjungi Tempat"** boleh mengarahkan ke Google Maps detail.

---

### 7.2 Profil Mahasiswa (`/profil`)

**Tujuan:** Menampilkan identitas dan profil mahasiswa.

**Komponen & Konten:**
- Foto / ilustrasi profil (sesuai asset Figma).
- Identitas mahasiswa (nama, NIM/program, bidang studi).
- Deskripsi singkat profil.
- Informasi kampus/sekolah terkait (LPTK & sekolah PPL).
- Tombol **"Kunjungi"** untuk setiap tempat → mengarah ke link Google Maps lokasi terkait.

**Catatan:** Tombol maps boleh membuka Google Maps di tab baru, tetapi tampilan kartu tetap dirancang rapi sesuai desain.

---

### 7.3 Artefak (`/artefak`)

**Tujuan:** Menampilkan karya/bukti/artefak portofolio.

**Komponen & Konten:**
- Grid **card artefak**.
- Setiap card: **judul, deskripsi singkat, kategori, tombol aksi**.
- Interaksi: **hover animation, reveal saat scroll, transisi halus**.
- Opsional: filter berdasarkan kategori (jika tersedia di desain).

---

### 7.4 Lampiran (`/lampiran`)

**Tujuan:** Menampilkan dokumen pendukung melalui preview embed.

**Jenis File:** Modul Ajar, LKPD, PPT, Produk Siswa, dan file pendukung lain bila perlu.

**Komponen & Konten:**
- **Tab atau card** untuk memilih jenis lampiran.
- Saat dipilih → **preview file tampil di area halaman** (embed/iframe Google Drive).
- Tombol tambahan **"Buka di Google Drive"** (opsional) — tampilan utama tetap di website.

**Ketentuan File:**
- File **tidak disimpan** di project; menggunakan **link Google Drive**.
- File **tidak boleh** hanya dibuka sebagai halaman baru sebagai mekanisme utama.
- Gunakan **embed / iframe / preview Google Drive viewer**.
- Desain ringan, responsive, mudah digunakan.

---

### 7.5 Video (`/video`)

**Tujuan:** Menampilkan video pembelajaran dari YouTube.

**Komponen & Konten:**
- **Video gallery** (grid/card) jika lebih dari satu video.
- Setiap video: judul, deskripsi singkat, kategori (opsional).
- Saat video dipilih → **player YouTube tampil langsung** di halaman (embed).
- Animasi masuk yang smooth saat player muncul.

**Ketentuan:**
- Video berasal dari **link YouTube** dan diputar **langsung di website** (embed), bukan link keluar.

---

### 7.6 Dokumentasi (`/dokumentasi`)

**Tujuan:** Menampilkan galeri dokumentasi kegiatan.

**Komponen & Konten:**
- **Gallery foto** dengan layout grid / masonry / carousel.
- Setiap item: judul + tanggal/keterangan singkat (opsional).
- Interaksi: **hover, zoom lembut, transisi halus**, opsional lightbox saat foto diklik.
- Responsive & tetap ringan (lazy-load gambar).

---

### 7.7 Model Guru (`/model-guru`)

**Tujuan:** Menjelaskan konsep model guru sesuai kebutuhan portofolio.

**Komponen & Konten:**
- Penjelasan model guru (teks naratif).
- **Card informasi** (peran, konsep, pendekatan).
- Visual pendukung dari asset Figma.
- Section yang menjelaskan konsep/peran/pendekatan model guru.
- Animasi menarik, lucu, tetapi tetap profesional.

---

## 8. User Flow

### Flow Utama

```
[Buka Website]
      │
      ▼
[Dashboard / Landing Page]
  - Hero animasi tampil
  - Baca info ringkas portofolio
  - Lihat map LPTK & SMPN 18
      │
      ├──► Klik "Kunjungi Tempat" ──► Google Maps (tab baru, opsional)
      │
      ▼
[Pilih menu Navbar]
      │
      ├──► Profil Mahasiswa ──► lihat identitas ──► klik "Kunjungi" ──► Maps
      ├──► Artefak ──────────► hover card ──► reveal detail
      ├──► Lampiran ─────────► pilih tab (Modul/LKPD/PPT/Produk) ──► preview Drive
      ├──► Video ────────────► pilih video ──► player YouTube tampil
      ├──► Dokumentasi ──────► lihat galeri ──► klik foto ──► lightbox/zoom
      └──► Model Guru ───────► baca konsep ──► lihat card informasi
      │
      ▼
[Footer / Navbar tetap tersedia untuk berpindah halaman kapan saja]
```

### Flow Spesifik Lampiran

```
Halaman Lampiran → Tab "Modul Ajar" aktif (default)
   → Preview PDF Google Drive tampil di area konten
   → User klik tab "LKPD" → preview berganti (animasi transisi)
   → (Opsional) klik "Buka di Google Drive" → tab baru
```

### Flow Spesifik Video

```
Halaman Video → Grid video tampil
   → User klik thumbnail video
   → Player YouTube ter-embed muncul (animasi smooth)
   → Video diputar di dalam halaman
```

---

## 9. Workflow Website

```
┌──────────────────────────────────────────────────────────┐
│                      APP SHELL                            │
│  ┌────────────────────────────────────────────────────┐  │
│  │  NAVBAR GLOBAL (selalu tampil, animasi transisi)   │  │
│  └────────────────────────────────────────────────────┘  │
│  ┌────────────────────────────────────────────────────┐  │
│  │  PAGE CONTENT (berubah sesuai route)               │  │
│  │  - Page transition animation (Framer Motion)       │  │
│  │  - Scroll reveal sections                          │  │
│  └────────────────────────────────────────────────────┘  │
│  ┌────────────────────────────────────────────────────┐  │
│  │  FOOTER (brand + sosial media)                     │  │
│  └────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────┘
            │
            ▼
   Data statis (content.ts / JSON)
   - profil, artefak[], lampiran[], video[], dokumentasi[], modelGuru, lokasi[]
            │
            ▼
   Embed eksternal: Google Maps · Google Drive · YouTube
```

**Alur render:**
1. Layout root memuat Navbar + Footer sebagai shell tetap.
2. Konten halaman dirender berdasarkan route aktif.
3. Setiap perpindahan route memicu **page transition**.
4. Data konten diambil dari file statis lokal.
5. Komponen embed memuat iframe eksternal sesuai data (lazy-load bila perlu).

---

## 10. Alur Navigasi

**Navbar (7 menu):**
`Dashboard` · `Profil Mahasiswa` · `Artefak` · `Lampiran` · `Video` · `Dokumentasi` · `Model Guru`

- **Brand/Logo "Portofolio"** → kembali ke Dashboard (`/`).
- **Active state** — menu halaman aktif diberi style aktif (sesuai Figma: dekorasi bintang/highlight pada tab aktif).
- **Desktop** — link horizontal lengkap.
- **Mobile** — hamburger menu (slide-in) atau bottom navigation sesuai desain.
- Setiap menu dapat diakses dari halaman mana pun (navbar global).
- Transisi antar halaman menggunakan animasi halus.

```
Navbar selalu hadir → setiap menu → halaman tujuan → navbar tetap → pindah lagi
```

---

## 11. Struktur Konten

Konten dikelola dalam file data statis. Rekomendasi skema:

```ts
// content.ts (ilustrasi struktur data statis)

profil = {
  nama, nim, program, bidangStudi,
  fotoUrl, deskripsi,
  institusi: [{ nama, alamat, mapsUrl }]
}

lokasi = [
  { id, nama, alamat, embedMapUrl, mapsLinkUrl }   // LPTK, SMPN 18
]

artefak = [
  { id, judul, deskripsi, kategori, thumbnailUrl, aksiUrl }
]

lampiran = [
  { id, jenis: "Modul Ajar"|"LKPD"|"PPT"|"Produk Siswa",
    judul, drivePreviewUrl, driveOpenUrl }
]

video = [
  { id, judul, deskripsi, kategori, youtubeId }
]

dokumentasi = [
  { id, judul, keterangan, tanggal, imageUrl }
]

modelGuru = {
  judul, deskripsi,
  cards: [{ judul, isi, ikonUrl }]
}

footer = {
  brand, sosial: [{ platform, url, ikon }]
}
```

---

## 12. Kebutuhan Asset dari Figma

Seluruh asset diambil dari Figma. Berikut daftar kebutuhan asset:

| Kategori | Asset | Catatan |
|---|---|---|
| **Logo & Brand** | Logo PPG, logo Kemendikbudristek, wordmark "Portofolio" | Format SVG/PNG transparan |
| **Warna** | Palet pink/feminim (primary, secondary, background, aksen) | Ekstrak dari Figma sebagai design token |
| **Tipografi** | Font heading & body sesuai Figma | Sertakan font family & weight |
| **Ikon** | Ikon kamera, instagram, maps pin, dekorasi bintang | Export sebagai SVG |
| **Ilustrasi** | Foto profil, ilustrasi hero, dekorasi (ellipse, blob pink) | Optimasi ukuran |
| **Foto dokumentasi** | Foto kegiatan PPG (galeri) | Kompres untuk web |
| **Komponen** | Card artefak, card lokasi, tombol "Kunjungi Tempat", navbar | Ikuti spacing & radius Figma |

**Aturan asset:**
- Jangan membuat desain baru yang menyimpang dari Figma.
- Jika asset belum tersedia → buat **placeholder berstruktur jelas** (mis. `<ImagePlaceholder label="hero-profil" />`) agar mudah diganti.
- Ekstrak **design token** (warna, radius, spacing, font) ke konfigurasi Tailwind agar konsisten.

---

## 13. Kebutuhan Embed Google Drive

**Digunakan di:** Halaman **Lampiran**.

- File (Modul Ajar, LKPD, PPT, Produk Siswa) di-hosting di **Google Drive**, tidak disimpan di project.
- Gunakan **preview/embed Google Drive** agar file tampil langsung di halaman.
- Format URL preview yang umum:
  - Embed: `https://drive.google.com/file/d/<FILE_ID>/preview`
- Tampilkan di dalam `<iframe>` pada area konten halaman.
- Sediakan tombol tambahan **"Buka di Google Drive"** (opsional) → `https://drive.google.com/file/d/<FILE_ID>/view`.

**Ketentuan akses:** File di Google Drive harus di-set **"Anyone with the link – Viewer"** agar embed dapat tampil. (Pengaturan ini dilakukan manual oleh pemilik file, bukan oleh website.)

---

## 14. Kebutuhan Embed YouTube

**Digunakan di:** Halaman **Video**.

- Video berasal dari **link YouTube** dan diputar **langsung di website**.
- Gunakan **YouTube embed (iframe)**:
  - `https://www.youtube.com/embed/<VIDEO_ID>`
- Simpan hanya `youtubeId` di data konten; URL embed dibangun di komponen.
- Untuk performa: gunakan **lazy-load / facade** (tampilkan thumbnail dulu, load iframe saat diklik).
- Tampilan **video gallery** (grid) bila lebih dari satu video.

---

## 15. Kebutuhan Embed Google Maps

**Digunakan di:** Halaman **Dashboard** (LPTK & SMPN 18) dan **Profil Mahasiswa** (tombol kunjungi).

- Map **tampil langsung** di dalam halaman (embed iframe), **tidak hanya** membuka tab baru.
- Format embed:
  - `https://www.google.com/maps/embed?pb=...` (embed share) atau
  - `https://maps.google.com/maps?q=<lat,lng>&output=embed`
- Tombol/link tambahan **"Kunjungi Tempat"** → membuka Google Maps detail (tab baru), bersifat opsional/pelengkap.

**Lokasi yang dibutuhkan:**
| Lokasi | Alamat |
|---|---|
| LPTK Universitas Katolik Widya Mandala Surabaya | Jl. Kalijudan No.37, Pacar Kembang, Kec. Tambaksari, Surabaya, Jawa Timur 60114 |
| SMP Negeri 18 Surabaya | (sesuai lokasi pada desain Figma) |

---

## 16. Rekomendasi Struktur Folder Frontend

Disusun untuk **Next.js (App Router) + TypeScript + Tailwind + Framer Motion**:

```
web-portfolio/
├── public/
│   └── assets/
│       ├── images/          # foto, ilustrasi, dokumentasi
│       ├── icons/           # svg ikon dari Figma
│       └── logos/           # logo PPG, Kemendikbud
│
├── src/
│   ├── app/
│   │   ├── layout.tsx              # root layout (Navbar + Footer + transition)
│   │   ├── page.tsx                # Dashboard (/)
│   │   ├── template.tsx            # page transition wrapper
│   │   ├── profil/page.tsx
│   │   ├── artefak/page.tsx
│   │   ├── lampiran/page.tsx
│   │   ├── video/page.tsx
│   │   ├── dokumentasi/page.tsx
│   │   └── model-guru/page.tsx
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   ├── MobileNav.tsx
│   │   │   └── Footer.tsx
│   │   ├── ui/                     # tombol, card, tab, badge
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Tabs.tsx
│   │   │   └── SectionTitle.tsx
│   │   ├── sections/               # section per halaman
│   │   │   ├── HeroSection.tsx
│   │   │   ├── LocationSection.tsx
│   │   │   └── ...
│   │   ├── embeds/
│   │   │   ├── GoogleMapEmbed.tsx
│   │   │   ├── DrivePreview.tsx
│   │   │   └── YouTubeEmbed.tsx
│   │   ├── cards/
│   │   │   ├── ArtefakCard.tsx
│   │   │   ├── VideoCard.tsx
│   │   │   └── DocCard.tsx
│   │   └── motion/                 # wrapper animasi reusable
│   │       ├── FadeIn.tsx
│   │       ├── ScrollReveal.tsx
│   │       └── PageTransition.tsx
│   │
│   ├── data/
│   │   └── content.ts              # semua konten statis
│   │
│   ├── lib/
│   │   ├── utils.ts
│   │   └── motion-variants.ts      # variants Framer Motion terpusat
│   │
│   ├── types/
│   │   └── index.ts                # tipe data konten
│   │
│   └── styles/
│       └── globals.css
│
├── tailwind.config.ts              # design token dari Figma (warna, font, radius)
├── tsconfig.json
└── package.json
```

> Jika memakai **Vite + React Router** (bukan Next.js), struktur serupa: ganti `app/` dengan `pages/` atau `routes/` dan gunakan `react-router-dom` untuk routing.

---

## 17. Rekomendasi Komponen TSX

### Komponen Layout
| Komponen | Fungsi |
|---|---|
| `Navbar` | Navbar desktop, active state, brand → home |
| `MobileNav` | Hamburger / bottom nav untuk mobile |
| `Footer` | Brand + ikon sosial media |
| `PageTransition` | Wrapper animasi perpindahan halaman |

### Komponen UI Dasar
| Komponen | Fungsi |
|---|---|
| `Button` | Tombol (varian primary/secondary, mis. "Kunjungi Tempat") |
| `Card` | Container kartu generik (radius & shadow sesuai Figma) |
| `Tabs` | Tab selector (dipakai di Lampiran) |
| `SectionTitle` | Judul section konsisten |
| `Badge` | Label kategori (artefak/video) |
| `ImagePlaceholder` | Placeholder asset yang belum tersedia |

### Komponen Embed
| Komponen | Fungsi |
|---|---|
| `GoogleMapEmbed` | Iframe Google Maps + tombol kunjungi |
| `DrivePreview` | Iframe preview Google Drive + tombol buka |
| `YouTubeEmbed` | Player YouTube dengan facade/lazy-load |

### Komponen Konten
| Komponen | Fungsi |
|---|---|
| `HeroSection` | Hero Dashboard |
| `LocationSection` | Section LPTK / SMPN 18 + map |
| `ProfileCard` | Kartu profil mahasiswa |
| `ArtefakCard` | Kartu artefak (judul, deskripsi, kategori, aksi) |
| `LampiranViewer` | Tab + area preview dokumen |
| `VideoGallery` + `VideoCard` | Galeri & kartu video |
| `DocGallery` + `DocCard` | Galeri dokumentasi + lightbox |
| `ModelGuruSection` | Penjelasan + card model guru |

### Komponen Motion (reusable)
| Komponen | Fungsi |
|---|---|
| `FadeIn` | Fade in saat muncul |
| `SlideIn` | Slide in dari arah tertentu |
| `ScrollReveal` | Reveal saat masuk viewport |
| `FloatingElement` | Animasi melayang untuk dekorasi |

---

## 18. Rekomendasi Animasi per Halaman

**Prinsip umum:** animasi **halus, lucu, interaktif, tidak berlebihan**, dan ringan. Library utama: **Framer Motion**.

| Halaman | Animasi yang Disarankan |
|---|---|
| **Global** | Page transition antar route (fade + slide), navbar micro-interaction (hover underline/scale), floating pada dekorasi pink/blob |
| **Dashboard** | Hero: staggered fade-in (judul → subjudul → ilustrasi), floating logo, scroll reveal pada section LPTK & SMPN 18, map fade-in saat masuk viewport |
| **Profil** | Slide-in foto profil, fade-in teks, hover scale pada tombol "Kunjungi" |
| **Artefak** | Card: scroll reveal staggered, hover lift + shadow, reveal deskripsi saat hover, transisi halus |
| **Lampiran** | Transisi crossfade saat berganti tab, slide preview dokumen, ripple pada tab aktif |
| **Video** | Grid reveal staggered, hover zoom thumbnail, smooth fade saat player muncul |
| **Dokumentasi** | Masonry reveal, hover zoom lembut, lightbox scale-in, transisi halus antar foto |
| **Model Guru** | Card pop-in playful, ikon bounce ringan, fade-in section naratif |

**Catatan performa:** gunakan `whileInView` + `viewport={{ once: true }}` untuk scroll reveal, hindari animasi berat pada elemen banyak sekaligus, dan hormati `prefers-reduced-motion`.

---

## 19. Responsive Behavior

**Breakpoint (Tailwind default):**
| Device | Lebar | Penyesuaian |
|---|---|---|
| Mobile | `< 640px` | 1 kolom, bottom nav / hamburger, font diperkecil, embed full-width |
| Tablet | `640–1024px` | 2 kolom grid, navbar ringkas |
| Laptop | `1024–1280px` | 3 kolom grid, navbar penuh |
| Desktop | `> 1280px` | Layout penuh sesuai Figma |

**Ketentuan:**
- Layout **tidak boleh pecah** di ukuran mana pun.
- Navbar menyesuaikan: desktop = link horizontal; mobile = hamburger/bottom nav.
- Embed **Maps, PDF, YouTube** tetap nyaman dilihat di mobile (aspect-ratio responsive, mis. `aspect-video`).
- Card, gallery, dan section memakai **grid responsive**.
- Gambar **lazy-load** dan ukuran teroptimasi untuk mobile.
- Fokus utama tetap pada **tampilan visual yang rapi** di semua perangkat.

---

## 20. Acceptance Criteria

### Umum
- [ ] Website berjalan tanpa backend, database, atau autentikasi.
- [ ] Tampilan konsisten dengan desain Figma (warna, font, layout, ikon).
- [ ] 7 menu navbar berfungsi dan menavigasi ke halaman yang benar.
- [ ] Navbar tampil di seluruh halaman dengan active state yang benar.
- [ ] Responsive sempurna di desktop, laptop, tablet, dan mobile (layout tidak pecah).
- [ ] Animasi halus, tidak berlebihan, dan tidak membuat website berat.
- [ ] Page transition aktif saat berpindah halaman.

### Per Halaman
- [ ] **Dashboard** — hero animasi tampil; map LPTK & SMPN 18 ter-embed langsung; tombol "Kunjungi Tempat" berfungsi.
- [ ] **Profil** — identitas & deskripsi tampil; tombol "Kunjungi" mengarah ke Maps yang benar.
- [ ] **Artefak** — card tampil dengan judul/deskripsi/kategori/aksi; animasi hover & reveal berjalan.
- [ ] **Lampiran** — tab/card berfungsi; preview Google Drive tampil di halaman; tombol "Buka di Drive" opsional berfungsi.
- [ ] **Video** — galeri video tampil; player YouTube diputar langsung di halaman.
- [ ] **Dokumentasi** — galeri foto tampil (grid/masonry/carousel); hover/zoom/lightbox berjalan; gambar lazy-load.
- [ ] **Model Guru** — penjelasan & card informasi tampil dengan animasi profesional.

### Performa
- [ ] Embed di-lazy-load; tidak ada file berat tersimpan di project.
- [ ] Lighthouse performance pada level layak (target ≥ 85 desktop).
- [ ] Menghormati `prefers-reduced-motion`.

---

## 21. Catatan Teknis untuk Developer Frontend

1. **Stack:** Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion. Alternatif: Vite + React Router jika Next.js tidak diperlukan.
2. **Design Token:** Ekstrak warna, font, radius, dan spacing dari Figma ke `tailwind.config.ts`. Jangan hardcode warna acak.
3. **Konten Statis:** Pusatkan semua konten di `src/data/content.ts` agar mudah diubah tanpa menyentuh komponen.
4. **Embed:**
   - Maps → simpan `embedMapUrl` & `mapsLinkUrl` di data.
   - Drive → simpan `FILE_ID`, bangun URL `/preview` di komponen.
   - YouTube → simpan `youtubeId`, bangun URL `/embed` di komponen; gunakan facade untuk performa.
5. **Animasi:** Pusatkan variants di `lib/motion-variants.ts`. Gunakan `whileInView` + `viewport={{ once: true }}`. Hormati `prefers-reduced-motion`.
6. **Aksesibilitas:** alt text pada gambar, kontras warna memadai, navigasi keyboard pada navbar & tab, `title` pada iframe.
7. **Placeholder:** Komponen `ImagePlaceholder` dengan label jelas untuk asset yang belum tersedia.
8. **Lazy-load:** Gunakan `next/image` (atau `loading="lazy"`) untuk gambar; lazy-load iframe embed.
9. **SEO dasar:** metadata per halaman (title, description) meski frontend-only.
10. **Konsistensi:** Gunakan komponen UI reusable; hindari duplikasi style; ikuti spacing Figma.
11. **Struktur Routing:** Dashboard di `/`, enam halaman konten di route masing-masing; brand navbar → `/`.
12. **Asset Figma:** Export ikon sebagai SVG, foto sebagai WebP/optimized PNG; letakkan di `public/assets/`.

---

## 22. Prompt Lanjutan untuk Build Website

Gunakan prompt berikut pada tahap implementasi (setelah PRD ini disetujui):

> **Prompt Build:**
>
> "Berdasarkan PRD Web Portfolio (frontend only) yang telah disusun, buatkan project frontend menggunakan **Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion**.
>
> Ikuti ketentuan berikut:
> 1. Implementasikan struktur folder sesuai bagian *Rekomendasi Struktur Folder Frontend* pada PRD.
> 2. Buat **7 halaman**: Dashboard (`/`), Profil (`/profil`), Artefak (`/artefak`), Lampiran (`/lampiran`), Video (`/video`), Dokumentasi (`/dokumentasi`), Model Guru (`/model-guru`).
> 3. Buat **Navbar global** responsive (desktop: link horizontal; mobile: hamburger/bottom nav) dengan active state dan animasi micro-interaction. Brand 'Portofolio' mengarah ke Dashboard.
> 4. Terapkan **design token** (warna pink/feminim, font, radius) dari Figma ke `tailwind.config.ts`. Ambil detail dari file Figma `8n9XTrLR18fZVc0Vb6vnMA`.
> 5. Implementasikan **embed**: `GoogleMapEmbed`, `DrivePreview` (tab Lampiran), `YouTubeEmbed` (galeri Video) — semua tampil langsung di halaman, dengan tombol 'buka eksternal' sebagai opsi tambahan.
> 6. Implementasikan **animasi per halaman** sesuai bagian *Rekomendasi Animasi* (page transition, scroll reveal, hover, floating) menggunakan Framer Motion; hormati `prefers-reduced-motion`.
> 7. Pusatkan konten di `src/data/content.ts` (gunakan data placeholder bila asset belum ada) dan tipe data di `src/types/`.
> 8. Pastikan **responsive** dan **ringan** sesuai *Acceptance Criteria*.
> 9. Gunakan **placeholder berstruktur** untuk asset Figma yang belum tersedia.
>
> Mulai dengan: setup project, konfigurasi Tailwind (design token), layout root (Navbar + Footer + PageTransition), lalu halaman Dashboard, kemudian halaman konten satu per satu."

---

*Dokumen ini adalah PRD final tahap perencanaan. Implementasi kode dilakukan pada tahap berikutnya sesuai prompt build di atas.*
