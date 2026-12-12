import type { GlobalConfig } from 'payload'

// Halaman Analisis Mendalam — per siklus, 4 sub-analisis (isi tunggal / bagian terstruktur).
export const AnalisisMendalam: GlobalConfig = {
  slug: 'analisis-mendalam-page',
  label: 'Analisis Mendalam',
  admin: { group: '2. Halaman PPL 1' },
  access: { read: () => true },
  fields: [
    { name: 'judul', type: 'text', label: 'Judul' },
    { name: 'subjudul', type: 'textarea', label: 'Subjudul' },
    { name: 'mindmap', type: 'upload', relationTo: 'media', label: 'Gambar mind map (16:9, unggah)' },
    {
      name: 'siklus',
      type: 'array',
      label: 'Siklus',
      labels: { singular: 'Siklus', plural: 'Siklus' },
      fields: [
        { name: 'label', type: 'text', label: 'Nama siklus' },
        { name: 'cover', type: 'upload', relationTo: 'media', label: 'Cover (unggah)' },
        {
          name: 'analisis',
          type: 'array',
          label: 'Sub-analisis',
          labels: { singular: 'Analisis', plural: 'Analisis' },
          fields: [
            { name: 'judul', type: 'text', label: 'Judul' },
            { name: 'ikon', type: 'text', label: 'Nama ikon', admin: { description: 'mis. book / slides / pencil / star' } },
            {
              name: 'isi',
              type: 'textarea',
              label: 'Isi (paragraf tunggal)',
              admin: { description: 'Isi ini ATAU bagian terstruktur di bawah (jangan dua-duanya).' },
            },
            {
              name: 'bagian',
              type: 'array',
              label: 'Bagian terstruktur (opsional)',
              labels: { singular: 'Bagian', plural: 'Bagian' },
              admin: { description: 'Mis. Konteks / Tujuan / Kelebihan / Kekurangan / Kajian Teori.' },
              fields: [
                { name: 'label', type: 'text', label: 'Label' },
                { name: 'teks', type: 'textarea', label: 'Isi' },
              ],
            },
          ],
        },
      ],
    },
  ],
}
