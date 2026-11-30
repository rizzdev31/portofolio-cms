"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { pageTransition } from "@/lib/motion-variants";

/**
 * Wrapper page transition. Dipakai di `app/template.tsx` sehingga setiap
 * perpindahan route memicu animasi masuk (PRD §9 & §18 global).
 */
export default function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div variants={pageTransition} initial="hidden" animate="enter">
      {children}
    </motion.div>
  );
}
