# E‑Portofolio PPG — Ayu Wulansari, S.Pd

Website portofolio **PPG Calon Guru 2026** (Universitas Katolik Widya Mandala Surabaya · PPL di SMP Negeri 18 Surabaya). Dibangun dengan **Next.js** sebagai situs statis (frontend‑only), bertema lembut/feminin (pink blossom + navy).

🔗 **Live:** https://portofolioayuwulansari.site _(aktif setelah domain tersambung)_

---

## ✨ Fitur & Halaman
- **Dashboard** — hero video, intro, **Peta Penilaian** (LK.4 PPLT / UTS / UAS untuk memudahkan dosen menilai), lokasi LPTK & SMPN 18, foto kegiatan.
- **Profil** — biografi, riwayat pendidikan, keunikan daerah, video card.
- **Analisis Artefak** & **Analisis Mendalam Artefak** (3 siklus + mind mapping).
- **Artefak** — lampiran pembelajaran (Modul Ajar, LKPD, PPT, Produk Siswa) per siklus.
- **Lampiran Penilaian** — PDF Penilaian Guru Pamong tiap siklus.
- **Refleksi Akhir PPLT**, **Filosofi Mengajar**, **Video**, **Dokumentasi** (+ Penarikan PPL), **Model Guru**.
- Tombol **WhatsApp mengambang** di semua halaman + **sidebar akses cepat** penilaian.

## 🧱 Tech Stack
- [Next.js 14](https://nextjs.org/) (App Router) · React · TypeScript
- [Tailwind CSS](https://tailwindcss.com/) · [Framer Motion](https://www.framer.com/motion/)
- Font: Poppins + Pacifico · Optimasi gambar via `next/image`

## 🚀 Menjalankan di Lokal
```bash
npm install      # sekali saja
npm run dev      # buka http://localhost:3000
npm run build    # cek build produksi sebelum push
```

## ✏️ Cara Mengubah Konten
Hampir semua teks/aset terpusat di **`src/data/content.ts`**:

| Mau ubah | Lokasi |
|---|---|
| Teks, judul, deskripsi | `src/data/content.ts` |
| Nomor WhatsApp / pesan tombol | `content.kontak` |
| Link PDF Google Drive (per siklus) | `driveBySiklus` (tempel **ID file**; set Drive ke *Anyone with link → Viewer*) |
| Link video YouTube | field `youtubeId` |
| Foto | ganti file di `public/assets/...` (pertahankan nama yang sama) |
| Video looping (hero, footer, dll.) | taruh `.mp4` di `public/assets/video/` (lihat README folder itu) |

> Ganti **file gambar** dengan nama sama tapi tampilan belum berubah saat dev? Hapus cache: `rm -rf .next/cache/images` lalu `Ctrl+F5`.

## 🌐 Deploy (Vercel) & Alur Revisi
Hosting di **Vercel (plan Hobby, gratis)**, auto‑deploy dari GitHub.

```bash
# alur revisi sehari-hari:
# 1) edit di lokal  → 2) cek: npm run build
git add -A
git commit -m "update: <ringkasan perubahan>"
git push            # Vercel otomatis build & deploy versi baru
```
Setiap `push` ke `main` = deploy produksi; branch lain = Preview URL.

## 📁 Struktur Singkat
```
src/
 ├─ app/             # halaman (route) Next.js App Router
 ├─ components/      # ui · sections · layout · cards · motion · embeds
 ├─ data/content.ts  # SUMBER KONTEN (edit di sini)
 ├─ lib/             # util & varian animasi
 └─ types/           # tipe data konten
public/assets/       # foto · video · logo
```

---

© 2026 Ayu Wulansari, S.Pd · PPG Calon Guru 2026
