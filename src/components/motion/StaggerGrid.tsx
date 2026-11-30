"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { staggerContainer } from "@/lib/motion-variants";
import { cn } from "@/lib/utils";

/**
 * Grid dengan efek reveal staggered untuk anak-anaknya
 * (kartu memakai variant `popIn`/`fadeIn`).
 */
export default function StaggerGrid({
  children,
  className,
  amount = 0.15,
}: {
  children: ReactNode;
  className?: string;
  amount?: number;
}) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      className={cn("grid", className)}
    >
      {children}
    </motion.div>
  );
}
