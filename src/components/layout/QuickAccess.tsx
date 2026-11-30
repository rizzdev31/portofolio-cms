"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { content } from "@/data/content";
import Icon from "@/components/ui/Icon";
import { useNavScope } from "./NavScope";

const { petaPenilaian } = content;

/**
 * Sidebar akses cepat (desktop ≥ lg).
 * - Tanpa scope: akordeon 3 kategori (LK.4 PPLT / UTS / UAS).
 * - Dengan scope aktif: hanya menampilkan halaman grup itu + tombol Dashboard.
 */
export default function QuickAccess() {
  const pathname = usePathname();
  const { scope, setScope } = useNavScope();
  const [open, setOpen] = useState(false);
  const [grp, setGrp] = useState<string | null>(petaPenilaian.groups[0]?.id ?? null);

  const activeGroup = scope ? petaPenilaian.groups.find((g) => g.id === scope) : null;

  if (pathname.startsWith("/portofolio-ct") || pathname.startsWith("/ppl2") || pathname.startsWith("/ppg")) return null;

  return (
    <aside className="fixed left-0 top-1/2 z-40 hidden -translate-y-1/2 lg:block">
      <div className="flex items-stretch">
        {/* Tab tepi (toggle panel) */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label="Akses cepat penilaian"
          className="flex flex-col items-center gap-1.5 rounded-r-2xl bg-blossom-gradient px-2 py-4 text-white shadow-pill transition-transform hover:px-2.5"
        >
          <Icon name={open ? "close" : "sparkles"} size={16} />
          <span className="text-[9px] font-extrabold tracking-[0.15em] [writing-mode:vertical-rl] [text-orientation:mixed]">
            {activeGroup ? activeGroup.kode : "PENILAIAN"}
          </span>
        </button>

        {/* Panel */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 256 }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="ml-2 overflow-hidden"
            >
              <div className="max-h-[78vh] w-64 overflow-y-auto rounded-2xl border border-blossom-100 bg-white/95 p-2 shadow-card backdrop-blur">
                {activeGroup ? (
                  /* ── Mode scope: hanya grup aktif ── */
                  <>
                    <Link
                      href="/"
                      onClick={() => {
                        setScope(null);
                        setOpen(false);
                      }}
                      className="mb-1 flex items-center gap-2 rounded-xl border border-blossom-200 px-3 py-2 text-xs font-bold text-blossom-600 transition-colors hover:bg-blossom-50"
                    >
                      <Icon name="arrowRight" size={14} className="rotate-180" /> Kembali ke Dashboard
                    </Link>
                    <p className="px-2 pb-1 pt-1 text-[10px] font-bold uppercase tracking-wider text-blossom-500">
                      {activeGroup.kode}
                    </p>
                    <ul className="flex flex-col gap-0.5">
                      {activeGroup.items.map((it) => (
                        <li key={it.href}>
                          <Link
                            href={it.href}
                            onClick={() => setOpen(false)}
                            className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-ink transition-colors hover:bg-blossom-50 hover:text-blossom-600"
                          >
                            {it.label}
                            <Icon name="arrowRight" size={12} className="opacity-50" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  /* ── Mode penuh: akordeon 3 kategori ── */
                  <>
                    <p className="px-2 pb-1.5 pt-1 text-[10px] font-bold uppercase tracking-wider text-blossom-500">
                      Akses Cepat — Penilaian
                    </p>
                    {petaPenilaian.groups.map((g, i) => {
                      const expanded = grp === g.id;
                      return (
                        <div key={g.id} className="mb-1">
                          <button
                            type="button"
                            onClick={() => setGrp(expanded ? null : g.id)}
                            aria-expanded={expanded}
                            className={`flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition-colors ${
                              expanded
                                ? "bg-blossom-gradient text-white shadow-pill"
                                : "text-ink hover:bg-blossom-50"
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <span
                                className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[10px] font-extrabold ${
                                  expanded ? "bg-white/25 text-white" : "bg-blossom-100 text-blossom-600"
                                }`}
                              >
                                {i + 1}
                              </span>
                              <span className="text-xs font-extrabold">{g.kode}</span>
                            </span>
                            <Icon
                              name="arrowRight"
                              size={14}
                              className={`shrink-0 transition-transform duration-200 ${
                                expanded ? "rotate-90" : ""
                              }`}
                            />
                          </button>
                          <AnimatePresence initial={false}>
                            {expanded && (
                              <motion.ul
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden pl-2 pt-1"
                              >
                                {g.items.map((it) => (
                                  <li key={it.href}>
                                    <Link
                                      href={it.href}
                                      onClick={() => setOpen(false)}
                                      className="flex items-center justify-between gap-2 rounded-lg px-3 py-1.5 text-xs font-semibold text-ink-soft transition-colors hover:bg-blossom-50 hover:text-blossom-600"
                                    >
                                      {it.label}
                                      <Icon name="arrowRight" size={12} className="shrink-0 opacity-50" />
                                    </Link>
                                  </li>
                                ))}
                              </motion.ul>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </aside>
  );
}
