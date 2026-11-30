"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import Icon, { type IconName } from "@/components/ui/Icon";

const GRAD = "linear-gradient(135deg,#8E1EA2 0%,#C654C3 100%)";

const artefak = (s: string) => `/ppl2/${s}/artefak`;
const analisis = (s: string) => `/ppl2/${s}/analisis`;
const penilaian = (s: string) => `/ppl2/${s}/penilaian`;

const SIKLUS = [
  { label: "PPLT", slug: "pplt" },
  { label: "Siklus 1", slug: "pplm-1" },
  { label: "Siklus 2", slug: "pplm-2" },
  { label: "Siklus 3", slug: "pplm-3" },
  { label: "Siklus 4", slug: "pplm-4" },
];

// Kotak 1 (LK.3) — tiap kategori ber-link ke halaman siklus masing-masing
const kotak1 = [
  { nama: "Modul RPP", to: artefak },
  { nama: "Hasil Karya", to: artefak },
  { nama: "Video", to: analisis },
  { nama: "Penilaian Guru Pamong", to: analisis },
];

// Rincian per siklus (dipakai UTS = Siklus 1, UAS = Siklus 2–4)
const rincianSiklus = (slug: string) => [
  { kat: "Artefak", href: artefak(slug), items: ["Modul", "PPT", "Hasil Karya"] },
  { kat: "Analisis", href: analisis(slug), items: ["Video Pembelajaran", "Analisis Video"] },
  { kat: "Penilaian", href: penilaian(slug), items: ["Guru Pamong"] },
];

const uasSiklus = [
  { label: "Siklus 2", slug: "pplm-2" },
  { label: "Siklus 3", slug: "pplm-3" },
  { label: "Siklus 4", slug: "pplm-4" },
];

const kotak4 = [{ label: "Analisis Kegiatan Non Mengajar", href: analisis("non-mengajar") }];

const cardVar: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

function Row({ label, href }: { label: string; href: string }) {
  return (
    <Link
      href={href}
      className="flex items-center justify-between gap-3 rounded-xl bg-[#ED96D7]/12 px-4 py-2.5 text-sm font-semibold text-[#2a0033] transition-colors hover:bg-[#ED96D7]/25 hover:text-[#8E1EA2]"
    >
      <span className="min-w-0">{label}</span>
      <Icon name="arrowRight" size={16} className="shrink-0 opacity-60" />
    </Link>
  );
}

function SiklusBlock({ slug, label }: { slug: string; label?: string }) {
  return (
    <div className="flex flex-col gap-2.5">
      {label && (
        <p className="font-display text-sm font-extrabold text-[#8E1EA2]">{label}</p>
      )}
      {rincianSiklus(slug).map((g) => (
        <div key={g.kat} className="flex flex-col gap-1.5">
          <p className="text-[11px] font-bold uppercase tracking-wide text-[#8E1EA2]/70">
            {g.kat}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {g.items.map((it) => (
              <Link
                key={it}
                href={g.href}
                className="inline-flex items-center gap-1 rounded-lg bg-[#ED96D7]/15 px-2.5 py-1 text-xs font-semibold text-[#2a0033] transition-colors hover:bg-[#8E1EA2] hover:text-white"
              >
                {it}
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function Card({
  kode,
  judul,
  icon,
  children,
}: {
  kode: string;
  judul: string;
  icon: IconName;
  children: React.ReactNode;
}) {
  return (
    <motion.article
      variants={cardVar}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col gap-4 overflow-hidden rounded-[2rem] border border-[#ED96D7]/40 bg-white p-6 shadow-lg"
    >
      <span className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-[#ED96D7]/15 transition-transform duration-300 group-hover:scale-150" />
      <div className="relative flex items-center gap-3">
        <span
          className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-white shadow-pill transition-transform duration-300 group-hover:scale-105"
          style={{ background: GRAD }}
        >
          <Icon name={icon} size={24} />
        </span>
        <div>
          <h3 className="font-display text-2xl font-extrabold leading-tight text-[#8E1EA2]">{kode}</h3>
          <p className="mt-0.5 text-xs font-semibold text-[#C654C3]">{judul}</p>
        </div>
      </div>
      <div className="relative">{children}</div>
    </motion.article>
  );
}

/** Panduan Dosen PPL 2 — peta penilaian berisi link ke halaman tiap siklus. */
export default function Ppl2PanduanDosen() {
  // Loncat ke section ini jika dibuka via /ppl2#panduan-dosen (hash andal)
  useEffect(() => {
    if (window.location.hash !== "#panduan-dosen") return;
    const el = document.getElementById("panduan-dosen");
    const t = setTimeout(() => el?.scrollIntoView({ behavior: "smooth", block: "start" }), 350);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="panduan-dosen" className="flex scroll-mt-28 flex-col gap-7">
      <div className="text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#ED96D7]/20 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#8E1EA2]">
          <Icon name="sparkles" size={14} /> Panduan Dosen
        </span>
        <h2 className="mt-3 font-display text-3xl font-extrabold text-[#2a0033]">
          Peta <span className="text-[#C654C3]">Penilaian</span> PPL 2
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-black/60">
          Panduan cepat untuk dosen — klik untuk membuka halaman penilaian tiap siklus.
        </p>
      </div>

      <motion.div
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid items-start gap-6 md:grid-cols-2 xl:grid-cols-4"
      >
        {/* Kotak 1 — LK.3 (semua siklus per kategori) */}
        <Card kode="LK.3" judul="Lembar Kerja 3 — Semua Siklus" icon="document">
          <div className="flex flex-col gap-3">
            {kotak1.map((cat) => (
              <div key={cat.nama} className="flex flex-col gap-1.5">
                <p className="text-[11px] font-bold uppercase tracking-wide text-[#8E1EA2]/70">
                  {cat.nama}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {SIKLUS.map((s) => (
                    <Link
                      key={s.slug}
                      href={cat.to(s.slug)}
                      className="rounded-lg bg-[#ED96D7]/15 px-2.5 py-1 text-xs font-semibold text-[#2a0033] transition-colors hover:bg-[#8E1EA2] hover:text-white"
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Kotak 2 — UTS (Siklus 1) */}
        <Card kode="UTS" judul="Ujian Tengah Semester — Siklus 1" icon="pencil">
          <SiklusBlock slug="pplm-1" />
        </Card>

        {/* Kotak 3 — UAS (Siklus 2–4) */}
        <Card kode="UAS" judul="Ujian Akhir Semester — Siklus 2–4" icon="star">
          <div className="flex flex-col gap-4">
            {uasSiklus.map((s, i) => (
              <div
                key={s.slug}
                className={i > 0 ? "border-t border-[#ED96D7]/30 pt-4" : ""}
              >
                <SiklusBlock slug={s.slug} label={s.label} />
              </div>
            ))}
          </div>
        </Card>

        {/* Kotak 4 — Non Mengajar */}
        <Card kode="Non Mengajar" judul="Kegiatan di Luar Pembelajaran" icon="hands">
          <ul className="flex flex-col gap-2">
            {kotak4.map((r) => (
              <li key={r.href}>
                <Row {...r} />
              </li>
            ))}
          </ul>
        </Card>
      </motion.div>
    </section>
  );
}
