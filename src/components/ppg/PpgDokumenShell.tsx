import Icon from "@/components/ui/Icon";
import PpgDokumen from "@/components/ppg/PpgDokumen";
import type { DokumenHalaman } from "@/data/ppg-dokumen";

const PAGE_GRAD = "linear-gradient(180deg,#1BB2F7 0%,#2563EB 48%,#0B2A6B 100%)";
const COVER_GRAD = "linear-gradient(135deg,#1CB5F5 0%,#2563EB 50%,#0B2A6B 100%)";

export default function PpgDokumenShell({ halaman }: { halaman: DokumenHalaman }) {
  const totalFiles = halaman.files.length + halaman.dokumentasi.length;

  return (
    <div className="overflow-hidden" style={{ background: PAGE_GRAD }}>
      {/* ===== Sampul ===== */}
      <section className="container-page relative pt-28 sm:pt-32">
        <div
          className="relative aspect-video w-full overflow-hidden rounded-[2rem] border-4 border-white/80 shadow-[0_34px_80px_-30px_rgba(11,42,107,0.7)]"
          style={{ background: COVER_GRAD }}
        >
          <span className="pointer-events-none absolute -left-16 -top-16 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <span className="pointer-events-none absolute -bottom-20 -right-10 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
          <span className="pointer-events-none absolute right-8 top-8 grid h-14 w-14 rotate-6 place-items-center rounded-2xl bg-white/15 text-white backdrop-blur sm:h-20 sm:w-20">
            <Icon name="document" size={32} />
          </span>
          <span className="pointer-events-none absolute -right-4 bottom-0 select-none font-display text-[7rem] font-black uppercase leading-none tracking-tighter text-white/[0.07] sm:text-[12rem]">
            {halaman.kode}
          </span>

          <div className="relative flex h-full w-full flex-col justify-center gap-3 p-7 text-white sm:p-14">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] backdrop-blur">
              <Icon name="book" size={14} /> Seminar PPG 2026
            </span>
            <h1 className="font-display text-3xl font-black uppercase leading-[0.95] tracking-tight drop-shadow sm:text-5xl xl:text-6xl">
              {halaman.judul}
              <span className="mt-2 block text-[#FFD66B]">({halaman.kode})</span>
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
              {halaman.deskripsi}
            </p>
            <span className="mt-1 inline-flex w-fit items-center gap-2 rounded-full bg-[#071661]/40 px-4 py-1.5 text-xs font-bold backdrop-blur">
              <Icon name="star" size={13} className="fill-[#FFD66B] text-[#FFD66B]" /> {totalFiles} berkas
            </span>
          </div>
        </div>
      </section>

      {/* ===== Isi ===== */}
      <section className="container-page relative py-14 sm:py-16">
        <PpgDokumen files={halaman.files} dokumentasi={halaman.dokumentasi} />
      </section>
    </div>
  );
}
