"use client";

import { useState, useEffect, useRef, type ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface HeroVideoProps {
  src: string;
  poster?: string;
  /** ditampilkan jika video belum ada / gagal dimuat (mis. kolase foto / placeholder) */
  fallback: ReactNode;
  /** object-fit video di dalam kontainer */
  fit?: "contain" | "cover";
  /** rasio aspek kontainer (mis. "16/9"); diisi → mode KARTU dengan ukuran tetap */
  ratio?: string;
  /** kelas tambahan untuk kontainer kartu (mode ratio) */
  className?: string;
}

/**
 * VIDEO autoplay + looping agar tampilan terlihat hidup.
 * - autoPlay + muted + loop + playsInline + play() eksplisit → autoplay jalan.
 * - Cek dulu file benar-benar ADA (HEAD + content-type video/*). Bila belum
 *   ada/gagal → tampil `fallback` sehingga tidak pernah kosong/rusak.
 *
 * Dua mode:
 *   1. Tanpa `ratio` → tinggi mengikuti video (dipakai di hero besar).
 *   2. Dengan `ratio` → mode KARTU ukuran tetap (dipakai di intro card).
 */
export default function HeroVideo({
  src,
  poster,
  fallback,
  fit = "contain",
  ratio,
  className,
}: HeroVideoProps) {
  const [ready, setReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!src) return;
    let alive = true;
    fetch(src, { method: "HEAD" })
      .then((r) => {
        const type = r.headers.get("content-type") || "";
        if (alive && r.ok && type.startsWith("video")) setReady(true);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [src]);

  const startPlay = () => {
    const v = videoRef.current;
    if (v) {
      v.muted = true;
      const p = v.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    }
  };

  useEffect(() => {
    if (ready) startPlay();
  }, [ready]);

  const fitClass = fit === "cover" ? "object-cover" : "object-contain";

  const videoEl = (
    <video
      ref={videoRef}
      src={src}
      poster={poster || undefined}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      onLoadedData={startPlay}
      onCanPlay={startPlay}
      onError={() => setReady(false)}
      className={
        ratio ? `absolute inset-0 h-full w-full ${fitClass}` : `h-auto w-full ${fitClass}`
      }
    />
  );

  // Mode KARTU (ratio) → fallback ikut mengisi kotak kartu
  if (ratio) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{ aspectRatio: ratio }}
        className={cn(
          "relative w-full overflow-hidden rounded-[1.75rem] border border-white/70 shadow-card",
          className,
        )}
      >
        {ready ? videoEl : <div className="absolute inset-0">{fallback}</div>}
      </motion.div>
    );
  }

  // Mode HERO (tanpa ratio)
  if (!ready) return <>{fallback}</>;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full overflow-hidden rounded-[2rem]"
    >
      {videoEl}
    </motion.div>
  );
}
