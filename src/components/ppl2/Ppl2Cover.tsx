"use client";

import { motion } from "framer-motion";
import Blossom from "@/components/ui/Blossom";

/** Sampul + judul halaman PPL 2 (gradient ungu-magenta). */
export default function Ppl2Cover({
  judul,
  subjudul,
  eyebrow,
}: {
  judul: string;
  subjudul?: string;
  eyebrow?: string;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-[2.2rem] px-6 py-14 text-center text-white shadow-[0_24px_60px_-22px_rgba(142,30,162,0.6)] sm:py-16"
      style={{ background: "linear-gradient(135deg,#8E1EA2 0%,#C654C3 55%,#ED96D7 100%)" }}
    >
      <span className="pointer-events-none absolute -left-12 -top-12 h-48 w-48 rounded-full bg-white/15 blur-3xl" />
      <span className="pointer-events-none absolute -bottom-14 -right-10 h-56 w-56 rounded-full bg-white/15 blur-3xl" />
      <span className="pointer-events-none absolute right-6 top-6 h-10 w-10 rotate-12 rounded-xl bg-white/15" />
      <span className="pointer-events-none absolute left-8 bottom-8 h-8 w-8 rounded-full border-2 border-white/20" />

      {/* Bunga hibiscus — aksen di pojok gradient (di belakang teks) */}
      <Blossom size={132} rotate={-16} className="absolute -left-8 -top-8 z-0 opacity-90 drop-shadow-lg sm:left-2 sm:top-2" />
      <Blossom size={104} rotate={14} flip className="absolute -bottom-7 -right-6 z-0 opacity-80 drop-shadow-lg sm:-bottom-4 sm:right-2" />

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-3">
        {eyebrow && (
          <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] backdrop-blur">
            {eyebrow}
          </span>
        )}
        <h1 className="font-display text-3xl font-extrabold leading-tight drop-shadow sm:text-5xl">
          {judul}
        </h1>
        {subjudul && (
          <p className="max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">{subjudul}</p>
        )}
      </div>
    </motion.section>
  );
}
