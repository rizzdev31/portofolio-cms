import type { GlobalConfig } from 'payload'

// Halaman Filosofi Mengajar — judul, pengantar, mind map, dan blok materi.
export const Filosofi: GlobalConfig = {
  slug: 'filosofi-page',
  label: 'Filosofi Mengajar',
  admin: { group: '2. Halaman PPL 1' },
  access: { read: () => true },
  fields: [
    { name: 'judul', type: 'text', label: 'Judul' },
    { name: 'intro', type: 'textarea', label: 'Pengantar' },
    { name: 'mindmap', type: 'upload', relationTo: 'media', label: 'Gambar mind map (16:9, unggah)' },
    {
      name: 'blok',
      type: 'array',
      label: 'Blok materi',
      labels: { singular: 'Blok', plural: 'Blok' },
      fields: [
        { name: 'judul', type: 'text', label: 'Judul blok' },
        { name: 'foto', type: 'upload', relationTo: 'media', label: 'Foto (unggah)' },
        { name: 'teks', type: 'textarea', label: 'Isi' },
      ],
    },
  ],
}
