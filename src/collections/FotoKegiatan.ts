import type { CollectionConfig } from 'payload'

// Galeri foto kegiatan di beranda. Tiap item = gambar (upload) + judul + urutan.
export const FotoKegiatan: CollectionConfig = {
  slug: 'foto-kegiatan',
  labels: { singular: 'Foto Kegiatan', plural: 'Foto Kegiatan' },
  admin: {
    group: '1. Halaman Utama',
    useAsTitle: 'judul',
    defaultColumns: ['judul', 'urutan'],
  },
  access: { read: () => true },
  defaultSort: 'urutan',
  fields: [
    { name: 'gambar', type: 'upload', relationTo: 'media', required: true, label: 'Gambar' },
    { name: 'judul', type: 'text', label: 'Judul / keterangan' },
    { name: 'urutan', type: 'number', label: 'Urutan', defaultValue: 0 },
  ],
}
