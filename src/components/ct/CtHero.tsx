"use client";

import { motion } from "framer-motion";

const chips = [
  { t: "Decomposition", x: "6%", y: "18%", d: 0 },
  { t: "Pattern Recognition", x: "74%", y: "12%", d: 0.1 },
  { t: "Abstraction", x: "10%", y: "70%", d: 0.2 },
  { t: "Algorithm", x: "78%", y: "66%", d: 0.3 },
];

export default function CtHero() {
  return (
    <section className="relative overflow-hidden rounded-[2.5rem] px-6 py-20 text-center text-white shadow-2xl sm:py-24"
      style={{ background: "linear-gradient(135deg,#550080 0%,#7a13b3 45%,#d580ff 100%)" }}
    >
      {/* cahaya dekor */}
      <span className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-white/15 blur-3xl" />
      <span className="pointer-events-none absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-[#d580ff]/40 blur-3xl" />

      {/* kartu istilah CT melayang */}
      {chips.map((c) => (
        <motion.span
          key={c.t}
          initial={{ opacity: 0, scale: 0.4, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.3 + c.d, type: "spring", stiffness: 200, damping: 14 }}
          className="pointer-events-none absolute hidden sm:block"
          style={{ left: c.x, top: c.y }}
        >
          <motion.span
            animate={{ y: [0, -10, 0], rotate: [-2, 2, -2] }}
            transition={{ duration: 5 + c.d * 2, repeat: Infinity, ease: "easeInOut" }}
            className="inline-block rounded-full border border-white/40 bg-white/15 px-4 py-2 text-xs font-bold backdrop-blur-md"
          >
            {c.t}
          </motion.span>
        </motion.span>
      ))}

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-4">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] backdrop-blur"
        >
          ✦ Portofolio Kuliah
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, scale: 0.92, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 16, delay: 0.1 }}
          className="font-display text-4xl font-extrabold leading-tight drop-shadow-lg sm:text-6xl"
        >
          Portofolio{" "}
          <span className="bg-gradient-to-r from-white to-[#f3d4ff] bg-clip-text text-transparent">
            Computational Thinking
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.5 }}
          className="max-w-xl text-sm leading-relaxed text-white/90 sm:text-base"
        >
          Kumpulan tugas & karya Computational Thinking — Ayu Wulansari, S.Pd.
          Telusuri tiap topik dan buka dokumennya.
        </motion.p>
      </div>
    </section>
  );
}
