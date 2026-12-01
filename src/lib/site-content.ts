import 'server-only'

import configPromise from '@payload-config'
import { getPayload } from 'payload'

import { content as staticContent } from '@/data/content'
import type { SiteContent } from '@/types'

// URL publik dari media yang diunggah (file ada di public/media → /media/<namafile>).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mediaUrl(m: any): string | null {
  return m && typeof m === 'object' && m.filename ? `/media/${m.filename}` : null
}

// Ambil konten situs dari CMS (Payload), digabung di atas data statis sebagai fallback.
// Dipakai di server component (layout/page). Field yang belum dipindah ke CMS tetap dari data statis.
export async function getSiteContent(): Promise<SiteContent> {
  try {
    const payload = await getPayload({ config: configPromise })
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const s = (await payload.findGlobal({ slug: 'settings', depth: 1 })) as any
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const fkRes = (await payload
      .find({ collection: 'foto-kegiatan', sort: 'urutan', depth: 1, limit: 100 })
      .catch(() => null)) as any
    const fotoKegiatan =
      fkRes && Array.isArray(fkRes.docs) && fkRes.docs.length
        ? fkRes.docs.map((d: { id: unknown; judul?: string; gambar?: unknown }) => ({
            id: String(d.id),
            judul: d.judul || '',
            image: mediaUrl(d.gambar) || '',
          }))
        : staticContent.fotoKegiatan

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const portalG = (await payload.findGlobal({ slug: 'portal' }).catch(() => null)) as any
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const petaG = (await payload.findGlobal({ slug: 'peta-penilaian' }).catch(() => null)) as any
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const videoG = (await payload.findGlobal({ slug: 'video', depth: 1 }).catch(() => null)) as any
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const lokRes = (await payload
      .find({ collection: 'lokasi', sort: 'urutan', depth: 1, limit: 50 })
      .catch(() => null)) as any
    const lokasi =
      lokRes && Array.isArray(lokRes.docs) && lokRes.docs.length
        ? lokRes.docs.map(
            (d: {
              id: unknown
              nama?: string
              namaPendek?: string
              peran?: string
              alamat?: string
              logo?: unknown
              embedMapUrl?: string
              mapsLinkUrl?: string
              sectionEyebrow?: string
              judulAwal?: string
              judulHighlight?: string
              judulAkhir?: string
              sectionSubjudul?: string
            }) => ({
              id: String(d.id),
              nama: d.nama || '',
              namaPendek: d.namaPendek || '',
              peran: d.peran || '',
              alamat: d.alamat || '',
              logo: mediaUrl(d.logo) || '',
              embedMapUrl: d.embedMapUrl || '',
              mapsLinkUrl: d.mapsLinkUrl || '',
              sectionEyebrow: d.sectionEyebrow || '',
              judulAwal: d.judulAwal || '',
              judulHighlight: d.judulHighlight || d.nama || '',
              judulAkhir: d.judulAkhir || '',
              sectionSubjudul: d.sectionSubjudul || '',
            }),
          )
        : staticContent.lokasi

    return {
      ...staticContent,
      meta: {
        nama: s?.nama || staticContent.meta.nama,
        gelar: s?.gelar || staticContent.meta.gelar,
        program: s?.program || staticContent.meta.program,
        tahun: s?.tahun || staticContent.meta.tahun,
        kampus: s?.kampus || staticContent.meta.kampus,
        sekolah: s?.sekolah || staticContent.meta.sekolah,
      },
      logos: {
        ppg: mediaUrl(s?.logoPpg) || staticContent.logos.ppg,
        kemendikbud: mediaUrl(s?.logoKemendikbud) || staticContent.logos.kemendikbud,
        ukwms: mediaUrl(s?.logoUkwms) || staticContent.logos.ukwms,
      },
      profil: {
        ...staticContent.profil,
        deskripsi:
          Array.isArray(s?.introParagraf) && s.introParagraf.length
            ? s.introParagraf.map((x: { teks?: string }) => x?.teks || '').filter(Boolean)
            : staticContent.profil.deskripsi,
        foto: {
          ...staticContent.profil.foto,
          kebaya: mediaUrl(s?.fotoKebaya) || staticContent.profil.foto.kebaya,
          graduation: mediaUrl(s?.fotoGraduation) || staticContent.profil.foto.graduation,
          wisuda: mediaUrl(s?.fotoWisuda) || staticContent.profil.foto.wisuda,
          handsup: mediaUrl(s?.fotoHandsup) || staticContent.profil.foto.handsup,
          cheek: mediaUrl(s?.fotoCheek) || staticContent.profil.foto.cheek,
        },
      },
      fotoKegiatan,
      portal: {
        ppl1: {
          eyebrow: portalG?.ppl1Eyebrow || staticContent.portal.ppl1.eyebrow,
          judul: portalG?.ppl1Judul || staticContent.portal.ppl1.judul,
          desc: portalG?.ppl1Desc || staticContent.portal.ppl1.desc,
        },
        ppl2: {
          eyebrow: portalG?.ppl2Eyebrow || staticContent.portal.ppl2.eyebrow,
          judul: portalG?.ppl2Judul || staticContent.portal.ppl2.judul,
          desc: portalG?.ppl2Desc || staticContent.portal.ppl2.desc,
        },
        ppg: {
          eyebrow: portalG?.ppgEyebrow || staticContent.portal.ppg.eyebrow,
          judul: portalG?.ppgJudul || staticContent.portal.ppg.judul,
          desc: portalG?.ppgDesc || staticContent.portal.ppg.desc,
        },
      },
      petaPenilaian: {
        ...staticContent.petaPenilaian,
        judul: petaG?.judul || staticContent.petaPenilaian.judul,
        subjudul: petaG?.subjudul || staticContent.petaPenilaian.subjudul,
      },
      hero: {
        ...staticContent.hero,
        video: mediaUrl(videoG?.heroVideo) || staticContent.hero.video,
        poster: mediaUrl(videoG?.heroPoster) || staticContent.hero.poster,
        introVideo: mediaUrl(videoG?.introVideo) || staticContent.hero.introVideo,
        introPoster: mediaUrl(videoG?.introPoster) || staticContent.hero.introPoster,
        footerVideo: mediaUrl(videoG?.footerVideo) || staticContent.hero.footerVideo,
        footerPoster: mediaUrl(videoG?.footerPoster) || staticContent.hero.footerPoster,
      },
      lokasi,
    }
  } catch {
    // DB belum siap / error → pakai data statis supaya situs tetap tampil
    return staticContent
  }
}
