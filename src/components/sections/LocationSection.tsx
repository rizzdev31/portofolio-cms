"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import GoogleMapEmbed from "@/components/embeds/GoogleMapEmbed";
import Badge from "@/components/ui/Badge";
import Icon from "@/components/ui/Icon";
import { slideInLeft, slideInRight } from "@/lib/motion-variants";
import type { Lokasi } from "@/types";

interface LocationSectionProps {
  lokasi: Lokasi;
  reverse?: boolean;
}

/** Section informasi lokasi (LPTK / SMPN 18) + map interaktif. */
export default function LocationSection({ lokasi, reverse }: LocationSectionProps) {
  return (
    <div className="rounded-[2rem] border border-white/70 bg-white/80 p-5 shadow-card backdrop-blur sm:p-7">
      <div
        className={`grid items-center gap-7 lg:grid-cols-2 ${
          reverse ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        {/* Map */}
        <motion.div
          variants={reverse ? slideInRight : slideInLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <GoogleMapEmbed lokasi={lokasi} hideButton />
        </motion.div>

        {/* Info */}
        <motion.div
          variants={reverse ? slideInLeft : slideInRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col gap-3"
        >
          {lokasi.badge && (
            <Badge tone="pink" withDot>
              {lokasi.badge}
            </Badge>
          )}
          <h3 className="font-display text-2xl font-extrabold leading-tight text-ink sm:text-3xl">
            {lokasi.namaPendek}
          </h3>
          <p className="text-sm font-medium text-blossom-600">{lokasi.peran}</p>

          <div className="mt-1 flex items-center gap-3 rounded-2xl bg-blossom-50 p-3">
            <div className="relative h-12 w-12 shrink-0">
              <Image src={lokasi.logo} alt="" fill className="object-contain" />
            </div>
            <p className="text-xs leading-snug text-ink-soft">
              <span className="font-semibold text-ink">Tersedia di Google Maps:</span>
              <br />
              {lokasi.alamat}
            </p>
          </div>

          <motion.a
            href={lokasi.mapsLinkUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="mt-1 inline-flex w-fit items-center gap-2 rounded-full bg-blossom-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-pill"
          >
            <Icon name="mapPin" size={18} /> Kunjungi Tempat
          </motion.a>
        </motion.div>
      </div>
    </div>
  );
}
