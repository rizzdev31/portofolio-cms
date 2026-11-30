"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Icon from "@/components/ui/Icon";
import Blossom from "@/components/ui/Blossom";

interface LampiranCoverProps {
  src: string;
  /** teks pill kecil di pojok bawah */
  label?: string;
}

/**
 * Sampul/cover melebar di atas halaman Lampiran.
 * Animasi simpel & manis: fade+zoom masuk, ken-burns (zoom lambat) tak berhenti,
 * dekorasi bunga mengambang & selotip washi.
 */
export default function LampiranCover({
  src,
  label = "Galeri Dokumentasi Pembelajaran",
}: LampiranCoverProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="group relative w-full overflow-hidden rounded-[2rem] border-[6px] border-white shadow-card"
    >
      {/* Foto sampul melebar + ken-burns (zoom lambat tak berhenti) */}
      <div className="relative aspect-[4/3] w-full sm:aspect-[16/8] lg:aspect-[21/8]">
        <motion.div
          className="absolute inset-0"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        >
          <Image
            src={src}
            alt="Sampul Lampiran Pembelajaran"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>

        {/* overlay gradient untuk kedalaman & keterbacaan */}
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-blossom-500/10" />
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-blossom-500/15 to-transparent" />
      </div>

      {/* selotip washi atas (scrapbook) */}
      <span className="absolute -top-2 left-1/2 z-20 h-7 w-32 -translate-x-1/2 -rotate-2 rounded-[4px] bg-blossom-300/70 shadow-sm ring-1 ring-white/60 backdrop-blur-sm" />

      {/* bunga mengambang */}
      <motion.div
        className="pointer-events-none absolute -right-3 -top-3 z-20"
        animate={{ y: [0, -8, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <Blossom size={88} flip />
      </motion.div>
      <motion.div
        className="pointer-events-none absolute -bottom-4 left-6 z-20"
        animate={{ y: [0, 7, 0], rotate: [0, -8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <Blossom size={56} />
      </motion.div>

      {/* pill keterangan */}
      <motion.span
        className="absolute bottom-4 left-5 z-20 inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-extrabold text-blossom-600 shadow-pill backdrop-blur-sm sm:text-sm"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <Icon name="camera" size={14} /> {label}
      </motion.span>
    </motion.div>
  );
}
