"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface FloatingElementProps {
  children: ReactNode;
  className?: string;
  /** durasi siklus melayang (detik) */
  duration?: number;
  /** jarak naik-turun (px) */
  distance?: number;
  delay?: number;
}

/** Animasi melayang lembut untuk dekorasi pink/blob (PRD §17). */
export default function FloatingElement({
  children,
  className,
  duration = 6,
  distance = 14,
  delay = 0,
}: FloatingElementProps) {
  return (
    <motion.div
      className={className}
      animate={{ y: [0, -distance, 0] }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {children}
    </motion.div>
  );
}
