// Route sementara (dev-only): isi Global "Pengaturan" + unggah logo dari data statis.
import path from 'path'

import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { NextResponse } from 'next/server'

import { content } from '@/data/content'

export const dynamic = 'force-dynamic'

export async function GET() {
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json({ error: 'Nonaktif di produksi' }, { status: 404 })
  }
  const payload = await getPayload({ config: configPromise })

  // Unggah logo ke koleksi Media (idempoten: pakai lagi bila sudah ada).
  async function ensureLogo(publicPath: string, alt: string) {
    const filename = path.basename(publicPath)
    const existing = await payload.find({
      collection: 'media',
      where: { filename: { equals: filename } },
      limit: 1,
    })
    if (existing.docs[0]) return existing.docs[0].id
    const abs = path.resolve(process.cwd(), 'public', publicPath.replace(/^\//, ''))
    const doc = await payload.create({ collection: 'media', data: { alt }, filePath: abs })
    return doc.id
  }

  const logoPpg = await ensureLogo(content.logos.ppg, 'Logo PPG')
  const logoKemendikbud = await ensureLogo(content.logos.kemendikbud, 'Logo Kemendikbud')
  const logoUkwms = await ensureLogo(content.logos.ukwms, 'Logo UKWMS')

  await payload.updateGlobal({
    slug: 'settings',
    data: {
      nama: content.meta.nama,
      gelar: content.meta.gelar,
      program: content.meta.program,
      tahun: content.meta.tahun,
      kampus: content.meta.kampus,
      sekolah: content.meta.sekolah,
      logoPpg,
      logoKemendikbud,
      logoUkwms,
      introParagraf: content.profil.deskripsi.map((teks) => ({ teks })),
    },
  })
  return NextResponse.json({ ok: true, message: 'Pengaturan + logo ter-seed' })
}
