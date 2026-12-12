import type { GlobalConfig } from 'payload'

// Halaman Video Pembelajaran — daftar video (embed YouTube).
export const VideoPage: GlobalConfig = {
  slug: 'video-page',
  label: 'Video Pembelajaran',
  admin: { group: '2. Halaman PPL 1' },
  access: { read: () => true },
  fields: [
    {
      name: 'items',
      type: 'array',
      label: 'Daftar video',
      labels: { singular: 'Video', plural: 'Video' },
      fields: [
        { name: 'judul', type: 'text', label: 'Judul' },
        { name: 'deskripsi', type: 'textarea', label: 'Deskripsi' },
        { name: 'kategori', type: 'text', label: 'Kategori (mis. Siklus 1)' },
        { name: 'youtubeId', type: 'text', label: 'ID video YouTube', admin: { description: 'Hanya ID, mis. ZbHwZPxn2C8' } },
      ],
    },
  ],
}
