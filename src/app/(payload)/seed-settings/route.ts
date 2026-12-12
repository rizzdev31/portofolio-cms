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

  // Unggah media yang bisa gagal (file tak ada) tanpa menggagalkan seed.
  const tryMedia = async (p: string | undefined, alt: string) => {
    if (!p) return undefined
    try {
      return await ensureMedia(p, alt)
    } catch {
      return undefined
    }
  }

  // Profil (halaman PPL 1): isi hanya bila global masih kosong (jangan timpa edit admin).
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const profNow = (await payload.findGlobal({ slug: 'profil-page' }).catch(() => null)) as any
  let profSeeded = 0
  if (!profNow?.introJudul) {
    const pr = content.profil
    const pendidikan = []
    for (const p of pr.riwayat.pendidikan) {
      pendidikan.push({
        jenjang: p.jenjang,
        nama: p.nama,
        tahun: p.tahun || '',
        logo: await tryMedia(p.logo, p.nama),
        mapsUrl: p.mapsUrl || '',
      })
    }
    const daerahCards = []
    for (const c of pr.daerah.cards) {
      daerahCards.push({
        judul: c.judul,
        deskripsi: c.deskripsi,
        image: await tryMedia(c.image, c.judul),
        youtubeId: c.youtubeId || '',
      })
    }
    await payload.updateGlobal({
      slug: 'profil-page',
      data: {
        introJudul: pr.intro.judul,
        introBody: pr.intro.body.map((teks) => ({ teks })),
        perkenalanJudul: pr.perkenalan.judul,
        perkenalanBody: pr.perkenalan.body.map((teks) => ({ teks })),
        quoteTeks: pr.quoteKiHajar.teks,
        quoteOleh: pr.quoteKiHajar.oleh,
        pribadiBanner: pr.pribadiBanner,
        riwayatIntro: pr.riwayat.intro,
        pendidikan,
        daerahSubjudul: pr.daerah.subjudul,
        daerahBody: pr.daerah.body,
        daerahMonumen: await tryMedia(pr.daerah.monumen, 'Monumen daerah'),
        daerahCards,
        pesanTeks: pr.pesan.teks,
        pesanOleh: pr.pesan.oleh,
        akuVideo: await tryMedia(content.hero.akuVideo, 'Video Aku Ayu'),
        profilVideo: await tryMedia(content.hero.profilVideo, 'Video perkenalan'),
        daerahVideo: await tryMedia(content.hero.daerahVideo, 'Video daerah'),
        pesanVideo: await tryMedia(content.hero.pesanVideo, 'Video pesan'),
      },
    })
    profSeeded = 1
  }

  // Filosofi Mengajar
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const filoNow = (await payload.findGlobal({ slug: 'filosofi-page' }).catch(() => null)) as any
  let filoSeeded = 0
  if (!filoNow?.judul) {
    const fl = content.filosofi
    const blok = []
    for (const b of fl.blok) {
      blok.push({ judul: b.judul, foto: await tryMedia(b.foto, b.judul), teks: b.teks })
    }
    await payload.updateGlobal({
      slug: 'filosofi-page',
      data: {
        judul: fl.judul,
        intro: fl.intro,
        mindmap: await tryMedia(fl.mindmap, 'Mind map filosofi'),
        blok,
      },
    })
    filoSeeded = 1
  }

  // Refleksi Akhir PPLT
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const reflNow = (await payload.findGlobal({ slug: 'refleksi-page' }).catch(() => null)) as any
  let reflSeeded = 0
  if (!reflNow?.judul) {
    const rf = content.refleksi
    await payload.updateGlobal({
      slug: 'refleksi-page',
      data: {
        judul: rf.judul,
        intro: rf.intro,
        sampul: await tryMedia(rf.sampul, 'Sampul refleksi'),
        fotoTengah: await tryMedia(rf.fotoTengah, 'Foto tengah refleksi'),
        blok: rf.blok.map((b) => ({
          judul: b.judul,
          ikon: b.ikon,
          paragraf: b.paragraf.map((teks) => ({ teks })),
        })),
        penutupJudul: rf.penutup.judul,
        penutupParagraf: rf.penutup.paragraf.map((teks) => ({ teks })),
        quoteTeks: rf.penutup.quote.teks,
        quoteOleh: rf.penutup.quote.oleh,
      },
    })
    reflSeeded = 1
  }

  // Video Pembelajaran
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const vidNow = (await payload.findGlobal({ slug: 'video-page' }).catch(() => null)) as any
  let vidSeeded = 0
  if (!vidNow?.items?.length) {
    await payload.updateGlobal({
      slug: 'video-page',
      data: {
        items: content.video.map((v) => ({
          judul: v.judul,
          deskripsi: v.deskripsi,
          kategori: v.kategori,
          youtubeId: v.youtubeId,
        })),
      },
    })
    vidSeeded = 1
  }

  // Lampiran Penilaian
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const lpNow = (await payload.findGlobal({ slug: 'lampiran-penilaian-page' }).catch(() => null)) as any
  let lpSeeded = 0
  if (!lpNow?.judul) {
    await payload.updateGlobal({
      slug: 'lampiran-penilaian-page',
      data: {
        judul: content.lampiranPenilaian.judul,
        subjudul: content.lampiranPenilaian.subjudul,
        items: content.lampiranPenilaian.items.map((it) => ({
          siklus: it.siklus,
          driveFileId: it.driveFileId,
        })),
      },
    })
    lpSeeded = 1
  }

  // Dokumentasi
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const dokNow = (await payload.findGlobal({ slug: 'dokumentasi-page' }).catch(() => null)) as any
  let dokSeeded = 0
  if (!dokNow?.items?.length) {
    const items = []
    for (const d of content.dokumentasi) {
      items.push({
        judul: d.judul,
        keterangan: d.keterangan || '',
        image: await tryMedia(d.image, d.judul),
        tilt: d.tilt ?? 0,
      })
    }
    const penarikanFoto = []
    for (const f of content.penarikan.foto) {
      penarikanFoto.push({ image: await tryMedia(f, 'Foto penarikan') })
    }
    await payload.updateGlobal({
      slug: 'dokumentasi-page',
      data: {
        introJudul: content.dokumentasiIntro.judul,
        introBody: content.dokumentasiIntro.body.map((teks) => ({ teks })),
        stats: content.dokumentasiIntro.stats.map((s) => ({ angka: s.angka, label: s.label })),
        items,
        penarikanSubjudul: content.penarikan.subjudul,
        penarikanFoto,
      },
    })
    dokSeeded = 1
  }

  // Artefak (Lampiran)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const artNow = (await payload.findGlobal({ slug: 'artefak-lampiran-page' }).catch(() => null)) as any
  let artSeeded = 0
  if (!artNow?.siklus?.length) {
    const siklus = []
    for (const sk of content.siklus) {
      const galeri = []
      for (const g of sk.galeri) galeri.push({ image: await tryMedia(g, sk.label) })
      siklus.push({
        label: sk.label,
        cover: await tryMedia(sk.cover, sk.label),
        galeri,
        dokumen: sk.dokumen.map((d) => ({
          jenis: d.jenis,
          judul: d.judul,
          subjudul: d.subjudul,
          driveFileId: d.driveFileId || '',
          aksi: d.aksi,
          files: (d.files || []).map((f) => ({ judul: f.judul, driveFileId: f.driveFileId })),
        })),
      })
    }
    await payload.updateGlobal({
      slug: 'artefak-lampiran-page',
      data: { cover: await tryMedia('/assets/lampiran/sampul-1.jpg', 'Sampul artefak'), siklus },
    })
    artSeeded = 1
  }

  // Analisis Artefak
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const aaNow = (await payload.findGlobal({ slug: 'analisis-artefak-page' }).catch(() => null)) as any
  let aaSeeded = 0
  if (!aaNow?.judul) {
    const a = content.artefak
    const fotoModel = []
    for (const f of a.fotoModel) fotoModel.push({ image: await tryMedia(f, 'Foto model') })
    await payload.updateGlobal({
      slug: 'analisis-artefak-page',
      data: {
        judul: a.judul,
        sekolah: a.sekolah,
        badge: a.badge,
        heroImage: await tryMedia(a.heroImage, 'Hero artefak'),
        fotoModel,
        kendalaIntro: a.kendala.intro,
        kendalaItems: a.kendala.items.map((it) => ({ judul: it.judul, isi: it.isi })),
        bannerNavy: a.bannerNavy,
        teoriIntro: a.teoriPedagogik.intro,
        teoriItems: a.teoriPedagogik.items.map((it) => ({ judul: it.judul, isi: it.isi })),
        modelIntro: a.modelPembelajaran.intro,
        modelItems: a.modelPembelajaran.items.map((it) => ({ judul: it.judul, isi: it.isi })),
        faktorIntro: a.faktorKeberhasilan.intro,
        faktorItems: a.faktorKeberhasilan.items.map((it) => ({ judul: it.judul, isi: it.isi })),
        rencanaBody: a.rencanaPerubahan.body.map((teks) => ({ teks })),
        rencanaImage: await tryMedia(a.rencanaPerubahan.image, 'Rencana perubahan'),
      },
    })
    aaSeeded = 1
  }

  // Analisis Mendalam
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const amNow = (await payload.findGlobal({ slug: 'analisis-mendalam-page' }).catch(() => null)) as any
  let amSeeded = 0
  if (!amNow?.judul) {
    const am = content.analisisMendalam
    const siklus = []
    for (const sk of am.siklus) {
      siklus.push({
        label: sk.label,
        cover: await tryMedia(sk.cover, sk.label),
        analisis: sk.analisis.map((an) => ({
          judul: an.judul,
          ikon: an.ikon,
          isi: an.isi || '',
          bagian: (an.bagian || []).map((b) => ({ label: b.label, teks: b.teks })),
        })),
      })
    }
    await payload.updateGlobal({
      slug: 'analisis-mendalam-page',
      data: {
        judul: am.judul,
        subjudul: am.subjudul,
        mindmap: await tryMedia(am.mindmap, 'Mind map analisis'),
        siklus,
      },
    })
    amSeeded = 1
  }

  // Model Guru
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mgNow = (await payload.findGlobal({ slug: 'model-guru-page' }).catch(() => null)) as any
  let mgSeeded = 0
  if (!mgNow?.judul) {
    const m = content.modelGuru
    const galeri = []
    for (const g of m.galeri) galeri.push({ foto: await tryMedia(g.foto, g.label), label: g.label })
    await payload.updateGlobal({
      slug: 'model-guru-page',
      data: {
        judul: m.judul,
        pertanyaan: m.pertanyaan,
        badges: m.badges.map((teks) => ({ teks })),
        fotoHero: await tryMedia(m.fotoHero, 'Foto hero guru'),
        galeri,
        misiJudul: m.misi.judul,
        misiBody: m.misi.body.map((teks) => ({ teks })),
        misiImage: await tryMedia(m.misi.image, 'Misi'),
        kompetensiJudul: m.kompetensi.judul,
        kompetensiBody: m.kompetensi.body.map((teks) => ({ teks })),
        kompetensiImage: await tryMedia(m.kompetensi.image, 'Kompetensi'),
        kompetensiCards: m.kompetensi.cards.map((c) => ({ judul: c.judul, isi: c.isi, ikon: c.ikon })),
        karakterJudul: m.karakter.judul,
        karakterBody: m.karakter.body.map((teks) => ({ teks })),
        karakterImage: await tryMedia(m.karakter.image, 'Karakter'),
        karakterCards: m.karakter.cards.map((c) => ({ judul: c.judul, isi: c.isi, ikon: c.ikon })),
        quoteTeks: m.quote.teks,
        quoteOleh: m.quote.oleh,
      },
    })
    mgSeeded = 1
  }

  return NextResponse.json({
    ok: true,
    message: `Seeded. Profil:${profSeeded} Filosofi:${filoSeeded} Refleksi:${reflSeeded} Video:${vidSeeded} LampPenilaian:${lpSeeded} Dokumentasi:${dokSeeded} Artefak:${artSeeded} AnalisisArtefak:${aaSeeded} AnalisisMendalam:${amSeeded} ModelGuru:${mgSeeded}`,
  })
}
