import type { GlobalConfig } from 'payload'

// Teks judul & subjudul section "Peta Penilaian" di beranda.
// (Daftar kelompok/link bersifat struktural → tetap di kode.)
export const PetaPenilaian: GlobalConfig = {
  slug: 'peta-penilaian',
  label: 'Peta Penilaian',
  admin: { group: '1. Halaman Utama' },
  access: { read: () => true },
  fields: [
    { name: 'judul', type: 'text', label: 'Judul' },
    { name: 'subjudul', type: 'textarea', label: 'Subjudul' },
  ],
}
