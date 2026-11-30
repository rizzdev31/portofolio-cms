import type { GlobalConfig } from 'payload'

// Pengaturan situs: identitas + logo. Dipakai navbar, footer, metadata, dll.
export const Settings: GlobalConfig = {
  slug: 'settings',
  label: 'Pengaturan Situs',
  admin: { group: 'Konten Situs' },
  access: { read: () => true },
  fields: [
    {
      type: 'collapsible',
      label: 'Identitas',
      fields: [
        { name: 'nama', type: 'text', label: 'Nama', required: true },
        { name: 'gelar', type: 'text', label: 'Gelar' },
        { name: 'program', type: 'text', label: 'Program' },
        { name: 'tahun', type: 'text', label: 'Tahun' },
        { name: 'kampus', type: 'text', label: 'Kampus' },
        { name: 'sekolah', type: 'text', label: 'Sekolah (tempat PPL)' },
      ],
    },
    {
      type: 'collapsible',
      label: 'Logo (unggah gambar)',
      fields: [
        { name: 'logoPpg', type: 'upload', relationTo: 'media', label: 'Logo PPG' },
        { name: 'logoKemendikbud', type: 'upload', relationTo: 'media', label: 'Logo Kemendikbud' },
        { name: 'logoUkwms', type: 'upload', relationTo: 'media', label: 'Logo UKWMS' },
      ],
    },
    {
      type: 'collapsible',
      label: 'Beranda — Teks Perkenalan',
      fields: [
        {
          name: 'introParagraf',
          label: 'Paragraf Perkenalan',
          type: 'array',
          labels: { singular: 'Paragraf', plural: 'Paragraf' },
          fields: [{ name: 'teks', type: 'textarea', label: 'Isi paragraf' }],
        },
      ],
    },
  ],
}
