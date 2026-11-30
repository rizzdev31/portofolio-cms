# PRD — Halaman Portofolio Computational Thinking (CT)

> Halaman **berdiri sendiri / tidak tertaut** (hidden route). Tidak masuk navbar, footer, drawer, sidebar, Dashboard, maupun scope. Hanya bisa dibuka via URL langsung. Desain & warna **berbeda** dari portofolio utama.

---

## 0. Identitas
- **Nama:** Portofolio-CT-ayuwulansari
- **Route (URL):** `/portofolio-ct-ayuwulansari`
- **Akses:** langsung via URL (tanpa tombol/link dari portofolio utama). Bukan terkunci password (sesuai permintaan — "yang tahu saja").
- **Navbar & footer:** **ditangani nanti** (tahap akhir). Untuk sekarang fokus konten halaman.

## 1. Palet Warna
| Token | Hex | Pakai untuk |
|---|---|---|
| Ungu tua | `#550080` | judul, aksen kuat, kartu, gradient |
| Ungu muda | `#d580ff` | highlight, gradient, hover, dekor |
| Putih | `#ffffff` | latar terang, teks di atas ungu |
| Hitam | `#111111` | teks utama di latar terang |

Gradient utama: `linear-gradient(135deg, #550080, #d580ff)`.

## 2. Struktur Halaman (urutan)
1. **Hero / Judul** — "Portofolio **Computational Thinking**" + subjudul. Animasi **framer-motion**: kartu-kartu kecil melayang muncul (floating reveal) → kesan keren & lucu.
2. **Slide Foto** — 6 foto (`public/assets/ct/ct (1..6).jpg`). Tata letak **2 baris**: **3 slide di atas** + **3 slide di bawah**, bergerak halus (marquee) — baris atas & bawah arah berlawanan.
3. **Kumpulan Tugas (Floating Cards)** — 8 kartu topik, animasi **floating card smooth** (entrance stagger + melayang lembut). Tiap kartu → membuka **PDF** (preview Google Drive, modal).

## 3. Data Tugas (8 topik) — PDF dari Google Drive
PDF di-link via **ID Google Drive** (tempel `driveFileId`; URL preview/view otomatis). Kosong → placeholder.

| # | Topik | Jumlah PDF |
|---|---|---|
| 1 | TOPIK 1 — Pendalaman Pemahaman CT | 4 |
| 2 | TOPIK 2 — CT dalam Problem Solving Persoalan Sehari-hari | 2 |
| 3 | TOPIK 3 — CT dalam Problem Solving pada Literasi dan Numerasi | 3 |
| 4 | UTS | 1 |
| 5 | TOPIK 4 — CT dalam Kurikulum | 3 |
| 6 | TOPIK 5 — CT dan Projek | 5 |
| 7 | TOPIK 6 — Integrasi CT dalam Mata Pelajaran | 5 |
| 8 | UAS | 1 |

**Total: 24 PDF.** Setiap kartu menampilkan judul topik + jumlah PDF; klik → daftar PDF (modal) → tiap PDF buka preview Drive + tombol "Buka di Drive".

## 4. Interaksi & Animasi
- **Floating cards**: entrance `popIn`/spring + stagger; melayang lembut terus-menerus (efek hidup). Hover: terangkat + glow ungu.
- **Slide foto**: auto-scroll halus (loop), pause saat hover (desktop).
- **Modal PDF**: iframe `drive.google.com/file/d/<id>/preview` + tombol tab baru.
- Hormati performa (ringan) & `prefers-reduced-motion`.

## 5. Aset
| Aset | Lokasi | Status |
|---|---|---|
| 6 foto slide | `public/assets/ct/ct-1..6.jpg` (disalin dari `ct (1..6).jpg`) | ✅ ada |
| 24 PDF | Google Drive (isi `driveFileId` di data) | ⏳ user tempel ID |

## 6. Implementasi (file)
- Route: `src/app/portofolio-ct-ayuwulansari/page.tsx`
- Data: `src/data/ct.ts` (topik + pdf driveFileId + foto)
- Komponen: `CtHero`, `CtPhotoSlider`, `CtTugasCards` (+ modal PDF) — di `src/components/ct/`
- Warna via Tailwind arbitrary (`bg-[#550080]`, `text-[#d580ff]`, dst.) — tidak mengubah tema utama.

## 7. Tahapan Pengerjaan (bertahap, cek lokal tiap tahap)
1. **Tahap 1** — Route + data `ct.ts` + **Hero judul** (animasi) + **Slide foto** (3 atas / 3 bawah). → cek lokal → berhenti.
2. **Tahap 2** — **Floating cards** 8 topik + **modal PDF** Drive. → cek lokal → berhenti.
3. **Tahap 3** — Penyesuaian navbar/footer untuk halaman ini (mis. sembunyikan chrome global / header‑footer khusus CT).

> Catatan: karena layout global membungkus semua route, untuk sementara navbar/footer utama masih ikut tampil di halaman ini — akan dirapikan di Tahap 3.
