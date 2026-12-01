"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import HeroSection from "@/components/sections/HeroSection";
import PortalCards from "@/components/sections/PortalCards";
import LocationSection from "@/components/sections/LocationSection";
import SectionTitle from "@/components/ui/SectionTitle";
import ScrollReveal from "@/components/motion/ScrollReveal";
import Icon from "@/components/ui/Icon";
import Blossom from "@/components/ui/Blossom";
import HeroVideo from "@/components/sections/HeroVideo";
import PetaPenilaian from "@/components/sections/PetaPenilaian";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { useSiteContent } from "@/lib/site-content-context";
import { fadeIn, slideInLeft, slideInRight } from "@/lib/motion-variants";

export default function DashboardPage() {
  const content = useSiteContent();
  const { lokasi, profil, fotoKegiatan, hero } = content;

  return (
    <div className="flex flex-col gap-20 sm:gap-28">
      <HeroSection />

      {/* 3 kotak portal: PPL 1 · PPL 2 · Seminar PPG */}
      <PortalCards />

      {/* Intro card (putih + slot video animasi) */}
      <section className="container-page">
        <ScrollReveal
          variants={fadeIn}
          className="grid items-center gap-8 rounded-[2rem] border border-white/70 bg-white/90 p-7 shadow-card sm:p-10 lg:grid-cols-[1.05fr_1fr]"
        >
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
              Hai.. Namaku <span className="text-blossom-500">{content.meta.nama}</span>
            </h2>
            {profil.deskripsi.map((p, i) => (
              <p key={i} className="max-w-xl text-sm leading-relaxed text-ink-soft">
                {p}
              </p>
            ))}
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/profil"
                className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-2.5 text-sm font-semibold text-white shadow-soft transition-transform hover:scale-105"
              >
                Lihat Profil <Icon name="arrowRight" size={16} />
              </Link>
              <a
                href={content.footer.sosial[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-navy/20 bg-white px-6 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-blossom-50"
              >
                Open Kolaborasi
              </a>
            </div>
          </div>

          {/* Slot video animasi — ganti source di content.hero.introVideo
              (taruh file: public/assets/video/intro.mp4) */}
          <HeroVideo
            src={hero.introVideo}
            poster={hero.introPoster}
            fit="cover"
            ratio="16/9"
            fallback={
              <ImagePlaceholder
                label="Video animasi (1920×1080) — taruh di /assets/video/intro.mp4"
                icon="video"
                rounded="rounded-none"
              />
            }
          />
        </ScrollReveal>
      </section>

      {/* Peta Penilaian — panduan dosen (sebelum LPTK) */}
      <PetaPenilaian data={content.petaPenilaian} />

      {/* LPTK */}
      <section className="container-page flex flex-col gap-8">
        <SectionTitle
          blossom
          eyebrow={lokasi[0].sectionEyebrow}
          title={
            <>
              {lokasi[0].judulAwal}
              <span className="text-blossom-500">{lokasi[0].judulHighlight}</span>
              {lokasi[0].judulAkhir}
            </>
          }
          subtitle={lokasi[0].sectionSubjudul}
        />
        <LocationSection lokasi={lokasi[0]} />
      </section>

      {/* SMPN 18 */}
      <section className="container-page flex flex-col gap-8">
        <SectionTitle
          blossom
          eyebrow={lokasi[1].sectionEyebrow}
          title={
            <>
              {lokasi[1].judulAwal}
              <span className="text-blossom-500">{lokasi[1].judulHighlight}</span>
              {lokasi[1].judulAkhir}
            </>
          }
          subtitle={lokasi[1].sectionSubjudul}
        />
        <LocationSection lokasi={lokasi[1]} reverse />
      </section>

      {/* Foto Kegiatan PPL — timeline alternating */}
      <section className="container-page relative flex flex-col gap-10">
        <SectionTitle
          blossom
          eyebrow="Dokumentasi PPL"
          title={
            <>
              Foto <span className="text-blossom-500">Kegiatan</span> PPL 2026
            </>
          }
          subtitle="Bersama Jajaran SMPN 18 Surabaya"
        />

        <div className="relative">
          {/* garis snaking pink di tengah (desktop) */}
          <span className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-1 -translate-x-1/2 rounded-full bg-gradient-to-b from-blossom-200 via-blossom-400 to-blossom-200 lg:block" />
          <div className="flex flex-col gap-14 sm:gap-16">
            {fotoKegiatan.map((f, i) => {
              const left = i % 2 === 0;
              const tilt = left ? -2.6 : 2.6; // polaroid miring berselang-seling
              return (
                <motion.div
                  key={f.id}
                  variants={left ? slideInLeft : slideInRight}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  className={`group flex flex-col items-center gap-7 sm:gap-9 ${
                    left ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
                >
                  {/* Foto bergaya polaroid: mengambang + goyang lembut, lurus saat di-hover */}
                  <motion.div
                    className="relative w-full lg:w-1/2"
                    initial={{ rotate: tilt }}
                    animate={{ y: [0, -10, 0], rotate: [tilt, tilt + 1.4, tilt] }}
                    transition={{
                      duration: 6 + i * 0.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    whileHover={{
                      rotate: 0,
                      scale: 1.035,
                      y: -12,
                      transition: { type: "spring", stiffness: 240, damping: 15 },
                    }}
                  >
                    {/* selotip washi di atas */}
                    <span className="absolute -top-3 left-1/2 z-20 h-7 w-24 -translate-x-1/2 -rotate-3 rounded-[4px] bg-blossom-300/70 shadow-sm ring-1 ring-white/60 backdrop-blur-sm" />
                    {/* stiker nomor */}
                    <motion.span
                      className="absolute -left-3 -top-3 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-blossom-500 font-display text-sm font-extrabold text-white shadow-lg ring-4 ring-white"
                      whileHover={{ scale: 1.18, rotate: -10 }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </motion.span>
                    {/* bingkai polaroid */}
                    <div className="relative overflow-hidden rounded-[1.9rem] border-[6px] border-white bg-white shadow-card">
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.2rem]">
                        <Image
                          src={f.image}
                          alt={f.judul}
                          fill
                          sizes="(max-width:1024px) 100vw, 480px"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                        />
                        {/* kilau saat hover */}
                        <span className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-blossom-500/15 via-transparent to-white/25 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      </div>
                    </div>
                    {/* bunga dekor mengambang */}
                    <motion.div
                      className={`pointer-events-none absolute -bottom-5 z-20 ${
                        left ? "-right-4" : "-left-4"
                      }`}
                      animate={{ y: [0, -7, 0], rotate: [0, 10, 0] }}
                      transition={{
                        duration: 5 + i * 0.3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <Blossom size={58} flip={!left} />
                    </motion.div>
                  </motion.div>

                  {/* Keterangan */}
                  <div className={`w-full lg:w-1/2 ${left ? "lg:pl-8" : "lg:pr-8"}`}>
                    <motion.p
                      className="inline-flex items-center gap-2 rounded-full bg-blossom-100 px-3 py-1 text-xs font-bold text-blossom-600 shadow-sm"
                      animate={{ scale: [1, 1.06, 1] }}
                      transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <Icon name="camera" size={14} /> PPG Captured
                    </motion.p>
                    <p className="mt-3 font-display text-lg font-bold leading-snug text-ink sm:text-xl">
                      {f.judul}
                    </p>
                    <span className="mt-3 flex items-center gap-1.5 text-blossom-400">
                      <Icon name="heart" size={14} />
                      <span className="h-[3px] w-16 rounded-full bg-gradient-to-r from-blossom-400 to-blossom-200" />
                      <Icon name="sparkles" size={14} />
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <Blossom size={140} flip rotate={12} className="mx-auto opacity-90" />
      </section>
    </div>
  );
}
