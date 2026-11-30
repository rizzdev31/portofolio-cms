"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Icon from "@/components/ui/Icon";
import { popIn, staggerContainer } from "@/lib/motion-variants";
import type { Ppl2File } from "@/data/ppl2";

const preview = (id: string) => `https://drive.google.com/file/d/${id}/preview`;
const view = (id: string) => `https://drive.google.com/file/d/${id}/view`;
const folderEmbed = (id: string) => `https://drive.google.com/embeddedfolderview?id=${id}#grid`;
const folderOpen = (id: string) => `https://drive.google.com/drive/folders/${id}`;

const GRAD = "linear-gradient(135deg,#8E1EA2 0%,#C654C3 100%)";

/** Rak "buku" — tiap file Drive langsung ter-load (preview tampil), klik untuk memperbesar. */
export default function DriveBooks({ files }: { files: Ppl2File[] }) {
  const [active, setActive] = useState<Ppl2File | null>(null);

  return (
    <>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="mx-auto grid w-full max-w-5xl gap-7 sm:grid-cols-2"
      >
        {files.map((f, i) => (
          <motion.button
            key={i}
            variants={popIn}
            type="button"
            onClick={() => setActive(f)}
            whileHover={{ y: -6 }}
            className="group flex flex-col overflow-hidden rounded-[1.4rem] bg-white text-left shadow-[0_18px_44px_-20px_rgba(142,30,162,0.6)] ring-1 ring-[#ED96D7]/40 transition-shadow hover:shadow-[0_26px_60px_-20px_rgba(142,30,162,0.75)]"
          >
            {/* Nama file (judul) di atas */}
            <div
              className="flex items-center gap-2.5 px-4 py-3 text-white"
              style={{ background: GRAD }}
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/20 backdrop-blur">
                <Icon name={f.folder ? "camera" : "document"} size={16} />
              </span>
              <p className="flex-1 font-display text-sm font-extrabold leading-snug drop-shadow">
                {f.judul}
              </p>
              <Icon name="external" size={15} className="opacity-80" />
            </div>

            {/* File langsung ter-load (bingkai buku) */}
            <div className="relative aspect-[3/4] w-full overflow-hidden border-t-4 border-white bg-[#faf5ff]">
              {/* jahitan buku di sisi kiri */}
              <span className="pointer-events-none absolute inset-y-0 left-0 z-10 w-3 bg-gradient-to-r from-black/15 to-transparent" />
              <iframe
                title={f.judul}
                src={f.folder ? folderEmbed(f.driveId) : preview(f.driveId)}
                loading="lazy"
                className="pointer-events-none h-full w-full border-0"
              />
              {/* overlay perbesar saat hover */}
              <span className="absolute inset-0 z-20 grid place-items-center bg-[#2a0033]/0 opacity-0 transition-all duration-200 group-hover:bg-[#2a0033]/30 group-hover:opacity-100">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-2 text-xs font-extrabold text-[#8E1EA2] shadow-pill">
                  <Icon name="book" size={14} /> Perbesar
                </span>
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
            className="fixed inset-0 z-[100] grid place-items-center bg-[#2a0033]/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ scale: 0.92, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 16 }}
              transition={{ type: "spring", stiffness: 240, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
            >
              <div
                className="flex items-center justify-between gap-3 px-5 py-3 text-white"
                style={{ background: GRAD }}
              >
                <p className="font-display font-bold">{active.judul}</p>
                <div className="flex items-center gap-2">
                  <a
                    href={active.folder ? folderOpen(active.driveId) : view(active.driveId)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1.5 text-xs font-bold transition-colors hover:bg-white/30"
                  >
                    <Icon name="external" size={14} /> Tab baru
                  </a>
                  <button
                    type="button"
                    onClick={() => setActive(null)}
                    aria-label="Tutup"
                    className="grid h-8 w-8 place-items-center rounded-full bg-white/20 transition-colors hover:bg-white/30"
                  >
                    <Icon name="close" size={16} />
                  </button>
                </div>
              </div>
              <iframe
                title={active.judul}
                src={active.folder ? folderEmbed(active.driveId) : preview(active.driveId)}
                loading="lazy"
                className="h-[72vh] w-full border-0 bg-[#faf5ff]"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
