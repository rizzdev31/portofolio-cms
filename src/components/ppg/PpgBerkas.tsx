"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Icon from "@/components/ui/Icon";

const BLUE_GRAD = "linear-gradient(135deg,#2563EB 0%,#1D4ED8 55%,#0B2A6B 100%)";

type Berkas = { nama: string; id: string };
type Grup = { kode: string; judul: string; files: Berkas[] };

const GRUP: Grup[] = [
  {
    kode: "AA",
    judul: "Asesmen Awal",
    files: [
      { nama: "Pre Test", id: "19MAYLUxcJVK1EWLZHZcKSTOMVopwt0Yg" },
    ],
  },
  {
    kode: "LK 1",
    judul: "Lembar Kerja 1",
    files: [{ nama: "Lembar Kerja 1", id: "1zj4DlBaDj30Mx5tkr8OqZjm1Fc0yVpg5" }],
  },
  {
    kode: "LK 2",
    judul: "Lembar Kerja 2",
    files: [
      { nama: "Growth Mindset", id: "1exLJPEySWgTfEZbYdzLD0JFM97C0tv5X" },
      { nama: "Computational Thinking", id: "1IMT_WSxfb9iHIxnWJ5SiJfzjCA6_Depp" },
      { nama: "PPLT", id: "1TE3ycpfXBNxASJO4dJS6kvA5YPjKF2N1" },
      { nama: "PMAD", id: "1NvU2SWgvW4bfaOQ1LlZN5WwMaymgEG15" },
      { nama: "PPDP", id: "1Q0GYXf4FhzhevGMfZWpaOE4GqCC0iFyx" },
      { nama: "FPPN", id: "1O8wF1rMqoJLw7tOAiIzSEkOPbgJvagxe" },
      { nama: "CM", id: "1qmZiPopoI7QzcjN3Cll4eDQMiP8b5HAn" },
      { nama: "PMAL", id: "18nAMHGUbh38IUV0xCF2UuVPSRODq6vMv" },
      { nama: "PPL", id: "18s-eLekS1cww0TSolC11wSMrQseSxI6d" },
      { nama: "PSE", id: "1aC0LSmVvIHMvrxf0jBclCZNuC9KgNcIu" },
      { nama: "PK", id: "1J5lobe8a2Wu6Wk_LV23AYUXGA_fityOV" },
    ],
  },
  {
    kode: "LK 3",
    judul: "Lembar Kerja 3",
    files: [{ nama: "Refleksi Seminar", id: "1rYJjRFdIdczrdsplmORzTgZQwxDOW92m" }],
  },
  {
    kode: "LK 4",
    judul: "Lembar Kerja 4",
    files: [
      { nama: "Desain Inovasi", id: "11wPUtH3dPCc5M037mHkw3admFpYw8gFz" },
      { nama: "Modul", id: "17acs1gD-unM-EiN_jKcdDcf5h1SpW5cI" },
      { nama: "Link Portofolio Canva", id: "15_GwHnYE2YSLUtDtziCVZNzY7Xkntyzf" },
    ],
  },
];

const preview = (id: string) => `https://drive.google.com/file/d/${id}/preview`;
const view = (id: string) => `https://drive.google.com/file/d/${id}/view`;

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };
const itemVar = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const } },
};

function FileCard({
  f,
  ratio,
  onOpen,
}: {
  f: Berkas;
  ratio: string;
  onOpen: () => void;
}) {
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
      {/* Preview isi file (iframe Drive, auto-load) */}
      <div
        className={`relative w-full overflow-hidden ${ratio}`}
        style={{ background: "linear-gradient(135deg,#2563EB,#0B2A6B)" }}
      >
        <span className="absolute inset-0 grid place-items-center text-white/35">
          <Icon name="document" size={40} />
        </span>
        <iframe
          src={preview(f.id)}
          title={f.nama}
          loading="lazy"
          className="pointer-events-none absolute inset-0 h-full w-full border-0 bg-white"
        />
        {/* jahitan kiri biar terasa seperti dokumen */}
        <span className="pointer-events-none absolute inset-y-0 left-0 z-10 w-2 bg-gradient-to-r from-black/10 to-transparent" />
        {/* overlay buka saat hover */}
        <span className="pointer-events-none absolute inset-0 z-10 grid place-items-center bg-[#071024]/0 opacity-0 transition-all duration-300 group-hover:bg-[#071024]/35 group-hover:opacity-100">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-2 text-xs font-extrabold text-[#2563EB] shadow">
            <Icon name="external" size={14} /> Buka
          </span>
        </span>
      </div>

      {/* Nama berkas */}
      <div className="flex items-center gap-2.5 p-3.5">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#071661] text-[#FFA800]">
          <Icon name="document" size={14} />
        </span>
        <span className="min-w-0 flex-1 truncate text-sm font-bold text-[#0B257A]">
          {f.nama}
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

export default function PpgBerkas() {
  const [active, setActive] = useState<Berkas | null>(null);

  return (
    <>
      <div className="flex flex-col gap-6">
        {GRUP.map((g) => {
          const tunggal = g.files.length === 1;
          return (
            <motion.div
              key={g.kode}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-[1.8rem] bg-white/95 p-6 shadow-[0_22px_50px_-26px_rgba(11,42,107,0.5)] sm:p-7"
            >
              {/* header grup */}
              <div className="mb-5 flex items-center gap-3">
                <span
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl font-display text-sm font-black text-white shadow-pill"
                  style={{ background: BLUE_GRAD }}
                >
                  {g.kode}
                </span>
                <div>
                  <h3 className="font-display text-lg font-extrabold leading-none text-[#0B257A]">
                    {g.judul}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#2563EB]">{g.files.length} berkas</p>
                </div>
              </div>

              {/* berkas — kartu preview, ukuran variatif per LK */}
              <motion.div
                variants={container}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                className={
                  tunggal
                    ? "max-w-md"
                    : "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
                }
              >
                {g.files.map((f) => (
                  <FileCard
                    key={f.id}
                    f={f}
                    ratio={tunggal ? "aspect-video" : "aspect-[3/4]"}
                    onOpen={() => setActive(f)}
                  />
                ))}
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* modal preview */}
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
