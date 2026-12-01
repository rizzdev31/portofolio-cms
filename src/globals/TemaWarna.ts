import type { GlobalConfig, Field } from 'payload'

// Satu field warna memakai color-picker (swatch) kustom.
const colorField = (name: string, label: string, description: string): Field => ({
  name,
  type: 'text',
  label,
  admin: {
    description,
    components: { Field: '@/fields/ColorField' },
  },
})

// Tema Warna situs — ubah warna teks & latar seluruh halaman secara dinamis.
export const TemaWarna: GlobalConfig = {
  slug: 'tema-warna',
  label: 'Tema Warna',
  admin: { group: '1. Halaman Utama' },
  access: { read: () => true },
  fields: [
    {
      name: 'preset',
      type: 'select',
      label: 'Preset tema (cepat)',
      defaultValue: 'pink',
      admin: {
        description:
          'Pilih tema jadi untuk mengubah semua warna sekaligus. Warna di bawah yang diisi akan menimpa preset; kosongkan untuk ikut preset.',
      },
      options: [
        { label: 'Pink (bawaan)', value: 'pink' },
        { label: 'Biru', value: 'biru' },
        { label: 'Ungu', value: 'ungu' },
        { label: 'Hijau', value: 'hijau' },
        { label: 'Oranye', value: 'oranye' },
        { label: 'Kustom (atur manual)', value: 'custom' },
      ],
    },
    {
      type: 'collapsible',
      label: 'Warna Teks & Latar',
      fields: [
        colorField('textHeading', 'Warna teks judul', 'Dipakai judul/heading (navy). Kosong = ikut preset.'),
        colorField('textBody', 'Warna teks isi', 'Paragraf & keterangan. Kosong = ikut preset.'),
        colorField('bgPage', 'Warna latar halaman', 'Latar utama seluruh halaman. Kosong = ikut preset.'),
        colorField('accent', 'Warna aksen lembut', 'Sentuhan kuning/krem pada latar. Kosong = ikut preset.'),
      ],
    },
    {
      type: 'collapsible',
      label: 'Warna Utama & Kartu',
      fields: [
        colorField('primary', 'Warna primer (highlight & tombol)', 'Warna utama: tombol, link, teks pink. Seluruh gradasi dibuat otomatis dari warna ini. Kosong = ikut preset.'),
        colorField('card1', 'Warna kartu PPL 1', 'Gradasi kartu PPL 1 di beranda. Kosong = ikut preset.'),
        colorField('card2', 'Warna kartu PPL 2', 'Gradasi kartu PPL 2 di beranda. Kosong = ikut preset.'),
        colorField('card3', 'Warna kartu Seminar PPG', 'Gradasi kartu Seminar PPG di beranda. Kosong = ikut preset.'),
      ],
    },
  ],
}
