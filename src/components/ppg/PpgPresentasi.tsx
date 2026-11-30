"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Icon from "@/components/ui/Icon";

// PPT presentasi (Canva) — klik Play → tampil full screen siap presentasi.
const CANVA_EMBED =
  "https://www.canva.com/design/DAHZWZVyJP8/qTLIJKPK7MP95AGRa_4ueg/view?embed";

export default function PpgPresentasi() {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  const start = useCallback(() => {
    setOpen(true);
    // Minta full screen asli (dalam gesture klik); kalau diblokir, overlay tetap menutupi layar.
    ref.current?.requestFullscreen?.().catch(() => {});
  }, []);

  const stop = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    setOpen(false);
  }, []);

  // Tutup overlay saat keluar dari full screen (mis. tekan Esc).
  useEffect(() => {
    const onFs = () => {
      if (!document.fullscreenElement) setOpen(false);
    };
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  return (
    <>
      {/* Tombol Play */}
      <motion.button
        type="button"
        onClick={start}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ y: -3, scale: 1.015 }}
        whileTap={{ scale: 0.98 }}
        className="group flex w-full items-center gap-4 overflow-hidden rounded-2xl bg-white px-5 py-4 text-left shadow-[0_18px_40px_-20px_rgba(0,0,0,0.5)] transition-colors hover:bg-slate-50"
      >
        <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#FFA800] to-[#F97316] text-white shadow-md">
          <span className="absolute inset-0 animate-ping rounded-2xl bg-[#FFA800]/40 group-hover:bg-[#FFA800]/60" />
          <Icon name="play" size={24} className="relative translate-x-0.5 fill-white" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-display text-base font-extrabold uppercase tracking-wide text-slate-900">
            Putar Presentasi
          </span>
          <span className="block text-xs font-medium text-slate-500">
            Tampil layar penuh — siap presentasi (PPT Canva)
          </span>
        </span>
        <Icon
          name="arrowRight"
          size={20}
          className="shrink-0 text-[#2563EB] transition-transform group-hover:translate-x-1"
        />
      </motion.button>

      {/* Overlay full screen */}
      <div
        ref={ref}
        className={`fixed inset-0 z-[130] bg-[#06080f] transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {open && (
          <>
            <iframe
              src={CANVA_EMBED}
              title="Presentasi Seminar PPG"
              allow="fullscreen; autoplay"
              allowFullScreen
              className="h-full w-full border-0"
            />
            <button
              type="button"
              onClick={stop}
              aria-label="Tutup presentasi"
              className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-black/55 text-white backdrop-blur transition-colors hover:bg-black/75"
            >
              <Icon name="close" size={20} />
            </button>
          </>
        )}
      </div>
    </>
  );
}
