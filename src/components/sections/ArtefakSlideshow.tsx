"use client";

import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Icon from "@/components/ui/Icon";
import Blossom from "@/components/ui/Blossom";
import { cn } from "@/lib/utils";

interface ArtefakSlideshowProps {
  fotos: string[];
  alt?: string;
  /** rasio kartu, sesuaikan dengan foto (default 4/5) */
  ratio?: string;
  /** jeda auto-slide (ms) */
  interval?: number;
  className?: string;
}

/** Animasi SLIDE: foto masuk-keluar bergeser horizontal. */
const slideVariants = {
  enter: (dir: number) => ({ x: dir >= 0 ? "100%" : "-100%", opacity: 0 }),
  center: { x: "0%", opacity: 1 },
  exit: (dir: number) => ({ x: dir >= 0 ? "-100%" : "100%", opacity: 0 }),
};

/**
 * Kartu slideshow foto dengan animasi geser (slide) otomatis + manual.
 * Auto-advance, jeda saat hover, panah & titik navigasi, dekorasi bunga.
 */
export default function ArtefakSlideshow({
  fotos,
  alt = "Dokumentasi pembelajaran",
  ratio = "4/5",
  interval = 3500,
  className,
}: ArtefakSlideshowProps) {
  const count = fotos.length;
  const [[index, dir], setState] = useState<[number, number]>([0, 0]);
  const [paused, setPaused] = useState(false);
  const current = count ? ((index % count) + count) % count : 0;

  const go = useCallback((step: number) => {
    setState(([i]) => [i + step, step]);
  }, []);

  const goTo = useCallback(
    (target: number) => {
      setState(([i]) => {
        const c = ((i % count) + count) % count;
        const delta = target - c;
        return [i + delta, delta >= 0 ? 1 : -1];
      });
    },
    [count],
  );

  useEffect(() => {
    if (paused || count <= 1) return;
    const t = setInterval(() => go(1), interval);
    return () => clearInterval(t);
  }, [paused, count, interval, go]);

  if (count === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 24 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: "spring", stiffness: 120, damping: 16 }}
      className={cn("relative mx-auto w-full max-w-sm", className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* glow lembut */}
      <span className="pointer-events-none absolute -inset-3 -z-10 rounded-[2.6rem] bg-blossom-gradient opacity-25 blur-2xl" />

      {/* dekorasi bunga mengambang */}
      <motion.div
        className="pointer-events-none absolute -left-5 -top-6 z-20"
        animate={{ y: [0, -7, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <Blossom size={58} />
      </motion.div>
      <motion.div
        className="pointer-events-none absolute -bottom-5 -right-4 z-20"
        animate={{ y: [0, 7, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <Blossom size={46} flip />
      </motion.div>

      {/* selotip washi di atas (gaya scrapbook) */}
      <span className="absolute -top-3 left-1/2 z-20 h-7 w-28 -translate-x-1/2 -rotate-3 rounded-[4px] bg-blossom-300/70 shadow-sm ring-1 ring-white/60 backdrop-blur-sm" />

      {/* Bingkai polaroid */}
      <div className="rounded-[2rem] border-[6px] border-white bg-white shadow-card">
        <div
          className="relative overflow-hidden rounded-[1.4rem] bg-creamy/40"
          style={{ aspectRatio: ratio }}
        >
          <AnimatePresence custom={dir} initial={false}>
            <motion.div
              key={current}
              custom={dir}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 260, damping: 30 },
                opacity: { duration: 0.25 },
              }}
              className="absolute inset-0"
            >
              <Image
                src={fotos[current]}
                alt={`${alt} ${current + 1}`}
                fill
                sizes="(max-width:640px) 90vw, 384px"
                className="object-cover"
                priority={current === 0}
              />
            </motion.div>
          </AnimatePresence>

          {/* gradient bawah */}
          <span className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink/40 to-transparent" />

          {/* counter */}
          <span className="absolute right-3 top-3 z-10 rounded-full bg-white/85 px-2.5 py-1 text-xs font-extrabold text-blossom-600 shadow-sm">
            {current + 1}/{count}
          </span>

          {/* panah navigasi */}
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Foto sebelumnya"
            className="absolute left-2 top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/80 text-ink shadow-sm backdrop-blur-sm transition hover:scale-110 hover:bg-blossom-500 hover:text-white"
          >
            <Icon name="arrowRight" size={16} className="rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Foto berikutnya"
            className="absolute right-2 top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white/80 text-ink shadow-sm backdrop-blur-sm transition hover:scale-110 hover:bg-blossom-500 hover:text-white"
          >
            <Icon name="arrowRight" size={16} />
          </button>
        </div>
      </div>

      {/* titik indikator */}
      <div className="mt-4 flex items-center justify-center gap-2">
        {fotos.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Ke foto ${i + 1}`}
            className={cn(
              "h-2 rounded-full transition-all duration-300",
              i === current
                ? "w-6 bg-blossom-500"
                : "w-2 bg-blossom-200 hover:bg-blossom-300",
            )}
          />
        ))}
      </div>
    </motion.div>
  );
}
