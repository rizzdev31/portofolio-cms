"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Icon from "@/components/ui/Icon";
import Badge from "@/components/ui/Badge";
import Blossom from "@/components/ui/Blossom";
import { drivePreviewUrl, driveViewUrl } from "@/lib/utils";
import { popIn, staggerContainer } from "@/lib/motion-variants";
import type { PenilaianItem } from "@/types";

/**
 * Kartu PDF Penilaian Guru Pamong per siklus (1 kartu/siklus).
 * Klik kartu → modal preview PDF (iframe Google Drive) + tombol buka tab baru.
 * driveFileId kosong → kartu placeholder (nonaktif).
 */
export default function PenilaianSiklus({ items }: { items: PenilaianItem[] }) {
  const [active, setActive] = useState<PenilaianItem | null>(null);

  return (
    <>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {items.map((item, i) => {
          const ready = Boolean(item.driveFileId);
          return (
            <motion.button
              key={item.id}
              variants={popIn}
              type="button"
              onClick={() => ready && setActive(item)}
              disabled={!ready}
              className="group relative flex flex-col gap-4 overflow-hidden rounded-[2rem] border border-blossom-100 bg-white p-6 text-left shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 disabled:hover:shadow-card"
            >
              {/* dekor bunga pojok */}
              <Blossom
                size={70}
                flip={i % 2 === 1}
                className="pointer-events-none absolute -right-4 -top-4 opacity-20 transition-opacity duration-300 group-hover:opacity-40"
              />

              <div className="flex items-center justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-blossom-gradient text-white shadow-pill transition-transform duration-300 group-hover:scale-105">
                  <Icon name="document" size={26} />
                </span>
                <span className="font-display text-4xl font-extrabold text-blossom-100">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="relative z-10 flex flex-col gap-1.5">
                <Badge tone="pink" withDot className="w-fit">
                  <Icon name="star" size={12} /> Penilaian Guru Pamong
                </Badge>
                <h3 className="font-display text-xl font-bold text-ink">{item.siklus}</h3>
                <p className="text-sm leading-relaxed text-ink-soft">
                  Lembar penilaian guru pamong {item.siklus}.
                </p>
              </div>

              <span className="relative z-10 mt-auto inline-flex items-center gap-2 text-sm font-bold text-blossom-600">
                {ready ? (
                  <>
                    Lihat PDF
                    <Icon
                      name="arrowRight"
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </>
                ) : (
                  <span className="text-ink-soft">PDF belum tersedia</span>
                )}
              </span>
            </motion.button>
          );
        })}
      </motion.div>

      {/* Modal preview PDF */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              className="relative flex h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: "spring", stiffness: 240, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3 border-b border-blossom-100 px-5 py-3">
                <p className="font-display font-bold text-ink">
                  Penilaian Guru Pamong — {active.siklus}
                </p>
                <div className="flex items-center gap-2">
                  <a
                    href={driveViewUrl(active.driveFileId)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-blossom-100 px-3 py-1.5 text-xs font-bold text-blossom-600 transition-colors hover:bg-blossom-200"
                  >
                    <Icon name="external" size={14} /> Tab baru
                  </a>
                  <button
                    type="button"
                    onClick={() => setActive(null)}
                    aria-label="Tutup"
                    className="grid h-8 w-8 place-items-center rounded-full bg-blossom-100 text-blossom-600 transition-colors hover:bg-blossom-200"
                  >
                    <Icon name="close" size={16} />
                  </button>
                </div>
              </div>
              <iframe
                src={drivePreviewUrl(active.driveFileId)}
                title={`Penilaian Guru Pamong ${active.siklus}`}
                className="h-full w-full border-0"
                allow="autoplay"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
