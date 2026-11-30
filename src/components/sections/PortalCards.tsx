"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import Icon, { type IconName } from "@/components/ui/Icon";
import Blossom from "@/components/ui/Blossom";
import { content } from "@/data/content";
import { ppl2Siklus } from "@/data/ppl2";

/* ---------- data halaman tiap kotak ---------- */
const ppl1Pages = content.nav.filter((n) => n.href !== "/");

const shortPpl2: Record<string, string> = {
  "Siklus PPLT": "Siklus PPLT",
  "Siklus 1 PPLM": "Siklus 1",
  "Siklus 2 PPLM": "Siklus 2",
  "Siklus 3 PPLM": "Siklus 3",
  "Siklus 4 PPLM": "Siklus 4",
  "Non Mengajar": "Non Mengajar",
};
const ppl2Pages = [
  { label: "Beranda", href: "/ppl2" },
  ...ppl2Siklus.map((s) => ({
    label: shortPpl2[s.label] ?? s.label,
    href: `/ppl2/${s.slug}/${s.halaman[0].slug}`,
  })),
  // Kategori lintas-siklus → arahkan ke Peta Penilaian di beranda (daftar 5 siklus)
  { label: "Analisis Video", href: "/ppl2#panduan-dosen" },
  { label: "Penilaian Guru Pamong", href: "/ppl2#panduan-dosen" },
  { label: "Dokumentasi", href: "/ppl2/non-mengajar/foto" },
];

// Seluruh isi bagian Seminar PPG (halaman internal + folder tugas Drive)
const ppgPages = [
  { label: "Beranda", href: "/ppg" },
  { label: "Berkas Seminar", href: "/ppg/berkas" },
  { label: "Inovasi Pembelajaran", href: "/ppg/inovasi" },
  { label: "Classroom Management", href: "/ppg/cm" },
  { label: "Proyek Kepemimpinan", href: "/ppg/pk" },
  { label: "Pemb. Sosial Emosional", href: "/ppg/pse" },
  { label: "Pemb. Mendalam (PMAL)", href: "/ppg/pmal" },
  { label: "Tugas PPLT", href: "https://drive.google.com/drive/folders/1UcEdYoCe7kFIa_6QD_y5f3WAeFkPCs86" },
  { label: "Tugas PPDP", href: "https://drive.google.com/drive/folders/1FDjGFgTO1frgclcLQpifO2fJhN28Eef1" },
  { label: "Growth Mindset", href: "https://drive.google.com/drive/folders/1GAjU-yTsXThd69rS6YZQ_WTQaTopUwSV" },
  { label: "Tugas PMAD", href: "https://drive.google.com/drive/folders/1bZY7I-QTR51QeZDmsYNxbmq4sIV90Yb3" },
  { label: "Tugas FPPN", href: "https://drive.google.com/drive/folders/1W-M_BPwAk4brjNb8dICwTgNOquYY_k23" },
  { label: "CT UAS", href: "/portofolio-ct-ayuwulansari#uas" },
];

const pillClass =
  "rounded-full bg-white/15 px-3 py-1.5 text-[11.5px] font-semibold backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white/30";

/* ---------- variants ---------- */
const auraVar: Variants = {
  rest: { opacity: 0, scale: 0.75 },
  hover: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
};
const liftVar: Variants = {
  rest: { y: 0 },
  hover: { y: -10, transition: { type: "spring", stiffness: 260, damping: 18 } },
};
const popVar = (i: number): Variants => ({
  rest: { opacity: 0, scale: 0.2, y: 8 },
  hover: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 14, delay: 0.04 * i },
  },
});

/* ---------- dekorasi hover per jenis ---------- */
function Decor({ kind }: { kind: "flower" | "sparkle" | "bubble" }) {
  if (kind === "flower") {
    const spots = [
      { s: 60, cls: "-left-5 -top-5", rot: -18, flip: false },
      { s: 48, cls: "-right-4 top-8", rot: 16, flip: true },
      { s: 54, cls: "-bottom-5 -right-3", rot: -10, flip: true },
      { s: 42, cls: "-bottom-4 left-6", rot: 12, flip: false },
    ];
    return (
      <>
        {spots.map((p, i) => (
          <motion.div
            key={i}
            variants={popVar(i)}
            className={`pointer-events-none absolute z-20 drop-shadow-md ${p.cls}`}
          >
            <Blossom size={p.s} rotate={p.rot} flip={p.flip} />
          </motion.div>
        ))}
      </>
    );
  }
  if (kind === "sparkle") {
    const spots = [
      { cls: "left-5 top-6", size: 22, ic: "sparkles" as IconName },
      { cls: "right-7 top-10", size: 16, ic: "star" as IconName },
      { cls: "right-10 bottom-16", size: 20, ic: "spark" as IconName },
      { cls: "left-8 bottom-10", size: 15, ic: "star" as IconName },
      { cls: "right-20 top-20", size: 13, ic: "sparkles" as IconName },
    ];
    return (
      <>
        {spots.map((p, i) => (
          <motion.span
            key={i}
            variants={popVar(i)}
            className={`pointer-events-none absolute z-20 text-white/90 drop-shadow ${p.cls}`}
          >
            <Icon name={p.ic} size={p.size} />
          </motion.span>
        ))}
      </>
    );
  }
  // bubble
  const spots = [
    { cls: "left-6 bottom-8", s: 26 },
    { cls: "right-8 bottom-16", s: 16 },
    { cls: "left-12 bottom-20", s: 12 },
    { cls: "right-12 top-12", s: 20 },
    { cls: "left-20 top-10", s: 10 },
  ];
  return (
    <>
      {spots.map((p, i) => (
        <motion.span
          key={i}
          variants={popVar(i)}
          className={`pointer-events-none absolute z-20 rounded-full border border-white/60 bg-white/25 backdrop-blur-sm ${p.cls}`}
          style={{ width: p.s, height: p.s }}
        />
      ))}
    </>
  );
}

/* ---------- kartu ---------- */
type Theme = {
  grad: string;
  aura: string;
  kind: "flower" | "sparkle" | "bubble";
  icon: IconName;
  eyebrow: string;
  judul: string;
  desc: string;
};

function Card({
  theme,
  pages,
  comingSoon,
  href,
}: {
  theme: Theme;
  pages?: { label: string; href: string }[];
  comingSoon?: boolean;
  href?: string;
}) {
  return (
    <motion.article
      initial="rest"
      animate="rest"
      whileHover="hover"
      whileFocus="hover"
      className="group relative h-full"
    >
      {/* aura warna di belakang kartu */}
      <motion.span
        aria-hidden
        variants={auraVar}
        className="absolute -inset-3 -z-10 rounded-[2.6rem] blur-2xl"
        style={{ background: theme.aura }}
      />

      <motion.div
        variants={liftVar}
        className="relative flex h-full flex-col gap-4 overflow-hidden rounded-[2rem] p-6 text-white shadow-[0_22px_50px_-20px_rgba(0,0,0,0.45)] sm:p-7"
        style={{ background: theme.grad }}
      >
        {/* sapuan kilau saat hover */}
        <span className="pointer-events-none absolute -left-1/3 top-0 h-full w-1/3 -skew-x-12 bg-white/20 blur-md transition-all duration-700 group-hover:left-[115%]" />
        {/* dekorasi muncul saat hover */}
        <Decor kind={theme.kind} />

        {/* header */}
        <div className="relative flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/20 shadow-inner backdrop-blur">
            <Icon name={theme.icon} size={24} />
          </span>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/75">
              {theme.eyebrow}
            </p>
            <h3 className="font-display text-2xl font-extrabold leading-none drop-shadow sm:text-[1.7rem]">
              {theme.judul}
            </h3>
          </div>
        </div>

        <p className="relative text-sm leading-relaxed text-white/90">{theme.desc}</p>

        {/* isi */}
        {comingSoon ? (
          <div className="relative mt-auto flex flex-1 flex-col items-center justify-center gap-3 py-6">
            <motion.span
              className="grid h-16 w-16 place-items-center rounded-full bg-white/20 backdrop-blur"
              animate={{ scale: [1, 1.12, 1], rotate: [0, 8, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <Icon name="spark" size={30} />
            </motion.span>
            <span className="rounded-full bg-white/90 px-5 py-2 text-sm font-extrabold uppercase tracking-wider text-[#1864AB] shadow-pill">
              Coming Soon
            </span>
            <p className="text-center text-xs text-white/80">Nantikan dokumentasi Seminar PPG</p>
          </div>
        ) : (
          <>
            <div className="relative mt-1 flex flex-wrap gap-2">
              {pages?.map((p) =>
                /^https?:/.test(p.href) ? (
                  <a
                    key={p.label}
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={pillClass}
                  >
                    {p.label}
                  </a>
                ) : (
                  <Link key={p.label} href={p.href} className={pillClass}>
                    {p.label}
                  </Link>
                ),
              )}
            </div>
            {href && (
              <Link
                href={href}
                className="relative mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-white/95 px-5 py-2.5 text-sm font-bold text-[#8E1EA2] shadow-pill transition-transform hover:scale-105"
                style={{ color: theme.kind === "flower" ? "#9D174D" : theme.kind === "bubble" ? "#1864AB" : "#8E1EA2" }}
              >
                Masuk {theme.judul} <Icon name="arrowRight" size={16} />
              </Link>
            )}
          </>
        )}
      </motion.div>
    </motion.article>
  );
}

export default function PortalCards() {
  return (
    <section className="container-page">
      <div className="grid gap-6 md:grid-cols-3">
        <Card
          href="/profil"
          pages={ppl1Pages}
          theme={{
            grad: "linear-gradient(145deg,#F9A8D4 0%,#EC4899 52%,#9D174D 100%)",
            aura: "radial-gradient(circle at 50% 50%,#F9A8D4,transparent 70%)",
            kind: "flower",
            icon: "book",
            eyebrow: "Bagian 1",
            judul: "PPL 1",
            desc: "Praktik Pengalaman Lapangan 1 — seluruh halaman portofolio.",
          }}
        />
        <Card
          href="/ppl2"
          pages={ppl2Pages}
          theme={{
            grad: "linear-gradient(145deg,#C654C3 0%,#8E1EA2 55%,#4A0E55 100%)",
            aura: "radial-gradient(circle at 50% 50%,#C654C3,transparent 70%)",
            kind: "sparkle",
            icon: "slides",
            eyebrow: "Bagian 2",
            judul: "PPL 2",
            desc: "Praktik Pengalaman Lapangan 2 di SMPN 18 Surabaya — beranda & tiap siklus.",
          }}
        />
        <Card
          href="/ppg"
          pages={ppgPages}
          theme={{
            grad: "linear-gradient(145deg,#74C0FC 0%,#4DABF7 52%,#1864AB 100%)",
            aura: "radial-gradient(circle at 50% 50%,#74C0FC,transparent 70%)",
            kind: "bubble",
            icon: "star",
            eyebrow: "Bagian 3",
            judul: "Seminar PPG",
            desc: "Seminar Pendidikan Profesi Guru 2026 — beranda, berkas, inovasi, mata kuliah, tugas & dokumentasi.",
          }}
        />
      </div>
    </section>
  );
}
