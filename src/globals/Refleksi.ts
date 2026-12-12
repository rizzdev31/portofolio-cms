import type { GlobalConfig } from 'payload'

// Halaman Refleksi Akhir PPLT — sampul, blok refleksi (timeline), dan penutup.
export const Refleksi: GlobalConfig = {
  slug: 'refleksi-page',
  label: 'Refleksi Akhir PPLT',
  admin: { group: '2. Halaman PPL 1' },
  access: { read: () => true },
  fields: [
    { name: 'judul', type: 'text', label: 'Judul' },
    { name: 'intro', type: 'textarea', label: 'Pengantar' },
    { name: 'sampul', type: 'upload', relationTo: 'media', label: 'Foto sampul (unggah)' },
    { name: 'fotoTengah', type: 'upload', relationTo: 'media', label: 'Foto tengah (unggah)' },
    {
      name: 'blok',
      type: 'array',
      label: 'Blok refleksi',
      labels: { singular: 'Blok', plural: 'Blok' },
      fields: [
        { name: 'judul', type: 'text', label: 'Judul blok' },
        { name: 'ikon', type: 'text', label: 'Nama ikon', admin: { description: 'mis. book / spark / hands' } },
        {
          name: 'paragraf',
          type: 'array',
          label: 'Paragraf',
          labels: { singular: 'Paragraf', plural: 'Paragraf' },
          fields: [{ name: 'teks', type: 'textarea', label: 'Isi' }],
        },
      ],
    },
    {
      type: 'collapsible',
      label: 'Penutup',
      fields: [
        { name: 'penutupJudul', type: 'text', label: 'Judul penutup' },
        {
          name: 'penutupParagraf',
          type: 'array',
          label: 'Paragraf penutup',
          labels: { singular: 'Paragraf', plural: 'Paragraf' },
          fields: [{ name: 'teks', type: 'textarea', label: 'Isi' }],
        },
        { name: 'quoteTeks', type: 'textarea', label: 'Kutipan' },
        { name: 'quoteOleh', type: 'text', label: 'Kutipan — oleh' },
      ],
    },
  ],
}
