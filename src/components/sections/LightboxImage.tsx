"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Icon from "@/components/ui/Icon";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import Blossom from "@/components/ui/Blossom";

interface LightboxImageProps {
  src: string;
  alt: string;
  /** rasio kartu (default 16/9) */
  ratio?: string;
  /** label pill di kartu */
  label?: string;
  /** label placeholder bila file belum ada */
  placeholderLabel?: string;
}

/**
 * Kartu foto yang bisa diklik untuk diperbesar (lightbox).
 * Bila file gambar belum ada → tampil placeholder (tidak rusak).
 */
export default function LightboxImage({
  src,
  alt,
  ratio = "16/9",
  label = "Klik untuk perbesar",
  placeholderLabel,
}: LightboxImageProps) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState(false);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 20 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ type: "spring", stiffness: 120, damping: 16 }}
        className="group relative mx-auto w-full max-w-4xl"
      >
        {/* selotip washi */}
        <span className="absolute -top-3 left-1/2 z-20 h-7 w-28 -translate-x-1/2 -rotate-3 rounded-[4px] bg-blossom-300/70 shadow-sm ring-1 ring-white/60 backdrop-blur-sm" />
        <Blossom
          size={58}
          flip
          className="animate-float-slow pointer-events-none absolute -right-3 -top-5 z-20 opacity-90"
        />

        <button
          type="button"
          onClick={() => !error && setOpen(true)}
          disabled={error}
          aria-label={`Perbesar: ${alt}`}
          className="relative block w-full overflow-hidden rounded-[2rem] border-[6px] border-white shadow-card transition-transform duration-300 enabled:hover:-translate-y-1.5"
          style={{ aspectRatio: ratio }}
        >
          {error ? (
            <ImagePlaceholder
              label={placeholderLabel ?? "Foto mind mapping (1920×1080)"}
              icon="camera"
              rounded="rounded-none"
            />
          ) : (
            <>
              <Image
                src={src}
                alt={alt}
                fill
                sizes="(max-width:1024px) 100vw, 900px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                onError={() => setError(true)}
              />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="absolute bottom-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-extrabold text-blossom-600 shadow-pill">
                <Icon name="spark" size={13} /> {label}
              </span>
              <span className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/85 text-blossom-600 shadow-sm transition-transform duration-300 group-hover:scale-110">
                <Icon name="external" size={16} />
              </span>
            </>
          )}
        </button>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/80 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Tutup"
              className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-blossom-600 shadow-pill transition-colors hover:bg-white"
            >
              <Icon name="close" size={20} />
            </button>
            <motion.div
              className="relative h-[85vh] w-full max-w-6xl"
              initial={{ scale: 0.95, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 16 }}
              transition={{ type: "spring", stiffness: 240, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={src}
                alt={alt}
                fill
                sizes="100vw"
                className="rounded-2xl object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
