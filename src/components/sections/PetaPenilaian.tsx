"use client";

import Link from "next/link";
import SectionTitle from "@/components/ui/SectionTitle";
import ScrollReveal from "@/components/motion/ScrollReveal";
import StaggerGrid from "@/components/motion/StaggerGrid";
import Icon, { type IconName } from "@/components/ui/Icon";
import Blossom from "@/components/ui/Blossom";
import { popIn } from "@/lib/motion-variants";
import { useNavScope } from "@/components/layout/NavScope";
import type { PetaPenilaian as TPeta } from "@/types";

/**
 * Peta Penilaian — 3 tombol utama (LK.4 PPLT / UTS / UAS).
 * Klik kartu/halaman → mengaktifkan "scope": navbar & sidebar otomatis
 * hanya menampilkan halaman grup tersebut (lihat NavScope).
 */
export default function PetaPenilaian({ data }: { data: TPeta }) {
  const { setScope } = useNavScope();

  return (
    <section id="peta-penilaian" className="container-page relative flex scroll-mt-28 flex-col gap-8">
      <SectionTitle
        blossom
        eyebrow="Panduan Dosen"
        title={
          <>
            Peta <span className="text-blossom-500">Penilaian</span>
          </>
        }
        subtitle={data.subjudul}
      />

      <StaggerGrid className="grid-cols-1 gap-6 md:grid-cols-3">
        {data.groups.map((g) => (
          <ScrollReveal
            as="article"
            key={g.id}
            id={g.id}
            variants={popIn}
            className="group relative flex scroll-mt-28 flex-col gap-4 overflow-hidden rounded-[2rem] border border-blossom-100 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
          >
            <Blossom
              size={70}
              className="pointer-events-none absolute -right-4 -top-4 opacity-20 transition-opacity duration-300 group-hover:opacity-40"
            />

            {/* Header = tombol utama: klik → masuk scope grup ini */}
            <Link
              href={g.items[0]?.href ?? "/"}
              onClick={() => setScope(g.id)}
              className="relative z-10 flex items-center gap-3"
            >
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-blossom-gradient text-white shadow-pill transition-transform duration-300 group-hover:scale-105">
                <Icon name={g.ikon as IconName} size={26} />
              </span>
              <div>
                <h3 className="font-display text-2xl font-extrabold leading-none text-ink">
                  {g.kode}
                </h3>
                <p className="mt-1 text-xs font-semibold text-blossom-600">{g.judul}</p>
              </div>
            </Link>

            <ul className="relative z-10 flex flex-col gap-2">
              {g.items.map((it) => (
                <li key={it.label}>
                  <Link
                    href={it.href}
                    onClick={() => setScope(g.id)}
                    className="flex items-center justify-between gap-3 rounded-xl bg-blossom-50/70 px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-blossom-100 hover:text-blossom-600"
                  >
                    {it.label}
                    <Icon name="arrowRight" size={16} className="shrink-0 opacity-60" />
                  </Link>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        ))}
      </StaggerGrid>
    </section>
  );
}
