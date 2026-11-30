# Asset Placeholder

Folder ini menampung asset yang diexport dari Figma (PRD §12 & §16).

```
assets/
├── images/   # foto profil, ilustrasi hero, foto dokumentasi (WebP/PNG optimized)
├── icons/    # ikon SVG dari Figma
└── logos/    # logo PPG, Kemendikbudristek, wordmark "Portofolio"
```

## Cara mengganti placeholder

Saat ini foto/ilustrasi memakai `<ImagePlaceholder/>` karena belum diexport
(akun Figma Starter membatasi export via MCP). Untuk mengganti:

1. **Foto profil** — export dari Figma → simpan ke `images/profil.webp`,
   lalu isi `profil.fotoUrl` di `src/data/content.ts` dengan
   `/assets/images/profil.webp`.
2. **Foto dokumentasi** — simpan ke `images/`, isi `imageUrl` tiap item
   `dokumentasi[]` di `src/data/content.ts`.
3. **Video YouTube** — isi `youtubeId` tiap item `video[]` (ID dari URL
   `youtube.com/watch?v=<ID>`).
4. **Dokumen Drive** — isi `driveFileId` tiap item `lampiran[]` (ID dari URL
   `drive.google.com/file/d/<ID>/view`). File harus "Anyone with the link – Viewer".

Semua warna/font/radius adalah design token di `tailwind.config.ts` dan bisa
disesuaikan dengan nilai eksak Figma.
