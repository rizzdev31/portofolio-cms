"use client";

import { motion } from "framer-motion";
import { popIn } from "@/lib/motion-variants";
import Icon, { type IconName } from "@/components/ui/Icon";
import type { KartuRingkas } from "@/types";

const iconMap: Record<string, IconName> = {
  spark: "spark",
  book: "book",
  hands: "hands",
  heart: "heart",
  mirror: "mirror",
  slides: "slides",
  star: "star",
  pencil: "pencil",
  video: "video",
  camera: "camera",
};

/** Kartu ringkas bertema pink (teori/faktor/model). */
export default function InfoCard({
  item,
  numbered,
  index,
  variant = "soft",
}: {
  item: KartuRingkas;
  numbered?: boolean;
  index?: number;
  variant?: "soft" | "plain";
}) {
  return (
    <motion.div
      variants={popIn}
      whileHover={{ y: -5 }}
      className={`flex h-full flex-col gap-3 rounded-3xl border p-6 shadow-soft transition-shadow hover:shadow-card ${
        variant === "soft"
          ? "border-blossom-100 bg-blossom-50/70"
          : "border-white/70 bg-white/85"
      }`}
    >
      <div className="flex items-center gap-3">
        {numbered ? (
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-blossom-gradient text-sm font-bold text-white">
            {(index ?? 0) + 1}
          </span>
        ) : item.ikon ? (
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-blossom-100 text-blossom-600">
            <Icon name={iconMap[item.ikon] ?? "spark"} size={20} />
          </span>
        ) : null}
        <h4 className="font-display text-base font-bold leading-snug text-blossom-600">
          {item.judul}
        </h4>
      </div>
      <p className="text-sm leading-relaxed text-ink-soft">{item.isi}</p>
    </motion.div>
  );
}
