import type { GlobalConfig } from 'payload'

// Video beranda (unggah file video + poster gambar). Kosongkan untuk pakai default.
export const Video: GlobalConfig = {
  slug: 'video',
  label: 'Video Beranda',
  admin: { group: '1. Halaman Utama' },
  access: { read: () => true },
  fields: [
    {
      type: 'collapsible',
      label: 'Video Hero (utama)',
      fields: [
        { name: 'heroVideo', type: 'upload', relationTo: 'media', label: 'Video' },
        { name: 'heroPoster', type: 'upload', relationTo: 'media', label: 'Poster (gambar)' },
      ],
    },
    {
      type: 'collapsible',
      label: 'Video Intro (kartu perkenalan)',
      fields: [
        { name: 'introVideo', type: 'upload', relationTo: 'media', label: 'Video' },
        { name: 'introPoster', type: 'upload', relationTo: 'media', label: 'Poster (gambar)' },
      ],
    },
    {
      type: 'collapsible',
      label: 'Video Footer',
      fields: [
        { name: 'footerVideo', type: 'upload', relationTo: 'media', label: 'Video' },
        { name: 'footerPoster', type: 'upload', relationTo: 'media', label: 'Poster (gambar)' },
      ],
    },
  ],
}
