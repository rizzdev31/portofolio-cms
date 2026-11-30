"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Icon from "@/components/ui/Icon";
import { drivePreviewUrl, driveViewUrl } from "@/lib/utils";
import { popIn, staggerContainer } from "@/lib/motion-variants";
import type { CtTopik, CtPdf } from "@/data/ct";

export default function CtTugasCards({ topik }: { topik: CtTopik[] }) {
  const [active, setActive] = useState<CtTopik | null>(null);
  const [pdf, setPdf] = useState<CtPdf | null>(null);

  const close = () => {
    setActive(null);
    setPdf(null);
  };

  return (
    <section className="flex flex-col gap-7">
      {/* Judul section */}
      <div className="flex flex-col items-center gap-2 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#550080]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#550080]">
          <Icon name="document" size={14} /> Kumpulan Tugas
        </span>
        <h2 className="font-display text-2xl font-extrabold text-[#550080] sm:text-3xl">
          Tugas per Topik
        </h2>
        <p className="max-w-xl text-sm text-black/60">
          Klik kartu untuk membuka dokumen PDF tiap topik.
        </p>
      </div>

      {/* Floating cards */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {topik.map((t, i) => (
          <motion.div key={t.id} id={t.id} variants={popIn} className="scroll-mt-24">
            <motion.button
              type="button"
              onClick={() => {
                setActive(t);
                setPdf(null);
              }}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4 + (i % 4) * 0.4, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ scale: 1.04, y: -12 }}
              whileTap={{ scale: 0.98 }}
              className="group relative flex h-full w-full flex-col gap-3 overflow-hidden rounded-[1.8rem] border border-[#d580ff]/40 bg-white p-5 text-left shadow-[0_14px_40px_-18px_rgba(85,0,128,0.5)] transition-shadow hover:shadow-[0_20px_50px_-16px_rgba(85,0,128,0.65)]"
            >
              {/* aksen gradient atas */}
              <span className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#550080] to-[#d580ff]" />
              <span className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-[#d580ff]/20 transition-transform duration-300 group-hover:scale-150" />
              {/* hibiscus pojok kanan atas — di belakang teks (z-0) agar tidak menutupi */}
              <motion.div
                aria-hidden
                className="pointer-events-none absolute -right-2 -top-2 z-0"
                animate={{ rotate: [0, 10, 0, -8, 0], y: [0, -3, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <Image
                  src="/assets/decor/hibiscus.png"
                  alt=""
                  width={62}
                  height={62}
                  className="opacity-90 drop-shadow-md transition-transform duration-300 group-hover:scale-110"
                />
              </motion.div>

              <div className="relative z-10 flex items-center justify-between">
                <span
                  className="grid h-12 w-12 place-items-center rounded-2xl text-white shadow-lg"
                  style={{ background: "linear-gradient(135deg,#550080,#d580ff)" }}
                >
                  <Icon name="document" size={22} />
                </span>
                <span className="font-display text-3xl font-extrabold text-[#d580ff]/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="relative z-10 flex flex-col gap-1">
                <span className="w-fit rounded-full bg-[#550080]/10 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-[#550080]">
                  {t.label}
                </span>
                <h3 className="font-display text-base font-bold leading-snug text-black">
                  {t.judul}
                </h3>
              </div>

              <span className="relative z-10 mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-[#550080]">
                Buka {t.pdfs.length} PDF
                <Icon name="arrowRight" size={15} className="transition-transform group-hover:translate-x-1" />
              </span>
            </motion.button>
          </motion.div>
        ))}
      </motion.div>

      {/* Modal */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[100] grid place-items-center bg-[#1a0030]/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ scale: 0.92, y: 18 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 18 }}
              transition={{ type: "spring", stiffness: 240, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
            >
              {/* Header */}
              <div
                className="flex items-center justify-between gap-3 px-5 py-4 text-white"
                style={{ background: "linear-gradient(135deg,#550080,#d580ff)" }}
              >
                <div className="flex items-center gap-2">
                  {pdf && (
                    <button
                      type="button"
                      onClick={() => setPdf(null)}
                      aria-label="Kembali ke daftar"
                      className="grid h-9 w-9 place-items-center rounded-full bg-white/20 transition-colors hover:bg-white/30"
                    >
                      <Icon name="arrowRight" size={18} className="rotate-180" />
                    </button>
                  )}
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wide text-white/80">
                      {active.label}
                    </p>
                    <p className="font-display text-lg font-bold leading-tight">
                      {pdf ? pdf.judul : active.judul}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Tutup"
                  className="grid h-9 w-9 place-items-center rounded-full bg-white/20 transition-colors hover:bg-white/30"
                >
                  <Icon name="close" size={18} />
                </button>
              </div>

              {/* Body */}
              {!pdf ? (
                /* Daftar PDF */
                <div className="grid gap-3 overflow-y-auto p-5 sm:grid-cols-2">
                  {active.pdfs.map((p, idx) => {
                    const ready = Boolean(p.driveFileId);
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => ready && setPdf(p)}
                        disabled={!ready}
                        className="flex items-center gap-3 rounded-2xl border border-[#d580ff]/40 bg-[#faf5ff] p-4 text-left transition-all hover:-translate-y-0.5 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        <span
                          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white"
                          style={{ background: "linear-gradient(135deg,#550080,#d580ff)" }}
                        >
                          <Icon name="document" size={20} />
                        </span>
                        <span className="flex flex-col">
                          <span className="font-display text-sm font-bold text-black">{p.judul}</span>
                          <span className="text-xs font-semibold text-[#550080]">
                            {ready ? "Lihat PDF →" : "Belum tersedia"}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                /* Preview PDF */
                <>
                  <div className="aspect-[4/3] w-full bg-[#faf5ff]">
                    <iframe
                      title={pdf.judul}
                      src={drivePreviewUrl(pdf.driveFileId)}
                      loading="lazy"
                      className="h-full w-full border-0"
                    />
                  </div>
                  <div className="p-4">
                    <a
                      href={driveViewUrl(pdf.driveFileId)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#550080] ring-1 ring-[#d580ff]"
                    >
                      <Icon name="external" size={16} /> Buka di Google Drive
                    </a>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
