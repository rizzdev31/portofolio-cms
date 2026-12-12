import type { Metadata } from "next";
import Image from "next/image";
import { getSiteContent } from "@/lib/site-content";
import SectionTitle from "@/components/ui/SectionTitle";
import ScrollReveal from "@/components/motion/ScrollReveal";
import StaggerGrid from "@/components/motion/StaggerGrid";
import QuoteBand from "@/components/ui/QuoteBand";
import Badge from "@/components/ui/Badge";
import Icon from "@/components/ui/Icon";
import Blossom from "@/components/ui/Blossom";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import HeroVideo from "@/components/sections/HeroVideo";
import YouTubeEmbed from "@/components/embeds/YouTubeEmbed";
import EducationCard from "@/components/cards/EducationCard";
import { popIn, scaleIn } from "@/lib/motion-variants";

export const metadata: Metadata = {
  title: "Profil",
  description: "Profil Ayu Wulansari, S.Pd — mahasiswa PPG Calon Guru 2026.",
};

export default async function ProfilPage() {
  const { profil, hero } = await getSiteContent();

  return (
    <div className="container-page flex flex-col gap-20">
      <SectionTitle
        blossom
        eyebrow="Profil Mahasiswa"
        title={
          <>
            Profil <span className="text-blossom-500">Mahasiswa</span>
          </>
        }
      />

      {/* Intro: Aku Ayu */}
      <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Slot video animasi landscape 1920×1080 (16:9)
            ganti source di content.hero.akuVideo
            (taruh file: public/assets/video/aku-ayu.mp4) */}
        <HeroVideo
          src={hero.akuVideo}
          poster={hero.akuPoster}
          fit="cover"
          ratio="16/9"
          className="rounded-[2rem]"
          fallback={
            <ImagePlaceholder
              label="Video Aku Ayu (1920×1080) — taruh di /assets/video/aku-ayu.mp4"
              icon="video"
              rounded="rounded-none"
            />
          }
        />
        <ScrollReveal className="flex flex-col gap-4">
          <h3 className="font-display text-3xl font-extrabold text-ink">
            {profil.intro.judul}
          </h3>
          {profil.intro.body.map((p, i) => (
            <p key={i} className="text-base leading-relaxed text-ink-soft">
              {p}
            </p>
          ))}
        </ScrollReveal>
      </div>

      {/* Mari berkenalan */}
      <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <ScrollReveal className="flex flex-col gap-4">
          <h3 className="font-display text-2xl font-extrabold text-blossom-600 sm:text-3xl">
            {profil.perkenalan.judul}
          </h3>
          {profil.perkenalan.body.map((p, i) => (
            <p key={i} className="text-base leading-relaxed text-ink-soft">
              {p}
            </p>
          ))}
        </ScrollReveal>
        {/* Slot video animasi (portrait 1080×1350 / 4:5)
            ganti source di content.hero.profilVideo
            (taruh file: public/assets/video/profil.mp4) */}
        <div className="mx-auto w-full max-w-xs">
          <HeroVideo
            src={hero.profilVideo}
            poster={hero.profilPoster}
            fit="cover"
            ratio="4/5"
            fallback={
              <ImagePlaceholder
                label="Video profil (1080×1350) — taruh di /assets/video/profil.mp4"
                icon="video"
                rounded="rounded-none"
              />
            }
          />
        </div>
      </div>

      {/* Quote Ki Hajar */}
      <QuoteBand
        variant="navy"
        teks={profil.quoteKiHajar.teks}
        oleh={profil.quoteKiHajar.oleh}
      />

      {/* Pribadi banner */}
      <ScrollReveal className="rounded-[2rem] bg-blossom-100 p-7 text-center sm:p-9">
        <p className="mx-auto max-w-3xl text-base font-medium leading-relaxed text-ink">
          {profil.pribadiBanner}
        </p>
      </ScrollReveal>

      {/* Riwayat Pendidikan */}
      <section className="relative flex flex-col gap-8">
        <Blossom size={110} className="absolute -top-6 right-2 opacity-90 sm:right-20" />
        <SectionTitle
          eyebrow="Riwayat"
          title={
            <>
              Riwayat <span className="text-blossom-500">Pendidikan</span>
            </>
          }
          subtitle={profil.riwayat.intro}
        />
        <StaggerGrid className="grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {profil.riwayat.pendidikan.map((p) => (
            <EducationCard key={p.nama} item={p} />
          ))}
        </StaggerGrid>
      </section>

      {/* Keunikan Daerahku */}
      <section className="relative flex flex-col gap-12">
        <Blossom size={96} flip className="absolute -top-4 right-0 opacity-80 sm:right-6" />
        <div className="grid items-center gap-8 lg:grid-cols-2">
          {/* Kolase keunikan daerah — ditampilkan penuh, tidak terpotong */}
          <ScrollReveal variants={scaleIn} className="group relative order-2 lg:order-1">
            <span className="pointer-events-none absolute -inset-2 -z-10 rounded-[2.5rem] bg-blossom-gradient opacity-30 blur-xl transition-opacity duration-500 group-hover:opacity-60" />
            <div className="overflow-hidden rounded-[2rem] border border-blossom-100 bg-gradient-to-br from-creamy/60 via-white to-blossom-50/60 p-2.5 shadow-card sm:p-3">
              <Image
                src={profil.daerah.monumen}
                alt="Kolase keunikan daerah Sidoarjo"
                width={1600}
                height={900}
                sizes="(max-width:1024px) 100vw, 620px"
                className="h-auto w-full rounded-[1.5rem] transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
          </ScrollReveal>
          <ScrollReveal className="order-1 flex flex-col gap-3 lg:order-2">
            <Badge tone="pink" withDot className="w-fit">
              <Icon name="mapPin" size={12} /> Sidoarjo, Jawa Timur
            </Badge>
            <h3 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
              Keunikan <span className="text-blossom-500">Daerahku</span>
            </h3>
            <p className="text-sm font-semibold text-blossom-600">
              {profil.daerah.subjudul}
            </p>
            <p className="text-base leading-relaxed text-ink-soft">
              {profil.daerah.body}
            </p>
          </ScrollReveal>
        </div>

        {/* Video MP4 looping di atas — cuplikan daerah */}
        <ScrollReveal variants={scaleIn} className="flex flex-col items-center gap-4">
          <Badge tone="pink" withDot className="mx-auto">
            <Icon name="video" size={13} /> Cuplikan Daerahku
          </Badge>
          <div className="w-full max-w-4xl">
            <HeroVideo
              src={hero.daerahVideo}
              poster={hero.daerahPoster}
              fit="cover"
              ratio="16/9"
              className="rounded-[2rem] shadow-card"
              fallback={
                <ImagePlaceholder
                  label="Video Keunikan Daerahku (MP4) — taruh di /assets/video/daerah.mp4"
                  icon="video"
                  rounded="rounded-none"
                />
              }
            />
          </div>
        </ScrollReveal>

        {/* Kartu keunikan: banner penuh (tidak terpotong) + frame video YouTube + teks */}
        <div className="flex flex-col gap-8 sm:gap-10">
          {profil.daerah.cards.map((c, i) => (
            <ScrollReveal
              as="article"
              key={c.judul}
              variants={popIn}
              delay={i * 0.05}
              className="group overflow-hidden rounded-[2rem] border border-blossom-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
            >
              {/* Kolase keunikan — besar & utuh (object-contain → tidak terpotong) */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br from-creamy/50 via-white to-blossom-50/50">
                <Image
                  src={c.image}
                  alt={c.judul}
                  fill
                  sizes="(max-width:1024px) 100vw, 1100px"
                  className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.03] sm:p-3"
                />
                <span className="absolute left-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-blossom-500 font-display text-xs font-extrabold text-white shadow-lg ring-4 ring-white/80">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Body: frame video YouTube + keterangan (responsif) */}
              <div className="grid items-center gap-6 p-5 sm:gap-7 sm:p-7 lg:grid-cols-2">
                <div className="order-2 lg:order-1">
                  <YouTubeEmbed youtubeId={c.youtubeId} title={c.judul} />
                </div>
                <div className="order-1 flex flex-col gap-2 lg:order-2">
                  <Badge tone="pink" withDot className="w-fit">
                    <Icon name="mapPin" size={12} /> Sidoarjo
                  </Badge>
                  <h4 className="font-display text-xl font-bold text-ink sm:text-2xl">
                    {c.judul}
                  </h4>
                  <p className="text-sm leading-relaxed text-ink-soft sm:text-base">
                    {c.deskripsi}
                  </p>
                  <span className="mt-1 flex items-center gap-1.5 text-blossom-400">
                    <Icon name="play" size={13} />
                    <span className="text-xs font-semibold text-blossom-500">
                      Tonton cuplikan {c.judul}
                    </span>
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Pesan quote */}
      <div className="grid items-center gap-8 rounded-[2rem] bg-creamy/70 p-6 text-center sm:p-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-6 lg:text-left">
        <ScrollReveal className="flex flex-col items-center gap-4 lg:items-start">
          <h3 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
            Sedikit Pesan Lewat{" "}
            <span className="text-blossom-500">Kutipan Mahasiswa</span>
          </h3>
          <p className="font-display text-xl font-semibold italic leading-relaxed text-ink sm:text-2xl">
            “{profil.pesan.teks}”
          </p>
          <p className="text-base font-semibold text-blossom-600">— {profil.pesan.oleh}</p>
        </ScrollReveal>
        {/* Slot video card (ganti foto) — taruh: public/assets/video/pesan.mp4 */}
        <div className="mx-auto w-full max-w-[260px]">
          <HeroVideo
            src={hero.pesanVideo}
            poster={hero.pesanPoster}
            fit="cover"
            ratio="3/4"
            fallback={
              <ImagePlaceholder
                label="Video pesan — taruh di /assets/video/pesan.mp4"
                icon="video"
                rounded="rounded-none"
              />
            }
          />
        </div>
      </div>
    </div>
  );
}
