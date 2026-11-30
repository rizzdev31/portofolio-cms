"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

/** Gambar showcase tanpa bingkai — miring lembut mengikuti kursor (3D tilt). */
export default function PpgShowcase() {
  const px = useMotionValue(0); // -0.5 .. 0.5
  const py = useMotionValue(0);

  const spring = { stiffness: 150, damping: 15, mass: 0.4 };
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [7, -7]), spring);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-9, 9]), spring);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={reset}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className="relative mx-auto aspect-[1145/619] w-full max-w-5xl will-change-transform"
    >
      <Image
        src="/assets/ppg/inovasi-showcase.png"
        alt="Kartu Domino Pantun Berbasis Susun-Cipta"
        fill
        sizes="(max-width:1024px) 100vw, 1024px"
        className="object-contain drop-shadow-[0_30px_60px_rgba(5,15,45,0.55)]"
      />
    </motion.div>
  );
}
