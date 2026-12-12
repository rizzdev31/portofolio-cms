import type { Metadata } from "next";
import Image from "next/image";
import { getSiteContent } from "@/lib/site-content";
import ScrollReveal from "@/components/motion/ScrollReveal";
import Icon from "@/components/ui/Icon";
import Blossom from "@/components/ui/Blossom";
import LightboxImage from "@/components/sections/LightboxImage";
import { scaleIn, slideInLeft, slideInRight } from "@/lib/motion-variants";

export const metadata: Metadata = {
  title: "Filosofi Mengajar",
  description: "Filosofi mengajar Ayu Wulansari, S.Pd — menuntun, bermakna, dan terus bertumbuh.",
};

export default async function FilosofiPage() {
  const { filosofi: f } = await getSiteContent();

  return (
    <div className="container-page flex flex-col gap-16">
      {/* Foto mind mapping (1920×1080) — bisa diklik untuk diperbesar */}
      <LightboxImage
        src={f.mindmap}
        alt="Mind Mapping Filosofi Mengajar"
        ratio="16/9"
        label="Mind Mapping — klik untuk perbesar"
        placeholderLabel="Foto mind mapping (1920×1080) — taruh di /assets/filosofi/mindmap.jpg"
      />

      {/* Sampul + judul */}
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
            <Icon name="spark" size={14} /> Filosofi
          </span>
          <h1 className="font-display text-4xl font-extrabold leading-tight drop-shadow sm:text-5xl">
            {f.judul}
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
            {f.intro}
          </p>
        </div>
      </ScrollReveal>

      {/* 3 blok: card gambar + teks materi (berselang-seling) */}
      {f.blok.map((b, i) => {
        const imageLeft = i % 2 === 0;
        return (
          <div
            key={b.judul}
            className={`grid items-center gap-8 lg:grid-cols-2 ${
              imageLeft ? "" : "lg:[&>*:first-child]:order-2 lg:[&>*:last-child]:order-1"
            }`}
          >
            {/* Card gambar */}
            <ScrollReveal
              variants={scaleIn}
              className="group relative mx-auto w-full max-w-sm"
            >
              <span className="pointer-events-none absolute -inset-2 -z-10 rounded-[2.5rem] bg-blossom-gradient opacity-25 blur-xl transition-opacity duration-500 group-hover:opacity-50" />
              <span className="absolute -top-3 left-1/2 z-20 h-7 w-24 -translate-x-1/2 -rotate-3 rounded-[4px] bg-blossom-300/70 shadow-sm ring-1 ring-white/60 backdrop-blur-sm" />
              <Blossom
                size={50}
                flip={!imageLeft}
                className="animate-float-slow pointer-events-none absolute -bottom-4 -right-3 z-20 opacity-90"
              />
              <div className="overflow-hidden rounded-[2rem] border-[6px] border-white bg-white shadow-card transition-transform duration-300 group-hover:-translate-y-1.5">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.3rem] bg-creamy/40">
                  <Image
                    src={b.foto}
                    alt={b.judul}
                    fill
                    sizes="(max-width:1024px) 90vw, 384px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
            </ScrollReveal>

            {/* Teks materi */}
            <ScrollReveal
              variants={imageLeft ? slideInRight : slideInLeft}
              className="flex flex-col gap-4"
            >
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-blossom-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-blossom-600">
                <Icon name="sparkles" size={13} /> Filosofi {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="font-display text-2xl font-extrabold leading-snug text-ink sm:text-3xl">
                {b.judul}
              </h2>
              <p className="text-[15px] leading-relaxed text-ink-soft sm:text-base">
                {b.teks}
              </p>
            </ScrollReveal>
          </div>
        );
      })}
    </div>
  );
}
