import type { GlobalConfig, Field } from 'payload'

// Field array "pill" (tombol link kecil) untuk satu kartu portal.
// href bisa: tautan halaman (mis. /profil), file/Drive (https://...), atau anchor (#uas).
const pillsField = (name: string): Field => ({
  name,
  type: 'array',
  label: 'Tombol link (pill)',
  labels: { singular: 'Tombol', plural: 'Tombol' },
  admin: {
    description:
      'Tombol kecil di dalam kartu. href: tautan halaman (mis. /profil), file/Drive (https://...), atau anchor (#uas). Kosongkan seluruh daftar untuk memakai tombol bawaan.',
  },
  fields: [
    { name: 'label', type: 'text', label: 'Teks tombol', required: true },
    { name: 'href', type: 'text', label: 'Tautan (href)', required: true },
  ],
})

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
        pillsField('ppl1Pills'),
      ],
    },
    {
      type: 'collapsible',
      label: 'Kartu PPL 2',
      fields: [
        { name: 'ppl2Eyebrow', type: 'text', label: 'Label kecil (eyebrow)' },
        { name: 'ppl2Judul', type: 'text', label: 'Judul' },
        { name: 'ppl2Desc', type: 'textarea', label: 'Deskripsi' },
        pillsField('ppl2Pills'),
      ],
    },
    {
      type: 'collapsible',
      label: 'Kartu Seminar PPG',
      fields: [
        { name: 'ppgEyebrow', type: 'text', label: 'Label kecil (eyebrow)' },
        { name: 'ppgJudul', type: 'text', label: 'Judul' },
        { name: 'ppgDesc', type: 'textarea', label: 'Deskripsi' },
        pillsField('ppgPills'),
      ],
    },
  ],
}
