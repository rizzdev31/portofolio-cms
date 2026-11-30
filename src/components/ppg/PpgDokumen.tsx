"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Icon from "@/components/ui/Icon";
import type { DriveDoc } from "@/data/ppg-dokumen";

const BLUE_GRAD = "linear-gradient(135deg,#2563EB 0%,#1D4ED8 55%,#0B2A6B 100%)";

const preview = (id: string) => `https://drive.google.com/file/d/${id}/preview`;
const view = (id: string) => `https://drive.google.com/file/d/${id}/view`;

const extOf = (nama: string) => {
  const m = nama.toLowerCase().match(/\.(pdf|docx?|jpe?g|png)$/);
  return m ? m[1] : "";
};
const isImage = (nama: string) => /jpe?g|png/.test(extOf(nama));

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.05 } } };
const itemVar = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const } },
};

function PreviewCard({
  d,
  ratio,
  label,
  onOpen,
}: {
  d: DriveDoc;
  ratio: string;
  label?: string;
  onOpen: () => void;
}) {
  const ext = extOf(d.nama);
  const img = isImage(d.nama);
  return (
    <motion.div
      variants={itemVar}
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      whileHover={{ y: -5 }}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition-all duration-300 hover:border-[#2563EB]/50 hover:shadow-xl"
    >
      {/* Preview isi berkas (iframe Drive, auto-load) */}
      <div
        className={`relative w-full overflow-hidden ${ratio}`}
        style={{ background: "linear-gradient(135deg,#2563EB,#0B2A6B)" }}
      >
        <span className="absolute inset-0 grid place-items-center text-white/35">
          <Icon name={img ? "camera" : "document"} size={38} />
        </span>
        <iframe
          src={preview(d.id)}
          title={d.nama}
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full border-0 bg-white"
        />
        <span className="pointer-events-none absolute inset-y-0 left-0 z-10 w-2 bg-gradient-to-r from-black/10 to-transparent" />
        {ext && !img && (
          <span className="pointer-events-none absolute right-2 top-2 z-10 rounded-md bg-white/90 px-2 py-0.5 text-[10px] font-extrabold uppercase text-[#2563EB] shadow">
            {ext}
          </span>
        )}
        <span className="pointer-events-none absolute inset-0 z-10 grid place-items-center bg-[#071024]/0 opacity-0 transition-all duration-300 group-hover:bg-[#071024]/35 group-hover:opacity-100">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-2 text-xs font-extrabold text-[#2563EB] shadow">
            <Icon name="external" size={14} /> Buka
          </span>
        </span>
      </div>

      {/* Nama berkas */}
      <div className="flex items-center gap-2.5 p-3.5">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#071661] text-[#FFA800]">
          <Icon name={img ? "camera" : "document"} size={14} />
        </span>
        <span className="min-w-0 flex-1 truncate text-sm font-bold text-[#0B257A]" title={d.nama}>
          {label ?? d.nama}
        </span>
        <Icon
          name="arrowRight"
          size={15}
          className="shrink-0 text-[#2563EB] opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100"
        />
      </div>
    </motion.div>
  );
}

export default function PpgDokumen({
  files,
  dokumentasi,
  filesTitle = "Berkas & Lembar Kerja",
  filesSubtitle,
}: {
  files: DriveDoc[];
  dokumentasi: DriveDoc[];
  filesTitle?: string;
  filesSubtitle?: string;
}) {
  const [active, setActive] = useState<DriveDoc | null>(null);

  return (
    <>
      <div className="flex flex-col gap-14">
        {/* ===== Berkas ===== */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[1.8rem] bg-white/95 p-6 shadow-[0_22px_50px_-26px_rgba(11,42,107,0.5)] sm:p-7"
        >
          <div className="mb-5 flex items-center gap-3">
            <span
              className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-white shadow-pill"
              style={{ background: BLUE_GRAD }}
            >
              <Icon name="document" size={22} />
            </span>
            <div>
              <h2 className="font-display text-lg font-extrabold leading-none text-[#0B257A]">
                {filesTitle}
              </h2>
              <p className="mt-1 text-xs font-semibold text-[#2563EB]">
                {filesSubtitle ?? `${files.length} berkas`}
              </p>
            </div>
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
          >
            {files.map((d) => (
              <PreviewCard key={d.id} d={d} ratio="aspect-[3/4]" onOpen={() => setActive(d)} />
            ))}
          </motion.div>
        </motion.div>

        {/* ===== Dokumentasi (link embed) ===== */}
        {dokumentasi.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[1.8rem] bg-white/95 p-6 shadow-[0_22px_50px_-26px_rgba(11,42,107,0.5)] sm:p-7"
          >
            <div className="mb-5 flex items-center gap-3">
              <span
                className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-white shadow-pill"
                style={{ background: "linear-gradient(135deg,#FFA800,#F97316)" }}
              >
                <Icon name="camera" size={22} />
              </span>
              <div>
                <h2 className="font-display text-lg font-extrabold leading-none text-[#0B257A]">
                  Dokumentasi
                </h2>
                <p className="mt-1 text-xs font-semibold text-[#2563EB]">
                  {dokumentasi.length} foto kegiatan
                </p>
              </div>
            </div>

            <motion.div
              variants={container}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {dokumentasi.map((d, i) => (
                <PreviewCard
                  key={d.id}
                  d={d}
                  ratio="aspect-[4/3]"
                  label={`Dokumentasi ${i + 1}`}
                  onOpen={() => setActive(d)}
                />
              ))}
            </motion.div>
          </motion.div>
        )}
      </div>

      {/* ===== Modal preview ===== */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[100] grid place-items-center bg-[#071024]/85 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ scale: 0.92, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 16 }}
              transition={{ type: "spring", stiffness: 240, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
            >
              <div
                className="flex items-center justify-between gap-3 px-5 py-3 text-white"
                style={{ background: BLUE_GRAD }}
              >
                <p className="truncate font-display font-bold">{active.nama}</p>
                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href={view(active.id)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1.5 text-xs font-bold transition-colors hover:bg-white/30"
                  >
                    <Icon name="external" size={14} /> Tab baru
                  </a>
                  <button
                    type="button"
                    onClick={() => setActive(null)}
                    aria-label="Tutup"
                    className="grid h-8 w-8 place-items-center rounded-full bg-white/20 transition-colors hover:bg-white/30"
                  >
                    <Icon name="close" size={16} />
                  </button>
                </div>
              </div>
              <iframe
                title={active.nama}
                src={preview(active.id)}
                loading="lazy"
                className="h-[72vh] w-full border-0 bg-[#eaf2ff]"
                allow="autoplay"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
