import type { GlobalConfig, Field } from 'payload'

const bodyArr = (name: string): Field => ({
  name,
  type: 'array',
  label: 'Paragraf',
  labels: { singular: 'Paragraf', plural: 'Paragraf' },
  fields: [{ name: 'teks', type: 'textarea', label: 'Isi' }],
})

const kartuArr = (name: string): Field => ({
  name,
  type: 'array',
  label: 'Kartu',
  labels: { singular: 'Kartu', plural: 'Kartu' },
  fields: [
    { name: 'judul', type: 'text', label: 'Judul' },
    { name: 'isi', type: 'textarea', label: 'Isi' },
    { name: 'ikon', type: 'text', label: 'Nama ikon' },
  ],
})

// Halaman Model Guru — misi, kompetensi, karakter, galeri, kutipan.
export const ModelGuru: GlobalConfig = {
  slug: 'model-guru-page',
  label: 'Model Guru',
  admin: { group: '2. Halaman PPL 1' },
  access: { read: () => true },
  fields: [
    {
      type: 'collapsible',
      label: 'Header',
      fields: [
        { name: 'judul', type: 'text', label: 'Judul' },
        { name: 'pertanyaan', type: 'text', label: 'Pertanyaan' },
        {
          name: 'badges',
          type: 'array',
          label: 'Badge',
          labels: { singular: 'Badge', plural: 'Badge' },
          fields: [{ name: 'teks', type: 'text', label: 'Teks' }],
        },
        { name: 'fotoHero', type: 'upload', relationTo: 'media', label: 'Foto hero (unggah)' },
      ],
    },
    {
      name: 'galeri',
      type: 'array',
      label: 'Galeri sampul (4 foto)',
      labels: { singular: 'Foto', plural: 'Foto' },
      fields: [
        { name: 'foto', type: 'upload', relationTo: 'media', label: 'Foto (unggah)' },
        { name: 'label', type: 'text', label: 'Label' },
      ],
    },
    {
      type: 'collapsible',
      label: 'Misi',
      fields: [
        { name: 'misiJudul', type: 'text', label: 'Judul' },
        bodyArr('misiBody'),
        { name: 'misiImage', type: 'upload', relationTo: 'media', label: 'Gambar (unggah)' },
      ],
    },
    {
      type: 'collapsible',
      label: 'Kompetensi',
      fields: [
        { name: 'kompetensiJudul', type: 'text', label: 'Judul' },
        bodyArr('kompetensiBody'),
        { name: 'kompetensiImage', type: 'upload', relationTo: 'media', label: 'Gambar (unggah)' },
        kartuArr('kompetensiCards'),
      ],
    },
    {
      type: 'collapsible',
      label: 'Karakter',
      fields: [
        { name: 'karakterJudul', type: 'text', label: 'Judul' },
        bodyArr('karakterBody'),
        { name: 'karakterImage', type: 'upload', relationTo: 'media', label: 'Gambar (unggah)' },
        kartuArr('karakterCards'),
      ],
    },
    {
      type: 'collapsible',
      label: 'Kutipan',
      fields: [
        { name: 'quoteTeks', type: 'textarea', label: 'Kutipan' },
        { name: 'quoteOleh', type: 'text', label: 'Oleh' },
      ],
    },
  ],
}
