"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import type { Lokasi } from "@/types";

interface GoogleMapEmbedProps {
  lokasi: Lokasi;
  /** tinggi iframe pada desktop */
  className?: string;
  /** sembunyikan tombol bawaan (mis. saat tombol ditaruh di luar) */
  hideButton?: boolean;
}

/**
 * Map tampil langsung di halaman via iframe (PRD §15) + tombol opsional
 * "Kunjungi Tempat" yang membuka Google Maps detail di tab baru.
 * Iframe di-lazy-load (loading="lazy").
 */
export default function GoogleMapEmbed({
  lokasi,
  className,
  hideButton,
}: GoogleMapEmbedProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="flex flex-col gap-4">
      <div
        className={`relative aspect-video w-full overflow-hidden rounded-3xl border border-white/70 bg-blossom-50 shadow-card ${className ?? ""}`}
      >
        {!loaded && (
          <div className="absolute inset-0 z-10 grid place-items-center bg-gradient-to-br from-blossom-50 to-blush-100 text-blossom-400">
            <span className="flex items-center gap-2 text-sm font-medium">
              <Icon name="mapPin" size={18} className="animate-pulse-soft" />
              Memuat peta…
            </span>
          </div>
        )}
        <iframe
          title={`Peta lokasi ${lokasi.nama}`}
          src={lokasi.embedMapUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          onLoad={() => setLoaded(true)}
          className="h-full w-full border-0"
          allowFullScreen
        />
      </div>

      {!hideButton && (
        <Button
          href={lokasi.mapsLinkUrl}
          external
          variant="secondary"
          icon="mapPin"
          iconRight="external"
          className="self-start"
          ariaLabel={`Kunjungi ${lokasi.nama} di Google Maps`}
        >
          Kunjungi Tempat
        </Button>
      )}
    </div>
  );
}
