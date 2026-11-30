import path from 'path'

import type { CollectionConfig } from 'payload'

// Media (gambar) yang diunggah pengguna lewat panel. File disimpan di public/media
// → disajikan Next.js di /media/<namafile>.
export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Media', plural: 'Media' },
  admin: { group: 'Konten Situs' },
  access: { read: () => true },
  upload: {
    staticDir: path.resolve(process.cwd(), 'public/media'),
    mimeTypes: ['image/*'],
  },
  fields: [{ name: 'alt', type: 'text', label: 'Teks alternatif' }],
}
