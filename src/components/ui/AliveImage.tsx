"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AliveImageProps {
  src: string;
  alt: string;
  /** kelas untuk wrapper (atur ukuran + posisi di sini, mis. h-80 w-64) */
  className?: string;
  /** kelas untuk <Image> (default object-contain object-bottom) */
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  /** animasi melayang halus terus-menerus (efek "hidup") */
  float?: boolean;
  /** sedikit goyangan rotasi (breathing) */
  sway?: boolean;
  delay?: number;
  duration?: number;
  distance?: number;
  /** arah masuk saat reveal */
  from?: "bottom" | "left" | "right" | "scale";
}

/**
 * Gambar "hidup": reveal saat masuk viewport + melayang/breathing terus-menerus
 * + hover. Dipakai untuk foto cutout & ilustrasi agar tampilan terasa bergerak
 * seperti GIF, tetap ringan & menghormati prefers-reduced-motion (via CSS).
 */
export default function AliveImage({
  src,
  alt,
  className,
  imgClassName,
  sizes,
  priority,
  float = true,
  sway = false,
  delay = 0,
  duration = 5,
  distance = 12,
  from = "bottom",
}: AliveImageProps) {
  const initial =
    from === "left"
      ? { opacity: 0, x: -40 }
      : from === "right"
        ? { opacity: 0, x: 40 }
        : from === "scale"
          ? { opacity: 0, scale: 0.9 }
          : { opacity: 0, y: 40 };

  return (
    <motion.div
      // Catatan: JANGAN paksa "relative" di sini — bila caller memberi
      // "absolute ...", kelas .relative milik Tailwind menang (urutan CSS)
      // sehingga foto keluar dari slot absolut-nya. Konteks `fill` sudah
      // disediakan oleh div dalam (relative h-full w-full).
      className={cn(className)}
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      <motion.div
        className="relative h-full w-full"
        animate={
          float || sway
            ? {
                y: float ? [0, -distance, 0] : 0,
                rotate: sway ? [0, 1.5, 0, -1.5, 0] : 0,
              }
            : undefined
        }
        transition={
          float || sway
            ? { duration, repeat: Infinity, ease: "easeInOut", delay }
            : undefined
        }
        whileHover={{ scale: 1.04 }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes ?? "(max-width:768px) 60vw, 420px"}
          priority={priority}
          className={cn("object-contain object-bottom", imgClassName)}
        />
      </motion.div>
    </motion.div>
  );
}
