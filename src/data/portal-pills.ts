// Default "pill" (tombol link kecil) untuk tiap Kartu Portal di beranda.
// Dipakai sebagai nilai awal saat seed CMS dan sebagai fallback bila CMS kosong.
import { content } from '@/data/content'
import { ppl2Siklus } from '@/data/ppl2'

export type PortalPill = { label: string; href: string }

// PPL 1 — halaman internal (nav tanpa Dashboard).
const ppl1: PortalPill[] = content.nav.filter((n) => n.href !== '/')

const shortPpl2: Record<string, string> = {
  'Siklus PPLT': 'Siklus PPLT',
  'Siklus 1 PPLM': 'Siklus 1',
  'Siklus 2 PPLM': 'Siklus 2',
  'Siklus 3 PPLM': 'Siklus 3',
  'Siklus 4 PPLM': 'Siklus 4',
  'Non Mengajar': 'Non Mengajar',
}
const ppl2: PortalPill[] = [
  { label: 'Beranda', href: '/ppl2' },
  ...ppl2Siklus.map((s) => ({
    label: shortPpl2[s.label] ?? s.label,
    href: `/ppl2/${s.slug}/${s.halaman[0].slug}`,
  })),
  { label: 'Analisis Video', href: '/ppl2#panduan-dosen' },
  { label: 'Penilaian Guru Pamong', href: '/ppl2#panduan-dosen' },
  { label: 'Dokumentasi', href: '/ppl2/non-mengajar/foto' },
]

const ppg: PortalPill[] = [
  { label: 'Beranda', href: '/ppg' },
  { label: 'Berkas Seminar', href: '/ppg/berkas' },
  { label: 'Inovasi Pembelajaran', href: '/ppg/inovasi' },
  { label: 'Classroom Management', href: '/ppg/cm' },
  { label: 'Proyek Kepemimpinan', href: '/ppg/pk' },
  { label: 'Pemb. Sosial Emosional', href: '/ppg/pse' },
  { label: 'Pemb. Mendalam (PMAL)', href: '/ppg/pmal' },
  { label: 'Tugas PPLT', href: 'https://drive.google.com/drive/folders/1UcEdYoCe7kFIa_6QD_y5f3WAeFkPCs86' },
  { label: 'Tugas PPDP', href: 'https://drive.google.com/drive/folders/1FDjGFgTO1frgclcLQpifO2fJhN28Eef1' },
  { label: 'Growth Mindset', href: 'https://drive.google.com/drive/folders/1GAjU-yTsXThd69rS6YZQ_WTQaTopUwSV' },
  { label: 'Tugas PMAD', href: 'https://drive.google.com/drive/folders/1bZY7I-QTR51QeZDmsYNxbmq4sIV90Yb3' },
  { label: 'Tugas FPPN', href: 'https://drive.google.com/drive/folders/1W-M_BPwAk4brjNb8dICwTgNOquYY_k23' },
  { label: 'CT UAS', href: '/portofolio-ct-ayuwulansari#uas' },
]

export const defaultPortalPills = { ppl1, ppl2, ppg }
