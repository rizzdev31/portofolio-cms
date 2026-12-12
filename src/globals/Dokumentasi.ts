import type { GlobalConfig } from 'payload'

// Halaman Dokumentasi — intro+statistik, galeri foto, dan penarikan PPL.
export const Dokumentasi: GlobalConfig = {
  slug: 'dokumentasi-page',
  label: 'Dokumentasi',
  admin: { group: '2. Halaman PPL 1' },
  access: { read: () => true },
  fields: [
    {
      type: 'collapsible',
      label: 'Intro & Statistik',
      fields: [
        { name: 'introJudul', type: 'text', label: 'Judul intro' },
        {
          name: 'introBody',
          type: 'array',
          label: 'Paragraf intro',
          labels: { singular: 'Paragraf', plural: 'Paragraf' },
          fields: [{ name: 'teks', type: 'textarea', label: 'Isi' }],
        },
        {
          name: 'stats',
          type: 'array',
          label: 'Statistik',
          labels: { singular: 'Statistik', plural: 'Statistik' },
          fields: [
            { name: 'angka', type: 'text', label: 'Angka (mis. 8+)' },
            { name: 'label', type: 'text', label: 'Label' },
          ],
        },
      ],
    },
    {
      name: 'items',
      type: 'array',
      label: 'Galeri foto',
      labels: { singular: 'Foto', plural: 'Foto' },
      fields: [
        { name: 'judul', type: 'text', label: 'Judul' },
        { name: 'keterangan', type: 'text', label: 'Keterangan' },
        { name: 'image', type: 'upload', relationTo: 'media', label: 'Foto (unggah)' },
        { name: 'tilt', type: 'number', label: 'Kemiringan (derajat, mis. -3 / 2)' },
      ],
    },
    {
      type: 'collapsible',
      label: 'Penarikan PPL',
      fields: [
        { name: 'penarikanSubjudul', type: 'textarea', label: 'Subjudul' },
        {
          name: 'penarikanFoto',
          type: 'array',
          label: 'Foto penarikan (3 landscape)',
          labels: { singular: 'Foto', plural: 'Foto' },
          fields: [{ name: 'image', type: 'upload', relationTo: 'media', label: 'Foto (unggah)' }],
        },
      ],
    },
  ],
}
