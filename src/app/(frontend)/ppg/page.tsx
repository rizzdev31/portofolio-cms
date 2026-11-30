"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import Icon from "@/components/ui/Icon";
import PpgDosen from "@/components/ppg/PpgDosen";
import PpgPresentasi from "@/components/ppg/PpgPresentasi";
import PpgMatkulFolder from "@/components/ppg/PpgMatkulFolder";
import PpgShowcase from "@/components/ppg/PpgShowcase";
import { ppgBeranda } from "@/data/ppg";

// Satu gradasi untuk seluruh halaman (cyan → biru → navy, mengalir rapi)
const PAGE_GRAD = "linear-gradient(180deg,#1BB2F7 0%,#2C92F0 22%,#2563EB 48%,#1E40AF 74%,#0B2A6B 100%)";
const BLUE_GRAD = "linear-gradient(135deg,#1CB5F5 0%,#2563EB 55%,#0B2A6B 100%)";

// Watermark "PPG" (SVG) transparansi rendah untuk latar seluruh halaman.
const PPG_PATTERN = `url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='320'%20height='160'%3E%3Ctext%20x='6'%20y='124'%20font-family='Arial'%20font-size='96'%20font-weight='900'%20letter-spacing='-5'%20fill='%23ffffff'%20fill-opacity='0.05'%3EPPG%3C/text%3E%3C/svg%3E")`;
const PPG_PATTERN_SM = `url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='220'%20height='120'%3E%3Ctext%20x='4'%20y='92'%20font-family='Arial'%20font-size='68'%20font-weight='900'%20letter-spacing='-3'%20fill='%23ffffff'%20fill-opacity='0.04'%3EPPG%3C/text%3E%3C/svg%3E")`;

const dewanPenguji = [
  { foto: "/assets/dosen/pembimbing.png", nama: "Dra. Agnes Adhani, M.Hum", peran: "Pembimbing" },
  { foto: "/assets/dosen/penguji-1.png", nama: "Dra. Susana Teopilus, M.Pd", peran: "Penguji 1" },
  { foto: "/assets/dosen/penguji-2.png", nama: "M. G. Retno Palupi, M.Pd", peran: "Penguji 2" },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};
const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

/** Blob biru mengambang — bikin latar terasa hidup. */
function Blobs() {
  return (
    <>
      <motion.span
        className="pointer-events-none absolute -left-10 top-10 h-52 w-52 rounded-full bg-white/15 blur-3xl"
        animate={{ y: [0, 24, 0], x: [0, 14, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        className="pointer-events-none absolute -right-8 bottom-6 h-64 w-64 rounded-full bg-white/10 blur-3xl"
        animate={{ y: [0, -26, 0], x: [0, -12, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
    </>
  );
}

const b = ppgBeranda;

export default function PpgBeranda() {
  return (
    <div className="relative overflow-hidden" style={{ background: PAGE_GRAD }}>
      {/* Latar animasi — watermark PPG (dua lapis parallax) + kilau warna */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ backgroundImage: PPG_PATTERN, backgroundSize: "320px 160px", animation: "ppgDrift 45s linear infinite" }}
        />
        <div
          className="absolute inset-0"
          style={{ backgroundImage: PPG_PATTERN_SM, backgroundSize: "220px 120px", animation: "ppgDrift2 65s linear infinite" }}
        />

        {/* kilau berwarna yang bergerak pelan */}
        <motion.div
          animate={{ x: ["-10%", "10%", "-10%"], y: ["-6%", "6%", "-6%"] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/4 top-16 h-[34rem] w-[34rem] rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle,rgba(56,189,248,0.22) 0%,transparent 65%)" }}
        />
        <motion.div
          animate={{ x: ["8%", "-8%", "8%"], y: ["4%", "-6%", "4%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[-6%] top-1/3 h-[30rem] w-[30rem] rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle,rgba(255,168,0,0.18) 0%,transparent 65%)" }}
        />
        <span
          className="absolute bottom-16 left-[-8%] h-[28rem] w-[28rem] rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle,rgba(99,102,241,0.2) 0%,transparent 65%)" }}
        />
      </div>

      {/* ===== Section 1 Logo + Section 2 Hero (latar ikut gradasi halaman) ===== */}
      <div className="relative overflow-hidden">
        <Blobs />

        {/* ============ SECTION 1 — LOGO (lepas, lebih hidup) ============ */}
        <section className="container-page relative pt-28 sm:pt-32">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-fit"
          >
            <span className="pointer-events-none absolute -inset-x-6 -inset-y-4 -z-10 rounded-[2rem] bg-white/15 blur-2xl" />
            <Image
              src="/assets/ppg/logo-atas.png"
              alt="PPG Calon Guru · Universitas Katolik Widya Mandala Surabaya"
              width={1700}
              height={270}
              priority
              className="h-16 w-auto max-w-full object-contain drop-shadow-lg sm:h-20 lg:h-[6.5rem]"
            />
          </motion.div>
        </section>

        {/* ============ SECTION 2 — HERO (editorial) ============ */}
        <section className="container-page relative pb-16 pt-9 sm:pb-20">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="relative overflow-hidden rounded-[2.75rem] bg-white p-7 shadow-[0_34px_80px_-30px_rgba(11,42,107,0.6)] sm:p-12"
          >
            {/* ---- dekorasi organik ---- */}
            <span
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-25"
              style={{ background: "radial-gradient(circle,#38BDF8 0%,transparent 70%)" }}
            />
            <span
              className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full opacity-[0.12]"
              style={{ background: "radial-gradient(circle,#2563EB 0%,transparent 70%)" }}
            />
            <span className="pointer-events-none absolute right-[42%] top-9 h-3 w-3 rounded-full bg-[#FFA800]/70" />
            <span className="pointer-events-none absolute left-[46%] top-16 hidden h-2 w-2 rounded-full bg-[#38BDF8]/70 sm:block" />
            <span className="pointer-events-none absolute right-10 bottom-24 h-2.5 w-2.5 rounded-full bg-[#2563EB]/40" />
            <span className="pointer-events-none absolute -right-8 bottom-2 select-none font-display text-[8rem] font-black uppercase leading-none tracking-tighter text-[#2563EB]/[0.06] sm:text-[13rem]">
              PPG
            </span>

            <div className="relative grid items-center gap-9 lg:grid-cols-[1.28fr_0.82fr] lg:gap-10">
              {/* Kiri */}
              <div className="space-y-6">
                <motion.div
                  variants={fadeUp}
                  className="inline-flex -rotate-1 items-center gap-2 rounded-full border border-[#2563EB]/25 bg-gradient-to-r from-[#2563EB]/10 to-[#38BDF8]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#0B257A] shadow-sm"
                >
                  <motion.span
                    animate={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <Icon name="sparkles" size={14} className="text-[#2563EB]" />
                  </motion.span>
                  {b.hero.subjudul}
                </motion.div>

                {/* JUDUL editorial — SEMINAR / PENDIDIKAN PROFESI GURU + sapuan oranye */}
                <motion.h1
                  variants={fadeUp}
                  className="font-display font-black uppercase leading-[0.82] tracking-tight text-[#0B257A]"
                >
                  <span className="block text-[3.4rem] sm:text-7xl xl:text-[5.75rem]">Seminar</span>
                  <span className="relative mt-3 inline-block sm:mt-4">
                    <span className="block bg-gradient-to-br from-[#2563EB] via-[#38BDF8] to-[#1D4ED8] bg-clip-text pr-1 text-[1.85rem] leading-[0.98] text-transparent sm:text-[2.9rem] xl:text-[3.5rem]">
                      <span className="block">Pendidikan</span>
                      <span className="block">Profesi Guru</span>
                    </span>
                    <motion.span
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute -bottom-1.5 left-1 h-2 w-[64%] origin-left -rotate-1 rounded-full bg-[#FFA800]/85 sm:h-2.5"
                    />
                  </span>
                </motion.h1>

                {/* Mahasiswa — luwes, bukan kotak */}
                <motion.div variants={fadeUp} className="space-y-0.5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">
                    Oleh Mahasiswa
                  </p>
                  <p className="font-display text-xl font-extrabold text-[#0B257A] sm:text-2xl">
                    {b.hero.mahasiswi}
                  </p>
                  <p className="text-sm font-semibold text-[#2563EB]">
                    NIM {b.hero.nim} <span className="text-slate-300">·</span> {b.hero.prodi}
                  </p>
                </motion.div>
              </div>

              {/* Kanan — video miring (lebih dinamis) */}
              <motion.div
                variants={fadeUp}
                className="relative mx-auto flex-shrink-0 lg:mx-0 lg:ml-auto"
              >
                <span className="pointer-events-none absolute -left-4 -top-4 grid h-11 w-11 rotate-6 place-items-center rounded-2xl bg-[#FFA800] text-white shadow-lg">
                  <Icon name="play" size={18} className="ml-0.5" />
                </span>
                <motion.div
                  animate={{ y: [0, -10, 0], rotate: [3, 1, 3] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  whileHover={{ scale: 1.04, rotate: 0 }}
                  className="relative rounded-[1.5rem] bg-gradient-to-tr from-[#2563EB] via-[#38BDF8] to-[#FFA800] p-1.5 shadow-2xl"
                >
                  <div className="h-72 w-56 overflow-hidden rounded-[1.2rem] border-2 border-white bg-slate-900 sm:h-80 sm:w-64">
                    <video
                      src="/assets/ppg/vid-hero1.mp4"
                      poster="/assets/ppg/hero-poster.png"
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="h-full w-full object-cover"
                    />
                  </div>
                </motion.div>
              </motion.div>
            </div>

            {/* ---- Dewan Penguji (strip avatar, luwes) ---- */}
            <motion.div
              variants={fadeUp}
              className="relative mt-9 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-slate-100 pt-6"
            >
              <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
                <Icon name="star" size={13} className="text-[#FFA800]" /> Dewan Penguji
              </span>
              {dewanPenguji.map((d) => (
                <motion.div
                  key={d.nama}
                  whileHover={{ y: -3 }}
                  className="flex items-center gap-2.5"
                >
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-2xl border-2 border-white shadow-md ring-1 ring-[#2563EB]/15">
                    <Image src={d.foto} alt={d.nama} fill sizes="48px" className="object-cover object-top" />
                  </div>
                  <div className="leading-tight">
                    <p className="text-xs font-extrabold text-[#0B257A]">{d.nama}</p>
                    <p className="text-[10px] font-bold uppercase tracking-wide text-[#2563EB]">
                      {d.peran}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>
      </div>

      {/* ============ DOSEN PEMBIMBING & PENGUJI (section besar) ============ */}
      <PpgDosen />

      {/* ============ IDENTIFIKASI DIRI (teks + 2 foto, responsif, tanpa box) ============ */}
      <section className="relative overflow-hidden py-16 sm:py-24">
        {/* dekor latar */}
        <span className="pointer-events-none absolute -left-24 top-8 h-72 w-72 rounded-full bg-white/[0.06] blur-3xl" />
        <span className="pointer-events-none absolute -right-10 bottom-0 h-80 w-80 rounded-full bg-[#1957ff]/30 blur-3xl" />

        <div className="container-page relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Teks */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="relative"
          >
            <span className="inline-flex items-center overflow-hidden rounded-xl shadow-lg">
              <span className="grid h-10 w-10 place-items-center bg-[#FFA800] text-slate-900">
                <Icon name="mirror" size={18} />
              </span>
              <span className="bg-[#1957ff] px-6 py-2.5 font-display text-sm font-extrabold tracking-wide text-white">
                {b.identifikasi.judul}
              </span>
            </span>

            {/* Kutipan dalam kartu kaca + aksen emas */}
            <div className="relative mt-7">
              <span className="pointer-events-none absolute -left-1 -top-9 select-none font-display text-[6.5rem] leading-none text-white/15">
                &ldquo;
              </span>
              <div className="relative overflow-hidden rounded-[1.7rem] border border-white/15 bg-white/10 p-6 backdrop-blur-md sm:p-7">
                <span className="absolute left-0 top-6 h-[calc(100%-3rem)] w-1.5 rounded-full bg-gradient-to-b from-[#FFD66B] to-[#FFA800]" />
                <p className="pl-4 text-justify text-[15px] leading-[1.95] text-white/90 md:text-base">
                  <span className="font-bold text-white">Saya Ayu,</span>{" "}
                  {b.identifikasi.teks.replace(/^Saya Ayu,\s*/, "")}
                </p>
              </div>
            </div>

            {/* Tanda tangan + sifat */}
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <div>
                <p className="font-display text-xl font-extrabold leading-none text-white">
                  Ayu Wulansari, S.Pd
                </p>
                <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-[#FFD66B]">
                  Mahasiswa PPG &middot; Bahasa Indonesia
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Belajar", "Berbagi", "Menginspirasi"].map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-white backdrop-blur"
                  >
                    <Icon name="spark" size={12} className="text-[#FFD66B]" />
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Dua foto — komposisi berjenjang + bingkai emas */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="relative mx-auto w-full max-w-md"
          >
            <span className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[112%] w-[112%] -translate-x-1/2 -translate-y-1/2 rounded-[2.75rem] bg-gradient-to-br from-white/15 via-white/5 to-transparent" />
            <motion.span
              animate={{ rotate: [6, -6, 6] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -right-1 -top-3 z-10 grid h-12 w-12 place-items-center rounded-2xl bg-[#FFA800] text-slate-900 shadow-lg"
            >
              <Icon name="sparkles" size={20} />
            </motion.span>

            <div className="flex items-end justify-center gap-4 sm:gap-5">
              {[
                { src: "/assets/ppg/doc-2.png", alt: "Ayu Wulansari — wisuda", tilt: "-rotate-3", dur: 5, off: "-translate-y-3 sm:-translate-y-6" },
                { src: "/assets/ppg/doc-1.png", alt: "Ayu Wulansari — kebaya merah", tilt: "rotate-3", dur: 6, off: "translate-y-3 sm:translate-y-6" },
              ].map((f) => (
                <motion.div
                  key={f.src}
                  animate={{ y: [0, -9, 0] }}
                  transition={{ duration: f.dur, repeat: Infinity, ease: "easeInOut" }}
                  className={`w-1/2 ${f.off}`}
                >
                  <div
                    className={`group relative rounded-[1.4rem] bg-gradient-to-br from-[#FFD66B] to-[#FFA800] p-[3px] shadow-2xl transition-transform duration-300 hover:rotate-0 ${f.tilt}`}
                  >
                    <div className="overflow-hidden rounded-[1.2rem] border-2 border-white bg-white">
                      <div className="relative aspect-[3/4]">
                        <Image src={f.src} alt={f.alt} fill sizes="(max-width:640px) 45vw, 200px" className="object-cover" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 flex justify-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#1957ff] shadow-lg">
                <Icon name="star" size={13} className="fill-[#FFA800] text-[#FFA800]" /> Seminar PPG 2026
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============ ALUR PEMBAHASAN ============ */}
      <section className="relative overflow-hidden py-16 sm:py-20">
        <div className="container-page grid items-center gap-8 lg:grid-cols-2">
          {/* Foto grup SMPN 18 */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ rotate: -1.5, scale: 1.01 }}
            className="rounded-[1.8rem] bg-white p-3 shadow-card"
          >
            <div className="relative h-72 w-full overflow-hidden rounded-2xl sm:h-80 lg:h-[26rem]">
              <Image
                src={b.alur.foto}
                alt="Tim PPL dan Guru Pamong di depan papan SMP Negeri 18 Surabaya"
                fill
                sizes="(max-width:1024px) 100vw, 560px"
                className="object-cover object-top"
              />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>
          </motion.div>
          </motion.div>

          {/* Heading + daftar tombol agenda */}
          <div className="space-y-5">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-white"
            >
              <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                {b.alur.judul}
              </h2>
              <p className="text-sm font-medium text-blue-100">{b.alur.subjudul}</p>
            </motion.div>

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="space-y-3"
            >
              {b.alur.items.map((label, i) => (
                <motion.button
                  key={i}
                  type="button"
                  variants={fadeUp}
                  whileHover={{ y: -3, scale: 1.015 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex w-full items-center gap-4 rounded-xl bg-white px-5 py-3.5 text-left shadow-md transition-colors hover:bg-slate-50"
                >
                  <span
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-sm font-black text-white"
                    style={{ background: BLUE_GRAD }}
                  >
                    {i + 1}
                  </span>
                  <span className="font-display text-sm font-extrabold uppercase tracking-wide text-slate-900">
                    {label}
                  </span>
                </motion.button>
              ))}
            </motion.div>

            {/* Tombol Play → presentasi PPT Canva full screen */}
            <PpgPresentasi />
          </div>
        </div>
      </section>

      {/* ============ FOLDER MATA KULIAH ============ */}
      <PpgMatkulFolder />

      {/* ============ DOKUMENTASI ============ */}
      <section className="relative overflow-hidden py-16 sm:py-20">
        <Blobs />
        <div className="container-page relative flex flex-col gap-8">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center text-white">
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">{b.dokumentasi.judul}</h2>
            <p className="mt-1 text-sm text-white/80">{b.dokumentasi.subjudul}</p>
          </motion.div>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
            {b.dokumentasi.fotos.map((f, i) => (
              <motion.figure
                key={i}
                variants={fadeUp}
                whileHover={{ y: -8, rotate: i % 2 ? 2 : -2 }}
                className="group relative overflow-hidden rounded-2xl bg-white p-2 shadow-lg"
              >
                <div className="relative h-44 overflow-hidden rounded-xl sm:h-52">
                  <Image src={f.src} alt={f.judul} fill sizes="(max-width:768px) 45vw, 280px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <span className="absolute bottom-4 left-4 rounded-md bg-[#0D5BFF] px-3 py-1 text-[11px] font-bold text-white shadow-md">
                  {f.judul}
                </span>
              </motion.figure>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============ INOVASI PEMBELAJARAN ============ */}
      <section className="relative overflow-hidden py-16 sm:py-20">
        <Blobs />
        <div className="container-page relative grid items-center gap-8 lg:grid-cols-2">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="text-white">
            <h2 className="font-display text-3xl font-extrabold uppercase leading-tight sm:text-5xl">
              Inovasi<br />Pembelajaran
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/85">{b.inovasi.teks}</p>
            <span className="mt-6 inline-flex cursor-default items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#2563EB] shadow-pill">
              {b.inovasi.cta} <Icon name="arrowRight" size={16} />
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 6 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-sm"
          >
            <motion.div animate={{ y: [0, -14, 0], rotate: [0, 1.5, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} className="relative aspect-[4/5]">
              <Image src={b.inovasi.kartu} alt="Kartu Domino Pantun" fill sizes="384px" className="object-contain drop-shadow-2xl" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ============ SHOWCASE PNG — gambar besar + light sweep ============ */}
      <section className="relative overflow-hidden py-16 sm:py-24">
        <Blobs />
        <div className="container-page relative">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            className="mb-9 text-center text-white"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] backdrop-blur">
              <Icon name="sparkles" size={14} className="text-[#FFD66B]" /> Inovasi dalam Aksi
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
              Kartu Domino Pantun
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-5xl"
          >
            {/* glow berwarna di belakang */}
            <span
              className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.6rem] blur-3xl"
              style={{ background: "radial-gradient(60% 60% at 50% 40%,rgba(56,189,248,0.4),transparent 70%)" }}
            />
            {/* Gambar tanpa bingkai — miring lembut mengikuti kursor */}
            <PpgShowcase />
          </motion.div>
        </div>
      </section>

      {/* ============ RODA PUTAR DEKORATIF — besar, berputar, separuh tertutup footer ============ */}
      <div
        aria-hidden
        className="relative -mb-px h-[40vw] max-h-[360px] overflow-hidden pt-8"
      >
        <div className="absolute left-1/2 top-8 aspect-square w-[80vw] max-w-[720px] -translate-x-1/2">
          <div className="h-full w-full [animation:ppgSpin_26s_linear_infinite]">
            <Image
              src="/assets/ppg/roll.png"
              alt=""
              fill
              sizes="80vw"
              className="object-contain drop-shadow-[0_20px_45px_rgba(0,0,0,0.45)]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
