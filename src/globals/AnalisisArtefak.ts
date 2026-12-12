import type { GlobalConfig, Field } from 'payload'

// Array kartu {judul, isi} yang dipakai berulang pada beberapa section.
const kartuItems = (name: string): Field => ({
  name,
  type: 'array',
  label: 'Daftar kartu',
  labels: { singular: 'Kartu', plural: 'Kartu' },
  fields: [
    { name: 'judul', type: 'text', label: 'Judul' },
    { name: 'isi', type: 'textarea', label: 'Isi' },
  ],
})

// Halaman Analisis Artefak — kendala, teori, model, faktor, rencana perubahan.
export const AnalisisArtefak: GlobalConfig = {
  slug: 'analisis-artefak-page',
  label: 'Analisis Artefak',
  admin: { group: '2. Halaman PPL 1' },
  access: { read: () => true },
  fields: [
    {
      type: 'collapsible',
      label: 'Hero',
      fields: [
        { name: 'judul', type: 'text', label: 'Judul' },
        { name: 'sekolah', type: 'text', label: 'Sekolah' },
        { name: 'badge', type: 'text', label: 'Badge' },
        { name: 'heroImage', type: 'upload', relationTo: 'media', label: 'Foto hero (unggah)' },
      ],
    },
    {
      name: 'fotoModel',
      type: 'array',
      label: 'Foto slideshow model pembelajaran',
      labels: { singular: 'Foto', plural: 'Foto' },
      fields: [{ name: 'image', type: 'upload', relationTo: 'media', label: 'Foto (unggah)' }],
    },
    {
      type: 'collapsible',
      label: 'Kendala',
      fields: [
        { name: 'kendalaIntro', type: 'textarea', label: 'Pengantar' },
        kartuItems('kendalaItems'),
      ],
    },
    { name: 'bannerNavy', type: 'textarea', label: 'Banner navy (kalimat penutup kendala)' },
    {
      type: 'collapsible',
      label: 'Teori Pedagogik',
      fields: [
        { name: 'teoriIntro', type: 'textarea', label: 'Pengantar' },
        kartuItems('teoriItems'),
      ],
    },
    {
      type: 'collapsible',
      label: 'Variasi Model Pembelajaran',
      fields: [
        { name: 'modelIntro', type: 'textarea', label: 'Pengantar' },
        kartuItems('modelItems'),
      ],
    },
    {
      type: 'collapsible',
      label: 'Faktor Keberhasilan',
      fields: [
        { name: 'faktorIntro', type: 'textarea', label: 'Pengantar' },
        kartuItems('faktorItems'),
      ],
    },
    {
      type: 'collapsible',
      label: 'Rencana Perubahan',
      fields: [
        {
          name: 'rencanaBody',
          type: 'array',
          label: 'Paragraf',
          labels: { singular: 'Paragraf', plural: 'Paragraf' },
          fields: [{ name: 'teks', type: 'textarea', label: 'Isi' }],
        },
        { name: 'rencanaImage', type: 'upload', relationTo: 'media', label: 'Gambar (unggah)' },
      ],
    },
  ],
}
