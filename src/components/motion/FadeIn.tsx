"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { fadeIn } from "@/lib/motion-variants";

interface FadeInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/** Fade-in sederhana saat mount (mis. untuk hero). */
export default function FadeIn({ children, className, delay = 0 }: FadeInProps) {
  return (
    <motion.div
      className={className}
      variants={fadeIn}
      initial="hidden"
      animate="visible"
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}
