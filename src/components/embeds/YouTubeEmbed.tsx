"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { youtubeEmbedUrl, youtubeThumb } from "@/lib/utils";
import Icon from "@/components/ui/Icon";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";

interface YouTubeEmbedProps {
  youtubeId: string;
  title: string;
}

/**
 * Player YouTube dengan facade/lazy-load (PRD §14): tampilkan thumbnail
 * dulu, baru muat iframe saat diklik → ringan & hemat request.
 * Jika `youtubeId` kosong, tampilkan placeholder berstruktur.
 */
export default function YouTubeEmbed({ youtubeId, title }: YouTubeEmbedProps) {
  const [playing, setPlaying] = useState(false);

  if (!youtubeId) {
    return (
      <div className="aspect-video w-full overflow-hidden rounded-3xl">
        <ImagePlaceholder
          label={`Video YouTube — isi youtubeId untuk: ${title}`}
          icon="video"
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-3xl border border-white/70 bg-ink shadow-card">
      {playing ? (
        <iframe
          title={title}
          src={`${youtubeEmbedUrl(youtubeId)}&autoplay=1`}
          allow="accelerated-encryption; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full border-0"
        />
      ) : (
        <motion.button
          onClick={() => setPlaying(true)}
          className="group relative h-full w-full"
          aria-label={`Putar video: ${title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={youtubeThumb(youtubeId)}
            alt={title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
          <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-blossom-600 shadow-pill transition-transform duration-300 group-hover:scale-110">
            <Icon name="play" size={28} className="ml-0.5 fill-blossom-600" />
          </span>
        </motion.button>
      )}
    </div>
  );
}
