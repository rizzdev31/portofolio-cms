import type { Metadata } from "next";
import Image from "next/image";
import { getSiteContent } from "@/lib/site-content";
import ScrollReveal from "@/components/motion/ScrollReveal";
import StaggerGrid from "@/components/motion/StaggerGrid";
import AnalisisCard from "@/components/cards/AnalisisCard";
import Icon from "@/components/ui/Icon";
import Blossom from "@/components/ui/Blossom";
import LightboxImage from "@/components/sections/LightboxImage";
import { scaleIn } from "@/lib/motion-variants";

export const metadata: Metadata = {
  title: "Analisis Mendalam Artefak",
  description:
    "Hasil analisis mendalam perangkat pembelajaran tiap siklus: modul ajar, media, LKPD, dan penilaian guru pamong.",
};

export default async function AnalisisMendalamPage() {
  const { analisisMendalam: am } = await getSiteContent();

  return (
    <div className="container-page flex flex-col gap-16">
      {/* Foto mind mapping (1920×1080) — bisa diklik untuk diperbesar */}
      <LightboxImage
        src={am.mindmap}
        alt="Mind Mapping Analisis Mendalam Artefak"
        ratio="16/9"
        label="Mind Mapping — klik untuk perbesar"
        placeholderLabel="Foto mind mapping (1920×1080) — taruh di /assets/analisis-mendalam/mindmap.jpg"
      />

      {/* Sampul */}
      <ScrollReveal
        as="section"
        className="relative overflow-hidden rounded-[2.5rem] bg-blossom-gradient px-6 py-16 text-center text-white shadow-card sm:py-20"
      >
        <span className="pointer-events-none absolute -left-12 -top-10 h-48 w-48 rounded-full bg-white/15 blur-3xl" />
        <span className="pointer-events-none absolute -bottom-12 -right-10 h-56 w-56 rounded-full bg-white/15 blur-3xl" />
        <Blossom
          size={120}
          className="animate-float-slow pointer-events-none absolute -top-2 right-4 opacity-60 sm:right-16"
        />
        <Blossom
          size={84}
          flip
          className="animate-float pointer-events-none absolute bottom-2 left-4 opacity-50 sm:left-14"
        />
        <div className="relative z-10 flex flex-col items-center gap-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] backdrop-blur">
            <Icon name="sparkles" size={14} /> Analisis Mendalam
          </span>
          <h1 className="font-display text-4xl font-extrabold leading-tight drop-shadow sm:text-5xl">
            {am.judul}
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
            {am.subjudul}
          </p>
        </div>
      </ScrollReveal>

      {/* Per siklus */}
      {am.siklus.map((s, i) => (
        <section key={s.id} className="relative flex flex-col gap-7">
          {/* Judul siklus */}
          <ScrollReveal className="flex items-center gap-3">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blossom-gradient font-display text-lg font-extrabold text-white shadow-pill">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
              {s.label}{" "}
              <span className="text-blossom-500">Analisis</span>
            </h2>
          </ScrollReveal>

          {/* Card sampul materi (gambar) */}
          <ScrollReveal variants={scaleIn} className="group relative">
            <Blossom
              size={64}
              className="animate-float-slow pointer-events-none absolute -right-3 -top-5 z-20 opacity-90"
            />
            <div className="relative aspect-[16/7] w-full overflow-hidden rounded-[2rem] border-[6px] border-white shadow-card">
              <Image
                src={s.cover}
                alt={`Dokumentasi ${s.label}`}
                fill
                sizes="(max-width:1024px) 100vw, 1100px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/10 to-transparent" />
              <span className="absolute bottom-4 left-5 z-10 inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-extrabold text-blossom-600 shadow-pill sm:text-sm">
                <Icon name="camera" size={14} /> Materi {s.label}
              </span>
            </div>
          </ScrollReveal>

          {/* 4 sub-analisis dengan ikon */}
          <StaggerGrid className="grid-cols-1 gap-6 sm:grid-cols-2">
            {s.analisis.map((a) => (
              <AnalisisCard key={a.judul} item={a} wide={Boolean(a.bagian)} />
            ))}
          </StaggerGrid>
        </section>
      ))}
    </div>
  );
}
