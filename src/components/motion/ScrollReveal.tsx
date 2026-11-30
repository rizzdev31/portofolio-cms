"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { fadeIn } from "@/lib/motion-variants";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  variants?: Variants;
  /** delay opsional (detik) */
  delay?: number;
  /** seberapa banyak elemen terlihat sebelum animasi (0-1) */
  amount?: number;
  as?: "div" | "section" | "article" | "li" | "header";
  /** id untuk anchor (mis. target scroll dari sidebar) */
  id?: string;
}

/**
 * Reveal saat elemen masuk viewport. `once: true` agar tidak mengulang
 * dan tetap ringan (PRD §18 catatan performa).
 */
export default function ScrollReveal({
  children,
  className,
  variants = fadeIn,
  delay = 0,
  amount = 0.2,
  as = "div",
  id,
}: ScrollRevealProps) {
  const MotionTag = motion[as];
  return (
    <MotionTag
      id={id}
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      transition={delay ? { delay } : undefined}
    >
      {children}
    </MotionTag>
  );
}
