# Video Dashboard

Taruh file video (diputar berulang/looping) di folder ini:

| Nama file | Tampil di | Rasio disarankan | Path |
|---|---|---|---|
| `hero.mp4` | Hero atas Dashboard (wordmark + foto) | landscape | `public/assets/video/hero.mp4` |
| `intro.mp4` | Kartu "Hai.. Namaku Ayu Wulansari" (Dashboard) | **16:9 (1920×1080)** | `public/assets/video/intro.mp4` |
| `aku-ayu.mp4` | Profil — section "Aku Ayu" (sisi kiri) | **16:9 (1920×1080)** | `public/assets/video/aku-ayu.mp4` |
| `profil.mp4` | Profil — section "Mari berkenalan" (sisi kanan) | **4:5 (1080×1350)** | `public/assets/video/profil.mp4` |
| `daerah.mp4` | Profil — atas section "Keunikan Daerahku" | **16:9** | `public/assets/video/daerah.mp4` |
| `pesan.mp4` | Profil — section "Sedikit Pesan…Kutipan Mahasiswa" (kanan) | **3:4 (portrait)** | `public/assets/video/pesan.mp4` |
| `footer.mp4` | Footer (semua halaman) | **16:9 (1920×1080)** | `public/assets/video/footer.mp4` |

Semua video tampil otomatis (autoplay + loop + muted). Selama file belum ada:
- `hero.mp4` belum ada → tampil **kolase foto**.
- `intro.mp4` / `aku-ayu.mp4` / `profil.mp4` belum ada → tampil **placeholder kartu**.

## Ketentuan video

- **Format:** MP4 (codec **H.264** + audio AAC) agar kompatibel semua browser.
  Opsional tambahkan `hero.webm` untuk ukuran lebih kecil.
- **Autoplay:** video diputar otomatis, **tanpa suara (muted)**, dan **looping**
  terus-menerus — ini syarat agar browser mengizinkan autoplay.
- **Rasio:** disarankan landscape (mis. 1920×800 atau 16:9). Tinggi area hero
  mengikuti rasio video (`object-contain`, tidak terpotong).
- **Ukuran file:** usahakan < 8–10 MB (kompres) agar halaman tetap ringan.
- **Poster (opsional):** gambar yang tampil sebelum video dimuat. Taruh
  `hero-poster.jpg` lalu isi `content.hero.poster` = `/assets/video/hero-poster.jpg`.

## Mengganti / mengatur

Diatur di `src/data/content.ts`:

```ts
hero: {
  video: "/assets/video/hero.mp4",  // ganti path bila perlu
  poster: "",                        // /assets/video/hero-poster.jpg
}
```

- Selama file `hero.mp4` **belum ada**, hero otomatis menampilkan **kolase foto**
  (wordmark + 3 foto) sebagai fallback — tampilan tidak akan kosong/rusak.
- Untuk **menonaktifkan** video dan kembali ke kolase: kosongkan `hero.video` (`""`).

## Ganti `object-contain` → `object-cover`?

Jika ingin video memenuhi lebar penuh tanpa ruang kosong (boleh terpotong sedikit),
ubah di `src/components/sections/HeroSection.tsx`:

```tsx
<HeroVideo src={hero.video} fit="cover" ratio="16/7" fallback={<HeroCollage />} />
```
