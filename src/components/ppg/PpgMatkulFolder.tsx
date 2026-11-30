"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import Icon from "@/components/ui/Icon";
import { DOKUMEN_HALAMAN } from "@/data/ppg-dokumen";

type Aksen = { dark: string; light: string };

// Warna aksen folder (gelap = badan, terang = tutup depan).
const AKSEN: Record<string, Aksen> = {
  cm: { dark: "#1D4ED8", light: "#3B82F6" },
  pk: { dark: "#D97706", light: "#FBBF24" },
  pse: { dark: "#0E7490", light: "#22D3EE" },
  pmal: { dark: "#4338CA", light: "#6366F1" },
  pplt: { dark: "#047857", light: "#10B981" },
  ppdp: { dark: "#BE123C", light: "#FB7185" },
  gm: { dark: "#B45309", light: "#F59E0B" },
  pmad: { dark: "#0369A1", light: "#38BDF8" },
  fppn: { dark: "#A21CAF", light: "#E879F9" },
  ctuas: { dark: "#550080", light: "#9333EA" },
};

type KartuFolder = {
  key: string;
  kode: string;
  judul: string;
  sub: string;
  href: string;
  external: boolean;
  cta: string;
} & Aksen;

const KARTU: KartuFolder[] = [
  // Mata kuliah (halaman internal berisi berkas)
  ...DOKUMEN_HALAMAN.map((h) => ({
    key: h.slug,
    kode: h.kode,
    judul: h.judul,
    sub: `${h.files.length + h.dokumentasi.length} berkas`,
    href: `/ppg/${h.slug}`,
    external: false,
    cta: "Buka folder",
    ...(AKSEN[h.slug] ?? AKSEN.cm),
  })),
  // Folder tugas (Google Drive)
  {
    key: "pplt",
    kode: "PPLT",
    judul: "Tugas PPLT",
    sub: "Folder Google Drive",
    href: "https://drive.google.com/drive/folders/1UcEdYoCe7kFIa_6QD_y5f3WAeFkPCs86",
    external: true,
    cta: "Buka di Drive",
    ...AKSEN.pplt,
  },
  {
    key: "ppdp",
    kode: "PPDP",
    judul: "Tugas PPDP",
    sub: "Folder Google Drive",
    href: "https://drive.google.com/drive/folders/1FDjGFgTO1frgclcLQpifO2fJhN28Eef1",
    external: true,
    cta: "Buka di Drive",
    ...AKSEN.ppdp,
  },
  {
    key: "gm",
    kode: "GM",
    judul: "Tugas Growth Mindset",
    sub: "Folder Google Drive",
    href: "https://drive.google.com/drive/folders/1GAjU-yTsXThd69rS6YZQ_WTQaTopUwSV",
    external: true,
    cta: "Buka di Drive",
    ...AKSEN.gm,
  },
  {
    key: "pmad",
    kode: "PMAD",
    judul: "Tugas PMAD",
    sub: "Folder Google Drive",
    href: "https://drive.google.com/drive/folders/1bZY7I-QTR51QeZDmsYNxbmq4sIV90Yb3",
    external: true,
    cta: "Buka di Drive",
    ...AKSEN.pmad,
  },
  {
    key: "fppn",
    kode: "FPPN",
    judul: "Tugas FPPN",
    sub: "Folder Google Drive",
    href: "https://drive.google.com/drive/folders/1W-M_BPwAk4brjNb8dICwTgNOquYY_k23",
    external: true,
    cta: "Buka di Drive",
    ...AKSEN.fppn,
  },
  {
    key: "ctuas",
    kode: "CT",
    judul: "CT UAS",
    sub: "Halaman Computational Thinking",
    href: "/portofolio-ct-ayuwulansari#uas",
    external: false,
    cta: "Buka halaman",
    ...AKSEN.ctuas,
  },
];

function Folder({ dark, light }: Aksen) {
  return (
    <svg viewBox="0 0 80 64" className="h-16 w-20 drop-shadow-md sm:h-[4.5rem] sm:w-[5.5rem]">
      <path
        d="M6 18c0-3.3 2.7-6 6-6h16.7c1.6 0 3.1.6 4.2 1.8l3.4 3.4c1.1 1.1 2.6 1.8 4.2 1.8H68c3.3 0 6 2.7 6 6v30c0 3.3-2.7 6-6 6H12c-3.3 0-6-2.7-6-6V18z"
        fill={dark}
      />
      <rect x="18" y="15" width="44" height="28" rx="3" fill="#ffffff" />
      <rect x="18" y="15" width="44" height="28" rx="3" fill={light} opacity="0.12" />
      <path d="M6 31h68v17c0 3.3-2.7 6-6 6H12c-3.3 0-6-2.7-6-6V31z" fill={light} />
      <path d="M6 31h68v4H6z" fill="#000" opacity="0.06" />
    </svg>
  );
}

const container: Variants = { hidden: {}, visible: { transition: { staggerChildren: 0.07 } } };
const cardVar: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

function CardInner({ k }: { k: KartuFolder }) {
  return (
    <>
      <div className="flex w-full items-start justify-between">
        <Folder dark={k.dark} light={k.light} />
        <span
          className="rounded-full px-2.5 py-1 text-[11px] font-black text-white"
          style={{ background: k.dark }}
        >
          {k.kode}
        </span>
      </div>

      <div className="flex-1">
        <h3 className="font-display text-base font-extrabold leading-snug text-[#0B257A]">
          {k.judul}
        </h3>
        <p className="mt-1 text-xs font-semibold text-[#2563EB]">{k.sub}</p>
      </div>

      <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-[#2563EB]">
        {k.cta}
        {k.external ? (
          <Icon name="external" size={14} className="transition-transform group-hover:translate-x-0.5" />
        ) : (
          <Icon name="arrowRight" size={15} className="transition-transform group-hover:translate-x-1" />
        )}
      </span>
    </>
  );
}

const cardClass =
  "group flex h-full flex-col items-start gap-4 rounded-[1.6rem] bg-white p-5 shadow-[0_18px_42px_-22px_rgba(11,42,107,0.55)] transition-shadow duration-300 hover:shadow-[0_26px_55px_-20px_rgba(11,42,107,0.7)]";

export default function PpgMatkulFolder() {
  return (
    <section className="relative py-16 sm:py-20">
      <div className="container-page relative flex flex-col gap-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center text-white"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] backdrop-blur">
            <Icon name="book" size={14} /> Arsip Mata Kuliah
          </span>
          <h2 className="mt-3 font-display text-2xl font-extrabold sm:text-3xl">
            Dokumen per Mata Kuliah
          </h2>
          <p className="mx-auto mt-1 max-w-xl text-sm text-white/80">
            Pilih folder untuk membuka kumpulan berkas tiap mata kuliah Seminar PPG.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4"
        >
          {KARTU.map((k) => (
            <motion.div key={k.key} variants={cardVar} whileHover={{ y: -8 }}>
              {k.external ? (
                <a href={k.href} target="_blank" rel="noopener noreferrer" className={cardClass}>
                  <CardInner k={k} />
                </a>
              ) : (
                <Link href={k.href} className={cardClass}>
                  <CardInner k={k} />
                </Link>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
