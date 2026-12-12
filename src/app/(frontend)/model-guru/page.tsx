import type { Metadata } from "next";
import Image from "next/image";
import { getSiteContent } from "@/lib/site-content";
import ScrollReveal from "@/components/motion/ScrollReveal";
import StaggerGrid from "@/components/motion/StaggerGrid";
import InfoCard from "@/components/cards/InfoCard";
import QuoteBand from "@/components/ui/QuoteBand";
import Badge from "@/components/ui/Badge";
import Icon from "@/components/ui/Icon";
import Blossom from "@/components/ui/Blossom";
import { popIn, scaleIn, slideInLeft, slideInRight } from "@/lib/motion-variants";

export const metadata: Metadata = {
  title: "Model Guru",
  description: "Model guru, kompetensi, dan karakter yang ingin dibangun sebagai pendidik.",
};

export default async function ModelGuruPage() {
  const m = (await getSiteContent()).modelGuru;

  return (
    <div className="container-page flex flex-col gap-16">
      {/* ── SAMPUL: 4 foto berjejer di paling atas ───────────────────────── */}
      <section className="flex flex-col gap-7">
        <ScrollReveal className="flex flex-col items-center gap-2 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blossom-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-blossom-600">
            <Icon name="camera" size={13} /> Potret Sang Guru
          </span>
          <h2 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
            Sosok Guru yang <span className="text-blossom-500">Ingin Saya Wujudkan</span>
          </h2>
        </ScrollReveal>

        <StaggerGrid className="grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {m.galeri.map((g, i) => (
            <ScrollReveal as="div" key={g.foto} variants={popIn} className="group relative">
              {(i === 0 || i === m.galeri.length - 1) && (
                <Blossom
                  size={46}
                  flip={i !== 0}
                  className={`pointer-events-none absolute -top-4 z-20 opacity-90 ${
                    i === 0 ? "-left-3" : "-right-3"
                  }`}
                />
              )}
              <div
                className={`relative overflow-hidden rounded-[1.6rem] border-[5px] border-white bg-white shadow-card transition-transform duration-300 group-hover:-translate-y-2 group-hover:rotate-0 ${
                  i % 2 === 0 ? "-rotate-2" : "rotate-2"
                }`}
              >
                <span className="absolute left-2.5 top-2.5 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-blossom-500 font-display text-xs font-extrabold text-white shadow-lg ring-4 ring-white/80">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.15rem] bg-creamy/40">
                  <Image
                    src={g.foto}
                    alt={g.label}
                    fill
                    sizes="(max-width:1024px) 45vw, 280px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/70 to-transparent" />
                  <span className="absolute bottom-3 left-3 right-3 z-10 inline-flex items-center gap-1.5 text-sm font-bold text-white drop-shadow">
                    <Icon name="heart" size={14} className="text-blossom-300" />
                    {g.label}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </StaggerGrid>
      </section>

      {/* ── Model Guru Yang Dituju (teks kiri, foto guru-1 kanan) ─────────── */}
      <section className="grid items-center gap-8 lg:grid-cols-2">
        <ScrollReveal className="relative flex flex-col gap-4">
          {/* bunga dekor di BELAKANG teks (-z-10) agar tidak menutupi tulisan */}
          <Blossom
            size={84}
            className="animate-float-slow pointer-events-none absolute -right-4 -top-12 -z-10 opacity-70"
          />
          <h1 className="relative font-display text-4xl font-extrabold leading-tight text-ink sm:text-5xl">
            <span className="text-blossom-500">Model Guru</span> Yang Di Tuju
          </h1>
          <p className="text-lg font-semibold text-ink-soft">{m.pertanyaan}</p>
          <div className="flex flex-wrap gap-2">
            {m.badges.map((b) => (
              <Badge key={b} tone="pink">
                {b}
              </Badge>
            ))}
          </div>
        </ScrollReveal>
        <GuruPhotoCard src={m.fotoHero} alt="Model Guru yang dituju" priority />
      </section>

      {/* ── Misi (teks kiri, foto guru-2 kanan) ──────────────────────────── */}
      <Section
        eyebrow="Model Guru"
        title="Misi Guru"
        accent="Profesional"
        body={m.misi.body}
        image={m.misi.image}
        imageLeft
      />

      {/* ── Kompetensi (teks kiri, foto guru-3 kanan) ────────────────────── */}
      <section className="flex flex-col gap-8">
        <Section
          eyebrow="Model Guru"
          title="Kompetensi Yang Saya"
          accent="Kembangkan"
          body={m.kompetensi.body}
          image={m.kompetensi.image}
        />
        <StaggerGrid className="grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {m.kompetensi.cards.map((c) => (
            <InfoCard key={c.judul} item={c} />
          ))}
        </StaggerGrid>
      </section>

      {/* ── Karakter (teks kiri, foto guru-4 kanan) ──────────────────────── */}
      <section className="flex flex-col gap-8">
        <Section
          eyebrow="Model Guru"
          title="Karakter Guru Profesional"
          accent="yang ingin dibangun"
          body={m.karakter.body}
          image={m.karakter.image}
          imageLeft
        />
        <StaggerGrid className="grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {m.karakter.cards.map((c) => (
            <InfoCard key={c.judul} item={c} variant="plain" />
          ))}
        </StaggerGrid>
      </section>

      {/* Quote */}
      <QuoteBand variant="navy" teks={m.quote.teks} oleh={m.quote.oleh} />
    </div>
  );
}

/** Kartu foto guru (portrait 4:5) — tampil di sisi kanan tiap section. */
function GuruPhotoCard({
  src,
  alt,
  priority,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <ScrollReveal variants={scaleIn} className="group relative mx-auto w-full max-w-sm">
      {/* wrapper melayang lembut terus-menerus (efek hidup) */}
      <div className="animate-float-slow relative">
        {/* glow lembut */}
        <span className="pointer-events-none absolute -inset-2 -z-10 rounded-[2.5rem] bg-blossom-gradient opacity-25 blur-xl transition-opacity duration-500 group-hover:opacity-60" />
        {/* selotip washi */}
        <span className="absolute -top-3 left-1/2 z-20 h-7 w-24 -translate-x-1/2 -rotate-3 rounded-[4px] bg-blossom-300/70 shadow-sm ring-1 ring-white/60 backdrop-blur-sm" />
        {/* bunga */}
        <Blossom
          size={50}
          flip
          className="pointer-events-none absolute -bottom-4 -right-3 z-20 opacity-90"
        />
        {/* kartu — sedikit miring, lurus & terangkat saat hover */}
        <div className="-rotate-1 overflow-hidden rounded-[2rem] border-[6px] border-white bg-white shadow-card transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:rotate-0">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.3rem] bg-creamy/40">
            <Image
              src={src}
              alt={alt}
              fill
              priority={priority}
              sizes="(max-width:1024px) 90vw, 384px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {/* kilau saat hover */}
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-blossom-500/15 via-transparent to-white/25 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}

/** Section: teks di kiri, foto guru (kartu) di kanan. */
function Section({
  eyebrow,
  title,
  accent,
  body,
  image,
  imageLeft = false,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  body: string[];
  image: string;
  /** true → foto di kiri, teks di kanan */
  imageLeft?: boolean;
}) {
  return (
    <div
      className={`grid items-center gap-8 lg:grid-cols-2 ${
        imageLeft
          ? "lg:[&>*:first-child]:order-2 lg:[&>*:last-child]:order-1"
          : ""
      }`}
    >
      <ScrollReveal
        variants={imageLeft ? slideInRight : slideInLeft}
        className="flex flex-col gap-4"
      >
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-blossom-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-blossom-600">
          {eyebrow}
        </span>
        <h3 className="font-display text-2xl font-extrabold leading-snug text-ink sm:text-3xl">
          {title} <span className="text-blossom-500">{accent}</span>
        </h3>
        {body.map((p, i) => (
          <p key={i} className="max-w-prose text-[15px] leading-relaxed text-ink-soft">
            {p}
          </p>
        ))}
      </ScrollReveal>
      <GuruPhotoCard src={image} alt={`${title} ${accent}`} />
    </div>
  );
}
