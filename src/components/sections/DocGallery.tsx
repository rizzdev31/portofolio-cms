"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { popIn } from "@/lib/motion-variants";
import Icon from "@/components/ui/Icon";
import type { Dokumentasi } from "@/types";

/** Galeri scrapbook — foto miring dengan selotip + lightbox. */
export default function DocGallery({ items }: { items: Dokumentasi[] }) {
  const [active, setActive] = useState<Dokumentasi | null>(null);

  return (
    <>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        transition={{ staggerChildren: 0.08 }}
        className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
      >
        {items.map((item, i) => (
          <motion.button
            key={item.id}
            variants={popIn}
            onClick={() => setActive(item)}
            whileHover={{ rotate: 0, scale: 1.03, zIndex: 10 }}
            style={{ rotate: `${item.tilt ?? 0}deg` }}
            className="group relative mx-auto flex w-full max-w-sm flex-col rounded-sm bg-white p-3 shadow-card transition-shadow hover:shadow-2xl"
          >
            {/* selotip */}
            <span className="absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 -rotate-2 rounded-sm bg-blossom-200/70" />
            <span
              className={`absolute -top-2 z-10 ${i % 2 ? "left-4" : "right-4"} h-5 w-12 rotate-12 rounded-sm bg-blossom-100/80`}
            />
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src={item.image}
                alt={item.judul}
                fill
                loading="lazy"
                sizes="(max-width:1024px) 100vw, 360px"
                className="object-cover"
              />
            </div>
            {/* keterangan di bawah foto (mengalir, tidak menutupi gambar) */}
            <p className="px-2 pb-1 pt-3 text-center font-display text-sm font-bold leading-snug text-ink">
              {item.judul}
            </p>
          </motion.button>
        ))}
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[60] grid place-items-center bg-navy/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={active.judul}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            >
              <button
                onClick={() => setActive(null)}
                aria-label="Tutup"
                className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-blossom-600 shadow-pill"
              >
                <Icon name="close" size={20} />
              </button>
              <div className="relative aspect-[4/3] w-full">
                <Image src={active.image} alt={active.judul} fill className="object-cover" />
              </div>
              <div className="flex flex-col gap-1 p-5">
                <h3 className="font-display text-lg font-bold text-ink">{active.judul}</h3>
                {active.keterangan && (
                  <p className="text-sm text-blossom-600">{active.keterangan}</p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
