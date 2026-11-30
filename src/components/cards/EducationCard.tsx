"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { popIn } from "@/lib/motion-variants";
import Icon from "@/components/ui/Icon";
import type { Pendidikan } from "@/types";

export default function EducationCard({ item }: { item: Pendidikan }) {
  return (
    <motion.div
      variants={popIn}
      whileHover={{ y: -6 }}
      className="flex h-full flex-col items-center gap-3 rounded-3xl border border-white/70 bg-white/85 p-6 text-center shadow-soft backdrop-blur-sm transition-shadow hover:shadow-card"
    >
      <p className="text-sm font-bold text-blossom-600">{item.jenjang}</p>
      <div className="relative h-20 w-20">
        <Image src={item.logo} alt={item.nama} fill className="object-contain" />
      </div>
      <h4 className="font-display text-base font-bold leading-snug text-ink">
        {item.nama}
      </h4>
      {item.tahun && <p className="text-xs text-ink-muted">{item.tahun}</p>}
      {item.mapsUrl && (
        <a
          href={item.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex items-center gap-1.5 rounded-full bg-blossom-100 px-4 py-1.5 text-xs font-semibold text-blossom-600 transition-colors hover:bg-blossom-200"
        >
          <Icon name="mapPin" size={13} /> Kunjungi
        </a>
      )}
    </motion.div>
  );
}
