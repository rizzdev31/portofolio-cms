import type { CollectionConfig } from 'payload'

// Lokasi (LPTK/kampus & sekolah PPL). Logo = upload, peta = URL Google Maps.
export const Lokasi: CollectionConfig = {
  slug: 'lokasi',
  labels: { singular: 'Lokasi', plural: 'Lokasi' },
  admin: { group: '1. Halaman Utama', useAsTitle: 'nama', defaultColumns: ['nama', 'urutan'] },
  access: { read: () => true },
  defaultSort: 'urutan',
  fields: [
    { name: 'nama', type: 'text', required: true, label: 'Nama lengkap' },
    { name: 'namaPendek', type: 'text', label: 'Nama pendek' },
    { name: 'peran', type: 'textarea', label: 'Peran / keterangan' },
    { name: 'alamat', type: 'textarea', label: 'Alamat' },
    { name: 'logo', type: 'upload', relationTo: 'media', label: 'Logo (unggah)' },
    { name: 'embedMapUrl', type: 'text', label: 'URL Embed Google Maps' },
    { name: 'mapsLinkUrl', type: 'text', label: 'URL Google Maps (tombol buka)' },
    { name: 'urutan', type: 'number', label: 'Urutan', defaultValue: 0 },
    {
      type: 'collapsible',
      label: 'Judul Section di Beranda',
      fields: [
        { name: 'sectionEyebrow', type: 'text', label: 'Label kecil (eyebrow)' },
        { name: 'judulAwal', type: 'text', label: 'Judul — bagian awal' },
        { name: 'judulHighlight', type: 'text', label: 'Judul — bagian warna pink' },
        { name: 'judulAkhir', type: 'text', label: 'Judul — bagian akhir' },
        { name: 'sectionSubjudul', type: 'text', label: 'Subjudul' },
      ],
    },
  ],
}
