"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Icon from "@/components/ui/Icon";

const QUERY = "SMP Negeri 18 Surabaya";
const embedMapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(QUERY)}&z=16&output=embed`;
const mapsLinkUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(QUERY)}`;

const GRAD = "linear-gradient(135deg,#8E1EA2 0%,#C654C3 100%)";

/** Lokasi PPL — meniru design utama (map interaktif + info), tema ungu PPL 2. */
export default function Ppl2Lokasi({ nama, alamat }: { nama: string; alamat: string }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="rounded-[2rem] border border-[#ED96D7]/40 bg-white/90 p-5 shadow-card backdrop-blur sm:p-7">
      <div className="grid items-center gap-7 lg:grid-cols-2">
        {/* Map */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative aspect-video w-full overflow-hidden rounded-3xl border-[5px] border-white shadow-[0_18px_44px_-20px_rgba(142,30,162,0.6)]"
        >
          {!loaded && (
            <div className="absolute inset-0 z-10 grid place-items-center bg-gradient-to-br from-[#faf5ff] to-[#ED96D7]/30 text-[#8E1EA2]">
              <span className="flex items-center gap-2 text-sm font-medium">
                <Icon name="mapPin" size={18} /> Memuat peta…
              </span>
            </div>
          )}
          <iframe
            title={`Peta lokasi ${nama}`}
            src={embedMapUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            onLoad={() => setLoaded(true)}
            className="h-full w-full border-0"
            allowFullScreen
          />
        </motion.div>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-3"
        >
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#ED96D7]/20 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#8E1EA2]">
            <span className="h-2 w-2 rounded-full bg-[#8E1EA2]" /> Lokasi PPL
          </span>
          <h3 className="font-display text-2xl font-extrabold leading-tight text-[#2a0033] sm:text-3xl">
            {nama}
          </h3>
          <p className="text-sm font-semibold text-[#C654C3]">Tempat PPL 2 — PPG Calon Guru 2026</p>

          <div className="mt-1 flex items-start gap-3 rounded-2xl bg-[#faf5ff] p-3">
            <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white" style={{ background: GRAD }}>
              <Icon name="mapPin" size={18} />
            </span>
            <p className="text-xs leading-snug text-black/70">
              <span className="font-semibold text-black">Tersedia di Google Maps:</span>
              <br />
              {alamat}
            </p>
          </div>

          <motion.a
            href={mapsLinkUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="mt-1 inline-flex w-fit items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-pill"
            style={{ background: GRAD }}
          >
            <Icon name="mapPin" size={18} /> Kunjungi Tempat
          </motion.a>
        </motion.div>
      </div>
    </div>
  );
}
