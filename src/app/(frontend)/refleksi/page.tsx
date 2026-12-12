import type { Metadata } from "next";
import { Fragment } from "react";
import Image from "next/image";
import { getSiteContent } from "@/lib/site-content";
import ScrollReveal from "@/components/motion/ScrollReveal";
import QuoteBand from "@/components/ui/QuoteBand";
import Icon, { type IconName } from "@/components/ui/Icon";
import Blossom from "@/components/ui/Blossom";
import { scaleIn } from "@/lib/motion-variants";

export const metadata: Metadata = {
  title: "Refleksi Akhir PPLT",
  description:
    "Refleksi akhir PPL Terbimbing: hal yang dipelajari, pengalaman menantang, umpan balik, dan penutup.",
};

export default async function RefleksiPage() {
  const { refleksi: r } = await getSiteContent();

  return (
    <div className="container-page flex flex-col gap-14">
      {/* Sampul foto + judul */}
      <ScrollReveal
        as="section"
        className="group relative overflow-hidden rounded-[2.5rem] border-[6px] border-white shadow-card"
      >
        <div className="relative aspect-[16/9] w-full sm:aspect-[21/8]">
          <Image
            src={r.sampul}
            alt="Sampul Refleksi Akhir PPLT"
            fill
            priority
            sizes="100vw"
            className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/35 to-transparent" />
          <span className="absolute inset-0 bg-gradient-to-r from-blossom-500/25 to-transparent" />
        </div>

        <Blossom
          size={96}
          flip
          className="animate-float-slow pointer-events-none absolute right-4 top-4 z-20 opacity-80 sm:right-8"
        />

        <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-3 p-6 text-white sm:p-10">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] backdrop-blur">
            <Icon name="heart" size={14} /> Refleksi
          </span>
          <h1 className="max-w-3xl font-display text-3xl font-extrabold leading-tight drop-shadow sm:text-5xl">
            {r.judul}
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
            {r.intro}
          </p>
        </div>
      </ScrollReveal>

      {/* Blok teks + foto tengah (timeline) */}
      <section className="relative flex flex-col gap-8">
        {/* garis timeline (desktop) */}
        <span className="pointer-events-none absolute left-[27px] top-4 hidden h-[calc(100%-2rem)] w-0.5 rounded-full bg-gradient-to-b from-blossom-200 via-blossom-300 to-blossom-100 sm:block" />

        {r.blok.map((b, i) => (
          <Fragment key={b.judul}>
            <ScrollReveal className="relative flex flex-col gap-4 rounded-[2rem] border border-blossom-100 bg-white p-6 shadow-card sm:ml-16 sm:p-8">
              {/* ikon bulat (titik timeline) */}
              <span className="absolute -left-16 top-7 hidden h-14 w-14 place-items-center rounded-2xl bg-blossom-gradient text-white shadow-pill sm:grid">
                <Icon name={b.ikon as IconName} size={24} />
              </span>
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-blossom-100 text-blossom-600 sm:hidden">
                  <Icon name={b.ikon as IconName} size={20} />
                </span>
                <h2 className="font-display text-xl font-extrabold text-ink sm:text-2xl">
                  {b.judul}
                </h2>
              </div>
              <div className="flex flex-col gap-3">
                {b.paragraf.map((p, j) => (
                  <p key={j} className="text-[15px] leading-relaxed text-ink-soft">
                    {p}
                  </p>
                ))}
              </div>
            </ScrollReveal>

            {/* Foto di tengah layout (setelah blok ke-2) */}
            {i === 1 && (
              <ScrollReveal
                variants={scaleIn}
                className="group relative mx-auto w-full max-w-3xl sm:ml-16"
              >
                <span className="absolute -top-3 left-1/2 z-20 h-7 w-28 -translate-x-1/2 -rotate-3 rounded-[4px] bg-blossom-300/70 shadow-sm ring-1 ring-white/60 backdrop-blur-sm" />
                <Blossom
                  size={52}
                  className="animate-float-slow pointer-events-none absolute -bottom-4 -right-3 z-20 opacity-90"
                />
                <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] border-[6px] border-white shadow-card">
                  <Image
                    src={r.fotoTengah}
                    alt="Dokumentasi PPL Terbimbing"
                    fill
                    sizes="(max-width:768px) 100vw, 768px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink/60 to-transparent" />
                  <span className="absolute bottom-3 left-4 z-10 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs font-extrabold text-blossom-600 shadow-pill">
                    <Icon name="camera" size={13} /> Dokumentasi PPL Terbimbing
                  </span>
                </div>
              </ScrollReveal>
            )}
          </Fragment>
        ))}
      </section>

      {/* Penutup */}
      <ScrollReveal className="relative overflow-hidden rounded-[2rem] bg-creamy/70 p-7 shadow-soft sm:p-10">
        <Blossom size={84} className="pointer-events-none absolute -right-4 -top-4 opacity-40" />
        <h2 className="relative z-10 font-display text-2xl font-extrabold text-ink">
          {r.penutup.judul}
        </h2>
        {r.penutup.paragraf.map((p, i) => (
          <p key={i} className="relative z-10 mt-3 text-[15px] leading-relaxed text-ink-soft">
            {p}
          </p>
        ))}
      </ScrollReveal>

      <QuoteBand
        variant="navy"
        teks={r.penutup.quote.teks}
        oleh={r.penutup.quote.oleh}
      />
    </div>
  );
}
