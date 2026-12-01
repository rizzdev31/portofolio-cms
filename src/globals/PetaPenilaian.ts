import type { GlobalConfig } from 'payload'

// Judul/subjudul + daftar kelompok link "Peta Penilaian" di beranda.
// Tiap kelompok = 1 kartu; tiap item = 1 baris link ke halaman/file.
export const PetaPenilaian: GlobalConfig = {
  slug: 'peta-penilaian',
  label: 'Peta Penilaian',
  admin: { group: '1. Halaman Utama' },
  access: { read: () => true },
  fields: [
    { name: 'judul', type: 'text', label: 'Judul' },
    { name: 'subjudul', type: 'textarea', label: 'Subjudul' },
    {
      name: 'groups',
      type: 'array',
      label: 'Kelompok penilaian (kartu)',
      labels: { singular: 'Kelompok', plural: 'Kelompok' },
      admin: {
        description:
          'Tiap kelompok tampil sebagai satu kartu. Kosongkan seluruh daftar untuk memakai bawaan.',
      },
      fields: [
        {
          name: 'id',
          type: 'text',
          label: 'ID anchor',
          required: true,
          admin: { description: 'Tanpa spasi, mis. lk4 / uts / uas (untuk tautan #id).' },
        },
        { name: 'kode', type: 'text', label: 'Kode (judul besar)', required: true },
        { name: 'judul', type: 'text', label: 'Keterangan', required: true },
        {
          name: 'ikon',
          type: 'text',
          label: 'Nama ikon',
          admin: { description: 'mis. document / pencil / star' },
        },
        {
          name: 'items',
          type: 'array',
          label: 'Baris link',
          labels: { singular: 'Link', plural: 'Link' },
          admin: {
            description:
              'href: tautan halaman (mis. /profil), file/Drive (https://...), atau anchor (#uas).',
          },
          fields: [
            { name: 'label', type: 'text', label: 'Teks', required: true },
            { name: 'href', type: 'text', label: 'Tautan (href)', required: true },
          ],
        },
      ],
    },
  ],
}
