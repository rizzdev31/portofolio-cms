import type { GlobalConfig } from 'payload'

// Halaman Artefak (Lampiran) — per siklus: cover, galeri, dan dokumen (Drive ID).
export const ArtefakLampiran: GlobalConfig = {
  slug: 'artefak-lampiran-page',
  label: 'Artefak (Lampiran)',
  admin: { group: '2. Halaman PPL 1' },
  access: { read: () => true },
  fields: [
    { name: 'cover', type: 'upload', relationTo: 'media', label: 'Foto sampul (unggah)' },
    {
      name: 'siklus',
      type: 'array',
      label: 'Siklus',
      labels: { singular: 'Siklus', plural: 'Siklus' },
      fields: [
        { name: 'label', type: 'text', label: 'Nama siklus' },
        { name: 'cover', type: 'upload', relationTo: 'media', label: 'Cover siklus (unggah)' },
        {
          name: 'galeri',
          type: 'array',
          label: 'Galeri foto',
          labels: { singular: 'Foto', plural: 'Foto' },
          fields: [{ name: 'image', type: 'upload', relationTo: 'media', label: 'Foto (unggah)' }],
        },
        {
          name: 'dokumen',
          type: 'array',
          label: 'Dokumen',
          labels: { singular: 'Dokumen', plural: 'Dokumen' },
          fields: [
            {
              name: 'jenis',
              type: 'select',
              label: 'Jenis',
              options: ['Modul Ajar', 'LKPD', 'PPT', 'Penilaian Guru Pamong', 'Produk Siswa'],
            },
            { name: 'judul', type: 'text', label: 'Judul' },
            { name: 'subjudul', type: 'text', label: 'Subjudul' },
            { name: 'driveFileId', type: 'text', label: 'ID file Google Drive', admin: { description: 'Tempel ID file Drive (kosong = placeholder).' } },
            {
              name: 'aksi',
              type: 'select',
              label: 'Tombol aksi',
              defaultValue: 'View PDF',
              options: ['View PDF', 'View Gallery'],
            },
            {
              name: 'files',
              type: 'array',
              label: 'File tambahan (bila >1 PDF)',
              labels: { singular: 'File', plural: 'File' },
              admin: { description: 'Isi hanya bila dokumen ini punya beberapa PDF (mis. Produk Siswa).' },
              fields: [
                { name: 'judul', type: 'text', label: 'Judul file' },
                { name: 'driveFileId', type: 'text', label: 'ID file Google Drive' },
              ],
            },
          ],
        },
      ],
    },
  ],
}
