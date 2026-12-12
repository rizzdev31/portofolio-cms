import type { Metadata } from "next";
import { getSiteContent } from "@/lib/site-content";
import SectionTitle from "@/components/ui/SectionTitle";
import LampiranSiklus from "@/components/sections/LampiranSiklus";
import LampiranCover from "@/components/sections/LampiranCover";

export const metadata: Metadata = {
  title: "Artefak",
  description: "Artefak pembelajaran: modul ajar, LKPD, presentasi, dan produk siswa SMPN 18 Surabaya untuk setiap siklus pengajaran.",
};

export default async function LampiranPage() {
  const { siklus, meta, artefakCover } = await getSiteContent();

  return (
    <div className="container-page flex flex-col gap-14">
      <LampiranCover src={artefakCover ?? "/assets/lampiran/sampul-1.jpg"} label="Galeri Artefak Pembelajaran" />
      <SectionTitle
        blossom
        eyebrow="Artefak"
        title={
          <>
            Artefak <span className="text-blossom-500">Pembelajaran</span>
          </>
        }
        subtitle={`Dokumentasi lengkap materi, LKPD, presentasi, dan produk siswa ${meta.sekolah} untuk setiap siklus pengajaran.`}
      />

      {siklus.map((s) => (
        <LampiranSiklus key={s.id} siklus={s} />
      ))}
    </div>
  );
}
