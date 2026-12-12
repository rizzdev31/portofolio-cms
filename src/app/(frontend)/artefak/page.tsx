import type { Metadata } from "next";
import Image from "next/image";
import { getSiteContent } from "@/lib/site-content";
import SectionTitle from "@/components/ui/SectionTitle";
import ScrollReveal from "@/components/motion/ScrollReveal";
import StaggerGrid from "@/components/motion/StaggerGrid";
import InfoCard from "@/components/cards/InfoCard";
import Badge from "@/components/ui/Badge";
import Icon from "@/components/ui/Icon";
import ArtefakSlideshow from "@/components/sections/ArtefakSlideshow";

export const metadata: Metadata = {
  title: "Artefak",
  description: "Analisis artefak pembelajaran di SMPN 18 Surabaya.",
};

export default async function ArtefakPage() {
  const { artefak: a } = await getSiteContent();

  return (
    <div className="container-page flex flex-col gap-16">
      {/* Hero */}
      <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <ScrollReveal className="flex flex-col gap-4">
          <h1 className="font-display text-4xl font-extrabold leading-tight text-ink sm:text-5xl">
            {a.judul}
          </h1>
          <p className="text-lg font-semibold text-blossom-600">{a.sekolah}</p>
          <Badge tone="pink" withDot>
            {a.badge}
          </Badge>
        </ScrollReveal>
        <ScrollReveal className="animate-float-slow relative aspect-[4/3] overflow-hidden rounded-3xl border-4 border-white shadow-card">
          <Image src={a.heroImage} alt={a.judul} fill className="object-cover" />
        </ScrollReveal>
      </div>

      {/* Kendala */}
      <section className="flex flex-col gap-7">
        <SectionTitle
          align="left"
          title={
            <>
              Kendala Selama <span className="text-blossom-500">Penyusunan</span>
            </>
          }
          subtitle={a.kendala.intro}
        />
        <StaggerGrid className="grid-cols-1 gap-6 md:grid-cols-3">
          {a.kendala.items.map((item) => (
            <InfoCard key={item.judul} item={item} variant="plain" />
          ))}
        </StaggerGrid>
      </section>

      {/* Banner navy */}
      <ScrollReveal className="rounded-[2rem] bg-navy p-7 text-center text-white shadow-card sm:p-9">
        <p className="mx-auto max-w-3xl text-base font-medium leading-relaxed text-white/90">
          {a.bannerNavy}
        </p>
      </ScrollReveal>

      {/* Teori Pedagogik */}
      <section className="flex flex-col gap-7">
        <SectionTitle
          align="left"
          title={
            <>
              Teori <span className="text-blossom-500">Pedagogik</span>
            </>
          }
          subtitle={a.teoriPedagogik.intro}
        />
        <StaggerGrid className="grid-cols-1 gap-6 md:grid-cols-2">
          {a.teoriPedagogik.items.map((item) => (
            <InfoCard key={item.judul} item={item} />
          ))}
        </StaggerGrid>
      </section>

      {/* Slideshow foto dokumentasi — di atas Variasi Model Pembelajaran */}
      <section className="flex flex-col items-center gap-5">
        <ScrollReveal className="flex flex-col items-center gap-2 text-center">
          <Badge tone="pink" withDot>
            <Icon name="camera" size={13} /> Galeri Pembelajaran
          </Badge>
          <p className="max-w-md text-sm text-ink-soft">
            Potret suasana penerapan model pembelajaran di kelas.
          </p>
        </ScrollReveal>
        <ArtefakSlideshow fotos={a.fotoModel} ratio="4/5" alt="Dokumentasi model pembelajaran" />
      </section>

      {/* Variasi Model Pembelajaran */}
      <section className="flex flex-col gap-7">
        <SectionTitle
          align="left"
          title={
            <>
              Variasi <span className="text-blossom-500">Model Pembelajaran</span>
            </>
          }
          subtitle={a.modelPembelajaran.intro}
        />
        <StaggerGrid className="grid-cols-1 gap-6 md:grid-cols-3">
          {a.modelPembelajaran.items.map((item) => (
            <InfoCard key={item.judul} item={item} />
          ))}
        </StaggerGrid>
      </section>

      {/* Faktor Keberhasilan */}
      <section className="flex flex-col gap-7">
        <SectionTitle
          align="left"
          title={
            <>
              Faktor <span className="text-blossom-500">Keberhasilan</span>
            </>
          }
          subtitle={a.faktorKeberhasilan.intro}
        />
        <StaggerGrid className="grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {a.faktorKeberhasilan.items.map((item, i) => (
            <InfoCard key={item.judul} item={item} numbered index={i} variant="plain" />
          ))}
        </StaggerGrid>
      </section>

      {/* Rencana Perubahan */}
      <section className="grid items-center gap-8 lg:grid-cols-2">
        <ScrollReveal className="flex flex-col gap-4">
          <h3 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
            Rencana <span className="text-blossom-500">Perubahan</span>
          </h3>
          {a.rencanaPerubahan.body.map((p, i) => (
            <p key={i} className="text-sm leading-relaxed text-ink-soft">
              {p}
            </p>
          ))}
        </ScrollReveal>
        <ScrollReveal className="relative aspect-[4/3] overflow-hidden rounded-3xl border-4 border-white shadow-card">
          <Image
            src={a.rencanaPerubahan.image}
            alt={a.rencanaPerubahan.judul}
            fill
            className="object-cover"
          />
        </ScrollReveal>
      </section>
    </div>
  );
}
