"use client";

import type { CtTopik } from "@/data/ct";

/** Navbar CT (ungu) — floating rounded, lucu, responsif. Pintasan per topik. */
export default function CtNavbar({ topik }: { topik: CtTopik[] }) {
  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-4 sm:pt-4">
      <div
        className="mx-auto flex max-w-6xl items-center gap-2 rounded-[1.6rem] border border-white/25 px-2.5 py-2 text-white shadow-[0_16px_44px_-14px_rgba(85,0,128,0.65)] backdrop-blur sm:gap-3 sm:rounded-full sm:px-3"
        style={{ background: "linear-gradient(135deg,#550080 0%,#7a13b3 100%)" }}
      >
        {/* Brand */}
        <a
          href="#ct-top"
          className="flex shrink-0 items-center gap-2 rounded-full bg-white/15 px-2.5 py-1.5 transition-colors hover:bg-white/25 sm:px-3"
        >
          <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-xs font-extrabold text-[#550080]">
            CT
          </span>
          <span className="hidden font-display text-sm font-extrabold sm:block">
            Portofolio CT
          </span>
        </a>

        {/* Pintasan topik (scroll horizontal di mobile) */}
        <nav
          aria-label="Topik"
          className="flex flex-1 snap-x items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {topik.map((t) => (
            <a
              key={t.id}
              href={`#${t.id}`}
              className="snap-start whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold text-white/85 transition-all duration-200 hover:scale-105 hover:bg-white/20 hover:text-white"
            >
              {t.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
