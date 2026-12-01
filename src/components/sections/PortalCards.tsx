"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import Icon, { type IconName } from "@/components/ui/Icon";
import Blossom from "@/components/ui/Blossom";
import { useSiteContent } from "@/lib/site-content-context";
import { defaultPortalPills } from "@/data/portal-pills";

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
                style={{ color: theme.kind === "flower" ? "color-mix(in srgb, rgb(var(--card1)) 55%, black)" : theme.kind === "bubble" ? "color-mix(in srgb, rgb(var(--card3)) 55%, black)" : "color-mix(in srgb, rgb(var(--card2)) 55%, black)" }}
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
  const { portal } = useSiteContent();
  return (
    <section className="container-page">
      <div className="grid gap-6 md:grid-cols-3">
        <Card
          href="/profil"
          pages={portal.ppl1.pills ?? defaultPortalPills.ppl1}
          theme={{
            grad: "linear-gradient(145deg, color-mix(in srgb, rgb(var(--card1)) 55%, white) 0%, rgb(var(--card1)) 52%, color-mix(in srgb, rgb(var(--card1)) 45%, black) 100%)",
            aura: "radial-gradient(circle at 50% 50%, color-mix(in srgb, rgb(var(--card1)) 55%, white), transparent 70%)",
            kind: "flower",
            icon: "book",
            eyebrow: portal.ppl1.eyebrow,
            judul: portal.ppl1.judul,
            desc: portal.ppl1.desc,
          }}
        />
        <Card
          href="/ppl2"
          pages={portal.ppl2.pills ?? defaultPortalPills.ppl2}
          theme={{
            grad: "linear-gradient(145deg, color-mix(in srgb, rgb(var(--card2)) 55%, white) 0%, rgb(var(--card2)) 55%, color-mix(in srgb, rgb(var(--card2)) 45%, black) 100%)",
            aura: "radial-gradient(circle at 50% 50%, color-mix(in srgb, rgb(var(--card2)) 55%, white), transparent 70%)",
            kind: "sparkle",
            icon: "slides",
            eyebrow: portal.ppl2.eyebrow,
            judul: portal.ppl2.judul,
            desc: portal.ppl2.desc,
          }}
        />
        <Card
          href="/ppg"
          pages={portal.ppg.pills ?? defaultPortalPills.ppg}
          theme={{
            grad: "linear-gradient(145deg, color-mix(in srgb, rgb(var(--card3)) 55%, white) 0%, rgb(var(--card3)) 52%, color-mix(in srgb, rgb(var(--card3)) 45%, black) 100%)",
            aura: "radial-gradient(circle at 50% 50%, color-mix(in srgb, rgb(var(--card3)) 55%, white), transparent 70%)",
            kind: "bubble",
            icon: "star",
            eyebrow: portal.ppg.eyebrow,
            judul: portal.ppg.judul,
            desc: portal.ppg.desc,
          }}
        />
      </div>
    </section>
  );
}
