import type { GlobalConfig } from 'payload'

// Teks 3 kartu portal di beranda (PPL 1, PPL 2, Seminar PPG).
export const Portal: GlobalConfig = {
  slug: 'portal',
  label: 'Kartu Portal',
  admin: { group: '1. Halaman Utama' },
  access: { read: () => true },
  fields: [
    {
      type: 'collapsible',
      label: 'Kartu PPL 1',
      fields: [
        { name: 'ppl1Eyebrow', type: 'text', label: 'Label kecil (eyebrow)' },
        { name: 'ppl1Judul', type: 'text', label: 'Judul' },
        { name: 'ppl1Desc', type: 'textarea', label: 'Deskripsi' },
      ],
    },
    {
      type: 'collapsible',
      label: 'Kartu PPL 2',
      fields: [
        { name: 'ppl2Eyebrow', type: 'text', label: 'Label kecil (eyebrow)' },
        { name: 'ppl2Judul', type: 'text', label: 'Judul' },
        { name: 'ppl2Desc', type: 'textarea', label: 'Deskripsi' },
      ],
    },
    {
      type: 'collapsible',
      label: 'Kartu Seminar PPG',
      fields: [
        { name: 'ppgEyebrow', type: 'text', label: 'Label kecil (eyebrow)' },
        { name: 'ppgJudul', type: 'text', label: 'Judul' },
        { name: 'ppgDesc', type: 'textarea', label: 'Deskripsi' },
      ],
    },
  ],
}
