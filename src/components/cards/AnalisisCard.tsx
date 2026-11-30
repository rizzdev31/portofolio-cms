"use client";

import { motion } from "framer-motion";
import { popIn } from "@/lib/motion-variants";
import Icon, { type IconName } from "@/components/ui/Icon";
import Badge from "@/components/ui/Badge";
import type { AnalisisItem } from "@/types";

const iconMap: Record<string, IconName> = {
  book: "book",
  slides: "slides",
  pencil: "pencil",
  star: "star",
  spark: "spark",
  heart: "heart",
  mirror: "mirror",
  hands: "hands",
  document: "document",
};

const labelTone: Record<string, "pink" | "lilac" | "mint" | "gold"> = {
  Konteks: "pink",
  Tujuan: "lilac",
  Kelebihan: "mint",
  Kekurangan: "gold",
  "Kajian Teori": "pink",
};

/**
 * Kartu sub-analisis. Mendukung dua mode:
 *  - `isi`     → satu paragraf (default).
 *  - `bagian`  → sub-bagian terstruktur (Konteks/Tujuan/Kelebihan/…), tampil grid.
 */
export default function AnalisisCard({
  item,
  wide,
}: {
  item: AnalisisItem;
  wide?: boolean;
}) {
  return (
    <motion.div
      variants={popIn}
      whileHover={{ y: -5 }}
      className={`flex h-full flex-col gap-4 rounded-3xl border border-blossom-100 bg-blossom-50/70 p-6 shadow-soft transition-shadow hover:shadow-card ${
        wide ? "sm:col-span-2" : ""
      }`}
    >
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-blossom-100 text-blossom-600">
          <Icon name={iconMap[item.ikon] ?? "spark"} size={20} />
        </span>
        <h4 className="font-display text-base font-bold leading-snug text-blossom-600">
          {item.judul}
        </h4>
      </div>

      {item.bagian ? (
        <div className="grid items-start gap-3 sm:grid-cols-2">
          {item.bagian.map((b) => (
            <div
              key={b.label}
              className="flex flex-col gap-2 rounded-2xl border border-white bg-white/80 p-4 shadow-soft"
            >
              <Badge tone={labelTone[b.label] ?? "pink"} withDot className="w-fit">
                {b.label}
              </Badge>
              <p className="text-sm leading-relaxed text-ink-soft">{b.teks}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm leading-relaxed text-ink-soft">{item.isi}</p>
      )}
    </motion.div>
  );
}
