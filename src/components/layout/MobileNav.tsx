"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { content } from "@/data/content";
import { cn } from "@/lib/utils";
import Icon from "@/components/ui/Icon";
import { useNavScope } from "./NavScope";

const { nav, meta, petaPenilaian } = content;

interface MobileNavProps {
  pathname: string;
  onClose: () => void;
  contactUrl: string;
}

/** Menu slide-in untuk mobile/tablet (PRD §10 mobile). */
export default function MobileNav({ pathname, onClose, contactUrl }: MobileNavProps) {
  const [grp, setGrp] = useState<string | null>(null);
  const { scope, setScope } = useNavScope();
  const activeGroup = scope ? petaPenilaian.groups.find((g) => g.id === scope) : null;

  // Kunci scroll body saat menu terbuka + tutup dengan Escape
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-40 bg-ink/30 backdrop-blur-sm xl:hidden"
      />
      <motion.aside
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 320, damping: 34 }}
        className="fixed right-0 top-0 z-50 flex h-full w-[82%] max-w-sm flex-col gap-2 overflow-y-auto rounded-l-4xl border-l border-white/60 bg-cream/95 p-6 shadow-2xl backdrop-blur-xl xl:hidden"
      >
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-blossom-gradient font-bold text-white">
              {meta.nama.charAt(0)}
            </span>
            <div className="leading-tight">
              <p className="font-display text-sm font-bold text-ink">
                {meta.nama}, {meta.gelar}
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-blossom-500">
                E-Portofolio
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Tutup menu"
            className="grid h-10 w-10 place-items-center rounded-full bg-blossom-100 text-blossom-600"
          >
            <Icon name="close" size={20} />
          </button>
        </div>

        {activeGroup ? (
          /* Mode scope — hanya halaman grup aktif */
          <div className="flex flex-col gap-1">
            <Link
              href="/"
              onClick={() => {
                setScope(null);
                onClose();
              }}
              className="mb-1 flex items-center gap-2 rounded-2xl border border-blossom-200 px-4 py-3 text-sm font-bold text-blossom-600"
            >
              <Icon name="arrowRight" size={16} className="rotate-180" /> Kembali ke Dashboard
            </Link>
            <p className="px-1 pt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-blossom-500">
              {activeGroup.kode}
            </p>
            {activeGroup.items.map((it) => {
              const a = pathname === it.href;
              return (
                <Link
                  key={it.href}
                  href={it.href}
                  onClick={onClose}
                  className={cn(
                    "flex items-center justify-between rounded-2xl px-4 py-3 text-base font-semibold transition-colors",
                    a
                      ? "bg-blossom-gradient text-white shadow-pill"
                      : "text-ink-soft hover:bg-blossom-50 hover:text-blossom-600",
                  )}
                >
                  {it.label}
                  {a ? (
                    <Icon name="star" size={16} className="fill-white" />
                  ) : (
                    <Icon name="arrowRight" size={16} />
                  )}
                </Link>
              );
            })}
          </div>
        ) : (
          <>
        <nav aria-label="Navigasi mobile" className="flex flex-col gap-1">
          {nav.map((item, i) => {
            const active = pathname === item.href;
            return (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 + i * 0.05 }}
              >
                <Link
                  href={item.href}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between rounded-2xl px-4 py-3 text-base font-semibold transition-colors",
                    active
                      ? "bg-blossom-gradient text-white shadow-pill"
                      : "text-ink-soft hover:bg-blossom-50 hover:text-blossom-600",
                  )}
                >
                  {item.label}
                  {active ? (
                    <Icon name="star" size={16} className="fill-white" />
                  ) : (
                    <Icon name="arrowRight" size={16} />
                  )}
                </Link>
              </motion.div>
            );
          })}
        </nav>

        {/* Akses Cepat — kategori penilaian (dropdown akordeon) */}
        <div className="mt-3 flex flex-col gap-1.5 border-t border-blossom-100 pt-4">
          <p className="px-1 text-[10px] font-bold uppercase tracking-[0.2em] text-blossom-500">
            Akses Cepat — Penilaian
          </p>
          {petaPenilaian.groups.map((g, i) => {
            const expanded = grp === g.id;
            return (
              <div key={g.id}>
                <button
                  type="button"
                  onClick={() => setGrp(expanded ? null : g.id)}
                  aria-expanded={expanded}
                  className={cn(
                    "flex w-full items-center justify-between gap-2 rounded-2xl px-4 py-2.5 text-left text-sm font-bold transition-colors",
                    expanded
                      ? "bg-blossom-gradient text-white shadow-pill"
                      : "text-ink hover:bg-blossom-50",
                  )}
                >
                  <span className="flex items-center gap-2">
                    <span
                      className={cn(
                        "grid h-6 w-6 place-items-center rounded-full text-[10px] font-extrabold",
                        expanded ? "bg-white/25 text-white" : "bg-blossom-100 text-blossom-600",
                      )}
                    >
                      {i + 1}
                    </span>
                    {g.kode}
                  </span>
                  <Icon
                    name="arrowRight"
                    size={15}
                    className={cn("transition-transform duration-200", expanded && "rotate-90")}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.ul
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden pl-3"
                    >
                      {g.items.map((it) => (
                        <li key={it.href}>
                          <Link
                            href={it.href}
                            onClick={onClose}
                            className="flex items-center justify-between gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-ink-soft transition-colors hover:bg-blossom-50 hover:text-blossom-600"
                          >
                            {it.label}
                            <Icon name="arrowRight" size={13} className="opacity-50" />
                          </Link>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
          </>
        )}

        <a
          href={contactUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-semibold text-blossom-600 shadow-soft ring-1 ring-blossom-100"
        >
          <Icon name="instagram" size={18} />
          Hubungi Saya
        </a>
      </motion.aside>
    </>
  );
}
