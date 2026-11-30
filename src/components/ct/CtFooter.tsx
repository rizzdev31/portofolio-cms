import type { CtTopik } from "@/data/ct";

/** Footer CT (ungu) — rounded atas yang lucu, responsif. Pintasan per topik. */
export default function CtFooter({ topik }: { topik: CtTopik[] }) {
  return (
    <footer
      className="relative mt-14 overflow-hidden rounded-t-[2.5rem] text-white sm:rounded-t-[3rem]"
      style={{ background: "linear-gradient(135deg,#550080 0%,#7a13b3 60%,#d580ff 100%)" }}
    >
      {/* cahaya dekor */}
      <span className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
      <span className="pointer-events-none absolute -bottom-12 right-6 h-44 w-44 rounded-full bg-white/15 blur-3xl" />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-12 text-center">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/20 text-2xl shadow-lg backdrop-blur">
          🧠
        </span>
        <div>
          <h3 className="font-display text-2xl font-extrabold sm:text-3xl">
            Portofolio Computational Thinking
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-white/85">
            Kumpulan tugas &amp; karya Computational Thinking — Ayu Wulansari, S.Pd.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {topik.map((t) => (
            <a
              key={t.id}
              href={`#${t.id}`}
              className="rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 hover:scale-105 hover:bg-white/25"
            >
              {t.label}
            </a>
          ))}
        </div>
      </div>

      <div className="relative border-t border-white/20 py-4 text-center text-xs text-white/70">
        © 2026 Ayu Wulansari, S.Pd · Computational Thinking
      </div>
    </footer>
  );
}
