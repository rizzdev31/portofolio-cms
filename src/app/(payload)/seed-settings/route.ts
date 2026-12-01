// Route sementara (dev-only): isi Pengaturan + unggah logo/foto profil + foto kegiatan dari data statis.
import path from 'path'

import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { NextResponse } from 'next/server'

import { content } from '@/data/content'
import { defaultPortalPills } from '@/data/portal-pills'

export const dynamic = 'force-dynamic'

export async function GET() {
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json({ error: 'Nonaktif di produksi' }, { status: 404 })
  }
  const payload = await getPayload({ config: configPromise })

  // Unggah gambar ke koleksi Media (idempoten: pakai lagi bila sudah ada).
  async function ensureMedia(publicPath: string, alt: string) {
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

  const pf = content.profil.foto
  await payload.updateGlobal({
    slug: 'settings',
    data: {
      nama: content.meta.nama,
      gelar: content.meta.gelar,
      program: content.meta.program,
      tahun: content.meta.tahun,
      kampus: content.meta.kampus,
      sekolah: content.meta.sekolah,
      logoPpg: await ensureMedia(content.logos.ppg, 'Logo PPG'),
      logoKemendikbud: await ensureMedia(content.logos.kemendikbud, 'Logo Kemendikbud'),
      logoUkwms: await ensureMedia(content.logos.ukwms, 'Logo UKWMS'),
      introParagraf: content.profil.deskripsi.map((teks) => ({ teks })),
      fotoKebaya: await ensureMedia(pf.kebaya, 'Foto Kebaya'),
      fotoGraduation: await ensureMedia(pf.graduation, 'Foto Graduation'),
      fotoWisuda: await ensureMedia(pf.wisuda, 'Foto Wisuda'),
      fotoHandsup: await ensureMedia(pf.handsup, 'Foto Hands-up'),
      fotoCheek: await ensureMedia(pf.cheek, 'Foto Cheek'),
    },
  })

  // Foto kegiatan (hanya kalau koleksi masih kosong, hindari duplikat).
  const existingFK = await payload.find({ collection: 'foto-kegiatan', limit: 1 })
  let fkCreated = 0
  if (existingFK.totalDocs === 0) {
    for (let i = 0; i < content.fotoKegiatan.length; i++) {
      const f = content.fotoKegiatan[i]
      const gambar = await ensureMedia(f.image, f.judul)
      await payload.create({
        collection: 'foto-kegiatan',
        data: { gambar, judul: f.judul, urutan: i },
      })
      fkCreated++
    }
  }

  // Lokasi (hanya kalau koleksi masih kosong).
  const existingLok = await payload.find({ collection: 'lokasi', limit: 1 })
  let lokCreated = 0
  if (existingLok.totalDocs === 0) {
    for (let i = 0; i < content.lokasi.length; i++) {
      const l = content.lokasi[i]
      let logo: number | string | undefined
      try {
        if (l.logo) logo = await ensureMedia(l.logo, l.nama)
      } catch {
        logo = undefined
      }
      await payload.create({
        collection: 'lokasi',
        data: {
          nama: l.nama,
          namaPendek: l.namaPendek,
          peran: l.peran,
          alamat: l.alamat,
          logo,
          embedMapUrl: l.embedMapUrl,
          mapsLinkUrl: l.mapsLinkUrl,
          urutan: i,
          sectionEyebrow: l.sectionEyebrow,
          judulAwal: l.judulAwal,
          judulHighlight: l.judulHighlight,
          judulAkhir: l.judulAkhir,
          sectionSubjudul: l.sectionSubjudul,
        },
      })
      lokCreated++
    }
  }

  // Lengkapi field judul section pada dokumen lokasi yang sudah ada (cocok via urutan).
  let lokHeading = 0
  for (let i = 0; i < content.lokasi.length; i++) {
    const l = content.lokasi[i]
    if (l.sectionEyebrow === undefined && l.judulAwal === undefined) continue
    const found = await payload.find({
      collection: 'lokasi',
      where: { urutan: { equals: i } },
      limit: 1,
    })
    const doc = found.docs[0]
    if (!doc) continue
    await payload.update({
      collection: 'lokasi',
      id: doc.id,
      data: {
        sectionEyebrow: l.sectionEyebrow,
        judulAwal: l.judulAwal,
        judulHighlight: l.judulHighlight,
        judulAkhir: l.judulAkhir,
        sectionSubjudul: l.sectionSubjudul,
      },
    })
    lokHeading++
  }

  // Portal: teks + pills (pills hanya diisi bila masih kosong, agar edit admin tak tertimpa).
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const portalNow = (await payload.findGlobal({ slug: 'portal' }).catch(() => null)) as any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const portalData: any = {
    ppl1Eyebrow: content.portal.ppl1.eyebrow,
    ppl1Judul: content.portal.ppl1.judul,
    ppl1Desc: content.portal.ppl1.desc,
    ppl2Eyebrow: content.portal.ppl2.eyebrow,
    ppl2Judul: content.portal.ppl2.judul,
    ppl2Desc: content.portal.ppl2.desc,
    ppgEyebrow: content.portal.ppg.eyebrow,
    ppgJudul: content.portal.ppg.judul,
    ppgDesc: content.portal.ppg.desc,
  }
  if (!portalNow?.ppl1Pills?.length) portalData.ppl1Pills = defaultPortalPills.ppl1
  if (!portalNow?.ppl2Pills?.length) portalData.ppl2Pills = defaultPortalPills.ppl2
  if (!portalNow?.ppgPills?.length) portalData.ppgPills = defaultPortalPills.ppg
  await payload.updateGlobal({ slug: 'portal', data: portalData })

  // Peta Penilaian: judul/subjudul + groups (groups hanya diisi bila masih kosong).
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const petaNow = (await payload.findGlobal({ slug: 'peta-penilaian' }).catch(() => null)) as any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const petaData: any = {
    judul: content.petaPenilaian.judul,
    subjudul: content.petaPenilaian.subjudul,
  }
  if (!petaNow?.groups?.length) {
    petaData.groups = content.petaPenilaian.groups.map((g) => ({
      id: g.id,
      kode: g.kode,
      judul: g.judul,
      ikon: g.ikon,
      items: g.items.map((it) => ({ label: it.label, href: it.href })),
    }))
  }
  await payload.updateGlobal({ slug: 'peta-penilaian', data: petaData })

  return NextResponse.json({
    ok: true,
    message: `Seeded. Foto kegiatan: ${fkCreated}, Lokasi: ${lokCreated}, Judul lokasi: ${lokHeading}`,
  })
}
