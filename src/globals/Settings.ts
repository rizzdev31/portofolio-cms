import type { GlobalConfig } from 'payload'

// Pengaturan situs: identitas + logo. Dipakai navbar, footer, metadata, dll.
export const Settings: GlobalConfig = {
  slug: 'settings',
  label: 'Pengaturan Situs',
  admin: { group: '1. Halaman Utama' },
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
    {
      type: 'collapsible',
      label: 'Foto Profil (unggah gambar)',
      fields: [
        { name: 'fotoKebaya', type: 'upload', relationTo: 'media', label: 'Foto Kebaya' },
        { name: 'fotoGraduation', type: 'upload', relationTo: 'media', label: 'Foto Graduation' },
        { name: 'fotoWisuda', type: 'upload', relationTo: 'media', label: 'Foto Wisuda' },
        { name: 'fotoHandsup', type: 'upload', relationTo: 'media', label: 'Foto Hands-up' },
        { name: 'fotoCheek', type: 'upload', relationTo: 'media', label: 'Foto Pipi (cheek)' },
      ],
    },
  ],
}
