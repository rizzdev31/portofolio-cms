"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import Icon, { type IconName } from "@/components/ui/Icon";

const FRAME = "linear-gradient(135deg,#2563EB 0%,#38BDF8 55%,#FFA800 100%)";

type Dosen = { foto: string; nama: string; peran: string; icon: IconName; dur: number };

const DOSEN: Dosen[] = [
  {
    foto: "/assets/dosen/pembimbing.png",
    nama: "Dra. Agnes Adhani, M.Hum",
    peran: "Dosen Pembimbing",
    icon: "star",
    dur: 5,
  },
  {
    foto: "/assets/dosen/penguji-1.png",
    nama: "Dra. Susana Teopilus, M.Pd",
    peran: "Dosen Penguji 1",
    icon: "pencil",
    dur: 6,
  },
  {
    foto: "/assets/dosen/penguji-2.png",
    nama: "M. G. Retno Palupi, M.Pd",
    peran: "Dosen Penguji 2",
    icon: "pencil",
    dur: 5.5,
  },
];

const container: Variants = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };
const cardVar: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function PpgDosen() {
  return (
    <section className="container-page relative flex flex-col gap-9 py-14 sm:py-16">
      {/* Judul */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="text-center text-white"
      >
        <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] backdrop-blur">
          <Icon name="book" size={14} /> Sidang PPG
        </span>
        <h2 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
          Dosen Pembimbing &amp; Penguji
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-white/85">
          Tim dosen pembimbing dan penguji Seminar PPG Calon Guru 2026.
        </p>
      </motion.div>

      {/* Kartu dosen */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid gap-6 sm:grid-cols-3 sm:gap-7"
      >
        {DOSEN.map((d) => (
          <motion.article
            key={d.nama}
            variants={cardVar}
            whileHover={{ y: -10 }}
            className="group relative flex flex-col items-center gap-4 overflow-hidden rounded-[1.9rem] bg-white p-7 text-center shadow-[0_24px_55px_-26px_rgba(11,42,107,0.6)] transition-shadow duration-300 hover:shadow-[0_30px_65px_-24px_rgba(11,42,107,0.75)]"
          >
            <span className="pointer-events-none absolute inset-x-0 top-0 h-1.5" style={{ background: FRAME }} />

            {/* Foto — bingkai gradient biru, mengambang lembut */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: d.dur, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <div className="rounded-[1.5rem] p-1.5 shadow-lg" style={{ background: FRAME }}>
                <div className="relative aspect-[4/5] w-40 overflow-hidden rounded-[1.2rem] border-2 border-white bg-[#eaf2ff] sm:w-44">
                  <Image
                    src={d.foto}
                    alt={d.nama}
                    fill
                    sizes="200px"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
            </motion.div>

            {/* Peran — pil navy + ikon oranye */}
            <span className="inline-flex items-center gap-2 rounded-full bg-[#071661] px-4 py-1.5 text-xs font-bold text-white shadow-sm">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-[#FFA800] text-[#071661]">
                <Icon name={d.icon} size={11} />
              </span>
              {d.peran}
            </span>

            {/* Nama */}
            <h3 className="font-display text-base font-extrabold leading-snug text-[#0B257A] sm:text-lg">
              {d.nama}
            </h3>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
