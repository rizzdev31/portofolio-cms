import 'server-only'

import configPromise from '@payload-config'
import { getPayload } from 'payload'

import { content as staticContent } from '@/data/content'
import { defaultPortalPills } from '@/data/portal-pills'
import type { SiteContent } from '@/types'

// Ambil daftar pill {label, href} dari global Portal; fallback ke bawaan bila kosong.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function pills(arr: any, fallback: { label: string; href: string }[]) {
  return Array.isArray(arr) && arr.length
    ? arr
        .map((p: { label?: string; href?: string }) => ({ label: p?.label || '', href: p?.href || '' }))
        .filter((p: { label: string; href: string }) => p.label && p.href)
    : fallback
}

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
    const temaG = (await payload.findGlobal({ slug: 'tema-warna' }).catch(() => null)) as any
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const profG = (await payload.findGlobal({ slug: 'profil-page', depth: 1 }).catch(() => null)) as any
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const filoG = (await payload.findGlobal({ slug: 'filosofi-page', depth: 1 }).catch(() => null)) as any
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const reflG = (await payload.findGlobal({ slug: 'refleksi-page', depth: 1 }).catch(() => null)) as any
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const vidG = (await payload.findGlobal({ slug: 'video-page' }).catch(() => null)) as any
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const lpG = (await payload.findGlobal({ slug: 'lampiran-penilaian-page' }).catch(() => null)) as any
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const dokG = (await payload.findGlobal({ slug: 'dokumentasi-page', depth: 1 }).catch(() => null)) as any
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const artG = (await payload.findGlobal({ slug: 'artefak-lampiran-page', depth: 1 }).catch(() => null)) as any
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const aaG = (await payload.findGlobal({ slug: 'analisis-artefak-page', depth: 1 }).catch(() => null)) as any
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const amG = (await payload.findGlobal({ slug: 'analisis-mendalam-page', depth: 1 }).catch(() => null)) as any
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const mgG = (await payload.findGlobal({ slug: 'model-guru-page', depth: 1 }).catch(() => null)) as any

    // Kartu {judul, isi} dari array; fallback statis.
    const kartu = (
      arr: unknown,
      fb: { judul: string; isi: string; ikon?: string }[],
    ): { judul: string; isi: string; ikon?: string }[] =>
      Array.isArray(arr) && arr.length
        ? (arr as { judul?: string; isi?: string; ikon?: string }[]).map((c) => ({
            judul: c.judul || '',
            isi: c.isi || '',
            ...(c.ikon ? { ikon: c.ikon } : {}),
          }))
        : fb

    // Teks paragraf dari array {teks} → string[]; fallback ke statis.
    const paras = (arr: unknown, fb: string[]): string[] =>
      Array.isArray(arr) && arr.length
        ? (arr as { teks?: string }[]).map((x) => x?.teks || '').filter(Boolean)
        : fb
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
        intro: {
          judul: profG?.introJudul || staticContent.profil.intro.judul,
          body: paras(profG?.introBody, staticContent.profil.intro.body),
        },
        perkenalan: {
          judul: profG?.perkenalanJudul || staticContent.profil.perkenalan.judul,
          body: paras(profG?.perkenalanBody, staticContent.profil.perkenalan.body),
        },
        quoteKiHajar: {
          teks: profG?.quoteTeks || staticContent.profil.quoteKiHajar.teks,
          oleh: profG?.quoteOleh || staticContent.profil.quoteKiHajar.oleh,
        },
        pribadiBanner: profG?.pribadiBanner || staticContent.profil.pribadiBanner,
        riwayat: {
          ...staticContent.profil.riwayat,
          intro: profG?.riwayatIntro || staticContent.profil.riwayat.intro,
          pendidikan:
            Array.isArray(profG?.pendidikan) && profG.pendidikan.length
              ? profG.pendidikan.map(
                  (p: { jenjang?: string; nama?: string; tahun?: string; logo?: unknown; mapsUrl?: string }, i: number) => ({
                    jenjang: p.jenjang || '',
                    nama: p.nama || '',
                    tahun: p.tahun || '',
                    logo: mediaUrl(p.logo) || staticContent.profil.riwayat.pendidikan[i]?.logo || '',
                    mapsUrl: p.mapsUrl || '',
                  }),
                )
              : staticContent.profil.riwayat.pendidikan,
        },
        daerah: {
          ...staticContent.profil.daerah,
          subjudul: profG?.daerahSubjudul || staticContent.profil.daerah.subjudul,
          body: profG?.daerahBody || staticContent.profil.daerah.body,
          monumen: mediaUrl(profG?.daerahMonumen) || staticContent.profil.daerah.monumen,
          cards:
            Array.isArray(profG?.daerahCards) && profG.daerahCards.length
              ? profG.daerahCards.map(
                  (c: { judul?: string; deskripsi?: string; image?: unknown; youtubeId?: string }, i: number) => ({
                    judul: c.judul || '',
                    deskripsi: c.deskripsi || '',
                    image: mediaUrl(c.image) || staticContent.profil.daerah.cards[i]?.image || '',
                    youtubeId: c.youtubeId || '',
                  }),
                )
              : staticContent.profil.daerah.cards,
        },
        pesan: {
          teks: profG?.pesanTeks || staticContent.profil.pesan.teks,
          oleh: profG?.pesanOleh || staticContent.profil.pesan.oleh,
        },
      },
      fotoKegiatan,
      portal: {
        ppl1: {
          eyebrow: portalG?.ppl1Eyebrow || staticContent.portal.ppl1.eyebrow,
          judul: portalG?.ppl1Judul || staticContent.portal.ppl1.judul,
          desc: portalG?.ppl1Desc || staticContent.portal.ppl1.desc,
          pills: pills(portalG?.ppl1Pills, defaultPortalPills.ppl1),
        },
        ppl2: {
          eyebrow: portalG?.ppl2Eyebrow || staticContent.portal.ppl2.eyebrow,
          judul: portalG?.ppl2Judul || staticContent.portal.ppl2.judul,
          desc: portalG?.ppl2Desc || staticContent.portal.ppl2.desc,
          pills: pills(portalG?.ppl2Pills, defaultPortalPills.ppl2),
        },
        ppg: {
          eyebrow: portalG?.ppgEyebrow || staticContent.portal.ppg.eyebrow,
          judul: portalG?.ppgJudul || staticContent.portal.ppg.judul,
          desc: portalG?.ppgDesc || staticContent.portal.ppg.desc,
          pills: pills(portalG?.ppgPills, defaultPortalPills.ppg),
        },
      },
      petaPenilaian: {
        ...staticContent.petaPenilaian,
        judul: petaG?.judul || staticContent.petaPenilaian.judul,
        subjudul: petaG?.subjudul || staticContent.petaPenilaian.subjudul,
        groups:
          Array.isArray(petaG?.groups) && petaG.groups.length
            ? petaG.groups.map(
                (g: {
                  id?: string
                  kode?: string
                  judul?: string
                  ikon?: string
                  items?: { label?: string; href?: string }[]
                }) => ({
                  id: g.id || '',
                  kode: g.kode || '',
                  judul: g.judul || '',
                  ikon: g.ikon || 'document',
                  items: Array.isArray(g.items)
                    ? g.items
                        .map((it) => ({ label: it?.label || '', href: it?.href || '' }))
                        .filter((it) => it.label && it.href)
                    : [],
                }),
              )
            : staticContent.petaPenilaian.groups,
      },
      hero: {
        ...staticContent.hero,
        video: mediaUrl(videoG?.heroVideo) || staticContent.hero.video,
        poster: mediaUrl(videoG?.heroPoster) || staticContent.hero.poster,
        introVideo: mediaUrl(videoG?.introVideo) || staticContent.hero.introVideo,
        introPoster: mediaUrl(videoG?.introPoster) || staticContent.hero.introPoster,
        footerVideo: mediaUrl(videoG?.footerVideo) || staticContent.hero.footerVideo,
        footerPoster: mediaUrl(videoG?.footerPoster) || staticContent.hero.footerPoster,
        // Video khusus halaman Profil (dari global Profil)
        akuVideo: mediaUrl(profG?.akuVideo) || staticContent.hero.akuVideo,
        akuPoster: mediaUrl(profG?.akuPoster) || staticContent.hero.akuPoster,
        profilVideo: mediaUrl(profG?.profilVideo) || staticContent.hero.profilVideo,
        profilPoster: mediaUrl(profG?.profilPoster) || staticContent.hero.profilPoster,
        daerahVideo: mediaUrl(profG?.daerahVideo) || staticContent.hero.daerahVideo,
        daerahPoster: mediaUrl(profG?.daerahPoster) || staticContent.hero.daerahPoster,
        pesanVideo: mediaUrl(profG?.pesanVideo) || staticContent.hero.pesanVideo,
        pesanPoster: mediaUrl(profG?.pesanPoster) || staticContent.hero.pesanPoster,
      },
      refleksi: {
        ...staticContent.refleksi,
        judul: reflG?.judul || staticContent.refleksi.judul,
        intro: reflG?.intro || staticContent.refleksi.intro,
        sampul: mediaUrl(reflG?.sampul) || staticContent.refleksi.sampul,
        fotoTengah: mediaUrl(reflG?.fotoTengah) || staticContent.refleksi.fotoTengah,
        blok:
          Array.isArray(reflG?.blok) && reflG.blok.length
            ? reflG.blok.map(
                (b: { judul?: string; ikon?: string; paragraf?: { teks?: string }[] }, i: number) => ({
                  judul: b.judul || '',
                  ikon: b.ikon || staticContent.refleksi.blok[i]?.ikon || 'book',
                  paragraf: paras(b.paragraf, staticContent.refleksi.blok[i]?.paragraf || []),
                }),
              )
            : staticContent.refleksi.blok,
        penutup: {
          judul: reflG?.penutupJudul || staticContent.refleksi.penutup.judul,
          paragraf: paras(reflG?.penutupParagraf, staticContent.refleksi.penutup.paragraf),
          quote: {
            teks: reflG?.quoteTeks || staticContent.refleksi.penutup.quote.teks,
            oleh: reflG?.quoteOleh || staticContent.refleksi.penutup.quote.oleh,
          },
        },
      },
      filosofi: {
        ...staticContent.filosofi,
        judul: filoG?.judul || staticContent.filosofi.judul,
        intro: filoG?.intro || staticContent.filosofi.intro,
        mindmap: mediaUrl(filoG?.mindmap) || staticContent.filosofi.mindmap,
        blok:
          Array.isArray(filoG?.blok) && filoG.blok.length
            ? filoG.blok.map(
                (b: { judul?: string; foto?: unknown; teks?: string }, i: number) => ({
                  judul: b.judul || '',
                  foto: mediaUrl(b.foto) || staticContent.filosofi.blok[i]?.foto || '',
                  teks: b.teks || '',
                }),
              )
            : staticContent.filosofi.blok,
      },
      video:
        Array.isArray(vidG?.items) && vidG.items.length
          ? vidG.items.map(
              (v: { judul?: string; deskripsi?: string; kategori?: string; youtubeId?: string }, i: number) => ({
                id: `v${i}`,
                judul: v.judul || '',
                deskripsi: v.deskripsi || '',
                kategori: v.kategori || '',
                youtubeId: v.youtubeId || '',
              }),
            )
          : staticContent.video,
      lampiranPenilaian: {
        ...staticContent.lampiranPenilaian,
        judul: lpG?.judul || staticContent.lampiranPenilaian.judul,
        subjudul: lpG?.subjudul || staticContent.lampiranPenilaian.subjudul,
        items:
          Array.isArray(lpG?.items) && lpG.items.length
            ? lpG.items.map((it: { siklus?: string; driveFileId?: string }, i: number) => ({
                id: `pgp${i + 1}`,
                siklus: it.siklus || '',
                driveFileId: it.driveFileId || '',
              }))
            : staticContent.lampiranPenilaian.items,
      },
      siklus:
        Array.isArray(artG?.siklus) && artG.siklus.length
          ? artG.siklus.map(
              (
                sk: {
                  label?: string
                  cover?: unknown
                  galeri?: { image?: unknown }[]
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  dokumen?: any[]
                },
                i: number,
              ) => ({
                id: `s${i + 1}`,
                label: sk.label || '',
                cover: mediaUrl(sk.cover) || staticContent.siklus[i]?.cover || '',
                galeri: Array.isArray(sk.galeri)
                  ? sk.galeri.map((g, j) => mediaUrl(g?.image) || staticContent.siklus[i]?.galeri[j] || '').filter(Boolean)
                  : staticContent.siklus[i]?.galeri || [],
                dokumen: Array.isArray(sk.dokumen)
                  ? sk.dokumen.map((d: { jenis?: string; judul?: string; subjudul?: string; driveFileId?: string; aksi?: string; files?: { judul?: string; driveFileId?: string }[] }) => ({
                      jenis: d.jenis || 'Modul Ajar',
                      judul: d.judul || '',
                      subjudul: d.subjudul || '',
                      driveFileId: d.driveFileId || '',
                      aksi: d.aksi || 'View PDF',
                      files: Array.isArray(d.files) && d.files.length
                        ? d.files.map((f) => ({ judul: f?.judul || '', driveFileId: f?.driveFileId || '' }))
                        : undefined,
                    }))
                  : staticContent.siklus[i]?.dokumen || [],
              }),
            )
          : staticContent.siklus,
      artefakCover: mediaUrl(artG?.cover) || '/assets/lampiran/sampul-1.jpg',
      dokumentasi:
        Array.isArray(dokG?.items) && dokG.items.length
          ? dokG.items.map(
              (d: { judul?: string; keterangan?: string; image?: unknown; tilt?: number }, i: number) => ({
                id: `d${i + 1}`,
                judul: d.judul || '',
                keterangan: d.keterangan || '',
                image: mediaUrl(d.image) || staticContent.dokumentasi[i]?.image || '',
                tilt: typeof d.tilt === 'number' ? d.tilt : staticContent.dokumentasi[i]?.tilt,
              }),
            )
          : staticContent.dokumentasi,
      dokumentasiIntro: {
        judul: dokG?.introJudul || staticContent.dokumentasiIntro.judul,
        body: paras(dokG?.introBody, staticContent.dokumentasiIntro.body),
        stats:
          Array.isArray(dokG?.stats) && dokG.stats.length
            ? dokG.stats.map((s: { angka?: string; label?: string }) => ({ angka: s.angka || '', label: s.label || '' }))
            : staticContent.dokumentasiIntro.stats,
      },
      penarikan: {
        ...staticContent.penarikan,
        subjudul: dokG?.penarikanSubjudul || staticContent.penarikan.subjudul,
        foto:
          Array.isArray(dokG?.penarikanFoto) && dokG.penarikanFoto.length
            ? dokG.penarikanFoto.map((f: { image?: unknown }, i: number) => mediaUrl(f?.image) || staticContent.penarikan.foto[i] || '').filter(Boolean)
            : staticContent.penarikan.foto,
      },
      artefak: {
        ...staticContent.artefak,
        judul: aaG?.judul || staticContent.artefak.judul,
        sekolah: aaG?.sekolah || staticContent.artefak.sekolah,
        badge: aaG?.badge || staticContent.artefak.badge,
        heroImage: mediaUrl(aaG?.heroImage) || staticContent.artefak.heroImage,
        fotoModel:
          Array.isArray(aaG?.fotoModel) && aaG.fotoModel.length
            ? aaG.fotoModel.map((f: { image?: unknown }, i: number) => mediaUrl(f?.image) || staticContent.artefak.fotoModel[i] || '').filter(Boolean)
            : staticContent.artefak.fotoModel,
        kendala: {
          ...staticContent.artefak.kendala,
          intro: aaG?.kendalaIntro || staticContent.artefak.kendala.intro,
          items: kartu(aaG?.kendalaItems, staticContent.artefak.kendala.items),
        },
        bannerNavy: aaG?.bannerNavy || staticContent.artefak.bannerNavy,
        teoriPedagogik: {
          ...staticContent.artefak.teoriPedagogik,
          intro: aaG?.teoriIntro || staticContent.artefak.teoriPedagogik.intro,
          items: kartu(aaG?.teoriItems, staticContent.artefak.teoriPedagogik.items),
        },
        modelPembelajaran: {
          ...staticContent.artefak.modelPembelajaran,
          intro: aaG?.modelIntro || staticContent.artefak.modelPembelajaran.intro,
          items: kartu(aaG?.modelItems, staticContent.artefak.modelPembelajaran.items),
        },
        faktorKeberhasilan: {
          ...staticContent.artefak.faktorKeberhasilan,
          intro: aaG?.faktorIntro || staticContent.artefak.faktorKeberhasilan.intro,
          items: kartu(aaG?.faktorItems, staticContent.artefak.faktorKeberhasilan.items),
        },
        rencanaPerubahan: {
          ...staticContent.artefak.rencanaPerubahan,
          body: paras(aaG?.rencanaBody, staticContent.artefak.rencanaPerubahan.body),
          image: mediaUrl(aaG?.rencanaImage) || staticContent.artefak.rencanaPerubahan.image,
        },
      },
      analisisMendalam: {
        ...staticContent.analisisMendalam,
        judul: amG?.judul || staticContent.analisisMendalam.judul,
        subjudul: amG?.subjudul || staticContent.analisisMendalam.subjudul,
        mindmap: mediaUrl(amG?.mindmap) || staticContent.analisisMendalam.mindmap,
        siklus:
          Array.isArray(amG?.siklus) && amG.siklus.length
            ? amG.siklus.map(
                (
                  sk: { label?: string; cover?: unknown; analisis?: { judul?: string; ikon?: string; isi?: string; bagian?: { label?: string; teks?: string }[] }[] },
                  i: number,
                ) => ({
                  id: `am${i + 1}`,
                  label: sk.label || '',
                  cover: mediaUrl(sk.cover) || staticContent.analisisMendalam.siklus[i]?.cover || '',
                  analisis: Array.isArray(sk.analisis)
                    ? sk.analisis.map((an) => {
                        const bagian = Array.isArray(an.bagian)
                          ? an.bagian.map((b) => ({ label: b?.label || '', teks: b?.teks || '' })).filter((b) => b.label || b.teks)
                          : []
                        return {
                          judul: an.judul || '',
                          ikon: an.ikon || 'book',
                          ...(bagian.length ? { bagian } : { isi: an.isi || '' }),
                        }
                      })
                    : staticContent.analisisMendalam.siklus[i]?.analisis || [],
                }),
              )
            : staticContent.analisisMendalam.siklus,
      },
      modelGuru: {
        ...staticContent.modelGuru,
        judul: mgG?.judul || staticContent.modelGuru.judul,
        pertanyaan: mgG?.pertanyaan || staticContent.modelGuru.pertanyaan,
        badges:
          Array.isArray(mgG?.badges) && mgG.badges.length
            ? mgG.badges.map((b: { teks?: string }) => b?.teks || '').filter(Boolean)
            : staticContent.modelGuru.badges,
        fotoHero: mediaUrl(mgG?.fotoHero) || staticContent.modelGuru.fotoHero,
        galeri:
          Array.isArray(mgG?.galeri) && mgG.galeri.length
            ? mgG.galeri.map((g: { foto?: unknown; label?: string }, i: number) => ({
                foto: mediaUrl(g?.foto) || staticContent.modelGuru.galeri[i]?.foto || '',
                label: g?.label || '',
              }))
            : staticContent.modelGuru.galeri,
        misi: {
          judul: mgG?.misiJudul || staticContent.modelGuru.misi.judul,
          body: paras(mgG?.misiBody, staticContent.modelGuru.misi.body),
          image: mediaUrl(mgG?.misiImage) || staticContent.modelGuru.misi.image,
        },
        kompetensi: {
          judul: mgG?.kompetensiJudul || staticContent.modelGuru.kompetensi.judul,
          body: paras(mgG?.kompetensiBody, staticContent.modelGuru.kompetensi.body),
          image: mediaUrl(mgG?.kompetensiImage) || staticContent.modelGuru.kompetensi.image,
          cards: kartu(mgG?.kompetensiCards, staticContent.modelGuru.kompetensi.cards) as typeof staticContent.modelGuru.kompetensi.cards,
        },
        karakter: {
          judul: mgG?.karakterJudul || staticContent.modelGuru.karakter.judul,
          body: paras(mgG?.karakterBody, staticContent.modelGuru.karakter.body),
          image: mediaUrl(mgG?.karakterImage) || staticContent.modelGuru.karakter.image,
          cards: kartu(mgG?.karakterCards, staticContent.modelGuru.karakter.cards) as typeof staticContent.modelGuru.karakter.cards,
        },
        quote: {
          teks: mgG?.quoteTeks || staticContent.modelGuru.quote.teks,
          oleh: mgG?.quoteOleh || staticContent.modelGuru.quote.oleh,
        },
      },
      lokasi,
      tema: temaG
        ? {
            preset: temaG.preset || 'pink',
            primary: temaG.primary || '',
            textHeading: temaG.textHeading || '',
            textBody: temaG.textBody || '',
            bgPage: temaG.bgPage || '',
            accent: temaG.accent || '',
            card1: temaG.card1 || '',
            card2: temaG.card2 || '',
            card3: temaG.card3 || '',
          }
        : undefined,
    }
  } catch {
    // DB belum siap / error → pakai data statis supaya situs tetap tampil
    return staticContent
  }
}
