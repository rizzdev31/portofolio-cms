"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { content } from "@/data/content";
import { cn } from "@/lib/utils";
import Icon from "@/components/ui/Icon";

const { footer, kontak } = content;

const collabUrl = kontak.whatsapp
  ? `https://wa.me/${kontak.whatsapp}?text=${encodeURIComponent(kontak.pesan)}`
  : (footer.sosial[0]?.url ?? "#");

const BLUE_GRAD = "linear-gradient(135deg,#1CB5F5 0%,#2563EB 60%,#0B2A6B 100%)";

type Leaf = { label: string; href: string };
type Group = { label: string; items: Leaf[] };
type NavNode = Leaf | Group;

// Desain mengikuti navbar utama, isi milik Seminar PPG.
// Tambah halaman di sini → otomatis sinkron (dropdown juga didukung).
const navGroups: NavNode[] = [
  { label: "Beranda", href: "/ppg" },
  { label: "Berkas Seminar", href: "/ppg/berkas" },
  { label: "Inovasi Pembelajaran", href: "/ppg/inovasi" },
  {
    label: "Mata Kuliah",
    items: [
      { label: "Classroom Management (CM)", href: "/ppg/cm" },
      { label: "Proyek Kepemimpinan (PK)", href: "/ppg/pk" },
      { label: "Pembelajaran Sosial Emosional (PSE)", href: "/ppg/pse" },
      { label: "Pembelajaran Mendalam & Analisis Lanjutan (PMAL)", href: "/ppg/pmal" },
      { label: "Tugas PPLT", href: "https://drive.google.com/drive/folders/1UcEdYoCe7kFIa_6QD_y5f3WAeFkPCs86" },
      { label: "Tugas PPDP", href: "https://drive.google.com/drive/folders/1FDjGFgTO1frgclcLQpifO2fJhN28Eef1" },
      { label: "Tugas Growth Mindset", href: "https://drive.google.com/drive/folders/1GAjU-yTsXThd69rS6YZQ_WTQaTopUwSV" },
      { label: "Tugas PMAD", href: "https://drive.google.com/drive/folders/1bZY7I-QTR51QeZDmsYNxbmq4sIV90Yb3" },
      { label: "Tugas FPPN", href: "https://drive.google.com/drive/folders/1W-M_BPwAk4brjNb8dICwTgNOquYY_k23" },
      { label: "CT UAS", href: "/portofolio-ct-ayuwulansari#uas" },
    ],
  },
];

const isExternal = (href: string) => /^https?:/.test(href);

const isGroup = (n: NavNode): n is Group => "items" in n;

const pillBase =
  "relative inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-semibold transition-colors duration-200";

function Dropdown({ label, items, pathname }: { label: string; items: Leaf[]; pathname: string }) {
  const active = items.some((it) => pathname === it.href);
  return (
    <li className="group/grp relative">
      <button
        type="button"
        className={cn(pillBase, active ? "text-white shadow-pill" : "text-[#0B2A6B] hover:text-[#2563EB]")}
        style={active ? { background: BLUE_GRAD } : undefined}
      >
        {label}
        <span className="text-[9px] leading-none transition-transform duration-200 group-hover/grp:rotate-180">▼</span>
      </button>
      <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover/grp:visible group-hover/grp:opacity-100 group-focus-within/grp:visible group-focus-within/grp:opacity-100">
        <div className="flex min-w-[15rem] flex-col gap-1 rounded-3xl border border-[#2563EB]/15 bg-white/95 p-2 shadow-card backdrop-blur-lg">
          {items.map((it) => {
            const ext = isExternal(it.href);
            const a = !ext && pathname === it.href;
            const cls = cn(
              "flex items-center justify-between gap-3 rounded-2xl px-4 py-2.5 text-sm font-semibold transition-colors",
              a ? "text-white shadow-pill" : "text-[#0B2A6B] hover:bg-[#2563EB]/10 hover:text-[#2563EB]",
            );
            const tail = a ? (
              <Icon name="star" size={13} className="fill-white" />
            ) : (
              <Icon name={ext ? "external" : "arrowRight"} size={14} className="opacity-50" />
            );
            return ext ? (
              <a key={it.href} href={it.href} target="_blank" rel="noopener noreferrer" className={cls}>
                {it.label}
                {tail}
              </a>
            ) : (
              <Link
                key={it.href}
                href={it.href}
                aria-current={a ? "page" : undefined}
                className={cls}
                style={a ? { background: BLUE_GRAD } : undefined}
              >
                {it.label}
                {tail}
              </Link>
            );
          })}
        </div>
      </div>
    </li>
  );
}

export default function PpgNavbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
      <nav
        aria-label="Navigasi Seminar PPG"
        className={cn(
          "container-page flex items-center justify-between gap-3 rounded-full border px-4 py-2.5 transition-all duration-300 sm:px-5",
          scrolled
            ? "border-white/70 bg-white/85 shadow-pill backdrop-blur-lg"
            : "border-white/50 bg-white/70 shadow-soft backdrop-blur",
        )}
      >
        {/* Brand + menu dikelompokkan di kiri (pojok) */}
        <div className="flex items-center gap-3 lg:gap-6">
        <Link href="/ppg" className="group flex items-center gap-3" aria-label="Beranda Seminar PPG">
          <span
            className="grid h-11 w-11 place-items-center rounded-full text-lg font-bold text-white shadow-pill transition-transform duration-300 group-hover:scale-105"
            style={{ background: BLUE_GRAD }}
          >
            S
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-sm font-bold text-[#0B2A6B] sm:text-base">
              Seminar PPG
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
              E-Portofolio
            </span>
          </span>
        </Link>

        {/* Links (desktop ≥ xl) */}
        <ul className="hidden items-center gap-1 xl:flex">
          {navGroups.map((node) => {
            if (!isGroup(node)) {
              const active = pathname === node.href;
              return (
                <li key={node.href}>
                  <Link
                    href={node.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(pillBase, active ? "text-white shadow-pill" : "text-[#0B2A6B] hover:text-[#2563EB]")}
                    style={active ? { background: BLUE_GRAD } : undefined}
                  >
                    {node.label}
                    {active && <Icon name="star" size={13} className="fill-gold text-gold" />}
                  </Link>
                </li>
              );
            }
            return <Dropdown key={node.label} label={node.label} items={node.items} pathname={pathname} />;
          })}
        </ul>
        </div>

        {/* Trailing action + hamburger */}
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="hidden items-center gap-1.5 rounded-full px-5 py-2 text-sm font-bold text-white shadow-pill transition-transform hover:scale-[1.03] lg:inline-flex"
            style={{ background: BLUE_GRAD }}
          >
            <Icon name="arrowRight" size={14} className="rotate-180" />
            Portofolio Awal
          </Link>
          <a
            href={collabUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full border border-[#2563EB]/30 bg-white px-5 py-2 text-sm font-bold text-[#2563EB] shadow-soft transition-transform hover:scale-[1.03] md:inline-flex"
          >
            Collab
          </a>
          <button
            onClick={() => setOpen(true)}
            aria-label="Buka menu"
            className="grid h-10 w-10 place-items-center rounded-full bg-[#2563EB]/15 text-[#2563EB] transition-colors hover:bg-[#2563EB]/25 xl:hidden"
          >
            <Icon name="menu" size={20} />
          </button>
        </div>
      </nav>

      {/* Mobile drawer (biru) */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm xl:hidden"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="fixed right-0 top-0 z-50 flex h-full w-[84%] max-w-sm flex-col gap-1 overflow-y-auto p-5 text-white xl:hidden"
              style={{ background: BLUE_GRAD }}
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="font-display text-lg font-extrabold">Seminar PPG</span>
                <button onClick={() => setOpen(false)} aria-label="Tutup" className="grid h-9 w-9 place-items-center rounded-full bg-white/20">✕</button>
              </div>
              {navGroups.map((node) =>
                isGroup(node) ? (
                  <div key={node.label} className="py-1">
                    <p className="px-4 pb-1 pt-2 text-[11px] font-bold uppercase tracking-wider text-white/70">{node.label}</p>
                    {node.items.map((it) =>
                      isExternal(it.href) ? (
                        <a
                          key={it.href}
                          href={it.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setOpen(false)}
                          className="flex items-center justify-between gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white/90 hover:bg-white/15"
                        >
                          {it.label}
                          <Icon name="external" size={14} className="opacity-70" />
                        </a>
                      ) : (
                        <Link key={it.href} href={it.href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-white/90 hover:bg-white/15">
                          {it.label}
                        </Link>
                      ),
                    )}
                  </div>
                ) : (
                  <Link key={node.href} href={node.href} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 font-semibold hover:bg-white/15">
                    {node.label}
                  </Link>
                ),
              )}
              <Link href="/" onClick={() => setOpen(false)} className="mt-3 flex items-center justify-center gap-2 rounded-full bg-white/15 px-4 py-3 text-center text-sm font-bold text-white">
                <Icon name="arrowRight" size={15} className="rotate-180" /> Portofolio Awal
              </Link>
              <a href={collabUrl} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="mt-2 rounded-full bg-white px-4 py-3 text-center text-sm font-bold text-[#2563EB]">
                Collab
              </a>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
