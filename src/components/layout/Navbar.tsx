"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { content } from "@/data/content";
import { useSiteContent } from "@/lib/site-content-context";
import { cn } from "@/lib/utils";
import Icon from "@/components/ui/Icon";
import MobileNav from "./MobileNav";
import { useNavScope } from "./NavScope";

const { footer, kontak, petaPenilaian } = content;

const collabUrl = kontak.whatsapp
  ? `https://wa.me/${kontak.whatsapp}?text=${encodeURIComponent(kontak.pesan)}`
  : (footer.sosial[0]?.url ?? "#");

type Leaf = { label: string; href: string };
type Group = { label: string; items: Leaf[] };
type NavNode = Leaf | Group;

// Navbar mode penuh (di Dashboard / tanpa scope) — semua halaman.
const navGroups: NavNode[] = [
  { label: "Profil", href: "/profil" },
  {
    label: "Artefak",
    items: [
      { label: "Artefak", href: "/lampiran" },
      { label: "Analisis Artefak", href: "/artefak" },
      { label: "Analisis Mendalam", href: "/analisis-mendalam" },
      { label: "Lampiran Penilaian", href: "/lampiran-penilaian" },
    ],
  },
  { label: "Video", href: "/video" },
  { label: "Dokumentasi", href: "/dokumentasi" },
  {
    label: "Refleksi & Filosofi",
    items: [
      { label: "Refleksi", href: "/refleksi" },
      { label: "Filosofi Mengajar", href: "/filosofi" },
    ],
  },
  { label: "Model Guru", href: "/model-guru" },
];

const isGroup = (n: NavNode): n is Group => "items" in n;

const pillBase =
  "relative inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-semibold transition-colors duration-200";

/** Panel dropdown (hover/fokus) untuk daftar item. */
function Dropdown({
  label,
  items,
  pathname,
  active,
}: {
  label: string;
  items: Leaf[];
  pathname: string;
  active: boolean;
}) {
  return (
    <li className="group/grp relative">
      <button
        type="button"
        className={cn(
          pillBase,
          active ? "bg-blossom-gradient text-white shadow-pill" : "text-ink hover:text-blossom-600",
        )}
      >
        {label}
        <span className="text-[9px] leading-none transition-transform duration-200 group-hover/grp:rotate-180">
          ▼
        </span>
      </button>
      <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover/grp:visible group-hover/grp:opacity-100 group-focus-within/grp:visible group-focus-within/grp:opacity-100">
        <div className="flex min-w-[15rem] flex-col gap-1 rounded-3xl border border-blossom-100 bg-white/95 p-2 shadow-card backdrop-blur-lg">
          {items.map((it) => {
            const a = pathname === it.href;
            return (
              <Link
                key={it.href}
                href={it.href}
                aria-current={a ? "page" : undefined}
                className={cn(
                  "flex items-center justify-between gap-3 rounded-2xl px-4 py-2.5 text-sm font-semibold transition-colors",
                  a
                    ? "bg-blossom-gradient text-white shadow-pill"
                    : "text-ink hover:bg-blossom-50 hover:text-blossom-600",
                )}
              >
                {it.label}
                {a ? (
                  <Icon name="star" size={13} className="fill-white" />
                ) : (
                  <Icon name="arrowRight" size={14} className="opacity-50" />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </li>
  );
}

export default function Navbar() {
  const { meta } = useSiteContent();
  const pathname = usePathname();
  const { scope, setScope } = useNavScope();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const activeGroup = scope
    ? petaPenilaian.groups.find((g) => g.id === scope)
    : null;

  // Halaman CT & PPL2 punya navbar sendiri — sembunyikan navbar utama
  if (pathname.startsWith("/portofolio-ct") || pathname.startsWith("/ppl2") || pathname.startsWith("/ppg")) return null;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
      <nav
        aria-label="Navigasi utama"
        className={cn(
          "container-page flex items-center justify-between gap-3 rounded-full border px-4 py-2.5 transition-all duration-300 sm:px-5",
          scrolled
            ? "border-white/70 bg-white/85 shadow-pill backdrop-blur-lg"
            : "border-white/50 bg-white/70 shadow-soft backdrop-blur",
        )}
      >
        {/* Brand / Logo → Dashboard (reset scope) */}
        <Link
          href="/"
          onClick={() => setScope(null)}
          className="group flex items-center gap-3"
          aria-label="Kembali ke Dashboard"
        >
          <span className="grid h-11 w-11 place-items-center rounded-full bg-blossom-gradient text-lg font-bold text-white shadow-pill transition-transform duration-300 group-hover:scale-105">
            {meta.nama.charAt(0)}
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-sm font-bold text-ink sm:text-base">
              {meta.nama}, {meta.gelar}
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-blossom-500">
              E-Portofolio
            </span>
          </span>
        </Link>

        {/* Links (desktop ≥ xl) */}
        <ul className="hidden items-center gap-1 xl:flex">
          {activeGroup ? (
            <>
              {/* Tombol kembali ke Dashboard */}
              <li>
                <Link
                  href="/"
                  onClick={() => setScope(null)}
                  className={cn(
                    pillBase,
                    "border border-blossom-200 bg-white text-blossom-600 hover:bg-blossom-50",
                  )}
                >
                  <Icon name="arrowRight" size={14} className="rotate-180" /> Dashboard
                </Link>
              </li>
              {/* Halaman grup aktif tampil langsung sebagai pill (tanpa dropdown) */}
              {activeGroup.items.map((it) => {
                const active = pathname === it.href;
                return (
                  <li key={it.href}>
                    <Link
                      href={it.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        pillBase,
                        active
                          ? "bg-blossom-gradient text-white shadow-pill"
                          : "text-ink hover:text-blossom-600",
                      )}
                    >
                      {it.label}
                      {active && <Icon name="star" size={13} className="fill-gold text-gold" />}
                    </Link>
                  </li>
                );
              })}
            </>
          ) : (
            navGroups.map((node) => {
              if (!isGroup(node)) {
                const active = pathname === node.href;
                return (
                  <li key={node.href}>
                    <Link
                      href={node.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        pillBase,
                        active
                          ? "bg-blossom-gradient text-white shadow-pill"
                          : "text-ink hover:text-blossom-600",
                      )}
                    >
                      {node.label}
                      {active && <Icon name="star" size={13} className="fill-gold text-gold" />}
                    </Link>
                  </li>
                );
              }
              const active = node.items.some((it) => pathname === it.href);
              return (
                <Dropdown
                  key={node.label}
                  label={node.label}
                  items={node.items}
                  pathname={pathname}
                  active={active}
                />
              );
            })
          )}
        </ul>

        {/* Trailing action + hamburger */}
        <div className="flex items-center gap-2">
          <a
            href={collabUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full border border-blossom-200 bg-white px-5 py-2 text-sm font-bold text-blossom-600 shadow-soft transition-transform hover:scale-[1.03] md:inline-flex"
          >
            Collab
          </a>

          <button
            onClick={() => setOpen(true)}
            aria-label="Buka menu"
            className="grid h-10 w-10 place-items-center rounded-full bg-blossom-100 text-blossom-600 transition-colors hover:bg-blossom-200 xl:hidden"
          >
            <Icon name="menu" size={20} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <MobileNav
            pathname={pathname}
            onClose={() => setOpen(false)}
            contactUrl={collabUrl}
          />
        )}
      </AnimatePresence>
    </header>
  );
}
