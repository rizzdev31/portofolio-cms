"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { ppl2Siklus } from "@/data/ppl2";

const short: Record<string, string> = {
  "Siklus PPLT": "PPLT",
  "Siklus 1 PPLM": "Siklus 1",
  "Siklus 2 PPLM": "Siklus 2",
  "Siklus 3 PPLM": "Siklus 3",
  "Siklus 4 PPLM": "Siklus 4",
  "Non Mengajar": "Non Mengajar",
};

const GRAD = "linear-gradient(135deg,#8E1EA2 0%,#C654C3 100%)";
const pill =
  "relative inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-semibold transition-colors duration-200";

export default function Ppl2Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [acc, setAcc] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const hrefFor = (s: string, h: string) => `/ppl2/${s}/${h}`;

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-5">
      <nav
        className={cn(
          "container-page flex items-center justify-between gap-3 rounded-full border px-4 py-2.5 transition-all duration-300 sm:px-5",
          scrolled
            ? "border-white/70 bg-white/85 shadow-pill backdrop-blur-lg"
            : "border-white/50 bg-white/75 shadow-soft backdrop-blur",
        )}
      >
        {/* Brand */}
        <Link href="/ppl2" className="group flex items-center gap-3">
          <span
            className="grid h-11 w-11 place-items-center rounded-full text-lg font-bold text-white shadow-pill transition-transform duration-300 group-hover:scale-105"
            style={{ background: GRAD }}
          >
            P2
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-sm font-bold text-[#2a0033] sm:text-base">PPL 2</span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C654C3]">
              SMPN 18 Surabaya
            </span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-0.5 lg:flex">
          <li>
            <Link
              href="/ppl2"
              className={cn(
                pill,
                pathname === "/ppl2"
                  ? "text-white shadow-pill"
                  : "text-[#2a0033] hover:text-[#8E1EA2]",
              )}
              style={pathname === "/ppl2" ? { background: GRAD } : undefined}
            >
              Beranda
            </Link>
          </li>
          {ppl2Siklus.map((s) => {
            const active = pathname.startsWith(`/ppl2/${s.slug}`);
            return (
              <li key={s.slug} className="group/d relative">
                <button
                  type="button"
                  className={cn(
                    pill,
                    active ? "text-white shadow-pill" : "text-[#2a0033] hover:text-[#8E1EA2]",
                  )}
                  style={active ? { background: GRAD } : undefined}
                >
                  {short[s.label] ?? s.label}
                  <span className="text-[9px] leading-none transition-transform duration-200 group-hover/d:rotate-180">
                    ▼
                  </span>
                </button>
                <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover/d:visible group-hover/d:opacity-100">
                  <div className="flex min-w-[14rem] flex-col gap-1 rounded-3xl border border-[#ED96D7]/40 bg-white/95 p-2 shadow-card backdrop-blur-lg">
                    {s.halaman.map((h) => {
                      const a = pathname === hrefFor(s.slug, h.slug);
                      return (
                        <Link
                          key={h.slug}
                          href={hrefFor(s.slug, h.slug)}
                          className={cn(
                            "rounded-2xl px-4 py-2.5 text-sm font-semibold transition-colors",
                            a
                              ? "text-white shadow-pill"
                              : "text-black hover:bg-[#ED96D7]/20 hover:text-[#8E1EA2]",
                          )}
                          style={a ? { background: GRAD } : undefined}
                        >
                          {h.judul}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Right action + hamburger */}
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="hidden items-center gap-2 rounded-full border border-[#ED96D7] bg-white px-5 py-2 text-sm font-bold text-[#8E1EA2] shadow-soft transition-transform hover:scale-[1.03] md:inline-flex"
          >
            Portofolio
          </Link>
          <button
            onClick={() => setOpen(true)}
            aria-label="Buka menu"
            className="grid h-10 w-10 place-items-center rounded-full bg-[#ED96D7]/30 text-[#8E1EA2] transition-colors hover:bg-[#ED96D7]/50 lg:hidden"
          >
            <span className="text-lg leading-none">≡</span>
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="fixed right-0 top-0 z-50 flex h-full w-[82%] max-w-sm flex-col gap-1 overflow-y-auto p-5 text-white lg:hidden"
              style={{ background: GRAD }}
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="font-display text-lg font-extrabold">PPL 2</span>
                <button onClick={() => setOpen(false)} aria-label="Tutup" className="grid h-9 w-9 place-items-center rounded-full bg-white/20">✕</button>
              </div>
              <Link href="/ppl2" onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 font-semibold hover:bg-white/15">
                Beranda
              </Link>
              {ppl2Siklus.map((s) => {
                const ex = acc === s.slug;
                return (
                  <div key={s.slug}>
                    <button
                      type="button"
                      onClick={() => setAcc(ex ? null : s.slug)}
                      className="flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left font-bold hover:bg-white/15"
                    >
                      {s.label}
                      <span className={`transition-transform ${ex ? "rotate-90" : ""}`}>›</span>
                    </button>
                    <AnimatePresence initial={false}>
                      {ex && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden pl-3"
                        >
                          {s.halaman.map((h) => (
                            <Link
                              key={h.slug}
                              href={hrefFor(s.slug, h.slug)}
                              onClick={() => setOpen(false)}
                              className="block rounded-xl px-4 py-2 text-sm font-semibold text-white/90 hover:bg-white/15"
                            >
                              {h.judul}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
              <Link href="/" onClick={() => setOpen(false)} className="mt-3 rounded-full bg-white px-4 py-3 text-center text-sm font-bold text-[#8E1EA2]">
                ← Portofolio Utama
              </Link>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
