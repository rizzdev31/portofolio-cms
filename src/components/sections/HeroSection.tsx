"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { content } from "@/data/content";
import { useSiteContent } from "@/lib/site-content-context";
import { staggerContainer, fadeIn } from "@/lib/motion-variants";
import Wordmark from "@/components/ui/Wordmark";
import AliveImage from "@/components/ui/AliveImage";
import HeroVideo from "./HeroVideo";

const { profil, meta, hero } = content;

// Tiga foto cutout — tengah paling besar (sesuai desain)
const collage = [
  { src: profil.foto.handsup, wrap: "h-52 w-32 sm:h-72 sm:w-44 lg:h-80 lg:w-52", delay: 0.15, dur: 6 },
  { src: profil.foto.cheek, wrap: "h-64 w-40 sm:h-96 sm:w-56 lg:h-[28rem] lg:w-72 z-10", delay: 0, dur: 5 },
  { src: profil.foto.kebaya, wrap: "h-52 w-32 sm:h-72 sm:w-44 lg:h-80 lg:w-52", delay: 0.3, dur: 6.5 },
];

/** Kolase foto + wordmark (fallback bila video hero belum tersedia). */
function HeroCollage() {
  return (
    <div className="relative">
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-0 flex justify-center"
      >
        <Wordmark className="text-6xl sm:text-8xl lg:text-[10rem]" />
      </motion.div>

      <div className="relative -mt-10 flex items-end justify-center sm:-mt-16 lg:-mt-24">
        <motion.div
          initial={{ opacity: 0, scaleX: 0.7 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="pointer-events-none absolute bottom-6 left-1/2 -z-0 h-40 w-[88%] -translate-x-1/2 rounded-[50%] bg-blossom-gradient opacity-90 blur-[2px] sm:h-56"
        />
        <div className="relative z-10 flex items-end justify-center gap-1 sm:gap-3">
          {collage.map((c, i) => (
            <AliveImage
              key={i}
              src={c.src}
              alt={`${meta.nama} ${i + 1}`}
              className={c.wrap}
              from="bottom"
              delay={c.delay}
              duration={c.dur}
              distance={10}
              priority={i === 1}
              sizes="(max-width:640px) 40vw, 288px"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HeroSection() {
  const { logos } = useSiteContent();
  const logoRow = [
    { src: logos.ppg, label: "Pendidikan Profesi Guru Calon Guru 2026" },
    { src: logos.kemendikbud, label: "Dinaungi Oleh Kemendikbudristek" },
    { src: logos.ukwms, label: "Universitas Katolik Widya Mandala Surabaya" },
  ];
  return (
    <section className="relative overflow-hidden pb-4">
      <div className="container-page relative">
        {/* Hero: video looping (fallback ke kolase foto bila belum ada) */}
        <HeroVideo
          src={hero.video}
          poster={hero.poster}
          fit="contain"
          fallback={<HeroCollage />}
        />

        {/* Logo row */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-4 grid grid-cols-1 gap-4 rounded-3xl border border-white/70 bg-white/70 p-5 shadow-soft backdrop-blur sm:grid-cols-3"
        >
          {logoRow.map((l) => (
            <motion.div key={l.label} variants={fadeIn} className="flex items-center gap-3">
              <div className="relative h-12 w-12 shrink-0">
                <Image src={l.src} alt="" fill className="object-contain" />
              </div>
              <p className="text-xs font-semibold leading-snug text-ink">{l.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
