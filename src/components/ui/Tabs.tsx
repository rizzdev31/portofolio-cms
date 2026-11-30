"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface TabItem {
  id: string;
  label: string;
}

interface TabsProps {
  items: TabItem[];
  active: string;
  onChange: (id: string) => void;
  className?: string;
}

/**
 * Segmented tab selector dengan indikator aktif beranimasi (layoutId).
 * Dipakai di halaman Lampiran (PRD §7.4).
 */
export default function Tabs({ items, active, onChange, className }: TabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Pilih jenis lampiran"
      className={cn(
        "inline-flex flex-wrap justify-center gap-1 rounded-full border border-blossom-100 bg-white/80 p-1.5 shadow-soft backdrop-blur",
        className,
      )}
    >
      {items.map((item) => {
        const isActive = item.id === active;
        return (
          <button
            key={item.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(item.id)}
            className={cn(
              "relative rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blossom-300",
              isActive ? "text-white" : "text-ink-soft hover:text-blossom-600",
            )}
          >
            {isActive && (
              <motion.span
                layoutId="tab-pill"
                className="absolute inset-0 -z-0 rounded-full bg-blossom-gradient shadow-pill"
                transition={{ type: "spring", stiffness: 320, damping: 28 }}
              />
            )}
            <span className="relative z-10">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
