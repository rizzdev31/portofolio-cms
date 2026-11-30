import type { Metadata } from "next";
import Icon from "@/components/ui/Icon";
import PpgInovasi from "@/components/ppg/PpgInovasi";
import PpgDokumen from "@/components/ppg/PpgDokumen";
import type { DriveDoc } from "@/data/ppg-dokumen";

export const metadata: Metadata = {
  title: "Inovasi Pembelajaran — Seminar PPG",
  description:
    "Desain Inovasi Pembelajaran — Kartu Domino Pantun Berbasis Susun-Cipta untuk keterampilan menulis pantun.",
};

const PAGE_GRAD = "linear-gradient(180deg,#1BB2F7 0%,#2563EB 48%,#0B2A6B 100%)";
const COVER_GRAD = "linear-gradient(135deg,#1CB5F5 0%,#2563EB 50%,#0B2A6B 100%)";

const pendukung: DriveDoc[] = [
  { nama: "Pakta Integritas.pdf", id: "1EDgS_QhHTn8o_Sys-nWOieN5712yeqPi" },
  { nama: "Surat Keterangan Sekolah.pdf", id: "12uqj8XzFfz0o3JXG4KEq6mvpQJJwuh8o" },
];

const dokumentasi: DriveDoc[] = [
  { nama: "Dokumentasi 1", id: "1gwa63bB4duXFii0u4mOWIlKHiAPYiy7c" },
  { nama: "Dokumentasi 2", id: "1B2WYaNFYWCYL2tpAUNquEeaxOlLkWwCZ" },
  { nama: "Dokumentasi 3", id: "1qn89__FxM7pLmErv6ZEC2ghH0H_13oRM" },
  { nama: "Dokumentasi 4", id: "1KXkJIw4gCrPsuIJIbiR_YRPnqm-qs5a2" },
  { nama: "Dokumentasi 5", id: "1-PJTpWsfbaTcZ1b9WUE2U4Bj1pGQZ2AK" },
  { nama: "Dokumentasi 6", id: "1Hf4O3YIa07jbdKzbkXlCYsl_mc2KUEIT" },
  { nama: "Dokumentasi 7", id: "1QFhQYoa_GjkhszZgssBuNU5IZolIk22x" },
  { nama: "Dokumentasi 8", id: "1fGs8pNPVdqx0Fhn9ti39dnpi26PD2KiV" },
  { nama: "Dokumentasi 9", id: "1Q3EuX_B9-2I1A74_4537v1SqkVYEMCQO" },
];

export default function InovasiPage() {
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
            <Icon name="sparkles" size={32} />
          </span>
          <span className="pointer-events-none absolute -right-6 bottom-0 select-none font-display text-[5rem] font-black uppercase leading-none tracking-tighter text-white/[0.07] sm:text-[9rem]">
            INOVASI
          </span>

          <div className="relative flex h-full w-full flex-col justify-center gap-3 p-7 text-white sm:p-14">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] backdrop-blur">
              <Icon name="spark" size={14} /> Seminar PPG 2026
            </span>
            <h1 className="font-display text-3xl font-black uppercase leading-[0.95] tracking-tight drop-shadow sm:text-5xl xl:text-6xl">
              Inovasi
              <span className="mt-2 block text-[#FFD66B]">Pembelajaran</span>
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
              Kartu Domino Pantun Berbasis Susun-Cipta — media inovatif untuk meningkatkan
              keterampilan menulis pantun murid kelas IX.
            </p>
          </div>
        </div>
      </section>

      {/* ===== Analisis ===== */}
      <section className="container-page relative py-14 sm:py-16">
        <PpgInovasi />
      </section>

      {/* ===== Dokumen pendukung + Dokumentasi ===== */}
      <section className="container-page relative pb-16">
        <PpgDokumen
          files={pendukung}
          dokumentasi={dokumentasi}
          filesTitle="Dokumen Pendukung"
          filesSubtitle="Pakta Integritas & Surat Keterangan Sekolah"
        />
      </section>
    </div>
  );
}
