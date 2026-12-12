import type { GlobalConfig } from 'payload'

const GRUP = '2. Halaman PPL 1'

// Halaman Profil Mahasiswa — teks, foto/logo (unggah), video, riwayat & keunikan daerah.
export const Profil: GlobalConfig = {
  slug: 'profil-page',
  label: 'Profil',
  admin: { group: GRUP },
  access: { read: () => true },
  fields: [
    {
      type: 'collapsible',
      label: 'Intro — Aku Ayu',
      fields: [
        { name: 'introJudul', type: 'text', label: 'Judul' },
        {
          name: 'introBody',
          type: 'array',
          label: 'Paragraf',
          labels: { singular: 'Paragraf', plural: 'Paragraf' },
          fields: [{ name: 'teks', type: 'textarea', label: 'Isi paragraf' }],
        },
      ],
    },
    {
      type: 'collapsible',
      label: 'Mari Berkenalan',
      fields: [
        { name: 'perkenalanJudul', type: 'text', label: 'Judul' },
        {
          name: 'perkenalanBody',
          type: 'array',
          label: 'Paragraf',
          labels: { singular: 'Paragraf', plural: 'Paragraf' },
          fields: [{ name: 'teks', type: 'textarea', label: 'Isi paragraf' }],
        },
      ],
    },
    {
      type: 'collapsible',
      label: 'Kutipan & Banner',
      fields: [
        { name: 'quoteTeks', type: 'textarea', label: 'Kutipan Ki Hajar' },
        { name: 'quoteOleh', type: 'text', label: 'Kutipan — oleh' },
        { name: 'pribadiBanner', type: 'textarea', label: 'Banner pribadi' },
      ],
    },
    {
      type: 'collapsible',
      label: 'Riwayat Pendidikan',
      fields: [
        { name: 'riwayatIntro', type: 'textarea', label: 'Pengantar riwayat' },
        {
          name: 'pendidikan',
          type: 'array',
          label: 'Daftar pendidikan',
          labels: { singular: 'Pendidikan', plural: 'Pendidikan' },
          fields: [
            { name: 'jenjang', type: 'text', label: 'Jenjang (mis. Pendidikan SD)' },
            { name: 'nama', type: 'text', label: 'Nama sekolah/kampus' },
            { name: 'tahun', type: 'text', label: 'Tahun' },
            { name: 'logo', type: 'upload', relationTo: 'media', label: 'Logo (unggah)' },
            { name: 'mapsUrl', type: 'text', label: 'URL Google Maps' },
          ],
        },
      ],
    },
    {
      type: 'collapsible',
      label: 'Keunikan Daerah',
      fields: [
        { name: 'daerahSubjudul', type: 'text', label: 'Subjudul' },
        { name: 'daerahBody', type: 'textarea', label: 'Deskripsi daerah' },
        { name: 'daerahMonumen', type: 'upload', relationTo: 'media', label: 'Gambar kolase/monumen (unggah)' },
        {
          name: 'daerahCards',
          type: 'array',
          label: 'Kartu keunikan',
          labels: { singular: 'Kartu', plural: 'Kartu' },
          fields: [
            { name: 'judul', type: 'text', label: 'Judul' },
            { name: 'deskripsi', type: 'textarea', label: 'Deskripsi' },
            { name: 'image', type: 'upload', relationTo: 'media', label: 'Gambar (unggah)' },
            { name: 'youtubeId', type: 'text', label: 'ID video YouTube', admin: { description: 'Hanya ID, mis. NBeSeYKJkTY' } },
          ],
        },
      ],
    },
    {
      type: 'collapsible',
      label: 'Pesan Penutup',
      fields: [
        { name: 'pesanTeks', type: 'textarea', label: 'Kutipan pesan' },
        { name: 'pesanOleh', type: 'text', label: 'Pesan — oleh' },
      ],
    },
    {
      type: 'collapsible',
      label: 'Video Profil (opsional)',
      fields: [
        { name: 'akuVideo', type: 'upload', relationTo: 'media', label: 'Video "Aku Ayu" (16:9)' },
        { name: 'akuPoster', type: 'upload', relationTo: 'media', label: 'Poster "Aku Ayu"' },
        { name: 'profilVideo', type: 'upload', relationTo: 'media', label: 'Video perkenalan (4:5)' },
        { name: 'profilPoster', type: 'upload', relationTo: 'media', label: 'Poster perkenalan' },
        { name: 'daerahVideo', type: 'upload', relationTo: 'media', label: 'Video daerah (16:9)' },
        { name: 'daerahPoster', type: 'upload', relationTo: 'media', label: 'Poster daerah' },
        { name: 'pesanVideo', type: 'upload', relationTo: 'media', label: 'Video pesan (3:4)' },
        { name: 'pesanPoster', type: 'upload', relationTo: 'media', label: 'Poster pesan' },
      ],
    },
  ],
}
