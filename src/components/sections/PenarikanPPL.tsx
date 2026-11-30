"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { popIn } from "@/lib/motion-variants";
import Icon from "@/components/ui/Icon";
import Blossom from "@/components/ui/Blossom";

/**
 * Tata letak dinamis HANYA di desktop (lg). Di mobile/tablet: lurus, 1 kolom,
 * rapi & tidak meluber (tanpa rotasi/offset) → responsif di Android.
 */
const layout = [
  { span: "lg:col-span-7", tilt: "lg:-rotate-2", ratio: "16 / 10", offset: "lg:mt-2" },
  { span: "lg:col-span-5", tilt: "lg:rotate-2", ratio: "4 / 3", offset: "lg:mt-14" },
  {
    span: "lg:col-span-6 lg:col-start-4",
    tilt: "lg:-rotate-2",
    ratio: "3 / 2",
    offset: "lg:-mt-6",
  },
];

/** Collage 3 foto landscape "Penarikan Kegiatan PPL" + lightbox. */
export default function PenarikanPPL({ foto }: { foto: string[] }) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        transition={{ staggerChildren: 0.12 }}
        className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8"
      >
        {foto.slice(0, 3).map((src, i) => {
          const cfg = layout[i] ?? layout[0];
          return (
            <motion.button
              key={src}
              variants={popIn}
              type="button"
              onClick={() => setActive(src)}
              whileHover={{ scale: 1.03, zIndex: 10 }}
              aria-label={`Perbesar foto penarikan ${i + 1}`}
              className={`group mx-auto block w-full max-w-md lg:max-w-none ${cfg.span} ${cfg.offset}`}
            >
              {/* kartu polaroid — lurus di mobile, miring di desktop, lurus saat hover */}
              <div
                className={`relative rounded-sm bg-white p-3 shadow-card transition-transform duration-300 hover:shadow-2xl ${cfg.tilt} group-hover:rotate-0`}
              >
                {/* selotip */}
                <span className="absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 -rotate-2 rounded-sm bg-blossom-200/70" />
                <span
                  className={`absolute -top-2 z-10 ${i % 2 ? "left-5" : "right-5"} h-5 w-12 rotate-12 rounded-sm bg-blossom-100/80`}
                />
                <div
                  className="relative w-full overflow-hidden"
                  style={{ aspectRatio: cfg.ratio }}
                >
                  <Image
                    src={src}
                    alt={`Penarikan Kegiatan PPL ${i + 1}`}
                    fill
                    loading="lazy"
                    sizes="(max-width:1024px) 90vw, 640px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="absolute bottom-2 right-2 z-10 grid h-8 w-8 place-items-center rounded-full bg-white/85 text-blossom-600 opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100">
                    <Icon name="external" size={14} />
                  </span>
                </div>
              </div>
            </motion.button>
          );
        })}
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[100] grid place-items-center bg-navy/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Tutup"
              className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-blossom-600 shadow-pill transition-colors hover:bg-white"
            >
              <Icon name="close" size={20} />
            </button>
            <motion.div
              initial={{ scale: 0.9, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 16 }}
              transition={{ type: "spring", stiffness: 240, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative h-[70vh] max-h-[80vh] w-full max-w-6xl sm:h-[82vh]"
            >
              <Image
                src={active}
                alt="Penarikan Kegiatan PPL"
                fill
                sizes="100vw"
                className="rounded-2xl object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Blossom size={70} flip className="mx-auto mt-4 opacity-80" />
    </>
  );
}
