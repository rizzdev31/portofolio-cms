"use client";

import { motion } from "framer-motion";
import YouTubeEmbed from "@/components/embeds/YouTubeEmbed";
import Badge from "@/components/ui/Badge";
import { slideInLeft, slideInRight } from "@/lib/motion-variants";
import type { Video } from "@/types";

interface VideoCardProps {
  video: Video;
  /** selang-seling posisi player (kiri/kanan) seperti desain Figma */
  reverse?: boolean;
}

export default function VideoCard({ video, reverse }: VideoCardProps) {
  return (
    <div
      className={`grid items-center gap-6 lg:grid-cols-[1.4fr_1fr] ${
        reverse ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      {/* Player */}
      <motion.div
        variants={reverse ? slideInRight : slideInLeft}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <YouTubeEmbed youtubeId={video.youtubeId} title={video.judul} />
      </motion.div>

      {/* Info */}
      <motion.div
        variants={reverse ? slideInLeft : slideInRight}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="flex flex-col gap-4 rounded-3xl border border-white/70 bg-white/80 p-6 shadow-card"
      >
        <Badge tone="pink" withDot>
          {video.kategori}
        </Badge>
        <h3 className="font-display text-2xl font-bold leading-snug text-ink">
          {video.judul}
        </h3>
        <p className="text-sm leading-relaxed text-ink-soft">
          {video.deskripsi}
        </p>
      </motion.div>
    </div>
  );
}
