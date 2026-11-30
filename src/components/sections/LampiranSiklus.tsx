"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { drivePreviewUrl, driveViewUrl } from "@/lib/utils";
import Icon from "@/components/ui/Icon";
import Badge from "@/components/ui/Badge";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import ScrollReveal from "@/components/motion/ScrollReveal";
import type { Siklus, LampiranDoc, LampiranFile } from "@/types";

export default function LampiranSiklus({ siklus }: { siklus: Siklus }) {
  const [active, setActive] = useState<LampiranDoc | null>(null);
  // file terpilih pada dokumen multi-PDF (mis. Produk Siswa)
  const [picked, setPicked] = useState<LampiranFile | null>(null);

  const openDoc = (doc: LampiranDoc) => {
    setActive(doc);
    // dokumen multi-file → tampilkan pemilihan dulu (picked = null)
    setPicked(null);
  };
  const closeModal = () => {
    setActive(null);
    setPicked(null);
  };

  const hasOptions = !!active?.files && active.files.length > 0;
  // dokumen yang sedang ditampilkan di preview
  const current: LampiranFile | null = hasOptions
    ? picked
    : active
      ? { judul: active.judul, driveFileId: active.driveFileId }
      : null;

  return (
    <ScrollReveal as="section" className="flex flex-col gap-5">
      <Badge tone="pink" withDot className="text-sm">
        {siklus.label}
      </Badge>

      {/* Galeri: 2 foto dokumentasi per siklus */}
      <div className="grid gap-4 sm:grid-cols-2">
        {siklus.galeri.map((g, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -4 }}
            className="group relative aspect-[4/3] overflow-hidden rounded-3xl border-2 border-white shadow-soft"
          >
            <Image
              src={g}
              alt={`${siklus.label} dokumentasi ${i + 1}`}
              fill
              sizes="(max-width:640px) 100vw, 480px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/85 px-2.5 py-0.5 text-[10px] font-bold text-blossom-600 shadow-sm backdrop-blur-sm">
              <Icon name="camera" size={11} /> Foto {i + 1}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Kartu dokumen — rata kiri/kanan, tinggi sama, CTA sejajar di bawah */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {siklus.dokumen.map((doc) => {
          const isGallery = doc.aksi === "View Gallery";
          const multi = !!doc.files && doc.files.length > 0;
          const cta = multi ? `Pilih PDF (${doc.files!.length})` : doc.aksi;
          return (
            <motion.button
              key={doc.jenis}
              onClick={() => openDoc(doc)}
              whileHover={{ y: -4 }}
              className="flex h-full flex-col items-start gap-2 rounded-3xl border border-white/70 bg-white/85 p-5 text-left shadow-soft transition-shadow hover:shadow-card"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blossom-100 px-2.5 py-0.5 text-[10px] font-bold uppercase text-blossom-600">
                {isGallery ? "Galeri" : multi ? `${doc.files!.length} PDF` : "PDF"}
              </span>
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-blossom-gradient text-white">
                <Icon name={isGallery ? "camera" : "document"} size={20} />
              </span>
              <span className="font-display text-base font-bold leading-tight text-ink">
                {doc.judul}
              </span>
              <span className="text-xs leading-snug text-ink-muted">{doc.subjudul}</span>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-semibold text-blossom-600">
                {cta} <Icon name="arrowRight" size={14} />
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Modal preview / pemilihan */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-[60] grid place-items-center bg-navy/70 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="flex w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-blossom-100 p-4">
                <div className="flex items-center gap-2">
                  {hasOptions && picked && (
                    <button
                      onClick={() => setPicked(null)}
                      aria-label="Kembali ke pilihan"
                      className="grid h-9 w-9 place-items-center rounded-full bg-blossom-100 text-blossom-600 transition-colors hover:bg-blossom-200"
                    >
                      <Icon name="arrowRight" size={18} className="rotate-180" />
                    </button>
                  )}
                  <div>
                    <p className="font-display text-lg font-bold text-ink">
                      {siklus.label} · {active.judul}
                    </p>
                    <p className="text-xs text-ink-muted">
                      {hasOptions && !picked
                        ? "Pilih dokumen yang ingin dibuka"
                        : current?.judul ?? active.subjudul}
                    </p>
                  </div>
                </div>
                <button
                  onClick={closeModal}
                  aria-label="Tutup"
                  className="grid h-9 w-9 place-items-center rounded-full bg-blossom-100 text-blossom-600"
                >
                  <Icon name="close" size={18} />
                </button>
              </div>

              {/* Body */}
              {hasOptions && !picked ? (
                /* Pemilihan PDF (dokumen multi-file) */
                <div className="grid gap-3 p-5 sm:grid-cols-2">
                  {active.files!.map((f) => (
                    <motion.button
                      key={f.judul}
                      onClick={() => setPicked(f)}
                      whileHover={{ y: -3 }}
                      className="flex items-center gap-3 rounded-2xl border border-blossom-100 bg-blossom-50/60 p-4 text-left shadow-soft transition-shadow hover:shadow-card"
                    >
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-blossom-gradient text-white">
                        <Icon name="document" size={20} />
                      </span>
                      <span className="flex flex-col">
                        <span className="font-display text-sm font-bold text-ink">
                          {f.judul}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-blossom-600">
                          View PDF <Icon name="arrowRight" size={12} />
                        </span>
                      </span>
                    </motion.button>
                  ))}
                </div>
              ) : (
                /* Preview dokumen */
                <>
                  <div className="aspect-[4/3] w-full bg-blossom-50">
                    {current?.driveFileId ? (
                      <iframe
                        title={`${siklus.label} ${current.judul}`}
                        src={drivePreviewUrl(current.driveFileId)}
                        loading="lazy"
                        className="h-full w-full border-0"
                      />
                    ) : (
                      <ImagePlaceholder
                        label={`Isi driveFileId untuk: ${siklus.label} — ${current?.judul ?? active.judul}`}
                        icon="document"
                        rounded="rounded-none"
                      />
                    )}
                  </div>
                  {current?.driveFileId && (
                    <div className="p-4">
                      <a
                        href={driveViewUrl(current.driveFileId)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-blossom-600 ring-1 ring-blossom-200"
                      >
                        <Icon name="external" size={16} /> Buka di Google Drive
                      </a>
                    </div>
                  )}
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ScrollReveal>
  );
}
