import type { Metadata } from "next";
import { getSiteContent } from "@/lib/site-content";
import SectionTitle from "@/components/ui/SectionTitle";
import ScrollReveal from "@/components/motion/ScrollReveal";
import DocGallery from "@/components/sections/DocGallery";
import PenarikanPPL from "@/components/sections/PenarikanPPL";

export const metadata: Metadata = {
  title: "Dokumentasi",
  description: "Dokumentasi kegiatan pembelajaran dan akademik di SMPN 18 Surabaya.",
};

export default async function DokumentasiPage() {
  const { dokumentasi, dokumentasiIntro, penarikan } = await getSiteContent();

  return (
    <div className="container-page flex flex-col gap-14">
      <SectionTitle
        blossom
        eyebrow="Akademik 2026/2027"
        title={
          <>
            Dokumentasi <span className="text-blossom-500">Kegiatan selama PPL</span>
          </>
        }
        subtitle="Kumpulan momen berharga dalam perjalanan akademik, mulai dari kolaborasi antar pendidik hingga aksi nyata pelestarian lingkungan bersama para siswa."
      />

      {/* Intro + stats */}
      <ScrollReveal className="grid items-center gap-6 rounded-[2rem] bg-creamy/70 p-7 sm:p-10 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="flex flex-col gap-4">
          <h3 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
            {dokumentasiIntro.judul}
          </h3>
          {dokumentasiIntro.body.map((p, i) => (
            <p key={i} className="text-sm leading-relaxed text-ink-soft">
              {p}
            </p>
          ))}
        </div>
        <div className="flex gap-4 lg:flex-col">
          {dokumentasiIntro.stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-1 flex-col items-center justify-center rounded-3xl p-5 text-center shadow-soft ${
                i === 0 ? "bg-blossom-gradient text-white" : "bg-navy text-white"
              }`}
            >
              <span className="font-display text-3xl font-extrabold">{s.angka}</span>
              <span className="text-xs font-medium opacity-90">{s.label}</span>
            </div>
          ))}
        </div>
      </ScrollReveal>

      <DocGallery items={dokumentasi} />

      {/* Penarikan Kegiatan PPL — 3 foto landscape (collage dinamis) */}
      <section className="flex flex-col gap-8">
        <SectionTitle
          blossom
          eyebrow="Penutup PPL"
          title={
            <>
              Penarikan <span className="text-blossom-500">Kegiatan PPL</span>
            </>
          }
          subtitle={penarikan.subjudul}
        />
        <PenarikanPPL foto={penarikan.foto} />
      </section>
    </div>
  );
}
