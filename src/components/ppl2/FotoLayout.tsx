"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { popIn, staggerContainer } from "@/lib/motion-variants";
import Icon from "@/components/ui/Icon";

type Foto = { src: string; judul: string };

// Rasio berganti-ganti → tinggi kartu variatif, kolom masonry terisi penuh (tanpa space kosong)
const ratios = [
  "aspect-[3/4]",
  "aspect-square",
  "aspect-[4/5]",
  "aspect-[4/3]",
  "aspect-[3/4]",
  "aspect-[5/6]",
  "aspect-square",
];

export default function FotoLayout({ fotos }: { fotos: Foto[] }) {
  const [active, setActive] = useState<Foto | null>(null);

  return (
    <>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.05 }}
        className="columns-2 gap-4 [column-fill:_balance] sm:columns-3 lg:columns-4"
      >
        {fotos.map((f, i) => (
          <motion.button
            key={f.src}
            variants={popIn}
            type="button"
            onClick={() => setActive(f)}
            whileHover={{ scale: 1.03, zIndex: 10 }}
            className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl border-[5px] border-white bg-white shadow-lg transition-transform hover:-rotate-1"
          >
            <div className={`relative w-full ${ratios[i % ratios.length]}`}>
              <Image
                src={f.src}
                alt={f.judul}
                fill
                loading="lazy"
                sizes="(max-width:640px) 45vw, 320px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2a0033]/75 via-transparent to-transparent" />
              <span className="absolute inset-x-0 bottom-0 z-10 px-3 py-2 text-left text-xs font-bold text-white drop-shadow">
                {f.judul}
              </span>
            </div>
          </motion.button>
        ))}
      </motion.div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[100] grid place-items-center bg-[#2a0033]/85 p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Tutup"
              className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-[#8E1EA2] shadow-lg"
            >
              <Icon name="close" size={20} />
            </button>
            <motion.div
              initial={{ scale: 0.9, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="flex w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
            >
              <div className="relative aspect-[4/3] w-full bg-black">
                <Image src={active.src} alt={active.judul} fill sizes="100vw" className="object-contain" />
              </div>
              <p className="p-4 text-center font-display font-bold text-[#8E1EA2]">{active.judul}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
