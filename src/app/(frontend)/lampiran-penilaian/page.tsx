import type { Metadata } from "next";
import { getSiteContent } from "@/lib/site-content";
import ScrollReveal from "@/components/motion/ScrollReveal";
import SectionTitle from "@/components/ui/SectionTitle";
import Icon from "@/components/ui/Icon";
import Blossom from "@/components/ui/Blossom";
import PenilaianSiklus from "@/components/sections/PenilaianSiklus";

export const metadata: Metadata = {
  title: "Lampiran Penilaian",
  description: "Penilaian Guru Pamong setiap siklus pembelajaran di SMPN 18 Surabaya.",
};

export default async function LampiranPenilaianPage() {
  const { lampiranPenilaian: lp } = await getSiteContent();

  return (
    <div className="container-page flex flex-col gap-12">
      {/* Sampul */}
      <ScrollReveal
        as="section"
        className="relative overflow-hidden rounded-[2.5rem] bg-blossom-gradient px-6 py-16 text-center text-white shadow-card sm:py-20"
      >
        {/* cahaya & bunga dekor */}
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
            <Icon name="document" size={14} /> Lampiran
          </span>
          <h1 className="font-display text-4xl font-extrabold leading-tight drop-shadow sm:text-5xl">
            Lampiran Penilaian
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
            {lp.subjudul}
          </p>
        </div>
      </ScrollReveal>

      {/* Kartu PDF per siklus */}
      <section className="flex flex-col gap-7">
        <SectionTitle
          align="left"
          eyebrow="Penilaian Guru Pamong"
          title={
            <>
              Penilaian <span className="text-blossom-500">Guru Pamong</span>
            </>
          }
          subtitle="Satu kartu untuk setiap siklus — klik untuk membuka dokumen PDF penilaian."
        />
        <PenilaianSiklus items={lp.items} />
      </section>
    </div>
  );
}
