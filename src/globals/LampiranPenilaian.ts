import type { GlobalConfig } from 'payload'

// Halaman Lampiran Penilaian — kartu PDF Penilaian Guru Pamong per siklus (Drive ID).
export const LampiranPenilaian: GlobalConfig = {
  slug: 'lampiran-penilaian-page',
  label: 'Lampiran Penilaian',
  admin: { group: '2. Halaman PPL 1' },
  access: { read: () => true },
  fields: [
    { name: 'judul', type: 'text', label: 'Judul' },
    { name: 'subjudul', type: 'textarea', label: 'Subjudul' },
    {
      name: 'items',
      type: 'array',
      label: 'Kartu penilaian',
      labels: { singular: 'Kartu', plural: 'Kartu' },
      fields: [
        { name: 'siklus', type: 'text', label: 'Nama siklus' },
        { name: 'driveFileId', type: 'text', label: 'ID file Google Drive (PDF)', admin: { description: 'Tempel ID file Drive saja (kosong = kartu placeholder).' } },
      ],
    },
  ],
}
